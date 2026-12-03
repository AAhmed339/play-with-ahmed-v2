import {makeFetch} from './multiplayer.js';
const kind=location.pathname.match(/original-(time|letters|party|buzzers)\.html/)?.[1];
if(kind){
 const fetchGame=makeFetch(kind);let state,busy=false,last='',panel;
 const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n};
 async function send(action,extra={}){if(busy)return;busy=true;try{const r=await fetchGame('',{body:JSON.stringify({action,code:state.code,generation:state.automatic.generation,...extra})});const v=await r.json();if(!r.ok)throw Error(v.error)}catch(e){panel.querySelector('[role=status]').textContent=e.message}finally{busy=false}}
 function render(v){if(!v.automatic){panel?.remove();panel=null;last='';state=null;return}state=v;const a=v.automatic,key=JSON.stringify(a);if(last===key)return;last=key;
  panel??=document.body.insertBefore(el('section'),document.body.firstChild);panel.id='automatic-panel';panel.style.cssText='max-width:960px;margin:16px auto;padding:16px;border:2px solid #9a7bd3;border-radius:16px;background:#221a37;color:white;font:16px system-ui;position:relative;z-index:2';panel.replaceChildren();
  panel.append(el('h2','اللعب دون قائد — غرفة '+v.code));
  const link=el('a','رابط دعوة اللاعبين');link.href=location.origin+location.pathname+'?room='+v.code;link.style.color='#d2ff86';panel.append(link);
  const copy=el('button','نسخ الرابط');copy.onclick=async()=>{try{await navigator.clipboard.writeText(link.href);copy.textContent='تم النسخ'}catch{const input=el('input');input.value=link.href;panel.append(input);input.select()}};panel.append(copy);
  panel.append(el('p',`${a.players.length} / ${a.capacity} لاعبين • ${a.phase==='playing'?'الجولة جارية':a.phase==='done'?'انتهت الجولة':'بانتظار اكتمال المشاركين'}`));
  const names=el('p');names.textContent=a.players.map(p=>p.name+(a.scores[p.id]?' ('+a.scores[p.id]+' نقطة)':'')+(a.ready.includes(p.id)?' ✓':'')).join(' • ');panel.append(names);
  if(a.phase!=='playing'){
   const ready=el('button',a.ready.includes(a.me)?'أنت جاهز ✓':'جاهز للجولة');ready.disabled=a.ready.includes(a.me);ready.onclick=()=>send('autoReady');panel.append(ready);
  }
  if(kind==='time'){
   panel.append(el('p',v.stage===1?'الوقت المستهدف: '+a.target+' ثانية':v.stage===2?'حد السيف: '+a.limit+' ثانية':'تخمين المؤقت الآلي: راقب البداية والتوقف ثم اكتب توقعك'));
   if(v.stage===3){panel.append(el('strong',a.guessState==='running'?'المؤقت يعمل…':a.guessState==='done'?'توقف المؤقت':'بانتظار البداية'));
    if(a.phase==='playing'&&a.guessState==='done'&&!a.guessed){const input=el('input');input.type='number';input.min='0';input.step='.01';input.placeholder='الوقت بالثواني';input.setAttribute('aria-label','تخمين الوقت بالثواني');const submit=el('button','تثبيت تخميني');submit.onclick=()=>{if(input.value!=='')send('autoGuess',{value:input.value})};panel.append(input,submit)}
   }
  }
  if(a.results.length){const list=el('ul');for(const p of a.results){const row=el('li',p.name+' — '+(p.value??'لم يكمل')+(p.out?' — خارج هذه الجولة':''));row.style.cssText='padding:10px;margin:6px;border-radius:8px;background:'+(p.color||'#43365b');list.append(row)}panel.append(list)}
  if(a.judge&&!a.voted){panel.append(el('p','تقييم الأداء: اختر الفرق المستحقة. لا تُمنح النقطة إلا بموافقة جميع المشاركين، وإلا تنتهي الجولة دون نقاط.'));const selected=new Set();for(const t of v.teams){const label=el('label',t.name+' '),check=el('input');check.type='checkbox';check.onchange=()=>check.checked?selected.add(t.id):selected.delete(t.id);label.append(check);panel.append(label)}const vote=el('button','اعتماد تقييمي');vote.onclick=()=>send('autoJudge',{teams:[...selected]});panel.append(vote)}
  const status=el('p',a.error||'');status.setAttribute('role','status');panel.append(status);
 }
 window.addEventListener('game-state',e=>render(e.detail));
}
