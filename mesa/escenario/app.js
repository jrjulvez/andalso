// and also · escenarios: un tema = un escenario que crece con cada pregunta (docs/REPLANTEAMIENTO.md, look docs/LOOK.md).
// Común: temas, cuenta y sincronización, preguntar + verificar, capas, puertas, ficha, tiempo, tus cosas.
// Vistas (cada una su dibujo): mapa, plan (mapa + agenda), campo, constelacion, museo. Portada: «Tu mundo».
(async () => {
const API = 'https://api.andalso.news', E = window.andalsoEscenario, $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const urlSegura = u => { try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch (e) { return ''; } };
const ls = { get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }, del: k => { try { localStorage.removeItem(k); } catch (e) {} } };
const codigo = () => ls.get('aa_codigo') || '';
const nid = () => Math.random().toString(36).slice(2, 9);
const COLORES = ['#F2B544', '#F07A5A', '#6FC3E8', '#8FD1A0', '#B79CF2', '#E8D3A0'], LUZ = '#8FD1A0';
const COLOR_ESC = { mapa: '#F2B544', plan: '#8FD1A0', campo: '#6FC3E8', constelacion: '#B79CF2', museo: '#F07A5A' };
const NOMBRE_ESC = { mapa: 'mapa', plan: 'plan', campo: 'campo', constelacion: 'constelación', museo: 'museo' };
const COLOR_REL = { explica: '#6FC3E8', contradice: '#F07A5A', consecuencia: '#F2B544', amplia: '#8FD1A0', ejemplo: '#B79CF2' };
const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'], SEM = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const diaCorto = s => { const d = new Date(s + 'T12:00:00'); return isNaN(d) ? s : `${SEM[d.getDay()]} ${d.getDate()} ${MESES[d.getMonth()]}`; };
const DIA = /^\d{4}-\d{2}-\d{2}$/;
const FORMACIONES = { '4-3-3': [[50,6],[85,26],[62,20],[38,20],[15,26],[50,44],[30,56],[70,56],[18,80],[50,88],[82,80]], '4-4-2': [[50,6],[85,26],[62,20],[38,20],[15,26],[82,56],[60,50],[40,50],[18,56],[38,86],[62,86]], '4-2-3-1': [[50,6],[85,26],[62,20],[38,20],[15,26],[38,42],[62,42],[18,68],[50,66],[82,68],[50,88]], '3-5-2': [[50,6],[70,20],[50,18],[30,20],[90,52],[64,48],[50,40],[36,48],[10,52],[38,86],[62,86]] };

// ---------- el café: demostración sin cuenta (capas comprobadas a mano) ----------
const el = (id, n, lat, lon, y, a, t, d, x) => Object.assign({ id, tipo: 'lugar', n, lat, lon, y, a, t, d, tira: [] }, x || {});
const DEMO = {
  origen: { id: 'd-origen', escenario: 'mapa', q: '¿De dónde viene el café?', titulo: 'El origen', resumen: 'Del bosque etíope a los sufíes de Yemen.', tiempo: 'anos', verificacion: { demo: true }, elementos: [
    el('kaffa', 'Kaffa (Etiopía)', 7.2667, 36.2333, 800, 'origen', 'Donde crece silvestre', 'El Coffea arabica es originario de los bosques de las tierras altas del suroeste de Etiopía. La historia del pastor Kaldi y sus cabras inquietas es una leyenda que se escribió siglos después.', { leyenda: true, tira: ['¿Qué tiene de especial el arábica frente al robusta?'] }),
    el('moca', 'Moca (Yemen)', 13.3194, 43.2500, 1450, 's. XV', 'El puerto que le dio nombre', 'En el siglo XV los sufíes de Yemen ya lo tostaban y lo bebían para velar en sus oraciones nocturnas. Por el puerto de Moca salió al mundo durante dos siglos.', { tira: ['¿Por qué los sufíes lo bebían de noche?'] })],
    rutas: [{ de: 'kaffa', a: 'moca', porque: 'cruza el mar Rojo' }], puertas: [{ q: '¿Cómo viajó por el mundo?', tipo: 'amplia', demo: 'rutas' }, { q: '¿Dónde se cultiva hoy?', tipo: 'amplia', demo: 'hoy' }] },
  rutas: { id: 'd-rutas', escenario: 'mapa', q: '¿Cómo viajó por el mundo?', titulo: 'Cómo viajó', resumen: 'De Moca a Estambul, Europa y las colonias.', tiempo: 'anos', verificacion: { demo: true }, elementos: [
    el('estambul', 'Estambul', 41.0082, 28.9784, 1554, '1554', 'Las primeras cafeterías', 'Hacia 1554 abren en Estambul las primeras casas de café de las que hay noticia: lugares para conversar, jugar y escuchar. Las autoridades intentaron cerrarlas más de una vez.', { tira: ['¿Por qué se intentó prohibir el café?'] }),
    el('venecia', 'Venecia', 45.4408, 12.3155, 1645, 'h. 1645', 'Entrada en Europa', 'Los comerciantes venecianos lo traen de Oriente; hacia 1645 ya se sirve en la ciudad. Al principio se vendía en las boticas como remedio.'),
    el('londres', 'Londres', 51.5072, -0.1276, 1652, '1652', 'La «universidad de a penique»', 'En 1652 abre la primera casa de café de Londres. Por el precio de un café se podía pasar la tarde leyendo y discutiendo.', { tira: ['¿Qué tienen que ver las casas de café con la bolsa y los seguros?'] }),
    el('amsterdam', 'Ámsterdam', 52.3676, 4.9041, 1616, '1616', 'Una planta sacada del monopolio', 'Yemen controlaba el comercio y no dejaba salir semillas fértiles. En 1616 un comerciante neerlandés llevó una planta viva a Ámsterdam.'),
    el('java', 'Java', -6.2088, 106.8456, 1696, '1696', 'El café colonial', 'A finales del siglo XVII los neerlandeses llevan cafetos a Java, en la actual Indonesia. «Java» acabó siendo sinónimo de café en inglés.'),
    el('paris', 'París', 48.8566, 2.3522, 1714, '1714', 'Un regalo al rey', 'En 1714 Ámsterdam regala un cafeto a Luis XIV. Se cuida en el Jardin des Plantes y de él descenderán buena parte de los cafetos de América.'),
    el('martinica', 'Martinica', 14.6415, -61.0242, 1723, 'h. 1720', 'El cafeto que cruzó el Atlántico', 'Hacia 1720 el oficial Gabriel de Clieu lleva un esqueje a Martinica. Su relato del viaje, compartiendo su ración de agua con la planta, es en parte leyenda.', { leyenda: true }),
    el('belem', 'Belém (Pará)', -1.4558, -48.4902, 1727, '1727', 'Llega a Brasil', 'En 1727 Francisco de Melo Palheta lleva semillas desde la Guayana Francesa al norte de Brasil. Dos siglos después, Brasil sería el mayor productor del mundo.')],
    rutas: [{ de: 'moca', a: 'estambul' }, { de: 'estambul', a: 'venecia' }, { de: 'venecia', a: 'londres' }, { de: 'moca', a: 'amsterdam' }, { de: 'amsterdam', a: 'java' }, { de: 'amsterdam', a: 'paris' }, { de: 'paris', a: 'martinica' }, { de: 'martinica', a: 'belem' }],
    puertas: [{ q: '¿Dónde se cultiva hoy?', tipo: 'amplia', demo: 'hoy' }, { q: '¿Qué tienen que ver las casas de café con la bolsa?', tipo: 'relaciona' }] },
  hoy: { id: 'd-hoy', escenario: 'mapa', q: '¿Dónde se cultiva hoy?', titulo: 'Dónde se cultiva hoy', resumen: 'Los grandes productores y el origen, que sigue vivo.', tiempo: 'ninguno', verificacion: { demo: true }, elementos: [
    el('brasil', 'Brasil', -18.5122, -44.5550, null, '1.º del mundo', 'El primer productor', 'Brasil es el mayor productor de café desde el siglo XIX, sobre todo de arábica, con Minas Gerais como gran región.'),
    el('vietnam', 'Vietnam', 12.6667, 108.0500, null, '2.º · robusta', 'El gigante del robusta', 'Vietnam es el segundo productor del mundo y el primero de robusta, la especie más resistente y con más cafeína.'),
    el('colombia', 'Colombia', 5.0689, -75.5174, null, 'arábica lavado', 'El eje cafetero', 'Su Paisaje Cultural Cafetero es Patrimonio de la Humanidad desde 2011.'),
    el('etiopia', 'Etiopía hoy', 9.0300, 38.7400, null, '1.º de África', 'El origen sigue vivo', 'Etiopía es el mayor productor de África y bebe buena parte de lo que cultiva, con su ceremonia del café.', { tira: ['¿Cómo es la ceremonia del café etíope?'] })],
    rutas: [], puertas: [{ q: '¿Dónde tomar un buen café de especialidad en Madrid?', tipo: 'decide' }, { q: '¿Por qué el café es tan sensible al cambio climático?', tipo: 'profundiza' }] }
};
const temaNuevo = x => Object.assign({ id: 'e' + nid(), esc: 1, titulo: '', sub: '', escenario: '', capas: [], mios: [], off: {}, pos: {}, lazos: [], ajustes: {}, creado: Date.now(), mod: Date.now() }, x || {});
const temaDemo = () => temaNuevo({ id: 'demo-cafe', demo: true, escenario: 'mapa', titulo: 'El café', sub: 'Una semilla de las tierras altas de Etiopía que acabó en tu taza. Tira del hilo.', capas: [JSON.parse(JSON.stringify(DEMO.origen))] });

// ---------- estado y sincronización con tu cuenta ----------
const est = Object.assign({ temas: [], actual: null }, (() => { try { return JSON.parse(ls.get('aa_escenarios') || 'null'); } catch (e) { return null; } })() || {});
est.temas.forEach(t => { Object.assign(t, Object.assign({ pos: {}, lazos: [], ajustes: {}, off: {}, mios: [], esc: 1 }, t)); if (!t.escenario) t.escenario = (t.capas[0] && t.capas[0].escenario) || 'mapa'; });
const borrados = (() => { try { return JSON.parse(ls.get('aa_esc_borrados') || '[]'); } catch (e) { return []; } })();
const tema = () => est.temas.find(t => t.id === est.actual) || null;
const porSubir = new Set();
let subeT = null;
function guarda(cambiado) {
  const t = cambiado === undefined ? tema() : cambiado;
  if (t && !t.demo) { t.mod = Date.now(); porSubir.add(t.id); clearTimeout(subeT); subeT = setTimeout(sube, 2500); }
  ls.set('aa_escenarios', JSON.stringify(est)); ls.set('aa_esc_borrados', JSON.stringify(borrados.slice(-200)));
}
async function sube() {
  if (!codigo() || !porSubir.size) return;
  const ids = [...porSubir]; porSubir.clear();
  const lista = ids.map(id => est.temas.find(t => t.id === id) || borrados.find(b => b.id === id)).filter(Boolean).slice(0, 50);
  try { const r = await fetch(API + '/temas', { method: 'POST', headers: { 'content-type': 'application/json', 'x-andalso-codigo': codigo() }, body: JSON.stringify({ temas: lista }) }); if (!r.ok) throw 0; } catch (e) { ids.forEach(i => porSubir.add(i)); }
}
let ultSinc = 0;
async function sincroniza(forzar) {
  if (!codigo() || (!forzar && Date.now() - ultSinc < 20000)) return; ultSinc = Date.now();
  let remotos; try { const r = await fetch(API + '/temas', { headers: { 'x-andalso-codigo': codigo() } }); if (!r.ok) return; remotos = ((await r.json()).temas || []).filter(t => t && t.esc); } catch (e) { return; }
  let cambia = false;
  remotos.forEach(rt => {
    const i = est.temas.findIndex(t => t.id === rt.id), loc = est.temas[i];
    if (rt.borrado) { if (loc && (rt.mod || 0) >= (loc.mod || 0)) { est.temas.splice(i, 1); cambia = true; } return; }
    if (borrados.some(b => b.id === rt.id && b.mod >= (rt.mod || 0))) return;
    if (!loc) { est.temas.push(Object.assign({ pos: {}, lazos: [], ajustes: {}, off: {}, mios: [] }, rt)); cambia = true; }
    else if ((rt.mod || 0) > (loc.mod || 0)) { est.temas[i] = Object.assign({ pos: {}, lazos: [], ajustes: {}, off: {}, mios: [] }, rt); cambia = true; }
  });
  est.temas.filter(t => !t.demo && !remotos.some(r => r.id === t.id)).forEach(t => porSubir.add(t.id)); if (porSubir.size) sube();
  if (cambia) { ls.set('aa_escenarios', JSON.stringify(est)); if (!tema() && est.temas.length && !$('#inicio').classList.contains('on')) abre(est.temas[0].id); else if ($('#inicio').classList.contains('on')) pintaMundo(); else if (tema()) { pintaCab(); pinta(); } }
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') sincroniza(); else sube(); });

// ---------- cuenta y cupo ----------
async function pintaCuenta() {
  const b = $('#bcuenta');
  if (!codigo()) { b.innerHTML = '<b>Entrar</b>'; b.onclick = () => abrePanel(); return; }
  b.textContent = ls.get('aa_email') ? 'Tu cuenta' : 'Tu invitación'; b.onclick = () => { if (confirm('¿Salir de tu cuenta en este dispositivo? Tus temas siguen guardados en ella.')) { ['aa_codigo', 'aa_email'].forEach(ls.del); location.reload(); } };
  try { const r = await fetch(API + '/yo', { headers: { 'x-andalso-codigo': codigo() } }); if (!r.ok) return; const y = await r.json(); if (y.cupo) b.innerHTML = `<b>${Math.max(0, y.cupo - y.usadas)}</b> preguntas hoy · salir`; else b.textContent = 'Salir'; } catch (e) {}
}
let alta = false, sitekey = '';
function abrePanel(motivo) {
  $('#panel').classList.add('on'); $('#cerr').textContent = ''; if (motivo) $('#ctxt').textContent = motivo; ponAlta(alta); setTimeout(() => $('#cmail').focus(), 50);
  fetch(API + '/captcha').then(r => r.json()).then(j => { sitekey = j.sitekey || ''; if (alta) captcha(); }).catch(() => {});
}
function captcha() {
  if (!sitekey || $('#ccaptcha').dataset.puesto) return; $('#ccaptcha').dataset.puesto = 1;
  const pon = () => window.turnstile && window.turnstile.render('#ccaptcha', { sitekey, language: 'es', theme: 'dark' });
  if (window.turnstile) pon(); else { const s = document.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.async = true; s.onload = pon; document.head.appendChild(s); }
}
function ponAlta(a) { alta = a; $('#ctit').textContent = a ? 'Crea tu cuenta' : 'Entra en and also'; $('#cok').textContent = a ? 'Crear cuenta' : 'Entrar'; $('#calt').textContent = a ? '¿Ya tienes cuenta? Entra' : '¿No tienes cuenta? Créala'; $('#cclave').autocomplete = a ? 'new-password' : 'current-password'; if (a) captcha(); }
$('#calt').onclick = () => ponAlta(!alta);
$('#cno').onclick = () => $('#panel').classList.remove('on');
$('#fcuenta').onsubmit = async ev => {
  ev.preventDefault(); $('#cerr').textContent = ''; $('#cok').disabled = true;
  try {
    const r = await fetch(API + (alta ? '/cuenta/alta' : '/cuenta/entrar'), { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: $('#cmail').value.trim(), clave: $('#cclave').value, turnstile: (document.querySelector('#ccaptcha [name="cf-turnstile-response"]') || {}).value || '' }) });
    const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error((j.error && j.error.message) || 'No ha salido. Prueba otra vez.');
    ls.set('aa_codigo', j.token); ls.set('aa_email', j.email || ''); $('#panel').classList.remove('on'); aviso(alta ? 'Cuenta creada. Tus temas se guardan en ella.' : 'Ya estás dentro.');
    est.temas.filter(t => !t.demo).forEach(t => porSubir.add(t.id)); pintaCuenta(); await sincroniza(true); sube();
    if (pendiente) { const q = pendiente; pendiente = null; empieza(q); }
  } catch (e) { $('#cerr').textContent = e.message; }
  $('#cok').disabled = false;
};
let pendiente = null;

