import test from'node:test';import assert from'node:assert/strict';import fs from'node:fs';import vm from'node:vm';
test('service-worker first download and disconnected replay of all precached files',async()=>{
 const handlers={},stores=new Map(),deleted=[],scope='https://aahmed339.github.io/play-with-ahmed-v2/';let online=true;
 const resolve=u=>new URL(typeof u==='string'?u:u.url,scope).href;
 const cache={async addAll(files){for(const f of files){assert.ok(fs.existsSync(new URL(resolve(f)).pathname.replace('/play-with-ahmed-v2/','')),f);stores.set(resolve(f),new Response(fs.readFileSync(new URL(resolve(f)).pathname.replace('/play-with-ahmed-v2/',''))))}},async put(r,v){stores.set(resolve(r),v)}};
 const ctx={URL,Response,Request,caches:{open:async()=>cache,keys:async()=>['ahmed-v2-old','personal-site','another-game'],delete:async key=>{deleted.push(key);return true},match:async(r)=>{const u=new URL(resolve(r));u.search='';return stores.get(u.href)?.clone()}},fetch:async()=>{if(!online)throw Error('offline');return new Response('network')},self:{registration:{scope},location:{origin:'https://aahmed339.github.io'},skipWaiting:async()=>{},clients:{claim:async()=>{}},addEventListener:(k,h)=>handlers[k]=h}};
 vm.runInNewContext(fs.readFileSync('sw.js','utf8'),ctx);let install;handlers.install({waitUntil:p=>install=p});await install;let activation;handlers.activate({waitUntil:p=>activation=p});await activation;assert.deepEqual(deleted,['ahmed-v2-old']);online=false;
 for(const url of stores.keys()){let result;handlers.fetch({request:{url,method:'GET',mode:'navigate'},respondWith:p=>result=p});const r=await result;assert.equal(r.status,200,url);assert.ok((await r.arrayBuffer()).byteLength>0)}assert.ok(stores.size>=48);
});
