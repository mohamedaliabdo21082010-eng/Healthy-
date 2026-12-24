const C='healthy-2',F=['./','index.html','manifest.json','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener('fetch',e=>{if(new URL(e.request.url).origin==location.origin)e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('Healthy',{body:e.data.text(),icon:'icon-192.png'})));
