const CACHE = 'ibn-alnafis-public-v2';
const SHELL = ['./index.html','./manifest.webmanifest','./icon.svg','./icon-192.png','./icon-512.png','./icon-180.png'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL))); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('ibn-alnafis-public-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', event => {
 const req = event.request; const url = new URL(req.url);
 if (req.method !== 'GET' || url.origin !== self.location.origin || url.search) return;
 const allowed = SHELL.map(path => new URL(path, self.registration.scope).href);
 const home = new URL('./', self.registration.scope).href;
 if (!allowed.includes(url.href) && url.href !== home) return;
 event.respondWith(fetch(req).then(response => {
   if (response.ok && response.type === 'basic') { const copy = response.clone(); event.waitUntil(caches.open(CACHE).then(cache => cache.put(req, copy))); }
   return response;
 }).catch(async () => (await caches.match(req)) || (req.mode === 'navigate' ? await caches.match(new URL('./index.html', self.registration.scope).href) : undefined) || Response.error()));
});
