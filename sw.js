// Red primero, caché de respaldo: abre sin internet y se actualiza sola.
const C = 'horno-6';
const A = ['./', 'index.html', 'css/app.css', 'js/app.js', 'js/clima.js', 'js/funciones.js', 'js/recetas.js', 'js/carnes.js', 'js/termo.js', 'js/dibujos.js', 'js/iconos.js', 'js/rebanada.js', 'js/panel.js', 'js/motor.js', 'js/simulador.js', 'manifest.webmanifest',
  'fonts/sofia-sans.woff2', 'fonts/sofia-sans-xc.woff2', 'icons/icono.svg', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(A)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('horno-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || new URL(e.request.url).pathname.includes('/v1/')) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
