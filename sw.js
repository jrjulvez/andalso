// and also · caché de la app para que abra sin conexión. Nunca guarda llamadas a la API.
const V = 'andalso-v70';
// La app de ahora (mesa/v2/, desde el 06-12-2026) y lo mínimo de la anterior (sigue en la raíz para los enlaces viejos).
const V2 = ['mesa/v2/', 'mesa/v2/app.js', 'mesa/v2/motor.js', 'mesa/v2/esquema/esquema.js', 'mesa/v2/esquema/esquema.css', 'mesa/v2/marco.css', 'andalso.css',
  'motor/articular.js', 'motor/desgranar.js', 'motor/empezar.js', 'motor/entidades.js', 'motor/hilos.js', 'motor/memoria.js', 'motor/opciones.js', 'motor/separar.js', 'motor/series.js',
  'vendor/d3/d3.min.js', 'vendor/d3/topojson-client.min.js', 'vendor/leaflet/leaflet.js', 'vendor/leaflet/leaflet.css',
  'fonts/gloock.woff2', 'fonts/instrument-sans.woff2', 'fonts/newsreader.woff2', 'fonts/newsreader-italic.woff2', 'fonts/spline-sans-mono.woff2',
  'marca/aplicaciones/favicon-32.png?v=c2', 'marca/aplicaciones/apple-touch-icon.png?v=c2'];
const BASE = ['./', 'index.html', 'app.js', 'config.js', 'motor.js', 'vendor/lz-string.min.js', 'vendor/html2canvas.min.js', 'fonts/archivo.woff2', 'manifest.webmanifest', 'icons/icon-192.png'].concat(V2);
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(BASE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  // sin conexión: lo guardado; una página que no esté guardada abre la app (la de ahora si se pedía algo de mesa/v2/)
  const reserva = /\/mesa\/v2\//.test(u.pathname) ? 'mesa/v2/' : 'index.html';
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: e.request.mode === 'navigate' }).then(r => r || caches.match(reserva))));
});