// ---------- utilidades comunes de las vistas ----------
const colorDe = (t, capaId) => capaId === 'mio' ? LUZ : COLORES[Math.max(0, t.capas.findIndex(c => c.id === capaId)) % COLORES.length];
const todos = t => t.capas.flatMap((c, i) => c.elementos.map(e => Object.assign({}, e, t.ajustes[e.id] || {}, { capa: c.id, orden0: i }))).concat(t.mios.map(m => Object.assign({}, m, { capa: 'mio', orden0: 999 })));
const enlacesDe = t => t.capas.flatMap(c => (c.rutas || []).map(r => Object.assign({ capa: c.id }, r))).concat((t.lazos || []).map(l => Object.assign({ capa: 'mio', mio: true }, l)));
const NODOS = new Map(), LAZOS = [];
let ocupado = false, modo = null, primero = null, momento = null, vista = null;
function toca(e) {
  if (modo === 'conecta') {
    if (!primero) { primero = e; marca(e.id, true); aviso('Ahora toca el otro con el que lo quieres relacionar.'); return; }
    if (primero.id === e.id) { marca(e.id, false); primero = null; return; }
    return fichaLazo(primero, e);
  }
  if (modo === 'mio' && vista.mioEn) return; // la vista decide (p. ej. el museo pone tu nota en la sala tocada)
  abreFicha(e);
}
function marca(id, on) { const n = NODOS.get(id); if (n) n.els.forEach(x => x.classList.toggle('marcado', on)); }

