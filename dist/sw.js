// Optional helper beside index.html: keeps a copy of the page on the device, so it opens on a weak or missing network.
// The network is always tried first; the saved copy is used when it fails or takes over 3 seconds. It never touches app data.
const C = 'lead-store-page', WAIT = 3000;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), root = new URL('./', self.location).pathname;
  if (e.request.mode !== 'navigate' || u.origin !== self.location.origin || ![root, root + 'index.html'].includes(u.pathname)) return;
  const net = fetch(e.request).then(async r => { if (r.ok && !r.redirected && /text\/html/.test(r.headers.get('content-type') || '')) { const k = r.clone(); await caches.open(C).then(c => c.put(root, k)).catch(() => {}); } return r; });
  e.waitUntil(net.catch(() => {}));
  e.respondWith((async () => {
    const old = await caches.match(root).catch(() => null); if (!old) return net;
    return Promise.race([net.then(r => r.status >= 500 ? old : r, () => old), new Promise(ok => setTimeout(() => ok(old), WAIT))]);
  })());
});
