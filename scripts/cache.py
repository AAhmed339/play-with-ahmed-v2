from pathlib import Path
import json,hashlib
files=['automatic.html','automatic-setup.js','automatic-ui.js','index.html','original-home.html','original-time.html','original-letters.html','original-party.html','original-buzzers.html','solo.html','solo.css','solo.js','enhancements.js','demo-engine.js','multiplayer.js','manifest.json']+[str(p) for d in ['engines','assets','guess-images','art'] for p in Path(d).glob('*') if p.is_file()]
h=hashlib.sha256(b''.join(Path(p).read_bytes() for p in files)).hexdigest()[:12]
s="const CACHE='ahmed-v2-"+h+"';const FILES="+json.dumps(['./'+p for p in files])+";\n"
s+='''self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(url=>new Request(new URL(url,self.registration.scope),{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>(k.startsWith('ahmed-v2-')||k==='ahmed-v9')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url),scope=new URL(self.registration.scope);if(event.request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;event.respondWith(fetch(event.request,{cache:"no-cache"}).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(c=>c.put(event.request,copy))}return response}).catch(async()=>await caches.match(event.request,{ignoreSearch:true})||(url.pathname===scope.pathname?await caches.match(new URL('index.html',scope).href):null)||new Response('هذا المورد لم ينزّل بعد. اتصل بالإنترنت مرة واحدة.',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}})))});
'''
Path('sw.js').write_text(s);print('Cache',h,len(files),'files')
