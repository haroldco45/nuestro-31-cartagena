/* Registro adelantado — funciona sin internet (Vibras Positivas HM) */
const V = 'reg31-v1';
const APP = ['./', 'index.html', 'estilo.css', 'app.js', 'manifest.json', 'icon-192.png', '../guia/lib/bricolage.woff2', '../guia/lib/figtree.woff2', '../fotos/piscina.jpg', '../fotos/vista.jpg', '../fotos/sala.jpg', '../fotos/noche.jpg'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(APP)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('reg31-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(V).then(k => k.put(r, c)); } return x; }).catch(() => caches.match(r, { ignoreSearch: true }).then(h => h || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
