/* retire: unregister this service worker and clear all caches */
self.addEventListener('install',function(e){self.skipWaiting()});
self.addEventListener('activate',function(e){
  e.waitUntil(
    caches.keys().then(function(ks){return Promise.all(ks.map(function(k){return caches.delete(k)}))})
    .then(function(){return self.registration.unregister()})
    .then(function(){return self.clients.matchAll({type:'window'})})
    .then(function(cs){cs.forEach(function(c){c.navigate(c.url)})})
  );
});
self.addEventListener('fetch',function(e){e.respondWith(fetch(e.request).catch(function(){return new Response(' ',{headers:{'Content-Type':'text/html;charset=utf-8'}})}))});
