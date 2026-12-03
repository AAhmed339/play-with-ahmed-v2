import {automaticTick} from './engines/automatic.js';
import {retryableTask} from './engines/retryable.js';
import {liveValueCache} from './engines/live-value.js';
import {timingError} from './engines/room-safety.js';
import {rememberAndClean} from './engines/room-cleanup.js';
import {MemoryDatabase,invoke,clean} from './engines/runtime.js';
// Firebase is lazy-loaded so every local visitor game works fully offline.
const loadFirebase=retryableTask(()=>import('./firebase-client.js'));
let uid;const watched=new Map(),leaders=new Map();
let metadata;
const ROOT='v2rooms';
const decode=value=>typeof value==='string'?JSON.parse(value):value;
async function connect(){const f=await loadFirebase();uid=(await f.guest()).uid;return f}
function failure(error,status=400){return {status,data:{error,...([403,404,410].includes(status)?{gone:true}:{})}}}
function response(x){return Response.json(x.data,{status:x.status||200})}
function publicResult(result){const x=clean(result);if(x.session)x.session.token=uid;if(x.token)x.token=uid;return x}
async function watch(code){
 if(watched.has(code))return watched.get(code);
 const f=await connect(),w={view:null,error:null};watched.set(code,w);
 f.onValue(f.ref(f.db,`${ROOT}/${code}/heartbeat`),s=>{w.heartbeat=s.val()});
 w.off=f.onValue(f.ref(f.db,`${ROOT}/${code}/views/${uid}`),s=>{w.view=decode(s.val());if(w.view)window.dispatchEvent(new CustomEvent('game-state',{detail:w.view}));},e=>w.error=e);
 return w;
}
async function runLeader(code,kind,expiresAt=Date.now()+86400000){
 if(leaders.has(code))return;const f=await connect();const control={busy:false,queue:{},tick:null,lastPublish:0,lastHeartbeat:0,committed:new Set()};leaders.set(code,control);
 const base=`${ROOT}/${code}`;
 async function process(){
  if(control.busy)return;if(Date.now()>=expiresAt){control.stop?.();return}control.busy=true;
  try{
   if(!control.private)return;
   // Clone the subscribed state; never mutate Firebase's cached snapshot.
   let p=structuredClone(control.private);const originalRecords=JSON.stringify(p.records);const mem=new MemoryDatabase(p.records||{}),record=mem.records[code];if(!record)return;
   const commands=Object.entries(control.queue).filter(([,c])=>c).sort((a,b)=>a[1].at-b[1].at||a[1].id.localeCompare(b[1].id));
   const patches={},processed=[];
   for(const [sender,c] of commands){
    if(p.receipts?.[sender]?.id===c.id){patches[`requests/${sender}`]=null;continue;}
    let body;try{body=JSON.parse(c.body)}catch{body={}}
    const state=JSON.parse(mem.records[code].data);const binding=p.members?.[sender];
    let out;
    if(!binding&&body.action!=='join')out=failure('انضم إلى الغرفة أولًا',403);
    else if(body.action==='create')out=failure('الغرفة لها قائد بالفعل',403);
    else if(body.action==='join'&&binding&&!state.players.find(x=>x.token===binding.token)?.removed){out=await invoke(kind,mem,{action:'state',code,token:binding.token});out.data={session:{code,token:binding.token},view:out.data};}
    else {
     // Never trust a client-supplied token, role, points, or server timestamp.
     body={...body,code,token:sender===p.host&&!state.automatic?state.host:binding?.token,joinKey:binding?.token||crypto.randomUUID(),event:c.id};
     const invalidTime=kind==='time'?timingError(p.timing?.[sender],body,c.at):null;
     out=invalidTime?failure(invalidTime):await invoke(kind,mem,body);
     if(kind==='time'&&out.status===200&&['start','hostStart'].includes(body.action)){
      p.timing??={};if(p.timing[sender]?.turn!==body.turn||p.timing[sender]?.round!==body.round)p.timing[sender]={turn:body.turn,round:body.round,at:c.at};
     }
     if(out.status===200&&body.action==='join'){
      const token=out.data.session?.token||out.data.token;p.members??={};p.members[sender]={token};
     }
    }
    if(out.data.session)out.data.session.token=sender;if(out.data.token)out.data.token=sender;
    p.receipts??={};p.receipts[sender]={id:c.id};patches[`receipts/${sender}`]=JSON.stringify({id:c.id,...clean(out)});patches[`requests/${sender}`]=null;processed.push([sender,c.id]);
   }
   // Tick game deadlines even when no participant is sending actions.
   const state=JSON.parse(mem.records[code].data);await invoke(kind,mem,{action:'state',code,token:state.host});
   await automaticTick(kind,mem,code,invoke);
   if(!commands.length&&control.lastPublish&&originalRecords===JSON.stringify(mem.records)){if(state.closed){control.stop?.();return}if(Date.now()-control.lastHeartbeat>15000){await f.set(f.ref(f.db,base+'/heartbeat'),f.serverTimestamp());control.lastHeartbeat=Date.now()}return;}
   for(const [member,binding]of Object.entries(p.members||{})){
    const result=await invoke(kind,mem,{action:'state',code,token:binding.token});
    patches[`views/${member}`]=JSON.stringify(clean(result.status===200?result.data:{code,gone:true,error:result.data.error}));
    // Receipts must not roll the UI back to the state before an automatic transition.
    if(state.automatic&&result.status===200&&patches[`receipts/${member}`]){const receipt=JSON.parse(patches[`receipts/${member}`]);if(receipt.status===200){if(receipt.data.view)receipt.data.view=result.data;else if(receipt.data.code)receipt.data=result.data;patches[`receipts/${member}`]=JSON.stringify(receipt)}}
   }
   const info=await invoke(kind,mem,{action:'info',code});if(info.status===200)patches.info=JSON.stringify(clean(info.data));
   p.records=mem.records;patches.private=clean(p);patches.heartbeat=f.serverTimestamp();
   // One atomic commit: engine state, private views, and command receipts.
   await f.update(f.ref(f.db,base),patches);control.lastPublish=Date.now();control.lastHeartbeat=Date.now();for(const [,id]of processed)control.committed.add(id);while(control.committed.size>500)control.committed.delete(control.committed.values().next().value);window.dispatchEvent(new CustomEvent('game-committed-'+code));
   for(const [sender,id]of processed)if(control.queue[sender]?.id===id)delete control.queue[sender];
  }catch(e){window.dispatchEvent(new CustomEvent('game-network-error',{detail:e.message}));}finally{control.busy=false;}
 }
 // Web Locks prevents two leader tabs in this browser processing the same room.
 const loop=async()=>{
  control.privateOff=f.onValue(f.ref(f.db,base+'/private'),s=>{control.private=s.val();void process()});
  control.off=f.onValue(f.ref(f.db,base+'/requests'),s=>{control.queue=s.val()||{};void process()});
  const wake=()=>{if(!document.hidden)void process()};
  window.addEventListener('online',wake);document.addEventListener('visibilitychange',wake);
  control.tick=setInterval(process,1000);await new Promise(resolve=>{control.stop=()=>{clearInterval(control.tick);control.off?.();control.privateOff?.();window.removeEventListener('online',wake);document.removeEventListener('visibilitychange',wake);resolve()}});
 };
 if(navigator.locks)navigator.locks.request('ahmed-leader-'+code,loop);else void loop();
}
async function perform(kind,body){
 const f=await connect();
 if(body.action==='create'){
  const mem=new MemoryDatabase(),out=await invoke(kind,mem,body);if(out.status!==200)return out;
  const code=out.data.session?.code||out.data.code,token=out.data.session?.token||out.data.token;
  const meta={host:uid,kind,createdAt:f.serverTimestamp()};
  const created=await f.runTransaction(f.ref(f.db,`${ROOT}/${code}/meta`),old=>old?undefined:meta,{applyLocally:false});
  if(!created.committed)return failure('أعد المحاولة لإنشاء رمز جديد');
  await f.set(f.ref(f.db,`${ROOT}/${code}/private`),clean({host:uid,records:mem.records,members:{[uid]:{token}},receipts:{}}));
  await runLeader(code,kind);await watch(code);void rememberAndClean(f,uid,code);return {...out,data:publicResult(out.data)};
 }
 const code=String(body.code||'');if(!/^\d{6}$/.test(code))return failure('اكتب رمز الغرفة المكون من ستة أرقام');
 metadata??=liveValueCache((path,next,error)=>f.onValue(f.ref(f.db,path),s=>next(s.val()),error));
 const meta=await metadata.read(`${ROOT}/${code}/meta`);
 if(!meta||meta.kind!==kind)return failure('الغرفة غير موجودة لهذه اللعبة',404);
 if(Date.now()-meta.createdAt>86400000)return failure('انتهت صلاحية الغرفة',410);
 if(meta.host===uid){await runLeader(code,kind,meta.createdAt+86400000);void rememberAndClean(f,uid,code)}
 if(body.action==='info'){const info=decode((await f.get(f.ref(f.db,`${ROOT}/${code}/info`))).val());return info?{status:200,data:info}:failure('انتظر تجهيز الغرفة من القائد');}
 const w=await watch(code);
 if(body.action==='state'){
  if(!navigator.onLine)return failure('الاتصال منقطع. أعد الاتصال لاستئناف الغرفة.',503);
  if(w.heartbeat&&Date.now()-w.heartbeat>45000)return failure(w.view?.automatic?'متصفح منشئ الغرفة غير متصل. تستأنف المعالجة عند عودته إلى الجلسة نفسها.':'شاشة القائد غير متصلة حاليًا. ستستأنف الغرفة عند عودته.',503);
  if(w.view)return {status:w.view.gone?403:200,data:w.view};
  const snapshot=await f.get(f.ref(f.db,`${ROOT}/${code}/views/${uid}`));if(snapshot.exists())return {status:200,data:decode(snapshot.val())};
 }
 const id=crypto.randomUUID();const requestRef=f.ref(f.db,`${ROOT}/${code}/requests/${uid}`);
 return await new Promise((resolve,reject)=>{
  let off=()=>{},finish=()=>{};
  const cleanup=()=>{clearTimeout(timer);off();window.removeEventListener('game-committed-'+code,finish)};
  const timer=setTimeout(()=>{cleanup();reject(Error('لم يصل رد القائد بعد. تأكد أن شاشة القائد مفتوحة ومتصل بالإنترنت ثم أعد المحاولة.'))},18000);
  off=f.onValue(f.ref(f.db,`${ROOT}/${code}/receipts/${uid}`),s=>{const val=decode(s.val());if(val?.id===id){window.removeEventListener('game-committed-'+code,finish);finish=()=>{if(meta.host===uid&&!leaders.get(code)?.committed.has(id))return;cleanup();resolve(val)};if(meta.host===uid&&!leaders.get(code)?.committed.has(id))window.addEventListener('game-committed-'+code,finish);else finish()}},e=>{cleanup();reject(e)});
  f.set(requestRef,{id,body:JSON.stringify(body),at:f.serverTimestamp()}).catch(e=>{cleanup();reject(e)});
 });
}
export function makeFetch(kind){let chain=Promise.resolve();return async(_url,options={})=>{
 const body=JSON.parse(options.body||'{}');
 const task=()=>perform(kind,body).then(response).catch(e=>response(failure(e.code==='PERMISSION_DENIED'?'إعدادات صلاحيات الغرف غير منشورة بعد.':e.message,503)));
 // A start and stop are queued in capture order, not network completion order.
 if(body.action==='state')return task();const result=chain.then(task,task);chain=result.catch(()=>{});return result;
}}
