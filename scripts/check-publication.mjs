import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { allPoradnikPosts, getPublishedPosts } from '../src/data/poradnik.ts';
const dist = fileURLToPath(new URL('../dist/',import.meta.url));
const visible = new Set(getPublishedPosts().map(post=>post.slug));
const walk = dir=>readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):join(dir,e.name));
const files=walk(dist);
const sitemap=files.filter(f=>/sitemap[^/]*\.xml$/.test(f)).map(f=>readFileSync(f,'utf8')).join('\n');
assert.ok(sitemap, 'Brak sitemap w dist');
const hidden=allPoradnikPosts.filter(p=>!visible.has(p.slug));
for(const post of allPoradnikPosts){
  const path=`/poradnik/${post.slug}/`;
  assert.equal(existsSync(join(dist,path,'index.html')),visible.has(post.slug),`Błędna widoczność strony ${path}`);
  assert.equal(sitemap.includes(path),visible.has(post.slug),`Błędna widoczność sitemap ${path}`);
}
for(const f of files.filter(f=>f.endsWith('.html'))){
  const text=readFileSync(f,'utf8');
  for(const post of hidden) assert.ok(!text.includes(`/poradnik/${post.slug}/`),`Przedwczesny link ${post.slug} w ${f}`);
}
console.log(`OK: ${visible.size} publicznych, ${hidden.length} ukrytych w HTML i sitemap.`);
