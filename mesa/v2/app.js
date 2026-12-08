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
const COLOR_ESC = { mapa: '#F2B544', plan: '#8FD1A0', campo: '#6FC3E8', constelacion: '#B79CF2', museo: '#F07A5A', hecho: '#F2B544', pregunta: '#6FC3E8' };
const NOMBRE_ESC = { mapa: 'mapa', plan: 'plan', campo: 'campo', constelacion: 'constelación', museo: 'museo', hecho: 'hecho', pregunta: 'pregunta' };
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
let ampliando = null; // al ampliar una idea, el tema nuevo nace con su padre
const temaNuevo = x => Object.assign(ampliando ? { padre: ampliando } : {}, { id: 'e' + nid(), esc: 1, titulo: '', sub: '', escenario: '', capas: [], mios: [], off: {}, pos: {}, lazos: [], ajustes: {}, creado: Date.now(), mod: Date.now() }, x || {});
const temaDemo = () => temaNuevo({ id: 'demo-cafe', demo: true, escenario: 'mapa', titulo: 'El café', sub: 'Una semilla de las tierras altas de Etiopía que acabó en tu taza. Tira del hilo.', capas: [JSON.parse(JSON.stringify(DEMO.origen))] });

// ---------- estado y sincronización con tu cuenta ----------
const est = Object.assign({ temas: [], actual: null }, (() => { try { return JSON.parse(ls.get('aa_escenarios') || 'null'); } catch (e) { return null; } })() || {});
est.temas = (est.temas || []).filter(t => t && t.id !== 'demo-cafe'); if (est.actual === 'demo-cafe') est.actual = null; // el café de demostración ya no es un ejemplo: no se cuela entre tus temas
est.temas.forEach(t => { Object.assign(t, Object.assign({ pos: {}, lazos: [], ajustes: {}, off: {}, mios: [], esc: 1 }, t)); if (!t.escenario) t.escenario = (t.capas[0] && t.capas[0].escenario) || 'mapa'; if (t.sinCuenta) delete t._recien; });
const borrados = (() => { try { return JSON.parse(ls.get('aa_esc_borrados') || '[]'); } catch (e) { return []; } })();
const tema = () => est.temas.find(t => t.id === est.actual) || null;
const porSubir = new Set();
let subeT = null;
function guarda(cambiado) {
  const t = cambiado === undefined ? tema() : cambiado;
  if (t && !t.demo) { t.mod = Date.now(); porSubir.add(t.id); clearTimeout(subeT); subeT = setTimeout(sube, 2500); }
  ls.set('aa_escenarios', JSON.stringify(est)); ls.set('aa_esc_borrados', JSON.stringify(borrados.slice(-200)));
}
// lo último que hiciste en un tema (un hilo, una nota, una prueba, una ficha leída, mover o unir): al recargar se abre ese tema
const INICIO = Date.now(); // lo que tocas en esta visita no es «la última vez»
function marcaToque(t, leida) { if (!t) return; t.toque = Date.now(); t.tocado = t.tocado || t.toque; if (leida && leida.n) t.leida = { id: leida.id, n: String(leida.n).slice(0, 120) }; guarda(t); }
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
  const ib = $('#icuenta'); // el mismo botón en Tu mundo (auditoría 08-12-2026: desde la portada no se podía entrar)
  if (!codigo()) { b.innerHTML = ib.innerHTML = '<b>Entrar</b>'; b.onclick = ib.onclick = () => abrePanel(); return; }
  b.textContent = ib.textContent = ls.get('aa_email') ? 'Tu cuenta' : 'Tu invitación'; b.onclick = ib.onclick = () => abreCuenta();
  try { const r = await fetch(API + '/yo', { headers: { 'x-andalso-codigo': codigo() } }); if (!r.ok) return; const y = await r.json(); if (y.cupo) b.innerHTML = ib.innerHTML = `<b>${Math.max(0, y.cupo - y.usadas)}</b> preguntas hoy · tu cuenta`; } catch (e) {}
}
// «Tu cuenta»: salir en este dispositivo o borrar la cuenta con todo (POST /cuenta/borrar pide correo y contraseña)
function abreCuenta() {
  const em = ls.get('aa_email');
  $('#ctamail').textContent = em ? 'Has entrado como ' + em + '.' : 'Has entrado con una invitación.';
  $('#ctaborra').hidden = !em; $('#ctab').hidden = true; $('#ctaer').textContent = ''; $('#ctaclave').value = '';
  $('#pcuenta').classList.add('on');
}
$('#ctano').onclick = () => $('#pcuenta').classList.remove('on');
$('#ctasal').onclick = () => { ['aa_codigo', 'aa_email'].forEach(ls.del); location.reload(); };
$('#ctaborra').onclick = () => { $('#ctab').hidden = false; $('#ctaclave').focus(); };
$('#fcta').onsubmit = ev => { ev.preventDefault(); $('#ctaok').click(); };
$('#ctaok').onclick = async () => {
  $('#ctaer').textContent = ''; const clave = $('#ctaclave').value; if (clave.length < 8) { $('#ctaer').textContent = 'Escribe tu contraseña.'; return; }
  if (!confirm('¿Borrar tu cuenta, tus temas y tu bolsillo para siempre?')) return;
  $('#ctaok').disabled = true;
  try {
    const r = await fetch(API + '/cuenta/borrar', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: ls.get('aa_email'), clave }) });
    const j = await r.json().catch(() => ({})); if (!r.ok) throw new Error((j.error && j.error.message) || 'No ha salido. Prueba otra vez.');
    ['aa_codigo', 'aa_email'].forEach(ls.del); est.temas = est.temas.filter(t => t.demo); est.actual = null; ls.set('aa_escenarios', JSON.stringify(est));
    alert('Tu cuenta y todo lo que tenía se han borrado.'); location.replace(location.pathname);
  } catch (e) { $('#ctaer').textContent = e.message; }
  $('#ctaok').disabled = false;
};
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
    const ts = tema();
    if (ts && ts.sinCuenta) { delete ts.sinCuenta; delete ts._entra; guarda(ts); const q = ts.capas.length ? pendiente && (pendiente.q || pendiente) : ts.semilla.texto; pendiente = null; pintaPuertas(); if (q) pregunta(q); }
    else if (pendiente) { const q = pendiente.q || pendiente, aqui = !!pendiente.aqui || (ts && !ts.demo); pendiente = null; if (aqui && ts) pregunta(q); else empieza(q); }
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
const ETQ_FORM = { '4-3-3': 'POR LD DFC DFC LI MCD MC MC EI DC ED', '4-4-2': 'POR LD DFC DFC LI MD MC MC MI DC DC', '4-2-3-1': 'POR LD DFC DFC LI MCD MCD EI MP ED DC', '3-5-2': 'POR DFC DFC DFC CAD MC MCD MC CAI DC DC' };
const VCampo = (() => {
  let svg, g, apaisado = false, borr = [], cogido = null; const hist = [];
  const dims = () => apaisado ? { W: 122, H: 68 } : { W: 68, H: 122 };
  // apaisado: se ataca hacia la derecha, así que la banda izquierda (x = 0) queda arriba
  const aPx = (x, y) => apaisado ? [y / 100 * 105, x / 100 * 68] : [x / 100 * 68, 105 - y / 100 * 105];
  const dePx = (X, Y) => apaisado ? { x: Y / 68 * 100, y: X / 105 * 100 } : { x: X / 68 * 100, y: (105 - Y) / 105 * 100 };
  const enCampo = (X, Y) => apaisado ? X <= 106 : Y <= 106;
  const lim = v => Math.max(0, Math.min(100, v));
  const punto = ev => { const p = svg.createSVGPoint(); const s = ev.sourceEvent || ev; const tt = s.changedTouches ? s.changedTouches[0] : s; p.x = tt.clientX; p.y = tt.clientY; const r = p.matrixTransform(g.getScreenCTM().inverse()); return [r.x, r.y]; };
  function cesped() {
    const { W, H } = dims(); svg.setAttribute('viewBox', `-7 -2 ${W + 14} ${H + 4}`);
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
    g.innerHTML = h + '<g class="huecos"></g><g class="lazos"></g><g class="jugs"></g>';
  }
  // dónde está cada uno: lo que has movido tú manda; si no, lo que dijo and also; los suplentes, al banquillo
  const posDe = (t, e) => { const p = t.pos[e.id]; if (p && p.banco) return null; if (p) return [p.x, p.y]; if (e.capa === 'mio') return e.x != null ? [e.x, e.y] : null; if (e.px != null && e.py != null && e.rol !== 'suplente' && e.rol !== 'baja') return [e.px, e.py]; return null; };
  const apunta = t => { hist.push(JSON.stringify(t.pos)); if (hist.length > 40) hist.shift(); };
  const pon = (t, id, p) => { t.pos[id] = p ? { x: lim(p[0]), y: lim(p[1]) } : { banco: true }; };
  const huecosLibres = t => {
    const F = FORMACIONES[t.formacion || '4-3-3'], et = ETQ_FORM[t.formacion || '4-3-3'].split(' '), en = todos(t).map(e => posDe(t, e)).filter(Boolean);
    if (en.length >= 11) return [];
    return F.map(([x, y], i) => ({ x, y, et: et[i] })).filter(h => !en.some(p => Math.hypot(p[0] - h.x, (p[1] - h.y) * 1.3) < 9));
  };
  function suelta(t, destino) { // mueve al cogido a un sitio del campo ([x, y]) o al banquillo (null)
    const id = cogido; if (!id) return; apunta(t); pon(t, id, destino); cogido = null; guarda(); pinta();
  }
  function tocaJugador(t, e) {
    if (modo === 'conecta') return toca(e);
    if (!cogido) { cogido = e.id; cierraFicha(); pinta(); return aviso(`${esc(e.n)}: toca su sitio en el campo, un hueco, el banquillo u otro jugador para cambiarlos. Tócalo otra vez para ver su ficha.`); }
    if (cogido === e.id) { cogido = null; pinta(); return abreFicha(e); }
    // cambiar a dos jugadores de sitio
    const a = todos(t).find(x => x.id === cogido); if (!a) { cogido = null; return pinta(); }
    apunta(t); const pa = posDe(t, a), pb = posDe(t, e); pon(t, a.id, pb); pon(t, e.id, pa); cogido = null; guarda(); pinta();
  }
  return {
    muestra() {
      const z = $('#lienzo'); z.innerHTML = ''; svg = document.createElementNS(NS, 'svg'); g = document.createElementNS(NS, 'g'); svg.appendChild(g); z.appendChild(svg);
      svg.addEventListener('click', ev => {
        if (ev.target.closest('.jug')) return; const t = tema(), [X, Y] = punto(ev), h = ev.target.closest('.hueco');
        if (h) { if (cogido) return suelta(t, [+h.dataset.x, +h.dataset.y]); return aviso('Elige primero a un jugador (del banquillo o del campo) y luego toca este hueco.'); }
        if (cogido) { if (enCampo(X, Y)) { const q = dePx(X, Y); return suelta(t, [q.x, q.y]); } return suelta(t, null); }
        if (enCampo(X, Y)) fondo(dePx(X, Y));
      });
    },
    oculta() { $('#lienzo').innerHTML = ''; cogido = null; },
    pinta(t, nueva) {
      const z = $('#lienzo').getBoundingClientRect(); apaisado = z.width > z.height * 1.15; cesped();
      const P = todos(t), sinSitio = [], n = P.filter(e => e.capa === nueva).length; let k = 0;
      const jg = g.querySelector('.jugs'), lg = g.querySelector('.lazos'), hg = g.querySelector('.huecos'), donde = new Map();
      P.forEach(e => { const p = posDe(t, e); if (p) donde.set(e.id, aPx(p[0], p[1])); else sinSitio.push(e); });
      sinSitio.forEach((e, i) => { const fila = Math.floor(i / 8), col = i % 8; donde.set(e.id, apaisado ? [111.5 + fila * 6.5, 8.5 + col * 7.6] : [4.5 + col * 8.4, 113.5 + fila * 6.2]); });
      huecosLibres(t).forEach(h => { const [X, Y] = aPx(h.x, h.y), gg = document.createElementNS(NS, 'g'); gg.setAttribute('class', 'hueco' + (cogido ? ' listo' : '')); gg.dataset.x = h.x; gg.dataset.y = h.y; gg.setAttribute('transform', `translate(${X},${Y})`); gg.innerHTML = `<circle r="2.5"/><text y=".7">${esc(h.et)}</text>`; hg.appendChild(gg); });
      enlacesDe(t).filter(r => r.mio || /juega|entiend|combina|asocia/.test(r.tipo || '')).forEach(r => { // en el campo solo se dibuja quién juega con quién (y lo tuyo)
        const a = donde.get(r.de), b = donde.get(r.a); if (!a || !b) return;
        const l = document.createElementNS(NS, 'line'); l.setAttribute('class', 'lazo-c' + (r.mio ? ' mio' : '')); l.setAttribute('x1', a[0]); l.setAttribute('y1', a[1]); l.setAttribute('x2', b[0]); l.setAttribute('y2', b[1]); l.style.setProperty('--c', r.mio ? LUZ : colorDe(t, r.capa)); lg.appendChild(l); LAZOS.push({ el: l, de: r.de, a: r.a, capa: r.capa });
      });
      P.forEach(e => {
        const [X, Y] = donde.get(e.id), nace = e.capa === nueva, enBanco = sinSitio.includes(e), gg = document.createElementNS(NS, 'g');
        gg.setAttribute('class', `jug ${e.capa === 'mio' ? 'mio' : ''} ${e.rol || ''} ${nace ? 'nace' : ''} ${enBanco ? 'enbanco' : ''} ${cogido === e.id ? 'cogido' : ''}`); gg.setAttribute('transform', `translate(${X},${Y})`); gg.style.setProperty('--c', colorDe(t, e.capa)); gg.style.setProperty('--d', (nace ? (k++ / Math.max(n, 1)) * 1.2 : 0) + 's');
        const partes = String(e.n).split(' '), nom = !enBanco || partes.length < 2 ? e.n : /^(j[uú]nior|jr\.?|goes|filho|neto|santos|silva)$/i.test(partes[partes.length - 1]) ? partes[0] : partes[partes.length - 1]; // en el banquillo, el nombre corto
        gg.innerHTML = `<circle class="toque" r="4.2"/><circle class="c" r="2.5"/><text class="dor">${esc(e.dorsal || (e.capa === 'mio' ? '★' : ''))}</text><text class="nom" y="4.6">${esc(nom)}</text>${enBanco ? '' : `<text class="pos" y="6.6">${esc(e.pos || e.a || '')}</text>`}`;
        jg.appendChild(gg); NODOS.set(e.id, { els: [gg], e });
        let movido = false;
        d3.select(gg).call(d3.drag().clickDistance(5)
          .on('start', () => { movido = false; })
          .on('drag', ev => { if (!movido) gg.parentNode.appendChild(gg); movido = true; const [x, y] = punto(ev); gg.setAttribute('transform', `translate(${x},${y})`); })
          .on('end', ev => {
            if (!movido) return; const [x, y] = punto(ev); apunta(t);
            const otro = P.find(o => o.id !== e.id && Math.hypot(donde.get(o.id)[0] - x, donde.get(o.id)[1] - y) < 3.2); // soltarlo encima de otro = cambiarlos
            if (otro) { const pa = posDe(t, e), pb = posDe(t, otro); pon(t, e.id, pb); pon(t, otro.id, pa); }
            else if (enCampo(x, y)) { const q = dePx(x, y); pon(t, e.id, [q.x, q.y]); } else pon(t, e.id, null);
            cogido = null; guarda(); pinta();
          }));
        gg.addEventListener('click', ev => { ev.stopPropagation(); tocaJugador(t, e); });
      });
      borr.forEach(b => b.remove()); borr = [];
    },
    vuela() {},
    enciende(id, els, hecho) { hecho(); },
    borradores(capa) { borr.forEach(b => b.remove()); borr = capa.elementos.filter(e => e.px != null).map((e, i) => { const c = document.createElementNS(NS, 'circle'), [X, Y] = aPx(e.px, e.py); c.setAttribute('cx', X); c.setAttribute('cy', Y); c.setAttribute('r', 1.4); c.setAttribute('fill', '#F2EEE6'); c.style.animation = `respira 1.6s ${i * .12}s infinite`; c.style.transformBox = 'fill-box'; c.style.transformOrigin = 'center'; g && g.appendChild(c); return c; }); },
    quitaBorradores() { borr.forEach(b => b.remove()); borr = []; },
    nuevoMio(pos, n) { return { id: 'm-' + nid(), n, x: pos.x, y: pos.y, a: 'tuyo' }; },
    formacion(t, nombre) {
      apunta(t); const F = FORMACIONES[nombre];
      const enJuego = todos(t).filter(e => posDe(t, e)).sort((a, b) => { const pa = posDe(t, a), pb = posDe(t, b); return pa[1] - pb[1] || pa[0] - pb[0]; }).slice(0, 11);
      const huecos = F.map(([x, y]) => [x, y]).sort((a, b) => a[1] - b[1] || a[0] - b[0]);
      enJuego.forEach((e, i) => { if (huecos[i]) pon(t, e.id, huecos[i]); }); // el más retrasado al hueco más retrasado; dentro de la línea, de izquierda a derecha
      t.formacion = nombre; guarda(); pinta(); aviso('Formación ' + nombre + (enJuego.length < 11 ? ': rellena los huecos con tu gente.' : '.'));
    },
    herramientas(t) {
      const sig = Object.keys(FORMACIONES), act = t.formacion || '4-3-3';
      return [{ id: 'vacia', txt: 'Empieza tu once', fn: () => { if (!confirm('¿Mandar a todos al banquillo para montar tu once desde cero?')) return; apunta(t); todos(t).forEach(e => pon(t, e.id, null)); cogido = null; guarda(); pinta(); aviso('Toca a un jugador del banquillo y luego su hueco en el campo.'); } },
        { id: 'forma', txt: 'Formación ' + act + ' ⟳', fn: () => VCampo.formacion(t, sig[(sig.indexOf(act) + 1) % sig.length]) },
        { id: 'mio', txt: '＋ Pon un jugador', ayuda: 'Toca el campo donde lo quieras.' }, { id: 'conecta', txt: 'Relaciona dos', ayuda: 'Toca dos jugadores para unirlos.' }]
        .concat(hist.length ? [{ id: 'deshaz', txt: '↶ Deshacer', fn: () => { t.pos = JSON.parse(hist.pop()); cogido = null; guarda(); pinta(); } }] : []);
    },
    extraPuertas(t) {
      const once = todos(t).filter(e => posDe(t, e)).map(e => { const p = posDe(t, e); return `${e.n} (x ${Math.round(p[0])}, y ${Math.round(p[1])})`; });
      return once.length ? [{ q: '¿Qué te parece mi once?', tipo: 'decide', pregunta: `Este es MI once tal como lo he colocado en el campo (x: banda izq→der; y: portería propia→ataque)${t.formacion ? ', en ' + t.formacion : ''}: ${once.join(', ')}. Mis relaciones: ${(t.lazos || []).map(l => l.de + '–' + l.a).join(', ') || 'ninguna'}. Opina con criterio táctico: qué funciona, qué falla, compenetraciones y una alternativa. Comprueba que todos siguen hoy en la plantilla y dilo si alguno no. Devuelve tu propuesta como capa (rol "propuesta" para lo que cambies).` }] : [];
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
    posiciones: () => cache,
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
    $('#pasillo').innerHTML = todas.map(s => `<section class="sala${s.capa === nueva ? ' nace' : ''}" data-sala="${esc(s.id)}" style="--c:${colorDe(t, s.capa)};--d:${s.capa === nueva ? (k++) * .25 : 0}s"><div class="ano" data-id="${esc(s.id)}">${esc(s.a && String(s.a).length <= 16 ? s.a : (s.y != null ? s.y : s.a || ''))}</div><h3 data-id="${esc(s.id)}">${esc(s.n)}</h3>${s.a && String(s.a).length > 16 ? `<p class="res"><i>${esc(s.a)}</i></p>` : ''}${s.t ? `<p class="res">${esc(s.t)}</p>` : ''}${(en.get(s.id) || []).sort((a, b) => (a.y ?? 9e9) - (b.y ?? 9e9)).map(p => `<button class="pieza${p.capa === 'mio' ? ' mio' : ''}${p.capa === nueva ? ' nace' : ''}" data-id="${esc(p.id)}" style="--c:${colorDe(t, p.capa)};--d:${p.capa === nueva ? (k++) * .12 : 0}s"><b>${esc(p.n)}</b>${p.a ? `<small>${esc(p.a)}</small>` : ''}${p.t ? `<span>${esc(p.t)}</span>` : ''}</button>`).join('')}</section>`).join('');
    $('#pasillo').querySelectorAll('[data-id]').forEach(x => { const e = P.find(z => z.id === x.dataset.id); if (!e) return; const prev = NODOS.get(e.id); NODOS.set(e.id, { els: (prev ? prev.els : []).concat(x), e }); x.onclick = ev => { ev.stopPropagation(); toca(e); }; });
    $('#pasillo').querySelectorAll('.sala').forEach(s => s.onclick = () => { if (modo === 'mio') fondo({ sala: s.dataset.sala }); });
  },
  vuela(els) { const ss = [...new Set(els.map(e => e.tipo === 'sala' ? e.id : e.sala).filter(Boolean))].map(id => $(`#pasillo [data-sala="${CSS.escape(id)}"]`)).filter(Boolean).sort((a, b) => a.offsetLeft - b.offsetLeft); if (ss[0]) $('#museo').scrollTo({ left: Math.max(0, ss[0].offsetLeft - (innerWidth > 760 ? 300 : 16)), behavior: 'smooth' }); }, // a la primera sala de las que tocan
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

// =====================================================================
// VISTA ARTICULACIÓN: un HECHO o una PREGUNTA en el centro y, alrededor, lo que los explica (corrección del fundador, 05-12)
//   hecho: de dónde viene · consecuencias · quién dice qué · lo que no se sabe · y después
//   pregunta: lo que la sostiene · las posturas · de qué depende · cuándo se sabrá (o qué lo aclararía)
// Cada pieza es una tarjeta que nace a la vista, se toca (ficha), se arrastra y se relaciona con lo tuyo.
// =====================================================================
const COLOR_MARCA = { 'comprobado': '#8FD1A0', 'no es así': '#F07A5A', 'a medias': '#F2B544', 'sin confirmar': '#E8D3A0', 'opinión': '#B79CF2', 'discutido': '#B79CF2', 'especulativo': '#B79CF2', 'leyenda': '#E8D3A0', 'previsto': '#6FC3E8' };
const ROTULO = {
  explica: 'De dónde viene', provoca: 'Lo que provoca', voces: 'Quién dice qué', falta: 'Lo que no se sabe', viene: 'Lo que viene',
  sostienen: 'Lo que la sostiene', posturas: 'Las posturas', depende: 'De qué depende', abierto: 'Lo que sigue abierto'
};
const fechaCorta = f => { f = String(f || ''); if (/^\d{4}-\d{2}-\d{2}$/.test(f)) { const d = new Date(f + 'T12:00:00'); return `${d.getDate()} ${MESES[d.getMonth()]} ${d.getFullYear()}`; } if (/^\d{4}-\d{2}$/.test(f)) return `${MESES[+f.slice(5) - 1]} ${f.slice(0, 4)}`; return f; };
const textoMarca = e => { const m = e.marca || ''; if (!m) return ''; if (m === 'no es así') return 'No es así' + (e.es ? ' · es ' + e.es : ''); if (m === 'a medias') return 'A medias' + (e.es ? ' · ' + e.es : ''); if (m === 'previsto') return 'Previsto' + (e.fecha ? ' · ' + fechaCorta(e.fecha) : ''); return m[0].toUpperCase() + m.slice(1); };
// el visor de esquemas (otro agente: mesa/v2/esquema/esquema.js, API Esquema.crea): la cara del tema ya montado
const VVisor = (() => {
  let V = null; // { id, api, firma, n, M, auto }
  const firma = t => t.capas.map(c => c.id + ':' + c.elementos.map(e => e.id + (e.marca || '')).join(',')).join('|') + '#' + t.mios.length + '/' + t.lazos.length;
  const rotulos = t => Object.fromEntries((t.formaLibre ? t.formaLibre.lados : E.formaDe(t.forma, t.escenario).lados).map(l => [l[0], l[1]]));
  const VER = { historia: 'tiempo', noticia: 'causa', decision: 'causa', filosofia: 'constelacion', geopolitica: 'actores', ia: 'constelacion', pregunta: 'constelacion' };
  // la forma de cada tema (CONCEPTO: «la app se adapta al tema»): la de su visualización en docs/contenido, o la que eligió articular
  const VER_EJ = { 'constantinopla-1453': 'tiempo', 'biblioteca-alejandria': 'tiempo', 'guernica-1937': 'tiempo', 'roma-constantinopla': 'causa', 'libre-albedrio': 'constelacion', 'ia-entender': 'constelacion', 'desamortizacion-mendizabal': 'tiempo', 'desastre-98': 'causa', 'constitucion-1978': 'tiempo' };
  const VER_AR = { tiempo: 'tiempo', museo: 'tiempo', mapa: 'mapa', constelacion: 'constelacion', actores: 'actores', causa: 'causa', campo: 'campo', ideas: 'ideas' };
  const suya = t => (t.padre && 'esquema') || (t.grabado && VER_EJ[t.grabado]) || VER_AR[(t.formaLibre && t.formaLibre.ver) || ''] || VER[t.forma] || 'ideas';
  const abierta = t => ['filosofia', 'ia'].includes(t.forma) || ['filosofica', 'ia'].includes((t.formaLibre || {}).tipo) || (t.formaLibre || {}).centro === 'posturas'; // una pregunta filosófica no «es así»: se discute
  const datos = t => ({ id: t.id, titulo: t.titulo, sub: t.sub, tipo: t.clase === 'tema de estudio' ? 'tema' : t.escenario === 'pregunta' ? 'pregunta' : 'hecho', clase: t.clase || undefined, visualizacion: suya(t), papeles: rotulos(t), para_estudiar: t.estudiar || null, ejes: t.ejes || undefined, capas: t.capas.map((c, k) => ({ id: c.id, titulo: c.titulo, q: k ? c.q : '', elementos: c.elementos.map(e => Object.assign({}, e, t.ajustes[e.id] || {}, e.lado === 'centro' && e.marca === 'comprobado' && abierta(t) ? { marca: 'discutido' } : {})), rutas: c.rutas || [], datos: c.datos || (c.esquema && c.esquema.datos) || undefined })), mios: t.mios, lazos: t.lazos });
  function caja() {
    let c = document.getElementById('visorE'); if (c) return c;
    c = document.createElement('div'); c.id = 'visorE'; document.getElementById('articula').after(c);
    // «Ponte a prueba»: mientras dura, la franja de hilos y los ejemplos se apartan; al salir, no se queda nada colgado
    // una sola hoja dentro de #visorE: el visor ya limpia bien en destruye() (temporizadores, observadores y clases), así que se rehace en la misma
    const hoja = document.createElement('div'); hoja.className = 'hoja'; c.appendChild(hoja); caja.hoja = hoja;
    caja.mo = new MutationObserver(() => { const h = c.querySelector(':scope > .esq'), p = !!(h && h.classList.contains('prueba')); if (p === document.body.classList.contains('en-prueba')) return; document.body.classList.toggle('en-prueba', p); if (p) cierraFicha(); else { const a = c.querySelector('.esq-aviso'); if (a) a.classList.remove('on'); } midePie(); });
    // en el móvil, al tocar el esquema la cabecera se pliega a la fila del logotipo
    // (después del toque, no en pointerdown: plegar mueve el esquema y el toque caía en otra idea, «Un sultán» abría «Saqueo»)
    const pliega = () => { if ((innerWidth <= 760 || document.body.classList.contains('primera')) && !document.body.classList.contains('plegada')) { document.body.classList.add('plegada'); setTimeout(midePie, 30); } };
    c.addEventListener('pointerup', () => { clearTimeout(caja.tP); caja.tP = setTimeout(pliega, 450); }, true);
    // toque fantasma: el visor abre la ficha al soltar y el «click» que llega después cae dentro de la ficha recién abierta
    // («Un sultán de 21 años» acababa en «Saqueo, mezquita y capital»). Un click cuyo pointerup fue en el lienzo no vale dentro de la ficha.
    c.addEventListener('pointerup', ev => { caja.up = { t: performance.now(), lienzo: !!(ev.target.closest && ev.target.closest('.esq-lienzo')) }; }, true);
    document.addEventListener('click', ev => { const u = caja.up; if (!u || !u.lienzo || performance.now() - u.t > 500) return; if (ev.target.closest && ev.target.closest('#visorE .esq-ficha')) { ev.stopPropagation(); ev.preventDefault(); caja.up = null; } }, true);
    return c;
  }
  const nIdeas = t => t.capas.reduce((s, c) => s + c.elementos.filter(e => e.lado !== 'centro').length, 0) + t.mios.length;
  function margen(t) { const cab = $('#cab').getBoundingClientRect(), m = innerWidth <= 760, sub = $('#sub'), sb = sub && getComputedStyle(sub).position === 'absolute' && sub.offsetHeight ? sub.getBoundingClientRect().bottom : 0;
    if (m) return { t: 20 + Math.max(0, sb - cab.bottom), b: 16 };
    return { t: Math.max(cab.bottom, sb) + 18, l: 36, r: 36, b: 52 }; // marco 08-12: la vista se elige arriba y el perfil va abajo, junto a los hilos; abajo, solo el zoom
    // escritorio: la cabecera arriba, el esquema a todo el ancho debajo y la fila de vistas al pie (pasada 1 de diseño, punto 1)
    const tu = document.getElementById('tu'), tuB = tu && tu.offsetParent ? tu.getBoundingClientRect().bottom : 0; // la fila «¿Tú?» tampoco tapa el esquema
    return { t: Math.max(cab.bottom + 28, tuB + 18), l: 36, r: 36, b: 56 }; }
  // la transformación automática se explica: qué forma, por qué, y que puedes volver al mapa de ideas
  const PORQUE_F = { tiempo: 'porque esto va de fechas', causa: 'porque esto va de qué llevó a qué', mapa: 'porque esto pasa en lugares', constelacion: 'porque aquí hay posturas enfrentadas', actores: 'porque esto va de quién hizo qué', campo: 'porque esto se juega en un campo' };
  // el subtítulo sigue a la vista: si cambias de forma, «Visto como…» se apaga (dentro de «Causa y efecto» no puede decir «línea del tiempo»)
  function apagaVisto() {
    clearTimeout(cuentaForma.t); const x = document.getElementById('visto'); if (x) x.classList.remove('on');
    const sub = $('#sub'); if (sub && sub.classList.contains('visto')) { sub.classList.remove('visto'); const t = tema(); if (t && V && t.id === V.id) pintaCab(); }
  }
  function cuentaForma(f) {
    if (f === 'ideas' || !PORQUE_F[f]) return;
    try { const ya = V && V.api && V.api.verComo && V.api.verComo(); if (ya && ya !== f) return; } catch (e) {} // solo si es la vista que se ve
    const tt = tema(); if (!tt || tt.sinCuenta || (V && V.id !== tt.id) || document.querySelector('.entra')) return; // nunca detrás de «Para que crezca, entra»
    const b = document.querySelector(`#visorE .esq-formas button[data-f="${f}"]`), nom = ((b && b.textContent) || f).trim().toLowerCase(), por = f === 'constelacion' && nom !== 'posturas' ? 'porque estas ideas se agrupan por afinidad' : f === 'tiempo' && nom === 'épocas' ? 'porque esto va de épocas' : PORQUE_F[f];
    // nunca encima del esquema: en el escritorio, texto pequeño en la fila de «Ver como»; en el móvil, en la cabecera. Unos 5 s y se desvanece
    const bv = document.getElementById('bvista');
    if (bv && !bv.hidden && bv.offsetParent) { // marco 08-12: bajo el selector de vista, unos 5 s
      const r = bv.getBoundingClientRect(); let x = document.getElementById('visto'); if (!x) { x = document.createElement('p'); x.id = 'visto'; x.setAttribute('role', 'status'); document.body.appendChild(x); }
      x.className = 'bajo-vista'; x.innerHTML = `Visto como <b>${esc(nom)}</b>, ${por}. El <b>mapa de ideas</b> está en este menú.`;
      const w = Math.min(340, innerWidth - 28); x.style.maxWidth = w + 'px'; x.style.left = Math.max(14, Math.min(r.right, innerWidth - 14) - w) + 'px'; x.style.top = (r.bottom + 8) + 'px'; x.style.position = 'fixed';
      requestAnimationFrame(() => x.classList.add('on')); clearTimeout(cuentaForma.t); cuentaForma.t = setTimeout(() => x.classList.remove('on'), 5000); return;
    }
    if (innerWidth > 760) {
      const fs = document.querySelector('#visorE .esq-formas'), zm = document.querySelector('#visorE .esq-zoom'); if (!fs) return;
      const r = fs.getBoundingClientRect(), z = zm ? zm.getBoundingClientRect() : { left: innerWidth - 24 };
      let x = document.getElementById('visto'); if (!x) { x = document.createElement('p'); x.id = 'visto'; x.setAttribute('role', 'status'); document.body.appendChild(x); }
      x.innerHTML = `Visto como <b>${esc(nom)}</b>, ${por}. Puedes volver al <b>mapa de ideas</b> aquí al lado.`;
      x.style.left = (r.right + 20) + 'px'; x.style.top = (r.top + r.height / 2) + 'px'; x.style.maxWidth = Math.max(200, z.left - r.right - 40) + 'px';
      x.classList.add('on'); clearTimeout(cuentaForma.t); cuentaForma.t = setTimeout(() => x.classList.remove('on'), 5000);
    } else {
      const sub = $('#sub'); if (!sub || document.body.classList.contains('plegada')) return;
      sub.classList.add('visto'); sub.innerHTML = `Visto como <b>${esc(nom)}</b>, ${por}. El <b>mapa de ideas</b> sigue en las vistas.`;
      clearTimeout(cuentaForma.t); cuentaForma.t = setTimeout(() => { sub.classList.remove('visto'); const t = tema(); if (t && t.id === (V && V.id)) pintaCab(); }, 5000);
    }
  }
  function quita() { setTimeout(pintaVista, 0); document.body.classList.remove('con-ficha'); clearTimeout(cuentaForma.t); { const x = document.getElementById('visto'); if (x) x.classList.remove('on'); } if (V) { clearTimeout(V.auto); const v = V; try { v.api.destruye(); } catch (e) {} V = null; } const c = document.getElementById('visorE'); if (c) c.hidden = true; document.body.classList.remove('visor-on', 'en-prueba'); }
  function crea(t, quieto) {
    quita(); const c = caja(); c.hidden = false; document.body.classList.add('visor-on'); const M = margen(t);
    // la primera vez, el tema se ve como mapa de ideas y el visor lo transforma en su forma (API v2: forma + desde); después abre en la que dejaste
    const destino = suya(t), tranquilo = quieto || (matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches), primera = !t.verComo;
    const cieloMovil = innerWidth <= 760 && !t.vistaElegida && (t.verComo || destino) === 'constelacion'; // en el móvil no se abre en constelación: el mapa de ideas estructura (08-12-2026)
    const op = { estado: t.esq || null, forma: cieloMovil ? 'ideas' : (t.verComo || destino), margen: M, imagen: imagenDe, ampliar: i => ampliaHito(t, i), ampliado: i => !!hijoDe(t, i), ilustrar: i => ilustraIdea(t, i), ilustrada: i => (t.ilus && t.ilus[i.id]) || '', onCambio: e => { t.esq = e; t.tocado = t.tocado || Date.now(); guarda(t); },
      onForma: f => { const auto = V && primera && !V.hecho && f === V.destino; if (V && auto) { V.hecho = true; cuentaForma(f); } t.verComo = f; if (!auto) { t.tocado = t.tocado || Date.now(); t.toque = Date.now(); t.vistaElegida = f; apagaVisto(); } cierraFicha(); guarda(t); } };
    if (primera && destino !== 'ideas' && !tranquilo) op.desde = 'ideas';
    if (quieto) op.quieto = true;
    const hoja = caja.hoja; hoja.innerHTML = ''; caja.mo.observe(hoja, { attributes: true, attributeFilter: ['class'] });
    const api = (Esquema.montar || Esquema.crea)(hoja, datos(t), op);
    { const nav = hoja.querySelector('.esq-formas'); if (nav) { (caja.moV || (caja.moV = new MutationObserver(() => pintaVista()))).disconnect(); caja.moV.observe(nav, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] }); } pintaVista(); }
    V = { id: t.id, api, hoja, firma: firma(t), n: t.capas.length, M, destino, hecho: !op.desde };
    if (primera) { t.verComo = op.desde ? '' : (api.verComo ? api.verComo() : destino); if (!op.desde) V.hecho = true; }
    // «Ponte a prueba» y la ficha: la franja de hilos, los ejemplos y (en el móvil) la cabecera se apartan mientras duran
    if (api.on) {
      api.on('prueba', on => { if (on && !document.body.classList.contains('en-prueba')) document.documentElement.style.setProperty('--piefijo', $('#abajo').offsetHeight + 'px'); // la fila de vistas no salta al entrar en la prueba
        document.body.classList.toggle('en-prueba', !!on); if (on) cierraFicha(); midePie(); });
      api.on('ficha', on => document.body.classList.toggle('con-ficha', !!on));
      api.on('prueba', on => { if (on) marcaToque(t); });
      api.on('tocar', i => { if (i && !i.centro) marcaToque(t, { id: i.id, n: i.titulo }); else if (i) marcaToque(t); }); // leer una ficha cuenta como tocar el tema
      ['mover', 'unir', 'nueva', 'relacion'].forEach(n => api.on(n, () => marcaToque(t)));
      api.on('nota', n => { if (!n || !n.texto) return; t.tocado = t.tocado || Date.now(); t.toque = Date.now(); t.esq = Object.assign({}, t.esq || {}); t.esq.notas = Object.assign({}, t.esq.notas || {}, { [n.id]: n.texto }); guarda(t); }); // lo que escribes en la pregunta abierta y guardas en la nota se queda en el tema, al momento
    }
  }
  // lo que acaba de crecer: el visor lo enfoca y le pone halo (si sabe), y un rótulo dice de qué pregunta viene
  function creceVisto(ids, q) {
    const api = V && V.api; if (!api) return;
    if (ids && ids.length && !V.v2) { try { if (api.enfoca) api.enfoca(ids); } catch (e) {} try { if (api.halo) api.halo(ids); } catch (e) {} } // el visor v2 ya lo hace al poner
    const reales = (ids || []).filter(x => !/^q-/.test(x)), n = reales.length; if (n && q) aviso(`<b>+${n}</b> · de tu pregunta «${esc(q)}»`, false, 'abajo');
    // ¿se ven todas? Si alguna nueva queda fuera (en el móvil, la línea del tiempo es larga), un «+2 más abajo» que lleva a cada una
    if (n > 1 && q) setTimeout(() => {
      if (!V || V.api !== api) return;
      const vis = document.querySelector('#visorE').getBoundingClientRect(), pie = document.querySelector('.abajo'), abajo = Math.min(vis.bottom, pie && !pie.hidden ? pie.getBoundingClientRect().top : innerHeight), arriba = Math.max(vis.top, 56);
      const pos = id => { const x = document.querySelector(`#visorE .esq-idea[data-id="${CSS.escape(id)}"]`); if (!x) return null; const r = x.getBoundingClientRect(); return r.top + r.height / 2; };
      const fuera = reales.filter(id => { const y = pos(id); return y != null && (y < arriba + 10 || y > abajo - 10); }); if (!fuera.length) return;
      const dir = fuera.every(id => pos(id) > abajo - 10) ? 'más abajo' : fuera.every(id => pos(id) < arriba + 10) ? 'más arriba' : 'fuera de la vista';
      let k = 0; const boton = () => k < fuera.length ? (k ? `Ver la siguiente (${k + 1}/${fuera.length}) →` : `+${fuera.length} ${dir} →`) : 'Ya las has visto todas';
      aviso(`<b>+${n}</b> · de tu pregunta «${esc(q)}» <button class="mas" id="vernuevas">${boton()}</button>`, true, 'abajo');
      const b = document.getElementById('vernuevas'); if (!b) return;
      b.onclick = () => { if (k >= fuera.length) return; try { api.enfoca([fuera[k]], { halo: true }); } catch (e) {} k++; b.textContent = boton(); clearTimeout(aviso.t); aviso.t = setTimeout(() => $('#aviso').classList.remove('on'), 7000); };
    }, 1500);
  }
  return {
    pinta(t, nueva) {
      if (V && V.id === t.id) {
        const f = firma(t); if (f === V.firma) return true;
        const c = t.capas[t.capas.length - 1];
        if (t.capas.length === V.n + 1 && nueva === c.id && f.startsWith(V.firma.split('#')[0])) { // un hilo nuevo: la pregunta y sus ideas nacen y se unen a las que había
          Object.assign(V.M, margen(t)); // el visor lee el margen cada vez que encuadra
          const ideas = c.elementos.filter(e => e.lado !== 'centro').map(e => Object.assign({}, e));
          let ids = null; try { ids = V.api.poner ? V.api.poner({ q: c.q, ideas, relaciones: c.rutas || [] }, { pregunta: c.q, enfoca: true, halo: true }) : V.api.anade({ q: c.q, ideas, relaciones: c.rutas || [] }); V.v2 = !!V.api.enfoca; } catch (e) { console.warn('visor', e); }
          if (!Array.isArray(ids)) ids = ideas.map(e => e.id);
          V.firma = f; V.n = t.capas.length; setTimeout(() => creceVisto(ids, c.q), 350); return true;
        }
        if (t.capas.length === V.n) { crea(t, true); return true; } // se ha comprobado o corregido: se repinta sin volver a nacer
      }
      crea(t); return true;
    },
    quita, suya,
    api: () => V && V.api
  };
})();
// lo que irá en cada hueco de una semilla que aún no ha crecido (para que no se quede vacía)
const HUECO = { explica: '¿Qué llevó a esto?', voces: '¿Quién lo cuenta, y desde dónde?', provoca: '¿Qué cambió, y a quién le tocó?', viene: '¿Y después?', falta: '¿Qué se discute todavía?',
  sostienen: '¿Qué hechos la sostienen?', posturas: '¿Quién responde qué?', depende: '¿De qué depende la respuesta?', abierto: '¿Qué sigue abierto?', autores: '¿Quién lo pensó?', argumentos: '¿Con qué argumentos?',
  historia: '¿De dónde viene?', actores: '¿Quién está en juego?', intereses: '¿Qué se juega cada uno?', dice: '¿Qué dice, punto por punto?', cambia: '¿Qué cambia desde ahora?', afecta: '¿A quién afecta?' };
const VArticula = (() => {
  let caja, plano, svg, zoom, k0 = null, sello = null;
  const ancho = () => innerWidth > 760;
  const F_ = t => t.formaLibre || E.formaDe(t.forma, t.escenario), ladosDe = t => F_(t).lados.map(l => l[0]);
  // un hecho pasado se cuenta en pasado: «Lo que provocó», «Lo que vino después»
  const pasado = t => { const c = centroDe(t), f = String((c && c.fecha) || ''); return /^\d{3,4}/.test(f) ? f.slice(0, 10) < new Date().toISOString().slice(0, 10) : !!(c && /^\d{3,4}$/.test(String(c.a || '').trim())); };
  const rotulo = (t, lado) => { const l = F_(t).lados.find(x => x[0] === lado), r = l ? l[1] : ROTULO[lado] || lado; return t.forma === 'noticia' || !t.forma ? (lado === 'provoca' && pasado(t) ? 'Lo que provocó' : lado === 'viene' && pasado(t) ? 'Lo que vino después' : r) : r; };
  // el centro: el de la primera capa que lo tenga; si aún no hay capa, la semilla (lo que has traído)
  const centroDe = t => { for (const c of t.capas) { const e = c.elementos.find(x => x.lado === 'centro'); if (e) return Object.assign({}, e, t.ajustes[e.id] || {}, { capa: c.id }); } return null; };
  function tarjeta(t, e, cls, nace, d) {
    const x = document.createElement('div'), abierta = ['falta', 'abierto', 'nosabe'].includes(e.lado) && e.marca !== 'previsto', ok_ = e.marca === 'comprobado', m = abierta || ok_ ? '' : textoMarca(e), cm = COLOR_MARCA[e.marca] || 'var(--gris)';
    x.className = `pz ${cls || ''}${e.capa === 'mio' ? ' mio' : ''}${nace ? ' nace' : ''}${ok_ ? ' ok' : ''}${abierta ? ' abierta' : ''}`; x.dataset.id = e.id;
    x.style.setProperty('--c', e.capa === 'mio' ? LUZ : colorDe(t, e.capa)); x.style.setProperty('--m', cm); x.style.setProperty('--d', (d || 0) + 's');
    const sub = (['voces', 'posturas'].includes(e.lado) && e.quien) ? e.quien : (e.a || '');
    const borr = (cls || '').includes('borr');
    x.innerHTML = `${borr ? '<span class="se esp">Comprobando…</span>' : m ? `<span class="se">${esc(m)}</span>` : ''}${ok_ && !borr ? '<i class="ok" title="Comprobado"></i>' : ''}<b>${esc(e.n)}</b>${sub ? `<small>${esc(sub)}</small>` : ''}`;
    return x;
  }
  function tarjetaCentro(t, e, nace) {
    const x = document.createElement('div'), sem = !e;
    if (sem) e = { id: '_semilla', n: t.semilla ? nombreTema({ semilla: t.semilla }) : (t.titulo || ''), capa: '' };
    const m = textoMarca(e), cm = COLOR_MARCA[e.marca] || 'var(--gris)', preg = t.escenario === 'pregunta';
    x.className = `pz centro${sem ? ' semilla' : ''}${nace ? ' nace' : ''}${t._comprobando ? ' borr' : ''}`; x.dataset.id = e.id; x.style.setProperty('--m', cm); x.style.setProperty('--c', sem ? 'var(--blanco)' : colorDe(t, e.capa)); x.style.setProperty('--d', '0s');
    const nombreF = t.formaLibre ? t.formaLibre.nombre : t.forma && E.FORMAS[t.forma] ? E.FORMAS[t.forma].nombre : '';
    const tipo = nombreF && (t.formaLibre || !t.semilla || !SEPARAR.includes(t.semilla.tipo)) ? nombreF : t.semilla && t.semilla.tipo ? ({ mensaje: 'Un mensaje', titular: 'Un titular', articulo: 'Un enlace', cita: 'Una cita', comentario: 'Un comentario', captura: 'Una captura', fichaje: 'Un rumor', pregunta: 'Una pregunta', duda: 'Una duda' }[t.semilla.tipo] || (preg ? 'Una pregunta' : 'Un hecho')) : (preg ? 'Una pregunta' : 'Un hecho');
    const tipoV = (sem || t.clase === 'tema de estudio') && t.semilla && t.semilla.rotulo ? t.semilla.rotulo : tipo;
    const txt = sem ? esc(e.n).replace(/(\d+(?:[.,]\d+)?\s?(?:%|€|euros|millones|mil)?)/g, '<em>$1</em>') : esc(e.n);
    let pie = '';
    const wk = sem && t.sinCuenta && t.wiki && urlSegura(t.wiki.url) ? `<p class="wiki"><span class="fr">${esc(t.wiki.frase)}</span> <a href="${esc(urlSegura(t.wiki.url))}" target="_blank" rel="noopener">Wikipedia · ${esc(t.wiki.titulo)} ↗</a></p>`
      : sem && t.sinCuenta && t.wikiPend ? '<p class="wiki espera">Wikipedia no contesta ahora. Lo intento otra vez en unos segundos; mientras, mira sus huecos.</p>' : '';
    if (sem) pie = t.sinCuenta ? wk + (!t._recien ? '<span class="se" style="--m:var(--luz)">Tu semilla · aún sin crecer</span>' : '') : (ocupado ? `<span class="se esp">${preg ? 'Buscando lo que se sabe…' : 'Comprobando…'}</span>` : '<span class="se" style="--m:var(--gris)">Aún sin crecer</span>');
    else if (preg) pie = `${e.sabe ? `<p class="sabe"><i>Se sabe</i>${esc(e.sabe)}</p>` : ''}${e.nosabe ? `<p class="nosabe"><i>No se sabe</i>${esc(e.nosabe)}</p>` : ''}${e.fecha ? `<span class="se" style="--m:#6FC3E8">Se sabrá · ${esc(fechaCorta(e.fecha))}</span>` : ''}`;
    else { const fu = urlSegura(e.fuente || ''), h = fu ? new URL(fu).hostname.replace(/^www\./, '') : ''; pie = `${m ? `<span class="se grande">${esc(m)}</span>` : t._comprobando ? '<span class="se esp">Comprobando…</span>' : ''}<small class="de">${esc([e.quien, h && h !== e.quien ? h : '', fechaCorta(e.fecha)].filter(Boolean).join(' · '))}</small>`; }
    x.innerHTML = `<span class="k">${esc(tipoV)}</span><h3>${txt}</h3>${pie}`;
    return { x, e };
  }
  // dónde va cada cosa (coordenadas del plano; el centro, en 0,0)
  function coloca(t, nodos, centro, P) {
    const pos = new Map(), lados = ladosDe(t), cw = centro.offsetWidth, ch = centro.offsetHeight, rot = [];
    if (ancho()) {
      pos.set(centro.dataset.id, [-cw / 2, -ch / 2]);
      const W = 236, G = 12, colX = Math.max(cw / 2 + 110, (3 * W + 32) / 2 + 48) + W / 2;
      // hecho: izquierda «de dónde viene»; arriba «quién dice qué»; derecha «consecuencias» e «y después»; abajo «lo que no se sabe»
      const sitio = Object.fromEntries(F_(t).lados.map(l => [l[0], l[2]]));
      const grupos = { izq: [], der: [], arr: [], aba: [] };
      // «dos»: un debate; la mitad de las piezas a la izquierda y la otra mitad a la derecha (se reparten como lados aparte)
      lados.forEach(l => { if (sitio[l] === 'dos') { const ns = nodos.filter(n => n.e.lado === l); ns.forEach((n, i) => { n.e._lado = l + (i % 2 ? '·d' : '·i'); }); grupos.izq.unshift(l + '·i'); grupos.der.unshift(l + '·d'); } else (grupos[sitio[l] || 'aba'] || grupos.aba).push(l); });
      const de = (n, l) => (n.e._lado || n.e.lado) === l;
      ['izq', 'der'].forEach(g => {
        const bloques = grupos[g].map(l => ({ l, ns: nodos.filter(n => de(n, l)) })), alto = bloques.reduce((s, b) => s + 26 + b.ns.reduce((s2, n) => s2 + n.el.offsetHeight + G, 0) + 22, 0);
        let y = -alto / 2; const cx = g === 'izq' ? -colX : colX;
        bloques.forEach(b => { rot.push({ l: b.l, x: cx - W / 2, y, al: 'left' }); y += 26; b.ns.forEach(n => { pos.set(n.e.id, [cx - W / 2, y]); y += n.el.offsetHeight + G; }); y += 22; });
      });
      ['arr', 'aba'].forEach(g => grupos[g].forEach(l => {
        const ns = nodos.filter(n => de(n, l)), por = Math.max(1, Math.min(3, ns.length)), filas = Math.ceil(ns.length / por) || 1;
        const altoF = r => Math.max(60, ...ns.slice(r * por, r * por + por).map(n => n.el.offsetHeight));
        const total = Array.from({ length: filas }, (_, r) => altoF(r) + G).reduce((a, b) => a + b, 0);
        let y = g === 'arr' ? -ch / 2 - 70 - total : ch / 2 + 70 + 26;
        rot.push({ l, x: -((por * W + (por - 1) * 16) / 2), y: y - 26, al: 'left' });
        for (let r = 0; r < filas; r++) { const fila = ns.slice(r * por, r * por + por), w = fila.length * W + (fila.length - 1) * 16; fila.forEach((n, i) => pos.set(n.e.id, [-w / 2 + i * (W + 16), y])); y += altoF(r) + G; }
      }));
    } else {
      // móvil: el centro arriba y cada lado debajo, colgando de un hilo
      pos.set(centro.dataset.id, [-cw / 2, 0]);
      let y = ch + 40; const W = Math.min(300, cw - 24), x0 = -cw / 2 + 24;
      if (!t.capas.length && t.sinCuenta && !nodos.length) { // la semilla: sus huecos con nombre en dos columnas, para que quepan enteros sobre la pila de abajo
        y = ch + 26; const col = cw / 2; lados.forEach((l, i) => rot.push({ l, x: -cw / 2 + 4 + (i % 2) * col, y: y + Math.floor(i / 2) * 76, al: 'left' }));
      } else
      lados.forEach(l => { const ns = nodos.filter(n => n.e.lado === l); rot.push({ l, x: x0, y, al: 'left' }); y += 26; ns.forEach(n => { pos.set(n.e.id, [x0, y]); y += n.el.offsetHeight + 10; }); if (!ns.length) y += !t.capas.length && t.sinCuenta ? 44 : 30; y += 26; });
    }
    nodos.filter(n => n.e.capa === 'mio' && n.e.x != null).forEach(n => pos.set(n.e.id, [n.e.x, n.e.y]));
    nodos.forEach(n => { const p = t.pos[n.e.id]; if (p) pos.set(n.e.id, [p.x, p.y]); });
    return { pos, rot };
  }
  const caja_ = (el, p) => ({ x: p[0], y: p[1], w: el.offsetWidth, h: el.offsetHeight });
  function hilo(a, b, movil) { // de la caja a a la caja b: curva suave entre los lados que se miran
    const ac = [a.x + a.w / 2, a.y + a.h / 2], bc = [b.x + b.w / 2, b.y + b.h / 2];
    if (movil) { const sx = a.x + 12, sy = a.y + a.h, ex = b.x, ey = b.y + 18; return `M${sx},${sy} C${sx},${ey} ${sx},${ey} ${ex},${ey}`; }
    const dx = bc[0] - ac[0], dy = bc[1] - ac[1];
    if (Math.abs(dx) * .6 > Math.abs(dy) || Math.abs(dx) > a.w / 2 + 40) { const s = dx > 0 ? 1 : -1, sx = s > 0 ? a.x + a.w : a.x, ex = s > 0 ? b.x : b.x + b.w, sy = Math.max(a.y + 18, Math.min(a.y + a.h - 18, bc[1])), ey = b.y + Math.min(b.h / 2, 22), mx = (sx + ex) / 2; return `M${sx},${sy} C${mx},${sy} ${mx},${ey} ${ex},${ey}`; }
    const s = dy > 0 ? 1 : -1, sy = s > 0 ? a.y + a.h : a.y, ey = s > 0 ? b.y : b.y + b.h, sx = Math.max(a.x + 30, Math.min(a.x + a.w - 30, bc[0])), ex = bc[0], my = (sy + ey) / 2;
    return `M${sx},${sy} C${sx},${my} ${ex},${my} ${ex},${ey}`;
  }
  let ultimo = null;
  return {
    muestra() {
      caja = $('#articula'); caja.innerHTML = '<div class="plano"><svg class="hilos" width="1" height="1"></svg></div>'; plano = caja.firstChild; svg = plano.firstChild;
      zoom = d3.zoom().scaleExtent([.3, 2.2]).filter(ev => (ev.type === 'wheel' || !ev.target.closest('.pz')) && !ev.button).on('zoom', ev => { plano.style.transform = `translate(${ev.transform.x}px,${ev.transform.y}px) scale(${ev.transform.k})`; });
      d3.select(caja).call(zoom).on('dblclick.zoom', null); k0 = null;
      caja.onclick = ev => { if (ev.target.closest('.pz')) return; const tr = d3.zoomTransform(caja), r = caja.getBoundingClientRect(), [x, y] = tr.invert([ev.clientX - r.left, ev.clientY - r.top]); fondo({ x, y }); };
    },
    oculta() { if (caja) caja.innerHTML = ''; caja = null; },
    pinta(t, nueva) {
      if (!caja) this.muestra();
      // en cuanto hay una capa, el esquema se pinta en el visor común (también mientras se comprueba: nace ahí y no en un borrador aparte) (mesa/v2/esquema/): Ideas, Tiempo, Causa, Mapa…
      if (window.Esquema && t.capas.length) { try { if (VVisor.pinta(t, nueva)) { caja.classList.add('con-visor'); [...plano.querySelectorAll('.pz,.rot')].forEach(x => x.remove()); svg.innerHTML = ''; this._encuadra = ''; return; } } catch (e) { console.warn('visor', e); VVisor.quita(); } }
      VVisor.quita(); caja.classList.remove('con-visor');
      [...plano.querySelectorAll('.pz,.rot')].forEach(x => x.remove()); svg.innerHTML = '';
      const P = todos(t), cen = centroDe(t), nace = nueva && cen && cen.capa === nueva;
      const { x: cEl, e: ce } = tarjetaCentro(t, cen, nace || (!t.capas.length && t._recien));
      plano.appendChild(cEl);
      if (cen) NODOS.set(cen.id, { els: [cEl], e: cen });
      cEl.onclick = ev => { ev.stopPropagation(); if (cen) toca(cen); };
      const lados = ladosDe(t), nodos = []; let k = 0;
      const nuevos = P.filter(e => e.lado !== 'centro' && e.capa === nueva).length;
      P.filter(e => e.lado !== 'centro').forEach(e => {
        if (e.capa !== 'mio' && !lados.includes(e.lado)) e.lado = lados[lados.length - 1];
        const c = t.capas.find(x => x.id === e.capa), n = e.capa === nueva, d = n ? .5 + (k++ / Math.max(nuevos, 1)) * 1.6 : 0;
        const el = tarjeta(t, e, (c && c.comprobando ? 'borr' : '') + (sello === e.capa ? ' sella' : ''), n, d); plano.appendChild(el); nodos.push({ e, el, d });
        NODOS.set(e.id, { els: [el], e });
        el.onclick = ev => { ev.stopPropagation(); if (!el._movido) toca(e); };
      });
      const { pos, rot } = coloca(t, nodos, cEl, P);
      const pon = (el, p) => { el.style.left = p[0] + 'px'; el.style.top = p[1] + 'px'; };
      pon(cEl, pos.get(cEl.dataset.id));
      rot.forEach(r => { if (r.l.endsWith('·d')) r = Object.assign({}, r, { l: r.l.slice(0, -2), frente: true }); else if (r.l.endsWith('·i')) r = Object.assign({}, r, { l: r.l.slice(0, -2) }); const d = document.createElement('div'); d.className = 'rot' + (P.some(e => e.lado === r.l) ? '' : ' vacio') + (!t.capas.length || nace ? ' nace' : ''); d.style.left = r.x + 'px'; d.style.top = r.y + 'px'; d.style.setProperty('--d', '.2s'); d.textContent = r.frente ? 'Frente a…' : rotulo(t, r.l);
        if (!t.capas.length && t.sinCuenta && !r.frente && HUECO[r.l]) { d.classList.add('conhueco'); const sm = document.createElement('small'); sm.textContent = HUECO[r.l]; d.appendChild(sm); } // la semilla: cada hueco dice lo que irá ahí
        plano.appendChild(d); });
      nodos.forEach(n => pon(n.el, pos.get(n.e.id)));
      // los hilos: del centro a cada pieza; los tuyos, entre las dos que has unido
      const C = caja_(cEl, pos.get(cEl.dataset.id)), movil = !ancho();
      const dibuja = (de, a, cls, color, d, nace_) => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', hilo(de, a, movil && cls.includes('cen'))); p.setAttribute('class', 'hl ' + cls); p.style.setProperty('--c', color); svg.appendChild(p); if (nace_) { const L_ = p.getTotalLength(); p.style.strokeDasharray = L_; p.style.strokeDashoffset = L_; p.style.animation = `traza 1.1s cubic-bezier(.3,.6,.2,1) ${d}s forwards`; } return p; };
      nodos.forEach(n => { if (n.e.capa === 'mio') return; const p = dibuja(C, caja_(n.el, pos.get(n.e.id)), 'cen', colorDe(t, n.e.capa), Math.max(0, n.d - .35), n.e.capa === nueva); LAZOS.push({ el: p, de: cen ? cen.id : '_', a: n.e.id, capa: n.e.capa }); });
      const cajas = new Map(nodos.map(n => [n.e.id, caja_(n.el, pos.get(n.e.id))])); if (cen) cajas.set(cen.id, C);
      enlacesDe(t).forEach(r => { const a = cajas.get(r.de), b = cajas.get(r.a); if (!a || !b || (cen && (r.de === cen.id || r.a === cen.id))) return; const p = dibuja(a, b, 'lz' + (r.mio ? ' mio' : ''), r.mio ? LUZ : colorDe(t, r.capa), 0, false); LAZOS.push({ el: p, de: r.de, a: r.a, capa: r.capa }); });
      // arrastrar: la pieza se queda donde la dejes (y sus hilos la siguen)
      nodos.concat([{ e: cen || { id: '_semilla' }, el: cEl }]).forEach(n => {
        let x0, y0, p0, kz;
        d3.select(n.el).call(d3.drag().clickDistance(5).container(caja)
          .on('start', ev => { n.el._movido = false; kz = d3.zoomTransform(caja).k; p0 = [parseFloat(n.el.style.left), parseFloat(n.el.style.top)]; x0 = ev.x; y0 = ev.y; })
          .on('drag', ev => { n.el._movido = true; n.el.classList.add('cogida'); n.el.style.left = (p0[0] + (ev.x - x0) / kz) + 'px'; n.el.style.top = (p0[1] + (ev.y - y0) / kz) + 'px'; })
          .on('end', () => { n.el.classList.remove('cogida'); if (!n.el._movido) return; const x = parseFloat(n.el.style.left), y = parseFloat(n.el.style.top); if (n.e.capa === 'mio') { const m = t.mios.find(z => z.id === n.e.id); if (m) { m.x = x; m.y = y; } } else if (n.e.id !== '_semilla') t.pos[n.e.id] = { x: Math.round(x), y: Math.round(y) }; guarda(); setTimeout(() => { n.el._movido = false; pinta(); }, 0); }));
      });
      sello = null;
      this._encuadra = k0 === null || nueva || !t.capas.length ? (k0 === null ? 'quieto' : 'vuela') : ''; this._nueva = nueva && t.capas.length > 1 ? nueva : '';
    },
    despues() {
      const t = tema(); if (!t) return;
      // en el móvil, lo que acaba de crecer puede caer muy abajo: se baja hasta su primera pieza
      const c = this._nueva && !ancho() && t.capas.find(x => x.id === this._nueva), ids = c ? new Set(c.elementos.map(e => e.id)) : null;
      const el = ids && [...plano.querySelectorAll('.pz')].filter(x => ids.has(x.dataset.id)).sort((a, b) => parseFloat(a.style.top) - parseFloat(b.style.top))[0];
      if (el) { if (k0 === null) this.encuadra(t, true); const tr = d3.zoomTransform(caja), y = parseFloat(el.style.top); d3.select(caja).transition().duration(900).ease(d3.easeCubicInOut).call(zoom.transform, d3.zoomIdentity.translate(tr.x, Math.max($('#cab').getBoundingClientRect().bottom, $('#hilo').getBoundingClientRect().bottom) + 60 - y * tr.k).scale(tr.k)); }
      else if (this._encuadra) this.encuadra(t, this._encuadra === 'quieto');
      this._encuadra = ''; this._nueva = '';
    },
    // encuadre: todo el tema en la zona libre (bajo la cabecera y sobre la barra); en el móvil, a lo ancho y desde arriba
    encuadra(t, quieto) {
      const els = [...plano.querySelectorAll('.pz,.rot')]; if (!els.length) return;
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; els.forEach(el => { const x = parseFloat(el.style.left), y = parseFloat(el.style.top); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x + el.offsetWidth); y1 = Math.max(y1, y + el.offsetHeight); });
      let top = (ancho() ? $('#cab').getBoundingClientRect().bottom : Math.max($('#cab').getBoundingClientRect().bottom, $('#hilo').getBoundingClientRect().bottom)) + 14, bot = innerHeight - $('#abajo').offsetHeight - 24; let left = ancho() ? 24 : 12; const right = innerWidth - (ancho() ? 24 : 12);
      const hl = $('#hilo').getBoundingClientRect(); if (ancho() && hl.width) left = Math.max(left, hl.right + 20);
      let k = Math.min((right - left) / (x1 - x0 + 40), (bot - top) / (y1 - y0 + 40), 1.15); if (!ancho()) k = Math.min(1, (right - left) / (x1 - x0 + 10));
      k = Math.max(.3, k); k0 = k;
      const tx = (left + right) / 2 - (x0 + x1) / 2 * k, ty = ancho() ? (top + bot) / 2 - (y0 + y1) / 2 * k : top - y0 * k;
      const tr = d3.zoomIdentity.translate(tx, ty).scale(k);
      if (quieto) d3.select(caja).call(zoom.transform, tr); else d3.select(caja).transition().duration(900).ease(d3.easeCubicInOut).call(zoom.transform, tr);
    },
    sella(id) { sello = id; },
    vuela(els) { const t = tema(); if (!t || !caja) return; if (!ancho() && els && els.length) { const n = NODOS.get(els[0].id); if (n) { const y = parseFloat(n.els[0].style.top), tr = d3.zoomTransform(caja); d3.select(caja).transition().duration(800).call(zoom.transform, d3.zoomIdentity.translate(tr.x, $('#cab').getBoundingClientRect().bottom + 20 - y * tr.k).scale(tr.k)); return; } } this.encuadra(t); },
    enciende(id, els, hecho) { hecho(); },
    borradores() {}, quitaBorradores() {},
    nuevoMio(pos, n) { return { id: 'm-' + nid(), n, x: pos.x, y: pos.y, lado: 'mio', a: 'tuyo' }; },
    herramientas(t) { return (t && t.estudiar && (t.estudiar.ideas || []).length ? [{ id: 'estudia', txt: 'Las ideas clave', fn: () => fichaEstudio(t) }] : []).concat([{ id: 'mio', txt: '＋ Pon lo tuyo', ayuda: 'Toca un hueco para ponerlo.' }, { id: 'conecta', txt: 'Relaciona dos', ayuda: 'Toca dos piezas para unirlas.' }]); },
    extraPuertas(t) { return (t.lazos || []).length || t.mios.length ? [{ q: '¿Qué te parece lo mío?', tipo: 'decide', pregunta: `Esto es lo que he puesto yo: ${t.mios.map(m => m.n).join(', ') || 'nada'}. Mis relaciones: ${(t.lazos || []).map(l => `${nombreDe(l.de)} ${l.tipo} ${nombreDe(l.a)}`).join('; ') || 'ninguna'}. Dime con criterio qué se sostiene y qué no, y qué me falta. Añádelo como capa, con piezas en sus lados.` }] : []; }
  };
})();

