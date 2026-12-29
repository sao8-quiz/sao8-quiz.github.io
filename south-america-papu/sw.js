const cacheName='south-america-papu-v1';
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope)||req.headers.has('range'))return;
 e.respondWith((async()=>{
  try{
   const res=await fetch(req);
   if(res.ok&&res.type==='basic'){
    const copy=res.clone();
    try{await (await caches.open(cacheName)).put(req,copy)}catch{}
   }
   return res;
  }catch(err){
   const cache=await caches.open(cacheName);
   const hit=await cache.match(req);
   if(hit)return hit;
   if(req.mode==='navigate')return await cache.match('./')||await cache.match('./index.html')||Response.error();
   throw err
  }
 })())
});
