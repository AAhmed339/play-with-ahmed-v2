import {mayCleanRoom} from './room-safety.js';
const KEY='play-with-ahmed-v2-owned-rooms';
let attempted=false;
// Only previously created rooms, bounded work, no global database scan.
export async function rememberAndClean(f,uid,code) {
 try {
  let known=JSON.parse(localStorage.getItem(KEY)||'[]');
  if(!Array.isArray(known))known=[];
  if(code&&!known.some(x=>x.code===code))known.push({code,uid});
  known=known.slice(-100);localStorage.setItem(KEY,JSON.stringify(known));
  if(attempted||!navigator.onLine)return;attempted=true;
  const offset=(await f.get(f.ref(f.db,'.info/serverTimeOffset'))).val()||0;
  for(const entry of known.filter(x=>x.uid===uid&&x.code!==code&&/^\d{6}$/.test(x.code)).slice(0,3)){
   const base='v2rooms/'+entry.code;
   const [meta,beat]=await Promise.all([f.get(f.ref(f.db,base+'/meta')),f.get(f.ref(f.db,base+'/heartbeat'))]);
   if(mayCleanRoom(meta.val(),beat.val(),Date.now()+offset,uid)){
    // Atomic server rule rechecks both age and last heartbeat at deletion time.
    await f.set(f.ref(f.db,base),null);
    known=known.filter(x=>x.code!==entry.code);
   }else if(!meta.exists())known=known.filter(x=>x.code!==entry.code);
  }
  localStorage.setItem(KEY,JSON.stringify(known));
 }catch { /* Best-effort maintenance must not prevent a game or sign-in. */ }
}
