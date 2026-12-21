// Each game's worker imports this file from its own scope.
const quizScope = new URL(self.registration.scope);
const pagePaths = new Set(['', 'index.html', 'en.html'].map(path => new URL(path, quizScope).pathname));
const sharedPath = new URL('../common/', quizScope).pathname;

function quizUpdateKey(request) {
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== quizScope.origin) return;
  if (request.mode === 'navigate' && pagePaths.has(url.pathname)) {
    // The static HTML is identical for all launch options. Keep the visible
    // navigation URL intact, but never persist launch parameters in cache keys.
    return new URL(url.pathname.endsWith('/en.html') ? 'en.html' : 'index.html', quizScope).href;
  }
  if (['script', 'style'].includes(request.destination) &&
      (url.pathname.startsWith(quizScope.pathname) || url.pathname.startsWith(sharedPath))) {
    return url.href;
  }
}

async function latestQuizFile(event, key, cacheName) {
  const cache = await caches.open(cacheName).catch(() => null);
  const saved = await cache?.match(key).catch(() => null);
  const url = new URL(key);
  // Bypass GitHub Pages' edge TTL. ETags avoid retransmitting large unchanged games.
  url.searchParams.set('_check', Date.now());
  const headers = new Headers();
  const tag = saved?.headers.get('ETag');
  if (tag) headers.set('If-None-Match', tag);
  const controller = new AbortController();
  const timer = saved && setTimeout(() => controller.abort(), 5000);
  try {
    const response = await fetch(url, {cache:'no-store', headers, signal:controller.signal});
    if (!response.ok) return saved || response;
    if (cache) event.waitUntil(cache.put(key, response.clone()).catch(() => {}));
    return response;
  } catch {
    return saved || fetch(event.request);
  } finally {
    clearTimeout(timer);
  }
}
