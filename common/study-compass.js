// The purchase record is shared by all languages of this study edition.
(() => {
  const purchase = window.hybridPurchase;
  if (!purchase?.full || !purchase.keys?.length) return;

  const selector = '#usaHome .us-compass, #plainTitle .pt-compass';
  const compass = document.querySelector(selector);
  if (compass) compass.style.touchAction = 'manipulation';

  let taps = [];
  const clear = () => { taps = []; };
  const onCompass = e => e.target.closest?.(selector);
  document.addEventListener('pointerdown', e => {
    if (!onCompass(e) || !e.isPrimary || e.button !== 0) clear();
  }, true);
  document.addEventListener('pointercancel', clear, true);
  document.addEventListener('visibilitychange', clear);
  window.addEventListener('pagehide', clear);
  document.addEventListener('click', e => {
    if (!onCompass(e) || !e.isTrusted || e.button !== 0 || !e.detail) return clear();
    taps = taps.filter(time => e.timeStamp - time <= 2000);
    taps.push(e.timeStamp);
    if (taps.length < 4) return;
    clear();
    try {
      for (const [key, value] of purchase.keys) {
        if (localStorage.getItem(key) === value) localStorage.removeItem(key);
      }
    } catch {
      alert(document.documentElement.lang === 'ja'
        ? '体験版に戻せませんでした。' : 'Could not return to trial mode.');
      return;
    }
    location.reload();
  }, true);
})();
