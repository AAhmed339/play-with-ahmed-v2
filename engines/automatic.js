// Automated moderator. Runs only in the existing authenticated room controller.
// Player commands never acquire the host token. All state is persisted with the room.
const fail=message=>{throw Object.assign(Error(message),{status:409})};
export const peerGames=['dub','imitate','auction'];
export function automaticConfig(kind,input={}){
 const capacity=Number(input.capacity||2),target=Number(input.target||3),limit=Number(input.limit||10);
 if(!Number.isInteger(capacity)||capacity<2||capacity>20)fail('عدد اللاعبين من 2 إلى 20');
 if(!Number.isFinite(target)||target<.1||target>3600||!Number.isFinite(limit)||limit<.1||limit>3600)fail('الوقت من 0.1 إلى 3600 ثانية');
 return {phase:'lobby',ready:[],capacity,game:String(input.game||'quiz'),target,limit,scores:{},results:[],generation:0};
}
export function automaticAction(room,body,now=Date.now()){
 const a=room.automatic,p=room.players.find(p=>p.token===body.token&&!p.removed);
 if(!a||!p)fail('انضم إلى الغرفة أولًا');
 if(body.generation!==a.generation)fail('تغيرت الجولة؛ حدّث الشاشة');
 if(body.action==='autoReady'){
  if(!['lobby','done'].includes(a.phase))fail('الجولة جارية');
  if(!a.ready.includes(p.id))a.ready.push(p.id);return;
 }
 if(body.action==='autoGuess'){
  if(a.phase!=='playing'||room.stage!==3||room.guess.state!=='done')fail('انتظر توقف المؤقت');
  const value=Number(String(body.value).replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)));
  if(!Number.isFinite(value)||value<0||value>3600)fail('اكتب وقتًا صحيحًا بالثواني');
  a.guesses??={};if(a.guesses[p.id]!==undefined)fail('تم تثبيت تخمينك');a.guesses[p.id]=Math.round(value*1000);return;
 }
 if(body.action==='autoJudge'){
  if(room.round?.stage!=='judge'||!peerGames.includes(room.round.game))fail('التقييم غير متاح');
  if(!Array.isArray(body.teams)||body.teams.some(t=>!room.teams[t]))fail('اختر الفرق');
  a.votes??={};if(a.votes[p.id])fail('تم تثبيت تقييمك');a.votes[p.id]=[...new Set(body.teams)];return;
 }
 fail('إجراء غير متاح');
}
export function automaticView(room,token){
 const a=room.automatic;if(!a)return undefined;
 const p=room.players.find(p=>p.token===token),{phase,capacity,game,target,limit,ready,scores,results,generation,deadline,error}=a;
 return {phase,capacity,game,target,limit,ready,scores,results,generation,deadline,error,me:p?.id,
  players:room.players.filter(p=>!p.removed).map(({id,name,team})=>({id,name,team})),
  guessed:a.guesses?.[p?.id]!==undefined,voted:!!a.votes?.[p?.id],
  judge:room.round?.stage==='judge',guessState:room.stage===3?room.guess?.state:undefined};
}
export async function automaticTick(kind,db,code,invoke,now=Date.now()){
 const get=()=>JSON.parse(db.records[code].data);
 let room=get(),a=room.automatic;if(!a||room.closed)return;
 const save=()=>{db.records[code].data=JSON.stringify(room);db.records[code].revision++};
 const host=async(action,extra={})=>{
  const r=await invoke(kind,db,{action,code,token:room.host,event:crypto.randomUUID(),round:room.round?.id??room.round,...extra});
  room=get();a=room.automatic;if(r.status!==200)throw Error(r.data.error);return r;
 };
 const players=()=>room.players.filter(p=>!p.removed);
 if(!players().length){room.closed=true;save();return}
 try{
  if(['lobby','done'].includes(a.phase)){
   const ps=players();if(ps.length!==a.capacity||!ps.every(p=>a.ready.includes(p.id)))return;
   const first=a.phase==='lobby';
   if(kind==='time'){
    await host('reset',{limit:a.limit});
    if(room.stage===1)await host('target',{target:a.target});
    if(room.stage===3){a.hiddenDuration=1000+(crypto.getRandomValues(new Uint32Array(1))[0]%7000);save();await host('hostStart',{turn:crypto.randomUUID()})}
   }else if(kind==='buzzers')await host(first?'start':'reset');
   else if(kind==='letters'){
    if(room.stage==='lobby')await host('start');
    else if(room.stage==='won')await host('next');
    else if(room.stage==='champion'){await host('restart');await host('start')}
   }else await host('start',{game:a.game});
   a.phase='playing';a.ready=[];a.results=[];a.guesses={};a.votes={};a.error=null;a.generation++;a.deadline=now+Math.max(60000,(a.target+10)*1000);save();return;
  }
  if(kind==='letters'){
   if(room.match?.selected!==null&&room.match?.attempted?.length>=2&&!room.match.holder)await host('newQuestion',{match:room.match.id,turn:room.match.turn});
   if(['won','champion'].includes(room.stage)){a.phase='done';save()}
  }else if(kind==='party'){
   if(room.round?.stage==='judge'){
    const newlyWaiting=!a.judgeDeadline;a.judgeDeadline??=now+60000;const ps=players().filter(p=>room.round.participants.includes(p.id));
    if(ps.every(p=>a.votes?.[p.id])||now>=a.judgeDeadline){
     // Agreement of both sides is required; absence or disagreement awards nobody.
     const teams=room.teams.filter(t=>ps.length&&ps.every(p=>a.votes?.[p.id]?.includes(t.id))).map(t=>t.id);
     save();await host('award',{teams});
    }else if(newlyWaiting)save();
   }
   if(room.round?.stage==='done'){a.phase='done';a.judgeDeadline=null;save()}
  }else if(kind==='buzzers'){
   if(room.order.length>=players().length||now>=a.deadline){
    room.open=false;if(room.timer?.started!==null&&room.timer?.started!==undefined){room.timer.elapsed+=Math.max(0,now-room.timer.started);room.timer.started=null}a.results=room.order.map(p=>({...p,value:p.rank}));
    if(room.order[0])a.scores[room.order[0].id]=(a.scores[room.order[0].id]||0)+1;
    a.phase='done';save();
   }
  }else if(kind==='time'){
   if(room.stage===3&&room.guess.state==='running'&&now-room.guess.start>=a.hiddenDuration){await host('hostStop',{turn:room.guess.turn,elapsed:a.hiddenDuration});a.deadline=now+60000;save()}
   const ps=players(),ended=room.stage===1?ps.every(p=>p.state==='done'):room.stage===2?room.sword.ended:ps.every(p=>a.guesses?.[p.id]!==undefined);
   if(ended||now>=a.deadline){
    if(room.stage===2){a.results=ps.map(p=>({id:p.id,name:p.name,value:p.time/1000,out:!!p.out}));}
    else {
     const target=room.stage===1?room.target:room.guess.time;
     a.results=ps.map(p=>{const value=room.stage===1?(p.state==='done'?p.time:null):(a.guesses?.[p.id]??null);return {id:p.id,name:p.name,value:value===null?null:value/1000,difference:value===null?null:Math.abs(Math.round(value/10)-Math.round(target/10))}});
     const ranks=[...new Set(a.results.filter(p=>p.difference!==null).map(p=>p.difference))].sort((x,y)=>x-y);
     for(const p of a.results){p.rank=p.difference===null?null:ranks.indexOf(p.difference)+1;p.color=p.rank===1?'#166534':p.rank===ranks.length?'#dc2626':p.rank===2?'#65a30d':'#b58900';p.out=p.rank!==1&&p.rank===ranks.length;if(p.rank===1)a.scores[p.id]=(a.scores[p.id]||0)+1}
     a.revealed=target/1000;
    }
    a.phase='done';save();
   }
  }
 }catch(error){room=get();a=room.automatic;a.error=error.message;a.ready=[];save()}
}
