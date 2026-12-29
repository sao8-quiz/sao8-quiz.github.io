// Tag only the shop destination. The quiz URL retains its acquisition data.
// Read utm_content on BOOTH page_view, not just the session's original source.
(() => {
  const game = location.pathname.split('/')[1];
  function tag(event) {
    const link = event.target.closest?.('a[href]');
    if (!link || link.origin !== 'https://sao8.booth.pm') return;
    const item = /^\/items\/(\d+)\/?$/.exec(link.pathname);
    if (!item) return;

    const url = new URL(link.href);
    url.searchParams.set('utm_source', 'sao8-quiz.github.io');
    url.searchParams.set('utm_medium', 'referral');
    url.searchParams.set('utm_campaign', 'booth_' + item[1]);
    url.searchParams.set('utm_content', 'in_game');
    url.searchParams.set('game_id', game);
    if (url.href !== link.href) link.href = url.href;

    // Only count activation. Preparing a link for the context menu isn't a click.
    if (event.type !== 'click' && !(event.type === 'auxclick' && event.button === 1)) return;
    if (window['ga-disable-G-2HFKTQ0J86'] || typeof window.gtag !== 'function') return;
    try {
      if (localStorage.getItem('sao8_own_visit') === '1') return;
    } catch { /* Embedded games may have storage disabled. */ }
    const placement = link.id === 'trialLockBuy' ? 'trial_lock' :
      link.matches('.purchase-guide-buy, #deepShop, .pt-purchase .pt-gold, dialog.us-guide article a') ?
        'title_purchase_guide' : 'other';
    try {
      window.gtag('event', 'game_to_booth_click', {
        game_id: game, game_language: document.documentElement.lang,
        button_location: placement, link_url: url.href
      });
    } catch { /* Always allow the original navigation. */ }
  }
  // Include links generated on demand and keyboard or middle-button activation.
  for (const type of ['pointerdown', 'contextmenu', 'click', 'auxclick']) {
    window.addEventListener(type, tag, true);
  }
})();
