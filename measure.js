// Shared by GitHub Pages. An empty website ID, DNT or GPC disables measurement.
(() => {
  // Explicit browser opt-out. Never report visits to this control.
  if (location.hash === '#sk-analytics' && location.pathname === '/') {
    const panel = document.createElement('dialog');
    const label = document.createElement('p');
    const button = document.createElement('button');
    panel.append(label, button);
    document.body.append(panel);
    function render() {
      try {
        const off = localStorage.getItem('umami.disabled') === '1';
        label.textContent = off ? 'Analytics excluded in this browser' : 'Browser analytics preferences';
        button.textContent = off ? 'Undo exclusion' : 'Exclude this browser';
        button.onclick = () => {
          try {
            if (off) localStorage.removeItem('umami.disabled');
            else localStorage.setItem('umami.disabled','1');
            render();
          } catch { label.textContent = 'Storage unavailable'; }
        };
      } catch { label.textContent = 'Storage unavailable'; }
    }
    render();
    panel.showModal();
    return;
  }
  const excluded = () => {
    try { return window.localStorage?.getItem('umami.disabled') === '1'; }
    catch { return true; }
  };
  if (excluded()) return;
  const id = document.currentScript?.dataset.site;
  const host = 'srdjankotarlic.github.io';
  if (!/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(id || '') ||
      location.origin !== 'https://' + host ||
      navigator.globalPrivacyControl || ['1','yes'].includes(navigator.doNotTrack) ||
      window.umami || window.umamiConfig) return;

  // Only published product and guide URLs can become analytics data.
  const page = location.pathname.replace(/\/index\.html$/, '/');
  const pages = new Set([
    "/",
    "/guides/church-slides-countdown-livestream/",
    "/guides/hybrid-event-av-rehearsal-checklist/",
    "/guides/news-ticker-obs-vmix/",
    "/guides/obs-pdf-sources/",
    "/guides/obs-powerpoint-speaker-notes/",
    "/guides/obs-powerpoint-speaker-notes/id/",
    "/guides/panel-clocks/",
    "/guides/powerpoint-black-screen-obs/",
    "/guides/resolume-layer-test/",
    "/guides/selected-or-live/",
    "/guides/stream-deck-icons-live-production/",
    "/guides/ticker-alpha/",
    "/guides/webcam-eyeline/",
    "/pptbridge-sk-obs/",
    "/pptbridge-sk-obs/de/",
    "/pptbridge-sk-obs/es/",
    "/pptbridge-sk-obs/fr/",
    "/pptbridge-sk-obs/guides/",
    "/pptbridge-sk-obs/guides/church-livestream-powerpoint-obs.html",
    "/pptbridge-sk-obs/guides/companion-stream-deck-powerpoint-obs.html",
    "/pptbridge-sk-obs/guides/de/",
    "/pptbridge-sk-obs/guides/de/companion-stream-deck-powerpoint-obs.html",
    "/pptbridge-sk-obs/guides/de/obs-powerpoint-plugin.html",
    "/pptbridge-sk-obs/guides/de/pdf-slides-presenter-view-obs.html",
    "/pptbridge-sk-obs/guides/de/powerpoint-obs-without-display-capture.html",
    "/pptbridge-sk-obs/guides/de/powerpoint-presenter-notes-obs.html",
    "/pptbridge-sk-obs/guides/es/",
    "/pptbridge-sk-obs/guides/es/companion-stream-deck-powerpoint-obs.html",
    "/pptbridge-sk-obs/guides/es/obs-powerpoint-plugin.html",
    "/pptbridge-sk-obs/guides/es/pdf-slides-presenter-view-obs.html",
    "/pptbridge-sk-obs/guides/es/powerpoint-obs-without-display-capture.html",
    "/pptbridge-sk-obs/guides/es/powerpoint-presenter-notes-obs.html",
    "/pptbridge-sk-obs/guides/fr/",
    "/pptbridge-sk-obs/guides/fr/companion-stream-deck-powerpoint-obs.html",
    "/pptbridge-sk-obs/guides/fr/obs-powerpoint-plugin.html",
    "/pptbridge-sk-obs/guides/fr/pdf-slides-presenter-view-obs.html",
    "/pptbridge-sk-obs/guides/fr/powerpoint-obs-without-display-capture.html",
    "/pptbridge-sk-obs/guides/fr/powerpoint-presenter-notes-obs.html",
    "/pptbridge-sk-obs/guides/it/",
    "/pptbridge-sk-obs/guides/it/companion-stream-deck-powerpoint-obs.html",
    "/pptbridge-sk-obs/guides/it/obs-powerpoint-plugin.html",
    "/pptbridge-sk-obs/guides/it/pdf-slides-presenter-view-obs.html",
    "/pptbridge-sk-obs/guides/it/powerpoint-obs-without-display-capture.html",
    "/pptbridge-sk-obs/guides/it/powerpoint-presenter-notes-obs.html",
    "/pptbridge-sk-obs/guides/ja/",
    "/pptbridge-sk-obs/guides/ja/companion-stream-deck-powerpoint-obs.html",
    "/pptbridge-sk-obs/guides/ja/obs-powerpoint-plugin.html",
    "/pptbridge-sk-obs/guides/ja/pdf-slides-presenter-view-obs.html",
    "/pptbridge-sk-obs/guides/ja/powerpoint-obs-without-display-capture.html",
    "/pptbridge-sk-obs/guides/ja/powerpoint-presenter-notes-obs.html",
    "/pptbridge-sk-obs/guides/ko/",
    "/pptbridge-sk-obs/guides/ko/companion-stream-deck-powerpoint-obs.html",
    "/pptbridge-sk-obs/guides/ko/obs-powerpoint-plugin.html",
    "/pptbridge-sk-obs/guides/ko/pdf-slides-presenter-view-obs.html",
    "/pptbridge-sk-obs/guides/ko/powerpoint-obs-without-display-capture.html",
    "/pptbridge-sk-obs/guides/ko/powerpoint-presenter-notes-obs.html",
    "/pptbridge-sk-obs/guides/obs-powerpoint-plugin.html",
    "/pptbridge-sk-obs/guides/pdf-slides-presenter-view-obs.html",
    "/pptbridge-sk-obs/guides/powerpoint-obs-without-display-capture.html",
    "/pptbridge-sk-obs/guides/powerpoint-presenter-notes-obs.html",
    "/pptbridge-sk-obs/guides/pt-br/",
    "/pptbridge-sk-obs/guides/pt-br/companion-stream-deck-powerpoint-obs.html",
    "/pptbridge-sk-obs/guides/pt-br/obs-powerpoint-plugin.html",
    "/pptbridge-sk-obs/guides/pt-br/pdf-slides-presenter-view-obs.html",
    "/pptbridge-sk-obs/guides/pt-br/powerpoint-obs-without-display-capture.html",
    "/pptbridge-sk-obs/guides/pt-br/powerpoint-presenter-notes-obs.html",
    "/pptbridge-sk-obs/it/",
    "/pptbridge-sk-obs/ja/",
    "/pptbridge-sk-obs/ko/",
    "/pptbridge-sk-obs/pt-br/",
    "/prompterdeck/",
    "/prompterdeck/church-teleprompter.html",
    "/prompterdeck/obs-teleprompter.html",
    "/prompterdeck/powerpoint-speaker-notes.html",
    "/prompterdeck/skip-a-paragraph.html",
    "/prompterdeck/teleprompter-for-mac.html",
    "/prompterdeck/teleprompter-for-pc.html",
    "/prompterdeck/teleprompter-for-zoom.html",
    "/protimer-for-obs/",
    "/protimer/",
    "/protimer/companion-stage-timer/",
    "/protimer/companion-stage-timer/de/",
    "/protimer/companion-stage-timer/es/",
    "/protimer/companion-stage-timer/fr/",
    "/protimer/companion-stage-timer/it/",
    "/protimer/companion-stage-timer/ja/",
    "/protimer/companion-stage-timer/ko/",
    "/protimer/companion-stage-timer/pt-br/",
    "/protimer/de/",
    "/protimer/es/",
    "/protimer/fr/",
    "/protimer/free-stage-timer/",
    "/protimer/free-stage-timer/de/",
    "/protimer/free-stage-timer/es/",
    "/protimer/free-stage-timer/fr/",
    "/protimer/free-stage-timer/it/",
    "/protimer/free-stage-timer/ja/",
    "/protimer/free-stage-timer/ko/",
    "/protimer/free-stage-timer/pt-br/",
    "/protimer/guides/",
    "/protimer/guides/bitfocus-companion-stage-timer.html",
    "/protimer/guides/church-countdown-timer.html",
    "/protimer/guides/conference-stage-timer-setup.html",
    "/protimer/guides/confidence-monitor-software.html",
    "/protimer/guides/de/",
    "/protimer/guides/de/bitfocus-companion-stage-timer.html",
    "/protimer/guides/de/conference-stage-timer-setup.html",
    "/protimer/guides/de/obs-countdown-timer-phone-remote.html",
    "/protimer/guides/de/warning-colors-overtime-speaker-messages.html",
    "/protimer/guides/es/",
    "/protimer/guides/es/bitfocus-companion-stage-timer.html",
    "/protimer/guides/es/conference-stage-timer-setup.html",
    "/protimer/guides/es/obs-countdown-timer-phone-remote.html",
    "/protimer/guides/es/warning-colors-overtime-speaker-messages.html",
    "/protimer/guides/fr/",
    "/protimer/guides/fr/bitfocus-companion-stage-timer.html",
    "/protimer/guides/fr/conference-stage-timer-setup.html",
    "/protimer/guides/fr/obs-countdown-timer-phone-remote.html",
    "/protimer/guides/fr/warning-colors-overtime-speaker-messages.html",
    "/protimer/guides/hide-obs-timer-without-black-screen.html",
    "/protimer/guides/it/",
    "/protimer/guides/it/bitfocus-companion-stage-timer.html",
    "/protimer/guides/it/conference-stage-timer-setup.html",
    "/protimer/guides/it/obs-countdown-timer-phone-remote.html",
    "/protimer/guides/it/warning-colors-overtime-speaker-messages.html",
    "/protimer/guides/ja/",
    "/protimer/guides/ja/bitfocus-companion-stage-timer.html",
    "/protimer/guides/ja/conference-stage-timer-setup.html",
    "/protimer/guides/ja/obs-countdown-timer-phone-remote.html",
    "/protimer/guides/ja/warning-colors-overtime-speaker-messages.html",
    "/protimer/guides/ko/",
    "/protimer/guides/ko/bitfocus-companion-stage-timer.html",
    "/protimer/guides/ko/conference-stage-timer-setup.html",
    "/protimer/guides/ko/obs-countdown-timer-phone-remote.html",
    "/protimer/guides/ko/warning-colors-overtime-speaker-messages.html",
    "/protimer/guides/obs-countdown-timer-phone-remote.html",
    "/protimer/guides/obs-lower-thirds.html",
    "/protimer/guides/presentation-timer.html",
    "/protimer/guides/pt-br/",
    "/protimer/guides/pt-br/bitfocus-companion-stage-timer.html",
    "/protimer/guides/pt-br/conference-stage-timer-setup.html",
    "/protimer/guides/pt-br/obs-countdown-timer-phone-remote.html",
    "/protimer/guides/pt-br/warning-colors-overtime-speaker-messages.html",
    "/protimer/guides/warning-colors-overtime-speaker-messages.html",
    "/protimer/it/",
    "/protimer/ja/",
    "/protimer/ko/",
    "/protimer/kyron-studio/",
    "/protimer/kyron-studio/de/",
    "/protimer/kyron-studio/es/",
    "/protimer/kyron-studio/fr/",
    "/protimer/kyron-studio/it/",
    "/protimer/kyron-studio/ja/",
    "/protimer/kyron-studio/ko/",
    "/protimer/kyron-studio/pt-br/",
    "/protimer/kyron-studio/sr/",
    "/protimer/obs-stage-timer/",
    "/protimer/obs-stage-timer/de/",
    "/protimer/obs-stage-timer/es/",
    "/protimer/obs-stage-timer/fr/",
    "/protimer/obs-stage-timer/it/",
    "/protimer/obs-stage-timer/ja/",
    "/protimer/obs-stage-timer/ko/",
    "/protimer/obs-stage-timer/pt-br/",
    "/protimer/press/",
    "/protimer/pt-br/",
    "/protimer/watch/",
    "/stagedeck/",
    "/stagedeck/guides/church-presentation-software-powerpoint.html",
    "/stagedeck/guides/conference-presentation-playback.html",
    "/stagedeck/guides/pdf-fullscreen-projector.html",
    "/stagedeck/guides/powerpoint-presenter-view-second-monitor.html",
    "/stagedeck/guides/presenter-view-on-wrong-screen.html",
    "/stagedeck/guides/propresenter-alternative-powerpoint.html",
    "/stagedeck/guides/stagedeck-user-guide.html",
    "/stagedeck/guides/stream-deck-xl-powerpoint.html",
    "/stagedeck/guides/switch-between-powerpoint-presentations.html",
    "/stagedeck/handover/",
    "/stagedeck/run-of-show/",
    "/stream-deck-mega-pack/",
    "/stream-deck-mega-pack/atem/",
    "/stream-deck-mega-pack/christmas/",
    "/stream-deck-mega-pack/davinci-resolve/",
    "/stream-deck-mega-pack/davinci-resolve/frame-check/",
    "/stream-deck-mega-pack/davinci-resolve/frame-check/de.html",
    "/stream-deck-mega-pack/obs/",
    "/stream-deck-mega-pack/productivity/",
    "/stream-deck-mega-pack/resolume/",
    "/stream-deck-mega-pack/vmix/",
    "/stream-deck-materials/",
    "/stream-deck-mac-control/",
    "/stream-deck-mac-control/functions.html",
    "/stream-deck-werewolf/",
    "/stream-deck-werewolf/functions.html",
    "/stream-deck-live-icons/",
    "/guides/stream-deck-plugins/",
    "/guides/obs-speaker-setup/",
    "/stream-deck-icon-packs/",
    "/stream-deck-materials/convert-images-finder-stream-deck-mac.html",
    "/stream-deck-materials/functions.html",
    "/stream-deck-materials/mac-cpu-battery-network-stream-deck.html",
    "/stream-deck-materials/mute-mac-microphone-stream-deck.html",
    "/stream-deck-materials/tile-windows-stream-deck-mac.html"
  ]);
  if (!pages.has(page)) return;
  const routes = {
    "buy_itch": {
      "/kyron-studio": "Kyron Studio",
      "/pptbridge-sk": "PPTBridge SK",
      "/prompterdeck/purchase": "PrompterDeck",
      "/protimer-for-obs": "ProTimer for OBS",
      "/stagedeck": "StageDeck",
      "/stagedeck/purchase": "StageDeck",
      "/stream-deck-plugin-pack": "Stream Deck Mega Pack",
      "/materials-stream-deck-mac": "Stream Deck Mac Toolkit",
      "/kerf-stream-deck-mac": "Stream Deck Mac Control",
      "/werewolf-stream-deck-mac": "Stream Deck Werewolf",
      "/kerf-live": "Stream Deck Live Icons"
    },
    "buy_sponsors": {
      "/sponsors/srdjankotarlic/sponsorships?tier_id=691583": "PPTBridge SK",
      "/sponsors/srdjankotarlic/sponsorships?tier_id=696401": "Stream Deck Mega Pack",
      "/sponsors/srdjankotarlic/sponsorships?tier_id=702905": "Kyron Studio",
      "/sponsors/srdjankotarlic/sponsorships?tier_id=702906": "Stream Deck Mac Toolkit",
      "/sponsors/srdjankotarlic/sponsorships?tier_id=702908": "Stream Deck Mac Control",
      "/sponsors/srdjankotarlic/sponsorships?tier_id=702909": "Stream Deck Werewolf",
      "/sponsors/srdjankotarlic/sponsorships?tier_id=700554": "StageDeck",
      "/sponsors/srdjankotarlic/sponsorships?tier_id=700555": "PrompterDeck",
      "/sponsors/srdjankotarlic/sponsorships?tier_id=700558": "ProTimer for OBS"
    },
    "download_free": {
      "/srdjankotarlic/prompterdeck/releases/download/trial-v1.4.1/PrompterDeck-Trial-Mac-universal.dmg": "PrompterDeck",
      "/srdjankotarlic/prompterdeck/releases/download/free-v1.4.0/PrompterDeck-Free-Mac-universal.dmg": "PrompterDeck",
      "/srdjankotarlic/prompterdeck/releases/download/trial-v1.4.1/PrompterDeck-Trial-Windows-x64.exe": "PrompterDeck",
      "/srdjankotarlic/prompterdeck/releases/download/free-v1.4.0/PrompterDeck-Free-Windows-x64.exe": "PrompterDeck",
      "/srdjankotarlic/protimer/releases/download/v2.8.2/ProTimer-2.8.2-arm64.dmg": "ProTimer",
      "/srdjankotarlic/protimer/releases/download/v2.8.2/ProTimer-2.8.2-portable.exe": "ProTimer",
      "/srdjankotarlic/protimer/releases/download/v2.8.2/ProTimer-Setup-2.8.2.exe": "ProTimer",
      "/srdjankotarlic/stagedeck/releases/download/v0.7.1/StageDeck-Trial-Mac-universal.dmg": "StageDeck",
      "/srdjankotarlic/stagedeck/releases/download/v0.7.0/StageDeck-Free-Mac-universal.dmg": "StageDeck",
      "/srdjankotarlic/stagedeck/releases/download/v0.7.1/StageDeck-Trial-Windows-x64.exe": "StageDeck",
      "/srdjankotarlic/stagedeck/releases/download/v0.7.0/StageDeck-Free-Windows-x64.exe": "StageDeck",
      "/srdjankotarlic/stream-deck-mega-pack/releases/download/free-v1.0/peach-cut-lite-0.2.2.zip": "Stream Deck Mega Pack",
      "/srdjankotarlic/stream-deck-mega-pack/releases/download/free-v1.0/prism-resolume-lite-0.2.2.zip": "Stream Deck Mega Pack",
      "/srdjankotarlic/stream-deck-mega-pack/releases/download/free-v2.0/Broadcast_Desk_Free_v1.2.0.zip": "Stream Deck Mega Pack",
      "/srdjankotarlic/stream-deck-mega-pack/releases/download/free-v2.0/cipher-obs-lite-1.0.0.zip": "Stream Deck Mega Pack",
      "/srdjankotarlic/stream-deck-mega-pack/releases/download/free-v2.0/NorthPoleControl_Free_Starter_v1.0.0.zip": "Stream Deck Mega Pack",
      "/srdjankotarlic/stream-deck-mega-pack/releases/download/free-v2.0/OnAirControl_ATEM_Free_Starter_v1.0.0.zip": "Stream Deck Mega Pack",
      "/srdjankotarlic/stream-deck-mega-pack/releases/download/free-v2.0/OnAirControl_OBS_Free_Starter_v1.0.0.zip": "Stream Deck Mega Pack",
      "/srdjankotarlic/stream-deck-mega-pack/releases/download/free-v2.0/OnAirControl_Resolume_Free_Starter_v1.0.0.zip": "Stream Deck Mega Pack",
      "/srdjankotarlic/stream-deck-mega-pack/releases/download/free-v2.0/OnAirControl_vMix_Free_Starter_v1.0.0.zip": "Stream Deck Mega Pack",
      "/srdjankotarlic/stream-deck-mega-pack/releases/download/free-v2.0/orbit-desk-lite-1.0.0.zip": "Stream Deck Mega Pack",
      "/srdjankotarlic/stream-deck-mega-pack/releases/download/free-v2.0/peach-cut-lite-1.0.0.zip": "Stream Deck Mega Pack",
      "/srdjankotarlic/stream-deck-mega-pack/releases/download/free-v2.0/Porcelain_Free_v1.1.0.zip": "Stream Deck Mega Pack",
      "/srdjankotarlic/stream-deck-mega-pack/releases/download/free-v2.0/prism-resolume-lite-1.0.0.zip": "Stream Deck Mega Pack",
      "/srdjankotarlic/stream-deck-mega-pack/releases/download/free-v2.0/relay-vmix-lite-1.0.0.zip": "Stream Deck Mega Pack",
      "/srdjankotarlic/stream-deck-materials/releases/download/v1.0.0/Papercut-Free-1.0.0.streamDeckPlugin": "Stream Deck Mac Toolkit"
    },
    "video_play": {
      "/guides/obs-pdf-sources/demo.mp4": "PPTBridge SK",
      "/guides/panel-clocks/demo.mp4": "ProTimer",
      "/guides/resolume-layer-test/demo.mp4": "Stream Deck Mega Pack",
      "/guides/selected-or-live/demo.mp4": "StageDeck",
      "/guides/ticker-alpha/demo.mp4": "Kyron Studio",
      "/guides/webcam-eyeline/demo.mp4": "PrompterDeck",
      "/pptbridge-rehearsal.mp4": "PPTBridge SK",
      "/pptbridge-sk-obs/assets/pptbridge-demo-short.mp4": "PPTBridge SK",
      "/prompterdeck/video/prompterdeck-promo.mp4": "PrompterDeck",
      "/prompterdeck/video/skip-a-paragraph.mp4": "PrompterDeck",
      "/protimer-for-obs/assets/protimer-for-obs.mp4": "ProTimer for OBS",
      "/protimer/demo.mp4": "ProTimer",
      "/protimer/kyron-studio/demo/kyron-ticker-demo.mp4": "Kyron Studio",
      "/protimer/live-panel.mp4": "ProTimer",
      "/stagedeck/handover/StageDeck-handover.mp4": "StageDeck",
      "/stagedeck/media/stagedeck-demo.mp4": "StageDeck",
      "/stream-deck-mega-pack/davinci-resolve/frame-check/one-frame-check.mp4": "Stream Deck Mega Pack"
    },
    "watch_demo": {
      "/pptbridge-sk-obs/#demo": "PPTBridge SK",
      "/pptbridge-sk-obs/assets/pptbridge-demo-full.mp4": "PPTBridge SK",
      "/pptbridge-sk-obs/assets/pptbridge-demo-short.mp4": "PPTBridge SK",
      "/pptbridge-sk-obs/de/#demo": "PPTBridge SK",
      "/pptbridge-sk-obs/es/#demo": "PPTBridge SK",
      "/pptbridge-sk-obs/fr/#demo": "PPTBridge SK",
      "/pptbridge-sk-obs/guides/de/obs-powerpoint-plugin.html#demo": "PPTBridge SK",
      "/pptbridge-sk-obs/guides/es/obs-powerpoint-plugin.html#demo": "PPTBridge SK",
      "/pptbridge-sk-obs/guides/fr/obs-powerpoint-plugin.html#demo": "PPTBridge SK",
      "/pptbridge-sk-obs/guides/it/obs-powerpoint-plugin.html#demo": "PPTBridge SK",
      "/pptbridge-sk-obs/guides/ja/obs-powerpoint-plugin.html#demo": "PPTBridge SK",
      "/pptbridge-sk-obs/guides/ko/obs-powerpoint-plugin.html#demo": "PPTBridge SK",
      "/pptbridge-sk-obs/guides/obs-powerpoint-plugin.html#demo": "PPTBridge SK",
      "/pptbridge-sk-obs/guides/pt-br/obs-powerpoint-plugin.html#demo": "PPTBridge SK",
      "/pptbridge-sk-obs/it/#demo": "PPTBridge SK",
      "/pptbridge-sk-obs/ja/#demo": "PPTBridge SK",
      "/pptbridge-sk-obs/ko/#demo": "PPTBridge SK",
      "/pptbridge-sk-obs/pt-br/#demo": "PPTBridge SK",
      "/prompterdeck/#demo": "PrompterDeck",
      "/prompterdeck/skip-a-paragraph.html": "PrompterDeck",
      "/prompterdeck/video/prompterdeck-promo.mp4": "PrompterDeck",
      "/prompterdeck/video/skip-a-paragraph.mp4": "PrompterDeck",
      "/protimer-for-obs/#film": "ProTimer for OBS",
      "/protimer/#demo": "ProTimer",
      "/protimer/demo.mp4": "ProTimer",
      "/protimer/watch/": "ProTimer",
      "/stagedeck/#demo": "StageDeck",
      "/stagedeck/handover/#demo": "StageDeck"
    },
    "store_free": {
      "/protimer": "ProTimer",
      "/l/protimer": "ProTimer",
      "/kerf-live": "Stream Deck Live Icons"
    },
    "buy_gumroad": {
      "/l/pptbridge-sk": "PPTBridge SK",
      "/l/protimer-for-obs": "ProTimer for OBS",
      "/l/stagedeck": "StageDeck",
      "/l/prompterdeck": "PrompterDeck",
      "/l/kyron-studio": "Kyron Studio",
      "/l/stream-deck-mega-pack": "Stream Deck Mega Pack",
      "/l/kerf-live": "Stream Deck Live Icons",
      "/l/kerf-stream-deck": "Stream Deck Mac Control",
      "/l/materials-stream-deck": "Stream Deck Mac Toolkit",
      "/l/werewolf-stream-deck": "Stream Deck Werewolf"
    }
  };
  const events = new Map([
    ['buy_sponsors', routes.buy_sponsors],
    ['buy_itch', routes.buy_itch],
    ['buy_gumroad', routes.buy_gumroad],
    ['store_free', routes.store_free],
    ['download_free', routes.download_free],
    ['watch_demo', { ...routes.watch_demo, ...routes.video_play }]
  ]);
  // Track distinct Lite clicks without sending file URLs or arbitrary event data.
  const liteFiles = new Map([
    ['cipher-obs-lite-1.0.0.zip', 'Cipher OBS Lite'],
    ['prism-resolume-lite-1.0.0.zip', 'Prism for Resolume Lite'],
    ['peach-cut-lite-1.0.0.zip', 'Peach Cut for Resolve Lite'],
    ['relay-vmix-lite-1.0.0.zip', 'Relay vMix Lite'],
    ['orbit-desk-lite-1.0.0.zip', 'Orbit Desk Lite']
  ]);
  const valid = (name, product) => events.has(name) && Object.values(events.get(name)).includes(product);
  // Only enumerated campaign labels, never arbitrary URLs or identifiers.
  const domains = ['bing.com','google.com','google.de','google.co.uk','google.ca','google.com.au',
    'reddit.com','github.com','youtube.com','facebook.com','duckduckgo.com','instagram.com',
    'broadcastingworld.com','broadcastingworld.net','obsproject.com','chatgpt.com','claude.ai',
    'streamdeck-plugins.com','streamwid.com','vjunion.se','lunarisagency.fr','4rfv.co.uk',
    'videotools.io','kein-abo.de','no-subscription.com','kitplus.com','streamersquare.com',
    'perplexity.ai','gemini.google.com','tiktok.com','t.co','x.com','itch.io','gumroad.com'];
  let referrer = '', channel = 'unknown';
  try {
    const domain = new URL(document.referrer).hostname;
    const source = domains.sort((a,b) => b.length-a.length).find(s => domain === s || domain.endsWith('.'+s));
    if (source) { referrer = 'https://' + source + '/'; channel = source; }
    if (domain === host) channel = 'internal';
  } catch { /* referrer not available */ }
  const query = new URL(location.href).searchParams;
  const allowed = {
    utm_source:'google bing reddit github github_pages youtube meta fb ig instagram facebook broadcastingworld obsproject chatgpt chatgpt.com claude perplexity tiktok softpedia filehorse uptodown macupdate majorgeeks streamdeck_plugins streamwid vjunion freetools 4rfv videotools kein_abo kitplus streamersquare',
    utm_medium:'referral social paid_social organic cpc video forum community directory',
    utm_campaign:'pptbridge pptbridge-sk protimer protimer-for-obs kyron-studio stream-deck-mega-pack mac-toolkit mac-control werewolf live-icons stagedeck prompterdeck stagedeck_meta_5d_01 prompterdeck_meta_5d_01'
  };
  const tags = [];
  const data = {};
  for (const [key, list] of Object.entries(allowed)) {
    const value = query.get(key)?.toLowerCase();
    if (list.split(' ').includes(value)) {
      tags.push(key+'='+value);
      data[key] = value;
    }
  }
  const url = page + (tags.length ? '?' + tags.join('&') : '');
  data.channel = data.utm_source || channel;
  if (data.channel === 'chatgpt') data.channel = 'chatgpt.com';
  window.umamiConfig = {
    beforeSend(type, p) {
      if (excluded() || type !== 'event' || p.website !== id) return false;
      const safe = { website:id, hostname:host, url, referrer };
      if (!p.name) return safe;
      const product = p.data?.product;
      if (!valid(p.name, product)) return false;
      const props = { product, page, ...data };
      if (p.name === 'download_free' && product === 'Stream Deck Mega Pack' &&
          [...liteFiles.values()].includes(p.data?.edition)) props.edition = p.data.edition;
      return { ...safe, name:p.name, data:props };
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
    const demos = new Set();
    function send(name, product, edition) {
      if (!valid(name, product)) return;
      // A demo link and subsequent playback on the same page are one action.
      if (name === 'watch_demo') {
        if (demos.has(product)) return;
        demos.add(product);
      }
      window.umami.track(name, edition ? { product, page, edition } : { product, page });
    }
    function activate(e) {
      if (e.type === 'auxclick' ? e.button !== 1 : e.button !== 0) return;
      const a = e.target.closest?.('a[href]');
      if (!a) return;
      // The OBS player handles #watch itself and cancels the hash navigation.
      if (e.defaultPrevented && !(page === '/protimer-for-obs/' && a.id === 'watch')) return;
      const u = new URL(a.href);
      const path = u.pathname;
      if (u.origin === 'https://github.com') {
        if (path.startsWith('/sponsors/')) send('buy_sponsors', routes.buy_sponsors[path + u.search]);
        else send('download_free', routes.download_free[path], liteFiles.get(path.split('/').pop()));
      } else if (u.origin === 'https://srdjankotarlic.itch.io') {
        if (path === '/stagedeck' && page !== '/stagedeck/handover/') return;
        if (path === '/protimer' || (path === '/kerf-live' && a.hasAttribute('data-free'))) {
          send('store_free', routes.store_free[path]);
          return;
        }
        // The same store page serves the icon demo, product info and checkout.
        if (path === '/kerf-live' && !a.classList.contains('primary')) return;
        send('buy_itch', routes.buy_itch[path]);
      } else if (u.origin === 'https://kotagimna.gumroad.com') {
        if (path === '/l/protimer') send('store_free', routes.store_free[path]);
        else send('buy_gumroad', routes.buy_gumroad[path]);
      } else if (u.origin === location.origin && !a.hasAttribute('download')) {
        send('watch_demo', routes.watch_demo[path + u.hash]);
      }
    }
    function startVideo(e) {
      const player = e.target;
      if (!(player instanceof HTMLVideoElement) || player.autoplay || !player.currentSrc) return;
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
      const u = new URL(player.currentSrc);
      if (u.origin === location.origin) send('watch_demo', routes.video_play[u.pathname]);
    }
    document.addEventListener('play', startVideo, { capture:true, passive:true });
    document.addEventListener('click', activate, {passive:true});
    document.addEventListener('auxclick', activate, {passive:true});
  };
  document.head.append(script);
})();
