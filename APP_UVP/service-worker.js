const CACHE_NAME = 'soporte-uvp-v1';
const assets = [
  './',
  './index.html',
  './logo.png'
];

// Instalar el service worker y guardar archivos en caché
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(assets);
    })
  );
});

// Responder con los archivos de la caché
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});