import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { allPoradnikPosts, poradnikPosts, getLatestPosts, getPostCategories, getReadingMinutes, shouldShowCategoryFilters } from '../src/data/poradnik.ts';
import { articleWordCount, estimateReadingMinutes } from '../src/data/readingTime.ts';
import { makeStructuredData, makeMethodServiceSchema } from '../src/lib/structuredData.ts';
import { siteUrl, businessId, personId, officeVisitPrice, homeVisitPrice, travelPrice, householdVisitPrice } from '../src/lib/siteIdentity.ts';
const root = fileURLToPath(new URL('../', import.meta.url));
const pages = join(root, 'src/pages');
const walk = dir => readdirSync(dir, {withFileTypes:true}).flatMap(e => e.isDirectory() ? walk(join(dir,e.name)) : join(dir,e.name));
const titles = new Set(), descriptions = new Set();
const rows=[];
// Odczyt metadanych z plików Astro bez uruchamiania kompilatora.
const prices = { officeVisitPrice, homeVisitPrice, travelPrice, householdVisitPrice };
const resolvePrices = value => value?.replace(/\$\{(\w+)\}/g, (_, key) => {
  assert.ok(Object.hasOwn(prices, key), `Nieznany parametr metadanych: ${key}`);
  return String(prices[key]);
});
assert.equal(articleWordCount('<article><p>Zażółć gęślą jaźń.</p><nav>nie licz tego</nav></article>'), 3);
assert.equal(estimateReadingMinutes(201), 2);
assert.equal(estimateReadingMinutes(0), 1);
for (const post of allPoradnikPosts) {
  const source=readFileSync(join(root,'src/articles/poradnik',post.slug+'.astro'),'utf8');
  const words=articleWordCount(source);
  assert.ok(words>0, `Brak treści artykułu: ${post.slug}`);
  console.log(`${post.slug}: ${words} słów, ok. ${getReadingMinutes(post,source)} min`);
  assert.ok(post.category.trim());
  for(const date of [post.published,post.updated]) {
    assert.match(date,/^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(date+'T00:00:00Z').toISOString().slice(0,10),date);
  }
  assert.ok(post.updated>=post.published);
}
const synthetic=Array.from({length:5},(_,i)=>({...poradnikPosts[0],slug:`test-${i}`,category:i<2?'Metody':'Nowa kategoria',published:`2030-01-0${i+1}`}));
assert.equal(shouldShowCategoryFilters(synthetic.slice(0,3)),false);
assert.equal(shouldShowCategoryFilters(synthetic),true);
assert.ok(getPostCategories(synthetic).includes('Nowa kategoria'));
assert.equal(getLatestPosts(synthetic)[0].slug,'test-4');
assert.equal(shouldShowCategoryFilters(synthetic.map(x=>({...x,category:'Jedna'}))),false);
for (const file of [...walk(pages).filter(p=>p.endsWith('.astro') && !p.includes('[slug]') && !poradnikPosts.some(post => p === join(pages,'poradnik',post.slug+'.astro'))), ...poradnikPosts.map(post=>join(root,'src/articles/poradnik',post.slug+'.astro'))]) {
  const source=readFileSync(file,'utf8');
  const route=relative(pages,file).replaceAll('\\','/').replace(/^\.\.\/articles\/poradnik\//,'poradnik/').replace(/\.astro$/,'').replace(/(^|\/)index$/,'');
  const path='/' + route.replace(/\/$/,'') + (route && !route.endsWith('/') ? '/' : '');
  let title=source.match(/<Layout\s[^>]*?title="([^"]+)"/s)?.[1];
  let desc=resolvePrices(source.match(/<Layout\s[^>]*?description="([^"]+)"/s)?.[1] ?? source.match(/<Layout\s[^>]*?description=\{`([^`]+)`\}/s)?.[1]);
  let original;
  if(path.startsWith('/metody/')) {
    const heading=source.match(/<h1(?:\s[^>]*)?>([^<]+)<\/h1>/)?.[1];
    const schemaTitle=source.match(/makeMethodServiceSchema\(path, \{ title: ("[^"\n]+"), meta: description \}\)/)?.[1];
    const description=source.match(/const description = ("[^"\n]+"|`[^`\n]+`);/)?.[1];
    assert.ok(heading && schemaTitle && description, `Brak metadanych metody ${path}`);
    desc=description.startsWith('`') ? resolvePrices(description.slice(1,-1)) : JSON.parse(description);
    // Tytuł schematu pochodzi z tej samej strony, bez osobnego pliku z treścią.
    original=makeMethodServiceSchema(path,{title: JSON.parse(schemaTitle), meta: desc});
  } else if (path.startsWith('/poradnik/') && path!='/poradnik/') {
    const post=poradnikPosts.find(x=>path===`/poradnik/${x.slug}/`); assert.ok(post,path);
    title=post.title; desc=post.description;
  }
  assert.ok(title?.trim(),`Brak tytułu ${path}`); assert.ok(desc?.trim(),`Brak opisu ${path}`);
  assert.ok(!titles.has(title),`Powtórzony tytuł ${path}`); assert.ok(!descriptions.has(desc),`Powtórzony opis ${path}`);
  titles.add(title); descriptions.add(desc); rows.push({path,title,description:desc});
  const graph=JSON.parse(makeStructuredData(path,title,original,desc))['@graph'];
  const ids=new Set(graph.map(x=>x['@id'])); assert.equal(ids.size,graph.length,`Powtórzony @id ${path}`);
  assert.ok(ids.has(personId)&&ids.has(businessId),`Brak definicji autora lub gabinetu ${path}`);
  const page=graph.find(x=>x['@id']===siteUrl+path+'#webpage');
  assert.ok(page,`Brak WebPage ${path}`); assert.equal(page.description,desc); assert.equal(page.name,title); assert.equal(page.url,siteUrl+path);
  if(path!='/') {
    const crumbs=graph.find(x=>x['@type']==='BreadcrumbList');
    assert.equal(crumbs.itemListElement.at(-1).item,siteUrl+path);
  }
  if(page.mainEntity) assert.ok(ids.has(page.mainEntity['@id']),`Niezdefiniowany mainEntity ${path}`);
  if (path.startsWith('/poradnik/')&&path!='/poradnik/') {
    const post=graph.find(x=>x['@type']==='BlogPosting'); assert.ok(post,path);
    assert.equal(post.author['@id'],personId); assert.equal(post.publisher['@id'],businessId);
    assert.equal(page.mainEntity['@id'],post['@id']);
  }
}
assert.ok(existsSync(join(pages,'polityka-redakcyjna.astro')));
assert.ok(existsSync(join(root,'public/img/og/og-image-2026.png')));
console.log(`OK: ${rows.length} statycznych tras – unikalne tytuły i opisy, JSON-LD, spójność identyfikatorów, kategorie i szacowanie czasu czytania.`);
console.log('Kontrola źródłowa; nie zastępuje testu HTML po buildzie ani zewnętrznego walidatora Schema.org.');
