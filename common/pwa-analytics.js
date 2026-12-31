// Loaded once on game pages and dedicated install guides. No new user ID.
(() => {
  const tag = 'G-2HFKTQ0J86';
  if (window.top !== window || window.__quizPwaAnalytics ||
      location.hostname !== 'sao8-quiz.github.io') return;
  window.__quizPwaAnalytics = true;
  const game = location.pathname.split('/')[1].replace(/-en$/, '');
  const guide = /\/install(?:\.en)?\.html$/.test(location.pathname);
  const display = navigator.standalone === true ? 'ios_standalone' :
    ['standalone', 'window-controls-overlay', 'minimal-ui'].find(
      mode => matchMedia('(display-mode: ' + mode + ')').matches
    );
  function excluded() {
    if (window['ga-disable-' + tag]) return true;
    try { return localStorage.getItem('sao8_own_visit') === '1'; }
    catch { return false; }
  }
  function send(name, params = {}) {
    if (excluded()) return;
    try {
      window.gtag('event', name, {
        send_to: tag, game_id: game, app_display_mode: display || 'browser', ...params
      });
    } catch { /* Never interrupt gameplay. */ }
  }

  // iOS does not report installation. An install prompt or acceptance alone
  // is not proof of installation. Only load GA on a guide after an actual installation.
  window.addEventListener('appinstalled', () => {
    if (excluded()) return;
    if (guide && typeof window.gtag !== 'function') {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('js', new Date());
      window.gtag('config', tag, {send_page_view: false});
      const script = document.createElement('script');
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtag/js?id=' + tag;
      document.head.appendChild(script);
    }
    send('pwa_install');
  }, {once: true});

  if (guide || !display || excluded() || typeof window.gtag !== 'function') return;

  // Calendar days on this device. Keep only first and latest day per game
  // and activity, shared by all language editions, outside game save keys.
  function recordDay(activity) {
    const now = new Date();
    const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000;
    const key = 'sao8.pwa.v1.' + game + '.' + activity;
    let first, last;
    try {
      const saved = localStorage.getItem(key);
      if (saved) {
        [first, last] = JSON.parse(saved);
        if (!Number.isInteger(first) || !Number.isInteger(last) || first > last) return;
        if (last >= today) return;
      }
      localStorage.setItem(key, JSON.stringify([first ?? today, today]));
    } catch { return; } // No reliable first/return classification without storage.
    const age = today - (first ?? today);
    const params = {days_since_first: age, days_since_last: today - (last ?? today)};
    send('pwa_' + activity + '_day', params);
    if (first == null) {
      send('pwa_first_' + activity, params);
    } else {
      send('pwa_' + activity + '_return', params);
      if ([1, 7, 30].includes(age)) send('pwa_' + activity + '_d' + age, params);
    }
  }

  // Keep counting active days when an app stays open overnight.
  let playedOn;
  window.quizPwaAnswered = () => {
    const day = new Date().toDateString();
    if (playedOn === day || excluded()) return;
    if (!playedOn) send('pwa_play', {game_language: document.documentElement.lang});
    playedOn = day;
    recordDay('play');
  };

  // Count new standalone documents only. A resume, a full-screen browser
  // tab, a history restore or an in-app page change is not a new launch.
  const nav = performance.getEntriesByType?.('navigation')[0];
  try {
    // Also catches internal navigation with referrer suppression.
    const key = 'sao8.pwa.window';
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
  } catch { /* A launch can still be counted without persistent state. */ }
  if ((nav && nav.type !== 'navigate') || document.referrer) return;
  function launch() {
    if (document.visibilityState !== 'visible') return;
    document.removeEventListener('visibilitychange', launch);
    if (excluded()) return;
    send('pwa_launch');
    recordDay('launch');
  }
  document.addEventListener('visibilitychange', launch);
  launch();
})();
