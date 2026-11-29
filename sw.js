// Registo do ginásio — funciona sem rede.
// A página vem sempre primeiro da rede (para apanhar versões novas) e, sem rede, da cópia guardada.
const CACHE = 'registo-ginasio-v4';
const BASE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // a verificação de versão pede sempre a página à rede: não passa pela cópia guardada
  if (req.cache === 'no-store') return;
  const url = new URL(req.url);
  const escopo = new URL(self.registration.scope);
  const ePagina = req.mode === 'navigate' ||
    (url.origin === escopo.origin && (url.pathname === escopo.pathname || url.pathname === escopo.pathname + 'index.html'));

  // página: rede primeiro (e atualiza a cópia), cópia guardada sem rede
  if (ePagina) {
    e.respondWith(fetch(req).then(r => {
      if (r.ok) { const a = r.clone(), b = r.clone(); caches.open(CACHE).then(c => { c.put('index.html', a); c.put('./', b); }); }
      return r;
    }).catch(() => caches.match('index.html').then(g => g || caches.match('./'))));
    return;
  }

  // ícones, manifesto e letras do Google: cópia guardada primeiro
  const daApp = url.origin === location.origin;
  const letras = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';
  if (daApp || letras) {
    e.respondWith(caches.match(req).then(g => g || fetch(req).then(r => {
      if (r.ok || r.type === 'opaque') { const copia = r.clone(); caches.open(CACHE).then(c => c.put(req, copia)); }
      return r;
    })));
  }
});
