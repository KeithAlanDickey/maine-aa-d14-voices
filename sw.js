const CACHE = 'maine-aa-d14-voices-v20251202';
const OFFLINE_URL = '/';

self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  if (e.request.url.includes('.mp3') || e.request.url.includes('.webm')) {
    e.respondWith(
      caches.open(CACHE).then(cache => 
        cache.match(e.request).then(r => r || fetch(e.request).then(nr => { cache.put(e.request, nr.clone()); return nr; }))
      )
    );
  } else {
    e.respondWith(
      caches.match(e.request).then(r => r || fetch(e.request).catch(() => caches.match(OFFLINE_URL)))
    );
  }
});