// =====================================================================
// VISTA MAPA (y PLAN: mapa + agenda por días)
// =====================================================================
const map = L.map('mapa', { zoomControl: false, attributionControl: false, worldCopyJump: true, minZoom: 2, maxZoom: 18, zoomSnap: .25, zoomDelta: .5, wheelPxPerZoomLevel: 90 }).setView([28, 15], 2.5);
L.control.attribution({ position: 'topright', prefix: false }).addTo(map);
map.createPane('base').style.zIndex = 150;
let mundoGeo = null;
try { mundoGeo = await (await fetch('../../vendor/d3/countries-110m.json')).json(); L.geoJSON(topojson.feature(mundoGeo, mundoGeo.objects.countries), { pane: 'base', interactive: false, style: { color: '#262A33', weight: .7, fillColor: '#15181E', fillOpacity: 1 } }).addTo(map); } catch (e) {}
// calles de OpenStreetMap (sin clave) solo al acercarte; oscurecidas para la noche. A medio plazo: teselas propias (Protomaps en R2).
map.createPane('calles').style.zIndex = 200;
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { pane: 'calles', minZoom: 6, maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);
const gPuntos = L.layerGroup().addTo(map), gRutas = L.layerGroup().addTo(map), gBorrador = L.layerGroup().addTo(map);
const icono = (e, color, cls, d) => L.divIcon({ className: 'pt ' + cls, iconSize: null, html: `<i style="--c:${color};--d:${d || 0}s"></i><span class="et" style="--d:${d || 0}s"><b>${esc(e.n)}</b>${e.a ? `<small>${esc(e.a)}</small>` : ''}</span>` });
function arco(a, b) {
  const f = d3.geoInterpolate([a.lon, a.lat], [b.lon, b.lat]), n = d3.geoDistance([a.lon, a.lat], [b.lon, b.lat]) > .02 ? 48 : 2, pts = []; let prev = null;
  for (let i = 0; i <= n; i++) { let [lo, la] = f(i / n); if (prev !== null) { while (lo - prev > 180) lo -= 360; while (lo - prev < -180) lo += 360; } prev = lo; pts.push([la, lo]); }
  return pts;
}
const dibujaTrazo = (p, i) => { const Lg = p.getTotalLength(); p.style.strokeDasharray = Lg; p.style.strokeDashoffset = Lg; p.getBoundingClientRect(); p.style.transition = `stroke-dashoffset 1.8s cubic-bezier(.3,.6,.2,1) ${.5 + i * .3}s`; p.style.strokeDashoffset = 0; p.addEventListener('transitionend', () => { p.style.strokeDasharray = ''; p.style.transition = ''; }, { once: true }); };
const clavePlan = e => (typeof e.paso === 'number' ? 'p' + String(e.paso).padStart(3, '0') : DIA.test(e.dia || '') ? 'd' + e.dia : 'z');
const ordenPlan = (a, b) => clavePlan(a).localeCompare(clavePlan(b)) || ((a.orden ?? 99) - (b.orden ?? 99)) || String(a.hora || '').localeCompare(String(b.hora || ''));
const VMapa = {
  muestra() { setTimeout(() => map.invalidateSize(), 0); },
  oculta() { gPuntos.clearLayers(); gRutas.clearLayers(); gBorrador.clearLayers(); $('#agenda').classList.remove('on'); },
  pinta(t, nueva) {
    gPuntos.clearLayers(); gRutas.clearLayers(); gBorrador.clearLayers();
    const P = todos(t), porId = new Map(P.map(e => [e.id, e])), n = P.filter(e => e.capa === nueva).length; let k = 0;
    P.forEach(e => {
      const nace = e.capa === nueva, color = colorDe(t, e.capa), d = nace ? (k++ / Math.max(n, 1)) * 1.4 : 0;
      const m = L.marker([e.lat, e.lon], { icon: icono(e, color, (e.capa === 'mio' ? 'mio ' : '') + (nace ? 'nace' : ''), d), draggable: e.capa === 'mio', keyboard: false, riseOnHover: true }).addTo(gPuntos);
      m.getElement().dataset.pr = e.capa === 'mio' ? 9999 : (e.orden0 * 100 + (nace ? 50 : 0));
      m.on('click', ev => { L.DomEvent.stopPropagation(ev); toca(e); });
      if (e.capa === 'mio') m.on('dragend', () => { const ll = m.getLatLng(), x = t.mios.find(z => z.id === e.id); if (x) { x.lat = +ll.lat.toFixed(5); x.lon = +ll.lng.toFixed(5); guarda(); } });
      NODOS.set(e.id, { els: [m.getElement()], e, m });
    });
    let rs = enlacesDe(t);
    if (t.escenario === 'plan') { // en un plan, las paradas de cada día se unen en orden (el orden que decides tú)
      const grupos = d3.group(P.filter(e => e.capa !== 'mio'), clavePlan);
      rs = rs.filter(r => r.mio);
      grupos.forEach((g, kk) => { if (kk === 'z') return; g.sort(ordenPlan); for (let i = 1; i < g.length; i++) rs.push({ de: g[i - 1].id, a: g[i].id, capa: g[i].capa }); });
    }
    rs.forEach((r, i) => {
      const a = porId.get(r.de), b = porId.get(r.a); if (!a || !b || a.lat == null || b.lat == null) return;
      const color = r.mio ? LUZ : colorDe(t, r.capa), pl = L.polyline(arco(a, b), { className: 'ruta' + (r.mio ? ' mio' : ''), color, weight: 2.2, interactive: false, dashArray: r.mio ? '5 6' : null }).addTo(gRutas);
      const p = pl.getElement(); p.style.color = color; LAZOS.push({ el: p, de: a.id, a: b.id, capa: r.capa });
      if (r.capa === nueva && !r.mio) dibujaTrazo(p, i % 8);
    });
    if (t.escenario === 'plan') VMapa.agenda(t, P);
  },
  agenda(t, P) {
    const z = $('#agenda'), paradas = P.filter(e => e.capa !== 'mio').sort(ordenPlan); if (!paradas.length) return z.classList.remove('on');
    if (z.dataset.cerrada === undefined && innerWidth <= 760) z.dataset.cerrada = 1; // en el móvil empieza cerrada: manda el mapa
    if (!z.dataset.cerrada) z.classList.add('on');
    const grupos = d3.group(paradas, clavePlan), dias = [...grupos.keys()];
    const etq = k => k[0] === 'p' ? 'Día ' + (+k.slice(1)) : k[0] === 'd' ? diaCorto(k.slice(1)) : 'Cuando quieras';
    z.innerHTML = dias.map(k => `<h4>${esc(etq(k))}</h4>` + grupos.get(k).map(e => `<div class="parada" style="--c:${colorDe(t, e.capa)}"><i></i><button class="n" data-ir="${esc(e.id)}">${esc(e.n)}<small>${esc([e.hora, e.a].filter(Boolean).join(' · '))}</small></button><button class="mv" data-sube="${esc(e.id)}" aria-label="Antes">↑</button><button class="mv" data-baja="${esc(e.id)}" aria-label="Después">↓</button>${typeof e.paso === 'number' ? `<button class="mv" data-otro="${esc(e.id)}" aria-label="Otro día">⇄</button>` : ''}</div>`).join('')).join('');
    const mueve = (id, dir) => {
      const e = paradas.find(x => x.id === id), g = grupos.get(clavePlan(e)), i = g.indexOf(e), j = i + dir; if (j < 0 || j >= g.length) return;
      [g[i], g[j]] = [g[j], g[i]]; g.forEach((x, o) => { t.ajustes[x.id] = Object.assign(t.ajustes[x.id] || {}, { orden: o }); }); guarda(); pinta();
    };
    z.querySelectorAll('[data-sube]').forEach(b => b.onclick = () => mueve(b.dataset.sube, -1));
    z.querySelectorAll('[data-baja]').forEach(b => b.onclick = () => mueve(b.dataset.baja, 1));
    z.querySelectorAll('[data-otro]').forEach(b => b.onclick = () => { const e = paradas.find(x => x.id === b.dataset.otro), max = d3.max(paradas, x => x.paso) || 1, n = prompt(`¿A qué día lo pasas? (1 a ${max + 1})`, e.paso); if (!n || !(+n >= 1)) return; t.ajustes[e.id] = Object.assign(t.ajustes[e.id] || {}, { paso: Math.round(+n), orden: 99 }); guarda(); pinta(); });
    z.querySelectorAll('[data-ir]').forEach(b => b.onclick = () => { const n = NODOS.get(b.dataset.ir); if (n) { map.flyTo(n.m.getLatLng(), Math.max(map.getZoom(), 15), { duration: 1 }); abreFicha(n.e); } });
  },
  despues() { setTimeout(despeja, 60); },
  vuela(els) {
    els = els.filter(e => e.lat != null); if (!els.length) return;
    const movil = innerWidth <= 760, arriba = $('#cab').getBoundingClientRect().bottom + (movil ? 64 : 24), abajo = $('#abajo').offsetHeight + 36, izq = movil ? 24 : Math.min(300, $('#hilo').getBoundingClientRect().right + 40), der = movil ? 24 : (tema() && tema().escenario === 'plan' && $('#agenda').classList.contains('on') ? 340 : 60);
    if (els.length === 1) return map.flyTo([els[0].lat, els[0].lon], 14, { duration: 1.6 });
    map.flyToBounds(L.latLngBounds(els.map(e => [e.lat, e.lon])), { paddingTopLeft: [izq, arriba], paddingBottomRight: [der, abajo], maxZoom: 15, duration: 1.7 });
  },
  enciende(id, els, hecho) { let ya = false; const va = () => { if (ya) return; ya = true; hecho(); }; map.once('moveend', va); VMapa.vuela(els); setTimeout(va, 2100); },
  borradores(capa) { gBorrador.clearLayers(); capa.elementos.filter(e => e.lat != null).forEach((e, i) => L.marker([e.lat, e.lon], { icon: icono(e, '#F2EEE6', 'borrador', i * .15), interactive: false, keyboard: false }).addTo(gBorrador)); VMapa.vuela(capa.elementos); },
  quitaBorradores() { gBorrador.clearLayers(); },
  nuevoMio(pos, n) { return { id: 'm-' + nid(), n, lat: +pos.lat.toFixed(5), lon: +pos.lng.toFixed(5), a: 'tuyo' }; },
  herramientas(t) { return [{ id: 'mio', txt: t.escenario === 'plan' ? '＋ Pon tu parada' : '＋ Pon tu punto', ayuda: 'Toca el mapa donde quieras ponerlo.' }].concat(t.escenario === 'plan' ? [{ id: 'agenda', txt: $('#agenda').classList.contains('on') ? 'Ocultar agenda' : 'Ver agenda', fn: () => { const z = $('#agenda'); z.classList.toggle('on'); z.dataset.cerrada = z.classList.contains('on') ? '' : 1; pintaPuertas(); } }] : []); }
};
map.on('click', ev => fondo(ev.latlng));
map.on('zoomend moveend', () => { if (vista === VMapa) despeja(); });
// rótulos que no se pisan: los más nuevos y los tuyos mandan; si no cabe, se queda el punto
function despeja() {
  if (vista !== VMapa) return;
  const pts = [...document.querySelectorAll('.leaflet-marker-pane .pt:not(.oculto):not(.apagado):not(.borrador)')].sort((a, b) => b.dataset.pr - a.dataset.pr);
  const W = innerWidth, H = innerHeight, ocup = pts.map(p => { const r = p.getBoundingClientRect(); return { l: r.left - 8, t: r.top - 8, r: r.left + 8, b: r.top + 8 }; });
  const choca = R => R.l < 0 || R.r > W || R.t < 0 || R.b > H || ocup.some(q => !(R.r < q.l || R.l > q.r || R.b < q.t || R.t > q.b));
  for (const p of pts) {
    let ok = false;
    for (const c of ['der', 'izq', 'arr', 'aba']) { p.classList.remove('der', 'izq', 'arr', 'aba', 'sin'); p.classList.add(c); const r = p.querySelector('.et').getBoundingClientRect(), R = { l: r.left - 3, t: r.top - 1, r: r.right + 3, b: r.bottom + 1 }; if (!choca(R)) { ocup.push(R); ok = true; break; } }
    if (!ok) { p.classList.remove('der', 'izq', 'arr', 'aba'); p.classList.add('sin'); }
  }
}

