// Bounded suffixes let GA4 report game languages by event name even without
// custom dimensions. Never use the browser locale or arbitrary URL values.
(() => {
  const codes = new Map(['ja','en','zh-TW','zh-CN','ko','es','pt-BR','fr','de','it','id','vi'].map(code =>
    [code, code.toLowerCase().replace('-', '_')]));
  const game = location.pathname.split('/')[1].replace(/-en$/, '');
  const current = () => document.documentElement.lang;
  function send(action, language, extra) {
    if (!codes.has(language) || typeof window.gtag !== 'function') return;
    try {
      window.gtag('event', 'game_language_' + action + '_' + codes.get(language), {
        game_id: game, game_language: language, ...extra
      });
    } catch { /* Analytics must never block navigation or answers. */ }
  }

  // Carry one menu/shortcut choice across same-tab navigation. Wait for
  // asynchronously loaded translations before confirming the new language.
  const key = 'quiz_pending_language';
  function change(to, control) {
    const from = current();
    if (from === to || !codes.has(from) || !codes.has(to)) return;
    try {
      sessionStorage.setItem(key, JSON.stringify({game, from, to, control, at: Date.now()}));
    } catch {
      // Storage may be disabled. In this case count the selection at source.
      send('switch', to, {previous_language: from, language_control: control});
    }
  }
  function confirmChange() {
    let pending;
    try {
      const raw = sessionStorage.getItem(key);
      if (!raw) return;
      sessionStorage.removeItem(key);
      pending = JSON.parse(raw);
    } catch { return; }
    if (pending?.game !== game || !codes.has(pending.from) || !codes.has(pending.to) ||
        !['shortcut','menu'].includes(pending.control) ||
        !(Date.now() - pending.at < 60000)) return;
    const root = document.documentElement;
    const observer = new MutationObserver(check);
    function check() {
      if (current() !== pending.to) return;
      observer.disconnect();
      send('switch', pending.to, {
        previous_language: pending.from, language_control: pending.control
      });
    }
    observer.observe(root, { attributes: true, attributeFilter: ['lang'] });
    check();
    setTimeout(() => observer.disconnect(), 30000);
  }
  confirmChange();
  // The selector navigates in its onchange handler. Capture before it runs.
  document.addEventListener('change', event => {
    const select = event.target;
    if (select.id === 'quizLanguage' && select.selectedOptions?.length) {
      change(select.value, 'menu');
    }
  }, true);
  function shortcut(event) {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const a = event.target.closest?.('a[hreflang][href]');
    if (!a || a.target === '_blank' || a.origin !== location.origin ||
        a.pathname.split('/')[1].replace(/-en$/, '') !== game) return;
    change(a.hreflang, 'shortcut');
  }
  document.addEventListener('click', shortcut, true);

  // One first accepted answer per loaded game, including direct language URLs.
  let played = false;
  window.quizLanguagePlayed = () => {
    window.quizPwaAnswered?.();
    if (played || !codes.has(current())) return;
    played = true;
    send('play', current());
  };
})();
