import {makeFetch} from './multiplayer.js';
const $=id=>document.getElementById(id),catalog=await fetch('./assets/catalog.json').then(r=>r.json());
for(const g of catalog){const o=document.createElement('option');o.value=g.id;o.textContent=g.name||g.title; $('game').append(o)}
const keys={time:'time-stages-session',letters:'huroofSession',party:'lammaSession',buzzers:'buzzer-session'};
const requested=new URLSearchParams(location.search).get('kind');if(keys[requested])$('kind').value=requested;
function refresh(){const k=$('kind').value,g=$('game').value;
 for(const [id,visible]of Object.entries({'game-label':k==='party','stage-label':k==='time','target-label':k==='time','mode-label':k==='letters','count-label':k==='letters'||(k==='buzzers'&&$('buzzer-mode').value==='teams'),'buzzer-mode-label':k==='buzzers'}))$(id).hidden=!visible;
 $('human').href=`original-${k}.html`;
 const min=k==='party'?(g==='mafia'?5:g==='harmony'?4:['spy','between','draw','act','picture','truth'].includes(g)?3:2):2;
 $('capacity').min=min;$('capacity').max=k==='buzzers'&&$('buzzer-mode').value==='solo'?8:20;$('count').max=k==='buzzers'?4:8;if(Number($('capacity').value)<min)$('capacity').value=min;
 $('rules').textContent=`الحد الأدنى: ${min} لاعبين. `+(k==='party'&&['dub','imitate','auction'].includes(g)?'تقييم الأداء باتفاق جميع المشاركين؛ لا تُمنح نقاط عند الخلاف أو عدم اكتمال التقييم.':k==='letters'?'اختاروا الحرف وأكّدوه، ثم اضغطوا الجرس واكتبوا الإجابة خلال عشر ثوانٍ.':k==='time'?'تظهر النتائج للجميع، ثم تبدأ جولة أخرى عندما يصبح الجميع جاهزين. الاستبعاد للجولة الحالية؛ يعود الجميع في التالية.':'النتائج تُحسب تلقائيًا.');
}
$('buzzer-mode').onchange=refresh;$('kind').onchange=refresh;$('game').onchange=refresh;refresh();
$('setup').onsubmit=async e=>{e.preventDefault();$('create').disabled=true;$('error').textContent='';
 try{const kind=$('kind').value,capacity=Number($('capacity').value),game=$('game').value,count=kind==='letters'||(kind==='buzzers'&&$('buzzer-mode').value==='teams')?Number($('count').value):kind==='buzzers'?capacity:2;
 const body={action:'create',name:$('name').value,count,size:5,stage:Number($('stage').value),mode:kind==='letters'?$('mode').value:kind==='buzzers'?$('buzzer-mode').value:game==='mafia'?'mafia':game==='guess'?'guessTeams':'party',capacity,difficulty:'easy',automatic:{capacity,game,target:Number($('target').value),limit:Number($('target').value)}};
 if(kind==='buzzers'&&body.mode==='teams')body.teamSizes=Array.from({length:count},(_,i)=>Math.floor(capacity/count)+(i<capacity%count?1:0));
 if((kind==='letters'||kind==='buzzers')&&count>capacity)throw Error('يلزم لاعب واحد على الأقل لكل فريق');
 const r=await makeFetch(kind)('',{body:JSON.stringify(body)}),data=await r.json();if(!r.ok)throw Error(data.error);
 const session=data.session||{code:data.code,token:data.token,role:'player'};sessionStorage.setItem(keys[kind],JSON.stringify(session));location.href=`original-${kind}.html`;
 }catch(error){$('error').textContent=error.message;$('create').disabled=false}
};
