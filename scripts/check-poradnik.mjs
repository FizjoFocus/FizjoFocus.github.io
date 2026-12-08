import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { allPoradnikPosts, poradnikPosts, getPublishedPosts, publicationDate } from '../src/data/poradnik.ts';
import { articlePairs, pageArticleRelations, getRelatedArticles, normalizeArticlePath } from '../src/data/relatedArticles.ts';

const root = fileURLToPath(new URL('../', import.meta.url));
const pages = join(root, 'src/pages');
const guide = join(pages, 'poradnik');
const articleDir = join(root, 'src/articles/poradnik');
const slugs = allPoradnikPosts.map(post => post.slug);
const registered = new Set(slugs);
assert.equal(registered.size, slugs.length, 'Poradnik: powtórzony slug w poradnik.ts.');
for (const post of allPoradnikPosts) {
  const {slug} = post;
  assert.match(slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `Nieprawidłowy slug: ${slug}`);
  assert.ok(existsSync(join(articleDir, `${slug}.astro`)), `Poradnik: wpis ${slug} nie ma pliku artykułu.`);
  assert.equal(existsSync(join(guide, `${slug}.astro`)), !post.scheduled, `Poradnik: nieprawidłowy statyczny plik trasy ${slug}.`);
}
for (const dir of [articleDir]) for (const name of readdirSync(dir).filter(name => name.endsWith('.astro') && !['index.astro','[slug].astro'].includes(name))) {
  const slug = name.slice(0, -6);
  assert.ok(registered.has(slug), `Poradnik: plik ${name} nie ma wpisu w poradnik.ts. Nie trzymaj szkiców w src/pages.`);
  // Wprost zapisane odnośniki do przyszłych artykułów prowadziłyby do 404.
  const content = readFileSync(join(dir, name), 'utf8');
  for (const match of content.matchAll(/\bhref\s*=\s*["']\/poradnik\/([a-z0-9-]+)\/?(?:#[^"']*)?["']/g)) {
    const target = allPoradnikPosts.find(post => post.slug === match[1]);
    if (target?.scheduled) {
      assert.ok(content.includes(`getPoradnikPost('/poradnik/${target.slug}/') && <a href="/poradnik/${target.slug}/">`), `${name}: brak warunku widoczności ${target.slug}`);
    }
    assert.ok(registered.has(match[1]), `${name}: link do nieopublikowanego artykułu ${match[1]}. Użyj warunkowego odnośnika albo sekcji powiązanych artykułów.`);
  }
}
for (const path of Object.keys(pageArticleRelations)) {
  assert.equal(path, normalizeArticlePath(path), `Nieprawidłowa ścieżka powiązania ${path}`);
  const file = path === '/' ? 'index.astro' : path.slice(1, -1) + '.astro';
  assert.ok(existsSync(join(pages, file)), `Powiązane artykuły: nie istnieje strona ${path}`);
}
const paths = [...Object.keys(pageArticleRelations), ...slugs.map(slug => `/poradnik/${slug}/`), '/poradnik/', '/polityka-prywatnosci/'];
for (const path of paths) {
  const related = getRelatedArticles(path, poradnikPosts).map(post => post.slug);
  assert.equal(new Set(related).size, related.length, `Powtórzone powiązanie ${path}`);
  assert.ok(related.every(slug => registered.has(slug) && `/poradnik/${slug}/` !== path), `Błędne powiązanie ${path}`);
  if (path !== '/') assert.deepEqual(getRelatedArticles(path.slice(0, -1), poradnikPosts), getRelatedArticles(path, poradnikPosts));
}
for (const [a,b] of articlePairs) {
  assert.notEqual(a,b, 'Artykuł nie może być powiązany sam ze sobą.');
  if (poradnikPosts.some(post=>post.slug===a) && poradnikPosts.some(post=>post.slug===b)) {
    assert.ok(getRelatedArticles(`/poradnik/${a}/`, poradnikPosts).some(post => post.slug === b));
    assert.ok(getRelatedArticles(`/poradnik/${b}/`, poradnikPosts).some(post => post.slug === a));
  }
}
assert.deepEqual(getRelatedArticles('/poradnik/', poradnikPosts), []);
assert.deepEqual(getRelatedArticles('/polityka-prywatnosci/', poradnikPosts), []);
// Testy każdej daty publikacji i strefy czasowej (bez zmiany daty systemowej).
assert.equal(publicationDate(new Date('2026-12-31T22:59:59Z')), '2026-12-31');
assert.equal(publicationDate(new Date('2026-12-31T23:00:00Z')), '2027-01-01');
assert.equal(publicationDate(new Date('2027-06-30T22:00:00Z')), '2027-07-01');
const scheduled = allPoradnikPosts.filter(post=>post.scheduled).sort((a,b)=>a.published.localeCompare(b.published));
assert.equal(getPublishedPosts('2026-12-31').filter(post=>post.scheduled).length, 0);
for (const post of scheduled) {
  const before = new Date(post.published+'T00:00:00Z'); before.setUTCDate(before.getUTCDate()-1);
  assert.ok(!getPublishedPosts(before.toISOString().slice(0,10)).some(p=>p.slug===post.slug));
  assert.equal(getPublishedPosts(post.published).some(p=>p.slug===post.slug), post.approved===true);
  const visible = getPublishedPosts(post.published);
  for (const path of paths) assert.ok(getRelatedArticles(path,visible).every(p=>visible.includes(p)));
}
assert.equal(getPublishedPosts('2026-12-31',true).length, allPoradnikPosts.length);
// Wstrzymanie publikacji mimo nadejścia daty.
if (scheduled.length) {
  const post=scheduled[0], saved=post.approved;
  try {
    post.approved=false;
    assert.ok(!getPublishedPosts(post.published).includes(post));
    assert.ok(getPublishedPosts(post.published,true).includes(post));
    post.approved=undefined;
    assert.ok(!getPublishedPosts(post.published).includes(post));
  } finally { post.approved=saved; }
}
console.log(`OK: ${poradnikPosts.length} publicznych, ${scheduled.length} zaplanowanych; daty, pliki, linki, podgląd i powiązania są zgodne.`);
