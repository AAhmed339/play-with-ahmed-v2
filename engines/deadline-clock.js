// Use monotonic elapsed time. Re-reading a cached snapshot must never restart a deadline.
export function deadlineClock(now=()=>performance.now()){
 let key=null,anchor=0,remaining=10000,paused=true,stamp=-Infinity;
 const read=()=>Math.max(0,Math.min(10000,remaining-(paused?0:Math.max(0,now()-anchor))));
 return {read,accept(view){
  const m=view?.match;if(!m?.holder){key=null;remaining=10000;paused=true;stamp=-Infinity;return}
  const next=[view.code,m.id,m.turn,m.holder.player,m.holder.team].join(':');
  const candidate=m.paused?Number(m.remaining):Number(m.deadline)-Number(view.serverNow);
  if(!Number.isFinite(candidate))return;
  const at=Number(view.serverNow),changed=next!==key;
  if(!changed&&at<=stamp&&!!m.paused===paused)return;
  const left=Math.max(0,Math.min(10000,candidate));
  remaining=changed?left:Math.min(read(),left);anchor=now();paused=!!m.paused;key=next;stamp=at;
 }};
}
