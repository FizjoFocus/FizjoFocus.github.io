// Sprawdzenie statycznych importów plików i skryptów bez kompilacji Astro.
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const src = join(root, 'src');
const walk = dir => readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(join(dir,e.name)) : join(dir,e.name));
const files = walk(src).filter(f => /\.(astro|ts|js)$/.test(f));
const isFile = p => existsSync(p) && statSync(p).isFile();
const errors = [];
let imports = 0;
for (const file of files) {
  const source = readFileSync(file, 'utf8');
  for (const [,specifier] of source.matchAll(/^\s*import\s+(?:[^;'"\n]*?\sfrom\s*)?['"](\.[^'"]+)['"]/gm)) {
    imports++;
    const path = resolve(dirname(file), specifier);
    if (![path, path+'.astro', path+'.ts', path+'.js', path+'.scss', path+'.css', join(path,'index.ts'), join(path,'index.js')].some(isFile)) {
      errors.push(`${relative(root,file)}: brak importu ${specifier}`);
    }
  }
}
assert.deepEqual(errors, [], 'Nieprawidłowe importy lokalne');
const index = readFileSync(join(src, 'pages/index.astro'), 'utf8');
const sections = ['Dolegliwosci','ZakresTerapii','MetodyPracy','OMnie','Opinie','Cennik','FAQ','Kursy','Poradnik','Kontakt'];
for (const name of sections) {
  assert.ok(isFile(join(src, `sections/home/${name}.astro`)), `Brak sekcji ${name}`);
  assert.equal((index.match(new RegExp(`<${name}\\s*/>`, 'g')) ?? []).length, 1, `Sekcja ${name} powinna występować raz`);
}
console.log(`OK: ${files.length} plików Astro/JS/TS, ${imports} statycznych importów lokalnych, ${sections.length} sekcji strony głównej.`);
console.log('Kontrola nie zastępuje kompilacji Astro ani sprawdzania import.meta.glob.');
