/* Pathwords offline support.
   Pages and files are saved on the device so games open with no internet.
   Bump VERSION whenever files change so devices pick up the new copy. */
const VERSION = 'pw-v9';
const CORE = [
  './', './index.html', './choicewords.html', './readcards.html', './crosspaths.html', './checklist.html', './trail.html', './fourwords.html', './detective.html', './butterfly.html', './assets/words-en.js', './assets/checklist-words.js',
  './assets/pw.js', './assets/jamjar.css', './assets/fonts/fraunces-soft.woff2', './assets/fonts/fraunces-soft-italic.woff2', './assets/fonts/instrumentsans.woff2', './assets/brand/jamjar-icon.svg', './assets/brand/jamjar-icon-dark.svg', './privacy.html', './manifest.webmanifest',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  if (!sameOrigin) return;

  // Show the saved copy right away, then refresh it in the background.
  e.respondWith(
    caches.open(VERSION).then((cache) =>
      cache.match(req, { ignoreSearch: sameOrigin }).then((hit) => {
        const fresh = fetch(req).then((res) => {
          if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone());
          return res;
        }).catch(() => hit || (req.mode === 'navigate' ? cache.match('./index.html') : undefined));
        return hit || fresh;
      })
    )
  );
});
