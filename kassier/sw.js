// Minimaler Service Worker: macht die App auf Android installierbar. Kein Caching, immer die neueste Version.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
