// Usa a versão da internet e, sem conexão ou com conexão lenta, a guardada. Aumente a versão ao mudar arquivos.
const CACHE = 'adoracao-familia-v10';
const ARQ = ['./', 'index.html', 'app.js', 'aparelho.js', 'cast.js', 'dados.js', 'ideias.js', 'ideias2.js', 'manifest.webmanifest', 'fontes/fredoka.woff2', 'fontes/nunito-sans.woff2', 'icones/icone-180.png', 'icones/icone-192.png', 'icones/icone-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARQ.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('adoracao-familia-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (!ARQ.some(a => new URL(a, self.registration.scope).pathname === u.pathname)) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), guardado = () => c.match(e.request, { ignoreSearch: true });
    const rede = fetch(e.request).then(r => { if (r.ok) c.put(u.origin + u.pathname, r.clone()); return r; });
    const demora = new Promise(r => setTimeout(r, 4000)).then(guardado);
    try { return (await Promise.race([rede, demora])) || await rede; } catch { return (await guardado()) || Response.error(); }
  })());
});
