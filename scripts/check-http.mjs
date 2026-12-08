// Ręczny test po publikacji; nie jest częścią builda. Nie wysyła formularzy.
import { readdirSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
const pages=join(root,'src/pages');
const site='https://www.fizjofocus.com';
const walk=d=>readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(join(d,e.name)):join(d,e.name));
const routes=walk(pages).filter(p=>p.endsWith('.astro')&&!p.includes('[')&&!p.endsWith('404.astro')).map(p=>{const r=relative(pages,p).replaceAll('\\','/').replace(/\.astro$/,'').replace(/(^|\/)index$/,'');return '/'+r+(r?'/':'')});
const checks=routes.map(path=>({path,status:[200]}));
for(const [path,target] of [['/inne.html','/'],['/dns.html','/metody/dns-wroclaw/'],['/pdtr/','/metody/pdtr-wroclaw/'],['/rehabilitacja-kolana-wroclaw/','/dolegliwosci/rehabilitacja-kolana-wroclaw/']])checks.push({path,target,status:[301,308]});
checks.push({path:'/sitemap-index.xml',status:[200]},{path:'/robots.txt',status:[200]},{path:'/test-nieistniejacej-strony-fizjofocus-404/',status:[404]});
let cursor=0,problems=0;
async function worker(){for(;;){const c=checks[cursor++];if(!c)return;try{
 const res=await fetch(site+c.path,{redirect:'manual',signal:AbortSignal.timeout(12000)});await res.body?.cancel();
 const dest=res.headers.get('location');const matches=!c.target||(dest&&new URL(dest,site+c.path).href===site+c.target);const ok=c.status.includes(res.status)&&matches;if(!ok)problems++;
 console.log(`${ok?'OK':'SPRAWDŹ'} ${res.status} ${c.path}${dest?' -> '+dest:''}${!ok?' (oczekiwano '+c.status.join('/')+(c.target?' -> '+c.target:'')+')':''}`);
 }catch(error){problems++;console.log(`NIEZWERYFIKOWANE ${c.path}: ${error.message}`);}}}
await Promise.all(Array.from({length:4},worker));console.log(`Sprawdzono ${checks.length} adresów, ${problems} do wyjaśnienia. Przekierowania testowane bez podążania za nimi; kontrola wymaga Internetu.`);if(problems)process.exitCode=1;