// ---------- ambientes: el fondo se adapta a la pregunta; al instante por las palabras, luego lo confirma la IA ----------
const AMB_DEF = { campo: 'estadio', constelacion: 'cielo', museo: 'galeria', plan: 'ciudad', mapa: 'mundo', hecho: 'archivo', pregunta: 'cielo' };
function adivina(q) {
  q = ' ' + norm(q) + ' ';
  if (/futbol|liga |laliga|real madrid|barca|barcelona|atletico|fichaj|alineaci| once |champions|mundial|seleccion|nba|baloncesto|tenis|formula 1| f1 |entrenador|plantilla|partido| gol|ciclismo|tour de/.test(q)) return 'estadio';
  if (/pelicula|cine |series? |director|actriz|actor |oscar|netflix|hbo|filmograf|documental/.test(q)) return 'cine';
  if (/filosof|kundera|nietzsche|sentido de|existenc|novela|poes|poema|literatura|ensayo|etica|moral|pensamiento|libro/.test(q)) return 'cielo';
  if (/historia|imperio|caida de|guerra|siglo|antigua|medieval|roma |revolucion|dinastia|faraon|batalla|constantinopla|renacimiento|pintura|museo|arte /.test(q)) return 'galeria';
  if (/suceso|accidente|incendio|apagon|terremoto|dana|inundacion|crimen|asesinato|atentado|juicio|detenid|explosion|tiroteo|desaparec|tribunal|sentencia|corrupcion|caso /.test(q)) return 'archivo';
  if (/ciencia|fisica|quimica|biologia|espacio|planeta|cuantic|genetic|vacuna|inteligencia artificial| ia |clima|evolucion|universo|cerebro/.test(q)) return 'ciencia';
  if (/viaje|dias en|fin de semana|finde|escapada|que hacer|planes|navidad|vacaciones|restaurante|donde comer|cafe /.test(q)) return 'ciudad';
  return '';
}
const ambEf = t => { if (!t) return ''; const def = AMB_DEF[t.escenario] || ''; let a = t.ambiente || def; if (t.escenario && !['mapa', 'plan'].includes(t.escenario) && ['mundo', 'ciudad', ''].includes(a)) a = def; return a; };
const ponAmbiente = a => { document.body.dataset.amb = a || ''; };
$('#qini').addEventListener('input', () => ponAmbiente(adivina($('#qini').value)));
$('#q').addEventListener('input', () => { const t = tema(); if (t && !t.capas.length) ponAmbiente(adivina($('#q').value) || ambEf(t)); });

