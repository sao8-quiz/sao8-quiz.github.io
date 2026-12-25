// Both languages of a Asia Map Quiz use the same purchase record.
(() => {
  const game = document.currentScript.dataset.game;
  const [key, expected] = ["sao8_asia_unlock","0432e11f7cf0b1c45d2e74991b2514d08bf6cc5a38a031cdc60b545e0f74eb1c"];
  const en = document.documentElement.lang === 'en';
  let full = false;
  try { full = localStorage.getItem(key) === expected; } catch {}
  async function unlock(input, status) {
    const code = String(input || '').trim().normalize('NFKC');
    function error(ja, english) {
      if (status) status.textContent = en ? english : ja;
    }
    const invalid = () => error('アジア地図クイズの購入コード（6桁）をご確認ください。',
      'Check the 6-digit code for Asia Map Quiz.');
    if (!/^[0-9]{6}$/.test(code)) return invalid();
    let hash;
    try {
      const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(code));
      hash = Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2, '0')).join('');
    } catch {
      return error('このブラウザでは確認できません。','This browser cannot check the code.');
    }
    if (hash !== expected) return invalid();
    try { localStorage.setItem(key, hash); }
    catch {
      return error('購入状態を保存できません。ブラウザの保存設定をご確認ください。',
        'Allow browser storage to save your purchase.');
    }
    location.reload();
  }
  const booth = 'https://sao8.booth.pm/items/9133076';
  function prepareLink(link) {
    if (booth) { link.href = booth; return; }
    link.removeAttribute('href');
    link.setAttribute('aria-disabled', 'true');
    link.textContent = en ? 'Coming soon' : '準備中';
    link.style.cssText += ';pointer-events:none;opacity:.78';
  }
  window.hybridPurchase = {full, unlock, keys:[[key,expected]], booth, prepareLink};
  const code = new URLSearchParams(location.hash.slice(1)).get('code');
  if (code !== null) {
    history.replaceState(null,'',location.pathname+location.search);
    if (!full) unlock(code);
  }
})();
