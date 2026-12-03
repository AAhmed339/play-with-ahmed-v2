import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';
test('both home pages keep all four game links within this repository and image exists',()=>{
 for(const file of ['index.html','original-home.html']){
  const html=fs.readFileSync(file,'utf8');
  for(const kind of ['time','letters','party','buzzers'])assert.ok(html.includes('./original-'+kind+'.html'),file+kind);
  for(const [,src]of html.matchAll(/(?:src|href)="(\.\/[^"?#]+)(?:[?#][^"]*)?"/g))assert.ok(fs.existsSync(src),file+': '+src);
  assert.ok(!/href="https:\/\/[^" ]+\.chatgpt\.site/.test(html));
 }
});
