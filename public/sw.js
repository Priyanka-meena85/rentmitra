/**
 * RentMitraa Service Worker
 * -------------------------------------------------------------------
 * The previous version was cache-first for EVERY GET, with no cache
 * versioning and no cleanup. Once a visitor had the site cached they
 * would keep seeing that build forever — new listings, new prices and
 * new pages simply never reached them.
 *
 * Strategy now:
 *   HTML + API  -> network-first  (always fresh, cache only as offline fallback)
 *   assets      -> stale-while-revalidate (fast, but updates in background)
 *   /api/       -> never cached for writes; GETs fall back to cache offline
 */
const VERSION = 'rentmitraa-v3';
const SHELL = VERSION + '-shell';
const RUNTIME = VERSION + '-runtime';

const PRECACHE = [
  '/',
  '/index.html',
  '/manifest.json',
  '/assets/css/rm.css',
  '/assets/js/rm-catalog.js',
  '/assets/js/rm-shell.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL)
      .then(cache => cache.addAll(PRECACHE))
      .catch(() => { /* a missing file must not block activation */ })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k !== SHELL && k !== RUNTIME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

function isHTML(request) {
  return request.mode === 'navigate' ||
    (request.headers.get('accept') || '').includes('text/html');
}

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // let CDNs handle themselves

  // --- API: always try the network; cache is only an offline courtesy ---
  if (url.pathname.startsWith('/api/')) {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(RUNTIME).then(c => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then(hit => hit || new Response(
          JSON.stringify({ error: 'offline', message: 'Internet nahi hai. Dobara koshish kijiye.' }),
          { status: 503, headers: { 'Content-Type': 'application/json' } }
        )))
    );
    return;
  }

  // --- HTML: network-first, so a new build is seen immediately ---
  if (isHTML(req)) {
    event.respondWith(
      fetch(req)
        .then(res => {
          const copy = res.clone();
          caches.open(RUNTIME).then(c => c.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req).then(hit => hit || caches.match('/index.html')))
    );
    return;
  }

  // --- assets: serve cached instantly, refresh in the background ---
  event.respondWith(
    caches.match(req).then(cached => {
      const network = fetch(req)
        .then(res => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(RUNTIME).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});

// Lets the page force an update: navigator.serviceWorker.controller.postMessage('skipWaiting')
self.addEventListener('message', event => {
  if (event.data === 'skipWaiting') self.skipWaiting();
});
