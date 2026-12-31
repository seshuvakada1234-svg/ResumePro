import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const source=await readFile(new URL('../constants/templates.ts',import.meta.url),'utf8');
const ids=[...source.matchAll(/\bid: '([^']+)'/g)].map(m=>m[1]);
assert.equal(ids.length,18);
assert.equal(new Set(ids).size,18);
const base=process.env.TEST_BASE_URL||'https://freeresume.dev';
for(const id of ids){
 const res=await fetch(new URL('/templates/'+id,base),{signal:AbortSignal.timeout(20000)});
 assert.equal(res.status,200,id);
 assert.match(await res.text(),/<h1\b/i,id);
 console.log('Template landing page OK:',id);
}
console.log('18 template routes checked; interactive rendering and PDF export require browser testing.');
