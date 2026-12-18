/* Service Worker: macht die App installierbar und offline nutzbar.
   Immer zuerst aus dem Netz laden (so kommen Updates sofort an), nur ohne Netz aus dem Zwischenspeicher.
   Zwischengespeichert werden nur die Seite selbst, ihre Symbole und das Logo, keine Plan-Daten. */
const CACHE = 'sd-app-v3';
const CORE = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'apple-touch-icon.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('sd-app-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const own = url.origin === self.location.origin;
  const logo = url.hostname === 'upload.wikimedia.org';
  if (!own && !logo) return; // alles andere (z. B. Excel-Bibliothek) normal laden
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, {ignoreSearch:true})
      .then(hit => hit || (req.mode === 'navigate' ? caches.match('./') : Response.error())))
  );
});
