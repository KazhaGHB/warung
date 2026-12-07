/* Warung PWA — service worker
   - Cache berversi: ganti VERSI tiap kali rilis baru -> cache lama dibuang pas activate.
   - Semua file app di-precache pas install, jadi offline penuh (termasuk font).
   - Update: SW baru nunggu ("waiting") sampai user ketuk toast "Versi baru tersedia". */
var VERSI = '1.0.0-43852c69';
var PREFIX = 'warung-pwa-';
var CACHE = PREFIX + VERSI;
var PRECACHE = [
  './',
  './index.html',
  './manifest.webmanifest',
  './fonts/pjs-latin.woff2',
  './fonts/pjs-latin-ext.woff2',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-512-maskable.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    // cache:'reload' = ambil dari jaringan, bukan dari cache HTTP browser
    return c.addAll(PRECACHE.map(function (u) { return new Request(u, { cache: 'reload' }); }));
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    var keys = await caches.keys();
    await Promise.all(keys.filter(function (k) {
      return k.indexOf(PREFIX) === 0 && k !== CACHE;
    }).map(function (k) { return caches.delete(k); }));
    await self.clients.claim();
  })());
});

self.addEventListener('message', function (e) {
  if (e.data && e.data.type === 'SKIP_WAITING') self.skipWaiting();
  if (e.data && e.data.type === 'GET_VERSION' && e.source) e.source.postMessage({ type: 'VERSION', version: VERSI });
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // biarin request luar (kalau ada) jalan biasa

  // Buka halaman: cache dulu (biar offline & konsisten sama versi yang lagi aktif), fallback jaringan.
  if (req.mode === 'navigate') {
    e.respondWith((async function () {
      var c = await caches.open(CACHE);
      var hit = (await c.match('./index.html')) || (await c.match('./'));
      if (hit) return hit;
      try { return await fetch(req); }
      catch (err) { return new Response('Offline dan belum ada cache.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }
    })());
    return;
  }

  // File lain: cache dulu, kalau nggak ada ambil dari jaringan lalu simpan.
  e.respondWith((async function () {
    var c = await caches.open(CACHE);
    var hit = await c.match(req, { ignoreSearch: true });
    if (hit) return hit;
    var res = await fetch(req);
    if (res && res.ok && res.type === 'basic') c.put(req, res.clone());
    return res;
  })());
});