// =====================================================================
// VISTA CAMPO: tú pones a los jugadores; and also da la base y opina
// =====================================================================
const NS = 'http://www.w3.org/2000/svg';
const VCampo = (() => {
  let svg, g, apaisado = false, borr = [];
  const dims = () => apaisado ? { W: 122, H: 68 } : { W: 68, H: 122 };
  const aPx = (x, y) => apaisado ? [y / 100 * 105, (100 - x) / 100 * 68] : [x / 100 * 68, 105 - y / 100 * 105];
  const dePx = (X, Y) => apaisado ? { x: 100 - Y / 68 * 100, y: X / 105 * 100 } : { x: X / 68 * 100, y: (105 - Y) / 105 * 100 };
  const enCampo = (X, Y) => apaisado ? X <= 106 : Y <= 106;
  const punto = ev => { const p = svg.createSVGPoint(); const s = ev.sourceEvent || ev; p.x = s.clientX; p.y = s.clientY; const r = p.matrixTransform(g.getScreenCTM().inverse()); return [r.x, r.y]; };
  function cesped() {
    const { W, H } = dims(); svg.setAttribute('viewBox', `-2 -2 ${W + 4} ${H + 4}`);
    let h = '';
    if (apaisado) {
      h += `<rect class="cesped" x="0" y="0" width="105" height="68"/>` + d3.range(0, 105, 10.5).filter((x, i) => i % 2).map(x => `<rect class="franja" x="${x}" y="0" width="10.5" height="68"/>`).join('');
      h += `<rect class="raya" x="0" y="0" width="105" height="68"/><line class="raya" x1="52.5" y1="0" x2="52.5" y2="68"/><circle class="raya" cx="52.5" cy="34" r="9.15"/><rect class="raya" x="0" y="13.84" width="16.5" height="40.32"/><rect class="raya" x="88.5" y="13.84" width="16.5" height="40.32"/><rect class="raya" x="0" y="24.84" width="5.5" height="18.32"/><rect class="raya" x="99.5" y="24.84" width="5.5" height="18.32"/>`;
      h += `<rect class="banco" x="108" y="0" width="14" height="68" rx="1.5"/><text class="banco-t" x="115" y="3.2" text-anchor="middle">BANQUILLO</text>`;
    } else {
      h += `<rect class="cesped" x="0" y="0" width="68" height="105"/>` + d3.range(0, 105, 10.5).filter((y, i) => i % 2).map(y => `<rect class="franja" x="0" y="${y}" width="68" height="10.5"/>`).join('');
      h += `<rect class="raya" x="0" y="0" width="68" height="105"/><line class="raya" x1="0" y1="52.5" x2="68" y2="52.5"/><circle class="raya" cx="34" cy="52.5" r="9.15"/><rect class="raya" x="13.84" y="0" width="40.32" height="16.5"/><rect class="raya" x="13.84" y="88.5" width="40.32" height="16.5"/><rect class="raya" x="24.84" y="0" width="18.32" height="5.5"/><rect class="raya" x="24.84" y="99.5" width="18.32" height="5.5"/>`;
      h += `<rect class="banco" x="0" y="108" width="68" height="14" rx="1.5"/><text class="banco-t" x="2" y="110.6">BANQUILLO</text>`;
    }
    g.innerHTML = h + '<g class="lazos"></g><g class="jugs"></g>';
  }
  const posDe = (t, e) => { const p = t.pos[e.id]; if (p && p.banco) return null; if (p) return [p.x, p.y]; if (e.px != null && e.py != null && e.rol !== 'suplente') return [e.px, e.py]; return null; };
  return {
    muestra() {
      const z = $('#lienzo'); z.innerHTML = ''; svg = document.createElementNS(NS, 'svg'); g = document.createElementNS(NS, 'g'); svg.appendChild(g); z.appendChild(svg);
      svg.addEventListener('click', ev => { if (ev.target.closest('.jug')) return; const [X, Y] = punto(ev); if (enCampo(X, Y)) fondo(dePx(X, Y)); });
    },
    oculta() { $('#lienzo').innerHTML = ''; },
    pinta(t, nueva) {
      const z = $('#lienzo').getBoundingClientRect(); apaisado = z.width > z.height * 1.15; cesped();
      const P = todos(t), sinSitio = [], n = P.filter(e => e.capa === nueva).length; let k = 0;
      const jg = g.querySelector('.jugs'), lg = g.querySelector('.lazos'), donde = new Map();
      P.forEach(e => { const p = e.capa === 'mio' ? [e.x, e.y] : posDe(t, e); if (p) donde.set(e.id, aPx(p[0], p[1])); else sinSitio.push(e); });
      const { W, H } = dims(); sinSitio.forEach((e, i) => { const fila = Math.floor(i / 8), col = i % 8; donde.set(e.id, apaisado ? [111 + fila * 7, 8 + col * 7.6] : [5 + col * 8.2, 113 + fila * 6.5]); });
      enlacesDe(t).filter(r => r.mio || /juega|entiend|combina|asocia/.test(r.tipo || '')).forEach(r => { // en el campo solo se dibuja quién juega con quién (y lo tuyo)
        const a = donde.get(r.de), b = donde.get(r.a); if (!a || !b) return;
        const l = document.createElementNS(NS, 'line'); l.setAttribute('class', 'lazo-c' + (r.mio ? ' mio' : '')); l.setAttribute('x1', a[0]); l.setAttribute('y1', a[1]); l.setAttribute('x2', b[0]); l.setAttribute('y2', b[1]); l.style.setProperty('--c', r.mio ? LUZ : colorDe(t, r.capa)); lg.appendChild(l); LAZOS.push({ el: l, de: r.de, a: r.a, capa: r.capa });
      });
      P.forEach(e => {
        const [X, Y] = donde.get(e.id), nace = e.capa === nueva, gg = document.createElementNS(NS, 'g');
        gg.setAttribute('class', `jug ${e.capa === 'mio' ? 'mio' : ''} ${e.rol || ''} ${nace ? 'nace' : ''}`); gg.setAttribute('transform', `translate(${X},${Y})`); gg.style.setProperty('--c', colorDe(t, e.capa)); gg.style.setProperty('--d', (nace ? (k++ / Math.max(n, 1)) * 1.2 : 0) + 's');
        gg.innerHTML = `<circle class="c" r="2.5"/><text class="dor">${esc(e.dorsal || (e.capa === 'mio' ? '★' : ''))}</text><text class="nom" y="4.6">${esc(e.n)}</text><text class="pos" y="6.6">${esc(e.pos || e.a || '')}</text>`;
        jg.appendChild(gg); NODOS.set(e.id, { els: [gg], e });
        let movido = false;
        d3.select(gg).call(d3.drag().clickDistance(4)
          .on('start', () => { movido = false; })
          .on('drag', ev => { if (!movido) gg.parentNode.appendChild(gg); movido = true; const [x, y] = punto(ev); gg.setAttribute('transform', `translate(${x},${y})`); })
          .on('end', ev => {
            if (!movido) return; const [x, y] = punto(ev);
            if (e.capa === 'mio') { const m = t.mios.find(z => z.id === e.id), q = dePx(x, y); if (m) { m.x = Math.max(0, Math.min(100, q.x)); m.y = Math.max(0, Math.min(100, q.y)); } }
            else t.pos[e.id] = enCampo(x, y) ? (q => ({ x: Math.max(0, Math.min(100, q.x)), y: Math.max(0, Math.min(100, q.y)) }))(dePx(x, y)) : { banco: true };
            guarda(); pinta();
          }));
        gg.addEventListener('click', ev => { ev.stopPropagation(); toca(e); });
      });
      borr.forEach(b => b.remove()); borr = [];
    },
    vuela() {},
    enciende(id, els, hecho) { hecho(); },
    borradores(capa) { borr.forEach(b => b.remove()); borr = capa.elementos.filter(e => e.px != null).map((e, i) => { const c = document.createElementNS(NS, 'circle'), [X, Y] = aPx(e.px, e.py); c.setAttribute('cx', X); c.setAttribute('cy', Y); c.setAttribute('r', 1.4); c.setAttribute('fill', '#F2EEE6'); c.style.animation = `respira 1.6s ${i * .12}s infinite`; c.style.transformBox = 'fill-box'; c.style.transformOrigin = 'center'; g && g.appendChild(c); return c; }); },
    quitaBorradores() { borr.forEach(b => b.remove()); borr = []; },
    nuevoMio(pos, n) { return { id: 'm-' + nid(), n, x: pos.x, y: pos.y, a: 'tuyo' }; },
    formacion(t, nombre) {
      const F = FORMACIONES[nombre], P = todos(t).filter(e => e.capa !== 'mio' && e.rol !== 'baja');
      const enJuego = P.filter(e => posDe(t, e)).sort((a, b) => { const pa = posDe(t, a), pb = posDe(t, b); return pa[1] - pb[1] || pa[0] - pb[0]; }).slice(0, 11);
      const huecos = F.map(([x, y]) => ({ x, y })).sort((a, b) => a.y - b.y || a.x - b.x);
      // por filas: el más retrasado al hueco más retrasado; dentro de la fila, de izquierda a derecha
      enJuego.forEach((e, i) => { if (huecos[i]) t.pos[e.id] = huecos[i]; });
      t.formacion = nombre; guarda(); pinta();
    },
    herramientas(t) {
      const sig = Object.keys(FORMACIONES), act = t.formacion || '4-3-3';
      return [{ id: 'mio', txt: '＋ Pon un jugador', ayuda: 'Toca el campo donde lo quieras.' }, { id: 'conecta', txt: 'Relaciona dos', ayuda: 'Toca dos jugadores para unirlos.' }, { id: 'forma', txt: 'Formación ' + act + ' ⟳', fn: () => VCampo.formacion(t, sig[(sig.indexOf(act) + 1) % sig.length]) }];
    },
    extraPuertas(t) {
      const once = todos(t).filter(e => e.capa === 'mio' || posDe(t, e)).map(e => { const p = e.capa === 'mio' ? [e.x, e.y] : posDe(t, e); return `${e.n} (x ${Math.round(p[0])}, y ${Math.round(p[1])})`; });
      return once.length ? [{ q: '¿Qué te parece mi once?', tipo: 'decide', pregunta: `Este es MI once tal como lo he colocado en el campo (x: banda izq→der; y: portería propia→ataque): ${once.join(', ')}. Mis relaciones: ${(t.lazos || []).map(l => l.de + '–' + l.a).join(', ') || 'ninguna'}. Opina con criterio táctico: qué funciona, qué falla, compenetraciones y una alternativa. Comprueba que todos siguen hoy en la plantilla y dilo si alguno no. Devuelve tu propuesta como capa (rol "propuesta" para lo que cambies).` }] : [];
    }
  };
})();

