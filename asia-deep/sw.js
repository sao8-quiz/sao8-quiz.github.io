importScripts('../common/quiz-update.js');
const CACHE='asia-deep-v148';const ASSETS=['./deep-purchase-preview.js?v=2','../common/travel-player.css?v=1','../common/travel-player.js?v=1','./deep-travel.css?v=7','./deep-travel.js?v=11','./guide-ui.en.js?v=travel1','./guide-ui.ko.js?v=travel1','./deep-night.js?v=3','../common/profile-story.js?v=1','../common/profile-story.css?v=1','./','./index.html','./?app=wink','./install.html?v=6','./guide-ui.js?v=travel1','./deep-app.webmanifest','./deep-wink.ico','./deep-wink-192.png','./deep-wink-512.png','./title.webp','./ao-dai-black.webp','./ao-dai-black-lookback.webp','./actor-ao-dai-black.webp','./actor-ao-dai-black-extra.webp','./title-badge.webp','./actor.webp','./actor-lookback.webp','./actor-lookback-wink.svg','./actor-breather.webp','./actor-seated.webp','./actor-blink.svg','./actor-glance.svg','./actor.js?v=98','./secret-trip.js','./secret-sky.webp','./secret-shore.webp','./secret-dream.webp','./actor.css?v=96','./actor-sailor.webp','./actor-sailor-extra.webp','./actor-qipao.webp','./actor-qipao-extra.webp','./actor.en.js?v=7','./actor.ko.js?v=2','./ko.html','./en.html','./actor-dance.webp','./actor-rest.webp','./yawn.svg','./plush.svg','./surf.svg','./spout.svg','./actor-guide.webp','./guide-smile.svg','./actor-poses.webp','./nonla.webp','./actor-lotus.webp','./actor-travel.webp','./travel-scenes.svg','./ceylon.svg','./actor-taichi.webp','./yoga.svg','./elephant.svg','./lotus-float.svg','./actor-win.webp','./actor-action.webp','./actor-miss.webp','./actor-lotus-results.webp','./sailor.webp','./ao-dai-seat.webp?v=132','./ao-dai-black-seat.webp?v=132','./whale.webp','./salute.webp','./qipao.webp','./lookback.webp','./series-muse.webp','./series-sana.webp','./series-rock.webp'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>Promise.allSettled(ASSETS.map(url=>cache.add(url)))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('asia-deep-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',event=>{
  // Let the browser handle media byte ranges and HTTP caching directly.
  // CacheStorage cannot store 206 Partial Content responses, and a full
  // offline response must not be substituted for a requested video range.
  const mediaUrl = new URL(event.request.url);
  if (mediaUrl.origin === self.location.origin &&
      ['./deep-office.mp4','./deep-smile.mp4','./deep-halong.mp4','./deep-chiangmai.mp4','./deep-kyoto.bin'].some(path => mediaUrl.pathname === new URL(path, self.location.href).pathname)) return;
  const key = quizUpdateKey(event.request);
  if (key) {
    event.respondWith(latestQuizFile(event, key, CACHE));
    return;
  }
  const req=event.request;const url=new URL(req.url);if(req.method!=='GET'||url.origin!==self.location.origin||!url.pathname.startsWith(new URL('./',self.location.href).pathname))return;event.respondWith(fetch(req,{cache:'no-cache'}).then(res=>{if(res.ok){const copy=res.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(req,copy)));}return res;}).catch(async()=>{const hit=await caches.match(req);if(hit)return hit;if(req.mode==='navigate')return caches.match('./index.html');return Response.error();}));});
