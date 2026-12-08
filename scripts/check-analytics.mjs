import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const source = readFileSync(new URL('../public/js/ff-analytics.js', import.meta.url), 'utf8');
const KEY = 'ff-ga4-preference-v1', PREVIEW_KEY = 'ff-ga4-preview-preference-v1', ID='G-BCN2J5P9Z2';
const future = () => JSON.stringify({value:'allow', until: Date.now()+100000});
function simulate({url='https://www.fizjofocus.com/', stored=null, previewStored=null, legacy=null, gpc=false, dnt=false, disabled=false, dev=false, delayed=false, referrer='https://www.google.com/search?q=private'}={}) {
  const loc = new URL(url), scripts = [], handlers = {}, windowHandlers = {}, store = new Map(), deleted=[];
  if(stored) store.set(KEY,stored);
  if(previewStored) store.set(PREVIEW_KEY,previewStored);
  if(legacy) store.set('ff-analytics-preference-v1',legacy);
  function button() {return {handlers:{},addEventListener(k,f){this.handlers[k]=f;},click(){this.handlers.click();},setAttribute(k,v){this[k]=v;},focus(){}};}
  const allow=button(), deny=button(), opener=button();
  const settings={dataset:{noTrack:String(disabled),devPreview:String(dev)},hidden:true,focus(){},contains(){return false;},querySelector(q){return {'[data-ff-analytics-allow]':allow,'[data-ff-analytics-deny]':deny}[q];}};
  const window={addEventListener(k,f){windowHandlers[k]=f;},setInterval(f){this.tick=f;},innerHeight:500,scrollY:0};
  function finish(script) {script.onload();}
  const document={title:'Tytuł publicznej podstrony',referrer,documentElement:{scrollHeight:2000},get cookie(){return '_ga=abc; _ga_BCN2J5P9Z2=def; other=keep';},set cookie(v){deleted.push(v);},querySelector(q){return q==='[data-ff-analytics-settings]'?settings:opener;},createElement(){return {remove(){}};},head:{appendChild(s){scripts.push(s);if(!delayed)finish(s);}},addEventListener(k,f){handlers[k]=f;}};
  const localStorage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)};
  vm.runInNewContext(source,{URL,document,window,navigator:{globalPrivacyControl:gpc,doNotTrack:dnt?'1':'0'},location:loc,localStorage});
  function click(href, {cal=false,map=false,mapLink=false,reviews=false, trusted=true,aux=false}={}) {
    const a=href?{getAttribute:()=>href,closest:s=>s==='.ff-map-on-demand'&&mapLink||s==='.ff-reviews-platforms, .ff-footer-profiles, .ff-about-page__profiles'&&reviews?{}:null}:null;
    const target={closest(s){return s==='#cal-load'&&cal||s==='[data-map-load]'&&map?{}:s==='a[href]'?a:null;}};
    handlers[aux?'auxclick':'click']({target,isTrusted:trusted,button:aux?1:0});
  }
  return {scripts,allow,deny,opener,settings,click,window,store,finish,deleted,commands(){return Array.from(window.dataLayer||[], x=>JSON.parse(JSON.stringify(Array.from(x))));},events(){return this.commands().filter(x=>x[0]==='event');},storage(key=KEY){windowHandlers.storage({key});},scroll(){window.scrollY=1400;windowHandlers.scroll();}};
}
let t=simulate();assert.equal(t.settings.hidden,false);assert.equal(t.scripts.length,0);t.click('tel:123');assert.equal(t.events().length,0);t.deny.click();assert.equal(t.scripts.length,0);assert.equal(t.settings.hidden,true);
t.opener.click();assert.equal(t.settings.hidden,false);t.allow.click();assert.equal(t.scripts.length,1);assert.equal(t.settings.hidden,true);assert.equal(t.events().length,1);assert.equal(t.events()[0][1],'page_view');assert.equal(t.scripts[0].src,'https://www.googletagmanager.com/gtag/js?id='+ID);assert.equal(t.scripts[0].referrerPolicy,'no-referrer');
const cmds=t.commands();assert.deepEqual(cmds[0],['consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'}]);assert.equal(cmds[1][2].analytics_storage,'granted');const cfg=cmds.find(x=>x[0]==='config');assert.equal(cfg[1],ID);assert.equal(cfg[2].send_page_view,false);assert.equal(cfg[2].allow_google_signals,false);assert.equal(cfg[2].allow_ad_personalization_signals,false);assert.equal(cfg[2].page_referrer,'https://www.google.com/');
const cases=[['tel:+48661228200',{},'click_phone'],['mailto:foo@bar.pl',{},'click_email'],['sms:+48',{},'click_sms'],['/umow-wizyte/',{},'click_booking_page'],['https://cal.com/fizjofocus/fizjoterapia',{},'click_booking'],[null,{cal:true},'click_booking'],['https://www.google.com/maps/dir/?destination=private',{},'click_directions'],[null,{map:true},'click_map'],['https://www.google.com/maps/place/test',{mapLink:true},'click_map'],['https://www.google.com/maps/place/test',{reviews:true},'click_google_reviews'],['https://www.google.com/maps/search/?api=1&query=Fizjo%20Focus%20Fizjoterapia%20-%20Pawe%C5%82%20Kozyra%2C%20Zygmunta%20Wr%C3%B3blewskiego%2025%2C%2051-627%20Wroc%C5%82aw%2C%20Polska&query_place_id=ChIJPRsCtzjpD0cRU27RyAVdQeg',{mapLink:true},'click_map'],['https://www.google.com/maps/search/?api=1&query=Fizjo%20Focus%20Fizjoterapia%20-%20Pawe%C5%82%20Kozyra%2C%20Zygmunta%20Wr%C3%B3blewskiego%2025%2C%2051-627%20Wroc%C5%82aw%2C%20Polska&query_place_id=ChIJPRsCtzjpD0cRU27RyAVdQeg',{reviews:true},'click_google_reviews'],['https://www.google.com/maps/dir/?api=1&destination=Fizjo%20Focus%20Fizjoterapia%20-%20Pawe%C5%82%20Kozyra%2C%20Zygmunta%20Wr%C3%B3blewskiego%2025%2C%2051-627%20Wroc%C5%82aw%2C%20Polska&destination_place_id=ChIJPRsCtzjpD0cRU27RyAVdQeg',{},'click_directions'],['https://www.znanylekarz.pl/profil/pawel-kozyra',{},'click_znanylekarz']];
for(const [url,opts,name] of cases){const before=t.events().length;t.click(url,opts);assert.equal(t.events().length,before+1);assert.equal(t.events().at(-1)[1],name);assert.deepEqual(Object.keys(t.events().at(-1)[2]).sort(),['page_location','page_referrer','page_title','send_to']);}
let count=t.events().length;t.click('https://cal.com.evil.example/');t.click('/o-mnie/');t.click('tel:123',{trusted:false});assert.equal(t.events().length,count);t.scroll();t.scroll();assert.equal(t.events().length,++count);assert.equal(t.events().at(-1)[1],'scroll');t.deny.click();t.click('tel:123');assert.equal(t.events().length,count);assert.equal(t.window['ga-disable-'+ID],true);assert.ok(t.deleted.some(v=>v.startsWith('_ga=')));assert.ok(!t.deleted.some(v=>v.startsWith('other=')));t.allow.click();t.click('tel:123');assert.equal(t.events().length,count+1);assert.equal(t.scripts.length,1);
for(const cfg of [{url:'http://localhost:4321/'},{url:'https://fizjofocus.github.io/'},{gpc:true},{dnt:true},{disabled:true}]){const a=simulate({...cfg,stored:future()});a.allow.click();assert.equal(a.scripts.length,0);assert.equal(a.events().length,0);}
// Podgląd nie zapisuje zgody, nie czyta starych zapisów i nie uruchamia Google.
for (const cfg of [{url:'http://localhost:4321/'},{url:'http://127.0.0.1:4321/'},{url:'http://[::1]:4321/'},{url:'http://192.168.1.20:4321/',dev:true},{url:'https://www.fizjofocus.com/',dev:true}]) {
  const a=simulate({...cfg,stored:future(),previewStored:future()});
  assert.equal(a.settings.hidden,false);assert.equal(a.allow.disabled,false);
  const original=JSON.stringify([...a.store]);
  a.allow.click();assert.equal(a.settings.hidden,true);assert.equal(JSON.stringify([...a.store]),original);
  a.click('tel:123');a.scroll();assert.equal(a.scripts.length,0);assert.equal(a.events().length,0);assert.equal(a.window['ga-disable-'+ID],true);
  a.opener.click();assert.equal(a.settings.hidden,false);a.deny.click();assert.equal(a.settings.hidden,true);assert.equal(JSON.stringify([...a.store]),original);
  assert.equal(simulate({...cfg,previewStored:future(),stored:future()}).settings.hidden,false);
  a.storage();assert.equal(a.settings.hidden,true);
}
assert.equal(simulate({stored:future()}).settings.hidden,true);
assert.equal(simulate({previewStored:future()}).settings.hidden,false);
assert.equal(simulate({url:'https://fizjofocus.github.io/'}).settings.hidden,true);
assert.equal(simulate({gpc:true}).settings.hidden,true);
assert.equal(simulate({dnt:true}).settings.hidden,true);
const medical=simulate({url:'https://www.fizjofocus.com/dolegliwosci/rwa-kulszowa/?email=private#test',stored:future(),referrer:'https://www.fizjofocus.com/poradnik/?name=secret#x'});assert.equal(medical.events()[0][2].page_location,'https://www.fizjofocus.com/dolegliwosci/rwa-kulszowa/');assert.equal(medical.events()[0][2].page_referrer,'https://www.fizjofocus.com/poradnik/');assert.equal(medical.events()[0][2].page_title,'Tytuł publicznej podstrony');medical.store.delete(KEY);medical.storage();medical.click('tel:123');assert.equal(medical.events().length,1);assert.equal(medical.window['ga-disable-'+ID],true);
assert.equal(simulate({legacy:future()}).scripts.length,0);assert.equal(simulate({stored:JSON.stringify({value:'allow',until:1})}).scripts.length,0);
const race=simulate({delayed:true});race.allow.click();race.deny.click();race.finish(race.scripts[0]);assert.equal(race.events().length,0);assert.ok(!race.commands().some(x=>x[0]==='config'));race.allow.click();assert.equal(race.events().length,1);
const booking=simulate({url:'https://www.fizjofocus.com/umow-wizyte/',stored:future()});booking.click('/umow-wizyte/');assert.equal(booking.events().length,1);booking.click(null,{cal:true});assert.equal(booking.events().at(-1)[1],'click_booking');
assert.equal(simulate({url:'https://www.fizjofocus.com/polityka-prywatnosci/',stored:future()}).events().length,1);
console.log('OK: GA4 Basic, zgody, odmowa, cofnięcie, TTL, GPC/DNT, domeny, kliknięcia, scroll, pełne ścieżki bez query/hash, synchronizacja, opóźnione ładowanie; symulacja bez połączenia z Google.');
