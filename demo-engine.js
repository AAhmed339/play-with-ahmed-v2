import {createRoom,begin,apply,tick,view} from './engines/party.js';
export function createDemo(game){
 const r=createRoom('تجربة الزائر',2,game==='mafia'?'mafia':game==='guess'?'guessSolo':'party',6);
 r.difficulty='easy';const count=game==='mafia'?6:game==='guess'?2:4;
 r.players=Array.from({length:count},(_,i)=>({id:crypto.randomUUID(),token:crypto.randomUUID(),name:'لاعب تجريبي '+(i+1),team:i%2}));
 begin(r,game,Date.now());let token=r.players[0].token;
 if(r.round.presenter)token=r.players.find(p=>p.id===r.round.presenter)?.token||token;
 if(game==='mafia')token=r.players.find(p=>r.round.roles[p.id]==='mafia').token;
 const clear=()=>{r.teams.forEach(t=>t.score=0);r.history=[];if(r.round)r.round.point=0};
 return {game,r,token,read(){tick(r,Date.now());clear();const snapshot=view(r,'DEMO',this.token,0);if(typeof window!=='undefined')window.dispatchEvent(new CustomEvent('game-state',{detail:snapshot}));return snapshot},act(b){if(b.action!=='state')apply(r,{...b,token:this.token,round:r.round.id},Date.now());return this.read()},switchRole(t){if(t!==r.host&&!r.players.some(p=>p.token===t))throw Error('دور غير موجود');this.token=t;return this.read()},finish(){if(r.round.stage!=='done')apply(r,{action:game==='mafia'?'mafiaAbort':game==='guess'?'end':'award',token:r.host,round:r.round.id,step:r.round.step,teams:[]},Date.now());return this.read()}};
}
