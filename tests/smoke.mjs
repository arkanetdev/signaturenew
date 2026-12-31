import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const base=process.env.BASE_URL || 'http://127.0.0.1:3000';
const routes=new Set(['/','/about','/discover','/stone-to-scent','/boutiques','/showcase','/contact','/careers','/career','/blog','/collection','/admin','/sitemap.xml']);
for(const [name,prefix] of [['categories','/editions/'],['products','/collection/'],['careers','/careers/'],['articles','/blog/']]){
  const list=JSON.parse(await readFile('data/store/'+name+'.json','utf8'));
  for (const item of list) if (!['Inactive','Closed','Filled'].includes(item.status)) routes.add(prefix+(item.slug||item.id));
}
const films=new Set();
const images=new Set();
for(const path of routes){
  const r=await fetch(base+path);
  assert.equal(r.status,200,path);
  const html=await r.text();
  if(path!='/sitemap.xml') assert.match(html,/<title>[^<]+/,path);
  if (path.startsWith('/collection/')) {
    assert.match(html,/aria-pressed="true" aria-label="View Packshot"/,path);
    assert.match(html,/aria-label="View (Bottle|Vials)"/,path);
    assert.match(html,/wa\.me\/971567117700/,path);
  }
  for (const m of html.matchAll(/<source [^>]*?src="(\/assets\/[^"]+\.mp4)"/g)) films.add(m[1]);
  for(const match of html.matchAll(/<img [^>]*?src="(\/[^"]+)"/g)) images.add(match[1]);
}
assert.deepEqual([...films].sort(), ['/assets/jade-1280.mp4', '/assets/jade-720.mp4']);
for(const film of films){
  const r=await fetch(base+film,{method:'HEAD'});
  assert.equal(r.status,200,film);
  assert.match(r.headers.get('content-type'),/^video\/mp4/,film);
}
for(const img of images){
  const r=await fetch(base+img,{method:'HEAD'});
  assert.equal(r.status,200,img);
  assert.match(r.headers.get('content-type'),/^image\//,img);
}
assert.equal((await fetch(base+'/api/inbox')).status,401);
console.log(routes.size,'routes and',images.size,'images passed. Private inbox requires sign-in.');
const publicPages = [...routes].filter(path=>!['/career','/admin','/sitemap.xml'].includes(path)).sort();
const sitemap = await (await fetch(base+'/sitemap.xml')).text();
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>new URL(match[1]).pathname).sort();
assert.deepEqual(paths,publicPages);
for(const name of ['favorites','privacy','terms','scent-finder']){
  const response=await fetch(base+'/'+name,{redirect:'manual'});
  assert.equal(response.status,307);
  assert.equal(new URL(response.headers.get('location'),base).hash,'#'+name);
}
console.log(publicPages.length,'distinct public pages in sitemap');