const VISTAS = { mapa: VMapa, plan: VMapa, campo: VCampo, constelacion: VConst, museo: VMuseo, hecho: VArticula, pregunta: VArticula };
function ponVista(t) {
  if (!t || !E.LADOS[t.escenario]) VVisor.quita();
  const esc_ = (t && VISTAS[t.escenario]) ? t.escenario : 'mapa', v = VISTAS[esc_];
  if (vista && vista !== v) vista.oculta();
  if (vista !== v || (document.body.dataset.esc !== esc_ && document.body.dataset.esc !== 'espera')) { document.body.dataset.esc = esc_; vista = v; v.muestra(); }
  if (t && !t.escenario && t.ambiente && !['mundo', 'ciudad'].includes(t.ambiente)) document.body.dataset.esc = 'espera'; else if (document.body.dataset.esc === 'espera') document.body.dataset.esc = esc_;
  ponAmbiente(ambEf(t));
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
const midePie = () => { const r = document.documentElement.style; r.setProperty('--abajo', $('#abajo').offsetHeight + 'px'); r.setProperty('--pie', $('#abajo').offsetHeight + 'px'); r.setProperty('--cab', $('#cab').getBoundingClientRect().bottom + 'px'); };
addEventListener('resize', () => { midePie(); if (vista === VCampo) pinta(); else despeja(); });

// ---------- ficha ----------
function abreFicha(e) {
  const t = tema(), c = t.capas.find(x => x.id === e.capa), f = $('#ficha'); f.style.setProperty('--c', e.capa === 'mio' ? 'var(--luz)' : colorDe(t, e.capa));
  document.querySelectorAll('.foco').forEach(x => x.classList.remove('foco')); const nd = NODOS.get(e.id); if (nd) nd.els.forEach(x => x.classList.add('foco'));
  LAZOS.forEach(l => l.el.classList.toggle('vivo', l.de === e.id || l.a === e.id)); // sus relaciones se encienden
  const lz = (t.lazos || []).filter(l => l.de === e.id || l.a === e.id);
  if (e.capa === 'mio') {
    f.innerHTML = `<button class="cierra" aria-label="Cerrar">×</button><span class="k">Lo tuyo</span><h2>${esc(e.n)}</h2><p>${vista === VMuseo ? 'Tu nota en esta sala.' : 'Arrástralo para moverlo.'} and also lo tiene en cuenta cuando preguntas.</p><div class="acc"><button data-quita>Quitar</button></div>`;
    f.querySelector('[data-quita]').onclick = () => { t.mios = t.mios.filter(m => m.id !== e.id); t.lazos = (t.lazos || []).filter(l => l.de !== e.id && l.a !== e.id); guarda(); cierraFicha(); pinta(); };
  } else {
    const fu = urlSegura(e.fuente || ''), host = fu ? new URL(fu).hostname.replace(/^www\./, '') : '';
    const art = E.LADOS[t.escenario], lado = art && e.lado ? (e.lado === 'centro' ? (t.escenario === 'pregunta' ? 'La pregunta' : 'El hecho') : (((t.formaLibre || E.formaDe(t.forma, t.escenario)).lados.find(l => l[0] === e.lado) || [])[1] || '')) : '';
    const kicker = (art ? [lado, e.a] : [c ? c.titulo : '', e.pos, e.a]).filter(Boolean).map(esc).join(' · ');
    const mk = e.marca ? `<span class="marca-l" style="color:${COLOR_MARCA[e.marca]};background:color-mix(in srgb,${COLOR_MARCA[e.marca]} 14%,transparent)">${esc(textoMarca(e))}</span>` : '';
    const quien = e.quien ? `<span class="fte">${e.lado === 'voces' || e.lado === 'posturas' ? 'Lo dice' : 'Según'}: ${esc(e.quien)}${e.fecha ? ' · ' + esc(fechaCorta(e.fecha)) : ''}</span>` : '';
    const sabe = e.sabe || e.nosabe ? `${e.sabe ? `<p><b>${esc(((t.formaLibre || E.formaDe(t.forma, t.escenario)).sabe) || 'Lo que se sabe')}.</b> ${esc(e.sabe)}</p>` : ''}${e.nosabe ? `<p><b>${esc(((t.formaLibre || E.formaDe(t.forma, t.escenario)).nosabe) || 'Lo que no se sabe')}.</b> ${esc(e.nosabe)}</p>` : ''}` : '';
    const porque = e.porque ? `<p><b>Por qué.</b> ${esc(e.porque)}</p>` : '';
    f.innerHTML = `<button class="cierra" aria-label="Cerrar">×</button><span class="k">${kicker}</span><h2>${esc(e.n)}</h2>${mk}${e.rol === 'propuesta' ? '<span class="marca-l esp">Propuesta de and also</span>' : ''}${e.rol === 'baja' ? '<span class="marca-l">Baja</span>' : ''}${e.leyenda ? '<span class="marca-l">Parte de esto es leyenda</span>' : ''}${e.especulativo ? '<span class="marca-l esp">Hipótesis, no un hecho</span>' : ''}${sabe}<p>${e.t ? '<b>' + esc(e.t) + '.</b> ' : ''}${esc(e.d || '')}</p>${porque}${quien}${host ? `<span class="fte">Fuente: <a href="${esc(fu)}" target="_blank" rel="noopener noreferrer">${esc(host)}</a></span>` : ''}${(e.tira || []).slice(0, 3).map(q => `<button class="tira" data-q="${esc(q)}">${esc(q)}</button>`).join('')}${(vista === VCampo || vista === VMapa) && t.pos[e.id] ? '<div class="acc" style="margin-top:8px"><button data-devuelve>Devolver a su sitio</button></div>' : ''}`;
    const dv = f.querySelector('[data-devuelve]'); if (dv) dv.onclick = () => { delete t.pos[e.id]; guarda(); cierraFicha(); pinta(); };
  }
  if (lz.length) f.insertAdjacentHTML('beforeend', lz.map(l => `<button class="tira" data-quitalazo="${esc(l.id)}">Quitar tu relación «${esc(l.tipo || 'con')}» ${esc(l.de === e.id ? '→ ' + nombreDe(l.a) : '← ' + nombreDe(l.de))}</button>`).join(''));
  f.querySelectorAll('[data-quitalazo]').forEach(b => b.onclick = () => { t.lazos = t.lazos.filter(l => l.id !== b.dataset.quitalazo); guarda(); cierraFicha(); pinta(); });
  f.classList.add('on'); f.querySelector('.cierra').onclick = cierraFicha;
}
const nombreDe = id => { const n = NODOS.get(id); return n ? n.e.n : id; };
function cierraFicha() { const a = document.querySelector('#articula'); if (a) a.classList.remove('estudia'); const vz = document.getElementById('visorE'); if (vz) { vz.classList.remove('estudia'); vz.querySelectorAll('.clave').forEach(x => x.classList.remove('clave')); } $('#ficha').classList.remove('on', 'estudio'); document.querySelectorAll('.foco').forEach(x => x.classList.remove('foco')); document.querySelectorAll('.vivo').forEach(x => x.classList.remove('vivo')); }
function fondo(pos) {
  if (modo === 'mio') { modo = null; pintaPuertas(); return fichaNuevo(pos); }
  if (modo === 'conecta') return;
  cierraFicha();
}
function fichaNuevo(pos) {
  const t = tema(), f = $('#ficha'); f.style.setProperty('--c', 'var(--luz)');
  const ej = { campo: 'Nombre del jugador', constelacion: 'Tu idea, una obra, un autor…', museo: 'Lo que quieres recordar de esta sala', plan: 'Comer en casa de mi tía' }[t.escenario] || 'Algo tuyo: una idea, un recuerdo, un sitio';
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
function pintaCab() { const t = tema(); pintaInvita(); pintaTu(); document.body.classList.toggle('con-semilla', !!(t && t.sinCuenta && !t.capas.length));
  if (t && t.demo && t.ejemplo) { // primera visita: arriba, grande, qué es esto; el ejemplo es solo eso, un ejemplo
    $('#tit').textContent = 'Trae algo que te interese y míralo crecer.';
    const u = t.ultima && t.ultima.ids && t.ultima.ids.length ? t.ultima : null, ahoraMismo = ahora.has(t.id), sig = u && !ahoraMismo ? siguienteHilo(t) : null;
    $('#sub').innerHTML = u && ahoraMismo ? (innerWidth > 760 ? `Ha crecido con <b>«${esc(u.q)}»</b>. Sigue tirando aquí abajo, o trae lo tuyo.` : `Ha crecido con <b>«${esc(u.q)}»</b>`)
      : u ? `La última vez tiraste de <b>«${esc(u.q)}»</b> y añadiste ${u.ids.length === 1 ? 'una idea' : u.ids.length + ' ideas'}. ¿Te acuerdas? <span class="vuelta"><button id="repasa">Repásalas (${u.ids.length} ${u.ids.length === 1 ? 'hueco' : 'huecos'})</button>${sig ? `<button id="osigue">O sigue: «${esc(sig.q)}»</button>` : ''}</span>`
      : t.tocado && !(t.toque > INICIO) && t.leida && t.leida.n ? `La última vez leíste <b>«${esc(t.leida.n)}»</b>. Sigue donde estabas, o trae lo tuyo abajo.`
      : t.tocado && !(t.toque > INICIO) ? 'Lo dejaste así, como lo ordenaste. Sigue donde estabas, o trae lo tuyo abajo.'
      : innerWidth > 760 ? 'Pega un hecho, una pregunta o lo que estés estudiando, y lo convertimos en un esquema de ideas relacionadas, cada una con su fuente. Esto de aquí es <b>un ejemplo</b>: toca una idea o tira de un hilo.' : 'Pega lo que estudias o te interesa y lo convertimos en un esquema de ideas con sus fuentes. Esto es <b>un ejemplo</b>.';
    if (u && !ahoraMismo) { $('#repasa').onclick = () => repasa(t, u.ids); if (sig) $('#osigue').onclick = () => { if (sig.grabada != null && t.grabado) creceGrabado(t, sig.grabada, sig.q); else pregunta(sig.pregunta || sig.q, sig.q); }; }
    document.body.classList.add('primera'); document.title = 'and also · trae algo y míralo crecer'; return midePie();
  }
  document.body.classList.remove('primera');
  $('#tit').textContent = t ? (t.titulo || (t.semilla ? '' : 'Tu tema')) : ''; $('#sub').textContent = t ? (t.sub || '') : '';
  const pa = t && t.padre && est.temas.find(x => x.id === t.padre.id && !x.borrado); // el tema del que sale: un paso atrás
  if (pa) { const b = document.createElement('button'); b.className = 'padre'; b.innerHTML = `← De «${esc(nombreTema(pa))}»`; b.onclick = () => abre(pa.id); $('#sub').prepend(b, t.sub ? ' ' : ''); } document.title = 'and also · ' + (t && t.titulo || 'escenario'); midePie(); }
$('#tit').addEventListener('click', () => { if (document.body.classList.contains('plegada')) { document.body.classList.remove('plegada'); setTimeout(midePie, 30); } }); // el título plegado se despliega al tocarlo
const NIVEL = { eso: ['Estudio ESO', 'la ESO', 'ESO'], bach: ['Estudio Bachillerato', 'Bachillerato', 'Bachillerato'], uni: ['Estudio en la universidad', 'la universidad', 'Universidad'], cur: ['Por curiosidad', 'por curiosidad', 'Curiosidad'] };
const DONDE = ['España', 'México', 'Argentina', 'Colombia', 'Chile', 'Perú'];
// dónde vives, con un selector propio (sin ventanas del navegador): una lista corta y un campo para escribir lo que no esté
const LUGARES = [['España', ['España', 'Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Zaragoza', 'Málaga', 'Bilbao', 'Murcia', 'Palma', 'Las Palmas', 'Valladolid', 'Vigo', 'Granada', 'Alicante']],
  ['Comunidades', ['Andalucía', 'Aragón', 'Asturias', 'Canarias', 'Castilla y León', 'Castilla-La Mancha', 'Cataluña', 'Comunitat Valenciana', 'Comunidad de Madrid', 'Extremadura', 'Galicia', 'Illes Balears', 'Navarra', 'País Vasco', 'Región de Murcia']],
  ['América', ['Ciudad de México', 'Buenos Aires', 'Bogotá', 'Santiago de Chile', 'Lima', 'Montevideo', 'Quito', 'Caracas', 'México', 'Argentina', 'Colombia', 'Chile', 'Perú', 'Uruguay']]];
const PAIS_DE = (() => { const m = {}; LUGARES[0][1].concat(LUGARES[1][1]).forEach(x => { if (x !== 'España') m[x] = 'España'; }); Object.assign(m, { 'Ciudad de México': 'México', 'Buenos Aires': 'Argentina', 'Bogotá': 'Colombia', 'Santiago de Chile': 'Chile', 'Lima': 'Perú', 'Montevideo': 'Uruguay', 'Quito': 'Ecuador', 'Caracas': 'Venezuela' }); return m; })();
function abreDonde(btn) {
  let z = $('#dondes'); if (z) { z.remove(); btn.setAttribute('aria-expanded', 'false'); return; }
  z = document.createElement('div'); z.id = 'dondes'; z.className = 'dondes'; z.setAttribute('role', 'dialog'); z.setAttribute('aria-label', 'Dónde vives');
  const p = perfil(), r = btn.getBoundingClientRect(), W = Math.min(340, innerWidth - 32);
  z.style.width = W + 'px'; z.style.left = Math.max(16, Math.min(r.left, innerWidth - W - 16)) + 'px'; z.style.top = (r.bottom + 8) + 'px';
  const lista = f => { const n = norm(f).trim(); return LUGARES.map(([g, xs]) => { const v = xs.filter(x => !n || norm(x).includes(n)); return v.length ? `<div class="g"><span>${esc(g)}</span>${v.map(x => `<button type="button" data-d="${esc(x)}"${p.donde === x ? ' class="on"' : ''}>${esc(x)}</button>`).join('')}</div>` : ''; }).join(''); };
  z.innerHTML = `<form><input id="dondeq" maxlength="60" autocomplete="off" placeholder="Escribe tu ciudad, tu comunidad o tu país" value=""><button class="si">Vale</button></form><div class="l">${lista('')}</div>${p.donde ? '<button type="button" class="quita" data-d="">No decirlo</button>' : ''}`;
  document.body.appendChild(z); btn.setAttribute('aria-expanded', 'true');
  const elige = d => { z.remove(); btn.setAttribute('aria-expanded', 'false'); d = String(d || '').trim().slice(0, 60); if (d !== (p.donde || '')) cambiaPerfil({ donde: d }); };
  const ata = () => z.querySelectorAll('[data-d]').forEach(b => b.onclick = ev => { ev.stopPropagation(); elige(b.dataset.d); });
  ata(); z.onclick = ev => ev.stopPropagation();
  z.querySelector('#dondeq').oninput = ev => { z.querySelector('.l').innerHTML = lista(ev.target.value); ata(); };
  z.querySelector('form').onsubmit = ev => { ev.preventDefault(); const v = z.querySelector('#dondeq').value.trim(), b1 = z.querySelector('.l [data-d]'); elige(v ? (b1 && norm(b1.dataset.d) === norm(v) ? b1.dataset.d : v) : ''); };
  setTimeout(() => { const fuera = ev => { if (!z.isConnected) return document.removeEventListener('click', fuera); if (!z.contains(ev.target)) { z.remove(); btn.setAttribute('aria-expanded', 'false'); document.removeEventListener('click', fuera); } }; document.addEventListener('click', fuera); }, 0);
  if (innerWidth > 760) z.querySelector('#dondeq').focus();
}
// al volver: el siguiente hilo que te espera y el repaso de lo que añadiste la última vez (solo esas piezas)
function siguienteHilo(t) { try { const hechas = new Set(t.capas.map(c => c.q)), ult = t.capas[t.capas.length - 1]; const ps = t.grabado && E.LADOS[t.escenario] ? puertasEjemplo(t, []) : ((ult && ult.puertas) || []); return (ps || []).find(p => !hechas.has(p.q) && p.tipo !== 'prueba') || null; } catch (e) { return null; } }
function repasa(t, ids) { // «Repásalas»: siempre los huecos de lo último. Espera a que el visor esté montado y quieto, lanza la prueba con esas piezas y lo comprueba
  const b = document.getElementById('repasa'); if (b) b.disabled = true;
  let antes = '', intentos = 0;
  const sitio = () => ids.map(id => { const x = document.querySelector(`#visorE .esq-idea[data-id="${CSS.escape(id)}"]`); if (!x) return null; if (x.classList.contains('fuera')) return 'f'; const r = x.getBoundingClientRect(); return Math.round(r.left) + ',' + Math.round(r.top); });
  const lanza = () => {
    const api = VVisor.api(), V_ = api && api.prueba ? sitio() : null, ya = V_ && V_.every(Boolean) ? V_.join(';') : '';
    if (!ya || ya !== antes) { antes = ya; if (++intentos < 60) return setTimeout(lanza, 120); }
    if (!api || !api.prueba) { if (b) b.disabled = false; return; }
    try { api.prueba(true, { ids: ids.slice() }); } catch (e) {}
    setTimeout(() => { // si la prueba salió con otras piezas (visor sin filtro, o repintado a medias), se sale y se vuelve a intentar una vez
      const huecos = [...document.querySelectorAll('#visorE .esq-idea.hueco')].map(x => x.dataset.id);
      if (huecos.length && huecos.some(h => !ids.includes(h)) && !repasa.otra) { repasa.otra = true; try { api.prueba(false); } catch (e) {} antes = ''; intentos = 0; return setTimeout(lanza, 300); }
      repasa.otra = false; if (b) b.disabled = false;
    }, 250);
  };
  lanza();
}
function pintaTu() { // quién eres, a la vista y en una línea: tres botones y dónde vives. Cambia los hilos al momento (motor/hilos.js)
  let z = $('#tu'); if (!z) { z = document.createElement('div'); z.id = 'tu'; z.className = 'tu'; z.setAttribute('role', 'group'); z.setAttribute('aria-label', 'Quién eres, para que los hilos sean tuyos'); }
  const sitio = $('#abajo'); if (z.parentNode !== sitio) sitio.insertBefore(z, $('#puertas')); // marco 08-12: junto a los hilos que cambia
  const p = perfil(), n = p.nivel || nivelDe(p.estudia), otro = p.donde && !DONDE.includes(p.donde);
  z.innerHTML = `<span class="k">¿Tú?</span>${Object.keys(NIVEL).map(k => `<button data-niv="${k}" aria-pressed="${n === k}"${n === k ? ' class="on"' : ''}><span class="lg">${NIVEL[k][0]}</span><span class="ct">${NIVEL[k][2]}</span></button>`).join('')}<span class="donde"><span class="lg">Vivo en</span><button id="tudonde" class="dondeb${p.donde ? ' on' : ''}" aria-haspopup="listbox" aria-expanded="false" aria-label="Dónde vives">${p.donde ? esc(p.donde) : innerWidth > 760 ? 'dime dónde' : '¿dónde?'}</button></span>`;
  if (n === 'uni') { // «Universidad» pide qué estudias: un campo corto, y los hilos cambian al decirlo
    const yaE = p.estudia && !/^(la )?universidad$/i.test(p.estudia) ? p.estudia : '', f = document.createElement('form'); f.className = 'tuestudia';
    f.innerHTML = `<input id="tuestudia" maxlength="40" placeholder="¿qué estudias?" aria-label="Qué estudias" value="${esc(yaE)}">`; z.querySelector('[data-niv="uni"]').after(f);
    f.onsubmit = ev => { ev.preventDefault(); const v = $('#tuestudia').value.trim(); if (v !== yaE) cambiaPerfil({ nivel: 'uni', estudia: v || 'la universidad' }); };
    $('#tuestudia').onblur = () => f.requestSubmit ? f.requestSubmit() : f.onsubmit(new Event('submit'));
  }
  z.querySelectorAll('[data-niv]').forEach(b => b.onclick = () => { const k = b.dataset.niv, ya = n === k; cambiaPerfil({ nivel: ya ? '' : k, estudia: ya ? '' : NIVEL[k][1] }); if (!ya && k === 'uni') setTimeout(() => { const i = $('#tuestudia'); if (i) i.focus(); }, 30); });
  $('#tudonde').onclick = ev => { ev.stopPropagation(); abreDonde($('#tudonde')); };
}
// el nombre de un tema en las listas: su título o, en una semilla sin título, lo que trajiste (corto)
const nombreTema = t => { if (!t) return 'Tu tema'; if (t.titulo) return t.titulo; const x = String((t.semilla && t.semilla.texto) || '').replace(/\s+/g, ' ').trim(); const y = x ? (x.length > 60 ? x.slice(0, 58).replace(/\s+\S*$/, '') + '…' : x) : ''; return y ? (/^https?:/i.test(y) ? y : y.replace(/^([¿¡«"'(\s]*)(\S)/, (m, a, b) => a + b.toLocaleUpperCase('es'))) : 'Tu tema'; };
const nivelDe = e => { const s = norm(e); return !s.trim() ? '' : /(^|\s)(la )?eso\b|secundaria/.test(s) ? 'eso' : /bachiller|selectividad|pau\b|ebau/.test(s) ? 'bach' : /curiosidad|por gusto|nada/.test(s) ? 'cur' : 'uni'; };
function cambiaPerfil(c) { // se guarda en este dispositivo y los hilos cambian delante de ti
  ls.set('aa_perfil', JSON.stringify(Object.assign(perfil(), c))); pintaTu(); try { pintaInvita(); } catch (e) {}
  const z = $('#puertas'), antes = new Set([...z.querySelectorAll('.puerta')].map(b => b.textContent)); pintaPuertas();
  z.querySelectorAll('.puerta').forEach(b => { if (!antes.has(b.textContent)) { b.classList.add('brilla'); setTimeout(() => b.classList.remove('brilla'), 700); } }); // los hilos que cambian brillan medio segundo
  const p = perfil(); aviso(p.nivel || p.donde ? 'Tus hilos, pensados para ' + [p.nivel ? NIVEL[p.nivel][0].toLowerCase().replace(/^estudio /, 'quien estudia ').replace('por curiosidad', 'quien pregunta por curiosidad') : '', p.donde ? 'quien vive en ' + p.donde : ''].filter(Boolean).join(' y ') + '.' : 'Hilos sin perfil: los de siempre.');
}
function pintaHilo() {
  const t = tema(), h = $('#hilo'); if (!t) { h.innerHTML = ''; return; }
  const fila = (id, titulo, color, extra) => `<div class="cp${t.off[id] ? ' off' : ''}" style="--c:${color}"><button class="ojo" data-ojo="${id}" aria-label="Encender o apagar ${esc(titulo)}"></button><button class="vu" data-vuela="${id}" title="${esc(titulo)}">${esc(titulo)}</button>${extra || ''}</div>`;
  const vf = c => { const v = c.verificacion || {}; if (v.demo || v.grabada) return ''; if (v.error) return v.motivo === 'cupo' ? '<small>se comprueba mañana</small>' : '<small>sin comprobar</small>'; const n = (v.corregidos || []).length + (v.quitados || []).length; return `<small class="ok">✓ comprobado${n ? ' · ' + n + ' arreglos' : ''}</small>`; };
  h.innerHTML = t.capas.map(c => fila(c.id, c.titulo || c.q, colorDe(t, c.id), vf(c))).join('') + (t.mios.length || (t.lazos || []).length ? fila('mio', `Lo tuyo (${t.mios.length + (t.lazos || []).length})`, LUZ) : '');
  h.querySelectorAll('[data-ojo]').forEach(b => b.onclick = () => { const id = b.dataset.ojo; if (id === 'mio') return; t.off[id] = !t.off[id]; guarda(); b.parentNode.classList.toggle('off', !!t.off[id]); pintaTiempo(); filtra(); despeja(); });
  h.querySelectorAll('[data-vuela]').forEach(b => b.onclick = () => { const id = b.dataset.vuela; if (t.off[id]) { delete t.off[id]; guarda(); pintaHilo(); filtra(); } const c = t.capas.find(x => x.id === id); vista.vuela(c ? c.elementos : t.mios); });
  midePie();
}
const TIPO = { amplia: 'amplía', profundiza: 'profundiza', relaciona: 'relaciona', decide: 'tú decides', estudia: 'para estudiar', escapa: 'se te escapa', acercar: 'a tu mundo', cruzar: 'cruza', postura: 'la otra postura', despues: 'después', prueba: 'ponte a prueba' };
// los hilos de una semilla sin IA (motor/hilos.js): con tu perfil y lo que dijo Wikipedia, para que lo que traes no se quede vacío.
// Ninguno está grabado: tirar de ellos pide entrar, y al entrar crece la semilla.
function hilosSemilla(t) {
  const H = HI(); if (!H || typeof H.puertas !== 'function' || !t || !t.semilla) return [];
  try {
    const r = H.puertas(t, perfilH(t), []) || [], vistos = new Set(); // el motor lee la semilla tal cual (capas vacías, semilla.texto y wiki.frase)
    return r.filter(p => p && p.q && p.tipo !== 'prueba' && !vistos.has(p.q) && vistos.add(p.q)).slice(0, 3).map(p => Object.assign({}, p, { tuyo: true, semilla: true }));
  } catch (e) { console.warn('hilos', e); return []; }
}
function pintaPuertas() {
  const t = tema(), z = $('#puertas'); let ez = $('#entraz'); if (!ez) { ez = document.createElement('div'); ez.id = 'entraz'; ez.className = 'entraz'; z.before(ez); }
  ez.innerHTML = ''; if (!t) { z.innerHTML = ''; return; }
  let hsS = []; // los hilos de la semilla sin cuenta
  if (t.sinCuenta) { // traer sin muro: la semilla ya está; para que crezca, entra (lo escrito no se pierde)
    { const x = document.getElementById('visto'); if (x) x.classList.remove('on'); }
    z.classList.remove('franja'); $('#herr').innerHTML = '';
    if (codigo() && !t._recien) { // otra semilla de antes de entrar: ya con cuenta, crece al pedirlo
      z.innerHTML = `<div class="entra luego"><button class="si" id="ecrece">Que crezca</button></div>`;
      $('#ecrece').onclick = () => { delete t.sinCuenta; delete t._entra; guarda(t); pintaPuertas(); pregunta(t.semilla.texto); };
      return midePie();
    }
    const ent = t._recien ? null : (t._entra || true); hsS = ent ? hilosSemilla(t) : [];
    const pz = ent ? parecido(t) : null;
    z.innerHTML = '';
    ez.innerHTML = ent === 'luego' ? `<div class="entra luego"><button class="si" id="eentra">Entrar para que crezca</button></div>` : ent ? `<div class="entra${hsS.length ? ' conhilos' : ''}"><p><b>Para que crezca, entra.</b> <span class="lg">Buscamos de dónde viene, lo comprobamos y lo vemos crecer aquí mismo. </span><span class="pr">5 preguntas al día, gratis.</span></p>${pz ? `<p class="separece">Se parece a <button id="epar" data-ej="${esc(pz.id)}">${esc(pz.txt)} →</button><span class="pr">, que ya está compuesto: míralo mientras.</span></p>` : ''}<button class="si" id="eentra">Entrar<span class="lg"> y que crezca</span></button><button id="ealta" class="alta">Crear cuenta</button><button class="no" id="eno">Ahora no</button></div>` : '';
    if (ent) { $('#eentra').onclick = () => { pendiente = t.semilla.texto; abrePanel('Entra y tu semilla empieza a crecer. Lo que has traído se queda aquí.'); }; if ($('#ealta')) $('#ealta').onclick = () => { pendiente = t.semilla.texto; alta = true; abrePanel('Crea tu cuenta y tu semilla empieza a crecer: 5 preguntas al día, gratis.'); }; if ($('#epar')) $('#epar').onclick = () => ejemplo($('#epar').dataset.ej); const no = $('#eno'); if (no) no.onclick = () => { t._entra = 'luego'; pintaPuertas(); aviso('Se queda aquí, esperándote. Mientras, mira un ejemplo: no gastan nada.'); }; }
    if (!ent) return midePie(); // mientras nace la semilla, nada más
  }
  // una semilla con cuenta que no llegó a crecer (se cortó la conexión, recargaste o saliste de la app a medias): se puede volver a pedir
  if (!t.sinCuenta && t.semilla && !t.capas.length && !ocupado && codigo()) {
    z.classList.remove('franja');
    z.innerHTML = `<div class="entra luego"><button class="si" id="ecrece">Que crezca</button></div>`;
    $('#ecrece').onclick = () => pregunta(t.semilla.texto || t.titulo);
    return midePie();
  }
  let ult = t.capas[t.capas.length - 1], hechas = new Set(t.capas.map(c => c.q)), ps = ((ult && ult.puertas) || []).filter(p => (!p.demo || !t.capas.some(c => c.id === DEMO[p.demo].id)) && !hechas.has(p.q)).map(p => Object.assign({}, p));
  if (ps.length < 3 && !t.demo && E.LADOS[t.escenario] && t.capas.length) { const hs = hilosPara(t, null, null) || []; hs.filter(h => !ps.some(p => p.q === h.q)).slice(0, 3 - ps.length).forEach(h => ps.push(h)); }
  if (t.sinCuenta) ps = hsS; // la semilla sin cuenta: hilos del motor, sin IA
  if (t.grabado && E.LADOS[t.escenario]) ps = puertasEjemplo(t, ps); // lo grabado (ejemplos y lo que ya teníamos comprobado): sus puertas, según quién eres, calculadas al momento
  if (E.LADOS[t.escenario]) ps.splice(3); // tres hilos para seguir, cada uno con su porqué
  if (vista.extraPuertas && !t.demo) ps.unshift(...vista.extraPuertas(t));
  if (t.mios.length && !t.demo && (vista === VMapa || vista === VMuseo)) ps.push({ q: t.escenario === 'plan' ? '¿Qué te parece mi plan?' : '¿Qué te parece lo mío?', tipo: 'decide', pregunta: `Esto es lo que he puesto yo: ${t.mios.map(m => m.n).join(', ')}. Dime con criterio qué te parece respecto al tema, qué me falta y qué cambiarías. Pon tu propuesta como capa.` });
  const conVisor = vista === VArticula && !!window.Esquema && t.capas.length > 0; // con el visor, poner lo tuyo y unir se hacen en el propio esquema
  const hs = t.sinCuenta ? [] : vista.herramientas(t).filter(h => !conVisor || !['mio', 'conecta'].includes(h.id)).concat(!t.demo && t.capas.length ? [{ id: 'comparte', txt: t.compartida ? 'Tu noticia ↗' : 'Compartir', fn: () => comparte(t) }] : []);
  const arriba = vista === VArticula && innerWidth > 760, zh = $('#herr'); zh.innerHTML = '';
  const franja = E.LADOS[t.escenario] && ps.length, corto = p => { const x = String(p.porque || '').replace(/^Porque /i, '').split(/\.(?:\s|$)|[:;(—]|,\s/)[0].trim(); const y = (x.charAt(0).toUpperCase() + x.slice(1)).replace(/\bbachillerato\b/g, 'Bachillerato').replace(/\s+(y|e|o|de|del|la|el|en|que|con)$/i, ''); if (y.length <= 64) return y; const c = y.slice(0, 64), k = Math.max(c.lastIndexOf(', '), c.lastIndexOf(' y '), c.lastIndexOf(' que ')); return k > 24 ? c.slice(0, k) : c.replace(/\s+\S*$/, '').replace(/\s+(y|e|o|de|del|la|el|en|que|con|a|al|los|las)$/i, '') + '…'; };
  const rot = [], vistos_ = new Set(); ps.forEach((p, i) => { let r = corto(p); if (vistos_.has(r)) { const resto = String(p.porque || '').replace(/^(?:[^:,;.]|\.(?!\s|$))*(?:[:,;]|\.(?=\s|$))\s*(y\s+)?/, ''); const r2 = corto({ porque: resto }); if (r2) r = r2; } vistos_.add(r); rot[i] = r; }); // dos rótulos iguales no dicen nada: el segundo dice lo que sigue
  if (franja) { // si los porqués empiezan igual («Te falta…» en los tres), la etiqueta dice el tipo de hilo: «Para entenderlo», «Desde Valencia»…
    const pre = r => norm(r).trim().split(/\s+/).slice(0, 2).join(' '), cuenta = {}; rot.forEach(r => { const k = pre(r); cuenta[k] = (cuenta[k] || 0) + 1; });
    const usadas = new Set(rot.filter(r => cuenta[pre(r)] < 2));
    ps.forEach((p, i) => { if (!p.porque || cuenta[pre(rot[i])] < 2) return; let e = etiquetaHilo(p); if (!e || usadas.has(e)) { const r = rot[i].replace(/^\S+\s+\S+\s+/, ''); e = r.charAt(0).toUpperCase() + r.slice(1); } if (usadas.has(e)) e = rot[i]; usadas.add(e); rot[i] = e; });
  }
  z.classList.toggle('franja', !!franja);
  const t1 = ps.findIndex(p => p.tuyo); // «con tu cuenta» una sola vez: en la cabecera de la franja (y en el móvil, en el primero que la pide)
  z.innerHTML = (franja ? `<div class="sigue"><span>Sigue por aquí</span><b>Pensado para ti</b>${t1 >= 0 ? '<i class="cuenta">con tu cuenta</i>' : ''}</div>` : '') + ps.map((p, i) => `<button class="puerta ${p.tipo || ''}${p.porque ? ' conporque' : ''}${p.tuyo ? ' tuyo' : ''}${i === t1 ? ' tuyo1' : ''}" data-p="${i}" title="${esc(p.porque || '')}"><i>${franja && p.porque ? esc(rot[i]) : TIPO[p.tipo] || 'tira'}</i>${esc(p.q)}${p.porque && !franja ? `<small class="porque">${esc(p.porque)}</small>` : ''}</button>`).join('') + hs.map((h, i) => `<button class="bmio${modo && modo === h.id ? ' on' : ''}" data-h="${i}">${modo && modo === h.id ? (h.id === 'conecta' ? (primero ? 'Toca el otro…' : 'Toca el primero…') : 'Toca dónde…') : esc(h.txt)}</button>`).join('');
  if (arriba) z.querySelectorAll('[data-h]').forEach(b => zh.appendChild(b)); // en el esquema, tus herramientas van arriba, bajo el título
  z.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const p = ps[+b.dataset.p]; if (p.semilla) { pendiente = t.semilla.texto; return abrePanel(`Para tirar de «${p.q}», tu semilla tiene que crecer: entra (5 preguntas al día, gratis). Lo que has traído se queda aquí.`); } if (p.demo) return ponDemo(p.demo); if (p.grabada != null && t.grabado) return creceGrabado(t, p.grabada, p.q); if (p.tipo === 'prueba') return fichaPrueba(t, p); pregunta(p.pregunta || p.q, p.q); });
  [...z.querySelectorAll('[data-h]'), ...zh.querySelectorAll('[data-h]')].forEach(b => b.onclick = ev => {
    ev.stopPropagation(); const h = hs[+b.dataset.h]; if (h.fn) return h.fn();
    if (primero) { marca(primero.id, false); primero = null; }
    modo = modo === h.id ? null : h.id; pintaPuertas(); if (modo) aviso(h.ayuda);
  });
  midePie();
}
// los hilos de un ejemplo según quién eres: las opciones grabadas (crecen sin gastar) con su porqué honrado, ordenadas por tu perfil,
// y, si motor/hilos.js propone uno tuyo que no estaba grabado, ese también (ese sí necesita tu cuenta)
function etiquetaHilo(p) { // la etiqueta de un hilo por su tipo, para cuando todos los porqués empiezan igual
  const d = perfil().donde, para = String(p.para || ''), lado = p.anade && p.anade.lado;
  if (p.tipo === 'acercar' || para === 'pais') return d ? 'Desde ' + d : 'Más cerca de ti';
  if (para.startsWith('tema:')) return 'Se cruza con tus temas';
  if (p.tipo === 'cruzar') return 'Para compararlo';
  if (para === 'estudia' && p.tipo !== 'prueba') return 'Para estudiarlo';
  if (lado === 'abierto' && p.tipo !== 'despues') return 'Lo que no se sabe';
  return { escapa: 'Para entenderlo', amplia: 'Para entenderlo', profundiza: 'Lo que no se sabe', postura: 'La otra postura', despues: 'Lo que vino después', prueba: 'Para comprobarlo', estudia: 'Para estudiarlo', relaciona: 'Lo que se relaciona', decide: 'Tú decides' }[p.tipo] || '';
}
function puertasEjemplo(t, ps) {
  const H = HI(); // motor/hilos.js (pasada 2): las opciones grabadas dichas para tu perfil, con su índice «grabada» para crecer sin IA
  if (H && typeof H.puertas === 'function') { try {
    const P = perfilH(t); let r = H.puertas(t, P, historialDe(t));
    if (Array.isArray(r) && r.length) {
      r = r.slice(0, 3);
      // «por curiosidad»: en un ejemplo, el motor solo dice lo grabado; el hilo de asombro sale de sus reglas sobre el esquema (ese pide tu cuenta)
      if ((perfil().nivel || nivelDe(perfil().estudia)) === 'cur') { const a = (H.puertas(Object.assign({}, t, { grabado: '' }), P, historialDe(t)) || []).find(x => x.grabada == null && !r.some(y => y.q === x.q)); if (a) r = [a].concat(r.slice(0, 2)); }
      return r.map(p => p.grabada == null && t.demo ? Object.assign({}, p, { tuyo: true }) : p);
    } } catch (e) { console.warn('hilos', e); } }
  // sin el motor: las opciones grabadas con un porqué honrado, ordenadas por tu perfil
  const p = perfil(), n = p.nivel || nivelDe(p.estudia), esp = /^espa/i.test(p.donde || ''), lejos = p.donde && !esp;
  const et = { relaciona: esp ? 'Vives en España · también pasó aquí' : lejos ? 'Lo que pasó en la península' : 'En la península · también pasó aquí',
    estudia: n === 'eso' ? 'Para tu examen de la ESO' : n === 'bach' ? 'Para tu examen de Bachillerato' : n === 'uni' ? 'Lo que se pregunta en clase' : n === 'cur' ? 'Lo que cae en los exámenes' : 'Para quien estudia esto en Bachillerato', amplia: 'Lo que aún no has abierto' };
  const peso = x => x.tipo === 'estudia' ? (n === 'bach' || n === 'eso' ? 3 : n === 'cur' ? -1 : n === 'uni' ? .5 : 1) : x.tipo === 'relaciona' ? (esp ? 2.5 : lejos ? -.5 : 1.5) : (n === 'cur' || lejos ? 2 : 1);
  const out = ps.map((x, i) => Object.assign({}, x, { porque: et[x.tipo] || x.porque, _w: peso(x) - i * .01 }));
  const hs = n || p.donde ? (hilosPara(t, null, null) || []) : [];
  hs.forEach(h => { const P = palabrasDe(h.q), g = out.find(x => [...palabrasDe(x.q)].filter(w => P.has(w)).length >= 2); if (g) { g.porque = h.porque; g._w += 2; h._ya = true; } });
  out.sort((a, b) => b._w - a._w);
  // sin dos del mismo tipo mientras haya donde elegir: primero lo mejor de cada tipo; lo que se repite dice solo que aún no lo has abierto
  const vistos = new Set(), primeros = out.filter(x => !vistos.has(x.tipo) && vistos.add(x.tipo)), resto = out.filter(x => !primeros.includes(x));
  resto.forEach(x => { if (Object.values(et).includes(x.porque)) x.porque = et.amplia; });
  out.splice(0, out.length, ...primeros, ...resto);
  const tuyo = hs.find(h => !h._ya && /^Porque (estudias|vives)/.test(h.porque || '') && !out.some(x => x.q === h.q));
  const fin = tuyo ? out.slice(0, 2).concat([Object.assign({}, tuyo, { tuyo: true })]) : out.slice(0, 3), claves = new Set();
  fin.forEach(x => { const k = String(x.porque || '').split(/[,.:;]/)[0]; if (claves.has(k)) x.porque = et.amplia; claves.add(k); }); // dos rótulos iguales no dicen nada
  return fin;
}
function ponDemo(k) { const t = tema(); if (t.capas.some(c => c.id === DEMO[k].id)) return; t.capas.push(JSON.parse(JSON.stringify(DEMO[k]))); momento = null; guarda(); enciende(DEMO[k].id, DEMO[k].elementos); }

// ---------- el marco (rediseño 08-12-2026): la vista y «Ponte a prueba» se eligen arriba ----------
// Los botones de siempre del visor (.esq-formas) siguen dentro de él, escondidos: el selector los pulsa.
function pintaVista() {
  const cab = $('#cab'); let bv = $('#bvista'), bp = $('#bprueba'), mv = $('#mvista');
  if (!bv) {
    bv = document.createElement('button'); bv.id = 'bvista'; bv.className = 'bvista'; bv.setAttribute('aria-haspopup', 'true'); bv.setAttribute('aria-expanded', 'false'); bv.hidden = true;
    bp = document.createElement('button'); bp.id = 'bprueba'; bp.className = 'bprueba'; bp.hidden = true;
    mv = document.createElement('div'); mv.id = 'mvista'; mv.className = 'mvista'; mv.setAttribute('role', 'menu'); mv.setAttribute('aria-label', 'Ver el tema como');
    cab.append(bv, bp, mv);
    const cierra = () => { mv.classList.remove('on'); bv.setAttribute('aria-expanded', 'false'); };
    bv.onclick = ev => { ev.stopPropagation(); if (mv.classList.contains('on')) return cierra(); pintaMV(); mv.classList.add('on'); bv.setAttribute('aria-expanded', 'true'); const a = mv.querySelector('[aria-checked="true"]') || mv.querySelector('button'); if (a) a.focus({ preventScroll: true }); };
    bp.onclick = () => { const b = document.querySelector('#visorE .esq-formas [data-prueba]'); if (b) b.click(); };
    mv.addEventListener('keydown', ev => { if (ev.key === 'Escape') { cierra(); bv.focus(); } if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); const xs = [...mv.querySelectorAll('button')], i = xs.indexOf(document.activeElement); const n = xs[(i + (ev.key === 'ArrowDown' ? 1 : -1) + xs.length) % xs.length]; if (n) n.focus(); } });
    document.addEventListener('click', ev => { if (!ev.target.closest('#mvista')) cierra(); });
    pintaVista.cierra = cierra;
  }
  const nav = document.querySelector('#visorE:not([hidden]) .esq-formas'), bs = nav ? [...nav.querySelectorAll('.fs [data-f]')] : [], act = bs.find(b => b.classList.contains('on')), pr = nav && nav.querySelector('[data-prueba]'), enP = !!(pr && pr.classList.contains('on'));
  const hay = !!nav && nav.style.display !== 'none' && bs.length > 1;
  bv.hidden = bp.hidden = !hay; document.body.classList.toggle('con-vista', hay);
  if (!hay) { mv.classList.remove('on'); return; }
  const nom = (act ? act.textContent : '').trim() || (enP ? 'Esquema' : 'Ver como');
  bv.innerHTML = `<span>${esc(nom)}</span><i aria-hidden="true"></i>`; bv.setAttribute('aria-label', 'Ver como: ' + nom);
  bp.textContent = enP ? 'Salir de la prueba' : 'Ponte a prueba'; bp.classList.toggle('on', enP);
  function pintaMV() {
    const n2 = document.querySelector('#visorE:not([hidden]) .esq-formas'), xs = n2 ? [...n2.querySelectorAll('.fs [data-f]')] : [], p2 = n2 && n2.querySelector('[data-prueba]');
    mv.innerHTML = xs.map(b => `<button role="menuitemradio" aria-checked="${b.classList.contains('on')}" data-f="${esc(b.dataset.f)}">${esc(b.textContent.trim())}${b.title ? '<small>la suya</small>' : ''}</button>`).join('') + (p2 && innerWidth <= 760 ? `<div class="sep"></div><button class="pr" data-pr>${p2.classList.contains('on') ? 'Salir de la prueba' : 'Ponte a prueba'}</button>` : '');
    mv.querySelectorAll('[data-f]').forEach(x => x.onclick = ev => { ev.stopPropagation(); const r = document.querySelector(`#visorE .esq-formas [data-f="${CSS.escape(x.dataset.f)}"]`); pintaVista.cierra(); if (r) r.click(); });
    const xp = mv.querySelector('[data-pr]'); if (xp) xp.onclick = ev => { ev.stopPropagation(); pintaVista.cierra(); if (p2) p2.click(); };
  }
}
// la ficha en el móvil es una hoja: tocar su asa la sube a casi toda la pantalla, y otra vez la baja
document.addEventListener('click', ev => { if (innerWidth > 760) return; const f = ev.target.closest && ev.target.closest('#visorE .esq-ficha'); if (!f) return; const r = f.getBoundingClientRect(); if (ev.clientY - r.top < 26 && !ev.target.closest('button,a,input')) f.classList.toggle('alta'); });

// ---------- temas ----------
function pintaMenu() {
  const m = $('#menu');
  m.innerHTML = `<button class="nuevo" id="mmundo">Tu mundo</button>` + est.temas.map(t => `<button data-abre="${t.id}" class="${t.id === est.actual ? 'act' : ''}">${esc(nombreTema(t))} <small style="color:var(--gris);font:400 10px var(--dato)">${esc(t.sinCuenta ? 'tu semilla' : t.ejemplo ? 'ejemplo' : (NOMBRE_ESC[t.escenario] || ''))}</small></button>`).join('') + `<button class="nuevo" id="mnuevo">＋ Tema nuevo</button>` + (tema() ? `<button class="borra" id="mborra">Borrar «${esc(nombreTema(tema()))}»</button>` : '') + `<button class="borra" id="mperfil">Tu perfil${perfil().donde ? ': ' + esc(perfil().donde) : ''}${perfil().estudia ? ' · ' + esc(perfil().estudia) : ''}</button><button class="borra" id="mcuenta">${esc(codigo() ? 'Tu cuenta' : 'Entrar')}</button><button class="borra" id="mvieja">Tu mesa de antes</button>`;
  $('#mcuenta').onclick = () => { m.classList.remove('on'); $('#bcuenta').click(); };
  $('#mperfil').onclick = () => { m.classList.remove('on'); fichaPerfil(); };
  m.querySelectorAll('[data-abre]').forEach(b => b.onclick = () => { m.classList.remove('on'); abre(b.dataset.abre); });
  $('#mnuevo').onclick = $('#mmundo').onclick = () => { m.classList.remove('on'); muestraInicio(true); };
  $('#mvieja').onclick = () => { location.href = '../?vieja=1'; };
  const bo = $('#mborra'); if (bo) bo.onclick = () => {
    const t = tema(); if (!confirm(`¿Borrar «${t.titulo || 'este tema'}» y sus capas?`)) return;
    est.temas = est.temas.filter(x => x.id !== t.id); if (!t.demo) { borrados.push({ id: t.id, esc: 1, borrado: true, mod: Date.now() }); porSubir.add(t.id); }
    est.actual = null; guarda(null); sube(); m.classList.remove('on'); muestraInicio();
  };
}
$('#alogo').onclick = ev => { ev.preventDefault(); muestraInicio(true); }; // el logotipo lleva a Tu mundo
$('#ilogo').onclick = ev => ev.preventDefault(); // en Tu mundo ya estás
$('#btemas').onclick = ev => { ev.stopPropagation(); pintaMenu(); $('#menu').classList.toggle('on'); };
document.addEventListener('click', ev => { if (!ev.target.closest('#menu')) $('#menu').classList.remove('on'); });
function abre(id) {
  { const a = document.getElementById('aviso'); if (a) { a.classList.remove('on'); clearTimeout(aviso.t); } } // el aviso de un tema no se arrastra a otro
  est.actual = id; ls.set('aa_escenarios', JSON.stringify(est)); $('#inicio').classList.remove('on'); document.body.classList.remove('en-inicio'); cierraFicha(); momento = null; modo = null; primero = null;
  const t = tema(); ponVista(t); pintaCab(); pinta(); setTimeout(() => vista.vuela(todos(t)), 150);
  if (t && t.sinCuenta && t.wikiPend && !t.wiki) { t.wikiPend = 1; setTimeout(reintentaWiki, 800); } // Wikipedia no contestó la otra vez: se intenta de nuevo
  marca();
}
const CHIPS = [{ q: 'Constantinopla cayó el 29 de mayo de 1453', ej: 'ej-constantinopla' }, { q: '¿Por qué se perdió la Biblioteca de Alejandría?', ej: 'ej-alejandria' }, { q: '¿Tenemos libre albedrío?' }, { q: '¿Por qué importa Taiwán?' }, { q: '¿Nos quitará el trabajo la inteligencia artificial?' }, { q: 'Un fin de semana en Oporto' }];
function muestraInicio(volver) {
  $('#inicio').classList.add('on'); document.body.classList.add('en-inicio'); ponAmbiente(adivina($('#qini').value)); $('#aviso').classList.remove('on'); modo = null; primero = null; cierraFicha(); $('#vuelve').hidden = !(volver && tema());
  $('#chips').innerHTML = CHIPS.map((c, i) => `<button data-chip="${i}"><i>${c.ej ? 'ejemplo' : 'trae'}</i>${esc(c.q)}</button>`).join('');
  $('#chips').querySelectorAll('[data-chip]').forEach(b => b.onclick = () => { const c = CHIPS[+b.dataset.chip]; if (c.ej) { $('#inicio').classList.remove('on'); document.body.classList.remove('en-inicio'); return ejemplo(c.ej); } empieza(c.q); });
  pintaMundo(); pintaBolsillo(); marca();
  if (innerWidth > 760) setTimeout(() => $('#qini').focus({ preventScroll: true }), 100);
}
$('#vuelve').onclick = () => { $('#inicio').classList.remove('on'); document.body.classList.remove('en-inicio'); ponAmbiente(ambEf(tema())); marca(); };
// ---------- direcciones (auditoría 08-12-2026): Tu mundo (#mundo), cada ejemplo (?ej=…, se puede compartir) y cada tema tuyo (#t=…)
// tienen la suya; así funcionan atrás y adelante del navegador, los favoritos y recargar. ----------
let marcada = false;
function direccionDe() {
  if (document.body.classList.contains('en-inicio')) return location.pathname + '#mundo';
  const t = tema(); if (!t) return location.pathname + location.search + location.hash;
  if (t.ejemplo) { const ej = EJEMPLOS.find(x => x.id === t.id); if (ej) return location.pathname + '?ej=' + ej.contenido; }
  if (t.demo) return location.pathname;
  return location.pathname + '#t=' + encodeURIComponent(t.id);
}
function marca() {
  const enIni = document.body.classList.contains('en-inicio'), t = tema();
  document.title = !enIni && t && t.titulo ? t.titulo + ' · and also' : 'and also · otra manera de informarte';
  { const c = document.getElementById('canon'), ej = !enIni && t && t.ejemplo && EJEMPLOS.find(x => x.id === t.id); if (c) c.href = 'https://andalso.news/mesa/v2/' + (ej ? '?ej=' + ej.contenido : ''); } // cada ejemplo es su propia página para los buscadores
  const u = direccionDe(); if (u === location.pathname + location.search + location.hash) { marcada = true; return; }
  if (!marcada) history.replaceState({ aa: 1 }, '', u); else history.pushState({ aa: 1 }, '', u);
  marcada = true;
}
function vaA() { // abre lo que dice la dirección; false si no dice nada
  const h = location.hash, ej = new URLSearchParams(location.search).get('ej');
  if (h === '#mundo') { muestraInicio(!!tema()); return true; }
  if (h === '#bolsillo') { pintaBolsillo.destaca = Date.now(); muestraInicio(!!tema()); return true; } // desde mesa/guardar/ («Abrir mi bolsillo»)
  if (/^#t=/.test(h)) { const id = decodeURIComponent(h.slice(3)); if (est.temas.some(t => t.id === id && !t.borrado)) abre(id); else muestraInicio(); return true; }
  if (ej) { ejemplo(ej); return true; }
  return false;
}
addEventListener('popstate', () => { marcada = true; if (!vaA()) muestraInicio(); });
function abreDemo() { if (!est.temas.some(t => t.id === 'demo-cafe')) est.temas.unshift(temaDemo()); abre('demo-cafe'); }
// ---------- los ejemplos de la primera visita: grabados, sin gastar IA, y nacen igual que lo tuyo ----------
const EJEMPLOS = [ // solo de docs/contenido (verificado abriendo las fuentes, con lo que añade cada opción ya grabado)
  { id: 'ej-constantinopla-1453', contenido: 'constantinopla-1453', anio: 1453, k: 'Un hecho', txt: 'Constantinopla, 1453' },
  { id: 'ej-biblioteca-alejandria', contenido: 'biblioteca-alejandria', k: 'Una pregunta', txt: 'La Biblioteca de Alejandría' },
  { id: 'ej-libre-albedrio', contenido: 'libre-albedrio', k: 'Filosofía', txt: '¿Tenemos libre albedrío?' },
  { id: 'ej-roma-constantinopla', contenido: 'roma-constantinopla', k: 'Tu temario', txt: 'Roma y Bizancio' },
  { id: 'ej-guernica-1937', contenido: 'guernica-1937', anio: 1937, k: 'Una obra', txt: 'El Guernica' },
  { id: 'ej-ia-entender', contenido: 'ia-entender', k: 'La IA', txt: '¿Puede una IA entender?' },
  // Historia de España de 2.º de Bachillerato: con perfil de Bachillerato o universidad, salen primero
  { id: 'ej-desamortizacion-mendizabal', contenido: 'desamortizacion-mendizabal', anio: 1836, k: 'Un tema de estudio', txt: 'La desamortización de Mendizábal', temario: true },
  { id: 'ej-desastre-98', contenido: 'desastre-98', anio: 1898, k: 'Una pregunta de examen', txt: 'El desastre del 98', temario: true },
  { id: 'ej-constitucion-1978', contenido: 'constitucion-1978', anio: 1978, k: 'Un hecho', txt: 'La Constitución de 1978', temario: true }
];
const ejemplosEnOrden = () => { const n = perfil().nivel || nivelDe(perfil().estudia); return n === 'eso' || n === 'bach' || n === 'uni' ? EJEMPLOS.filter(x => x.temario).concat(EJEMPLOS.filter(x => !x.temario)) : EJEMPLOS; };
const grabados = new Map(), ahora = new Set(); // ahora: los ejemplos que has tocado en esta visita (al volver, «Te dejaste a medias»)
async function ejemplo(id, rapido) {
  const ej = EJEMPLOS.find(x => x.id === id || x.id.startsWith(id + '-') || x.contenido === id) || EJEMPLOS[0];
  if (!ej.contenido) return;
  // lo que hiciste en un ejemplo se guarda: al volver, se abre donde lo dejaste («Te dejaste a medias…»)
  const ya = est.temas.find(x => x.id === ej.id && x.demo && x.tocado && x.capas.length);
  est.temas = est.temas.filter(x => !(x.demo && x.ejemplo && !x.tocado) || x === ya);
  if (ya) { est.temas = [ya].concat(est.temas.filter(x => x !== ya)); return abre(ya.id); }
  let g = grabados.get(ej.id);
  if (!g) {
    const j = ej.contenido ? await cargaContenido(ej.contenido) : null;
    if (j) { try { g = deContenido(j); } catch (e) { g = null; } }
    if (!g) return aviso('Este ejemplo no ha cargado. Prueba otra vez en un momento.', false, 'abajo'); // nunca otro tema en su lugar (salía el café)
    grabados.set(ej.id, g);
  }
  const t = JSON.parse(JSON.stringify(g)); t.demo = true;
  est.temas = est.temas.filter(x => x.id !== t.id); est.temas.unshift(t);
  if (window.Esquema) { abre(t.id); guarda(t); return; } // con el visor: nace ya en su encuadre, sin «Comprobando…», y luego se transforma en su forma
  const capas = t.capas; t.capas = []; t._recien = true; abre(t.id);
  // sin visor: la misma coreografía que cuando traes algo tuyo, más deprisa: llega la semilla, nacen las piezas como borrador y se sellan
  const pasos = rapido ? [0, 50, 100] : [900, 2600, 4400];
  setTimeout(() => { if (tema() !== t) return; pintaCab(); capas.forEach(c => { c.comprobando = true; t.capas.push(c); }); delete t._recien; pinta(capas[0].id); }, pasos[0]);
  setTimeout(() => { if (tema() !== t) return; capas.forEach(c => delete c.comprobando); VArticula.sella(capas[0].id); pinta(); ls.set('aa_escenarios', JSON.stringify(est)); }, pasos[1]);
}
function pintaInvita() {
  const t = tema(), z = $('#invita'), ver = !!(t && (t.demo || t.sinCuenta));
  z.hidden = !ver; $('#q').placeholder = ver ? 'Trae lo que te interese: un hecho, una pregunta, un enlace, un tema…' : 'Pregunta algo y mira cómo crece…'; $('#enviar').textContent = ver ? 'Traer' : 'Preguntar';
  if (!ver) return midePie();
  if (z.previousElementSibling !== $('#pide')) $('#pide').after(z); // los ejemplos, una línea discreta debajo del campo de traer
  z.innerHTML = `<span class="lema">Otros ejemplos:</span>` + ejemplosEnOrden().filter(x => x.id !== t.id).map(x => `<button data-ej="${x.id}" title="${esc(x.k)}">${esc(x.txt)}</button>`).join('<span class="pt">·</span>');
  z.querySelectorAll('[data-ej]').forEach(b => b.onclick = () => ejemplo(b.dataset.ej));
  midePie();
}
// lo que traes se reconoce sin IA (motor/empezar.js): lo que afirma algo nace como HECHO; una pregunta o una duda, como PREGUNTA
const SEPARAR = ['articulo', 'titular', 'mensaje', 'captura', 'cita', 'comentario', 'fichaje'];
function reconoce(q) { try { const me = (window.andalsoMotor || {}).empezar; return me && me.reconoce ? me.reconoce({ texto: q }) : null; } catch (e) { return null; } }
// ENGANCHE para motor/articular.js (otro carril): si está cargado y da reconoce(texto) → { escenario: 'hecho'|'pregunta'|…, forma, tipo }, manda él.
// Si no, lo de aquí: reconoce de motor/empezar.js para la puerta y una forma provisional de mesa/v2/motor.js.
function escenarioDe(q) {
  const AR = (window.andalsoMotor || {}).articular;
  if (AR && typeof AR.reconoce === 'function') { try { const r = AR.reconoce(q), f = r && AR_FORMA[r.tipo]; if (r && r.escenario) return { escenario: r.escenario, forma: r.forma || '', tipo: r.tipo || '' }; if (f && E.FORMAS[f] && !/^https?:\/\//.test(q.trim())) return { escenario: E.FORMAS[f].esc, forma: f, tipo: (reconoce(q) || {}).tipo || r.tipo }; } catch (e) {} }
  const rc = reconoce(q) || { puerta: 'desgranar', tipo: /\?\s*$|^¿/.test(q) ? 'pregunta' : 'tema', duda: false };
  let escenario = '';
  if (rc.puerta === 'separar') escenario = 'hecho';
  else if (rc.tipo === 'pregunta' || rc.tipo === 'duda' || rc.tipo === 'idea') escenario = 'pregunta';
  else if (rc.tipo === 'tema' && rc.duda) escenario = 'hecho'; // un dato escueto con verbo: «Constantinopla cayó en 1453»
  else if (rc.tipo === 'tema' || rc.tipo === 'obra') escenario = 'pregunta'; // un tema suelto («Bizancio») se articula como lo que se sabe y lo que no
  if (!escenario) return { escenario: '', tipo: rc.tipo };
  let forma = E.reconoceForma ? E.reconoceForma(q, escenario) : '';
  if (forma && E.FORMAS[forma] && E.FORMAS[forma].esc !== escenario) escenario = E.FORMAS[forma].esc;
  return { escenario, forma, tipo: rc.tipo };
}
// la semilla sin cuenta, con algo que leer: la primera frase del resumen de es.wikipedia.org (API pública, gratis, sin IA).
// Solo se manda lo escrito si es corto (≤120) y no es un enlace ni lleva @; si Wikipedia no da nada, se queda la semilla de siempre.
const WIKI = 'https://es.wikipedia.org';
function primeraFrase(x) {
  x = String(x || '').replace(/\s+/g, ' ').trim(); const re = /[.!?](?=\s+[A-ZÁÉÍÓÚÑ¿¡«"(])/g; let m;
  while ((m = re.exec(x))) { const antes = x.slice(0, m.index); if (antes.length < 30 || /(?:^|\s)(?:[A-Za-z]|a\. ?C|d\. ?C|aprox|etc|núm|art|siglo|s|Sr|Sra|Dr)$/.test(antes)) continue; return x.slice(0, m.index + 1); }
  return x.length <= 320 ? x : x.slice(0, 300).replace(/\s\S*$/, '') + '…';
}
async function buscaWiki(q) {
  const lim1 = (u, ms) => { const c = new AbortController(), tt = setTimeout(() => c.abort(), ms || 5000); return fetch(u, { signal: c.signal }).finally(() => clearTimeout(tt)); };
  const lim = async u => { // si Wikipedia dice «demasiadas peticiones» (429), falla o se cae la red, otra vez a los 1,5 s; si vuelve a fallar, nada (la semilla honesta)
    try { const r = await lim1(u); if (r.ok || (r.status !== 429 && r.status < 500)) return r; } catch (e) {}
    await new Promise(ok => setTimeout(ok, 1500));
    try { return await lim1(u); } catch (e) { return { ok: false, status: 0, json: async () => null }; }
  };
  const limpio = q.replace(/[¿?¡!«»"]/g, ' ').replace(/\s+/g, ' ').trim(); if (!limpio) return null;
  const r = await lim(`${WIKI}/w/api.php?action=query&list=search&srlimit=1&srprop=&format=json&formatversion=2&origin=*&srsearch=` + encodeURIComponent(limpio));
  const caida = x => !x.ok && (x.status === 429 || x.status >= 500 || !x.status); // Wikipedia no contesta ahora (no es que no haya nada): se reintenta más tarde
  if (caida(r)) return { fallo: true };
  if (!r.ok) return null; const j = await r.json(), hit = j && j.query && j.query.search && j.query.search[0]; if (!hit || !hit.title) return null;
  const tit = String(hit.title), rs = await lim(`${WIKI}/api/rest_v1/page/summary/` + encodeURIComponent(tit.replace(/ /g, '_')));
  let texto = '', url = '';
  if (rs.ok) { const sm = await rs.json(); if (sm.type === 'disambiguation') return null; texto = sm.extract || ''; url = sm.content_urls && sm.content_urls.desktop && sm.content_urls.desktop.page || ''; }
  else { const A = (window.andalsoMotor || {}).articular; if (A && A.wikipedia) { try { const w = await A.wikipedia({ max: 1 })(tit); const a = Array.isArray(w) ? w[0] : null; if (a) { texto = a.texto; url = a.url; } } catch (e) {} } if (!texto && caida(rs)) return { fallo: true }; }
  url = urlSegura(url || `${WIKI}/wiki/` + encodeURIComponent(tit.replace(/ /g, '_'))); if (!url || new URL(url).hostname !== 'es.wikipedia.org') return null;
  const frase = primeraFrase(texto); if (!frase || frase.length < 20) return null;
  const P = palabrasDe(q), W = palabrasDe(tit + ' ' + frase); if (P.size && ![...P].some(w => W.has(w))) return null; // nada que ver con lo que trajiste: mejor no decir nada
  return { frase, titulo: tit, url };
}
// los años de un texto (1000–2029)
const aniosDe = x => (String(x || '').match(/\b(1[0-9]{3}|20[0-2][0-9])\b/g) || []).map(Number);
function parecido(t) { // «Se parece a…»: un ejemplo grabado que comparte palabras y época con lo que trajiste
  const txt = [t.semilla && t.semilla.texto, t.wiki && t.wiki.titulo, t.wiki && t.wiki.frase].filter(Boolean).join(' '), P = palabrasDe(txt);
  // los años: los de lo que escribiste mandan; si no hay, los de Wikipedia
  const suyos = aniosDe(t.semilla && t.semilla.texto), anios = suyos.length ? suyos : aniosDe(t.wiki && (t.wiki.titulo + ' ' + t.wiki.frase));
  let mejor = null;
  for (const ej of EJEMPLOS) {
    const G = palabrasDe(ej.txt + ' ' + ej.contenido.replace(/-/g, ' ')); ['puede', 'tenemos', 'entender'].forEach(w => G.delete(w));
    const ya = ej.anio, comun = [...G].filter(w => !/^\d+$/.test(w) && P.has(w)).length;
    if (ya != null && anios.length) { const d = Math.min(...anios.map(a => Math.abs(a - ya))); if (d > 25) continue; } // Cádiz 1812 no se parece a la Constitución de 1978
    const cerca = ya != null && anios.some(a => Math.abs(a - ya) <= (comun ? 25 : 10)) ? 1 : 0; // solo por la época, muy cerca (la guerra de Cuba de 1895 y el 98)
    if (!comun || (comun < 2 && !cerca)) continue; // una palabra suelta no basta («Constitución»), ni la época sola (Chernóbil no se parece a 1978)
    const s = comun * 2 + cerca; if (!mejor || s > mejor.s) mejor = { s, ej };
  }
  return mejor && mejor.ej;
}
// si Wikipedia no contesta (429, caída, sin red), se reintenta al volver a la pestaña o a los 20 s; mientras, la semilla enseña sus huecos con nombre
const wikiVa = new Set(); let wikiT = null;
async function semillaWiki(t, q) {
  if (q.length > 120 || /https?:\/\/|www\.|@/i.test(q)) return; // nunca textos largos ni enlaces a un tercero
  if (wikiVa.has(t.id)) return; wikiVa.add(t.id); clearTimeout(wikiT);
  let w = null; try { w = await buscaWiki(q); } catch (e) { w = { fallo: true }; }
  wikiVa.delete(t.id);
  if (!est.temas.includes(t) || !t.sinCuenta) return;
  if (w && w.fallo) {
    t.wikiPend = (t.wikiPend || 0) + 1; guarda(t); if (tema() === t) pinta();
    if (t.wikiPend <= 6) wikiT = setTimeout(() => { if (tema() === t && t.wikiPend && !t.wiki) semillaWiki(t, q); }, 20000);
    return;
  }
  const pend = !!t.wikiPend; delete t.wikiPend;
  if (!w) { if (pend) { guarda(t); if (tema() === t) pinta(); } return; }
  t.wiki = w; guarda(t); if (tema() === t) { pinta(); pintaPuertas(); }
}
const reintentaWiki = () => { const t = tema(); if (t && t.sinCuenta && t.wikiPend && !t.wiki && t.semilla) semillaWiki(t, t.semilla.texto); };
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reintentaWiki(); });
const esPregunta = q => /[?¿]/.test(q) || /^\s*(qu[eé]|por\s*qu[eé]|c[oó]mo|cu[aá]ndo|d[oó]nde|qui[eé]n(es)?|cu[aá]l(es)?|cu[aá]nt[oa]s?|para\s+qu[eé])(?![a-záéíóúñü])/i.test(q);
async function empieza(q) {
  q = String(q || '').trim(); if (!q) return;
  const ej = ejemploPara(q); if (ej) { const tt = tema(); if (tt && tt.id === ej.id) { aviso('Ya estás en «' + esc(ej.txt) + '».'); return; } return ejemplo(ej.id); }
  const g = await grabadoPara(q).catch(() => null);
  if (g) { // ya lo teníamos compuesto y comprobado: se abre como tema tuyo, sin gastar ninguna pregunta
    const t = deContenido(g); Object.assign(t, { id: 'e' + nid(), demo: false, ejemplo: false, creado: Date.now(), mod: Date.now() });
    est.temas = est.temas.filter(x => !(x.demo && x.ejemplo && !x.tocado)); est.temas.unshift(t);
    if (window.Esquema) { abre(t.id); guarda(t); aviso('Esto ya lo teníamos comprobado: no gasta ninguna de tus preguntas.'); return; }
    const capas = t.capas; t.capas = []; t._recien = true; abre(t.id);
    setTimeout(() => { capas.forEach(c => { c.comprobando = true; t.capas.push(c); }); delete t._recien; pinta(capas[0].id); }, 700);
    setTimeout(() => { capas.forEach(c => delete c.comprobando); VArticula.sella(capas[0].id); pinta(); guarda(t); aviso('Esto ya lo teníamos comprobado: no gasta ninguna de tus preguntas.'); }, 2200);
    return;
  }
  if (!codigo()) { // sin cuenta no hay muro: nace la semilla con lo que has escrito y después se ofrece entrar para que crezca
    let r = escenarioDe(q), rotulo = '';
    // sin IA no se decide que es una pregunta si no lo parece («La desamortización de Mendizábal» es un tema): sin saberlo, «Un tema»
    if ((r.escenario || 'pregunta') === 'pregunta' && !esPregunta(q)) { const f = E.reconoceForma ? E.reconoceForma(q, 'hecho') : ''; r = { escenario: 'hecho', forma: f && E.FORMAS[f] && E.FORMAS[f].esc === 'hecho' ? f : '', tipo: 'tema' }; rotulo = 'Un tema'; }
    const t = temaNuevo({ ambiente: (E.FORMAS[r.forma] || {}).amb || adivina(q), escenario: r.escenario || 'pregunta', forma: r.forma || '', semilla: { texto: q.slice(0, 600), tipo: r.tipo, rotulo }, sinCuenta: true, _recien: true, toque: Date.now() });
    est.temas = est.temas.filter(x => !(x.demo && x.ejemplo && !x.tocado) && !(x.sinCuenta && !x.capas.length && x.semilla && norm(x.semilla.texto) === norm(q))); est.temas.unshift(t); pendiente = q; abre(t.id); guarda(t); // cada cosa que traes es un tema propio: solo se sustituye si es lo mismo
    semillaWiki(t, q);
    setTimeout(() => { if (tema() !== t || !t.sinCuenta) return; delete t._recien; t._entra = true; pinta(); pintaPuertas(); }, 1400);
    return;
  }
  if (ocupado) { aviso('Espera un momento: todavía está creciendo lo anterior. Cuando termine, tráelo otra vez.'); $('#q').value = q; return; } // no nace un tema que no puede crecer
  const r = escenarioDe(q), t = temaNuevo({ ambiente: (E.FORMAS[r.forma] || {}).amb || adivina(q), escenario: r.escenario, forma: r.forma || '', semilla: { texto: q.slice(0, 600), tipo: r.tipo }, _recien: true, toque: Date.now() });
  est.temas.unshift(t); abre(t.id); $('#tit').textContent = r.escenario ? '' : q; pregunta(q);
}
$('#fini').onsubmit = ev => { ev.preventDefault(); const q = $('#qini').value; if (!q.trim()) return; $('#qini').value = ''; $('#inicio').classList.remove('on'); document.body.classList.remove('en-inicio'); empieza(q); };
$('#q').addEventListener('focus', () => { if (innerWidth <= 760) $('#aviso').classList.remove('on'); }); // en el móvil el aviso va sobre el campo: al escribir, se aparta
$('#pide').onsubmit = ev => { ev.preventDefault(); const q = $('#q').value.trim(); if (!q) return; const t = tema(); if (codigo() || (t && (t.demo || t.sinCuenta))) $('#q').value = ''; if (t && (t.demo || t.sinCuenta)) return empieza(q); pregunta(q); };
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
  const z = $('#mundo'), ts = est.temas.filter(t => !t.ejemplo && (t.capas.length || t.mios.length));
  $('#inicio').classList.toggle('con-mundo', ts.length > 0); z.classList.toggle('on', ts.length > 0);
  $('#inicio h1').textContent = ts.length ? 'Tu mundo' : 'Trae algo que te interese.';
  $('#inicio p').textContent = ts.length ? 'Tus temas, unidos por lo que comparten. Abre uno o empieza otro.' : 'Un hecho, una pregunta, un enlace o un tema. Crece delante de ti y lo compones tú.';
  pintaEspera(ts.concat(est.temas.filter(t => t.ejemplo && t.tocado && t.capas.length))); // también los ejemplos que dejaste a medias
  z.innerHTML = ''; if (!ts.length) return;
  const W = z.clientWidth || 900, H = z.clientHeight || 400, ns = ts.map(t => ({ t, id: t.id, r: 10 + Math.min(14, (t.capas.length + t.mios.length) * 2.5) })), ls_ = [];
  for (let i = 0; i < ns.length; i++) for (let j = i + 1; j < ns.length; j++) { const c = comparten(ns[i].t, ns[j].t); if (c) ls_.push({ source: ns[i].id, target: ns[j].id, c }); }
  const svg = d3.select(z).append('svg').attr('viewBox', `${-W / 2} ${-H / 2} ${W} ${H}`);
  const li = svg.selectAll('line').data(ls_).join('line'), lt = svg.selectAll('text.lt').data(ls_).join('text').attr('class', 'lt').text(d => d.c);
  const g = svg.selectAll('g.tm').data(ns).join('g').attr('class', 'tm').style('--c', d => COLOR_ESC[d.t.escenario] || '#F2B544').style('cursor', 'pointer').on('click', (ev, d) => abre(d.id));
  g.append('circle').attr('r', d => d.r); g.append('text').attr('y', d => d.r + 18).text(d => nombreTema(d.t)); g.append('text').attr('class', 's').attr('y', d => d.r + 31).text(d => `${NOMBRE_ESC[d.t.escenario] || 'mapa'} · ${d.t.capas.length} capa${d.t.capas.length === 1 ? '' : 's'}`);
  d3.forceSimulation(ns).force('l', d3.forceLink(ls_).id(d => d.id).distance(170)).force('c', d3.forceManyBody().strength(-500)).force('x', d3.forceX(0).strength(.06)).force('y', d3.forceY(0).strength(.12)).force('k', d3.forceCollide(d => d.r + 60))
    .on('tick', () => { ns.forEach(d => { d.x = Math.max(-W / 2 + 70, Math.min(W / 2 - 70, d.x)); d.y = Math.max(-H / 2 + 30, Math.min(H / 2 - 50, d.y)); }); li.attr('x1', d => d.source.x).attr('y1', d => d.source.y).attr('x2', d => d.target.x).attr('y2', d => d.target.y); lt.attr('x', d => (d.source.x + d.target.x) / 2).attr('y', d => (d.source.y + d.target.y) / 2 - 5); g.attr('transform', d => `translate(${d.x},${d.y})`); });
}
// Bolsillo: lo que guardas con la extensión, el botón de compartir del móvil o mesa/guardar/. Sin cuenta queda en este navegador
// (aa_bolsillo, local:true); con cuenta se sube y se lee del servidor (auditoría 08-12-2026: antes solo lo veía la mesa antigua).
async function pintaBolsillo() {
  const destaca = Date.now() - (pintaBolsillo.destaca || 0) < 8000; // los primeros segundos tras «Abrir mi bolsillo», aunque Tu mundo se repinte
  const z = $('#bolsi'); z.innerHTML = ''; let locales = [];
  try { locales = JSON.parse(ls.get('aa_bolsillo') || '[]').filter(x => x && x.local); } catch (e) {}
  if (codigo() && locales.length && !pintaBolsillo.sube) { // lo guardado sin cuenta sube a tu bolsillo (una sola vez a la vez)
    pintaBolsillo.sube = true; const quedan = [];
    for (const x of locales.slice(0, 30)) { try { const r = await fetch(API + '/bolsillo', { method: 'POST', headers: { 'content-type': 'application/json', 'x-andalso-codigo': codigo() }, body: JSON.stringify({ t: x.t || '', url: x.url || '', titulo: x.titulo || '', via: x.via || 'local' }) }); const j = await r.json().catch(() => ({})); if (!j.ok) quedan.push(x); } catch (e) { quedan.push(x); } }
    ls.set('aa_bolsillo', JSON.stringify(quedan)); locales = quedan; pintaBolsillo.sube = false;
  }
  let l = locales;
  if (codigo()) { try { const r = await fetch(API + '/bolsillo', { headers: { 'x-andalso-codigo': codigo() } }); if (r.ok) l = ((await r.json()).recortes || []).concat(locales); } catch (e) {} }
  l = l.slice(0, destaca ? 8 : 4);
  if (!l.length) { if (destaca) z.innerHTML = '<p class="bvacio">Tu bolsillo está vacío. Guarda cosas con la extensión de Chrome o con «Compartir» en el móvil, y aparecerán aquí.</p>'; return; }
  z.innerHTML = (destaca ? '<p class="btit">Tu bolsillo</p>' : '') + l.map((x, i) => `<button data-b="${i}" title="${esc(x.titulo || x.t || '')}">De tu bolsillo: ${esc((x.titulo || x.t || x.url || '').slice(0, 60))}</button>`).join('');
  z.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const x = l[+b.dataset.b]; empieza(`Esto me lo guardé${x.de ? ' de ' + x.de : ''}: «${x.titulo || ''}» ${x.t ? '— «' + x.t.slice(0, 400) + '»' : ''} ${urlSegura(x.url || '')}. Despiézamelo y enséñamelo.`); });
  if (destaca) z.scrollIntoView({ block: 'center', behavior: 'smooth' });
}

// ---------- Tu noticia: el escenario se convierte en pieza para compartir (sin gastar IA) ----------
const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
function noticiaDe(t) {
  const fuentes = [], cita = u => { u = urlSegura(u || ''); if (!u) return []; let f = fuentes.find(x => x.u === u); if (!f) { f = { n: fuentes.length + 1, u, t: host(u) }; fuentes.push(f); } return [f.n]; };
  const corta = (x, n) => String(x || '').replace(/\s+/g, ' ').trim().slice(0, n);
  const P = todos(t), nombre = id => (P.find(e => e.id === id) || {}).n || id;
  const apartados = t.capas.filter(c => !t.off[c.id]).map(c => ({ titulo: corta(c.titulo, 80), parrafos: [c.resumen ? { texto: corta(c.resumen, 400), citas: [] } : null].concat(c.elementos.filter(e => !e.especulativo && e.rol !== 'propuesta').map(e => ({ texto: corta(`${e.n}${e.pos ? ' (' + e.pos + ')' : e.a ? ' (' + e.a + ')' : ''}. ${e.t ? e.t + '. ' : ''}${e.d || ''}`, 600), citas: cita(e.fuente) }))).filter(Boolean) })).filter(a => a.parrafos.length);
  const mio = [];
  if (t.mios.length) mio.push({ texto: corta('He puesto: ' + t.mios.map(m => m.n).join(', ') + '.', 600), citas: [] });
  if ((t.lazos || []).length) mio.push({ texto: corta('Mis relaciones: ' + t.lazos.map(l => `${nombre(l.de)} ${l.tipo || '—'} ${nombre(l.a)}${l.porque ? ' (' + l.porque + ')' : ''}`).join('; ') + '.', 800), citas: [] });
  if (t.escenario === 'campo' && Object.keys(t.pos || {}).length) mio.push({ texto: 'El once lo he colocado yo' + (t.formacion ? ', en ' + t.formacion : '') + '.', citas: [] });
  if (mio.length) apartados.push({ titulo: 'Lo que he puesto yo', parrafos: mio });
  const nosabe = P.filter(e => e.especulativo || e.leyenda || e.rol === 'propuesta').slice(0, 8).map(e => corta(`${e.n}: ${e.t || e.d || ''}${e.leyenda ? ' (en parte leyenda)' : ' (hipótesis o propuesta)'}`, 240));
  const n = { titular: corta(t.titulo || 'Mi tema', 140), entradilla: corta(t.sub || '', 300), apartados, fuentes, nosabe };
  while (JSON.stringify(n).length > 55000 && n.apartados.some(a => a.parrafos.length > 2)) n.apartados.forEach(a => { if (a.parrafos.length > 2) a.parrafos.pop(); });
  return n;
}
// el cartel: 1200 × 630, el título a la izquierda y el escenario dibujado a la derecha
async function cartel(t) {
  try { await document.fonts.ready; } catch (e) {}
  const W = 1200, H = 630, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
  x.fillStyle = '#0B0D12'; x.fillRect(0, 0, W, H);
  const zona = { x0: 470, y0: 50, x1: 1160, y1: 580 }, P = todos(t).filter(e => !t.off[e.capa]);
  const brillo = (px, py, r, c) => { x.save(); x.shadowColor = c; x.shadowBlur = 16; x.fillStyle = c; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); x.restore(); };
  const rot = (s, px, py, tam, col, alin) => { x.font = `600 ${tam}px 'Instrument Sans', sans-serif`; x.textAlign = alin || 'left'; x.lineWidth = 4; x.strokeStyle = '#0B0D12'; x.strokeText(s, px, py); x.fillStyle = col || '#F2EEE6'; x.fillText(s, px, py); };
  const puestos = [], ponRot = (s, px, py, tam) => { // pone el rótulo a la derecha o a la izquierda si cabe; si no, lo deja
    x.font = `600 ${tam}px 'Instrument Sans', sans-serif`; const w = x.measureText(s).width;
    for (const [lx, al] of [[px + 11, 'left'], [px - 11, 'right']]) { const l = al === 'left' ? lx : lx - w, R = { l: l - 3, r: l + w + 3, t: py - tam, b: py + 5 }; if (R.l < zona.x0 - 30 || R.r > W - 12 || R.t < 8 || R.b > H - 8 || puestos.some(q => !(R.r < q.l || R.l > q.r || R.b < q.t || R.t > q.b))) continue; puestos.push(R); rot(s, lx, py, tam, '#F2EEE6', al); return; } };
  const encaja = pts => { const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), d = Math.max(...ys), k = Math.min((zona.x1 - zona.x0) / Math.max(b - a, 1e-6), (zona.y1 - zona.y0) / Math.max(d - c, 1e-6)) * .82; return p => [(zona.x0 + zona.x1) / 2 + (p[0] - (a + b) / 2) * k, (zona.y0 + zona.y1) / 2 + (p[1] - (c + d) / 2) * k]; };
  const esc_ = t.escenario || 'mapa';
  if ((esc_ === 'mapa' || esc_ === 'plan') && P.length) {
    const fc = { type: 'MultiPoint', coordinates: P.map(e => [e.lon, e.lat]) }, pr = d3.geoMercator().fitExtent([[zona.x0 + 40, zona.y0 + 40], [zona.x1 - 40, zona.y1 - 40]], fc), path = d3.geoPath(pr, x);
    const anchoKm = d3.geoDistance(...(() => { const b = d3.geoBounds(fc); return [b[0], b[1]]; })()) * 6371;
    if (mundoGeo && anchoKm > 300) { x.save(); x.beginPath(); x.rect(zona.x0 - 20, 0, W, H); x.clip(); x.beginPath(); path(topojson.feature(mundoGeo, mundoGeo.objects.countries)); x.fillStyle = '#15181E'; x.fill(); x.strokeStyle = '#262A33'; x.lineWidth = .8; x.stroke(); x.restore(); }
    const porId = new Map(P.map(e => [e.id, e]));
    enlacesDe(t).forEach(r => { const a = porId.get(r.de), b = porId.get(r.a); if (!a || !b) return; x.beginPath(); path({ type: 'LineString', coordinates: [[a.lon, a.lat], [b.lon, b.lat]] }); x.strokeStyle = r.mio ? LUZ : colorDe(t, r.capa); x.lineWidth = 2.2; x.globalAlpha = .85; x.stroke(); x.globalAlpha = 1; });
    if (!(mundoGeo && anchoKm > 300)) { x.fillStyle = 'rgba(255,255,255,.05)'; for (let gx = zona.x0; gx < W; gx += 28) for (let gy = 14; gy < H; gy += 28) x.fillRect(gx, gy, 1.5, 1.5); } // ciudad: retícula discreta en vez de países
    P.forEach(e => { const [px, py] = pr([e.lon, e.lat]); brillo(px, py, 6, colorDe(t, e.capa)); puestos.push({ l: px - 7, r: px + 7, t: py - 7, b: py + 7 }); });
    [...P].reverse().forEach(e => { const [px, py] = pr([e.lon, e.lat]); ponRot(e.n, px, py + 5, 15); });
  } else if (esc_ === 'campo') {
    const cx0 = 520, cy0 = 95, cw = 620, ch = 402; x.fillStyle = '#0F1914'; x.fillRect(cx0, cy0, cw, ch); x.strokeStyle = 'rgba(255,255,255,.22)'; x.lineWidth = 1.5; x.strokeRect(cx0, cy0, cw, ch); x.beginPath(); x.moveTo(cx0 + cw / 2, cy0); x.lineTo(cx0 + cw / 2, cy0 + ch); x.stroke(); x.beginPath(); x.arc(cx0 + cw / 2, cy0 + ch / 2, 54, 0, 7); x.stroke(); x.strokeRect(cx0, cy0 + ch * .2, cw * .157, ch * .6); x.strokeRect(cx0 + cw * .843, cy0 + ch * .2, cw * .157, ch * .6);
    P.forEach(e => { const p = e.capa === 'mio' ? [e.x, e.y] : (t.pos[e.id] && !t.pos[e.id].banco ? [t.pos[e.id].x, t.pos[e.id].y] : (e.px != null && e.rol !== 'suplente' && !(t.pos[e.id] || {}).banco ? [e.px, e.py] : null)); if (!p) return; const px = cx0 + p[1] / 100 * cw, py = cy0 + p[0] / 100 * ch; brillo(px, py, 13, e.capa === 'mio' ? LUZ : colorDe(t, e.capa)); if (e.dorsal) { x.font = "700 13px 'Instrument Sans', sans-serif"; x.textAlign = 'center'; x.fillStyle = '#0B0D12'; x.fillText(e.dorsal, px, py + 5); } rot(String(e.n).split(' ').slice(-1)[0], px, py + 30, 13, '#F2EEE6', 'center'); });
  } else if (esc_ === 'constelacion') {
    const c = VConst.posiciones ? VConst.posiciones() : new Map(), con = P.filter(e => c.get(e.id)); const pts = con.map(e => [c.get(e.id).x, c.get(e.id).y]);
    const f = pts.length ? encaja(pts) : null, pos = new Map(con.map((e, i) => [e.id, f(pts[i])]));
    enlacesDe(t).forEach(r => { const a = pos.get(r.de), b = pos.get(r.a); if (!a || !b) return; x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.strokeStyle = COLOR_REL[r.tipo] || 'rgba(255,255,255,.35)'; x.lineWidth = 2; x.globalAlpha = .7; x.stroke(); x.globalAlpha = 1; });
    con.forEach(e => { const [px, py] = pos.get(e.id); brillo(px, py, 9, colorDe(t, e.capa)); rot(e.n, px, py + 28, 15, '#F2EEE6', 'center'); });
  } else if (esc_ === 'museo') {
    const salas = P.filter(e => e.tipo === 'sala').sort((a, b) => (a.y ?? 9e9) - (b.y ?? 9e9)).slice(0, 4), w = (zona.x1 - zona.x0) / Math.max(salas.length, 1);
    salas.forEach((s_, i) => { const px = zona.x0 + i * w; x.strokeStyle = 'rgba(255,255,255,.1)'; x.beginPath(); x.moveTo(px, 120); x.lineTo(px, 520); x.stroke(); x.save(); x.shadowColor = colorDe(t, s_.capa); x.shadowBlur = 24; x.font = "650 44px 'Instrument Sans', sans-serif"; x.textAlign = 'left'; x.fillStyle = colorDe(t, s_.capa); x.fillText(String(s_.a || s_.y || '').slice(0, 9), px + 16, 200); x.restore(); x.font = "600 19px 'Instrument Sans', sans-serif"; x.fillStyle = '#F2EEE6'; envuelve(x, s_.n, px + 16, 240, w - 30, 24, 3); });
  }
  // texto a la izquierda
  const g = x.createLinearGradient(0, 0, 560, 0); g.addColorStop(0, 'rgba(11,13,18,1)'); g.addColorStop(.75, 'rgba(11,13,18,.85)'); g.addColorStop(1, 'rgba(11,13,18,0)'); x.fillStyle = g; x.fillRect(0, 0, 560, H);
  x.textAlign = 'left'; x.fillStyle = '#F2EEE6'; x.font = "400 30px 'Gloock', serif"; x.fillText('and', 56, 78); const wa = x.measureText('and ').width; x.fillStyle = LUZ; x.fillRect(56 + wa - 6, 54, 3, 30); x.fillStyle = '#F2EEE6'; x.font = "italic 500 31px 'Newsreader', serif"; x.fillText('also', 56 + wa + 2, 78);
  x.font = "500 14px 'Spline Sans Mono', monospace"; x.fillStyle = COLOR_ESC[esc_] || '#F2B544'; x.fillText((NOMBRE_ESC[esc_] || 'mapa').toUpperCase() + ' · ' + t.capas.length + ' CAPA' + (t.capas.length === 1 ? '' : 'S'), 56, 196);
  x.fillStyle = '#F2EEE6'; x.font = "650 54px 'Instrument Sans', sans-serif"; const yy = envuelve(x, t.titulo || 'Mi tema', 56, 256, 440, 58, 4);
  x.fillStyle = '#A3A8B2'; x.font = "400 22px 'Instrument Sans', sans-serif"; envuelve(x, t.sub || '', 56, yy + 18, 420, 30, 3);
  x.fillStyle = '#5B606B'; x.font = "500 15px 'Spline Sans Mono', monospace"; x.fillText('andalso.news', 56, 580);
  return await new Promise(r => cv.toBlob(r, 'image/jpeg', .86));
}
function envuelve(x, txt, px, py, ancho, alto, max) {
  const pal = String(txt).split(/\s+/); let lin = '', n = 0;
  for (let i = 0; i < pal.length; i++) { const prueba = lin ? lin + ' ' + pal[i] : pal[i]; if (x.measureText(prueba).width > ancho && lin) { if (++n >= max) { x.fillText(lin + '…', px, py); return py + alto; } x.fillText(lin, px, py); py += alto; lin = pal[i]; } else lin = prueba; }
  if (lin) { x.fillText(lin, px, py); py += alto; } return py;
}
async function comparte(t) {
  if (!codigo()) return abrePanel('Para publicar tu noticia necesitas tu cuenta.');
  const f = $('#ficha'); f.style.setProperty('--c', 'var(--luz)');
  const pinta_ = (cuerpo) => { f.innerHTML = `<button class="cierra" aria-label="Cerrar">×</button><span class="k">Tu noticia</span><h2>${esc(t.titulo || 'Tu tema')}</h2>${cuerpo}`; f.classList.add('on'); f.querySelector('.cierra').onclick = cierraFicha; };
  pinta_('<p>Componiendo la pieza con tus capas, tus fuentes y lo que has puesto tú…</p>');
  try {
    const r = await fetch(API + '/n', { method: 'POST', headers: { 'content-type': 'application/json', 'x-andalso-codigo': codigo() }, body: JSON.stringify({ id: t.compartida && t.compartida.id, tema: t.titulo, noticia: noticiaDe(t) }) });
    const j = await r.json().catch(() => ({})); if (!r.ok || !j.id) throw new Error((j.error && j.error.message) || 'No se ha podido publicar.');
    t.compartida = { id: j.id, url: j.url }; guarda(t);
    try { const b = await cartel(t); if (b) await fetch(API + '/ni/' + j.id, { method: 'PUT', headers: { 'content-type': 'image/jpeg', 'x-andalso-codigo': codigo() }, body: b }); } catch (e) {}
    const u = j.url, txt = (t.titulo || '') + ' · compuesto con and also';
    pinta_(`<p>Publicada. Se actualiza cada vez que la vuelves a compartir.</p><input id="nurl" readonly value="${esc(u)}"><div class="acc" style="flex-wrap:wrap"><button class="si" id="ncopia">Copiar enlace</button>${navigator.share ? '<button id="nshare">Compartir…</button>' : ''}<a class="red" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt + ' ' + u)}">WhatsApp</a><a class="red" target="_blank" rel="noopener" href="https://x.com/intent/post?text=${encodeURIComponent(txt)}&url=${encodeURIComponent(u)}">X</a><a class="red" href="mailto:?subject=${encodeURIComponent(t.titulo || 'and also')}&body=${encodeURIComponent(u)}">Correo</a></div><button class="tira" id="nver">Ver la página</button><button class="tira" id="nretira">Retirarla</button>`);
    $('#ncopia').onclick = async () => { try { await navigator.clipboard.writeText(u); aviso('Enlace copiado.'); } catch (e) { $('#nurl').select(); } };
    if ($('#nshare')) $('#nshare').onclick = () => navigator.share({ title: t.titulo, text: txt, url: u }).catch(() => {});
    $('#nver').onclick = () => window.open(u, '_blank', 'noopener');
    $('#nretira').onclick = async () => { if (!confirm('¿Retirar tu noticia? El enlace dejará de funcionar.')) return; await fetch(API + '/n/borrar', { method: 'POST', headers: { 'content-type': 'application/json', 'x-andalso-codigo': codigo() }, body: JSON.stringify({ id: t.compartida.id }) }).catch(() => {}); delete t.compartida; guarda(t); cierraFicha(); pintaPuertas(); aviso('Retirada.'); };
    pintaPuertas();
  } catch (e) { pinta_(`<p>No ha salido: ${esc(e.message)}</p>`); }
}

// ---------- preguntar: la IA añade una capa, se comprueba y se enciende ----------
function estado(txt, det) { const p = $('#pensando'); p.classList.toggle('on', !!txt); $('#pt').innerHTML = txt ? esc(txt) + (det ? ` <small>· ${esc(det)}</small>` : '') : ''; $('#enviar').disabled = !!txt; midePie(); }
// una llamada nunca se queda colgada (08-12-2026): si en 4 minutos no ha terminado, se corta con un mensaje claro;
// y mientras espera sitio o reintenta, lo dice (antes solo se veía «Buscando…» sin saber si pasaba algo)
const ESPERA_IA = 240000;
async function llama(cuerpo, etapa) {
  const ctl = new AbortController(), tope = setTimeout(() => ctl.abort(), ESPERA_IA);
  let r, fin = null, st;
  try {
    r = await fetch(API + '/', { method: 'POST', signal: ctl.signal, headers: { 'content-type': 'application/json', 'x-andalso-codigo': codigo(), 'x-andalso-progreso': '1' }, body: JSON.stringify(cuerpo) });
    st = r.status;
    if (r.body && /ndjson/.test(r.headers.get('content-type') || '')) {
      const lec = r.body.getReader(), dec = new TextDecoder(); let resto = '';
      for (;;) { const { value, done } = await lec.read(); if (done) break; resto += dec.decode(value, { stream: true }); let i; while ((i = resto.indexOf('\n')) >= 0) { const l = resto.slice(0, i); resto = resto.slice(i + 1); try { const o = JSON.parse(l); if (o.fin) { fin = o.fin; st = o.status; } else if (o.e === 'busca') estado(etapa, 'buscando «' + o.q + '»'); else if (o.e === 'fuentes') estado(etapa, 'leyendo ' + (o.de || []).slice(0, 3).join(', ')); else if (o.e === 'cola') estado(etapa, 'hay mucha gente: esperando turno'); else if (o.e === 'espera') estado(etapa, 'la IA va lenta: lo intento otra vez'); } catch (x) {} } }
    } else fin = await r.json().catch(() => null);
  } catch (e) {
    if (ctl.signal.aborted) throw new Error('la IA ha tardado demasiado. Prueba otra vez en un momento.');
    throw new Error('se ha cortado la conexión. Prueba otra vez.');
  } finally { clearTimeout(tope); }
  if (st === 401) { abrePanel('Tu sesión ha caducado: vuelve a entrar.'); throw new Error('hace falta entrar en tu cuenta.'); }
  if (st === 429) throw new Error((fin && fin.error && fin.error.message) || 'Has llegado al cupo de hoy.');
  if (st >= 400 || !fin || fin.error) throw new Error((fin && fin.error && fin.error.message) || 'La IA no ha respondido');
  return (fin.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
}
async function pregunta(q, etiqueta) {
  q = String(q || '').trim(); if (!q) return;
  if (ocupado) { aviso('Espera un momento: todavía está creciendo lo anterior. Cuando termine, pregúntalo otra vez.'); return; } // antes se ignoraba en silencio y el tema se quedaba en «Buscando…»
  const t = tema(); if (!t) return empieza(q);
  if (codigo()) t.toque = Date.now();
  if (!codigo()) { pendiente = { q, aqui: true }; if (!t.demo) $('#q').value = q; return abrePanel(t.sinCuenta ? 'Para que crezca, entra: 5 preguntas al día, gratis. Lo que has traído se queda aquí.' : 'Este hilo no estaba grabado: para tirar de él, entra (5 preguntas al día, gratis). El ejemplo se queda como lo dejaste.'); }
  if (E.LADOS[t.escenario]) return articula(t, q, etiqueta);
  ocupado = true; cierraFicha(); estado('Buscando', etiqueta || q);
  try {
    let capa = E.leeCapa(await llama(E.cuerpo(E.armaPrompt(t, q)), 'Buscando'), etiqueta || q, t.escenario);
    if (!capa.elementos.length) throw new Error('no he encontrado nada que se pueda poner aquí con seguridad.');
    if (!t.escenario) { t.escenario = capa.escenario; if (capa.ambiente) t.ambiente = capa.ambiente; ponVista(t); }
    if (!t.titulo) { t.titulo = capa.titulo_tema || q.slice(0, 40); t.sub = capa.subtitulo || ''; pintaCab(); guarda(); }
    vista.borradores(capa); estado('Comprobando cada dato antes de enseñártelo');
    try { capa = E.aplicaVerificacion(capa, await llama(E.cuerpo(E.verificaPrompt(capa)), 'Comprobando cada dato')); } catch (e) { capa.verificacion = { error: 'sin comprobar' }; }
    if (!capa.elementos.length) throw new Error('no he podido comprobar nada de lo que encontré, así que no lo pinto.');
    const ya = new Set(todos(t).map(e => e.id)), cambia = {};
    capa.elementos.forEach(e => { if (ya.has(e.id)) { cambia[e.id] = e.id + '-' + capa.id; e.id = cambia[e.id]; } });
    capa.elementos.forEach(e => { if (e.sala && cambia[e.sala] && !ya.has(e.sala)) e.sala = cambia[e.sala]; });
    capa.rutas.forEach(r => { if (cambia[r.de] && !ya.has(r.de)) r.de = cambia[r.de]; if (cambia[r.a] && !ya.has(r.a)) r.a = cambia[r.a]; });
    capa.q = etiqueta || q; t.capas.push(capa); t.actualizado = Date.now(); momento = null; guarda(t); vista.quitaBorradores(); enciende(capa.id, capa.elementos);
    const v = capa.verificacion || {}, nq = (v.quitados || []).length; if (nq) aviso(`He quitado ${nq} ${nq === 1 ? 'dato que no he podido' : 'datos que no he podido'} comprobar.`, false, 'abajo');
    pintaCuenta();
  } catch (e) {
    vista.quitaBorradores(); aviso('No ha salido: ' + esc(e.message), true);
    if (!t.capas.length && !t.mios.length) { est.temas = est.temas.filter(x => x.id !== t.id); est.actual = null; ls.set('aa_escenarios', JSON.stringify(est)); muestraInicio(); }
  }
  ocupado = false; estado(null);
}
// ---------- articular: un hecho o una pregunta; la capa nace como borrador, se comprueba y se sella ----------
const VEREDICTO_MARCA = { 'es así': 'comprobado', 'no es así': 'no es así', 'a medias': 'a medias', 'sin fuente': 'sin confirmar', 'dicho': 'opinión' };
const num = v => Number(v).toLocaleString('es-ES', { maximumFractionDigits: 3 });
const cifraTxt = c => !c || c.valor == null ? '' : `${num(c.valor)}${c.hasta != null ? '–' + num(c.hasta) : ''}${c.unidad ? (c.unidad === '%' ? ' %' : ' ' + c.unidad) : ''}`;
const RANGO_FUENTE = { oficial: 0, referencia: 1 };
// el motor del núcleo 2 por debajo: lo que hay que comprobar pasa por /empezar (separar, series fijas y verificación en su fuente)
async function llamaMotor(q, url) {
  const comienzo = url && q.trim() === url ? { url } : Object.assign({ texto: q.slice(0, 12000) }, url ? { url } : {});
  const r = await fetch(API + '/empezar', { method: 'POST', headers: { 'content-type': 'application/json', 'x-andalso-codigo': codigo() }, body: JSON.stringify({ comienzo, puerta: 'separar' }) });
  const j = await r.json().catch(() => null); return r.ok && j && !j.error ? j : null;
}
function mezclaMotor(capa, res) {
  const p = res && res.proyecto; if (!p || !Array.isArray(p.entradas) || !p.entradas.length) return;
  const idE = res.entrada && (res.entrada.id || res.entrada), en = p.entradas.find(x => x.id === idE) || p.entradas[p.entradas.length - 1];
  const afs = (en.afirmaciones || []).filter(a => a.clase !== 'relleno' && a.texto), hecho = a => (p.hechos || []).find(h => h.id === a.hecho);
  const prin = afs.find(a => ['es así', 'no es así', 'a medias', 'sin fuente'].includes(a.veredicto) && ['cifra', 'hecho', 'predicción'].includes(a.clase)) || afs.find(a => VEREDICTO_MARCA[a.veredicto] && a.veredicto !== 'dicho');
  const mejor = l => [...(l || [])].sort((a, b) => (RANGO_FUENTE[a.tipo] ?? 2) - (RANGO_FUENTE[b.tipo] ?? 2))[0];
  const dato = (a, e) => { const h = hecho(a), f = mejor((h && h.fuentes) || a.fuentes); e.marca = VEREDICTO_MARCA[a.veredicto] || e.marca; if (h && h.cifra && ['no es así', 'a medias'].includes(e.marca)) e.es = cifraTxt(h.cifra) + (h.fecha ? ' (' + fechaCorta(h.fecha) + ')' : ''); if (f && urlSegura(f.url || '')) { e.fuente = f.url; e.quien = f.medio || e.quien; e.fecha = f.fecha || e.fecha; } if (a.porque) e.porque = a.porque; e.motor = true; };
  const c = capa.elementos.find(e => e.lado === 'centro'); if (c && prin) dato(prin, c);
  const S = (window.andalsoMotor || {}).separar, pare = (a, b) => S && S.parecido ? S.parecido(a, b) : 0;
  afs.filter(a => a !== prin).slice(0, 4).forEach((a, i) => {
    const ya = capa.elementos.find(e => e.lado === 'voces' && pare(a.texto, `${e.n} ${e.d || ''}`) > .45);
    const e = ya || { id: 'mt' + i, lado: 'voces', n: '«' + (a.texto.length > 48 ? a.texto.slice(0, 46).replace(/\s+\S*$/, '') + '…' : a.texto) + '»', t: 'Lo que dice lo que te ha llegado', d: a.porque || '', quien: a.quien || 'Lo que te ha llegado', tira: [] };
    dato(a, e); if (a.veredicto === 'dicho') e.marca = 'opinión'; if (!ya) capa.elementos.push(e);
  });
}
const renombra = (t, capa) => { // ids que ya existen en el tema: se renombran (y sus enlaces con ellos)
  const ya = new Set(todos(t).map(e => e.id)), cambia = {};
  capa.elementos.forEach(e => { if (ya.has(e.id)) { cambia[e.id] = e.id + '-' + capa.id; e.id = cambia[e.id]; } });
  capa.rutas.forEach(r => { if (cambia[r.de] && !ya.has(r.de)) r.de = cambia[r.de]; if (cambia[r.a] && !ya.has(r.a)) r.a = cambia[r.a]; });
};
// ---------- lo grabado: temas compuestos y comprobados a mano (docs/contenido/), que no gastan IA ni cupo ----------
// Cada uno trae sus opciones con lo que añaden ya grabado: tocar una hace crecer el tema sin preguntar a la IA.
const CONTENIDO = ['constantinopla-1453', 'biblioteca-alejandria', 'roma-constantinopla', 'guernica-1937', 'libre-albedrio', 'ia-entender', 'desamortizacion-mendizabal', 'desastre-98', 'constitucion-1978'];
const CONT_LADO = {
  hecho: { explica: 'explica', contexto: 'explica', voces: 'voces', provoco: 'provoca', despues: 'viene', 'no-se-sabe': 'falta' },
  pregunta: { sostiene: 'sostienen', explica: 'sostienen', postura: 'posturas', depende: 'depende', 'no-se-sabe': 'abierto' }
};
const CONT_MARCA = { confirmado: 'comprobado', matizado: 'a medias', 'en disputa': 'discutido', 'no se sabe': '' };
const contenidos = new Map();
const EJES_EXTRA = { 'libre-albedrio': 'esquema/ejemplos/ejes-albedrio.json' };
async function cargaContenido(id) {
  if (contenidos.has(id)) return contenidos.get(id);
  let j = null; try { const r = await fetch('../../docs/contenido/' + id + '.json'); if (r.ok) j = await r.json(); } catch (e) {}
  // los ejes de la constelación de posturas: si el contenido no los trae, los de la propuesta del visor (si tampoco, el visor los calcula)
  if (j && !j.ejes && EJES_EXTRA[id]) { try { const r = await fetch(EJES_EXTRA[id]); if (r.ok) { const x = await r.json(); j.ejes = x.ejes; (j.piezas || []).forEach(p => { if (!p.eje && x.eje && x.eje[p.id]) p.eje = x.eje[p.id]; }); } } catch (e) {} }
  contenidos.set(id, j); return j;
}
const pieza = (p, esc) => { const f = (p.fuentes || [])[0] || {}, lado = (CONT_LADO[esc] || {})[p.papel] || (esc === 'pregunta' ? 'sostienen' : 'explica');
  return { id: p.id, lado, n: p.titulo, a: p.fecha && /^-?\d{1,4}/.test(p.fecha) ? fechaCorta(p.fecha) : (p.lugar || ''), d: p.texto, nota: p.nota || '', fuente: urlSegura(f.url || '') ? f.url : '', quien: f.medio || '', fuentes: (p.fuentes || []).filter(x => urlSegura(x.url || '')).slice(0, 3), fecha: p.fecha || '', lugar: p.lugar || '', marca: p.leyenda ? 'leyenda' : (CONT_MARCA[p.estado] ?? ''), eje: Array.isArray(p.eje) ? p.eje : undefined, tira: [] }; };
const porqueGrabado = q => { const t = tipoOpcion(q); return t === 'relaciona' ? 'También pasó en España' : t === 'estudia' ? 'Para estudiarlo' : 'Lo que aún no has abierto'; }; // sin suponer curso ni examen: lo tuyo lo dice motor/hilos.js según tu perfil
const tipoOpcion = q => /examen|libro|estudias|selectividad|pau\b/i.test(q) ? 'estudia' : /espa[nñ]a|hispan|arag[oó]n|catal|castilla|toledo|c[oó]rdoba|segovia|sevilla|madrid|gernika|reina sof[ií]a|lepanto|1492/i.test(q) ? 'relaciona' : 'amplia';
function deContenido(j) { // docs/contenido → un tema de este escenario (forma «historia» para un hecho, «pregunta» para una pregunta)
  const esc = j.tipo === 'pregunta' ? 'pregunta' : 'hecho', forma = esc === 'pregunta' ? 'pregunta' : 'historia', c = j.centro || {}, f = (c.fuentes || [])[0] || {};
  const partes = String(c.texto || '').split(/Lo que (?:no se sabe|se discute):/i);
  const centro = { id: 'centro', lado: 'centro', n: j.entrada, d: c.texto, nota: c.nota || '', marca: CONT_MARCA[c.estado] ?? '', quien: f.medio || '', fuente: urlSegura(f.url || '') ? f.url : '', fuentes: (c.fuentes || []).filter(x => urlSegura(x.url || '')).slice(0, 3), fecha: esc === 'hecho' ? ((String(j.entrada).match(/\b(1\d{3}|\d{3})\b/) || [])[0] || '') : '', tira: [] };
  if (esc === 'pregunta') { centro.sabe = partes[0].replace(/^Lo que se sabe:\s*/i, '').trim(); centro.nosabe = (partes[1] || '').trim(); }
  if (esc === 'hecho' && centro.marca === 'comprobado') centro.marca = 'comprobado';
  const tema_ = j.clase === 'tema de estudio'; if (tema_) centro.marca = ''; // un tema del temario no es una frase que se confirme: «Un tema», sin sello «Es así»
  const puertas = (j.opciones || []).map((o, i) => ({ q: o.texto, tipo: tipoOpcion(o.texto), grabada: i, porque: porqueGrabado(o.texto) }));
  const capa = { id: j.id + '-1', q: j.entrada, escenario: esc, titulo: j.entrada, resumen: '', tiempo: 'ninguno', verificacion: { grabada: true }, elementos: [centro].concat((j.piezas || []).map(p => pieza(p, esc))), rutas: (j.relaciones || []).map(r => ({ de: r.de, a: r.a, tipo: r.tipo || '', porque: r.porque || '' })), puertas };
  const tit = { 'constantinopla-1453': ['La caída de Constantinopla', 'El martes en que cayó Bizancio y por qué tu libro lo usa de frontera.'], 'biblioteca-alejandria': ['La Biblioteca de Alejandría', 'No hubo un gran incendio: se fue perdiendo durante siglos.'], 'roma-constantinopla': ['Roma y Constantinopla', 'Por qué una mitad del imperio cayó y la otra aguantó casi mil años más.'], 'guernica-1937': ['El Guernica en París', 'El cuadro que la República llevó a la Exposición de 1937.'], 'desamortizacion-mendizabal': ['La desamortización de Mendizábal', 'Las órdenes religiosas suprimidas y sus bienes, a subasta: para recoger deuda y pagar la guerra carlista.'], 'desastre-98': ['El desastre del 98', 'Años de guerra en Cuba y Filipinas y, en 1898, cuatro meses contra Estados Unidos. Lo que se sabe y lo que se discute.'], 'constitucion-1978': ['La Constitución de 1978', 'De la muerte de Franco al referéndum del 6 de diciembre: una dictadura reformada desde dentro hasta ser una monarquía parlamentaria.'], 'libre-albedrio': ['El libre albedrío', 'Si todo tiene una causa, ¿qué queda de lo que eliges?'], 'ia-entender': ['¿Entiende una IA?', 'Lo que se ha medido y lo que se discute.'] }[j.id] || [j.entrada.slice(0, 48), ''];
  return temaNuevo({ id: 'ej-' + j.id, demo: true, ejemplo: true, grabado: j.id, ejes: j.ejes || null, escenario: esc, forma, ambiente: (E.FORMAS[forma] || {}).amb || 'galeria', titulo: tit[0], sub: tit[1], semilla: { texto: j.entrada, tipo: tema_ ? 'tema' : esc === 'pregunta' ? 'pregunta' : 'hecho', rotulo: tema_ ? 'Un tema' : '' }, clase: j.clase || '', capas: [capa], estudiar: j.para_estudiar || null });
}
// tocar una opción grabada: crece el tema con lo que ya estaba comprobado (la misma coreografía, sin IA)
async function creceGrabado(t, i, dicho) { // dicho: el hilo tal como lo tocaste (motor/hilos.js lo dice a tu manera); es el que se nombra
  const j = await cargaContenido(t.grabado), o = j && (j.opciones || [])[i]; if (!o || ocupado) return;
  const id = t.grabado + '-o' + i; if (t.capas.some(c => c.id === id)) return;
  const hechas = new Set(t.capas.map(c => c.q)), ult = t.capas[t.capas.length - 1];
  const q = String(dicho || o.texto).trim(), capa = { id, q, escenario: t.escenario, titulo: o.texto, resumen: '', tiempo: 'ninguno', verificacion: { grabada: true }, elementos: (o.anade || []).map(p => pieza(p, t.escenario)), rutas: (o.relaciones || []).map(r => ({ de: r.de, a: r.a, tipo: r.tipo || '', porque: r.porque || '' })), puertas: (ult.puertas || []).filter(p => p.q !== o.texto && !hechas.has(p.q)), comprobando: true };
  renombra(t, capa); cierraFicha(); t.tocado = Date.now(); t.toque = Date.now(); t.medias = q; ahora.add(t.id);
  t.ultima = { q, ids: capa.elementos.map(e => e.id), cuando: Date.now() }; // al volver: «La última vez tiraste de…» y el repaso de esas piezas
  if (window.Esquema) { delete capa.comprobando; t.capas.push(capa); guarda(t); pinta(capa.id); pintaCab(); return; } // en el visor: nace ya en su sitio, con halo, y la cámara va a ello
  estado('Tirando del hilo', q); ocupado = true; t.capas.push(capa); guarda(t); pinta(capa.id);
  setTimeout(() => { delete capa.comprobando; ocupado = false; estado(null); VArticula.sella(capa.id); pinta(); guarda(t); }, 1300);
}
// ¿lo que traes ya está grabado? Entonces se abre eso, comprobado y sin gastar nada
const palabrasDe = s => new Set(norm(s).split(/\s+/).filter(w => w.length > 3 && !VACIAS.has(w) && !['porque', 'cuando', 'quien', 'cual', 'cayo', 'paso', 'fue', 'que', 'espana', 'espanol', 'espanola', 'siglo', 'historia'].includes(w)).map(w => w.replace(/(es|s)$/, '')));
// el nombre corto de un ejemplo («el guernica», «GUERNICA», «la biblioteca de alejandria»): sin tildes, mayúsculas ni artículos → abre su ejemplo
function ejemploPara(q) {
  if (q.length > 80 || /^https?:\/\//i.test(q.trim())) return null;
  const ART = new Set(['el', 'la', 'los', 'las', 'lo', 'un', 'una', 'de', 'del', 'y', 'e', 'en', 'a', 'al']);
  const toks = x => new Set(norm(x).split(/\s+/).filter(w => w && !ART.has(w)).map(w => w.length > 4 ? w.replace(/(es|s)$/, '') : w));
  const P = toks(q); if (!P.size || P.size > 4) return null; let mejor = null; // solo el nombre: cualquier otra palabra («por qué cayó…») ya es tu pregunta
  for (const ej of EJEMPLOS) {
    const G = toks(ej.txt + ' ' + ej.contenido.replace(/-/g, ' '));
    if ([...P].every(w => G.has(w))) { const s = P.size / G.size; if (!mejor || s > mejor.s) mejor = { s, ej }; }
  }
  return mejor && mejor.ej;
}
async function grabadoPara(q) {
  const P = palabrasDe(q); if (P.size < 1) return null; let mejor = null;
  for (const id of CONTENIDO) {
    const j = await cargaContenido(id); if (!j) continue;
    const G = palabrasDe(j.entrada + ' ' + id.replace(/-/g, ' ')), comun = [...P].filter(w => G.has(w)).length, s = comun / Math.min(P.size, 4);
    if (comun >= 2 && s >= .6 && (!mejor || s > mejor.s)) mejor = { s, j };
  }
  return mejor && mejor.j;
}
// el motor común de articular (motor/articular.js): UNA llamada deja el esquema entero → capa de este escenario
const AR_LADO = { comprobacion: 'izq', contexto: 'izq', explica: 'izq', historia: 'izq', sostiene: 'izq', dice: 'izq', medido: 'izq', argumento: 'izq',
  voces: 'arr', postura: 'arr', opina: 'arr', actor: 'arr', provoco: 'der', cambia: 'der', afecta: 'der', interes: 'der', depende: 'der', especula: 'der', escenario: 'der', contraargumento: 'der', contradice: 'der',
  nosabe: 'aba', despues: 'aba' };
const AR_MARCA = { 'comprobado': 'comprobado', 'a medias': 'a medias', 'no es así': 'no es así', 'discutido': 'discutido', 'opinión': 'opinión', 'sin confirmar': 'sin confirmar', 'especulativo': 'especulativo', 'previsto': 'previsto', 'leyenda': 'leyenda' };
const AR_FORMA = { noticia: 'noticia', hecho: 'historia', filosofica: 'filosofia', geopolitica: 'geopolitica', sentencia: 'decision', ia: 'ia' };
function formaDeEsquema(es, t) {
  // manda la forma del centro que da articular (hecho | sabe | posturas); sin ella, la regla de antes
  const cf = es.centro && es.centro.forma, preg = cf ? cf !== 'hecho' : ['filosofica', 'ia'].includes(es.tipo) || !!(es.centro && (es.centro.nosabe || es.centro.sabe)) && !['noticia', 'hecho', 'sentencia'].includes(es.tipo), sitios = ['izq', 'der', 'aba', 'arr'];
  const usados = new Set((es.ideas || []).map(i => i.papel)), lados = (es.papeles || []).filter(p => usados.has(p.id)).map((p, k) => [p.id, p.nombre, AR_LADO[p.id] || sitios[k % 4], p.que || '']);
  const previa = t.formaLibre ? t.formaLibre.lados.filter(l => !lados.some(x => x[0] === l[0])) : [];
  const F = E.FORMAS[AR_FORMA[es.tipo]] || (es.tipo === 'otro' && !es.tipo_libre && E.FORMAS[t.forma]) || {}; // si la IA no dice qué es, vale lo que reconoció la app
  return { nombre: es.tipo === 'otro' && es.tipo_libre ? es.tipo_libre[0].toUpperCase() + es.tipo_libre.slice(1) : (F.nombre || (preg ? 'Una pregunta' : 'Un hecho')), esc: preg ? 'pregunta' : 'hecho', amb: F.amb || '', sabe: F.sabe, nosabe: F.nosabe, lados: previa.concat(lados), ver: (es.escenario && es.escenario.principal) || '', tipo: es.tipo || '', centro: cf || '' };
}
function capaDeEsquema(es, t, q) {
  const c = es.centro || {}, els = [], FL = t.formaLibre;
  if (!t.capas.length) els.push({ id: 'centro', lado: 'centro', n: c.n || es.titulo || q, d: c.sabe || '', sabe: FL.esc === 'pregunta' ? c.sabe : '', nosabe: FL.esc === 'pregunta' ? c.nosabe : '', marca: c.forma === 'posturas' ? 'discutido' : c.forma === 'sabe' ? '' : AR_MARCA[c.estado] || '', quien: c.quien || '', fuente: c.fuente || '', fecha: c.fecha || '', tira: [] }); // «posturas», siempre discutido; «sabe», sin sello
  (es.ideas || []).forEach(i => els.push({ id: i.id, lado: i.papel, n: i.n, d: i.d, a: i.fecha ? fechaCorta(i.fecha) : (i.lugar && i.lugar.n) || '', quien: i.quien || '', fecha: i.fecha || '', fuente: i.fuente || '', marca: AR_MARCA[i.estado] || '', cita: i.cita || null, eje: Array.isArray(i.eje) ? i.eje : undefined, tira: [] }));
  const ej_ = es.ejes || (es.escenario && es.escenario.ejes); if (ej_ && !t.ejes) t.ejes = ej_; // la constelación de posturas: dos ejes con sus polos, si el motor los trae
  const r = es.reflexiona || {}, sigue = (es.sigue || []).slice(0, 4).map(s => ({ q: s.q, tipo: ['amplia', 'profundiza', 'relaciona', 'decide'].includes(s.tipo) ? s.tipo : 'amplia' }));
  const escapa = (r.escapa || [])[0]; if (escapa && escapa.q && sigue.length < 5) sigue.push({ q: escapa.q, tipo: 'escapa' });
  return { id: Math.random().toString(36).slice(2, 8), q, escenario: FL.esc, titulo: es.titulo || q, resumen: es.subtitulo || '', tiempo: 'ninguno', elementos: els, rutas: (es.relaciones || []).map(x => ({ de: x.de, a: x.a, tipo: x.tipo || '', porque: x.porque || '' })), puertas: sigue, titulo_tema: es.titulo || '', subtitulo: es.subtitulo || '', datos: es.datos || undefined, esquema: es };
}
const previoDe = t => { const ideas = [], c = centroDe_(t); t.capas.forEach(k => (k.elementos || []).forEach(e => { if (e.lado !== 'centro') ideas.push({ id: e.id, papel: e.lado, n: e.n }); })); return ideas.length ? { centro: c ? { n: c.n } : null, ideas: ideas.slice(-30), escenario: { principal: (t.formaLibre && t.formaLibre.ver) || 'ideas' } } : null; };
const centroDe_ = t => { for (const c of t.capas) { const e = (c.elementos || []).find(x => x.lado === 'centro'); if (e) return e; } return null; };
// los hilos para seguir (motor/hilos.js): personales, cada uno con su «porque». La IA los afina en la MISMA llamada que crea la capa
const HI = () => (window.andalsoMotor || {}).hilos;
let hilosCargados = null; // lo que dijo ponEjemplos al cargar docs/contenido/hilos.json
const PAISES = /^(espa[nñ]a|m[eé]xico|argentina|chile|colombia|per[uú]|uruguay|venezuela|ecuador|bolivia|paraguay|cuba|portugal|francia|italia|alemania|reino unido|estados unidos)$/i;
function perfilH(t) {
  const p = perfil(), d = String(p.donde || '').trim();
  return { pais: PAISES.test(d) ? d : PAIS_DE[d] || '', ciudad: PAISES.test(d) ? '' : d, estudia: p.estudia || '', temas: est.temas.filter(x => x.id !== (t && t.id) && !x.demo && x.titulo).slice(0, 8).map(x => ({ id: x.id, titulo: x.titulo })) };
}
const historialDe = t => t.capas.map(c => c.q).filter(Boolean);
function anexoHilos(t, capaNueva) { // lo que se añade al prompt de la capa para que traiga también los hilos (sin otra operación)
  const H = HI(); if (!H || !H.prompt) return '';
  try {
    const tt = capaNueva ? Object.assign({}, t, { capas: t.capas.concat([capaNueva]) }) : t, pr = H.prompt(tt, perfilH(t), historialDe(t));
    const reglas = pr.sistema.split('\n').slice(1, -1).join('\n'), us = pr.usuario.split('\n').filter(l => /^(PERFIL|YA HA PREGUNTADO)/.test(l)).join('\n');
    const P = perfilH(t), nada = !P.pais && !P.ciudad && !P.estudia ? '\nNo sabemos qué estudia ni dónde vive: no escribas «Porque estudias» ni «Porque vives en»; empieza el porqué por «Te falta».' : '';
    return `\n\nHILOS PARA SEGUIR. Añade al mismo objeto JSON la clave "hilos" (de 3 a 5), que sustituye a "sigue":\n${reglas}\n${us}${nada}\nFormato: "hilos":[{"tipo":"acercar|cruzar|escapa|postura|despues|prueba","pregunta":"¿…?","porque":"…","anade":{"lado":"id de uno de tus papeles, o lazo o repaso","rama":"2 a 5 palabras","cuelga":["id de idea"]}}]`;
  } catch (e) { return ''; }
}
function hilosPara(t, capa, iaHilos) { // reglas + lo que ha dicho la IA (manda la IA si pasa las reglas) → puertas
  const H = HI(); if (!H) return null;
  try {
    const tt = capa ? Object.assign({}, t, { capas: t.capas.filter(c => c.id !== capa.id).concat([capa]) }) : t, P = perfilH(t), hist = historialDe(t);
    const base = H.hilos(tt, P, hist), ia = iaHilos && iaHilos.length ? H.deIA({ hilos: iaHilos }, tt, P, hist) : [];
    return H.afina(base, ia, tt, P, hist).map(h => Object.assign({ q: h.pregunta, tipo: h.tipo, porque: h.porque, anade: h.anade || null, gasta: h.gasta, hilo: true, de: h.de || 'reglas' }, h.grabada != null ? { grabada: h.grabada } : {})); // la «grabada» se conserva: es lo que deja crecer sin IA
  } catch (e) { return null; }
}
function fichaPrueba(t, p) { // «ponte a prueba»: con lo que ya tienes, sin gastar nada
  const f = $('#ficha'), ids = new Set(((p.anade || {}).cuelga) || []); f.style.setProperty('--c', 'var(--luz)');
  f.innerHTML = `<button class="cierra" aria-label="Cerrar">×</button><span class="k">Ponte a prueba</span><h2>${esc(p.q)}</h2><p>${esc(p.porque || '')}</p><p class="nota">Piénsalo sin mirar. Cuando lo tengas, enciende las piezas que lo contestan.</p><div class="acc"><button class="si" id="pver">${VVisor.api() ? 'Ponte a prueba en el esquema' : 'Ver las piezas'}</button></div>`;
  f.classList.add('on'); f.querySelector('.cierra').onclick = cierraFicha;
  $('#pver').onclick = () => { const v = VVisor.api(); if (v && v.prueba) { cierraFicha(); return v.prueba(true); } // con el visor: su «Ponte a prueba»
    const a = document.querySelector('#articula'); document.querySelectorAll('#articula .pz').forEach(x => x.classList.toggle('foco', ids.has(x.dataset.id) || (!ids.size && !x.classList.contains('centro')))); if (a) a.classList.add('estudia'); };
}
// cuántas operaciones te quedan hoy (sin gastar ninguna): para no cortar el primer tema antes de verlo entero
async function quedan() { try { const r = await fetch(API + '/yo', { headers: { 'x-andalso-codigo': codigo() } }); if (!r.ok) return null; const y = await r.json(); return y.operaciones && y.operaciones.quedan != null ? y.operaciones.quedan : y.cupo ? Math.max(0, y.cupo - y.usadas) : null; } catch (e) { return null; } }
async function articula(t, q, etiqueta) {
  if (!codigo()) { pendiente = { q, aqui: true }; if (!t.demo) $('#q').value = q; return abrePanel(t.demo ? 'Este hilo no estaba grabado: para tirar de él, entra (5 preguntas al día, gratis). El ejemplo se queda como lo dejaste.' : 'Para que crezca, entra: 5 preguntas al día, gratis. Lo que has escrito se queda aquí.'); }
  ocupado = true; cierraFicha(); const primera = !t.capas.length, sem = t.semilla || {};
  if (primera && t.semilla) { try { pintaPuertas(); pinta(); } catch (e) {} } // fuera «Que crezca» y la semilla vuelve a decir «Buscando…»
  estado(primera ? (t.escenario === 'pregunta' ? 'Buscando lo que se sabe' : 'Buscando de dónde viene') : 'Buscando', etiqueta || q);
  try {
    const url = primera ? (q.match(/https?:\/\/[^\s"'<>]+/) || [])[0] : null; let leido = null;
    if (url) { try { const r = await fetch(API + '/lee', { method: 'POST', headers: { 'content-type': 'application/json', 'x-andalso-codigo': codigo() }, body: JSON.stringify({ url }) }); if (r.ok) { leido = await r.json(); if (leido && leido.titulo) { sem.titulo = leido.titulo; pinta(); } } } catch (e) {} }
    const motorP = primera && SEPARAR.includes(sem.tipo) ? llamaMotor(q, url).catch(() => null) : Promise.resolve(null);
    const AR = (window.andalsoMotor || {}).articular; let capa;
    if (AR && AR.cuerpo && AR.lee) { // el motor común: una sola operación deja el esquema entero (centro, ideas, relaciones, reflexión y opciones)
      const previo = primera ? null : previoDe(t), entrada = leido ? { texto: q, url, leido } : q;
      const cu = AR.cuerpo(entrada, { perfil: perfilDe(t), previo, max_tokens: 5000 }), anexo = anexoHilos(t);
      if (anexo && cu.messages[0].content.length + anexo.length < 15500) cu.messages[0].content += anexo;
      const txt = await llama(cu, 'Buscando'), es = AR.lee(txt, { entrada, previo }), crudo = (AR.jsonTolerante && AR.jsonTolerante(txt)) || {};
      const FL = formaDeEsquema(es, t.formaLibre ? t : Object.assign({}, t, { formaLibre: t.capas.length ? { lados: E.formaDe(t.forma, t.escenario).lados } : null }));
      if (!primera) FL.esc = t.escenario; else { t.escenario = FL.esc; if (FL.amb) t.ambiente = FL.amb; }
      t.formaLibre = FL; capa = capaDeEsquema(es, t, etiqueta || q);
      const SIG = { nosabe: ['escapa', 'Te falta lo que aún no se sabe'], decide: ['postura', 'Te falta decidir qué piensas tú'], cruza: ['cruzar', 'Te falta cruzarlo con lo que ya sabes'], donde: perfilH(t).pais ? ['acercar', 'Porque vives en ' + perfilH(t).pais] : null };
      const delMotor = (es.sigue || []).filter(x => SIG[x.tipo] && SIG[x.tipo] !== null).map(x => ({ tipo: SIG[x.tipo][0], pregunta: x.q, porque: SIG[x.tipo][1] })); // las opciones del motor se funden con los hilos, no se suman
      const TIPO_IA = { escape: 'escapa', escapar: 'escapa', cruza: 'cruzar', acerca: 'acercar' }, iaH = (Array.isArray(crudo.hilos) ? crudo.hilos : []).map(h => h && TIPO_IA[h.tipo] ? Object.assign({}, h, { tipo: TIPO_IA[h.tipo] }) : h);
      const hs = hilosPara(t, capa, iaH.concat(delMotor)); if (hs && hs.length) capa.puertas = hs.concat((capa.puertas || []).filter(p => !hs.some(h => h.q === p.q))).slice(0, 5); // si las reglas dejan menos de tres, se completan con las opciones del motor
    } else capa = E.leeCapa(await llama(E.cuerpo(E.armaPrompt(t, q, { escenario: t.escenario, tipo: sem.tipo, leido, perfil: perfilDe(t) })), 'Buscando'), etiqueta || q, t.escenario);
    if (!capa.elementos.length) throw new Error('no he encontrado nada que se pueda poner aquí con seguridad.');
    if (primera) { t.titulo = capa.titulo_tema || q.slice(0, 40); t.sub = capa.subtitulo || ''; pintaCab(); }
    renombra(t, capa); capa.q = etiqueta || q; capa.comprobando = true; capa.tiempo = 'ninguno';
    t.capas.push(capa); delete t._recien; momento = null; guarda(t); pinta(capa.id);
    // la comprobación aparte cuesta otra operación: si hoy no queda para ella, el esquema se queda entero, con sus marcas, y se comprueba otro día
    const ql = capa.esquema ? await quedan() : null;
    let v;
    if (ql != null && ql < 1) { v = capa; v.verificacion = { error: 'sin comprobar', motivo: 'cupo' }; }
    else {
      estado('Comprobando cada dato antes de darlo por bueno');
      try { v = E.aplicaVerificacion(capa, await llama(E.cuerpo(E.verificaPrompt(capa)), 'Comprobando cada dato')); } catch (e) { v = capa; v.verificacion = { error: 'sin comprobar' }; }
    }
    if (capa.esquema) { v.esquema = capa.esquema; v.titulo_tema = capa.titulo_tema; v.subtitulo = capa.subtitulo; v.puertas = capa.puertas; }
    const cen0 = capa.elementos.find(e => e.lado === 'centro');
    if (cen0 && !v.elementos.some(e => e.lado === 'centro')) v.elementos.unshift(Object.assign({}, cen0, t.escenario === 'hecho' ? { marca: 'sin confirmar' } : {})); // el centro no desaparece: si no se pudo comprobar, se dice
    const m = await motorP; if (m) mezclaMotor(v, m);
    v.id = capa.id; v.q = capa.q; v.tiempo = 'ninguno'; if (!v.puertas || v.puertas.length < 3) v.puertas = capa.puertas; delete v.comprobando;
    const i = t.capas.findIndex(c => c.id === capa.id); if (i >= 0) t.capas[i] = v; guarda(t);
    VArticula.sella(v.id); pinta();
    const nq = ((v.verificacion || {}).quitados || []).length; if (nq) aviso(`He quitado ${nq} ${nq === 1 ? 'dato que no he podido' : 'datos que no he podido'} comprobar.`, false, 'abajo');
    pintaCuenta();
  } catch (e) {
    aviso('No ha salido: ' + esc(e.message), true);
    t.capas = t.capas.filter(c => !c.comprobando);
    if (!t.capas.length && !t.mios.length) { est.temas = est.temas.filter(x => x.id !== t.id); est.actual = null; ls.set('aa_escenarios', JSON.stringify(est)); muestraInicio(); } else pinta();
  }
  ocupado = false; estado(null);
}
function fichaEstudio(t) { // las ideas clave del tema (para quien estudia): cada una enciende las piezas que la sostienen
  const f = $('#ficha'), ideas = (t.estudiar && t.estudiar.ideas) || []; f.style.setProperty('--c', 'var(--luz)');
  f.innerHTML = `<button class="cierra" aria-label="Cerrar">×</button><span class="k">Para estudiar</span><h2>Lo que tienes que llevarte</h2>${ideas.map((x, i) => `<button class="idea" data-i="${i}"><i>${i + 1}</i>${esc(x.idea)}<small>${x.piezas.length} piezas</small></button>`).join('')}<p class="nota">Toca una idea y se encienden las piezas que la sostienen.</p>`;
  f.classList.add('on', 'estudio'); f.querySelector('.cierra').onclick = cierraFicha;
  if (innerWidth <= 760 && VVisor.api()) { document.body.classList.add('plegada'); setTimeout(midePie, 30); } // en el móvil, la cabecera se pliega para ver el esquema encendido
  f.querySelectorAll('.idea').forEach(b => b.onclick = () => {
    const ids = new Set(ideas[+b.dataset.i].piezas); f.querySelectorAll('.idea').forEach(x => x.classList.toggle('on', x === b));
    const vz = document.getElementById('visorE'), api = VVisor.api();
    if (api && vz && !vz.hidden) { // con el visor: se encienden en el esquema las ideas que la sostienen y lo demás se apaga
      vz.querySelectorAll('.esq-idea[data-id]').forEach(x => x.classList.toggle('clave', ids.has(x.dataset.id))); vz.classList.add('estudia');
      try { if (api.enfoca) api.enfoca([...ids], { halo: false }); } catch (e) {} return; // la cámara va a ellas, sin el halo de «nuevo»
    }
    document.querySelectorAll('#articula .pz').forEach(x => x.classList.toggle('foco', ids.has(x.dataset.id))); document.querySelector('#articula').classList.add('estudia');
    LAZOS.forEach(l => l.el.classList.toggle('vivo', ids.has(l.de) && ids.has(l.a)));
  });
}
function fichaPerfil() {
  const f = $('#ficha'), p = perfil(); f.style.setProperty('--c', 'var(--luz)');
  f.innerHTML = `<button class="cierra" aria-label="Cerrar">×</button><span class="k">Tu perfil</span><h2>Para que los hilos sean tuyos</h2><p>Con esto, and also te propone por dónde seguir pensando en ti: dónde vives y qué estudias. Se queda en este dispositivo.</p><input id="pdonde" maxlength="60" placeholder="Dónde vives (España, Sevilla…)" value="${esc(p.donde)}"><input id="pestudia" maxlength="80" placeholder="Qué estudias o qué te interesa (Historia, Derecho, por curiosidad…)" value="${esc(p.estudia)}"><div class="acc"><button class="si" id="pok">Guardar</button></div>`;
  f.classList.add('on'); f.querySelector('.cierra').onclick = cierraFicha;
  $('#pok').onclick = () => { const es_ = $('#pestudia').value.trim(); ls.set('aa_perfil', JSON.stringify(Object.assign(perfil(), { donde: $('#pdonde').value.trim(), estudia: es_, nivel: nivelDe(es_) }))); cierraFicha(); pintaTu(); pintaPuertas(); aviso('Hecho: tus próximos hilos lo tendrán en cuenta.'); };
}
// lo que te espera al volver: los hilos que no has abierto y las fechas que se acercan en lo que ya tienes
function pintaEspera(ts) {
  let z = $('#espera'); if (!z) { z = document.createElement('div'); z.id = 'espera'; z.className = 'espera'; $('#mundo').before(z); }
  const hoy = new Date().toISOString().slice(0, 10), filas = [];
  ts.forEach(t => {
    const ult = t.capas[t.capas.length - 1], hechas = new Set(t.capas.map(c => c.q)), hilos = ((ult && ult.puertas) || []).filter(p => !hechas.has(p.q));
    const prox = todos(t).filter(e => /^\d{4}-\d{2}-\d{2}$/.test(e.fecha || '') && e.fecha >= hoy).sort((a, b) => a.fecha.localeCompare(b.fecha))[0];
    if (prox) { const d = Math.round((new Date(prox.fecha) - new Date(hoy)) / 864e5); filas.push({ t, txt: `${prox.n}: ${d === 0 ? 'hoy' : d === 1 ? 'mañana' : 'en ' + d + ' días'}`, k: 'se acerca' }); }
    if (t.ejemplo && t.ultima && t.ultima.ids) filas.push({ t, txt: t.ultima.q, k: '¿te acuerdas? ' + t.ultima.ids.length + (t.ultima.ids.length === 1 ? ' idea' : ' ideas') }); else if (hilos.length) filas.push({ t, txt: hilos[0].q, k: hilos.length + (hilos.length === 1 ? ' hilo por tirar' : ' hilos por tirar'), q: hilos[0].q });
  });
  z.innerHTML = filas.length ? '<span class="k">Te espera</span>' + filas.slice(0, 4).map((f, i) => `<button data-esp="${i}"><b>${esc(nombreTema(f.t))}</b><i>${esc(f.k)}</i>${esc(f.txt)}</button>`).join('') : '';
  z.querySelectorAll('[data-esp]').forEach(b => b.onclick = () => { const f = filas[+b.dataset.esp]; $('#inicio').classList.remove('on'); document.body.classList.remove('en-inicio'); if (f.t.ejemplo) return ejemplo(f.t.id); abre(f.t.id); if (f.q) setTimeout(() => pregunta(f.q), 400); });
}
// traer algo con un gesto: pegarlo en cualquier sitio de la página o soltarlo encima
document.addEventListener('paste', ev => {
  if (ev.target.closest && ev.target.closest('input,textarea,[contenteditable]')) return;
  const txt = (ev.clipboardData && ev.clipboardData.getData('text')) || ''; if (!txt.trim()) return;
  ev.preventDefault(); trae(txt);
});
document.addEventListener('dragover', ev => { if (ev.dataTransfer && [...ev.dataTransfer.types].some(x => /text/.test(x))) ev.preventDefault(); });
document.addEventListener('drop', ev => { const txt = ev.dataTransfer && (ev.dataTransfer.getData('text/uri-list') || ev.dataTransfer.getData('text/plain')); if (!txt || !txt.trim()) return; ev.preventDefault(); trae(txt); });
function trae(txt) { // lo que traes empieza un tema nuevo (en Tu mundo o en un ejemplo) o crece en el que tienes abierto
  txt = txt.trim().slice(0, 4000); const t = tema();
  if ($('#inicio').classList.contains('on') || !t || t.demo) { $('#inicio').classList.remove('on'); document.body.classList.remove('en-inicio'); return empieza(txt); }
  $('#q').value = txt; $('#q').focus(); aviso('¿Lo añades a este tema? Pulsa «Preguntar». Para empezar otro, abre Tu mundo.');
}
// quién eres (para que las opciones sean tuyas): dónde vives, qué estudias, tus otros temas y lo que ya has preguntado
const perfil = () => { try { return Object.assign({ donde: '', estudia: '', nivel: '' }, JSON.parse(ls.get('aa_perfil') || '{}')); } catch (e) { return { donde: '', estudia: '', nivel: '' }; } };
// ---------- ampliar: cada idea de un gráfico se hace tema propio, desgranado para estudiarla ----------
function hijoDe(t, i) { const id = t && t.hijos && t.hijos[i.id]; return id ? est.temas.find(x => x.id === id && !x.borrado) || null : null; }
async function ampliaHito(t, i) {
  if (!t || !i) return; const ya = hijoDe(t, i); cierraFicha();
  if (ya) return abre(ya.id);
  const antes = new Set(est.temas.map(x => x.id)), q = String(i.titulo || '').replace(/\s+/g, ' ').trim().slice(0, 200); if (!q) return;
  ampliando = { id: t.id, titulo: nombreTema(t), idea: { id: i.id, titulo: q } };
  try { await empieza(q); } finally {
    const h = est.temas.find(x => !antes.has(x.id)); const pa = ampliando; ampliando = null;
    if (h) { h.padre = h.padre || pa; t.hijos = Object.assign({}, t.hijos || {}, { [i.id]: h.id }); t.mod = Date.now(); guarda(t); guarda(h); if (tema() === h) { pintaCab(); aviso(`Ampliamos «${esc(q)}» como tema propio. Vuelves a «${esc(nombreTema(t))}» desde arriba.`, true); } }
  }
}
// ilustración generada (prueba con tope): solo al pulsar «Ilustrar esta idea»; la guarda el tema y va siempre rotulada como generada
async function ilustraIdea(t, i) {
  if (!codigo()) { const e = new Error(); e.mensaje = 'Entra en tu cuenta para ilustrar'; throw e; }
  const r = await fetch(API + '/ilustra', { method: 'POST', headers: { 'content-type': 'application/json', 'x-andalso-codigo': codigo() }, body: JSON.stringify({ que: [i.titulo, i.lema || ''].filter(Boolean).join('. ').slice(0, 300), tema: nombreTema(t) }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || !j.url) { const e = new Error(); e.mensaje = (j.error && j.error.message) || 'No ha salido: prueba otra vez'; throw e; }
  const url = API + j.url; t.ilus = Object.assign({}, t.ilus || {}, { [i.id]: url }); t.mod = Date.now(); guarda(t); return url;
}
// imágenes del esquema: Wikimedia Commons, solo licencias abiertas, con crédito, y solo lugares, obras y cosas (nunca personas)
const IMG_PERSONAS = /retrato|portrait|busto|\bbust\b|selfie|people|gente|persona|presiden|minist|rueda de prensa|comparecen|\bking\b|\bqueen\b|\brey\b|\breina\b|emperador|emperor|\bactor\b|actriz|actress|singer|cantante|futbolista|footballer|\bmen\b|\bwomen\b|hombres|mujeres|niños|children|births|deaths|nacidos|fallecidos|self-portrait|autorretrato/i;
let imgCache = {}; try { imgCache = JSON.parse(localStorage.getItem('aa_img3') || '{}'); } catch (e) {}
const imgUsadas = new Map(); let imgCola = Promise.resolve();
const sinHTML = h => { let x = ''; try { x = new DOMParser().parseFromString(String(h || ''), 'text/html').body.textContent || ''; } catch (e) {} return x.replace(/\s+/g, ' ').trim(); }; // DOMParser: el HTML de fuera no ejecuta nada
function imagenDe(o) {
  const i = o && o.idea; if (!i) return null;
  // solo el tema y lo que tiene lugar u obra: un concepto abstracto buscado en Commons trae cualquier cosa
  const q = String(o.q || '').trim(); if (!q || !(i.centro || o.lugar || /^(obras|parada|lugar|lugares|escenas)$/.test(i.papel))) return null;
  const k = norm(q).replace(/\s+/g, ' ').trim().slice(0, 80); if (!k) return null;
  const da = r => { if (!r) return null; const otro = imgUsadas.get(r.url); if (otro && otro !== i.id) return null; imgUsadas.set(r.url, i.id); return r; }; // una imagen no se repite en dos ideas
  if (k in imgCache) return Promise.resolve(da(imgCache[k]));
  return imgCola = imgCola.then(() => buscaImagen(q)).then(r => { imgCache[k] = r; try { localStorage.setItem('aa_img3', JSON.stringify(imgCache)); } catch (e) {} return da(r); }, () => null);
}
async function buscaImagen(q) {
  const u = 'https://commons.wikimedia.org/w/api.php?' + new URLSearchParams({ action: 'query', format: 'json', origin: '*', generator: 'search', gsrsearch: 'filetype:bitmap ' + q, gsrnamespace: '6', gsrlimit: '10', prop: 'imageinfo|categories', cllimit: 'max', clshow: '!hidden', iiprop: 'url|extmetadata|size', iiurlwidth: '640' });
  const j = await (await fetch(u)).json();
  const pgs = Object.values((j.query || {}).pages || {}).sort((a, b) => (a.index || 0) - (b.index || 0));
  for (const pg of pgs) {
    const ii = pg.imageinfo && pg.imageinfo[0]; if (!ii) continue;
    const m = ii.extmetadata || {}, v = x => (m[x] && m[x].value) || '', lic = sinHTML(v('LicenseShortName'));
    if (/NC|ND/.test(lic) || !/CC|public domain|PD|dominio/i.test(lic) || (ii.width || 0) < 480) continue;
    const cats = (pg.categories || []).map(c => c.title).join(' ');
    if (IMG_PERSONAS.test(pg.title + ' ' + cats + ' ' + sinHTML(v('ImageDescription')).slice(0, 300) + ' ' + sinHTML(v('ObjectName')))) continue;
    const url = ii.thumburl || ii.url; if (!/^https:\/\/upload\.wikimedia\.org\//.test(url)) continue;
    return { url, autor: sinHTML(v('Artist')).slice(0, 48) || 'Autor en Commons', lic, pag: /^https:\/\/commons\.wikimedia\.org\//.test(ii.descriptionurl || '') ? ii.descriptionurl : '' };
  }
  return null;
}
function perfilDe(t) {
  const p = perfil(), otros = est.temas.filter(x => x.id !== t.id && !x.demo && x.titulo).slice(0, 8).map(x => x.titulo), antes = t.capas.map(c => c.q).filter(Boolean).slice(-6);
  return Object.assign({ donde: p.donde, estudia: p.estudia, otros, antes }, t.padre ? { padre: { titulo: t.padre.titulo, idea: t.padre.idea && t.padre.idea.titulo } } : {});
}
function aviso(html, largo, donde) { const a = $('#aviso'); a.innerHTML = html; a.classList.toggle('bajo', donde !== 'arriba'); /* abajo por defecto: arriba tapaba el título */ a.classList.add('on'); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove('on'), largo ? 7000 : 3500); }

// ---------- arranque ----------
const qs = new URLSearchParams(location.search);
if (/^[A-Za-z0-9_-]{6,64}$/.test(qs.get('c') || '')) { ls.set('aa_codigo', qs.get('c')); history.replaceState(null, '', location.pathname); }
midePie(); pintaCuenta();
// al recargar se abre el último tema donde hiciste algo (un hilo, una nota, una prueba, una ficha leída); un ejemplo que solo abriste no cuenta
const cuandoToque = t => t.toque || (t.ejemplo ? t.tocado || 0 : t.mod || t.creado || 0);
const ultimoTema = () => est.temas.filter(t => !t.borrado && (!t.ejemplo || t.tocado) && (!t.demo || t.ejemplo)).sort((a, b) => cuandoToque(b) - cuandoToque(a))[0] || null;
{ const ult = ultimoTema();
  if (vaA()) {} // la dirección manda: un ejemplo (?ej=), un tema tuyo (#t=) o Tu mundo (#mundo)
  else if (ult && ult.ejemplo) ejemplo(ult.id);
  else if (ult) abre(ult.id);
  else if (est.temas.some(t => !t.demo && (t.capas.length || t.mios.length))) muestraInicio();
  else ejemplo(EJEMPLOS[0].id); }
sincroniza(true);
// los hilos escritos a mano de los ejemplos (docs/contenido/hilos.json) mandan sobre el respaldo de motor/hilos.js; si no llegan, sigue el respaldo
(async () => { try { const H = HI(); if (!H || !H.ponEjemplos) return; const r = await fetch('../../docs/contenido/hilos.json'); if (!r.ok) return; const j = await r.json(); hilosCargados = H.ponEjemplos(j); const t = tema(); if (t && t.grabado && !t.sinCuenta) pintaPuertas(); } catch (e) {} })();
window.andalsoApp = { est, tema, pinta, abre, noticiaDe, cartel, hilos: () => hilosCargados }; // para pruebas
})();
