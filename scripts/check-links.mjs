// Kontrola przed publikacją. Tryb źródłowy bez Astro, po buildzie kontrola HTML w dist.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const walk = dir => readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(dir,e.name)):join(dir,e.name));
const site = 'https://www.fizjofocus.com';
const errors = new Set(), external = new Set();
const decode = s => s.replace(/&amp;/g,'&').replace(/&quot;/g,'"').replace(/&#39;/g,"'");
const norm = path => path === '/' ? '/' : path.replace(/\/+$/,'')+'/';
const isSite = url => ['www.fizjofocus.com','fizjofocus.com'].includes(url.hostname);
const attrs = tag => Object.fromEntries([...tag.matchAll(/\s([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)].map(m=>[m[1],decode(m[2]??m[3]??m[4])]));
const tags = text => [...text.replace(/<!--[\s\S]*?-->/g,'').replace(/(<(?:script|style)\b[^>]*>)[\s\S]*?<\/(?:script|style)>/gi,'$1').matchAll(/<[a-zA-Z][\w:-]*(?:\s+(?:[^>"']|"[^"]*"|'[^']*')*)?\s*\/?>/g)].map(m=>m[0]);
const built = process.argv.includes('--dist');
const base = join(root,built?'dist':'public');
const pagesDir = join(root,'src/pages');
const routes = new Map(), ids = new Map();
const routeOf = file => {
  const rel=relative(built?base:pagesDir,file).replaceAll('\\','/').replace(/^\.\.\/articles\/poradnik\//,'poradnik/');
  if(built) return rel==='index.html'?'/':rel.endsWith('/index.html')?'/'+rel.slice(0,-10):'/'+rel;
  const route=rel.replace(/\.astro$/,'').replace(/(^|\/)index$/,'');
  return norm('/'+route);
};
const read = f=>readFileSync(f,'utf8');
const idSet = text=>new Set([...text.matchAll(/\s(?:id|name)=["']([^"']+)["']/g)].map(m=>m[1]));
const homeSections = built ? [] : walk(join(root,'src/sections/home')).filter(f=>f.endsWith('.astro'));
const homeSource = built ? '' : homeSections.map(f=>readFileSync(f,'utf8')).join('\n');
const pageFiles = built ? (existsSync(base)?walk(base).filter(f=>f.endsWith('.html')):[]) : [...walk(pagesDir).filter(f=>f.endsWith('.astro')&&!/\[.+\]/.test(f)), ...walk(join(root,'src/articles/poradnik')).filter(f=>f.endsWith('.astro'))];
if (!pageFiles.length) throw Error('Brak HTML w dist. Najpierw npm run build.');
const shared = built ? new Set() : new Set(walk(join(root,'src/components')).filter(f=>f.endsWith('.astro')).flatMap(f=>[...idSet(read(f))]).concat(['main-content']));
for(const f of pageFiles){ const route=routeOf(f); routes.set(route,f); const text=read(f)+(route==='/'?homeSource:''); ids.set(route,new Set([...idSet(text),...shared])); }
let checked=0, fragments=0, images=0;
function check(raw, from, source, checkFragment=true) {
  if(!raw||raw==='#'||/^(tel:|mailto:|sms:|data:|blob:)/i.test(raw)) return;
  let u; try {u=new URL(decode(raw),site+from)}catch{errors.add(`${source}: niepoprawny URL ${raw}`);return;}
  if(!/^https?:$/.test(u.protocol))return;
  if(!isSite(u)){external.add(u.href);return;}
  let path;try{path=decodeURIComponent(u.pathname)}catch{errors.add(`${source}: błędne kodowanie ${raw}`);return;}
  const target=routes.has(path)?path:routes.has(norm(path))?norm(path):null;
  const asset=resolve(base,'.'+path);
  const okAsset=asset.startsWith(resolve(base)+sep) && existsSync(asset)&&statSync(asset).isFile();
  if(!target&&!okAsset){errors.add(`${source}: brak celu ${raw}`);return;}
  checked++;
  if(checkFragment&&target&&u.hash){fragments++;let fragment;try{fragment=decodeURIComponent(u.hash.slice(1))}catch{fragment=u.hash.slice(1)}
    if(!ids.get(target)?.has(fragment))errors.add(`${source}: brak kotwicy ${raw}`);
  }
}
function inspect(text, from, source, isPage){
  const seen=new Set();
  for(const tag of tags(text)){
    const name=tag.match(/^<([\w:-]+)/)?.[1]?.toLowerCase(), a=attrs(tag);
    if(a.id && built){if(seen.has(a.id))errors.add(`${source}: powtórzone id ${a.id}`);seen.add(a.id);}
    if(name==='img'){images++; if(!Object.hasOwn(a,'alt') && (built||! /\balt\s*=\s*\{/.test(tag)))errors.add(`${source}: obraz bez alt ${a.src??''}`);}
    for(const key of ['href','src','data-full','poster']){
      const val=a[key]; if(!val || /[{}]/.test(val) || val.includes('${'))continue;
      if(!built && !isPage && !val.startsWith('/') && !/^https?:/.test(val))continue;
      check(val,from,source,built||isPage||val.startsWith('/'));
    }
    if(a.srcset && !/[{}]/.test(a.srcset) && !a.srcset.startsWith('data:'))for(const item of a.srcset.split(','))check(item.trim().split(/\s+/)[0],from,source,false);
    if(built)for(const key of ['aria-controls','aria-labelledby','aria-describedby'])if(a[key])for(const id of a[key].split(/\s+/))if(!ids.get(from)?.has(id))errors.add(`${source}: ${key} wskazuje brakujące id ${id}`);
  }
}
for(const [route,file] of routes)inspect(read(file),route,relative(root,file),true);
if(!built) for(const file of homeSections) inspect(read(file),'/',relative(root,file),true);
if(!built){
  for(const file of walk(join(root,'src/components')).filter(f=>f.endsWith('.astro')))inspect(read(file),'/',relative(root,file),false);
  // Cytowane ścieżki w danych i skryptach (wyłącznie pełne adresy stron/plików, nie prefiksy).
  for(const folder of ['src/data','src/scripts','src/styles'])for(const file of walk(join(root,folder))){
    const text=read(file);
    for(const m of text.matchAll(/["'](\/(?:dolegliwosci|metody|terapie|okolice|img|icons|fonts|js)\/[^\s"'<>${}]+)["']/g))check(m[1],'/',relative(root,file),false);
    for(const m of text.matchAll(/["'](https?:\/\/[^\s"'<>${}]+)["']/g))if(!isSite(new URL(m[1])))external.add(decode(m[1]));
  }
}
console.log(`Kontrola ${built?'HTML po buildzie':'źródłowa'}: ${routes.size} tras, ${checked} wystąpień lokalnych adresów, ${fragments} kotwic, ${images} znaczników img, ${external.size} unikalnych adresów zewnętrznych.`);
if(process.argv.includes('--external-list'))console.log([...external].sort().join('\n'));
if(errors.size){console.error([...errors].sort().join('\n'));process.exitCode=1;}else console.log('OK: brak błędów w sprawdzonym zakresie.');
console.log('Kontrola nie sprawdza HTTP, dynamicznych zdarzeń ani kontrastu; linki zewnętrzne wymagają osobnej weryfikacji.');
