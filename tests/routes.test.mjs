import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile,access} from 'node:fs/promises';
const names=['','inmersivo','proyectos','caso-bancario','experiencia','capacidades','contacto'];
const paths=names.map(n=>n?'/'+n+'/':'/');
const docs=new Map(await Promise.all(paths.map(async p=>[p,await readFile('dist'+p+'index.html','utf8')])));
const links=h=>[...h.matchAll(/(?:href|src)="([^"]+)"/g)].map(m=>m[1]);
const section=(p,key)=>docs.get(p).split('<section ').find(s=>s.startsWith(key)||s.split('>')[0].includes(key))?.split('</section>')[0];
test('same hero and shared project inventory in both designs',()=>{
 const normalize=s=>s.replace(/(?:href|src)="[^"]+"/g,'').replace(/h1 class="section-title"/g,'h2').replaceAll('</h1>','</h2>');
 assert.equal(normalize(section('/','class="opening"')),normalize(section('/inmersivo/','class="opening"')));
 const inventory=section('/inmersivo/','id="work"');
 for(const word of ['Trama','AutoYa','Gozito','Financial dashboard','HBTX','Plano Vigente','Listaylor','CORA Venue','SalgoID'])assert.ok(inventory.includes(word),word);
 assert.equal(normalize(inventory),normalize(section('/proyectos/','id="work"')));
 for(const [key,path] of [['gozo',4],['background',4],['caso-bancario',3],['capacidades',5],['security',5],['contact',6],['workflow-city',2],['qr-studio',2],['code-art',2],['glass-playground',2]]){
   const id='id="'+key+'"';assert.ok(section('/inmersivo/',id),id);
   assert.equal(normalize(section('/inmersivo/',id)),normalize(section(paths[path],id)));
 }
});
test('deep links, navigation, and local assets resolve in dist',async()=>{
 for(const [p,h] of docs){
  assert.equal((h.match(/<h1\b/g)||[]).length,1,p);
  const nav=links(h.split('<nav ')[1].split('</nav>')[0]);
  assert.equal(nav.length,5);
  if(p!=='/inmersivo/')assert.deepEqual(nav.map(href=>new URL(href,'https://barzelatto.dev'+p).pathname),paths.slice(2));
  else assert.ok(nav.every(s=>s.startsWith('#')));
  for(const href of links(h)){
   if(/^(https:|data:|mailto:)/.test(href))continue;
   const {pathname,hash}=new URL(href,'https://barzelatto.dev'+p);
   await access('dist'+pathname+(pathname.endsWith('/')?'index.html':''));
   if(hash)assert.ok(docs.get(pathname)?.includes('id="'+hash.slice(1)+'"'),p+' '+href);
  }
  assert.doesNotMatch(h,/brochure|BCI\.html|BCI\.pdf|Sebastián Álvarez|localhost|127\.0\.0\.1/i);
 }
});

test('all project previews have descriptions, progress, logic and no source links',()=>{
 for(const [path,h] of docs){
   assert.doesNotMatch(h,/href="[^"]*(github\.com|\.js"|\.mjs")/);
   if(!['/inmersivo/','/proyectos/'].includes(path))continue;
   const items=h.split('<article class="recent-card wk"').slice(1);
   assert.equal(items.length,27);
   for(const item of items){
     const card=item.split('</article>')[0];
     assert.match(card,/<img src=/);
     for(const label of ['Summary','Method','Progress','Status'])assert.ok(card.includes(label+'"'));
   }
 }
});

test('Classic is default and both mode links always reach the correct page',async()=>{
 for(const [path,html] of docs){
   const selector=html.split('<div class="variants"')[1].split('</div>')[0];
   assert.deepEqual(links(selector).map(link=>new URL(link,'https://barzelatto.dev'+path).pathname),['/','/inmersivo/']);
   const active=selector.match(/<a [^>]*aria-current="true"><span data-i18n="(.*?)">/);
   assert.equal(active[1],path==='/inmersivo/'?'immersive':'classic');
   assert.doesNotMatch(html,/diseno-2|Design [12]/);
 }
 assert.ok(!docs.get('/').includes('id="work"'));
 assert.ok(docs.get('/').includes('src="./legacy.js"'));
 const config=JSON.parse(await readFile('vercel.json','utf8'));
 assert.ok(config.redirects.some(r=>r.source==='/diseno-2/'&&r.destination==='/'));
});
