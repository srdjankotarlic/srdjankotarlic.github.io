// Run from the repository with Node 20+ using node .github/scripts/check-paths.cjs
const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const path = require('node:path');
const read = file => fs.readFileSync(path.join(__dirname, '../..',file),'utf8');
const home = read('index.html');
const origin = 'https://srdjankotarlic.github.io';
const redirect = home.match(/<script>([\s\S]*?)<\/script>/)[1];
const search = '?utm_source=tech_forum&utm_medium=referral&utm_campaign=slides%20and%20timers&other=private';
for (const [hash,expected] of Object.entries({
  'pptbridge-sk':'/pptbridge-sk-obs/',protimer:'/protimer/',demo:'/pptbridge-sk-obs/#demo',
  rehearse:'/guides/obs-powerpoint-speaker-notes/','protimer-for-obs':'/protimer-for-obs/',
  stagedeck:'/stagedeck/',prompterdeck:'/prompterdeck/','kyron-studio':'/protimer/kyron-studio/',
  'stream-deck-plugin-pack':'/stream-deck-mega-pack/',tools:null,guides:null,contact:null,
  winter:null,'winter-sale-2026':null,'winter-sale-heading':null
})) {
  let actual = null;
  vm.runInNewContext(redirect,{URL,location:{origin,hash:'#'+hash,search,replace:u=>actual=u},window:{addEventListener(){}}});
  const target = new URL(expected || '/',origin);
  target.search=search;
  assert.equal(actual,expected ? target.href : null,hash);
  assert(home.includes('id="'+hash+'"'),hash+' should work without scripting');
}
const offers = {
  'pptbridge-sk':['691583','2','/pptbridge-sk-obs/',['obs-pdf-sources','powerpoint-black-screen-obs','obs-powerpoint-speaker-notes','obs-powerpoint-speaker-notes/id']],
  protimer:[null,null,'/protimer/',['panel-clocks','../obs-countdown']]
};
const sitemap=read('sitemap.xml');
for (const [product,[tier,price,official,topics]] of Object.entries(offers)) {
  const card=home.split('<article id="'+product+'">')[1].split('</article>')[0];
  assert(card.includes('href="'+official+'"'));
  if (price) {
    assert(card.includes('GitHub Sponsors · $'+price+' once'));
    assert(card.includes('Instant download after payment'));
  } else assert(!/\$\d|after payment/.test(card),product+' is free');
  for (const page of ['',...topics,'hybrid-event-av-rehearsal-checklist','church-slides-countdown-livestream']) {
    const url=page?new URL('/guides/'+page+'/',origin):new URL('/',origin);
    const html=page?read(url.pathname+'index.html'):card;
    const doc=page?html:home;
    assert(sitemap.includes('<loc>'+url.href+'</loc>'),url.href);
    assert(doc.includes('rel="canonical" href="'+url.href+'"'));
    assert(doc.includes('src="/checkout.js"'));
    const first=tier?'https://github.com/sponsors/srdjankotarlic/sponsorships?tier_id='+tier:'https://github.com/srdjankotarlic/protimer/releases/download/';
    const idx=[first,'https://srdjankotarlic.itch.io/'+product,'https://kotagimna.gumroad.com/l/'+product].map(u=>html.indexOf('href="'+u));
    assert(idx[0]>=0 && idx[1]>idx[0] && idx[2]>idx[1],product+' '+url.href);
    assert(!/tier_id=(?:696402|692106|692198)/.test(html));
  }
}
const checkout=read('checkout.js');
for(const [date,sale] of [['2026-12-22T00:00:00Z',true],['2027-01-05T18:00:00Z',false]]) {
  const links=[...home.matchAll(/<a ([^>]*?)href="([^"]+)"/g)].map(([,attrs,raw])=>({
    href:new URL(raw.replaceAll('&amp;','&'),origin).href,getAttribute:()=>raw,
    classList:{contains:c=>attrs.includes(c)},hasAttribute:()=>false,append(s){this.price=s}
  }));
  vm.runInNewContext(checkout,{URL,URLSearchParams,location:{origin,search},Date:{parse:Date.parse,now:()=>Date.parse(date)},document:{querySelectorAll:()=>links}});
  const shops=links.filter(a=>a.href.startsWith('https://srdjankotarlic.itch.io/'));
  assert.equal(shops.length,2);
  for (const [i,a] of shops.entries()) {
    const u=new URL(a.href);
    assert.equal(u.searchParams.get('utm_campaign'),'slides and timers');
    assert(!u.searchParams.has('other'));
    assert.equal(a.price,sale?[' · $1.40',undefined][i]:undefined);
  }
  for (const a of links.filter(a=>a.href.includes('tier_id='))) assert(!a.href.includes('utm_'));
}
console.log('OK: old links, anchors, offers, UTM allowlist, sale expiry, canonicals and sitemap');

// The live clock moves after the hidden sales text in the DOM.
const overlay=read('obs-countdown/index.html').match(/<script>([\s\S]*?)<\/script>/)[1];
const label={style:{}}, other={style:{}}, output={};
const panel={style:{},querySelector:s=>s==='strong'?label:output};
let moved=false;
vm.runInNewContext(overlay,{
  URLSearchParams,location:{hash:'#time=30&label=Panel+Q%26A'},
  document:{
    querySelector:s=>({'section':panel,'output':output,'strong':moved?other:label})[s],
    body:{append(node){assert.equal(node,panel);moved=true}}
  },
  clearInterval(){},setInterval(){}
});
assert(moved);
assert.equal(label.textContent,'Panel Q&A');
assert.equal(output.textContent,'00:30');
assert.equal(other.textContent,undefined);
console.log('OK: OBS browser source retains its on-air label');

// Published reference pages must stay discoverable even without client-side JS.
const guidePaths = ['guides/obs-speaker-setup','guides/stream-deck-plugins','stream-deck-icon-packs',
  'games/screen-crew','games/muu-cable-rodeo','games/bonsai-bench','fineart-seo-studio'];
const measurement = read('measure.js');
for (const path of guidePaths) {
  const page = read(path + '/index.html');
  const address = origin + '/' + path + '/';
  assert(home.includes('href="/' + path + '/"'));
  assert(sitemap.includes('<loc>' + address + '</loc>'));
  assert(page.includes('rel="canonical" href="' + address + '"'));
  const entity = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(entity.url, address);
  for (const [,url] of page.matchAll(/href="https:\/\/github.com(\/srdjankotarlic\/[^"]+\/releases\/download\/[^"]+)"/g)) {
    assert(measurement.includes('"' + url + '"'), 'Unrecognized download ' + url);
  }
}
assert(read('guides/obs-powerpoint-speaker-notes/obs-notes-check.pptx').length > 0);
console.log('OK: rehearsal and product pages, canonical URLs and Stream Deck download routes');