// =====================================================================
// VISTA CONSTELACIÓN: ideas, obras y autores que mueves y relacionas
// =====================================================================
const VConst = (() => {
  let svg, g, zoom, sim, cache = new Map(), borr = [];
  const R = e => ({ autor: 11, obra: 10, idea: 9, concepto: 8 }[e.tipo] || 8) + (e.capa === 'mio' ? 0 : 0);
  return {
    muestra() {
      const z = $('#lienzo'); z.innerHTML = '';
      svg = d3.select(z).append('svg'); g = svg.append('g'); g.append('g').attr('class', 'lz'); g.append('g').attr('class', 'nd');
      zoom = d3.zoom().scaleExtent([.25, 4]).on('zoom', ev => g.attr('transform', ev.transform)); svg.call(zoom).on('dblclick.zoom', null);
      svg.call(zoom.transform, d3.zoomIdentity.translate(innerWidth / 2, innerHeight / 2));
      svg.on('click', ev => { if (ev.target.closest('.nodo')) return; const [x, y] = d3.zoomTransform(svg.node()).invert(d3.pointer(ev, svg.node())); fondo({ x, y }); });
    },
    oculta() { if (sim) sim.stop(); $('#lienzo').innerHTML = ''; },
    pinta(t, nueva) {
      const P = todos(t), ids = new Set(P.map(e => e.id)), L0 = enlacesDe(t).filter(r => ids.has(r.de) && ids.has(r.a) && r.de !== r.a);
      const nodos = P.map(e => { const c = cache.get(e.id), p = t.pos[e.id]; const o = Object.assign({}, e, c ? { x: c.x, y: c.y, vx: c.vx, vy: c.vy } : {}); if (p) { o.fx = p.x; o.fy = p.y; o.x = p.x; o.y = p.y; } else if (e.capa === 'mio' && e.x != null) { o.x = e.x; o.y = e.y; } return o; });
      const porId = new Map(nodos.map(o => [o.id, o]));
      nodos.forEach(o => { if (o.x == null) { const v = L0.find(r => (r.de === o.id && porId.get(r.a).x != null) || (r.a === o.id && porId.get(r.de).x != null)), ref = v ? porId.get(v.de === o.id ? v.a : v.de) : null; o.x = (ref ? ref.x : 0) + (Math.random() - .5) * 120; o.y = (ref ? ref.y : 0) + (Math.random() - .5) * 120; } });
      const links = L0.map(r => Object.assign({}, r, { source: r.de, target: r.a }));
      const lz = g.select('.lz').html(''), nd = g.select('.nd').html('');
      const lineas = lz.selectAll('line').data(links).join('line').attr('class', d => 'lazo-k' + (d.mio ? ' mio' : '')).attr('stroke', d => COLOR_REL[d.tipo] || 'rgba(255,255,255,.35)');
      const rotulos = lz.selectAll('text').data(links.filter(d => d.tipo && d.tipo !== 'ruta')).join('text').attr('class', 'lazo-k-t').text(d => d.tipo.replace('-', ' '));
      rotulos.append('title').text(d => d.porque || '');
      lineas.append('title').text(d => [d.tipo, d.porque].filter(Boolean).join(': '));
      lineas.each(function (d) { LAZOS.push({ el: this, de: d.de, a: d.a, capa: d.capa }); });
      rotulos.each(function (d) { LAZOS.push({ el: this, de: d.de, a: d.a, capa: d.capa }); });
      const n = nodos.filter(o => o.capa === nueva).length; let k = 0;
      const gs = nd.selectAll('g').data(nodos, d => d.id).join('g').attr('class', d => `nodo ${d.capa === 'mio' ? 'mio' : ''} ${d.capa === nueva ? 'nace' : ''}`)
        .style('--c', d => colorDe(t, d.capa)).style('--d', d => (d.capa === nueva ? (k++ / Math.max(n, 1)) * 1.3 : 0) + 's');
      gs.append('circle').attr('class', 'aro').attr('r', d => R(d) + 6); gs.append('circle').attr('class', 'c').attr('r', R);
      gs.append('text').attr('class', 'nom').attr('y', d => R(d) + 17).text(d => d.n);
      gs.append('text').attr('class', 'sub').attr('y', d => R(d) + 30).text(d => [d.tipo && d.tipo !== 'lugar' ? d.tipo : '', d.a].filter(Boolean).join(' · '));
      gs.each(function (d) { NODOS.set(d.id, { els: [this], e: P.find(e => e.id === d.id) }); });
      gs.on('click', (ev, d) => { ev.stopPropagation(); toca(P.find(e => e.id === d.id)); });
      gs.call(d3.drag().clickDistance(4).on('start', (ev, d) => { if (!ev.active) sim.alphaTarget(.2).restart(); d.fx = d.x; d.fy = d.y; })
        .on('drag', (ev, d) => { d.fx = ev.x; d.fy = ev.y; })
        .on('end', (ev, d) => { if (!ev.active) sim.alphaTarget(0); if (d.capa === 'mio') { const m = t.mios.find(z => z.id === d.id); if (m) { m.x = d.fx; m.y = d.fy; } } else t.pos[d.id] = { x: Math.round(d.fx), y: Math.round(d.fy) }; guarda(); }));
      if (sim) sim.stop();
      sim = d3.forceSimulation(nodos).force('link', d3.forceLink(links).id(d => d.id).distance(d => d.tipo === 'contradice' ? 230 : 180).strength(.5))
        .force('carga', d3.forceManyBody().strength(-700)).force('choque', d3.forceCollide(d => R(d) + 56)).force('x', d3.forceX(0).strength(.06)).force('y', d3.forceY(0).strength(.09))
        .alpha(nueva ? .9 : .5).on('tick', () => {
          lineas.attr('x1', d => d.source.x).attr('y1', d => d.source.y).attr('x2', d => d.target.x).attr('y2', d => d.target.y);
          rotulos.attr('x', d => (d.source.x + d.target.x) / 2).attr('y', d => (d.source.y + d.target.y) / 2 - 4);
          gs.attr('transform', d => `translate(${d.x},${d.y})`);
          nodos.forEach(o => cache.set(o.id, { x: o.x, y: o.y, vx: o.vx, vy: o.vy }));
        });
      borr.forEach(b => b.remove()); borr = [];
    },
    vuela(els) {
      setTimeout(() => {
        const ps = els.map(e => cache.get(e.id)).filter(Boolean); if (!ps.length) return;
        const x0 = d3.min(ps, p => p.x) - 90, x1 = d3.max(ps, p => p.x) + 90, y0 = d3.min(ps, p => p.y) - 70, y1 = d3.max(ps, p => p.y) + 90;
        const movil = innerWidth <= 760, top = $('#cab').getBoundingClientRect().bottom + (movil ? 60 : 20), bot = innerHeight - $('#abajo').offsetHeight - 30, left = movil ? 10 : 300, right = innerWidth - 30;
        const k = Math.max(.3, Math.min(1.6, Math.min((right - left) / (x1 - x0), (bot - top) / (y1 - y0))));
        svg.transition().duration(1400).ease(d3.easeCubicInOut).call(zoom.transform, d3.zoomIdentity.translate((left + right) / 2, (top + bot) / 2).scale(k).translate(-(x0 + x1) / 2, -(y0 + y1) / 2));
      }, 900);
    },
    enciende(id, els, hecho) { hecho(); VConst.vuela(els); },
    borradores(capa) { borr.forEach(b => b.remove()); borr = capa.elementos.map((e, i) => g.append('circle').attr('cx', (Math.random() - .5) * 300).attr('cy', (Math.random() - .5) * 220).attr('r', 5).attr('fill', '#F2EEE6').style('animation', `respira 1.6s ${i * .12}s infinite`).node()); },
    quitaBorradores() { borr.forEach(b => b.remove()); borr = []; },
    nuevoMio(pos, n) { return { id: 'm-' + nid(), n, x: pos.x, y: pos.y, tipo: 'idea', a: 'tuya' }; },
    herramientas() { return [{ id: 'mio', txt: '＋ Pon una idea', ayuda: 'Toca un hueco para ponerla.' }, { id: 'conecta', txt: 'Relaciona dos', ayuda: 'Toca dos para relacionarlos.' }]; },
    extraPuertas(t) { return (t.lazos || []).length ? [{ q: '¿Están bien mis relaciones?', tipo: 'decide', pregunta: `Estas son las relaciones que he hecho yo: ${t.lazos.map(l => `${l.de} ${l.tipo} ${l.a}${l.porque ? ' (' + l.porque + ')' : ''}`).join('; ')}. Dime con criterio cuáles se sostienen, cuáles no y por qué, y qué relación importante me falta. Añádela como capa.` }] : []; }
  };
})();

// =====================================================================
// VISTA MUSEO: salas en el tiempo, piezas que se abren
// =====================================================================
const VMuseo = {
  navega: true,
  muestra() { $('#museo').scrollLeft = 0; },
  oculta() { $('#pasillo').innerHTML = ''; },
  pinta(t, nueva) {
    const P = todos(t), salas = P.filter(e => e.tipo === 'sala').sort((a, b) => (a.y ?? 9e9) - (b.y ?? 9e9));
    const piezas = P.filter(e => e.tipo !== 'sala'), en = new Map(salas.map(s => [s.id, []])), sueltas = [];
    piezas.forEach(p => { if (en.has(p.sala)) en.get(p.sala).push(p); else if (p.y != null && salas.length) { const s = salas.reduce((m, s) => (s.y ?? 9e9) <= p.y ? s : m, salas[0]); en.get(s.id).push(p); } else sueltas.push(p); });
    const todas = salas.concat(sueltas.length ? [{ id: '_otras', n: 'Lo que traes tú', a: '', capa: 'mio', tipo: 'sala' }] : []); if (sueltas.length) en.set('_otras', sueltas);
    let k = 0;
    $('#pasillo').innerHTML = todas.map(s => `<section class="sala${s.capa === nueva ? ' nace' : ''}" data-sala="${esc(s.id)}" style="--c:${colorDe(t, s.capa)};--d:${s.capa === nueva ? (k++) * .25 : 0}s"><div class="ano" data-id="${esc(s.id)}">${esc(s.a || (s.y != null ? s.y : ''))}</div><h3 data-id="${esc(s.id)}">${esc(s.n)}</h3>${s.t ? `<p class="res">${esc(s.t)}</p>` : ''}${(en.get(s.id) || []).sort((a, b) => (a.y ?? 9e9) - (b.y ?? 9e9)).map(p => `<button class="pieza${p.capa === 'mio' ? ' mio' : ''}${p.capa === nueva ? ' nace' : ''}" data-id="${esc(p.id)}" style="--c:${colorDe(t, p.capa)};--d:${p.capa === nueva ? (k++) * .12 : 0}s"><b>${esc(p.n)}</b>${p.a ? `<small>${esc(p.a)}</small>` : ''}${p.t ? `<span>${esc(p.t)}</span>` : ''}</button>`).join('')}</section>`).join('');
    $('#pasillo').querySelectorAll('[data-id]').forEach(x => { const e = P.find(z => z.id === x.dataset.id); if (!e) return; const prev = NODOS.get(e.id); NODOS.set(e.id, { els: (prev ? prev.els : []).concat(x), e }); x.onclick = ev => { ev.stopPropagation(); toca(e); }; });
    $('#pasillo').querySelectorAll('.sala').forEach(s => s.onclick = () => { if (modo === 'mio') fondo({ sala: s.dataset.sala }); });
  },
  vuela(els) { const id = (els.find(e => e.tipo === 'sala') || els[0] || {}).id, e = els.find(x => x.id === id), sid = e && (e.tipo === 'sala' ? e.id : e.sala); const s = sid && $(`#pasillo [data-sala="${CSS.escape(sid)}"]`); if (s) $('#museo').scrollTo({ left: s.offsetLeft - (innerWidth > 760 ? 300 : 16), behavior: 'smooth' }); },
  enciende(id, els, hecho) { hecho(); setTimeout(() => VMuseo.vuela(els), 100); },
  momento(m) { const ss = [...document.querySelectorAll('#pasillo .sala')], t = tema(), P = todos(t); let mejor = ss[0]; ss.forEach(s => { const e = P.find(z => z.id === s.dataset.sala); if (e && e.y != null && e.y <= m) mejor = s; }); if (mejor) $('#museo').scrollTo({ left: mejor.offsetLeft - (innerWidth > 760 ? 300 : 16), behavior: 'smooth' }); },
  borradores() {}, quitaBorradores() {},
  mioEn: true,
  nuevoMio(pos, n) { return { id: 'm-' + nid(), n, sala: pos.sala, tipo: 'pieza', a: 'tu nota' }; },
  herramientas() { return [{ id: 'mio', txt: '＋ Tu nota', ayuda: 'Toca la sala donde quieras dejarla.' }]; }
};
$('#museo').addEventListener('wheel', ev => { // la rueda recorre el pasillo; dentro de una sala larga, primero baja la sala
  if (Math.abs(ev.deltaY) <= Math.abs(ev.deltaX)) return; const s = ev.target.closest('.sala');
  if (s && s.scrollHeight > s.clientHeight + 4 && ((ev.deltaY > 0 && s.scrollTop + s.clientHeight < s.scrollHeight - 2) || (ev.deltaY < 0 && s.scrollTop > 0))) return;
  $('#museo').scrollLeft += ev.deltaY; ev.preventDefault(); }, { passive: false });

