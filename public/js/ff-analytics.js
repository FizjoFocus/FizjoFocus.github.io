/* Fizjo Focus: GA4, Consent Mode v2 Basic, bez tagów reklamowych. */
(() => {
  'use strict';
  const ID = 'G-BCN2J5P9Z2';
  const HOSTS = new Set(['www.fizjofocus.com', 'fizjofocus.com']);
  const KEY = 'ff-ga4-preference-v1';
  const TTL = 180 * 24 * 60 * 60 * 1000;
  const settings = document.querySelector('[data-ff-analytics-settings]');
  const opener = document.querySelector('[data-ff-analytics-open]');
  if (!settings || !opener) return;
  const allow = settings.querySelector('[data-ff-analytics-allow]');
  const deny = settings.querySelector('[data-ff-analytics-deny]');
  // Tryb dev działa również pod adresem IP w sieci lokalnej.
  const preview = settings.dataset.devPreview === 'true' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const production = !preview && location.protocol === 'https:' && HOSTS.has(location.hostname);
  const trackable = settings.dataset.noTrack !== 'true'; // Nie raportujemy dowolnych adresów 404.
  const path = location.pathname.replace(/\/+$/, '') || '/';
  const privacySignal = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1';
  const disabledKey = 'ga-disable-' + ID;
  const consent = (value) => ({analytics_storage:value, ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied'});
  function readPreference() {
    if (!production) return null; // W podglądzie wybór obowiązuje tylko do przeładowania.
    try {
      const p = JSON.parse(localStorage.getItem(KEY) || 'null');
      return p && ['allow','deny'].includes(p.value) && Number.isFinite(p.until) && p.until > Date.now() ? p : null;
    } catch { return null; }
  }
  let preference = readPreference(), loaded = false, loading = false, configured = false, active = false, scrolled = false;
  const permitted = () => production && trackable && !privacySignal() && preference?.value === 'allow' && preference.until > Date.now();
  window[disabledKey] = true;
  function render(open = false) {
    opener.hidden = false;
    allow.disabled = !(production || preview) || (production && privacySignal());
    settings.hidden = !(open || ((preview || (production && !privacySignal())) && (!preference || preference.until <= Date.now())));
    opener.setAttribute('aria-expanded', String(!settings.hidden));
  }
  function cleanReferrer() {
    try {
      const url = new URL(document.referrer);
      if (!['https:', 'http:'].includes(url.protocol)) return '';
      return HOSTS.has(url.hostname) ? url.origin + url.pathname : url.origin + '/';
    } catch { return ''; }
  }
  // Pełna ścieżka publicznej podstrony, bez query string i fragmentu.
  const page = {page_location: location.origin + location.pathname, page_title: document.title, page_referrer: cleanReferrer()};
  function gtag() { window.dataLayer.push(arguments); }
  function send(name, params = {}) {
    if (!permitted() || !active) return;
    gtag('event', name, {...page, ...params, send_to: ID});
  }
  function activate() {
    if (!permitted() || !loaded || active) return;
    window[disabledKey] = false;
    gtag('consent','update',consent('granted'));
    if (!configured) {
      gtag('js', new Date());
      gtag('config', ID, {...page, send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false, cookie_expires: 15552000});
      configured = true;
      active = true;
      send('page_view');
    } else active = true;
    onScroll();
  }
  function start() {
    if (!permitted()) return;
    if (loaded) { activate(); return; }
    if (loading) return;
    loading = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = gtag;
    gtag('consent','default',consent('denied'));
    const script = document.createElement('script');
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.onload = () => { loading = false; loaded = true; activate(); };
    script.onerror = () => { loading = false; script.remove(); };
    document.head.appendChild(script);
  }
  function clearCookies() {
    for (const pair of document.cookie.split(';')) {
      const name = pair.split('=')[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) continue;
      for (const domain of ['', '; Domain=' + location.hostname, '; Domain=fizjofocus.com']) {
        document.cookie = name + '=; Max-Age=0; Path=/' + domain + '; SameSite=Lax; Secure';
      }
    }
  }
  function stop() {
    window[disabledKey] = true;
    if (active) { active = false; gtag('consent','update',consent('denied')); }
    if (production) clearCookies();
  }
  function reconcile() { if (permitted()) start(); else stop(); }
  function choose(value) {
    if (value === 'allow' && (!(production || preview) || (production && privacySignal()))) return;
    preference = {value, until: Date.now() + TTL};
    if (production) { try { localStorage.setItem(KEY, JSON.stringify(preference)); localStorage.removeItem('ff-analytics-preference-v1'); } catch { /* wybór w obrębie strony */ } }
    reconcile();
    render();
    if (settings.contains(document.activeElement)) opener.focus({preventScroll:true});
  }
  allow.addEventListener('click', () => choose('allow'));
  deny.addEventListener('click', () => choose('deny'));
  opener.addEventListener('click', () => { render(settings.hidden); if (!settings.hidden) settings.focus({preventScroll:true}); });
  window.addEventListener('storage', (event) => {
    if (production && (event.key === KEY || event.key === null)) { preference = readPreference(); reconcile(); render(); }
  });
  // Sprawdzaj również wygaśnięcie zgody w długo otwartej karcie.
  function checkExpiry() {
    if (preference && preference.until <= Date.now()) { preference = null; reconcile(); render(); }
    else if (active && !permitted()) { stop(); render(); }
  }
  window.setInterval(checkExpiry, 1000 * 30);
  window.addEventListener('pageshow', () => { checkExpiry(); reconcile(); });
  // Delegacja obejmuje linki dynamiczne oraz przyciski w mobilnym pasku.
  function classify(target) {
    if (!target || typeof target.closest !== 'function') return null;
    if (target.closest('#cal-load')) return 'click_booking';
    if (target.closest('[data-map-load]')) return 'click_map';
    const a = target.closest('a[href]');
    if (!a) return null;
    const href = a.getAttribute('href') || '';
    if (/^tel:/i.test(href)) return 'click_phone';
    if (/^mailto:/i.test(href)) return 'click_email';
    if (/^sms:/i.test(href)) return 'click_sms';
    let url;
    try { url = new URL(href, location.href); } catch { return null; }
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    if (HOSTS.has(url.hostname) && /^\/umow-wizyte\/?$/.test(url.pathname)) return path !== '/umow-wizyte' ? 'click_booking_page' : null;
    if (['cal.com', 'app.cal.com'].includes(url.hostname)) return 'click_booking';
    if (['znanylekarz.pl', 'www.znanylekarz.pl'].includes(url.hostname)) return 'click_znanylekarz';
    if (['google.com', 'www.google.com', 'maps.google.com', 'google.pl', 'www.google.pl', 'maps.app.goo.gl'].includes(url.hostname)) {
      if (/^\/maps\/dir(?:\/|$)/.test(url.pathname)) return 'click_directions';
      if (a.closest('.ff-map-on-demand')) return 'click_map';
      if (a.closest('.ff-reviews-platforms, .ff-footer-profiles, .ff-about-page__profiles') || /^\/maps\/place(?:\/|$)/.test(url.pathname)) return 'click_google_reviews';
      if (/^\/maps(?:\/|$)/.test(url.pathname) || url.hostname === 'maps.app.goo.gl') return 'click_map';
    }
    return null;
  }
  function onClick(event) {
    if (!permitted() || !event.isTrusted) return;
    const name = classify(event.target);
    if (name) send(name);
  }
  function onScroll() {
    if (scrolled || !active || !permitted()) return;
    const height = document.documentElement.scrollHeight;
    if (height <= window.innerHeight || (window.scrollY + window.innerHeight) / height < .9) return;
    scrolled = true;
    send('scroll', {percent_scrolled:90});
  }
  document.addEventListener('click', onClick, true);
  document.addEventListener('auxclick', (event) => { if (event.button === 1 && event.target?.closest?.('a[href]')) onClick(event); }, true);
  window.addEventListener('scroll', onScroll, {passive:true});
  render();
  reconcile();
})();
