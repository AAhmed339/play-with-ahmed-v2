import test from 'node:test';import assert from 'node:assert/strict';
import bank from '../assets/questions.js';
const norm=s=>String(s).normalize('NFKC').replace(/[\u064b-\u065f\u0670ـ]/g,'').replace(/[أإآ]/g,'ا').replace(/^ال/,'').trim();
test('easy letters have five questions each for all 28 letters',()=>{
 const letters=[...'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'];
 for(const letter of letters){const items=bank.filter(x=>x.letter===letter&&x.difficulty==='easy');assert.equal(items.length,5,letter);for(const x of items)assert.ok(norm(x.a).startsWith(letter),x.q);}
});
test('all question records have unique prompts, ids, valid levels and nonempty answers',()=>{
 assert.equal(new Set(bank.map(x=>x.id)).size,bank.length);
 assert.equal(new Set(bank.map(x=>x.q.trim())).size,bank.length);
 for(const x of bank){assert.ok(x.q.trim()&&x.a.trim());assert.ok(['easy','medium','hard'].includes(x.difficulty));assert.ok(Array.isArray(x.aliases));}
});
