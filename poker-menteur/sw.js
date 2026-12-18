const CACHE = 'poker-menteur-github-v1';
const APP_SHELL = './index.html';
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(['./', APP_SHELL, './manifest.webmanifest', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('poker-menteur-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(request);
    if (cached) return cached;
    try {
      return await fetch(request);
    } catch (error) {
      if (request.mode === 'navigate' && new URL(request.url).origin === self.location.origin) {
        return await cache.match(APP_SHELL) || await cache.match('./') || Response.error();
      }
      return Response.error();
    }
  })());
});
