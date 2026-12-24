/* Cartagena te cuenta — funciona sin internet (Vibras Positivas HM) */
const V = 'ctc-app-v3';
const APP = ['./', 'index.html', 'estilo.css', 'app.js', 'datos.js', 'medios.js', 'manifest.json', 'icon-192.png', 'lib/leaflet.js', 'lib/leaflet.css', 'lib/bricolage.woff2', 'lib/figtree.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(APP)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('ctc-app-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
async function audio(req) {
  const hit = await (await caches.open('ctc-audio')).match(req.url);
  if (!hit) return fetch(req);
  const rg = /bytes=(\d+)-(\d*)/.exec(req.headers.get('range') || '');
  if (!rg) return hit;
  const b = await hit.arrayBuffer(), a = +rg[1], z = Math.min(rg[2] ? +rg[2] : b.byteLength - 1, b.byteLength - 1);
  return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${a}-${z}/${b.byteLength}`, 'Content-Length': String(z - a + 1) } });
}
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url); if (r.method !== 'GET') return;
  if (u.origin === location.origin && u.pathname.endsWith('.mp3')) return e.respondWith(audio(r));
  if (u.host === 'upload.wikimedia.org') return e.respondWith(caches.match(r.url).then(h => h || fetch(r)));
  if (u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(x => { if (x.ok) { const c = x.clone(); caches.open(V).then(k => k.put(r, c)); } return x; }).catch(() => caches.match(r, { ignoreSearch: true }).then(h => h || (r.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
