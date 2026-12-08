import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const pageFiles = readdirSync(join(root, 'src/pages/metody')).filter(name => name.endsWith('.astro'));
assert.equal(pageFiles.length, 9, 'Oczekiwano 9 podstron metod.');
for (const name of pageFiles) {
  const source = readFileSync(join(root, 'src/pages/metody', name), 'utf8');
  assert.match(source, /<h1(?:\s[^>]*)?>[^<]*Wrocław/, `Nagłówek metody ${name} powinien zawierać miasto.`);
  assert.ok(!source.includes('methodArticles') && !source.includes('<MethodArticle'), `Treść powinna być bezpośrednio w pliku ${name}`);
  for (const suffix of ['zasady','problemy','wizyta','informacje','szkolenia','faq','przygotowanie','praktyka','efekty','bezpieczenstwo']) {
    assert.match(source, new RegExp(`id="[^"\n]+-${suffix}"`), `Brakuje sekcji ${suffix} w ${name}`);
  }
  const faqCount = [...source.matchAll(/aria-controls="faq-[^"\n]+-pacjenci-\d+"/g)].length;
  assert.ok(faqCount >= 4 && faqCount <= 6, `FAQ ${name}: wymagane 4–6 pytań`);
  assert.ok([...source.matchAll(/class="ff-process-steps__item"/g)].length >= 3, `Metoda ${name}: wymagane kroki wizyty`);
  for (const [, path] of source.matchAll(/href="(\/dolegliwosci\/[^"#]+\/)"/g)) {
    assert.ok(existsSync(join(root, 'src/pages', path.slice(1).replace(/\/$/, '') + '.astro')), `Brak strony dolegliwości ${path} z ${name}`);
  }
  for (const [, image] of source.matchAll(/src="(\/img\/Kursy_w_WebP_miniatury\/[^"\n]+)"/g)) {
    const thumb = join(root, 'public', image.slice(1));
    assert.ok(existsSync(thumb), `Brak miniatury certyfikatu ${name}`);
    assert.ok(existsSync(thumb.replace('Kursy_w_WebP_miniatury/', 'Kursy_w_WebP/')), `Brak pełnego certyfikatu ${name}`);
  }
}
assert.ok(existsSync(join(root, 'MATERIALY_ROBOCZE_METOD.md')), 'Brak zachowanych materiałów roboczych metod.');
const schema = readFileSync(join(root, 'src/lib/structuredData.ts'), 'utf8');
const crumbs = readFileSync(join(root, 'src/lib/breadcrumbs.ts'), 'utf8');
assert.ok(schema.includes('getBreadcrumbItems(path, title)'), 'Schemat i HTML powinny współdzielić breadcrumbs');
assert.ok(crumbs.includes("items.push({ name, item: siteUrl + path })"), 'Breadcrumbs powinny wskazywać konkretną stronę');
assert.ok(!schema.includes("'51-657'"), 'Niepoprawny kod pocztowy 51-657');
assert.ok(!schema.includes("'@type': 'FAQPage'"), 'FAQPage nie jest priorytetem w 2026');
console.log('OK: 9 metod, nagłówki, FAQ, źródła, powiązania, certyfikaty i dane strukturalne.');
