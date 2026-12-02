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
 if(body.action==='restore'){
  const rec=db.records[body.code],room=rec&&JSON.parse(rec.data);
  if(!room||room.host!==body.token)return {status:403,data:{error:'للقائد فقط'}};
  const player=room.players.find(p=>p.id===body.player);if(!player)return {status:404,data:{error:'اللاعب غير موجود'}};
  if(room.players.filter(p=>!p.removed).length>=20)return {status:409,data:{error:'الغرفة ممتلئة'}};
  player.removed=false;player.out=false;player.state='ready';player.time=0;player.turn=null;rec.data=JSON.stringify(room);rec.revision++;body={action:'state',code:body.code,token:body.token};
 }
 const engine=engines[kind]??=await import(`./${kind}.js`);engine.setDatabase(db);
 const response=await engine.POST(new Request('https://game.invalid/local',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}));
 const data=await response.json();const rec=db.records[body.code];
 if(rec){const room=JSON.parse(rec.data);if(room.host===body.token&&data.code)data.removedPlayers=room.players.filter(p=>p.removed).map(p=>({id:p.id,name:p.name}));}
 return {status:response.status,data};
}
export const clean=value=>JSON.parse(JSON.stringify(value));

const jobs={};
export function invoke(kind,db,body){const job=()=>invokeUnlocked(kind,db,body);const result=(jobs[kind]||Promise.resolve()).then(job,job);jobs[kind]=result.catch(()=>{});return result}
