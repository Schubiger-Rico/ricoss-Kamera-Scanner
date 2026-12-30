// Minimaler Service Worker: macht die App auf Android installierbar. Kein Caching, immer die neueste Version.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Seite beim Öffnen immer frisch holen (Safari zeigt sonst manchmal noch die alte). Ohne Internet: gespeicherte Seite.
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>fetch(e.request,{cache:'force-cache'})))});
