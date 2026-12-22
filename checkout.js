// Keep campaign tags across our guides. Never copy arbitrary query strings to a store.
(() => {
  const source = new URLSearchParams(location.search);
  const fields = ['utm_source','utm_medium','utm_campaign','utm_content','utm_term'];
  const winter = Date.now() >= Date.parse('2026-12-18T00:00:00Z') &&
                 Date.now() < Date.parse('2027-01-05T18:00:00Z');
  const salePrices = {'/pptbridge-sk':'$1.40', '/protimer':''};
  for (const link of document.querySelectorAll('a[href]')) {
    if (link.getAttribute('href').startsWith('#')) continue;
    const url = new URL(link.href);
    const product = url.origin === 'https://srdjankotarlic.itch.io' && Object.hasOwn(salePrices,url.pathname);
    const internal = url.origin === location.origin && !link.hasAttribute('download') &&
      /^\/(?:pptbridge-sk-obs|protimer(?!\/kyron-studio)|guides\/(?:obs-pdf-sources|obs-powerpoint-speaker-notes|powerpoint-black-screen-obs|panel-clocks|church-slides-countdown-livestream|hybrid-event-av-rehearsal-checklist)|obs-countdown)\//.test(url.pathname) &&
      /(?:\/|\.html)$/.test(url.pathname);
    if (!product && !internal) continue;
    for (const field of fields) {
      const value = source.get(field);
      if (value && value.length <= 200) url.searchParams.set(field,value);
    }
    if (url.href !== link.href) link.href = url.href;
    if (product && winter && salePrices[url.pathname] && link.classList.contains('instant')) {
      link.append(' · ' + salePrices[url.pathname]);
    }
  }
})();
