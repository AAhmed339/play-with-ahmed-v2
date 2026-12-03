import {automaticConfig,automaticAction,automaticView} from './automatic.js';
// Original game engines run only in the leader's authenticated session.
// Database rules isolate this state from every player; clients receive filtered views.
export class MemoryDatabase {
  constructor(records = {}) { this.records = structuredClone(records); }
  prepare(sql) {
    const self=this; let args=[];
    return {bind(...values){args=values;return this},async first(){return self.records[args[0]]||null},async run(){
      if(sql.startsWith('INSERT')){if(self.records[args[0]])return {meta:{changes:0}};self.records[args[0]]={data:args[1],revision:0};}
      else if(sql.startsWith('UPDATE')){const old=self.records[args[1]];if(!old||old.revision!==args[2])return {meta:{changes:0}};self.records[args[1]]={data:args[0],revision:old.revision+1};}
      else throw Error('Unsupported statement');return {meta:{changes:1}};
    }};
  }
}
const engines={};
async function invokeUnlocked(kind,db,body){
 let autoConfig;
 try{if(body.action==='create'&&body.automatic)autoConfig=automaticConfig(kind,body.automatic)}catch(e){return {status:400,data:{error:e.message}}}
 const before=db.records[body.code]&&JSON.parse(db.records[body.code].data);
 if(before?.automatic&&body.action==='join'&&before.teams&&kind!=='buzzers'&&before.mode!=='mafia'){
  const teams=before.teams.map(t=>({id:t.id,n:before.players.filter(p=>!p.removed&&p.team===t.id).length})).sort((a,b)=>a.n-b.n||a.id-b.id);body={...body,team:teams[0].id};
 }
 if(before?.automatic&&body.action==='join'&&before.players.filter(p=>!p.removed).length>=before.automatic.capacity&&!before.players.some(p=>p.token===body.joinKey))return {status:409,data:{error:'اكتمل العدد المحدد'}};
 if(before?.automatic&&body.action.startsWith('auto')){
  try{automaticAction(before,body);db.records[body.code].data=JSON.stringify(before);db.records[body.code].revision++;body={...body,action:'state'}}catch(e){return {status:e.status||400,data:{error:e.message}}}
 }
 if(before?.automatic&&body.token!==before.host&&!['state','info','join','leave','autoReady'].includes(body.action)&&before.automatic.phase!=='playing')return {status:409,data:{error:'انتظر استعداد الجميع وبدء الجولة'}};
 if(body.action==='restore'){
  const rec=db.records[body.code],room=rec&&JSON.parse(rec.data);
  if(!room||room.host!==body.token)return {status:403,data:{error:'للقائد فقط'}};
  const player=room.players.find(p=>p.id===body.player);if(!player)return {status:404,data:{error:'اللاعب غير موجود'}};
  if(room.players.filter(p=>!p.removed).length>=20)return {status:409,data:{error:'الغرفة ممتلئة'}};
  player.removed=false;player.out=false;player.state='ready';player.time=0;player.turn=null;rec.data=JSON.stringify(room);rec.revision++;body={action:'state',code:body.code,token:body.token};
 }
 const engine=engines[kind]??=await import(`./${kind}.js`);engine.setDatabase(db);
 const response=await engine.POST(new Request('https://game.invalid/local',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}));
 let data=await response.json();
 if(autoConfig&&response.ok){
  const code=data.session?.code||data.code,rec=db.records[code],room=JSON.parse(rec.data);
  room.automatic=autoConfig;room.difficulty=body.difficulty||'easy';rec.data=JSON.stringify(room);rec.revision++;
  const joined=await invokeUnlocked(kind,db,{action:'join',code,name:body.name,team:0,color:0,joinKey:crypto.randomUUID()});
  if(joined.status!==200){delete db.records[code];return joined}return joined;
 }
 const rec=db.records[body.code];
 if(rec&&response.ok){const room=JSON.parse(rec.data),token=data.session?.token||data.token||body.token;
  if(room.automatic&&token!==room.host){const view=data.view||data;view.automatic=automaticView(room,token)}
 }

 if(rec){const room=JSON.parse(rec.data);if(room.host===body.token&&data.code)data.removedPlayers=room.players.filter(p=>p.removed).map(p=>({id:p.id,name:p.name}));}
 return {status:response.status,data};
}
export const clean=value=>JSON.parse(JSON.stringify(value));

const jobs={};
export function invoke(kind,db,body){const job=()=>invokeUnlocked(kind,db,body);const result=(jobs[kind]||Promise.resolve()).then(job,job);jobs[kind]=result.catch(()=>{});return result}
