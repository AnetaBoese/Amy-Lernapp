// Offline-Modus: lädt erst aus dem Netz (damit Updates ankommen), sonst aus dem Speicher.
const CACHE = 'velvor-10', DATEIEN = ['./', 'index.html', 'app.js', 'regeln.js', 'inhalte.js', 'kapitel.js', 'basis.js', 'erklaert.js', 'stimme.js', 'profi.js', 'kopf.js', 'grafiken.js', 'kartendaten.js', 'pixel.woff2', 'nunito-latin-400-normal.woff2', 'nunito-latin-800-normal.woff2', 'manifest.json', 'icon-180.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(DATEIEN.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('velvor-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => { const c = await caches.open(CACHE); const alt = () => c.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? c.match('index.html') : undefined));
    const netz = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    netz.catch(() => {});
    try { return await Promise.race([netz, new Promise((_, n) => setTimeout(n, 3000))]); } catch (x) { return (await alt()) || netz; } })()); });
