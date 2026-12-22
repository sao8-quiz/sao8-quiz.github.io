// Keep the first activation native so the series menu opens immediately.
(() => {
  const toggle = document.querySelector('#sanaSeries > summary, #museSeriesToggle, #rockSeriesToggle, #deepSeriesToggle');
  if (!toggle) return;
  toggle.style.touchAction = 'manipulation';
  let first = -Infinity;
  const clear = () => { first = -Infinity; };
  document.addEventListener('pointerdown', event => {
    if (!toggle.contains(event.target) || event.button !== 0 || !event.isPrimary) clear();
  }, true);
  document.addEventListener('pointercancel', clear, true);
  document.addEventListener('keydown', clear, true);
  document.addEventListener('visibilitychange', clear);
  window.addEventListener('pagehide', clear);
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target) || event.detail === 0 || event.button !== 0) {
      clear();
      return;
    }
    const now = performance.now();
    if (now - first > 500) {
      first = now;
      return;
    }
    clear();
    event.preventDefault();
    event.stopImmediatePropagation();
    const menu = toggle.closest('details');
    if (menu) menu.open = false;
    location.assign(document.documentElement.lang === 'en' ? '../japan-en/' : '../japan/');
  }, true);
})();
