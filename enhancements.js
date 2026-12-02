(()=>{
 if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js',{scope:'./'}).then(()=>navigator.serviceWorker.ready).then(()=>{const status=document.createElement('p');status.textContent='التجربة الفردية جاهزة دون إنترنت';status.style.cssText='text-align:center;font:12px system-ui;opacity:.7';status.setAttribute('role','status');document.body.append(status)}).catch(()=>{});
 const controls=document.createElement('div');controls.style.cssText='display:flex;gap:10px;justify-content:center;margin:20px;flex-wrap:wrap';
 controls.innerHTML='<button type="button" id="sound-option">الصوت والاهتزاز: إيقاف</button><button type="button" id="fullscreen-option">ملء الشاشة</button>';
 document.body.append(controls);let enabled=false,ctx;
 document.getElementById('sound-option').onclick=()=>{enabled=!enabled;document.getElementById('sound-option').textContent='الصوت والاهتزاز: '+(enabled?'تشغيل':'إيقاف');if(enabled){ctx??=new(window.AudioContext||window.webkitAudioContext)();ctx.resume()}};
 document.getElementById('fullscreen-option').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>{});
 if(!document.documentElement.requestFullscreen)document.getElementById('fullscreen-option').hidden=true;
 let lastWin='';
 window.addEventListener('game-state',event=>{const v=event.detail||{},won=v.stage==='won'||v.stage==='champion'||v.round?.stage==='done';if(!won)return;const key=(v.code||'solo')+':'+(v.match?.id||v.round?.id||v.round);if(key===lastWin)return;lastWin=key;if(!enabled||!ctx)return;navigator.vibrate?.([40,40,80]);[523.25,659.25,783.99].forEach((frequency,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),at=ctx.currentTime+i*.12;o.frequency.value=frequency;g.gain.setValueAtTime(.035,at);g.gain.exponentialRampToValueAtTime(.001,at+.25);o.connect(g);g.connect(ctx.destination);o.start(at);o.stop(at+.26)})});
 document.addEventListener('pointerdown',e=>{if(!enabled||!e.target.closest('button'))return;navigator.vibrate?.(15);if(ctx){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=540;g.gain.value=.035;o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.055)}});
})();
