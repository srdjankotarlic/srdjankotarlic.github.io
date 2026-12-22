// Pilot on home only. Empty public website ID disables all network requests.
(() => {
  const id = document.currentScript?.dataset.site;
  const host = 'srdjankotarlic.github.io';
  if (!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id || '') ||
      location.origin !== 'https://' + host || !['/', '/index.html'].includes(location.pathname) ||
      navigator.globalPrivacyControl || ['1','yes'].includes(navigator.doNotTrack) ||
      window.umami || window.umamiConfig) return;

  const ppt = 'PPTBridge SK', timer = 'ProTimer';
  const routes = new Map([
    ['https://github.com/sponsors/srdjankotarlic/sponsorships?tier_id=691583', ['buy_sponsors',ppt]],
    ['https://srdjankotarlic.itch.io/pptbridge-sk', ['buy_itch',ppt]],
    ['https://github.com/srdjankotarlic/protimer/releases/download/v2.8.2/ProTimer-Setup-2.8.2.exe', ['download_free',timer]],
    ['https://github.com/srdjankotarlic/protimer/releases/download/v2.8.2/ProTimer-2.8.2-arm64.dmg', ['download_free',timer]],
    [location.origin + '/pptbridge-sk-obs/#demo', ['watch_demo',ppt]],
    [location.origin + '/protimer/#demo', ['watch_demo',timer]]
  ]);
  // Keep only a known source domain. Never forward query values, fragments or titles.
  let referrer = '';
  try {
    const domain = new URL(document.referrer).hostname;
    const source = ['bing.com','google.com','reddit.com','github.com','youtube.com','facebook.com','duckduckgo.com']
      .find(s => domain === s || domain.endsWith('.' + s));
    if (source) referrer = 'https://' + source + '/';
  } catch { /* direct visit */ }
  const page = '/';
  window.umamiConfig = {
    beforeSend(type, p) {
      if (type !== 'event' || p.website !== id) return false;
      const safe = { website:id, hostname:host, url:page, referrer };
      if (!p.name) return safe;
      const product = p.data?.product;
      if (![...routes.values()].some(([n, item]) => n === p.name && item === product)) return false;
      return { ...safe, name:p.name, data:{ product, page } };
    }
  };
  const script = document.createElement('script');
  script.src = 'https://cloud.umami.is/script.js';
  script.referrerPolicy = 'no-referrer';
  script.async = true;
  Object.assign(script.dataset, {websiteId:id, autoTrack:'false', excludeSearch:'true',
    excludeHash:'true', doNotTrack:'true', fetchCredentials:'omit', domains:host});
  script.onload = () => {
    if (!window.umami?.track) return;
    window.umami.track();
    function activate(e) {
      if (e.defaultPrevented || (e.type === 'auxclick' ? e.button !== 1 : e.button !== 0)) return;
      const a = e.target.closest?.('a[href]');
      if (!a || !a.closest('#tools')) return;
      const u = new URL(a.href);
      const key = u.origin + u.pathname + (u.pathname.startsWith('/sponsors/') ? u.search : u.hash);
      const action = routes.get(key);
      if (action) window.umami.track(action[0], {product:action[1],page});
    }
    document.addEventListener('click', activate, {passive:true});
    document.addEventListener('auxclick', activate, {passive:true});
  };
  document.head.append(script);
})();