const VISTAS = { mapa: VMapa, plan: VMapa, campo: VCampo, constelacion: VConst, museo: VMuseo };
function ponVista(t) {
  const esc_ = (t && VISTAS[t.escenario]) ? t.escenario : 'mapa', v = VISTAS[esc_];
  if (vista && vista !== v) vista.oculta();
  if (vista !== v || document.body.dataset.esc !== esc_) { document.body.dataset.esc = esc_; vista = v; v.muestra(); }
}

// ---------- pintar: la vista dibuja, lo común filtra y rellena ----------
function pinta(nueva) {
  const t = tema(); NODOS.clear(); LAZOS.length = 0; if (!t) return;
  ponVista(t); vista.pinta(t, nueva);
  filtra(); pintaHilo(); pintaPuertas(); pintaTiempo(); if (vista.despues) vista.despues();
  if (primero) marca(primero.id, true);
}
function enciende(id, els) { pintaHilo(); setTimeout(() => vista.enciende(id, els, () => pinta(id)), 30); }

// ---------- capas encendidas y momento del tiempo ----------
function escala(t) {
  const vis = t.capas.filter(c => !t.off[c.id]), ult = [...vis].reverse().find(c => ['anos', 'dias', 'pasos'].includes(c.tiempo)); if (!ult) return null;
  const P = vis.flatMap(c => c.elementos);
  if (ult.tiempo === 'anos') { const ys = P.map(e => e.y).filter(y => typeof y === 'number'); if (ys.length < 2 || d3.min(ys) === d3.max(ys)) return null; return { tipo: 'anos', min: d3.min(ys), max: d3.max(ys) }; }
  if (ult.tiempo === 'pasos') { const ps = [...new Set(P.map(e => (t.ajustes[e.id] || {}).paso ?? e.paso).filter(x => typeof x === 'number'))].sort((a, b) => a - b); if (ps.length < 2) return null; return { tipo: 'pasos', marcas: ps, etq: x => 'Día ' + x }; }
  const hoy = new Date().toISOString().slice(0, 10);
  const ds = [...new Set(P.flatMap(e => [e.dia, e.desde && e.desde < hoy && (!e.hasta || e.hasta >= hoy) ? hoy : e.desde]).filter(d => DIA.test(d || '')))].sort(); if (ds.length < 2) return null;
  return { tipo: 'dias', marcas: ds, etq: diaCorto };
}
const fueraDeTiempo = (e, s) => {
  if (!s || momento === null || (vista && vista.navega) || e.capa === 'mio') return false;
  if (s.tipo === 'anos') return typeof e.y === 'number' && e.y > momento;
  if (momento >= s.marcas.length) return false; const m = s.marcas[momento];
  if (s.tipo === 'pasos') return typeof e.paso === 'number' && e.paso !== m;
  if (DIA.test(e.dia || '')) return e.dia !== m;
  if (DIA.test(e.desde || '')) return m < e.desde || (DIA.test(e.hasta || '') && m > e.hasta);
  return false;
};
function filtra() {
  const t = tema(); if (!t) return; const s = escala(t);
  NODOS.forEach(({ els, e }) => els.forEach(x => { x.classList.toggle('apagado', !!t.off[e.capa]); x.classList.toggle('oculto', fueraDeTiempo(e, s)); }));
  LAZOS.forEach(l => { const a = NODOS.get(l.de), b = NODOS.get(l.a); if (!a || !b) return; l.el.classList.toggle('apagado', !!t.off[l.capa] || !!t.off[a.e.capa] || !!t.off[b.e.capa]); l.el.classList.toggle('oculto', fueraDeTiempo(a.e, s) || fueraDeTiempo(b.e, s)); });
}
const inp = $('#t');
function pintaTiempo() {
  const t = tema(), s = t && escala(t), z = $('#tiempo'); z.classList.toggle('on', !!s); $('#riel').querySelectorAll('.marca').forEach(m => m.remove()); if (!s) { momento = null; return midePie(); }
  if (s.tipo === 'anos') {
    const pad = Math.max(1, Math.round((s.max - s.min) * .03)); inp.min = s.min - pad; inp.max = s.max; inp.step = 1;
    if (momento === null || momento > s.max || momento < +inp.min) momento = vista.navega ? s.min : s.max;
    $('#riel').insertAdjacentHTML('beforeend', d3.ticks(s.min, s.max, innerWidth < 760 ? 4 : 7).map(a => `<span class="marca" style="left:${(a - inp.min) / (inp.max - inp.min) * 100}%"><span>${a}</span></span>`).join(''));
  } else {
    inp.min = 0; inp.max = s.marcas.length; inp.step = 1; if (momento === null || momento > s.marcas.length) momento = s.marcas.length;
    $('#riel').insertAdjacentHTML('beforeend', s.marcas.map((d, i) => `<span class="marca" style="left:${i / s.marcas.length * 100}%"><span>${esc(s.etq(d))}</span></span>`).join('') + `<span class="marca" style="left:100%"><span>todo</span></span>`);
  }
  sincT(true); midePie();
}
function sincT(quieto) {
  const t = tema(), s = t && escala(t); if (!s) return; inp.value = momento;
  $('#tv').textContent = s.tipo === 'anos' ? momento : (momento >= s.marcas.length ? 'Todo' : s.etq(s.marcas[momento]));
  $('#lleno').style.width = (momento - inp.min) / (inp.max - inp.min) * 100 + '%';
  if (vista.navega) { if (!quieto && s.tipo === 'anos') vista.momento(momento); return; }
  filtra(); despeja();
}
inp.oninput = () => { momento = +inp.value; sincT(); };
let reloj = null;
$('#play').onclick = () => {
  if (reloj) { clearInterval(reloj); reloj = null; $('#play').textContent = '▶'; return; }
  const s = escala(tema()); if (!s) return; $('#play').textContent = '❚❚';
  if (s.tipo === 'anos') { momento = +inp.min; const paso = Math.max(1, Math.round((s.max - momento) / (vista.navega ? 30 : 120))); reloj = setInterval(() => { momento = Math.min(s.max, momento + paso); sincT(); if (momento >= s.max) $('#play').click(); }, vista.navega ? 400 : 50); }
  else { momento = 0; sincT(); reloj = setInterval(() => { momento++; sincT(); if (momento >= s.marcas.length) $('#play').click(); }, 1400); }
};
const midePie = () => { const r = document.documentElement.style; r.setProperty('--abajo', $('#abajo').offsetHeight + 'px'); r.setProperty('--cab', $('#cab').getBoundingClientRect().bottom + 'px'); };
addEventListener('resize', () => { midePie(); if (vista === VCampo) pinta(); else despeja(); });

// ---------- ficha ----------
function abreFicha(e) {
  const t = tema(), c = t.capas.find(x => x.id === e.capa), f = $('#ficha'); f.style.setProperty('--c', e.capa === 'mio' ? 'var(--luz)' : colorDe(t, e.capa));
  document.querySelectorAll('.foco').forEach(x => x.classList.remove('foco')); const nd = NODOS.get(e.id); if (nd) nd.els.forEach(x => x.classList.add('foco'));
  const lz = (t.lazos || []).filter(l => l.de === e.id || l.a === e.id);
  if (e.capa === 'mio') {
    f.innerHTML = `<button class="cierra" aria-label="Cerrar">×</button><span class="k">Lo tuyo</span><h2>${esc(e.n)}</h2><p>${vista === VMuseo ? 'Tu nota en esta sala.' : 'Arrástralo para moverlo.'} and also lo tiene en cuenta cuando preguntas.</p><div class="acc"><button data-quita>Quitar</button></div>`;
    f.querySelector('[data-quita]').onclick = () => { t.mios = t.mios.filter(m => m.id !== e.id); t.lazos = (t.lazos || []).filter(l => l.de !== e.id && l.a !== e.id); guarda(); cierraFicha(); pinta(); };
  } else {
    const fu = urlSegura(e.fuente || ''), host = fu ? new URL(fu).hostname.replace(/^www\./, '') : '';
    const kicker = [c ? c.titulo : '', e.pos, e.a].filter(Boolean).map(esc).join(' · ');
    f.innerHTML = `<button class="cierra" aria-label="Cerrar">×</button><span class="k">${kicker}</span><h2>${esc(e.n)}</h2>${e.rol === 'propuesta' ? '<span class="marca-l esp">Propuesta de and also</span>' : ''}${e.rol === 'baja' ? '<span class="marca-l">Baja</span>' : ''}${e.leyenda ? '<span class="marca-l">Parte de esto es leyenda</span>' : ''}${e.especulativo ? '<span class="marca-l esp">Hipótesis, no un hecho</span>' : ''}<p>${e.t ? '<b>' + esc(e.t) + '.</b> ' : ''}${esc(e.d)}</p>${host ? `<span class="fte">Fuente: <a href="${esc(fu)}" target="_blank" rel="noopener noreferrer">${esc(host)}</a></span>` : ''}${(e.tira || []).slice(0, 3).map(q => `<button class="tira" data-q="${esc(q)}">${esc(q)}</button>`).join('')}${(vista === VCampo || vista === VMapa) && t.pos[e.id] ? '<div class="acc" style="margin-top:8px"><button data-devuelve>Devolver a su sitio</button></div>' : ''}`;
    const dv = f.querySelector('[data-devuelve]'); if (dv) dv.onclick = () => { delete t.pos[e.id]; guarda(); cierraFicha(); pinta(); };
  }
  if (lz.length) f.insertAdjacentHTML('beforeend', lz.map(l => `<button class="tira" data-quitalazo="${esc(l.id)}">Quitar tu relación «${esc(l.tipo || 'con')}» ${esc(l.de === e.id ? '→ ' + nombreDe(l.a) : '← ' + nombreDe(l.de))}</button>`).join(''));
  f.querySelectorAll('[data-quitalazo]').forEach(b => b.onclick = () => { t.lazos = t.lazos.filter(l => l.id !== b.dataset.quitalazo); guarda(); cierraFicha(); pinta(); });
  f.classList.add('on'); f.querySelector('.cierra').onclick = cierraFicha;
}
const nombreDe = id => { const n = NODOS.get(id); return n ? n.e.n : id; };
function cierraFicha() { $('#ficha').classList.remove('on'); document.querySelectorAll('.foco').forEach(x => x.classList.remove('foco')); }
function fondo(pos) {
  if (modo === 'mio') { modo = null; pintaPuertas(); return fichaNuevo(pos); }
  if (modo === 'conecta') return;
  cierraFicha();
}
function fichaNuevo(pos) {
  const t = tema(), f = $('#ficha'); f.style.setProperty('--c', 'var(--luz)');
  const ej = { campo: 'Nombre del jugador', constelacion: 'Tu idea, una obra, un autor…', museo: 'Lo que quieres recordar de esta sala', plan: 'Comer en casa de mi tía' }[t.escenario] || 'Aquí compro mi café';
  f.innerHTML = `<button class="cierra" aria-label="Cerrar">×</button><span class="k">Lo tuyo</span><h2>${t.escenario === 'campo' ? '¿Quién juega aquí?' : t.escenario === 'constelacion' ? '¿Qué pones aquí?' : '¿Qué es esto para ti?'}</h2><input id="nmio" maxlength="60" placeholder="${esc(ej)}"><div class="acc"><button class="si" id="gmio">Ponerlo</button><button id="cmio">Cancelar</button></div>`;
  f.classList.add('on'); f.querySelector('.cierra').onclick = cierraFicha; $('#cmio').onclick = cierraFicha; setTimeout(() => $('#nmio').focus(), 50);
  const pon = () => { const n = $('#nmio').value.trim(); if (!n) return; t.mios.push(vista.nuevoMio(pos, n)); guarda(); cierraFicha(); pinta('mio'); };
  $('#gmio').onclick = pon; $('#nmio').onkeydown = ev => { if (ev.key === 'Enter') pon(); };
}
function fichaLazo(a, b) {
  const t = tema(), f = $('#ficha'); f.style.setProperty('--c', 'var(--luz)');
  const tipos = t.escenario === 'campo' ? ['se entienden', 'cubre a', 'combina con', 'compiten'] : t.escenario === 'constelacion' ? ['explica', 'contradice', 'consecuencia', 'amplia', 'ejemplo'] : ['va a', 'se parece a', 'tiene que ver con'];
  f.innerHTML = `<button class="cierra" aria-label="Cerrar">×</button><span class="k">Tu relación</span><h2>${esc(a.n)} y ${esc(b.n)}</h2><div class="acc" style="flex-wrap:wrap;margin-bottom:10px">${tipos.map(x => `<button data-tipo="${esc(x)}">${esc(x)}</button>`).join('')}</div><input id="nporque" maxlength="60" placeholder="¿Por qué? (si quieres)">`;
  f.classList.add('on');
  const fin = () => { marca(a.id, false); primero = null; modo = null; pintaPuertas(); };
  f.querySelector('.cierra').onclick = () => { cierraFicha(); fin(); };
  f.querySelectorAll('[data-tipo]').forEach(x => x.onclick = () => { t.lazos = t.lazos || []; t.lazos.push({ id: 'l' + nid(), de: a.id, a: b.id, tipo: x.dataset.tipo, porque: $('#nporque').value.trim() }); guarda(); cierraFicha(); fin(); pinta(); });
}

