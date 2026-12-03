import {makeFetch}from './multiplayer.js';
import {initializeApp}from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js';
import{getAuth,signInAnonymously,inMemoryPersistence,setPersistence}from'https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js';
import{getDatabase,ref,set,get,onValue,serverTimestamp,goOffline,goOnline}from'https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js';
import {db as hostDb,auth as hostAuth} from './firebase-client.js';
const config=hostAuth.app.options;
const output=document.getElementById('results'),log=s=>output.textContent+=s+'\n',decode=v=>typeof v==='string'?JSON.parse(v):v;
const assert=(v,m)=>{if(!v)throw Error(m);log('PASS '+m)};
async function actor(i){const app=initializeApp(config,'qa-'+crypto.randomUUID()),auth=getAuth(app);await setPersistence(auth,inMemoryPersistence);const user=(await signInAnonymously(auth)).user;return {uid:user.uid,db:getDatabase(app),name:'اختبار '+i}}
function rpc(a,code,body){return new Promise((resolve,reject)=>{const id=crypto.randomUUID(),base='v2rooms/'+code;let off=()=>{};const timeout=setTimeout(()=>{off();reject(Error('request timed out: '+body.action))},30000);off=onValue(ref(a.db,base+'/receipts/'+a.uid),s=>{const r=decode(s.val());if(r?.id===id){clearTimeout(timeout);off();r.status===200?resolve(r.data):reject(Error(r.data.error))}},reject);set(ref(a.db,base+'/requests/'+a.uid),{id,body:JSON.stringify(body),at:serverTimestamp()}).catch(reject)})}
async function hostCall(fetcher,body){const r=await fetcher('',{body:JSON.stringify(body)}),x=await r.json();if(!r.ok)throw Error(x.error);return x}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const waitView=async(a,code,predicate)=>{for(let i=0;i<60;i++){const v=decode((await get(ref(a.db,'v2rooms/'+code+'/views/'+a.uid))).val());if(v&&predicate(v))return v;await sleep(200)}throw Error('view timeout')};
document.getElementById('run').onclick=async()=>{
 document.getElementById('run').disabled=true;output.textContent='RUNNING automatic rooms\n';
 try{
 const ps=[];for(let i=0;i<19;i++)ps.push(await actor(i+1));log('19 independent peers plus participating creator');
 const buzz=makeFetch('buzzers'),create=await hostCall(buzz,{action:'create',name:'منشئ آلي',mode:'teams',count:2,teamSizes:[10,10],automatic:{capacity:20}}),code=create.session.code;
 for(let i=0;i<19;i++)await rpc(ps[i],code,{action:'join',name:ps[i].name,team:i%2,color:i+1});
 let view=await hostCall(buzz,{action:'state',code});assert(view.role==='player'&&view.players.length===20,'creator participates among 20 players');
 await hostCall(buzz,{action:'autoReady',code,generation:0});for(const p of ps)await rpc(p,code,{action:'autoReady',generation:0});
 view=await waitView(ps[0],code,v=>v.automatic.phase==='playing');assert(view.open,'automatic start after unanimous readiness');
 goOffline(hostDb);const queued=rpc(ps[0],code,{action:'press',round:view.round});await sleep(1200);goOnline(hostDb);await queued;
 await rpc(ps[0],code,{action:'press',round:view.round});await Promise.all(ps.slice(1).map(p=>rpc(p,code,{action:'press',round:view.round})));await hostCall(buzz,{action:'press',code,round:view.round});
 view=await waitView(ps[0],code,v=>v.automatic.phase==='done');assert(view.order.length===20,'20 presses incl creator; reconnect and duplicate preserve unique ranks');
 let denied=false;try{await hostCall(buzz,{action:'reset',code,round:view.round})}catch{denied=true}assert(denied,'creator player cannot issue human-host reset');
 await hostCall(buzz,{action:'autoReady',code,generation:1});for(const p of ps)await rpc(p,code,{action:'autoReady',generation:1});view=await waitView(ps[0],code,v=>v.automatic.phase==='playing'&&v.round===2);assert(view.order.length===0,'second round resets all twenty players');
 // Departures close the automatic room once nobody remains.
 for(const p of ps)await rpc(p,code,{action:'leave'});await hostCall(buzz,{action:'leave',code});
 const party=makeFetch('party'),quiz=await hostCall(party,{action:'create',name:'مختبر الأسئلة',count:2,mode:'party',automatic:{capacity:2,game:'quiz'}}),qc=quiz.session.code;
 await rpc(ps[0],qc,{action:'join',name:'منافس الأسئلة',team:1});await hostCall(party,{action:'autoReady',code:qc,generation:0});await rpc(ps[0],qc,{action:'autoReady',generation:0});view=await waitView(ps[0],qc,v=>v.round?.game==='quiz');
 const bank=(await import('./assets/questions.js')).default,question=bank.find(q=>q.q===view.round.q);if(!question)throw Error('question not found in local test fixture');
 await rpc(ps[0],qc,{action:'answer',round:view.round.id,value:question.aliases[0]||question.a});view=await waitView(ps[0],qc,v=>v.automatic.phase==='done');assert(view.teams.some(t=>t.score>0),'quiz answer validated and scored without host');
 await rpc(ps[0],qc,{action:'leave'});await hostCall(party,{action:'leave',code:qc});
 log('COMPLETE — automatic live integration checks passed');
 }catch(e){goOnline(hostDb);log('FAIL '+e.stack)}
};
