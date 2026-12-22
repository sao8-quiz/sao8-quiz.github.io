// 日本地図クイズ（キャラなし）：ホーム画面に追加するための最小のサービスワーカー。
// 通信できるときは最新を取り、オフラインのときだけ保存しておいたものを使う。
const CACHE = 'jmq-v1';
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { const c = res.clone(); caches.open(CACHE).then(cc => cc.put(r, c)); return res; }).catch(() => caches.match(r)));
});