// ---------- hilo (capas), puertas y cabecera ----------
function pintaCab() { const t = tema(); $('#tit').textContent = t ? (t.titulo || 'Tu tema') : ''; $('#sub').textContent = t ? (t.sub || '') : ''; document.title = 'and also · ' + (t && t.titulo || 'escenario'); midePie(); }
function pintaHilo() {
  const t = tema(), h = $('#hilo'); if (!t) { h.innerHTML = ''; return; }
  const fila = (id, titulo, color, extra) => `<div class="cp${t.off[id] ? ' off' : ''}" style="--c:${color}"><button class="ojo" data-ojo="${id}" aria-label="Encender o apagar ${esc(titulo)}"></button><button class="vu" data-vuela="${id}" title="${esc(titulo)}">${esc(titulo)}</button>${extra || ''}</div>`;
  const vf = c => { const v = c.verificacion || {}; if (v.demo) return ''; if (v.error) return '<small>sin comprobar</small>'; const n = (v.corregidos || []).length + (v.quitados || []).length; return `<small class="ok">✓ comprobado${n ? ' · ' + n + ' arreglos' : ''}</small>`; };
  h.innerHTML = t.capas.map(c => fila(c.id, c.titulo || c.q, colorDe(t, c.id), vf(c))).join('') + (t.mios.length || (t.lazos || []).length ? fila('mio', `Lo tuyo (${t.mios.length + (t.lazos || []).length})`, LUZ) : '');
  h.querySelectorAll('[data-ojo]').forEach(b => b.onclick = () => { const id = b.dataset.ojo; if (id === 'mio') return; t.off[id] = !t.off[id]; guarda(); b.parentNode.classList.toggle('off', !!t.off[id]); pintaTiempo(); filtra(); despeja(); });
  h.querySelectorAll('[data-vuela]').forEach(b => b.onclick = () => { const id = b.dataset.vuela; if (t.off[id]) { delete t.off[id]; guarda(); pintaHilo(); filtra(); } const c = t.capas.find(x => x.id === id); vista.vuela(c ? c.elementos : t.mios); });
  midePie();
}
const TIPO = { amplia: 'amplía', profundiza: 'profundiza', relaciona: 'relaciona', decide: 'tú decides' };
function pintaPuertas() {
  const t = tema(), z = $('#puertas'); if (!t) { z.innerHTML = ''; return; }
  const ult = t.capas[t.capas.length - 1], ps = ((ult && ult.puertas) || []).filter(p => !p.demo || !t.capas.some(c => c.id === DEMO[p.demo].id)).map(p => Object.assign({}, p));
  if (vista.extraPuertas && !t.demo) ps.unshift(...vista.extraPuertas(t));
  if (t.mios.length && !t.demo && (vista === VMapa || vista === VMuseo)) ps.push({ q: t.escenario === 'plan' ? '¿Qué te parece mi plan?' : '¿Qué te parece lo mío?', tipo: 'decide', pregunta: `Esto es lo que he puesto yo: ${t.mios.map(m => m.n).join(', ')}. Dime con criterio qué te parece respecto al tema, qué me falta y qué cambiarías. Pon tu propuesta como capa.` });
  const hs = vista.herramientas(t);
  z.innerHTML = ps.map((p, i) => `<button class="puerta ${p.tipo || ''}" data-p="${i}"><i>${TIPO[p.tipo] || 'tira'}</i>${esc(p.q)}</button>`).join('') + hs.map((h, i) => `<button class="bmio${modo && modo === h.id ? ' on' : ''}" data-h="${i}">${modo && modo === h.id ? (h.id === 'conecta' ? (primero ? 'Toca el otro…' : 'Toca el primero…') : 'Toca dónde…') : esc(h.txt)}</button>`).join('');
  z.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const p = ps[+b.dataset.p]; if (p.demo) return ponDemo(p.demo); pregunta(p.pregunta || p.q, p.q); });
  z.querySelectorAll('[data-h]').forEach(b => b.onclick = ev => {
    ev.stopPropagation(); const h = hs[+b.dataset.h]; if (h.fn) return h.fn();
    if (primero) { marca(primero.id, false); primero = null; }
    modo = modo === h.id ? null : h.id; pintaPuertas(); if (modo) aviso(h.ayuda);
  });
  midePie();
}
function ponDemo(k) { const t = tema(); if (t.capas.some(c => c.id === DEMO[k].id)) return; t.capas.push(JSON.parse(JSON.stringify(DEMO[k]))); momento = null; guarda(); enciende(DEMO[k].id, DEMO[k].elementos); }

// ---------- temas ----------
function pintaMenu() {
  const m = $('#menu');
  m.innerHTML = `<button class="nuevo" id="mmundo">Tu mundo</button>` + est.temas.map(t => `<button data-abre="${t.id}" class="${t.id === est.actual ? 'act' : ''}">${esc(t.titulo || 'Tu tema')} <small style="color:var(--gris);font:400 10px var(--dato)">${esc(NOMBRE_ESC[t.escenario] || '')}</small></button>`).join('') + `<button class="nuevo" id="mnuevo">＋ Tema nuevo</button>` + (tema() ? `<button class="borra" id="mborra">Borrar «${esc(tema().titulo || 'este tema')}»</button>` : '') + `<button class="borra" id="mvieja">Tu mesa de antes</button>`;
  m.querySelectorAll('[data-abre]').forEach(b => b.onclick = () => { m.classList.remove('on'); abre(b.dataset.abre); });
  $('#mnuevo').onclick = $('#mmundo').onclick = () => { m.classList.remove('on'); muestraInicio(true); };
  $('#mvieja').onclick = () => { location.href = '../?vieja=1'; };
  const bo = $('#mborra'); if (bo) bo.onclick = () => {
    const t = tema(); if (!confirm(`¿Borrar «${t.titulo || 'este tema'}» y sus capas?`)) return;
    est.temas = est.temas.filter(x => x.id !== t.id); if (!t.demo) { borrados.push({ id: t.id, esc: 1, borrado: true, mod: Date.now() }); porSubir.add(t.id); }
    est.actual = null; guarda(null); sube(); m.classList.remove('on'); muestraInicio();
  };
}
$('#btemas').onclick = ev => { ev.stopPropagation(); pintaMenu(); $('#menu').classList.toggle('on'); };
document.addEventListener('click', ev => { if (!ev.target.closest('#menu')) $('#menu').classList.remove('on'); });
function abre(id) {
  est.actual = id; ls.set('aa_escenarios', JSON.stringify(est)); $('#inicio').classList.remove('on'); document.body.classList.remove('en-inicio'); cierraFicha(); momento = null; modo = null; primero = null;
  const t = tema(); ponVista(t); pintaCab(); pinta(); setTimeout(() => vista.vuela(todos(t)), 150);
}
const CHIPS = [{ q: '¿De dónde viene el café?', demo: true }, { q: 'Navidad con niños en Madrid: qué hacer este mes' }, { q: '¿Cómo podría formar el Real Madrid la temporada que viene?' }, { q: 'La insoportable levedad del ser y Perfect Days' }, { q: 'La caída de Constantinopla' }, { q: 'Un fin de semana en Oporto' }];
function muestraInicio(volver) {
  $('#inicio').classList.add('on'); document.body.classList.add('en-inicio'); cierraFicha(); $('#vuelve').hidden = !(volver && tema());
  $('#chips').innerHTML = CHIPS.map((c, i) => `<button data-chip="${i}"><i>${c.demo ? 'prueba' : 'pregunta'}</i>${esc(c.q)}</button>`).join('');
  $('#chips').querySelectorAll('[data-chip]').forEach(b => b.onclick = () => { const c = CHIPS[+b.dataset.chip]; if (c.demo) return abreDemo(); empieza(c.q); });
  pintaMundo(); pintaBolsillo();
  if (innerWidth > 760) setTimeout(() => $('#qini').focus({ preventScroll: true }), 100);
}
$('#vuelve').onclick = () => { $('#inicio').classList.remove('on'); document.body.classList.remove('en-inicio'); };
function abreDemo() { if (!est.temas.some(t => t.id === 'demo-cafe')) est.temas.unshift(temaDemo()); abre('demo-cafe'); }
function empieza(q) {
  q = String(q || '').trim(); if (!q) return;
  if (!codigo()) { pendiente = q; return abrePanel('Para preguntar de verdad necesitas tu cuenta (5 preguntas al día). Mientras, puedes probar el café.'); }
  const t = temaNuevo(); est.temas.unshift(t); abre(t.id); $('#tit').textContent = q; pregunta(q);
}
$('#fini').onsubmit = ev => { ev.preventDefault(); const q = $('#qini').value; $('#qini').value = ''; empieza(q); };
$('#pide').onsubmit = ev => { ev.preventDefault(); const q = $('#q').value.trim(); if (!q) return; $('#q').value = ''; pregunta(q); };
document.addEventListener('click', ev => { const b = ev.target.closest('.ficha [data-q]'); if (b) { cierraFicha(); pregunta(b.dataset.q); } });

