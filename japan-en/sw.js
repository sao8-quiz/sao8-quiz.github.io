importScripts('../common/quiz-update.js');
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  const key = quizUpdateKey(event.request);
  if (key) event.respondWith(latestQuizFile(event, key, 'quiz-files:' + quizScope.pathname));
});
