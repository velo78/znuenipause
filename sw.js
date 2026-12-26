/* Spielen ohne Internet: neueste Fassung aus dem Netz, sonst die gespeicherte */
const LAGER = 'znuenipause';
const DATEIEN = ['./', 'lib/three.min.js', 'lib/rubik.woff2', 'manifest.webmanifest', 'icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(LAGER).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const lager = await caches.open(LAGER);
    try {
      const antwort = await fetch(e.request, { signal: AbortSignal.timeout(8000) });
      if (antwort.ok) await lager.put(e.request, antwort.clone());
      return antwort;
    } catch {
      return (await lager.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' && await lager.match('./')) || Response.error();
    }
  })());
});