// ---------- Tu mundo: tus temas unidos por lo que comparten ----------
const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9ñ ]/g, ' ');
const VACIAS = new Set('para como entre sobre desde hasta donde cuando porque tiene todo toda todos esta este estos estas the and with plaza calle museo tema capa primer primera gran nuevo nueva real'.split(' '));
function comparten(a, b) {
  const pal = t => { const m = new Map(); [t.titulo].concat(todos(t).map(e => e.n)).forEach(s => norm(s).split(/\s+/).filter(w => w.length > 4 && !VACIAS.has(w)).forEach(w => m.set(w, s))); return m; };
  const A = pal(a), B = pal(b), comun = [...A.keys()].filter(w => B.has(w));
  return comun.length ? A.get(comun[0]).split(/[(,·–-]/)[0].trim() : null;
}
function pintaMundo() {
  const z = $('#mundo'), ts = est.temas.filter(t => t.capas.length || t.mios.length);
  $('#inicio').classList.toggle('con-mundo', ts.length > 0); z.classList.toggle('on', ts.length > 0);
  $('#inicio h1').textContent = ts.length ? 'Tu mundo' : 'Pregunta. El mapa hace el resto.';
  $('#inicio p').textContent = ts.length ? 'Tus temas, unidos por lo que comparten. Abre uno o empieza otro.' : 'Un tema, un plan o una duda. Cada pregunta enciende una capa: lugares, equipos, ideas, épocas. Lo tuyo lo pones tú.';
  z.innerHTML = ''; if (!ts.length) return;
  const W = z.clientWidth || 900, H = z.clientHeight || 400, ns = ts.map(t => ({ t, id: t.id, r: 10 + Math.min(14, (t.capas.length + t.mios.length) * 2.5) })), ls_ = [];
  for (let i = 0; i < ns.length; i++) for (let j = i + 1; j < ns.length; j++) { const c = comparten(ns[i].t, ns[j].t); if (c) ls_.push({ source: ns[i].id, target: ns[j].id, c }); }
  const svg = d3.select(z).append('svg').attr('viewBox', `${-W / 2} ${-H / 2} ${W} ${H}`);
  const li = svg.selectAll('line').data(ls_).join('line'), lt = svg.selectAll('text.lt').data(ls_).join('text').attr('class', 'lt').text(d => d.c);
  const g = svg.selectAll('g.tm').data(ns).join('g').attr('class', 'tm').style('--c', d => COLOR_ESC[d.t.escenario] || '#F2B544').style('cursor', 'pointer').on('click', (ev, d) => abre(d.id));
  g.append('circle').attr('r', d => d.r); g.append('text').attr('y', d => d.r + 18).text(d => d.t.titulo || 'Tu tema'); g.append('text').attr('class', 's').attr('y', d => d.r + 31).text(d => `${NOMBRE_ESC[d.t.escenario] || 'mapa'} · ${d.t.capas.length} capa${d.t.capas.length === 1 ? '' : 's'}`);
  d3.forceSimulation(ns).force('l', d3.forceLink(ls_).id(d => d.id).distance(170)).force('c', d3.forceManyBody().strength(-500)).force('x', d3.forceX(0).strength(.06)).force('y', d3.forceY(0).strength(.12)).force('k', d3.forceCollide(d => d.r + 60))
    .on('tick', () => { ns.forEach(d => { d.x = Math.max(-W / 2 + 70, Math.min(W / 2 - 70, d.x)); d.y = Math.max(-H / 2 + 30, Math.min(H / 2 - 50, d.y)); }); li.attr('x1', d => d.source.x).attr('y1', d => d.source.y).attr('x2', d => d.target.x).attr('y2', d => d.target.y); lt.attr('x', d => (d.source.x + d.target.x) / 2).attr('y', d => (d.source.y + d.target.y) / 2 - 5); g.attr('transform', d => `translate(${d.x},${d.y})`); });
}
async function pintaBolsillo() {
  const z = $('#bolsi'); z.innerHTML = ''; if (!codigo()) return;
  try { const r = await fetch(API + '/bolsillo', { headers: { 'x-andalso-codigo': codigo() } }); if (!r.ok) return; const l = ((await r.json()).recortes || []).slice(0, 4); if (!l.length) return;
    z.innerHTML = l.map((x, i) => `<button data-b="${i}" title="${esc(x.titulo || x.t)}">De tu bolsillo: ${esc((x.titulo || x.t || '').slice(0, 60))}</button>`).join('');
    z.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const x = l[+b.dataset.b]; empieza(`Esto me lo guardé${x.de ? ' de ' + x.de : ''}: «${x.titulo || ''}» ${x.t ? '— «' + x.t.slice(0, 400) + '»' : ''} ${urlSegura(x.url || '')}. Despiézamelo y enséñamelo.`); });
  } catch (e) {}
}

// ---------- preguntar: la IA añade una capa, se comprueba y se enciende ----------
function estado(txt, det) { const p = $('#pensando'); p.classList.toggle('on', !!txt); $('#pt').innerHTML = txt ? esc(txt) + (det ? ` <small>· ${esc(det)}</small>` : '') : ''; $('#enviar').disabled = !!txt; midePie(); }
async function llama(cuerpo, etapa) {
  const r = await fetch(API + '/', { method: 'POST', headers: { 'content-type': 'application/json', 'x-andalso-codigo': codigo(), 'x-andalso-progreso': '1' }, body: JSON.stringify(cuerpo) });
  let fin = null, st = r.status;
  if (r.body && /ndjson/.test(r.headers.get('content-type') || '')) {
    const lec = r.body.getReader(), dec = new TextDecoder(); let resto = '';
    for (;;) { const { value, done } = await lec.read(); if (done) break; resto += dec.decode(value, { stream: true }); let i; while ((i = resto.indexOf('\n')) >= 0) { const l = resto.slice(0, i); resto = resto.slice(i + 1); try { const o = JSON.parse(l); if (o.fin) { fin = o.fin; st = o.status; } else if (o.e === 'busca') estado(etapa, 'buscando «' + o.q + '»'); else if (o.e === 'fuentes') estado(etapa, 'leyendo ' + (o.de || []).slice(0, 3).join(', ')); } catch (x) {} } }
  } else fin = await r.json().catch(() => null);
  if (st === 401) { abrePanel('Tu sesión ha caducado: vuelve a entrar.'); throw new Error('hace falta entrar en tu cuenta.'); }
  if (st === 429) throw new Error((fin && fin.error && fin.error.message) || 'Has llegado al cupo de hoy.');
  if (st >= 400 || !fin || fin.error) throw new Error((fin && fin.error && fin.error.message) || 'La IA no ha respondido');
  return (fin.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
}
async function pregunta(q, etiqueta) {
  q = String(q || '').trim(); if (!q || ocupado) return;
  const t = tema(); if (!t) return empieza(q);
  if (!codigo()) { pendiente = null; return abrePanel('En la demostración no se pregunta de verdad. Entra con tu cuenta y esta pregunta se convierte en una capa nueva.'); }
  ocupado = true; cierraFicha(); estado('Buscando', etiqueta || q);
  try {
    let capa = E.leeCapa(await llama(E.cuerpo(E.armaPrompt(t, q)), 'Buscando'), etiqueta || q, t.escenario);
    if (!capa.elementos.length) throw new Error('no he encontrado nada que se pueda poner aquí con seguridad.');
    if (!t.escenario) { t.escenario = capa.escenario; ponVista(t); }
    if (!t.titulo) { t.titulo = capa.titulo_tema || q.slice(0, 40); t.sub = capa.subtitulo || ''; pintaCab(); guarda(); }
    vista.borradores(capa); estado('Comprobando cada dato antes de enseñártelo');
    try { capa = E.aplicaVerificacion(capa, await llama(E.cuerpo(E.verificaPrompt(capa)), 'Comprobando cada dato')); } catch (e) { capa.verificacion = { error: 'sin comprobar' }; }
    if (!capa.elementos.length) throw new Error('no he podido comprobar nada de lo que encontré, así que no lo pinto.');
    const ya = new Set(todos(t).map(e => e.id)), cambia = {};
    capa.elementos.forEach(e => { if (ya.has(e.id)) { cambia[e.id] = e.id + '-' + capa.id; e.id = cambia[e.id]; } });
    capa.elementos.forEach(e => { if (e.sala && cambia[e.sala] && !ya.has(e.sala)) e.sala = cambia[e.sala]; });
    capa.rutas.forEach(r => { if (cambia[r.de] && !ya.has(r.de)) r.de = cambia[r.de]; if (cambia[r.a] && !ya.has(r.a)) r.a = cambia[r.a]; });
    capa.q = etiqueta || q; t.capas.push(capa); t.actualizado = Date.now(); momento = null; guarda(t); vista.quitaBorradores(); enciende(capa.id, capa.elementos);
    const v = capa.verificacion || {}, nq = (v.quitados || []).length; if (nq) aviso(`He quitado ${nq} ${nq === 1 ? 'dato que no he podido' : 'datos que no he podido'} comprobar.`);
    pintaCuenta();
  } catch (e) {
    vista.quitaBorradores(); aviso('No ha salido: ' + esc(e.message), true);
    if (!t.capas.length && !t.mios.length) { est.temas = est.temas.filter(x => x.id !== t.id); est.actual = null; ls.set('aa_escenarios', JSON.stringify(est)); muestraInicio(); }
  }
  ocupado = false; estado(null);
}
function aviso(html, largo) { const a = $('#aviso'); a.innerHTML = html; a.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('on'), largo ? 7000 : 3500); }

// ---------- arranque ----------
const qs = new URLSearchParams(location.search);
if (/^[A-Za-z0-9_-]{6,64}$/.test(qs.get('c') || '')) { ls.set('aa_codigo', qs.get('c')); history.replaceState(null, '', location.pathname); }
midePie(); pintaCuenta();
if (tema()) abre(est.actual); else muestraInicio();
sincroniza(true);
window.andalsoApp = { est, tema, pinta, abre }; // para pruebas
})();
