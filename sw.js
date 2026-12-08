/* Service worker : met l'app en cache pour qu'elle s'ouvre comme une vraie application.
   Les images et la radio viennent d'Internet : une connexion reste nécessaire pour elles. */
const CACHE = 'lofi-app-v42';
const SHELL = [
  './', './index.html', './css/style.css', './js/app.js',
  './manifest.webmanifest',
  './assets/icons/icon-192.png', './assets/icons/icon-512.png',
  './assets/fonts/bolota-bold.ttf',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  // Ne jamais mettre en cache le flux radio ni l'API "en cours de lecture"
  if (url.hostname === 'radio.lofigirl.com' || e.request.method !== 'GET') return;
  // Fichiers de l'app : réseau d'abord (pour voir vos modifications), cache si hors ligne
  if (url.origin === location.origin) {
    e.respondWith(fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
    return;
  }
  // Images externes : cache d'abord
  if (e.request.destination === 'image') {
    e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })));
  }
});
