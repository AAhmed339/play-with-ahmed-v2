import test from 'node:test';
import assert from 'node:assert/strict';
import {liveValueCache} from '../engines/live-value.js';
test('twenty polling clients share a subscription and receive live metadata changes',async()=>{
 let calls=0,next; const cache=liveValueCache((key,cb)=>{calls++;next=cb;return()=>{}});
 const reads=Array.from({length:20},()=>cache.read('v2rooms/123456/meta'));
 next({host:'leader'});assert.equal((await Promise.all(reads)).length,20);assert.equal(calls,1);
 next(null);assert.equal(await cache.read('v2rooms/123456/meta'),null);assert.equal(calls,1);
});
test('subscription errors permit retry and clear releases listeners',async()=>{
 let fail,next,stopped=0; const cache=liveValueCache((key,cb,error)=>{next=cb;fail=error;return()=>stopped++});
 const first=cache.read('room');fail(Error('offline'));await assert.rejects(first,/offline/);
 const retry=cache.read('room');next({host:'same'});assert.deepEqual(await retry,{host:'same'});
 cache.clear();assert.equal(stopped,1);
});
