const CACHE_NAME = 'luthier-arcia-app-v1';
const STATIC_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './img/paquete_completo.jpg',
  './img/calibracion.jpg',
  './img/pulido.jpg',
  './img/pintura.jpg',
  './img/strat_nueva.jpg',
  './img/acustica_nueva.jpg',
  './img/lespaul_usada.jpg',
  './img/bajo_usado.jpg',
  './img/potenciometros.jpg',
  './img/clavijas.jpg',
  './img/tornillos.jpg',
  './img/cuerdas.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.url.includes('script.google.com')) return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.status === 200 && event.request.url.startsWith(self.location.origin)) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
