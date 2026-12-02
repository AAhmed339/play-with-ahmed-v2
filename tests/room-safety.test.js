import test from 'node:test';import assert from 'node:assert/strict';
import {mayCleanRoom,timingError,ROOM_TTL,STALE_TTL} from '../engines/room-safety.js';
test('cleanup excludes active, young, other-owner and malformed rooms',()=>{
 const meta={host:'a',createdAt:1000},now=1000+ROOM_TTL+STALE_TTL;
 assert.equal(mayCleanRoom(meta,now-1000,now,'a'),false);
 assert.equal(mayCleanRoom(meta,1000,now,'b'),false);
 assert.equal(mayCleanRoom(meta,null,2000,'a'),false);
 assert.equal(mayCleanRoom({...meta,createdAt:'0'},null,now,'a'),false);
 assert.equal(mayCleanRoom(meta,now-STALE_TTL,now,'a'),false);
 assert.equal(mayCleanRoom(meta,1000,now,'a'),true);
});
test('timing envelope permits normal jitter and rejects impossible duration',()=>{
 const p={turn:'t',round:1,at:1000},b={action:'stop',turn:'t',round:1,elapsed:1100};
 assert.equal(timingError(p,b,2000),null);
 assert.ok(timingError(p,{...b,elapsed:10000},2000));
 for(const elapsed of [-1,Infinity,NaN,86400001])assert.ok(timingError(p,{...b,elapsed},2000));
 assert.equal(timingError(p,{...b,elapsed:100},2000),null); // not full anti-cheat
});
