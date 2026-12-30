// Keep acquisition on GA4's session dimensions. This event counts link
// activations, including new tabs, without tagging the destination campaign.
(() => {
  const games = new Set([
    'japan', 'usa', 'asia', 'europe', 'asia-hybrid', 'europe-hybrid',
    'japan-sana', 'usa-muse', 'asia-deep', 'europe-rock', 'south-america-papu',
    'africa', 'middle-east', 'south-america', 'sengoku',
    'aichi', 'akita', 'chiba', 'kanagawa', 'saitama', 'tokyo'
  ]);
  function game(url) {
    const match = /^\/([a-z-]+)(?:\/(?:index\.html|en\.html|ko\.html)?)?$/.exec(url.pathname);
    if (!match || url.origin !== location.origin) return;
    const id = match[1].replace(/-en$/, '');
    if (games.has(id)) return id;
  }

  const from = game(location);
  if (!from) return;
  function record(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    const link = event.target.closest?.('a[href], [data-game-href]');
    if (!link || link.hasAttribute('download') || typeof window.gtag !== 'function') return;
    // Friend portraits open the same URL as their sibling speech bubble.
    if (event.type === 'auxclick' && !link.matches('a')) return;
    let url;
    try {
      url = new URL(link.dataset.gameHref || link.getAttribute('href'), document.baseURI);
    } catch { return; }
    const to = game(url);
    if (!to || to === from) return;
    window.gtag('event', 'game_transition_click', {
      from_game: from,
      to_game: to,
      link_position: link.dataset.gamePosition || 'series',
      link_url: url.origin + url.pathname
    });
  }
  document.addEventListener('click', record, true);
  document.addEventListener('auxclick', record, true);
})();
