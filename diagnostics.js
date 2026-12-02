import {makeFetch}from './multiplayer.js?qa=20261202-quality';
import {initializeApp}from 'https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js';
import{getAuth,signInAnonymously,inMemoryPersistence,setPersistence}from'https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js';
import{getDatabase,ref,set,get,onValue,serverTimestamp,goOffline,goOnline}from'https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js';
import {db as hostDb} from './firebase-client.js';
const config={apiKey:'AIzaSyCBRom4GQuYcoKm2rOgJxC4w08wYXzlpnY',authDomain:'play-with-ahmed.firebaseapp.com',projectId:'play-with-ahmed',databaseURL:'https://play-with-ahmed-default-rtdb.europe-west1.firebasedatabase.app',appId:'1:917956078477:web:328a4bc1ea9c5847c2ebc4'};
const output=document.getElementById('results'),log=s=>output.textContent+=s+'\n',decode=v=>typeof v==='string'?JSON.parse(v):v;
const assert=(v,m)=>{if(!v)throw Error(m);log('PASS '+m)};
async function actor(i){const app=initializeApp(config,'qa-'+crypto.randomUUID()),auth=getAuth(app);await setPersistence(auth,inMemoryPersistence);const user=(await signInAnonymously(auth)).user;return {uid:user.uid,db:getDatabase(app),name:'اختبار '+i}}
function rpc(a,code,body){return new Promise((resolve,reject)=>{const id=crypto.randomUUID(),base='v2rooms/'+code;let off=()=>{};const timeout=setTimeout(()=>{off();reject(Error('request timed out: '+body.action))},30000);off=onValue(ref(a.db,base+'/receipts/'+a.uid),s=>{const r=decode(s.val());if(r?.id===id){clearTimeout(timeout);off();r.status===200?resolve(r.data):reject(Error(r.data.error))}},reject);set(ref(a.db,base+'/requests/'+a.uid),{id,body:JSON.stringify(body),at:serverTimestamp()}).catch(reject)})}
async function hostCall(fetcher,body){const r=await fetcher('',{body:JSON.stringify(body)}),x=await r.json();if(!r.ok)throw Error(x.error);return x}
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
document.getElementById('run').onclick=async()=>{
 document.getElementById('run').disabled=true;output.textContent='RUNNING\n';
 try{
  const players=[];for(let i=0;i<20;i++){players.push(await actor(i+1));if((i+1)%5===0)log('Authenticated '+(i+1)+' independent players')}
  const buzz=makeFetch('buzzers');let made=await hostCall(buzz,{action:'create',name:'قائد اختبار الأزرار',mode:'teams',count:2,teamSizes:[10,10]});let code=made.session.code;
  for(let i=0;i<20;i++)await rpc(players[i],code,{action:'join',name:players[i].name,team:i%2,color:i});
  let state=await hostCall(buzz,{action:'state',code});assert(state.players.length===20,'20 independent participants joined');
  await hostCall(buzz,{action:'start',code,round:1});await Promise.all(players.map(p=>rpc(p,code,{action:'press',round:1})));await sleep(300);
  state=await hostCall(buzz,{action:'state',code});assert(state.order.length===20,'20 real-time presses recorded');
  await rpc(players[0],code,{action:'press',round:1});state=await hostCall(buzz,{action:'state',code});assert(state.order.length===20,'duplicate press does not create extra rank');
  const id=state.players[0].id;await hostCall(buzz,{action:'kick',code,id});await hostCall(buzz,{action:'restore',code,player:id});await hostCall(buzz,{action:'reset',code,round:1});state=await hostCall(buzz,{action:'state',code});assert(state.round===2&&state.order.length===0&&state.players.length===20,'reset and reinstate preserve players');
  await hostCall(buzz,{action:'start',code,round:2});await Promise.all([sleep(300).then(()=>rpc(players[0],code,{action:'press',round:2})),rpc(players[1],code,{action:'press',round:2})]);state=await hostCall(buzz,{action:'state',code});assert(state.order[0].id===state.players.find(p=>p.name===players[1].name).id,'network delay test: first arrival wins, not earliest intention');
  await hostCall(buzz,{action:'reset',code,round:2});await hostCall(buzz,{action:'start',code,round:3});
  goOffline(hostDb);const queued=rpc(players[2],code,{action:'press',round:3});await sleep(1200);goOnline(hostDb);await queued;
  state=await hostCall(buzz,{action:'state',code});assert(state.order.length===1&&state.order[0].name===players[2].name,'leader transport disconnect/reconnect restores pending press exactly once');
  await hostCall(buzz,{action:'close',code});
  const time=makeFetch('time');made=await hostCall(time,{action:'create',name:'قائد اختبار الوقت',stage:1});code=made.code;
  for(let i=0;i<2;i++)await rpc(players[i],code,{action:'join',name:players[i].name});
  const turn=crypto.randomUUID();await rpc(players[0],code,{action:'start',round:1,turn});await sleep(150);await rpc(players[0],code,{action:'stop',round:1,turn,elapsed:150});await hostCall(time,{action:'target',code,target:.15});state=await hostCall(time,{action:'state',code});assert(state.players.some(p=>p.time===150&&p.state==='done'),'timer result reaches leader');await hostCall(time,{action:'reset',code});const forgedTurn=crypto.randomUUID();await rpc(players[0],code,{action:'start',round:2,turn:forgedTurn});let forgedDenied=false;try{await rpc(players[0],code,{action:'stop',round:2,turn:forgedTurn,elapsed:60000})}catch{forgedDenied=true}assert(forgedDenied,'implausible future elapsed time rejected');await hostCall(time,{action:'close',code});
  const letters=makeFetch('letters');made=await hostCall(letters,{action:'create',name:'قائد اختبار الحروف',count:2,mode:'three',size:5});code=made.session.code;for(let i=0;i<2;i++)await rpc(players[i],code,{action:'join',name:players[i].name,team:i});state=await hostCall(letters,{action:'start',code,event:crypto.randomUUID()});
  const tokenArgs=()=>({match:state.match.id,turn:state.match.turn});state=await hostCall(letters,{action:'select',code,cell:0,event:crypto.randomUUID(),...tokenArgs()});await rpc(players[0],code,{action:'buzz',...tokenArgs()});state=await hostCall(letters,{action:'state',code});assert(state.match.holder.name===players[0].name,'first letter buzzer identifies participant');await hostCall(letters,{action:'pause',code,event:crypto.randomUUID(),...tokenArgs()});state=await hostCall(letters,{action:'award',code,team:0,event:crypto.randomUUID(),...tokenArgs()});assert(state.match.board[0].owner===0,'leader awards hex cell');await hostCall(letters,{action:'close',code,event:crypto.randomUUID()});
  const party=makeFetch('party');made=await hostCall(party,{action:'create',name:'قائد اختبار المافيا',count:2,mode:'mafia',capacity:20});code=made.session.code;for(const p of players)await rpc(p,code,{action:'join',name:p.name,team:0});state=await hostCall(party,{action:'start',code,game:'mafia',event:crypto.randomUUID()});assert(state.round.game==='mafia','20-player mafia started');const playerView=await new Promise((resolve,reject)=>{let off=()=>{};const t=setTimeout(()=>{off();reject(Error('mafia view did not synchronize'))},10000);off=onValue(ref(players[0].db,'v2rooms/'+code+'/views/'+players[0].uid),s=>{const v=decode(s.val());if(v?.round?.game==='mafia'){clearTimeout(t);off();resolve(v)}})});assert(!playerView.round.roles,'player snapshot does not expose role map');await hostCall(party,{action:'mafiaAbort',code,round:state.round.id,step:state.round.step,event:crypto.randomUUID()});await hostCall(party,{action:'close',code,event:crypto.randomUUID()});
  log('COMPLETE — all live integration checks passed');
 }catch(e){log('FAIL '+e.stack)}
};
