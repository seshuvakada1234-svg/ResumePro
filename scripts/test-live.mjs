import assert from 'node:assert/strict';
const base = new URL(process.env.TEST_BASE_URL || 'https://freeresume.dev');
const get = url => fetch(url,{signal:AbortSignal.timeout(20000)});
const sitemap = await get(new URL('/sitemap.xml',base));
assert.equal(sitemap.status,200);
const urls = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.ok(urls.length>=60);
assert.equal(new Set(urls).size,urls.length);
const links = new Set();
const failures=[];
for(const url of urls){
 try {
  const parsed=new URL(url);
  assert.equal(parsed.origin,base.origin);
  const response=await get(url);
  assert.equal(response.status,200);
  assert.equal(response.url,url);
  const html=await response.text();
  assert.match(html,/<h1\b/i);
  const canonical=[...html.matchAll(/<link\b[^>]*>/gi)].find(m=>/rel=["']canonical["']/i.test(m[0]));
  assert.ok(canonical?.[0].includes(url+'"') || canonical?.[0].includes(url+"'"),'canonical mismatch');
  for(const m of html.matchAll(/href=["'](\/[^"'#?]*)["']/g)){
   const link=new URL(m[1],base);
   if(link.origin===base.origin && !link.pathname.startsWith('/api/') && !link.pathname.startsWith('/_next/')) links.add(link.href);
  }
 }catch(e){failures.push(url+': '+e.message);}
}
for(const url of links){if(urls.includes(url))continue;try{const res=await get(url);assert.ok(res.status<400,'HTTP '+res.status);}catch(e){failures.push(url+': '+e.message);}}
const ads=await get(new URL('/ads.txt',base));assert.equal(ads.status,200);assert.match(await ads.text(),/google\.com,\s*pub-6397085715997255,\s*DIRECT,\s*f08c47fec0942fa0/);
assert.equal((await get(new URL('/nonexistent-quality-test-404',base))).status,404);
assert.equal(failures.length,0,failures.join('\n'));
console.log('Checked',urls.length,'sitemap pages and',links.size,'internal links');
