/* and also · APP · las pantallas del núcleo (encargo 09; 05-PRODUCTO § 2 y § 7.3; 05-CONTRATO § 4; aspecto: 04-ASPECTO)
 *
 *   #/            la caja (la pestaña siempre abierta) y, debajo, tu diario y tus proyectos
 *   #/llega       lo que llega: la galerada (separar) o el desgranado, las opciones y a qué proyecto va
 *   #/p/ID        el proyecto como diario: lo nuevo, la cifra, por dónde seguir, los días, lo que sabes, los paneles y lo que construyes
 *   #/p/ID/o/OID  una obra: el relato (tu noticia o tus apuntes, con la guarda de componer a la vista) o la lámina
 *   #/p/ID/repaso el repaso y «Ponte a prueba», con los hechos del proyecto, sin IA
 *
 * La app solo habla con el motor a través de app/cliente.js (window.andalsoCliente). No es un chat: lo que entra se convierte
 * en un proyecto. Lo tuyo va en verde; los veredictos, por su forma. Nada bloquea la pantalla mientras piensa la IA.
 */
(function () {
'use strict';
const C = window.andalsoCliente;
const doc = document;
const $ = (s, r) => (r || doc).querySelector(s);
const $$ = (s, r) => [...(r || doc).querySelectorAll(s)];
const lista = x => (Array.isArray(x) ? x : []);
const copia = o => JSON.parse(JSON.stringify(o));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NB = '\u00A0';
/* las cifras al pintar, de una sola forma (04 § 4, C14):
   - espacio duro entre la cifra y su unidad: «3,314 %» no se parte nunca;
   - un intervalo lleva raya corta sin espacios y espacio duro antes de la unidad, «89–103 €», y va entero en una línea
     (ni «89-» al final de una ni «103 €/mes» al principio de la otra). Una fecha ISO (2026-12-05) no es un intervalo. */
const RANGO = /(?<![\d.,]|\d[-–])(\d[\d.,]*)[ \u00A0\u2009]?[-–][ \u00A0\u2009]?(\d[\d.,]*)(?![\d.,]*[ \u00A0\u2009]?[-–][ \u00A0\u2009]?\d)([ \u00A0]?(?:%|€|euros?)(?:[ \u00A0]?\/[ \u00A0]?(?:mes|año|día|semana))?)?/g;
const rango = (a, b, u) => a + '–' + b + (u ? NB + u.trim().replace(/\s*\/\s*/, '/') : '');
const rangoTxt = s => String(s == null ? '' : s).replace(RANGO, (x, a, b, u) => rango(a, b, u));   // para el lienzo y los atributos
const duro = s => esc(s).replace(RANGO, (x, a, b, u) => `<span class="nw">${rango(a, b, u)}</span>`).replace(/(\d)\s?(%|€)/g, '$1' + NB + '$2');
const num = v => Number(v).toLocaleString('es-ES', { maximumFractionDigits: 3 });
const quieto = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
const movil = () => !!(window.matchMedia && matchMedia('(max-width: 760px)').matches);
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'];
const MES_L = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const SEMANA = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const hoyISO = () => new Date().toISOString().slice(0, 10);
const fFecha = f => { if (!f) return ''; const [a, m, d] = String(f).slice(0, 10).split('-'); if (d) return `${+d} ${MES[+m - 1]} ${a}`; if (m) return `${MES[+m - 1]} ${a}`; return a; };
const madrid = iso => {
  const d = new Date(iso); if (isNaN(d)) return { dia: '', hora: '', clave: '', semana: '' };
  const p = new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false, weekday: 'long' }).formatToParts(d);
  const g = t => (p.find(x => x.type === t) || {}).value || '';
  return { dia: `${+g('day')} ${MES[+g('month') - 1]}`, anio: g('year'), hora: `${g('hour')}:${g('minute')}`, clave: `${g('year')}-${String(g('month')).padStart(2, '0')}-${String(g('day')).padStart(2, '0')}`, semana: g('weekday') };
};

/* ---------- signos dibujados (las fuentes no traen → ⇢ ≠ ↗) ---------- */
const SIG = {
  flecha: '<path d="M1 5h13M10.5 1.5 14 5l-3.5 3.5"/>',
  conse: '<path d="M1 5h2.6M5.7 5h2.6M10.4 5h3.6M10.5 1.5 14 5l-3.5 3.5"/>',
  distinto: '<path d="M2 3.4h12M2 6.6h12M10.6 .6 5.4 9.4"/>',
  mas: '<path d="M8 1v8M3.6 5h8.8"/>',
  punto: '<circle cx="8" cy="5" r="1.5" fill="currentColor" stroke="none"/>',
  sale: '<path d="M3.5 8.5 12 1.5M6.5 1.5H12v5.4"/>',
  vuelta: '<path d="M4 2.5 1.5 5 4 7.5M1.5 5H11a3.5 3.5 0 0 1 0 7"/>'
};
const S = n => `<svg class="sg" viewBox="0 0 16 10" aria-hidden="true">${SIG[n]}</svg>`;
const REL = {
  explica: { sig: 'flecha', sale: 'explica', entra: 'lo explica' },
  consecuencia: { sig: 'conse', sale: 'lleva a', entra: 'viene de' },
  contradice: { sig: 'distinto', sale: 'contradice', entra: 'lo contradice' },
  amplia: { sig: 'mas', sale: 'amplía', entra: 'lo amplía' },
  ejemplo: { sig: 'punto', sale: 'es ejemplo de', entra: 'tiene un ejemplo en' },
  actualiza: { sig: 'flecha', sale: 'actualiza', entra: 'lo actualiza' }
};
const CL = { 'es así': 'si', 'a medias': 'medias', 'no es así': 'no', 'sin fuente': 'sin', dicho: 'dicho' };
const VEREDICTOS = ['es así', 'a medias', 'no es así', 'sin fuente', 'dicho'];
const muestra = v => `<span class="mu mu-${CL[v] || 'sin'}" aria-hidden="true"></span>`;
const etVer = v => `<span class="v">${muestra(v)}${esc(v)}</span>`;
const FIRME = { confirmado: 0, 'sin confirmar': 1, 'una fuente': 1, 'fuentes menores': 2, 'en disputa': 3, superado: 4 };   // «una fuente», nombre antiguo de «sin confirmar»
const slug = s => String(s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-');

/* ---------- la cifra: el número y su unidad, con espacio duro ---------- */
function partes(c) {
  if (!c || c.valor == null || !isFinite(Number(c.valor))) return null;
  const v = c.hasta != null ? `${num(c.valor)}–${num(c.hasta)}` : num(c.valor);
  const u = String(c.unidad || '').trim();
  if (u === '%') return { v, u: '%', peq: '' };
  if (/^€/.test(u) || /^euros?/.test(u)) return { v, u: '€', peq: u.replace(/^€|^euros?/, '').replace(/^\s*\/\s*/, 'al ').trim() };
  return { v, u: '', peq: u };
}
const cifraTxt = c => { const p = partes(c); if (!p) return ''; return p.v + (p.u ? NB + p.u : '') + (p.peq ? ' ' + p.peq : ''); };
function cifraHTML(c, cls, sub) {
  const p = partes(c);
  if (!p) return `<span class="sin-cifra ${cls || ''}" aria-hidden="true">—</span>`;
  // la raya corta de Gloock es fina y baja: a tamaño cartel «89–103» se leería «89 103»; se dibuja como filete a media altura
  const big = `<span class="nw">${esc(p.v).replace('–', '<span class="raya">–</span>')}${p.u ? `<span class="u">${NB}${p.u}</span>` : ''}</span>` + (p.peq ? `<span class="u-txt">${esc(p.peq)}</span>` : '');
  return `<div class="cifra ${cls || ''}">${big}${sub ? `<span class="ud">${esc(sub)}</span>` : ''}</div>`;
}
/* lo que aún no ha pasado va en hueco: un hecho con «vence» o fecha futura */
const futuro = h => { const f = h && (h.vence || h.fecha); return !!f && /^\d{4}-\d{2}-\d{2}$/.test(f) && f > hoyISO(); };

/* ---------- palotes de fuentes: una raya por fuente; la altura dice el tipo ---------- */
const TIPOS_F = ['oficial', 'referencia', 'otra'];
const cuentaF = fs => { const o = { oficial: 0, referencia: 0, otra: 0 }; lista(fs).forEach(f => { o[TIPOS_F.includes(f.tipo) ? f.tipo : 'otra']++; }); return o; };
const palotes = fs => { const o = cuentaF(fs); let h = ''; TIPOS_F.forEach(t => { for (let i = 0; i < Math.min(o[t], 8); i++) h += `<i class="p-${t}"></i>`; }); return h ? `<span class="pal" aria-hidden="true">${h}</span>` : ''; };
const cuentaTxt = fs => { const o = cuentaF(fs), p = []; if (o.oficial) p.push(`${o.oficial} oficial${o.oficial > 1 ? 'es' : ''}`); if (o.referencia) p.push(`${o.referencia} de referencia`); if (o.otra) p.push(`${o.otra} menor${o.otra > 1 ? 'es' : ''}`); return p.join(' · ') || 'sin fuentes'; };
// la cifra de un hecho confirmado se ha visto en su fuente (verificada: true) o está por comprobar (contrato § 2.2), como dice la nota
const cifraVista = h => !h.cifra || h.estado !== 'confirmado' ? '' : h.verificada === true ? '<span class="vista">cifra vista en su fuente</span>' : '<span class="vista por">cifra por comprobar</span>';
// el estado y el recuento no usan la misma palabra (revisión de la fase 3, § 3): «una fuente» es un estado, «2 fuentes» un recuento
const estTxt = h => { const e = h && h.estado; if (e === 'una fuente' || e === 'sin confirmar' || (e === 'fuentes menores' && lista(h.fuentes).length < 2)) return 'sin confirmar'; return e || 'sin estado'; };
const estadoHTML = (h, txt) => `<span class="est-linea"><span class="est est-${slug(h.estado)}">${esc(estTxt(h))}</span>${palotes(h.fuentes)}${txt !== false ? `<span>${esc(cuentaTxt(h.fuentes))}</span>${cifraVista(h)}` : ''}</span>`;
// el emoji del original, en gris (04 § 6.2)
const grisEmoji = html => String(html).replace(/(\p{Extended_Pictographic}\uFE0F?)/gu, '<span class="emoji" aria-hidden="true">$1</span>');
// una frase con verbo, en Newsreader y en gris (no en mono)
const linea = t => t ? `<p class="linea">${t}</p>` : '';
const urlSegura = u => /^https?:\/\//i.test(String(u || '')) ? String(u) : '';
const fuenteA = f => { const u = urlSegura(f.url), m = esc(String(f.medio || 'fuente').replace(/\s*\(.*?\)\s*/g, '')); return u ? `<a class="fu ${esc(f.tipo || 'otra')}" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${m}${S('sale')}</a>` : `<span class="fu ${esc(f.tipo || 'otra')}">${m}</span>`; };

/* ======================================================================
   EL ESTADO: tus proyectos, en este navegador
   ====================================================================== */
const CLAVE = 'aa_proyectos';
const est = { proyectos: [], llega: null, vista: 'causa', handle: null, lam: null };
function lee() {
  try { est.proyectos = lista(JSON.parse(localStorage.getItem(CLAVE) || '[]')).map(p => C.migra(p)); } catch (e) { est.proyectos = []; }
  try { const l = sessionStorage.getItem('aa_llega'); if (l) est.llega = JSON.parse(l); } catch (e) { /* sin sesión */ }
}
const modVisto = new Map();   // id → el mod que ya se ha mandado a sincronizar
function guarda() {
  const guardados = est.proyectos.filter(p => !p.provisional);
  try { localStorage.setItem(CLAVE, JSON.stringify(guardados)); } catch (e) { aviso('No se ha podido guardar en este navegador (¿modo privado o sin espacio?).'); }
  // con invitación, lo cambiado se sube (el cliente agrupa: una vez por proyecto cada 60 s y al salir de la página)
  if (!C.codigo()) return;
  const vivos = new Set(guardados.map(p => p.id));
  guardados.forEach(p => { if ((p.mod || 0) > (modVisto.get(p.id) || 0)) { modVisto.set(p.id, p.mod || 0); C.sincroniza(p); } });
  [...modVisto.keys()].forEach(id => { if (!vivos.has(id)) { modVisto.delete(id); C.sincroniza({ id, nucleo: 2, borrado: true, mod: Date.now() }); } });
}
/* al arrancar y al volver a la pestaña, con invitación: lo del servidor gana si es más nuevo */
async function traeDelServidor() {
  const remotos = await C.traeProyectos();
  if (!remotos.length) return;
  let cambia = false;
  remotos.forEach(r => {
    const i = est.proyectos.findIndex(p => p.id === r.id), l = est.proyectos[i];
    if (l && (l.mod || 0) >= (r.mod || 0)) return;
    if (r.borrado) { if (l) { est.proyectos.splice(i, 1); cambia = true; } return; }
    const q = C.migra(r); modVisto.set(q.id, q.mod || 0);
    if (l) est.proyectos[i] = q; else est.proyectos.push(q);
    cambia = true;
  });
  if (!cambia) return;
  est.proyectos.forEach(p => { if (!modVisto.has(p.id)) modVisto.set(p.id, p.mod || 0); });
  guarda();
  const h = location.hash || '#/';
  if (h === '#/' || (h.startsWith('#/p/') && !doc.activeElement.matches('input, textarea'))) render();
}
function guardaLlega() { try { if (est.llega && !est.llega.trabajando) sessionStorage.setItem('aa_llega', JSON.stringify(est.llega)); else sessionStorage.removeItem('aa_llega'); } catch (e) { /* sin sesión */ } }
const P = id => est.proyectos.find(p => p.id === id);
function pon(p) { // guarda un proyecto nuevo o su versión nueva
  const i = est.proyectos.findIndex(x => x.id === p.id);
  delete p.provisional;
  if (i >= 0) est.proyectos[i] = p; else est.proyectos.unshift(p);
  guarda(); return p;
}
const sello = p => { const t = Math.max(Date.now(), (p.mod || 0) + 1); p.mod = t; p.actualizado = new Date(t).toISOString(); return p; };
const H = (p, id) => lista(p && p.hechos).find(h => h.id === id);
const corto = h => C.corto(h);
const vivos = p => lista(p.hechos).filter(h => h.estado !== 'superado');
const otros = p => est.proyectos.filter(x => !p || x.id !== p.id).map(x => ({ id: x.id, titulo: x.titulo, huellas: lista(x.hechos).map(h => h.huella).filter(Boolean) }));
const sigId = (arr, letra) => letra + (lista(arr).reduce((m, x) => Math.max(m, +(String(x.id || '').match(new RegExp('^' + letra + '(\\d+)$')) || [0, 0])[1]), 0) + 1);
const formaNom = (f, p) => ({ noticia: 'Tu noticia', apuntes: 'Tus apuntes', sala: 'Tu sala', campo: 'Tu once', dias: 'Tu plan', mapa: 'Tu mapa' }[f] || (p && p.modo === 'estudiar' ? 'Tus apuntes' : 'Tu noticia'));

/* ======================================================================
   LA GALERADA: lo que te llegó, con las marcas del corrector
   ====================================================================== */
function esquinas(t) {
  const p = String(t).split(' '), A = '<i class="esq a" aria-hidden="true"></i>', Z = '<i class="esq c" aria-hidden="true"></i>';
  if (p.length === 1) return `<span class="nw">${A}${esc(p[0])}${Z}</span>`;
  return `<span class="nw">${A}${esc(p[0])}</span> ${esc(p.slice(1, -1).join(' '))}${p.length > 2 ? ' ' : ''}<span class="nw">${esc(p[p.length - 1])}${Z}</span>`;
}
// la corrección sobre el tachado sale del hecho enlazado (hecho.cifra), nunca de la IA; sin cifra, se tacha sin corrección
function marcaHTML(seg, a, n, o, p) {
  let inner = esc(seg);
  const h = a.hecho && H(p, a.hecho);
  if (a.veredicto === 'no es así' && o.correcciones && h && h.cifra) {
    const re = /\d[\d.,]*\s?(?:%|euros?|€)?/g; let m, last = null; while ((m = re.exec(seg))) last = m;
    if (last) inner = esc(seg.slice(0, last.index)) + `<span class="corr" data-c="${esc(cifraTxt(h.cifra).replace(/ al mes$| \S+\/\S+$/, ''))}">${esc(last[0])}</span>` + esc(seg.slice(last.index + last[0].length));
  }
  if (a.veredicto === 'dicho') inner = esquinas(seg);
  const ll = o.llamadas ? `<sup class="ll" id="ll-${esc(o.pref)}-${n}">${n}</sup>` : '';
  return `<span class="m m-${CL[a.veredicto] || 'sin'}" style="--i:${n}" title="${esc(a.veredicto)}">${inner}</span>${ll}`;
}
function galerada(e, p, o) {
  o = Object.assign({ llamadas: true, correcciones: true, pref: e.id, extracto: 0 }, o);
  const og = String(e.original || ''), afs = lista(e.afirmaciones).filter(a => Array.isArray(a.pos)).sort((a, b) => a.pos[0] - b.pos[0]);
  let h = '', pos = 0, n = 0; const notas = [];
  if (o.extracto && og.length > o.extracto && afs.length) {
    afs.forEach((a, i) => { n++; h += (i ? ' ' : '') + '[…] ' + marcaHTML(og.slice(a.pos[0], a.pos[1]), a, n, o, p); notas.push({ n, a }); });
    h += ' […]';
  } else {
    for (const a of afs) { if (a.pos[0] < pos) continue; h += esc(og.slice(pos, a.pos[0])); n++; h += marcaHTML(og.slice(a.pos[0], a.pos[1]), a, n, o, p); notas.push({ n, a }); pos = a.pos[1]; }
    h += esc(og.slice(pos));
  }
  // lo que no se pudo situar en el texto también tiene su nota, al final
  lista(e.afirmaciones).filter(a => !Array.isArray(a.pos)).forEach(a => { n++; notas.push({ n, a, fuera: true }); });
  h = grisEmoji(h.replace(/\n/g, '<br>'));
  return { html: h, notas };
}
// la nota al margen: el veredicto, el porqué y las fuentes del HECHO enlazado (su estado manda; no la nota suelta de la IA)
function notaHTML(x, p, pref) {
  const a = x.a, h = a.hecho && H(p, a.hecho);
  const fs = h ? h.fuentes : a.fuentes;
  return `<li class="nota" data-n="${x.n}" id="nota-${esc(pref)}-${x.n}">
    <p class="nv"><b>${x.n}</b>${etVer(a.veredicto)}${a.quien ? `<span>${esc(a.quien)}</span>` : ''}</p>
    ${x.fuera ? `<p class="nh">«${esc(a.texto)}»</p>` : ''}
    <p class="np">${duro(a.porque || '')}</p>
    ${h ? `<p class="nh">${h.cifra ? `<b>${duro(cifraTxt(h.cifra))}</b> · ` : ''}<button type="button" data-ficha="${esc(h.id)}">${esc(estTxt(h))}</button></p>` : ''}
    ${lista(fs).length ? `<p class="nf">${palotes(fs)}${lista(fs).slice(0, 4).map(fuenteA).join('')}${lista(fs).length > 4 ? `<span>y ${lista(fs).length - 4} más</span>` : ''}</p>` : ''}</li>`;
}
const leyendaHTML = () => `<p class="leyenda" aria-label="Las cinco marcas">${VEREDICTOS.map(etVer).join('')}</p>`;
/* la glosa al margen: cada nota a la altura de su llamada, sin pisarse (en el móvil baja debajo del texto) */
function colocaGlosa(raiz) {
  // el dato bueno va centrado sobre el tachado, salvo pegado al margen: ahí se alinea al borde para no salirse
  $$('.galerada .corr, .recorte .corr, .mini-g .corr', raiz || doc).forEach(c => {
    c.className = 'corr';
    const caja = c.closest('.galerada, .recorte, .mini-g'); if (!caja) return;
    const r = c.getBoundingClientRect(), k = caja.getBoundingClientRect(), ancho = parseFloat(getComputedStyle(c, '::before').width) || 0;
    if (r.left + r.width / 2 - ancho / 2 < k.left) c.className = 'corr izq'; else if (r.left + r.width / 2 + ancho / 2 > k.right) c.className = 'corr der';
  });
  $$('.glosa', raiz || doc).forEach(g => {
    const notas = $$('.nota', g);
    if (movil()) { notas.forEach(n => { n.style.top = ''; }); g.style.height = ''; return; }
    const base = g.getBoundingClientRect().top;
    let fondo = 0;
    notas.forEach(n => {
      const ll = doc.getElementById(n.id.replace(/^nota-/, 'll-'));
      let top = ll ? ll.getBoundingClientRect().top - base - 6 : fondo;
      top = Math.max(top, fondo ? fondo + 14 : 0);
      n.style.top = top + 'px'; fondo = top + n.offsetHeight;
    });
    g.style.height = fondo + 'px';
  });
}
window.addEventListener('resize', () => { clearTimeout(colocaGlosa.t); colocaGlosa.t = setTimeout(() => colocaGlosa(), 120); });

/* ======================================================================
   AVISOS Y CAPAS
   ====================================================================== */
function aviso(texto, o) {
  o = o || {};
  const cont = $('#avisos'); cont.innerHTML = '';
  const d = doc.createElement('div'); d.className = 'aviso'; d.setAttribute('role', 'status');
  d.innerHTML = `<span>${o.html ? texto : duro(texto)}</span>${o.deshacer ? '<button type="button" data-a="deshacer">Deshacer</button>' : ''}${o.reintenta ? '<button type="button" data-a="reintenta">Prueba otra vez</button>' : ''}<button type="button" data-a="cerrar">Cerrar</button>`;
  cont.appendChild(d);
  const quita = () => { d.remove(); ajustaAviso(); };
  d.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.a === 'deshacer' && o.deshacer) o.deshacer(); if (b.dataset.a === 'reintenta' && o.reintenta) o.reintenta(); quita(); });
  // se cierra solo a los 4 s; con algo que pulsar (deshacer, probar otra vez), a los 8
  clearTimeout(aviso.t); aviso.t = setTimeout(quita, o.ms || (o.deshacer || o.reintenta ? 8000 : 4000));
  aviso.creado = Date.now(); aviso.vivas = 1;
  ajustaAviso();
}
// mientras hay aviso, la página deja sitio abajo: el último bloque no queda tapado
function ajustaAviso() { const d = $('#avisos .aviso'); doc.body.style.paddingBottom = d ? (d.offsetHeight + 28) + 'px' : ''; }
// al cambiar de pantalla, el aviso de la anterior se va (el que acaba de salir con el cambio, se queda)
function borraAvisos() { if (aviso.vivas && Date.now() - (aviso.creado || 0) < 500) { aviso.vivas = 0; return; } clearTimeout(aviso.t); $('#avisos').innerHTML = ''; ajustaAviso(); }
let antesDeCapa = null;
function capa(html, o) {
  o = o || {};
  cierraCapa(true);
  antesDeCapa = doc.activeElement;
  const c = $('#capas');
  c.innerHTML = `<div class="capa-fondo" data-cierra></div><section class="capa ${o.centro ? 'centro' : ''}" role="dialog" aria-modal="true" aria-labelledby="capa-t" tabindex="-1"><button class="cierra" type="button" data-cierra>Cerrar</button>${html}</section>`;
  const s = $('.capa', c); s.focus();
  return s;
}
function cierraCapa(silencio) {
  const c = $('#capas'); if (!c.innerHTML) return;
  c.innerHTML = '';
  if (!silencio && antesDeCapa && antesDeCapa.isConnected) antesDeCapa.focus();
}
doc.addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#capas').innerHTML) { e.preventDefault(); cierraCapa(); }
  if (e.key === 'Tab' && $('#capas .capa')) { // el foco no sale de la capa
    const f = $$('#capas .capa a[href], #capas .capa button:not([disabled]), #capas .capa input, #capas .capa textarea, #capas .capa [tabindex="0"]').filter(x => x.offsetParent !== null);
    if (!f.length) return; const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && doc.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && doc.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});

/* la barra: las preguntas que quedan hoy (solo con invitación) */
function pintaBarra(miga) {
  const cod = C.codigo();
  const cu = C.cupo;
  if (!cod) $('#ia').innerHTML = '<span class="txt">Sin invitación: prueba con lo ya separado</span>';
  else if (cu && cu.cupo == null && cu.quedan == null && cu.usadas != null) $('#ia').innerHTML = '<span class="txt">Preguntas sin límite</span>';
  else {
    const tope = cu && cu.cupo != null ? cu.cupo : 5, quedan = cu && cu.quedan != null ? cu.quedan : cu && cu.usadas != null ? Math.max(0, tope - cu.usadas) : null;
    $('#ia').innerHTML = `<span class="rayas" aria-hidden="true">${Array.from({ length: Math.min(tope, 10) }, (_, i) => `<i${quedan != null && i >= quedan ? ' class="gastada"' : ''}></i>`).join('')}</span><span class="txt">Preguntas de hoy: ${quedan == null ? tope : quedan} de ${tope}</span>`;
    $('#ia').title = 'Las preguntas que te quedan hoy. Lo ya separado no gasta.';
  }
  $('#miga').textContent = miga || '';
  $$('.barra nav a').forEach(a => a.classList.toggle('on', !miga));
}

/* ======================================================================
   LAS OPCIONES: lo que gasta, se dice; lo que no gasta, también
   ====================================================================== */
const ETIQ = { investigar: 'Investigar', redactar: 'Escribir', lamina: 'Montar', vista: 'Ver', nota: 'Apuntar', compartir: 'Mandar', repasar: 'Repasar', unir: 'Unir' };
const tusOps = () => { const cu = C.cupo; return cu && cu.cupo ? cu.cupo : 5; };
const gastaTxt = o => o.gasta ? 'gasta 1' : '';
const esInv = o => !!(o && o.accion && o.accion.op === 'investigar');
/* lo que hace cada opción, sin palabras de dentro: el motor aún escribe «la guarda», «El borrador con IA», «Ese día se mira solo
   este hecho» y «sin IA» (motor/opciones.js; no se arregló en la fase 4). Cuando salgan bien de allí, esto sobra */
const HACE = [
  [/^Guarda el (.+?) en tu diario\. Ese día se mira solo este hecho\.$/, 'Queda apuntado en tu diario para el $1.'],
  [/^Escribes tú con tus hechos;/, 'Eliges los hechos y escribes;'],
  [/la guarda comprueba cada cifra/g, 'cada cifra se revisa contra ellos mientras escribes'],
  [/El borrador con IA/g, 'El borrador de la IA'],
  [/,? sin IA(?=[.,])/gi, ''],
  [/\s*Sin IA\.\s*$/, '']
];
const haceTxt = t => HACE.reduce((x, [a, b]) => x.replace(a, b), String(t || '')).trim();
// lo que hace investigar se dice una vez, en la cabecera; cada fila lleva solo «gasta 1»
const invLinea = ops => lista(ops).some(esInv) ? linea('Investigar busca en fuentes fiables y engancha lo nuevo a lo que ya tienes.') : '';
// en lo que llega, «Manda la corrección» abre la imagen ahí mismo, sin llevarlo antes a un proyecto
function opcionesHTML(ops, llega) {
  return `<ol class="opciones">${lista(ops).map((o, i) => { const hace = esInv(o) ? '' : haceTxt(o.hace), g = gastaTxt(o); return `<li>
    <p class="t${/^¿|\?$/.test(o.texto) || esInv(o) ? ' preg' : ''}">${duro(o.texto)}</p>
    ${hace || g ? `<p class="hace">${duro(hace)}${hace && g ? ' · ' : ''}${g ? `<b class="gasta">${g}</b>` : ''}</p>` : ''}
    <button class="acc" type="button" ${llega && o.accion && o.accion.op === 'compartir' ? 'data-accion="cartel"' : `data-opcion="${i}"`}>${esc(ETIQ[o.accion && o.accion.op] || o.verbo || 'Hacer')}${S('flecha')}</button></li>`; }).join('')}</ol>`;
}
async function haz(p, o) { // ejecuta una opción sobre un proyecto ya guardado
  const a = o.accion || {};
  if (a.op === 'investigar') return pideInvestigar(p, a.hilo ? { hilo: a.hilo } : a.hueco ? { hueco: a.hueco } : a.hecho ? { hecho: a.hecho } : { pregunta: o.texto }, o.texto);
  if (a.op === 'vista') { est.vista = a.vista || 'tiempo'; est.foco = a.id || ''; return ir(`#/p/${p.id}`, 'sala'); }
  if (a.op === 'redactar') return nuevaObra(p, a.forma || (p.modo === 'estudiar' ? 'apuntes' : 'noticia'), lista(o.nombra).filter(id => H(p, id)));
  if (a.op === 'lamina') return nuevaObra(p, a.forma || 'campo');
  if (a.op === 'nota') return abreFicha(p, a.sobre || lista(o.nombra).find(id => H(p, id)) || '', true);
  if (a.op === 'compartir') { const e = lista(p.entradas).find(x => x.id === a.entrada) || lista(p.entradas).find(x => lista(x.afirmaciones).some(y => y.veredicto === 'no es así')); return e ? cartel(p, e) : aviso('No hay ninguna corrección que mandar en este proyecto.'); }
  if (a.op === 'repasar') return ir(`#/p/${p.id}/repaso`);
  if (a.op === 'unir') {
    const q = P(a.con); if (!q) return aviso('Ese proyecto ya no está.');
    const hu = a.huella || (lista(p.hechos).find(h => lista(q.hechos).some(x => x.huella && x.huella === h.huella)) || {}).huella;
    const r = C.sinIA.une(q, p, hu);
    if (!r || r.error) return aviso((r && r.error) || 'No se han podido unir.');
    pon(sello(C.migra(r.proyecto))); aviso(`Unido con «${q.titulo}»: ${lista(r.hechos).length} hechos más, con sus fuentes.`, { tuyo: true });
    est.vista = 'red'; return ir(`#/p/${p.id}`, 'sala');
  }
  aviso('Esto todavía no está en la app.');
}
/* investigar nunca se lanza solo: antes, qué va a hacer y cuánto cuesta */
function pideInvestigar(p, pedido, pregunta) {
  const q = pregunta || (pedido.hueco && pedido.hueco.pregunta) || (pedido.hilo && (lista(p.hilos).find(l => l.id === pedido.hilo) || {}).pregunta) || '';
  const s = capa(`<p class="kick"><b>Investigar</b> · ${esc(p.titulo)}</p>
    <h2 id="capa-t">¿Investigar esto?</h2>
    <p class="lect preg">${duro(q)}</p>
    <p class="lect">Primero se mira lo que ya sabe el proyecto: si está, no gasta. Si no, se busca en fuentes fiables y lo nuevo llega con su fuente, enganchado a lo que tienes.</p>
    <p class="gasta" style="margin-top:14px"><b>Gasta 1 de tus ${tusOps()} preguntas de hoy</b> si no lo sabe ya · tarda de 15 a 30 segundos y puedes seguir con lo tuyo</p>
    <div class="acciones"><button class="btn" type="button" data-si>Sí, investígalo${S('flecha')}</button><button class="acc suave" type="button" data-cierra>Ahora no</button></div>`, { centro: true });
  $('[data-si]', s).addEventListener('click', async () => {
    cierraCapa();
    aviso('Investigando… puedes seguir con lo tuyo.', { ms: 30000 });
    const r = await C.investigar(p, pedido, { hoy: hoyISO() });
    if (r && r.error === 'sin IA') return aviso('Para investigar hace falta la invitación. No se ha gastado nada.', { ms: 6000 });
    if (!r || r.error) return aviso((r && r.error) || 'No se pudo investigar.', { ms: 12000, reintenta: r && r.reintentar ? () => pideInvestigar(P(p.id) || p, pedido, pregunta) : null });
    const q2 = pon(sello(C.migra(r.proyecto)));
    const n = lista(r.hechos).length;
    aviso(r.informe && r.informe.yaLoSabia ? `Ya lo sabías: ${n === 1 ? 'un hecho' : n + ' hechos'} de este proyecto lo responden. No ha gastado nada.` : `${n === 1 ? 'Un hecho nuevo' : n + ' hechos nuevos'}, con sus fuentes.`, { ms: 6000 });
    if (location.hash.startsWith('#/p/' + q2.id)) render();
    const id = lista(r.hechos)[0]; if (id) setTimeout(() => { const el = $(`[data-hecho="${id}"]`); if (el) el.scrollIntoView({ block: 'center', behavior: quieto() ? 'auto' : 'smooth' }); }, 60);
  });
}

/* ======================================================================
   1 · LA CAJA: la pestaña siempre abierta, y debajo tu diario
   ====================================================================== */
const GRABADAS = [
  { t: '⚠️ Ojo los que tenéis hipoteca: el euríbor se ha disparado al 4% y en enero las cuotas suben 300 euros al mes. Los bancos se están forrando a nuestra costa. Pasadlo.', k: 'mensaje de WhatsApp' },
  { t: '¿Qué decidirá el BCE el 17 de diciembre?', k: 'pregunta' },
  { t: 'La Constitución se aprobó en referéndum el 6 de diciembre de 1978 y desde entonces nadie la ha tocado.', k: 'mensaje' },
  { t: 'Las vacunas de ARN mensajero modifican tu ADN para siempre, lo reconoció un estudio de Harvard.', k: 'mensaje' },
  { t: 'España, Portugal y Marruecos organizarán el Mundial de 2030, el primero que se jugará en tres continentes.', k: 'titular' },
  { t: 'Navidad en Madrid con niños, del 20 de diciembre al 6 de enero', k: 'plan, por días' },
  { t: 'Nico Paz vuelve al Madrid el verano que viene', k: 'fichaje, con tu once' }
];
const PUERTA_TXT = { separar: 'lo compruebo', desgranar: 'lo desgrano' };
const TIPO_TXT = { articulo: 'un enlace', titular: 'un titular', mensaje: 'un mensaje reenviado', captura: 'una captura', cita: 'una cita', comentario: 'un comentario', fichaje: 'un fichaje', pregunta: 'una pregunta', idea: 'una idea', obra: 'una obra', tema: 'un tema', duda: 'una duda', partido: 'un partido', plan: 'un plan' };
let puertaElegida = '';
function pintaPuerta() {
  const t = $('#caja-t'); if (!t) return;
  const txt = t.value.trim(), el = $('#puerta');
  el.classList.toggle('vacia', !txt);
  if (!txt) { el.innerHTML = ''; puertaElegida = ''; return; }
  const r = C.reconoce({ texto: txt }), pu = puertaElegida || r.puerta;
  el.innerHTML = `<span>Parece ${esc(TIPO_TXT[r.tipo] || 'algo nuevo')}: <b>${PUERTA_TXT[pu]}</b>.</span>
    <span class="${r.duda ? 'duda' : ''}">${r.duda ? '¿Lo compruebo o lo desgrano?' : 'Si no, '}</span>
    <button class="acc" type="button" data-puerta="separar" aria-pressed="${pu === 'separar'}">compruébalo</button>
    <button class="acc" type="button" data-puerta="desgranar" aria-pressed="${pu === 'desgranar'}">desgránalo</button>`;
}
function vistaCaja() {
  pintaBarra('');
  const hoy = new Date(), dd = `${SEMANA[hoy.getDay()]} ${hoy.getDate()} ${MES[hoy.getMonth()]} ${hoy.getFullYear()}`;
  const ps = est.proyectos;
  let h = `<section class="caja ret" aria-labelledby="t-caja">
    <div class="ent-kick"><p class="kick"><b>${esc(dd.charAt(0).toUpperCase() + dd.slice(1))}</b></p>${ps.length ? `<p class="kick"><b>${ps.length}</b> ${ps.length === 1 ? 'proyecto' : 'proyectos'} · ${ps.reduce((n, p) => n + lista(p.hechos).length, 0)} hechos con fuente</p>` : '<p class="lema-c">Otra manera de informarte. Tu manera de informarte.</p>'}</div>
    <h1 class="sr" id="t-caja">Empieza por lo que sea</h1>
    <form class="traer" id="traer" novalidate>
      <label class="sr" for="caja-t">Pega, comparte o escribe lo que sea</label>
      <textarea id="caja-t" rows="2" placeholder="Pega o escribe lo que sea: un enlace, un mensaje, una cita, un partido, una duda…"></textarea>
      <p class="puerta" id="puerta" aria-live="polite"></p>
      <div class="pie">
        <p class="admite">Vale un enlace, un mensaje reenviado, una captura, una cita, una pregunta, un tema de examen o un plan. También puedes soltarlo aquí.</p>
        <label class="acc suave subir">Subir captura<input type="file" accept="image/*" id="caja-img"></label>
        <button class="btn" type="submit">Tirar del hilo${S('flecha')}</button>
      </div>
    </form>`;
  if (ps.length) h += diarioHTML() + proyectosHTML();
  h += `<section class="grabadas" aria-labelledby="t-grab">
      <div class="sec-cab"><h2 class="h-sec" id="t-grab">Para empezar sin gastar</h2></div>
      ${linea('Siete cosas que ya pasaron por el corrector el 3 de diciembre. Ábrelas: no gastan ninguna pregunta.')}
      <ol>${GRABADAS.map((g, i) => `<li${i ? '' : ' class="mini"'}><button type="button" data-grabada="${i}"><span class="t">${grisEmoji(duro(g.t))}</span><span class="k">${esc(g.k)}</span></button></li>`).join('')}</ol>
    </section>`;
  if (!ps.some(p => p.ejemploDe === 'ejemplo-euribor' || p.id === 'ejemplo-euribor')) h += `<div class="ejemplo-inv"><p>O abre un proyecto ya montado: <b>${esc(EJEMPLO_T)}</b>, con cuatro cosas que llegaron por cuatro sitios, once hechos con sus fuentes y una nota tuya.</p><button class="acc" type="button" data-accion="ejemplo">Abre el ejemplo${S('flecha')}</button></div>`;
  h += '</section>';
  $('#app').innerHTML = h;
  pintaPuerta();
  pintaMini();
  // «desde tu última visita»: se apunta ahora, para la próxima
  const ahora = new Date().toISOString(); let cambia = false;
  est.proyectos.forEach(p => { if (!p.visto || Date.now() - Date.parse(p.visto) > 6e4) { p.visto = ahora; cambia = true; } });
  if (cambia) guarda();
}
/* el primer comienzo, en galerada en miniatura: el tachado y la cifra buena encima, con las marcas de su separación real */
function pintaMini() {
  const t = $('[data-grabada="0"] .t'); if (!t || !C.ejemplo) return;
  C.ejemplo().then(T => {
    if (!T || !t.isConnected) return;
    const e = lista(T.entradas).find(x => String(x.original || '').trim() === GRABADAS[0].t); if (!e) return;
    t.innerHTML = galerada(e, T, { llamadas: false, pref: 'mini' }).html; t.classList.add('mini-g');
    colocaGlosa(t.parentNode);
  }).catch(() => { /* se queda el texto llano */ });
}
const EJEMPLO_T = 'El euríbor, de punta a punta';
function diarioHTML() {
  const ps = est.proyectos, hoy = hoyISO();
  let d; try { d = C.diario(ps, hoy); } catch (e) { d = { cambios: [], fechas: [], aMedias: [], repaso: [], entre: [], cerrar: [] }; }
  const pro = id => P(id) || {}, he = (pid, hid) => H(P(pid), hid) || {};
  const li = (p, txt, extra) => `<li><p>${txt}</p><a class="acc suave" href="#/p/${esc(p.id)}">${esc(p.titulo)}</a>${extra ? `<p class="kick">${extra}</p>` : ''}</li>`;
  const grupos = [];
  // «desde la última vez»: lo que ha cambiado; si no hay nada, una línea, y el primer día ni eso
  const viejo = ps.some(p => (p.creado || hoy).slice(0, 10) < hoy);
  if (lista(d.cambios).length) grupos.push(['Desde la última vez', lista(d.cambios).map(c => li(pro(c.proyecto), `«${duro(corto(he(c.proyecto, c.hecho)))}» ${c.que === 'superado' ? 'ha quedado superado por un dato más nuevo' : c.que === 'cumplido' ? 'ya ha llegado' : 'está ahora en disputa'}`)).join('')]);
  else if (viejo) grupos.push(['Desde la última vez', '<li><p class="nada">Nada nuevo en lo tuyo. Aquí no se rellena con noticias.</p></li>']);
  const fechas = (C.proximas ? C.proximas(ps, hoy, 120) : lista(d.fechas)).slice(0, 5);
  if (fechas.length) grupos.push(['Lo que tiene fecha', fechas.map(f => li(pro(f.proyecto), `<b class="nw">${esc(fFecha(f.vence))}</b> · ${duro(corto(he(f.proyecto, f.hecho)))}`)).join('')]);
  const medias = lista(d.aMedias).slice(0, 4);
  if (medias.length) grupos.push(['Lo que dejaste a medias', medias.map(m => { const p = pro(m.proyecto), n = lista(m.ids).length; const t = m.que === 'obra' ? 'Una obra sin terminar' : m.que === 'suelto' ? `${n === 1 ? 'Un hecho que aún no has relacionado' : n + ' hechos que aún no has relacionado'}` : `${n === 1 ? 'Una pregunta sin contestar' : n + ' preguntas sin contestar'}`; return li(p, t); }).join('')]);
  if (lista(d.repaso).length) grupos.push(['Toca repasar', lista(d.repaso).map(r => { const p = pro(r.proyecto); return `<li><p>${lista(r.hechos).length} hechos de «${esc(p.titulo)}»</p><a class="acc suave" href="#/p/${esc(p.id)}/repaso">Repasar</a></li>`; }).join('')]);
  if (lista(d.entre).length) grupos.push(['Entre tus proyectos', lista(d.entre).slice(0, 3).map(x => `<li><p>«${duro(x.corto)}» está en ${x.en.map(e => `«${esc(pro(e.proyecto).titulo)}»`).join(' y ')}</p></li>`).join('')]);
  if (!grupos.length) return '';
  return `<section class="diario" aria-labelledby="t-diario"><div class="sec-cab"><h2 class="h-sec" id="t-diario">Tu diario</h2></div>
    ${grupos.map(g => `<div class="grupo"><h3>${g[0]}</h3><ul>${g[1]}</ul></div>`).join('')}</section>`;
}
function proyectosHTML() {
  return `<section class="proyectos" aria-labelledby="t-pr"><div class="sec-cab"><h2 class="h-sec" id="t-pr">Tus proyectos<small>${est.proyectos.length}</small></h2></div>
    ${est.proyectos.map(p => {
      const pr = C.principal(p), nota = lista(p.notas).slice(-1)[0];
      return `<article class="pr ${p.cerrado ? 'cerrado' : ''}">${pr && pr.cifra ? cifraHTML(pr.cifra, futuro(pr) ? 'fut' : '', corto(pr)) : `<span class="sin-cifra" aria-hidden="true">—</span>`}
        <div class="cuerpo"><h3><a href="#/p/${esc(p.id)}">${esc(p.titulo)}</a></h3>
        <p class="kick">${p.modo === 'estudiar' ? 'para estudiar' : 'para informarte'} · ${lista(p.hechos).length} hechos · ${lista(p.entradas).length} ${lista(p.entradas).length === 1 ? 'cosa que te llegó' : 'cosas que te llegaron'} · ${esc(fFecha((p.actualizado || '').slice(0, 10)))}</p>
        ${nota ? `<p class="tuyo"><span class="kick">tu nota</span>${duro(nota.texto)}</p>` : ''}
        <p class="acciones"><a class="acc" href="#/p/${esc(p.id)}">Abrir${S('flecha')}</a><button class="acc suave" type="button" data-borra="${esc(p.id)}">Borrar</button></p></div></article>`;
    }).join('')}</section>`;
}
async function tira(texto, o) {
  o = o || {};
  texto = String(texto || '').trim(); if (!texto && !o.imagen) return;
  const pr = o.proyecto ? P(o.proyecto) : null;
  const puerta = o.puerta || puertaElegida || '';
  est.llega = { trabajando: true, texto, puerta: puerta || C.reconoce({ texto }).puerta, destino: pr ? pr.id : '' };
  ir('#/llega');
  const r = await C.empezar(pr ? copia(pr) : null, o.imagen ? { texto, imagen: o.imagen } : { texto }, { puerta: puerta || undefined, hoy: hoyISO(), otros: otros(pr) });
  est.llega = Object.assign({ texto, destino: pr ? pr.id : '', comienzo: { texto }, puertaPedida: puerta }, r, { trabajando: false });
  guardaLlega();
  if (location.hash === '#/llega') render();
  if (r.aviso) aviso(r.aviso + ' Mientras, aquí tienes lo que ya estaba separado.', { ms: 8000 });
}

/* ======================================================================
   2 · LO QUE LLEGA: la galerada o el desgranado, las opciones y el destino
   ====================================================================== */
function vistaLlega() {
  const L = est.llega;
  if (!L) return ir('#/');
  pintaBarra('lo que te llegó');
  if (L.trabajando) {
    $('#app').innerHTML = `<section class="llega ret" aria-busy="true"><header class="sep-cab"><p class="kick"><b>Lo que te llegó</b> · ahora</p><p class="trabajando" role="status"><i aria-hidden="true"></i>${L.puerta === 'desgranar' ? 'Desgranando: buscando los hechos de partida en fuentes fiables' : 'Leyendo · comprobando cada afirmación en fuentes fiables'}</p></header>
      <p class="galerada pendiente">${duro(L.texto)}</p></section>`;
    return;
  }
  const p = L.proyecto, e = L.entrada && lista(p && p.entradas).find(x => x.id === L.entrada.id) || L.entrada;
  if (L.error || !p || !e) return pintaSinIA(L);
  const desg = L.puerta === 'desgranar';
  const pr = L.destino ? P(L.destino) : null;
  const nota = desg ? null : C.nota(p, e.id);
  const g = desg ? null : galerada(e, p, { pref: 'g' });
  const ids = new Set(lista(p.hechos).filter(h => lista(h.vistas).some(v => v.entrada === e.id)).map(h => h.id));
  const grano = lista(p.hechos).filter(h => ids.has(h.id));
  // «also» enseña lo que el mensaje no contaba: no se repite en el grano
  const also = desg ? [] : grano.filter(h => h.also), granoV = desg ? grano : grano.filter(h => !h.also);
  const voces = lista(p.voces).filter(v => v.entrada === e.id);
  // la paja solo enseña lo que no está ya corregido en el grano ni dicho en «Lo dicho» (cada cosa, una vez)
  const nrm = t => String(t || '').toLowerCase().replace(/[«»"'.,;:¡!¿?\s]+/g, ' ').trim();
  const ya = new Set(voces.map(v => nrm(v.dice)));
  grano.forEach(h => { const v = lista(h.vistas).find(x => x.entrada === e.id); if (v && v.corrige) lista(e.afirmaciones).filter(a => lista(v.afirmaciones).includes(a.id)).forEach(a => ya.add(nrm(a.texto))); });
  const paja = lista(p.paja).filter(x => x.entrada === e.id && !ya.has(nrm(x.texto)));
  const inf = L.informe || {};
  const unidos = lista(inf.unidos);
  const ops = lista(L.opciones);
  // una sola línea de datos: de dónde, cuándo se separó y si ha gastado
  const sep = L.origen === 'grabada' ? (String(L.de || '').match(/\d{1,2} (?:ene|feb|mar|abr|may|jun|jul|ago|sept?|oct|nov|dic) \d{4}/) || [])[0] : '';
  const gasto = L.origen === 'grabada' || (L.coste && L.coste.cache) || !(L.coste && L.coste.usd) ? 'no ha gastado' : 'ha gastado 1 pregunta';
  let h = `<section class="llega ret" aria-labelledby="t-llega">
    <header class="sep-cab"><p class="kick"><b>Lo que te llegó</b> · ${esc(e.de || 'escrito por ti')} · ${desg ? 'desgranado' : sep ? 'separado el ' + esc(sep) : 'separado ahora'} · ${gasto}</p></header>
    <h1 class="sr" id="t-llega">${desg ? 'El desgranado' : 'La galerada'}</h1>`;
  if (!desg) {
    h += `<div class="gal-col"><p class="galerada ${String(e.original || '').length > 260 ? 'largo' : ''} trazar" id="galerada">${g.html}</p>${leyendaHTML()}</div>
      <div class="margen">${nota && nota.texto ? `<p class="nota-corr"><span class="kick">La nota del corrector</span>${duro(nota.texto)}</p>` : ''}
      <ol class="glosa" aria-label="Las notas del corrector">${g.notas.map(x => notaHTML(x, p, 'g')).join('')}</ol></div>`;
  } else {
    const premisa = e.premisa;
    h += `<p class="semilla">${duro(e.original || L.texto)}</p>
      ${premisa ? `<p class="premisa">Tu pregunta da por hecho «${duro(premisa.texto)}». ${etVer(premisa.veredicto)} ${duro(premisa.porque || '')}</p>` : ''}
      ${e.de_que_va ? `<p class="dek sep-dek">${duro(e.de_que_va)}</p>` : ''}`;
  }
  const dicho = voces.length ? `<div><h2 class="h-sec">Lo dicho<small>${voces.length}</small></h2><ul class="lista-voz">${voces.map(v => `<li><q>${duro(v.dice)}</q><p class="quien">${esc(v.quien || 'sin firma')}</p></li>`).join('')}</ul></div>` : '';
  const pajaH = paja.length ? `<div><h2 class="h-sec">La paja<small>${paja.length}</small></h2><ul class="lista-paja">${paja.map(x => `<li><p class="t"><span class="m m-${CL[x.veredicto] || 'sin'}">${x.veredicto === 'dicho' ? esquinas(x.texto) : duro(x.texto)}</span></p><p class="v" style="margin-top:8px">${muestra(x.veredicto)}${esc(x.veredicto)}</p><p class="por">${duro(x.por)}</p></li>`).join('')}</ul></div>` : '';
  h += `<section class="queda" aria-labelledby="t-grano">
      <div class="sec-cab"><h2 class="h-sec" id="t-grano">${desg ? 'Lo que ya se sabe' : 'El grano'}<small>${granoV.length} ${granoV.length === 1 ? 'hecho' : 'hechos'} con fuente</small></h2>${pr ? linea(`Se junta con lo que ya tenías en «${esc(pr.titulo)}».`) : ''}</div>
      ${granoV.map(x => granoHTML(p, x, e, unidos)).join('') || '<p class="vacio">Nada que se sostenga con fuente. Lo que queda está abajo, con su porqué.</p>'}
      ${dicho || pajaH ? `<div class="dos${dicho && pajaH ? '' : ' uno'}">${dicho}${pajaH}</div>` : ''}
      ${also.length ? `<div class="also-b"><div class="sec-cab"><h2 class="h-sec also-h"><em>also</em>Lo que el mensaje no contaba</h2></div>${also.map(x => granoHTML(p, x, e, unidos)).join('')}</div>` : ''}
    </section>`;
  const conCartel = !desg && lista(e.afirmaciones).some(a => a.veredicto === 'no es así') && !ops.some(o => o.accion && o.accion.op === 'compartir');
  h += `<section class="tirar" aria-labelledby="t-tirar">
      <header><h2 class="h-gran" id="t-tirar">Por dónde tirar</h2>${invLinea(ops)}</header>
      ${opcionesHTML(ops, true)}
      <div class="llevar">${pr ? `<button class="btn" type="button" id="llevar">Guárdalo en «${esc(pr.titulo)}»${S('flecha')}</button>
        <p class="destino">${unidos.length ? `Se junta con ${unidos.length === 1 ? 'un hecho' : unidos.length + ' hechos'} que ya tenías; no se repite nada.` : 'Entra como cosa nueva del proyecto.'}</p>` : `
        <button class="btn" type="button" id="llevar">Llévalo a un proyecto${S('flecha')}</button>
        <div class="destino"><label for="destino-n">Con este nombre</label><input id="destino-n" type="text" value="${esc(p.titulo || '')}" autocomplete="off">
        ${est.proyectos.length ? `<p style="margin-top:14px">o a uno tuyo, y se junta con lo que ya tiene:</p><ul>${est.proyectos.map(x => `<li><button type="button" data-destino="${esc(x.id)}" aria-pressed="false">${esc(x.titulo)}</button></li>`).join('')}</ul>` : ''}</div>`}
        <ul class="gestos">
          ${conCartel ? `<li><button class="acc" type="button" data-accion="cartel">Manda la corrección${S('flecha')}</button>${linea('La imagen para contestar en el grupo. Corrige el mensaje, no a quien lo mandó.')}</li>` : ''}
          <li><button class="acc suave" type="button" data-accion="otra">Pega otra cosa</button>${linea('Esto se queda aquí hasta que lo lleves.')}</li>
        </ul></div>
    </section>
  </section>`;
  $('#app').innerHTML = h;
  requestAnimationFrame(() => { colocaGlosa(); const ga = $('#galerada'); if (ga) setTimeout(() => ga.classList.add('listo'), quieto() ? 0 : 60); });
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(() => colocaGlosa());
}
function granoHTML(p, h, e, unidos) {
  const v = lista(h.vistas).find(x => x.entrada === e.id);
  const a = v && lista(e.afirmaciones).find(x => lista(v.afirmaciones).includes(x.id));
  const junto = lista(unidos).some(u => u.hecho === h.id);
  return `<div class="grano-fila" data-hecho="${esc(h.id)}">${cifraHTML(h.cifra, futuro(h) ? 'fut' : '', [fFecha(h.fecha), h.lugar && h.lugar.nombre].filter(Boolean).join(' · '))}
    <div class="txt"><p class="e">${duro(h.enunciado)}</p><p class="meta">${estadoHTML(h)}</p>
      ${v && v.corrige && a ? `<p class="corrige">Corrige lo que te llegó: <span class="m m-no">${duro(a.texto)}</span></p>` : ''}
      ${junto ? `<p class="unido">Ya lo tenías: te ha llegado ${lista(h.vistas).length} veces y es un solo hecho.</p>` : ''}</div>
    <div class="lado">${lista(h.fuentes).slice(0, 3).map(fuenteA).join('')}<button class="acc suave" type="button" data-ficha="${esc(h.id)}">La ficha</button></div></div>`;
}
function pintaSinIA(L) {
  const sinIA = L.error === 'sin IA', cupo = L.tipoError === 'cupo', desg = L.puerta === 'desgranar';
  const TIT = { ocupado: 'Tienes otra cosa en marcha', cola: 'Ahora mismo hay cola', ocupada: 'La IA está saturada', espera: 'Ha tardado demasiado', red: 'Sin conexión' };
  const tit = sinIA ? 'Para esto hace falta la invitación' : cupo ? 'Hoy ya has preguntado lo tuyo' : (TIT[L.tipoError] || 'No ha salido');
  const txt = sinIA ? 'Lo pegado no se pierde.' : cupo ? `Mañana vuelves a tener ${tusOps()}. Mientras, relaciona lo que tienes: eso no gasta.` : duro(L.error);
  $('#app').innerHTML = `<section class="llega ret" aria-labelledby="t-sin">
    <header class="sep-cab"><p class="kick"><b>Lo que te llegó</b> · ahora</p></header>
    <p class="${desg ? 'semilla' : 'galerada largo'}">${duro(L.texto)}</p>
    <div class="sin-ia"><h1 class="h-sec" id="t-sin">${tit}</h1>
      <p style="margin-top:12px">${txt}</p>
      ${sinIA ? '' : linea(cupo ? 'Guárdalo como nota y compruébalo mañana.' : 'Lo pegado sigue aquí. Puedes guardarlo como nota y comprobarlo más tarde.')}
      <p class="ed-mas"><button class="btn" type="button" data-accion="como-nota">Guardar como nota${S('flecha')}</button>${L.reintentar ? '<button class="acc" type="button" data-accion="reintenta">Prueba otra vez</button>' : sinIA ? '<button class="acc" type="button" data-accion="invitacion">Poner la invitación</button>' : ''}<a class="acc suave" href="#/">Abrir uno ya separado</a></p>
      <p class="puerta-c">${desg ? '¿Querías comprobarlo y no desgranarlo?' : '¿Querías desgranarlo y no comprobarlo?'} <button class="acc" type="button" data-cambia-puerta="${desg ? 'separar' : 'desgranar'}">Cambiar</button></p></div>
  </section>`;
}
async function llevar() {
  const L = est.llega; if (!L || !L.proyecto) return;
  const sel = $('.destino [aria-pressed="true"]');
  let p, informe = null;
  if (L.destino) { p = pon(sello(C.migra(copia(L.proyecto)))); informe = L.informe; }
  else if (sel) {
    const base = P(sel.dataset.destino);
    const r = await C.empezar(copia(base), L.comienzo || { texto: L.texto }, { puerta: L.puerta, hoy: hoyISO(), otros: otros(base) });
    if (r.error) return aviso('No se ha podido juntar: ' + r.error);
    p = pon(sello(C.migra(r.proyecto))); informe = r.informe;
  } else {
    p = C.migra(copia(L.proyecto));
    const nom = ($('#destino-n') || {}).value; if (nom && nom.trim()) p.titulo = nom.trim().slice(0, 90);
    if (P(p.id)) p.id = C.vacio().id;
    pon(sello(p));
  }
  const n = lista(informe && informe.unidos).length;
  est.llega = null; guardaLlega();
  aviso(n ? `En «${p.titulo}». Se ha juntado con ${n === 1 ? 'un hecho' : n + ' hechos'} que ya tenías.` : `Guardado en «${p.titulo}».`, { tuyo: true });
  ir('#/p/' + p.id);
}
function guardaComoNota() {
  const L = est.llega; if (!L) return;
  let p = L.destino ? P(L.destino) : null;
  if (!p) { p = C.sinIA.nuevo({ titulo: String(L.texto).replace(/^¿|\?$/g, '').slice(0, 70) || 'Sin título' }); }
  p = copia(p);
  p.notas = lista(p.notas).concat({ id: sigId(p.notas, 'N'), texto: L.texto, sobre: '', cuando: new Date().toISOString() });
  p.hilos = lista(p.hilos); if (L.puerta === 'desgranar' && /\?\s*$/.test(L.texto)) p.hilos.push({ id: sigId(p.hilos, 'L'), pregunta: L.texto.replace(/^¿?/, '¿'), desde: '', estado: 'abierto', resultado: null });
  pon(sello(C.migra(p)));
  est.llega = null; guardaLlega();
  aviso(`Guardado como nota en «${p.titulo}». Sin comprobar.`);
  ir('#/p/' + p.id);
}

/* ======================================================================
   «LA CORRECCIÓN»: la imagen para contestar en el grupo (4:5), dibujada en el navegador, sin IA
   ====================================================================== */
async function cartel(p, e) {
  const s = capa(`<p class="kick"><b>La corrección</b> · para devolverla al grupo</p><h2 id="capa-t">Me llegó esto</h2>
    <p class="lect">El mensaje tal cual, con las marcas y el dato bueno encima. Corrige el mensaje, no a quien lo mandó; no lleva nombres ni la conversación.</p>
    <canvas class="cartel-img" id="cartel" width="1080" height="1350" role="img" aria-label="La corrección: el mensaje con las marcas del corrector y el dato bueno"></canvas>
    <div class="acciones"><a class="btn" id="cartel-baja" download="la-correccion.png" href="#">Bajar la imagen${S('flecha')}</a></div>`);
  try {
    if (doc.fonts) await Promise.all(["400 40px Gloock", "400 40px Newsreader", "italic 560 40px Newsreader", "400 20px 'Spline Sans Mono'"].map(f => doc.fonts.load(f).catch(() => null)));
  } catch (x) { /* dibuja con lo que haya */ }
  const cv = $('#cartel', s); if (!cv) return;
  dibujaCartel(cv, p, e);
  try { $('#cartel-baja', s).href = cv.toDataURL('image/png'); } catch (x) { /* sin descarga */ }
}
function dibujaCartel(cv, p, e) {
  const g = cv.getContext('2d'), W = cv.width, M = 84;
  const TINTA = '#1B1916', GRIS = '#665F57', VERDE = '#1F4D3A';
  g.fillStyle = '#F0ECE3'; g.fillRect(0, 0, W, cv.height);
  // el logotipo Dos voces y «me llegó esto»
  g.fillStyle = TINTA; g.textBaseline = 'alphabetic';
  g.font = '400 54px Gloock'; g.fillText('and', M, 132); let x = M + g.measureText('and').width + 8;
  g.fillStyle = VERDE; g.fillRect(x, 92, 4, 54); x += 14;
  g.fillStyle = TINTA; g.font = 'italic 560 54px Newsreader'; g.fillText('also', x, 132);
  g.font = '400 24px "Spline Sans Mono"'; g.fillStyle = GRIS;
  const c = madrid(e.cuando || new Date().toISOString());
  g.fillText(`me llegó esto · ${c.dia} ${c.anio || ''} · ${e.de || ''}`.slice(0, 64), M, 196);
  g.fillStyle = TINTA; g.fillRect(M, 222, W - 2 * M, 2);
  // el mensaje, palabra a palabra, con su marca
  const og = String(e.original || '').replace(/\p{Extended_Pictographic}\uFE0F?/gu, '').replace(/\s+/g, ' ').trim();
  const afs = lista(e.afirmaciones).filter(a => Array.isArray(a.pos));
  const off = String(e.original || '').length - og.length; // los emojis quitados desplazan las posiciones
  const verDe = i => { const a = afs.find(z => i + off >= z.pos[0] && i + off < z.pos[1]); return a || null; };
  let tam = og.length > 200 ? 44 : 54, lh = tam * 2.05;
  g.font = `400 ${tam}px Newsreader`;
  const palabras = []; const re = /\S+/g; let m;
  while ((m = re.exec(og))) palabras.push({ t: m[0], i: m.index, a: verDe(m.index) });
  // una cita lleva una esquina al abrir y otra al cerrar, aunque ocupe varias líneas; dos citas seguidas, con aire entre ellas
  palabras.forEach((w, k) => { const d = w.a && w.a.veredicto === 'dicho', pr = palabras[k - 1], sg = palabras[k + 1]; w.abre = d && (!pr || pr.a !== w.a); w.cierra = d && (!sg || sg.a !== w.a); });
  let y = 222 + lh, cx = M; const lineas = [[]];
  palabras.forEach((w, k) => { const sg = palabras[k + 1], ww = g.measureText(w.t + ' ').width + (w.cierra || (sg && sg.abre) ? 30 : 0); if (cx + g.measureText(w.t).width > W - M && cx > M) { lineas.push([]); cx = M; } lineas[lineas.length - 1].push(Object.assign(w, { x: cx, w: g.measureText(w.t).width, sp: ww })); cx += ww; });
  const corregido = new Set();
  lineas.slice(0, 7).forEach(l => {
    l.forEach((w, k) => {
      const a = w.a, v = a && a.veredicto;
      g.fillStyle = v === 'sin fuente' ? GRIS : TINTA; g.font = `400 ${tam}px Newsreader`; g.fillText(w.t, w.x, y);
      const sig = l[k + 1], ancho = sig && sig.a === a ? sig.x - w.x : w.w;
      g.fillStyle = v === 'sin fuente' ? GRIS : TINTA;
      if (v === 'es así') g.fillRect(w.x, y + 8, ancho, 3);
      if (v === 'a medias') { g.fillRect(w.x, y + 8, ancho / 2, 3); for (let z = w.x + ancho / 2; z < w.x + ancho; z += 9) g.fillRect(z, y + 8, 3, 3); }
      if (v === 'sin fuente') for (let z = w.x; z < w.x + ancho; z += 8) g.fillRect(z, y + 8, 3, 3);
      if (v === 'no es así') {
        g.fillRect(w.x, y - tam * 0.3, ancho, 4);
        const h = a.hecho && H(p, a.hecho);
        if (h && h.cifra && /\d/.test(w.t) && !corregido.has(a.id)) { corregido.add(a.id); const t2 = Math.round(tam * 0.62); g.font = `400 ${t2}px Gloock`; g.fillStyle = TINTA; const ct = cifraTxt(h.cifra).replace(/ al mes$/, ''); cifraLienzo(g, ct, w.x + w.w / 2 - anchoLienzo(g, ct, t2) / 2, y - tam * 0.95, t2); }
      }
      if (w.abre) { g.fillRect(w.x - 10, y - tam * 0.75, 3, 14); g.fillRect(w.x - 10, y - tam * 0.75, 12, 3); }
      if (w.cierra) { g.fillRect(w.x + w.w + 7, y - tam * 0.75, 3, 14); g.fillRect(w.x + w.w - 2, y - tam * 0.75, 12, 3); }
    });
    y += lh;
  });
  // lo que dicen los hechos
  y = Math.max(y, 820);
  g.fillStyle = TINTA; g.fillRect(M, y - 50, W - 2 * M, 1);
  g.font = '400 24px "Spline Sans Mono"'; g.fillStyle = GRIS; g.fillText('lo que dicen los hechos', M, y - 14);
  const hs = afs.filter(a => a.veredicto === 'no es así' || a.veredicto === 'a medias').map(a => H(p, a.hecho)).filter((h, i, arr) => h && arr.indexOf(h) === i).slice(0, 2);
  hs.forEach(h => {
    g.fillStyle = TINTA; g.font = '400 92px Gloock'; const ct = h.cifra ? cifraTxt(h.cifra).replace(/ al mes$/, '') : '';
    if (ct) cifraLienzo(g, ct, M, y + 86, 92);
    const xx = ct ? M + Math.min(anchoLienzo(g, ct, 92) + 36, 520) : M;
    g.font = '400 30px Newsreader'; envuelve(g, rangoTxt(corto(h)), xx, y + 46, W - M - xx, 36, 2);
    g.font = '600 22px "Spline Sans Mono"'; g.fillStyle = h.estado === 'fuentes menores' ? GRIS : TINTA; envuelve(g, `${estTxt(h)} · ${cuentaTxt(h.fuentes)}`, xx, y + 128, W - M - xx, 30, 2, ' · ');
    y += 170;
  });
  // las fuentes y la firma
  const fs = hs.flatMap(h => lista(h.fuentes)).filter(f => f.tipo !== 'otra').slice(0, 3).map(f => String(f.medio).replace(/\s*\(.*?\)\s*/g, ''));
  g.fillStyle = TINTA; g.fillRect(M, cv.height - 128, W - 2 * M, 2);
  g.font = '400 22px "Spline Sans Mono"'; g.fillStyle = GRIS; g.fillText(('fuentes: ' + (fs.join(' · ') || 'en el enlace')).slice(0, 70), M, cv.height - 88);
  g.fillStyle = TINTA; g.font = '400 30px Gloock'; g.fillText('andalso.news', M, cv.height - 44);
  g.font = 'italic 400 26px Newsreader'; g.fillStyle = GRIS; const lema = 'Corrige el mensaje, no a quien lo mandó.'; g.fillText(lema, W - M - g.measureText(lema).width, cv.height - 44);
}
/* una cifra en el lienzo: la raya del intervalo, como filete a media altura de las cifras (en Gloock sale fina y baja) */
const RAYA_L = 0.4;
function anchoLienzo(g, t, tam) { const [a, b] = String(t).split('–'); return b == null ? g.measureText(a).width : g.measureText(a).width + g.measureText(b).width + tam * (RAYA_L + 0.12); }
function cifraLienzo(g, t, x, y, tam) {
  const [a, b] = String(t).split('–');
  g.fillText(a, x, y); if (b == null) return;
  const xa = x + g.measureText(a).width + tam * 0.06;
  g.fillRect(xa, y - tam * 0.36, tam * RAYA_L, Math.max(2, tam * 0.065));
  g.fillText(b, xa + tam * (RAYA_L + 0.06), y);
}
// parte por palabras o, con sep, por grupos («4 de referencia» no se parte nunca)
function envuelve(g, t, x, y, ancho, lh, max, sep) {
  sep = sep || ' ';
  const ps = String(t).split(sep); let l = '', n = 0;
  for (const w of ps) { const prueba = l ? l + sep + w : w; if (g.measureText(prueba).width > ancho && l) { g.fillText(l, x, y); y += lh; l = w; if (++n >= max - 1) { l = ps.slice(ps.indexOf(w)).join(sep); break; } } else l = prueba; }
  if (l) { while (g.measureText(l).width > ancho && l.length > 4) l = l.slice(0, -2); g.fillText(l + (n >= max - 1 && g.measureText(l).width >= ancho - 20 ? '…' : ''), x, y); }
}

/* ======================================================================
   3 · EL PROYECTO, COMO DIARIO
   ====================================================================== */
function vistaProyecto(p, seccion) {
  pintaBarra(p.titulo);
  const hs = lista(p.hechos), vs = vivos(p);
  const pr = C.principal(p);
  const estudiar = p.modo === 'estudiar';
  const nuevos = hs.filter(h => p.visto && Date.parse(h.creado || 0) > Date.parse(p.visto));
  const cambios = hs.filter(h => p.visto && (h.estado === 'superado' || h.estado === 'en disputa') && Date.parse(h.actualizado || 0) > Date.parse(p.visto));
  let ops = []; try { ops = C.opciones(p, { hoy: hoyISO(), otros: otros(p) }); } catch (e) { ops = []; }
  est.opsProyecto = ops;
  const veces = pr ? lista(pr.vistas).length : 0;
  const aPr = pr && lista(pr.vistas).map(v => { const en = lista(p.entradas).find(e => e.id === v.entrada); const a = en && lista(en.afirmaciones).find(x => lista(v.afirmaciones).includes(x.id)); return a && a.veredicto !== 'es así' ? { a, en } : null; }).find(Boolean);
  let h = `<header class="pr-cab ret">
      <div class="kick-fila"><p class="kick"><b>Proyecto</b> · empezado el ${esc(fFecha((p.creado || '').slice(0, 10)))} · ${hs.length} hechos · ${lista(p.entradas).length} ${lista(p.entradas).length === 1 ? 'cosa que llegó' : 'cosas que llegaron'}${lista(p.notas).length ? ` · <span class="verde">${lista(p.notas).length} ${lista(p.notas).length === 1 ? 'nota tuya' : 'notas tuyas'}</span>` : ''}</p>
        <p class="acciones"><button class="acc suave" type="button" data-accion="renombra">Renombrar</button><button class="acc suave" type="button" data-accion="borra-proyecto">Borrar</button></p></div>
      <h1 id="pr-tit">${esc(p.titulo)}</h1>
      <p class="dek">${esc(entradilla(p))}</p>
      <p class="modo">${estudiar ? 'Para estudiar' : 'Para informarte'}<span class="pt" aria-hidden="true">·</span><button type="button" data-accion="modo">${estudiar ? 'Pasar a informarte' : 'Pasar a estudiar'}</button></p>
    </header>
    <div class="pr-nav"><div class="ret"><nav aria-label="Dentro del proyecto">
      <a href="#/p/${esc(p.id)}" data-ir="dias">Diario</a><a href="#/p/${esc(p.id)}" data-ir="sabes">Lo que sabes</a><a href="#/p/${esc(p.id)}" data-ir="sala">Paneles</a><a href="#/p/${esc(p.id)}" data-ir="obras">${estudiar ? 'Tus apuntes' : 'Construir'}</a><a href="#/p/${esc(p.id)}/repaso">Repaso</a></nav>
      <form class="anade" id="anade"><label class="sr" for="anade-t">Añade algo a este proyecto</label><input id="anade-t" type="text" placeholder="Pega o escribe algo más para este proyecto…" autocomplete="off"><button type="submit">Añadir</button></form></div></div>
    <div class="pr-cuerpo">
    ${nuevos.length || cambios.length ? `<div class="ret"><div class="nuevo"><h2 class="h-sec">Desde la última vez</h2><ul>${cambios.map(x => `<li>«${duro(corto(x))}» <span class="kick">${esc(estTxt(x))}</span></li>`).join('')}${nuevos.slice(0, 4).map(x => `<li>Nuevo: ${duro(corto(x))} <span class="kick">${esc(estTxt(x))}</span></li>`).join('')}</ul></div></div>`
      : (p.creado || hoyISO()).slice(0, 10) < hoyISO() ? `<div class="ret"><p class="nuevo nada-n">Nada nuevo desde la última vez.</p></div>` : ''}`;
  if (pr) h += `<section class="portada-p ret" aria-label="La cifra del proyecto">${cifraHTML(pr.cifra, 'cartel' + (futuro(pr) ? ' fut' : ''), '')}
      <div class="que">${veces > 1 ? `<p class="kick">te ha llegado ${veces} veces · es un solo hecho</p>` : ''}<p class="e">${duro(pr.enunciado)}</p>${estadoHTML(pr)}
      ${aPr ? `<p class="antes">Te llegó como <span class="m m-${CL[aPr.a.veredicto] || 'sin'}">${duro(aPr.a.texto)}</span></p>` : ''}
      <p style="margin-top:12px"><button class="acc suave" type="button" data-ficha="${esc(pr.id)}">La ficha del hecho</button></p></div></section>`;
  if (ops.length) h += `<div class="ret"><section class="tirar" aria-labelledby="t-seguir" style="margin-top:var(--e8)"><header><h2 class="h-sec" id="t-seguir">Por dónde seguir</h2>${invLinea(ops)}</header>${opcionesHTML(ops)}</section></div>`;
  h += diasHTML(p);
  h += `<section class="sabes ret" id="sabes" aria-labelledby="t-sabes"><div class="sec-cab"><h2 class="h-sec" id="t-sabes">Lo que sabes<small>${hs.length} ${hs.length === 1 ? 'hecho' : 'hechos'}</small></h2></div>
      ${hs.slice().sort((a, b) => (FIRME[a.estado] || 0) - (FIRME[b.estado] || 0) || lista(b.vistas).length - lista(a.vistas).length).map(x => hechoHTML(p, x)).join('') || '<p class="vacio">Todavía no hay hechos. Pega algo arriba o investiga una pregunta.</p>'}</section>`;
  if (lista(p.voces).length) h += `<section class="voces-t ret" aria-labelledby="t-voces"><div class="sec-cab"><h2 class="h-sec" id="t-voces">Lo dicho<small>${lista(p.voces).length}</small></h2></div>
      ${lista(p.voces).map(v => `<div class="voz-fila"><p class="quien">${esc(v.quien || 'sin firma')}<span>${esc(origenTxt(p, v))}</span></p><q>${duro(v.dice)}</q></div>`).join('')}</section>`;
  const dichos = new Set(lista(p.voces).map(v => String(v.dice || '').trim()));
  const pajaP = lista(p.paja).filter(x => !(x.veredicto === 'dicho' && dichos.has(String(x.texto || '').trim())));
  if (pajaP.length) h += `<section class="paja-t ret" aria-labelledby="t-paja"><div class="sec-cab"><h2 class="h-sec" id="t-paja">La paja<small>${pajaP.length}</small></h2></div>
      ${pajaP.map(x => `<div class="paja-fila"><p class="t"><span class="m m-${CL[x.veredicto] || 'sin'}">${x.veredicto === 'dicho' ? esquinas(x.texto) : duro(x.texto)}</span></p><div class="por">${etVer(x.veredicto)}<p>${duro(x.por)}</p></div></div>`).join('')}</section>`;
  if (lista(p.hilos).length) h += `<section class="hilos-t ret" aria-labelledby="t-hilos"><div class="sec-cab"><h2 class="h-sec" id="t-hilos">Tirar del hilo<small>${lista(p.hilos).filter(l => l.estado === 'abierto').length} preguntas abiertas</small></h2></div>
      <ol>${lista(p.hilos).map(l => `<li class="${l.estado !== 'abierto' ? 'hecho-ya' : ''}"><span><span class="preg">${duro(l.pregunta)}</span><span class="kick">${esc(origenTxt(p, l))}${l.estado !== 'abierto' ? ' · ' + esc(l.estado) : ''}</span></span>${l.estado === 'abierto' ? `<button class="acc" type="button" data-hilo="${esc(l.id)}">Investigar</button>` : ''}</li>`).join('')}</ol></section>`;
  // la sala: los paneles, en un pliego oscuro dentro de la página
  const ej = p.ejemploDe === 'ejemplo-euribor' || p.id === 'ejemplo-euribor';
  h += `<section class="sala" id="sala" aria-labelledby="t-sala"><div class="sala-cab"><div class="ret"><p class="t" id="t-sala"><b>Paneles</b> · ${esc(p.titulo)}</p>
      <nav aria-label="Paneles">${[['tiempo', 'Tiempo'], ['red', 'Conexiones'], ['causa', 'Causa y efecto'], ['mapa', 'Mapa']].map(([k, n]) => `<a href="#/p/${esc(p.id)}" data-vista="${k}" class="${est.vista === k ? 'on' : ''}" aria-current="${est.vista === k ? 'true' : 'false'}">${n}</a>`).join('')}</nav></div></div>
      <div id="vista"></div>
      <div class="sala-pie ret"><p class="cuenta">${cuentaSala(p)}${ej ? ' · las del ejemplo son de muestra' : ''}</p>${primeraVez('sala') ? linea('Arrastra de un hecho a otro para relacionarlos (con el teclado: R sobre uno e Intro sobre otro).') : ''}${vs.length > 2 ? `<p class="pide"><button class="acc" type="button" data-accion="propone">Proponer relaciones</button><span class="gasta">gasta 1</span></p>` : ''}</div></section>`;
  h += obrasHTML(p);
  h += '</div>';
  $('#app').innerHTML = h;
  pintaSala(p);
  if (seccion) setTimeout(() => { const el = doc.getElementById(seccion); if (el) el.scrollIntoView({ block: 'start' }); }, 30);
}
const origenTxt = (p, x) => { const e = lista(p.entradas).find(z => z.id === (x.entrada || x.desde)); if (e) return `de ${e.de || 'lo que te llegó'}`; const h = H(p, x.desde); return h ? `de «${corto(h)}»` : ''; };
/* la entradilla, en prosa y con los recuentos bien hechos: «con nombre» solo cuenta las voces que lo tienen */
const NUM = ['ningún', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'];
const enLetra = (n, fem) => n === 1 ? (fem ? 'una' : 'un') : n < NUM.length ? NUM[n] : String(n);
const TIPO_ART = { articulo: 'un enlace', titular: 'un titular', mensaje: 'un mensaje', captura: 'una captura', cita: 'una cita', comentario: 'un comentario', fichaje: 'un fichaje', pregunta: 'una pregunta', idea: 'una idea', obra: 'una obra', tema: 'un tema', duda: 'una duda', partido: 'un partido', plan: 'un plan' };
const sinFirma = v => !String(v.quien || '').trim() || /an[oó]nim|sin firma|desconocid/i.test(v.quien);   // el motor ya manda el anónimo con quien vacío
function entradilla(p) {
  const hs = lista(p.hechos), es = lista(p.entradas).slice().sort((a, b) => Date.parse(a.cuando || 0) - Date.parse(b.cuando || 0));
  const fr = [];
  if (es.length) {
    const e = es[0], de = e.de && !/escrito por ti/.test(e.de) ? ` de ${e.de.replace(/^un grupo de WhatsApp$/, 'WhatsApp')}` : '';
    fr.push(`Empezó con ${TIPO_ART[e.tipo] || 'algo que te llegó'}${de}${es.length > 1 ? `; luego ${es.length === 2 ? 'llegó una cosa más' : `llegaron ${enLetra(es.length - 1)} cosas más`}` : ''}.`);
  }
  const conf = hs.filter(h => h.estado === 'confirmado');
  const fo = conf.length === 1 ? (lista(conf[0].fuentes).find(f => f.tipo === 'oficial') || {}).medio : '';
  let q = `Quedan ${hs.length === 1 ? 'un hecho' : hs.length + ' hechos'}`;
  if (conf.length) q += hs.length === 1 ? ', confirmado' : `, ${conf.length === 1 ? 'uno' : conf.length} ${conf.length === 1 ? 'confirmado' : 'confirmados'}`;
  if (fo) q += ` (${String(fo).replace(/\s*\(.*?\)\s*/g, '')})`;
  const vs = lista(p.voces), con = vs.filter(v => !sinFirma(v)).length, sin = vs.length - con;
  const op = [];
  if (con) op.push(`${enLetra(con, true)} ${con === 1 ? 'voz con nombre' : 'voces con nombre'}`);
  if (sin) op.push(`${enLetra(sin, true)} ${sin === 1 ? 'opinión sin firma' : 'opiniones sin firma'}`);
  fr.push(q + (op.length ? `, y ${op.join(' y ')}` : '') + '.');
  return fr.join(' ');
}
function hechoHTML(p, h) {
  const rels = lista(p.relaciones).filter(r => r.de === h.id || r.a === h.id).slice(0, 3);
  const notas = lista(p.notas).filter(n => n.sobre === h.id);
  return `<div class="hecho-fila ${h.estado === 'superado' ? 'sup' : ''}" data-hecho="${esc(h.id)}">${cifraHTML(h.cifra, (futuro(h) ? 'fut' : '') + (h.estado === 'superado' ? ' sup' : ''), [fFecha(h.vence || h.fecha), h.lugar && h.lugar.nombre].filter(Boolean).join(' · '))}
    <div class="txt"><button class="e" type="button" data-ficha="${esc(h.id)}">${duro(h.enunciado)}</button>
      <p class="kick">${estadoHTML(h)}${lista(h.vistas).length > 1 ? ` <span>· te llegó ${lista(h.vistas).length} veces</span>` : ''}${h.origen === 'tuyo' ? ' · <span class="verde">tuyo</span>' : ''}${futuro(h) ? ` · <span>pendiente: ${esc(fFecha(h.vence || h.fecha))}</span>` : ''}</p>
      ${notas.map(n => `<p class="tuyo">${duro(n.texto)}</p>`).join('')}</div>
    <div class="lado">${rels.map(r => { const sale = r.de === h.id, o = H(p, sale ? r.a : r.de), R = REL[r.tipo] || REL.amplia; return o ? `<p class="rel ${r.sostiene === 'tuya' ? 'tuya' : ''}">${S(R.sig)}<span>${esc(sale ? R.sale : R.entra)} ${o.cifra ? `<b>${duro(cifraTxt(o.cifra).replace(/ al mes$/, ''))}</b> ` : ''}${esc(corto(o))}${r.sostiene === 'tuya' ? ' · tuya' : ''}</span></p>` : ''; }).join('')}</div></div>`;
}
/* el diario por días: lo que llegó, tus notas y lo investigado, con la hora */
function diasHTML(p) {
  const items = [];
  lista(p.entradas).forEach(e => items.push({ t: e.cuando || p.creado, tipo: 'e', x: e }));
  lista(p.notas).forEach(n => items.push({ t: n.cuando || p.actualizado, tipo: 'n', x: n }));
  if (!items.length) return '';
  items.sort((a, b) => Date.parse(b.t) - Date.parse(a.t));
  const dias = []; items.forEach(it => { const m = madrid(it.t); let d = dias.find(z => z.clave === m.clave); if (!d) { d = { clave: m.clave, m, its: [] }; dias.push(d); } d.its.push(Object.assign(it, { m })); });
  const hoy = madrid(new Date().toISOString()).clave;
  return `<section class="dias-p ret" id="dias" aria-labelledby="t-dias"><div class="sec-cab"><h2 class="h-sec" id="t-dias">El diario</h2></div>
    ${dias.map(d => `<section class="dia"><h3>${d.clave === hoy ? 'Hoy' : esc(d.m.dia)}<small>${esc(d.m.semana)}${d.clave === hoy ? ' ' + esc(d.m.dia) : ''} · ${d.its.length} ${d.its.length === 1 ? 'cosa' : 'cosas'}</small></h3><ol>
      ${d.its.map(it => it.tipo === 'n' ? `<li class="entrada-dia"><p class="hora">${esc(it.m.hora)}</p><div class="cuerpo"><p class="de"><b>tu nota</b>${it.x.sobre && H(p, it.x.sobre) ? ` · sobre «${esc(corto(H(p, it.x.sobre)))}»` : ''}</p><p class="t tuyo">${duro(it.x.texto)}</p></div></li>` : entradaDiaHTML(p, it.x, it.m)).join('')}</ol></section>`).join('')}</section>`;
}
function entradaDiaHTML(p, e, m) {
  const g = galerada(e, p, { llamadas: false, pref: 'd-' + e.id, extracto: 220 });
  const cuenta = {}; lista(e.afirmaciones).forEach(a => { cuenta[a.veredicto] = (cuenta[a.veredicto] || 0) + 1; });
  const dejo = lista(p.hechos).filter(h => h.cifra && lista(h.vistas).some(v => v.entrada === e.id)).slice(0, 2);
  const desg = e.puerta === 'desgranar' || !lista(e.afirmaciones).length;
  return `<li class="entrada-dia"><p class="hora">${esc(m.hora)}</p><div class="cuerpo"><p class="de"><b>${esc(e.de || 'escrito por ti')}</b>${e.medio ? ' · ' + esc(e.medio) : ''} · ${esc(TIPO_TXT[e.tipo] || e.tipo || '')} · ${desg ? 'desgranado' : 'separado'}</p>
    ${desg ? `<p class="t preg">${duro(e.original || '')}</p>` : `<p class="recorte">${g.html}</p>`}
    ${Object.keys(cuenta).length ? `<p class="cuenta">${VEREDICTOS.filter(v => cuenta[v]).map(v => `<span class="v">${muestra(v)}${cuenta[v]} ${esc(v)}</span>`).join('')}</p>` : ''}</div>
    <div class="dejo">${dejo.length ? 'dejó' + dejo.map(h => `${cifraHTML(h.cifra, futuro(h) ? 'fut' : '')}<span>${esc(corto(h))}</span>`).join('') : ''}</div></li>`;
}
/* los paneles: app/vistas/vistas.js, con las cuatro llamadas del contrato (05-CONTRATO § 4.1) */
function pintaSala(p) {
  const cont = $('#vista'); if (!cont || !window.andalsoVistas) return;
  if (est.handle && est.handle.destruye) try { est.handle.destruye(); } catch (e) { /* ya no está */ }
  const tipo = est.vista || 'causa';
  let pid = p.id;
  const cb = {
    alTocar(id) { abreFicha(P(pid), id); },
    alRelacionar(de, a, t) {
      const q = P(pid), r = C.sinIA.tuya(q, de, a, t, '');
      if (r.error) return aviso(r.error);
      const nuevo = pon(sello(C.migra(r.tema)));
      est.handle.actualiza(C.sinIA.vistas(nuevo));
      const A = H(nuevo, de), B = H(nuevo, a);
      aviso(`Relación tuya: «${corto(A)}» ${(REL[t] || REL.amplia).sale} «${corto(B)}».`, { tuyo: true, deshacer: () => cb.alQuitar({ de, a, tipo: t }) });
      actualizaPie(nuevo);
    },
    alQuitar(x) {
      const q = P(pid), r = lista(q.relaciones).find(z => z.de === x.de && z.a === x.a && z.tipo === x.tipo && z.sostiene === 'tuya');
      if (!r) return;
      const nuevo = pon(sello(C.migra(C.sinIA.quita(q, r.id))));
      est.handle.actualiza(C.sinIA.vistas(nuevo)); actualizaPie(nuevo);
    },
    alPedir(acc) { pideInvestigar(P(pid), { hueco: acc }, acc.pregunta); }
  };
  try {
    est.handle = window.andalsoVistas.pinta(cont, tipo, C.sinIA.vistas(p), cb);
    if (est.foco && est.handle.foco) { const f = est.foco; est.foco = ''; setTimeout(() => est.handle.foco(f), 400); }
  } catch (e) { cont.innerHTML = `<div class="ret"><p class="kick" style="color:var(--sala-gris);padding:30px 0">Este panel no se ha podido dibujar con lo que hay.</p></div>`; }
}
function actualizaPie(p) {
  const t = $('.sala-pie .cuenta'); if (!t) return;
  const ej = p.ejemploDe === 'ejemplo-euribor' || p.id === 'ejemplo-euribor';
  t.innerHTML = cuentaSala(p) + (ej ? ' · las del ejemplo son de muestra' : '');
}
/* «5 hechos · 1 relación tuya»: lo tuyo, en verde, sin decirlo */
function cuentaSala(p) {
  const n = vivos(p).length, r = lista(p.relaciones).length, t = lista(p.relaciones).filter(x => x.sostiene === 'tuya').length;
  const rel = !r ? 'sin relaciones' : t === r ? `<span class="tuya">${t} ${t === 1 ? 'relación tuya' : 'relaciones tuyas'}</span>` : `${r} ${r === 1 ? 'relación' : 'relaciones'}${t ? ` · <span class="tuya">${t} ${t === 1 ? 'tuya' : 'tuyas'}</span>` : ''}`;
  return `${n} ${n === 1 ? 'hecho' : 'hechos'} · ${rel}`;
}
/* las instrucciones de uso se dicen la primera vez y luego se quitan (en este navegador) */
const dichoAhora = new Set();   // lo que se está diciendo por primera vez en esta visita sigue a la vista hasta recargar
function primeraVez(k) {
  if (dichoAhora.has(k)) return true;
  try { const c = 'aa_dicho_' + k; if (localStorage.getItem(c)) return false; localStorage.setItem(c, '1'); } catch (e) { /* sin almacenamiento */ }
  dichoAhora.add(k); return true;
}
function obrasHTML(p) {
  const estudiar = p.modo === 'estudiar';
  const lam = !!window.andalsoLaminas;
  const obras = lista(p.obras);
  return `<section class="obras ret" id="obras" aria-labelledby="t-obras"><div class="sec-cab gruesa"><h2 class="h-gran" id="t-obras">${estudiar ? 'Tus apuntes' : 'Lo que construyes'}</h2></div>
    ${obras.map(o => { const c = o.comprobacion; return `<div class="obra-fila"><p class="k kick">${esc(formaNom(o.forma, p))}</p><h3><a href="#/p/${esc(p.id)}/o/${esc(o.id)}">${esc(o.titular || 'Sin titular todavía')}</a></h3>
      <p class="lado kick">${o.publicada ? `<b>publicada</b> · <a href="${esc(urlSegura(o.publicada.url))}" target="_blank" rel="noopener">el enlace</a>` : c ? (c.ok ? '<b>revisada</b> · se puede publicar' : `<b>${lista(c.problemas).length} ${lista(c.problemas).length === 1 ? 'problema' : 'problemas'}</b> · no se publica así`) : 'empezada'}</p></div>`; }).join('')}
    <ul class="nueva-obra">
      <li><button type="button" data-obra="${estudiar ? 'apuntes' : 'noticia'}">${estudiar ? 'Unos apuntes' : 'Tu noticia'}</button><p>${estudiar ? 'Los epígrafes son los apartados y los escribes tú, apoyándote en tus hechos. Si una fecha o una cifra no está en lo que citas, salta.' : 'Eliges los hechos y escribes. Cada párrafo cita los suyos; una cifra que no esté en ellos no se publica.'}</p></li>
      ${lam ? `<li><button type="button" data-obra="campo">Tu once</button><p>El campo: pones tú los jugadores y se avisa si alguno ya no está o lleva más de 30 días sin comprobar.</p></li>
      <li><button type="button" data-obra="dias">Tu plan</button><p>Los días: repartes las piezas y se avisa de lo que no cuadra («El 25 no hay pases»).</p></li>` : ''}
    </ul></section>`;
}
function nuevaObra(p, forma, seleccion) {
  p = copia(p);
  const rel = ['noticia', 'apuntes', 'sala'].includes(forma);
  const ya = rel ? null : lista(p.obras).find(o => o.forma === forma);
  if (ya) return ir(`#/p/${p.id}/o/${ya.id}`);
  if (!rel && forma === 'mapa' && !window.andalsoLaminas) { est.vista = 'mapa'; return ir(`#/p/${p.id}`, 'sala'); }
  const ahora = new Date().toISOString();
  const sel = lista(seleccion).length ? seleccion : (C.principal(p) ? [C.principal(p).id] : []);
  const o = rel ? { id: sigId(p.obras, 'O'), tipo: 'relato', forma, titular: '', entradilla: '', seleccion: sel.slice(), apartados: [{ titulo: '', parrafos: [{ texto: '', hechos: sel.slice(0, 1) }] }], nosabe: [], fuentes: [], creado: ahora, actualizado: ahora, comprobacion: null, publicada: null }
    : { id: sigId(p.obras, 'O'), tipo: 'lamina', forma, titular: formaNom(forma, p) + ' · ' + p.titulo, fondo: { tipo: forma }, sitios: [], creado: ahora, actualizado: ahora, comprobacion: null, publicada: null };
  if (!rel && p.obras.some(x => x.forma === forma)) return;
  p.obras = lista(p.obras).concat(o);
  pon(sello(p));
  ir(`#/p/${p.id}/o/${o.id}`);
}

/* ======================================================================
   LA FICHA DE UN HECHO (alTocar)
   ====================================================================== */
function abreFicha(p, id, nota) {
  const h = H(p, id);
  if (!h) { if (nota) return notaLibre(p); return; }
  const rels = lista(p.relaciones).filter(r => r.de === id || r.a === id);
  const notas = lista(p.notas).filter(n => n.sobre === id);
  const vistas = lista(h.vistas).map(v => { const e = lista(p.entradas).find(x => x.id === v.entrada); const a = e && lista(e.afirmaciones).find(x => lista(v.afirmaciones).includes(x.id)); return { e, a, v }; }).filter(x => x.e);
  const s = capa(`<p class="kick"><b>Un hecho</b> · ${esc(p.titulo)}</p><h2 class="sr" id="capa-t">${esc(corto(h))}</h2>
    ${cifraHTML(h.cifra, 'grande' + (futuro(h) ? ' fut' : ''), [fFecha(h.vence || h.fecha), h.lugar && h.lugar.nombre].filter(Boolean).join(' · '))}
    <p class="enun">${duro(h.enunciado)}</p>${estadoHTML(h)}
    ${futuro(h) ? `<p class="lect">Aún no ha pasado: queda apuntado para el ${esc(fFecha(h.vence || h.fecha))}.</p>` : ''}
    ${vistas.length ? `<h3>${vistas.length > 1 ? `Te llegó ${vistas.length} veces · es un solo hecho` : 'Cómo te llegó'}</h3><ul class="vistas-h">${vistas.map(x => `<li><p class="de">${esc(x.e.de || '')}</p><p class="t">${x.a ? `<span class="m m-${CL[x.a.veredicto] || 'sin'}">${duro(x.a.texto)}</span>` : duro(String(x.e.original || '').slice(0, 120))}${x.v.corrige ? ' <span class="kick">· decía otra cosa</span>' : ''}</p></li>`).join('')}</ul>` : ''}
    <h3>Las fuentes · ${esc(cuentaTxt(h.fuentes))}</h3><table class="tabla-fu"><tbody>${lista(h.fuentes).map(f => `<tr><td>${palotes([f])}${esc(f.tipo === 'otra' ? 'menor' : f.tipo || 'menor')}</td><td>${fuenteA(f)}</td><td>${esc(fFecha(f.fecha))}</td></tr>`).join('') || '<tr><td colspan="3">Sin fuentes.</td></tr>'}</tbody></table>
    ${rels.length ? `<h3>Con qué se relaciona</h3><ul class="rels-h">${rels.map(r => { const sale = r.de === id, o = H(p, sale ? r.a : r.de), R = REL[r.tipo] || REL.amplia; return o ? `<li><button type="button" class="${r.sostiene === 'tuya' ? 'tuya' : ''}" data-ficha="${esc(o.id)}">${S(R.sig)} ${esc(sale ? R.sale : R.entra)}${r.sostiene === 'tuya' ? ' · tuya' : r.sostiene === 'fuente' ? ' · con fuente' : ''}<span class="lab">${duro(corto(o))}</span></button></li>` : ''; }).join('')}</ul>` : ''}
    <h3>Lo tuyo</h3>${notas.map(n => `<p class="tuyo">${duro(n.texto)}</p>`).join('') || '<p class="lect" style="color:var(--gris)">Sin notas tuyas todavía.</p>'}
    <form id="nota-f" style="margin-top:14px"><label class="sr" for="nota-t">Tu nota sobre este hecho</label><textarea id="nota-t" rows="3" placeholder="Tu nota"></textarea>
      <div class="acciones"><button class="btn" type="submit">Guardar la nota</button>${h.estado !== 'superado' ? `<button class="acc" type="button" data-investiga="${esc(h.id)}">Investigar más</button><span class="gasta">gasta 1</span>` : ''}</div></form>`);
  if (nota) setTimeout(() => $('#nota-t', s).focus(), 30);
  $('#nota-f', s).addEventListener('submit', ev => {
    ev.preventDefault(); const t = $('#nota-t', s).value.trim(); if (!t) return;
    const q = copia(P(p.id)); q.notas = lista(q.notas).concat({ id: sigId(q.notas, 'N'), texto: t, sobre: id, cuando: new Date().toISOString() });
    pon(sello(q)); cierraCapa(); aviso('Nota guardada.'); render();
  });
}
function notaLibre(p) {
  const s = capa(`<p class="kick"><b>Tu nota</b> · ${esc(p.titulo)}</p><h2 id="capa-t">Apunta lo tuyo</h2><p class="lect">Tu revisión, tu examen, lo que quieres mirar. No se comprueba.</p>
    <form id="nota-f" style="margin-top:14px"><label class="sr" for="nota-t">Tu nota</label><textarea id="nota-t" rows="3"></textarea><div class="acciones"><button class="btn" type="submit">Guardar la nota</button></div></form>`, { centro: true });
  setTimeout(() => $('#nota-t', s).focus(), 30);
  $('#nota-f', s).addEventListener('submit', ev => { ev.preventDefault(); const t = $('#nota-t', s).value.trim(); if (!t) return; const q = copia(P(p.id)); q.notas = lista(q.notas).concat({ id: sigId(q.notas, 'N'), texto: t, sobre: '', cuando: new Date().toISOString() }); pon(sello(q)); cierraCapa(); aviso('Nota guardada.'); render(); });
}

/* ======================================================================
   4 · CONSTRUIR: el relato, con la guarda de componer a la vista; la lámina, con su hueco
   ====================================================================== */
function vistaObra(p, oid) {
  const o = lista(p.obras).find(x => x.id === oid);
  if (!o) return ir('#/p/' + p.id);
  pintaBarra(p.titulo);
  if (o.tipo === 'lamina') return vistaLamina(p, o);
  const nom = formaNom(o.forma, p);
  $('#app').innerHTML = `<div class="ret ed">
    <div class="ed-izq">
      <p class="kick"><b>${esc(nom)}</b> · de «${esc(p.titulo)}» · <a class="acc suave" href="#/p/${esc(p.id)}">volver al proyecto</a></p>
      <section aria-labelledby="t-sel" style="margin-top:var(--e6)"><div class="sec-cab"><h2 class="h-sec" id="t-sel">Los hechos que eliges</h2></div>
        <ul class="sel" id="sel"></ul></section>
      <label class="sr" for="ed-tit">El titular</label><textarea class="campo-t ed-tit" id="ed-tit" rows="1" placeholder="El titular">${esc(o.titular)}</textarea>
      <label class="sr" for="ed-ent">La entradilla</label><textarea class="campo-t ed-ent" id="ed-ent" rows="2" placeholder="La entradilla: en dos líneas, lo que importa">${esc(o.entradilla)}</textarea>
      <div id="aps"></div>
      <p class="ed-mas"><button class="acc" type="button" data-ed="apartado">Otro apartado</button><button class="acc suave" type="button" data-ed="borrador">Redactar un borrador con tus hechos</button><span class="gasta">Gasta 1 de tus preguntas de hoy; antes se confirma.</span></p>
      <div class="ed-nosabe"><h3>Lo que no se sabe</h3>${linea('Una cosa por línea.')}<label class="sr" for="ed-nosabe">Lo que no se sabe</label><textarea class="campo-t lect" id="ed-nosabe" rows="2" placeholder="Por ejemplo: qué decidirá el BCE el 17 de diciembre">${esc(lista(o.nosabe).join('\n'))}</textarea></div>
    </div>
    <aside class="ed-der" aria-labelledby="t-rev"><div class="rev" id="rev"></div></aside>
  </div>
  <div class="ret"><section class="previa" aria-label="Cómo se ve al publicarla" id="previa"></section></div>`;
  pintaEditor(p.id, oid);
}
function obraDe(pid, oid) { const p = P(pid); return { p, o: lista(p && p.obras).find(x => x.id === oid) }; }
function guardaObra(pid, oid, cambia, repinta) {
  const p = copia(P(pid)), o = p.obras.find(x => x.id === oid);
  cambia(o, p);
  o.actualizado = new Date().toISOString();
  const c = C.sinIA.comprueba(p, o); o.comprobacion = Object.assign({}, c, { cuando: new Date().toISOString() });
  pon(sello(p));
  if (repinta) pintaEditor(pid, oid); else { pintaRevision(pid, oid); pintaPrevia(pid, oid); }
}
function pintaEditor(pid, oid) {
  const { p, o } = obraDe(pid, oid);
  const sel = lista(o.seleccion);
  const hs = lista(p.hechos).filter(h => h.estado !== 'superado').sort((a, b) => { const ia = sel.indexOf(a.id), ib = sel.indexOf(b.id); return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib) || (FIRME[a.estado] || 0) - (FIRME[b.estado] || 0); });
  $('#sel').innerHTML = hs.map(h => { const i = sel.indexOf(h.id); return `<li><button type="button" data-sel="${esc(h.id)}" aria-pressed="${i >= 0}"><span class="n">${i >= 0 ? i + 1 : ''}</span>${cifraHTML(h.cifra, futuro(h) ? 'fut' : '')}<span class="l">${duro(corto(h))}<span class="kick">${esc(estTxt(h))}</span></span></button></li>`; }).join('') || '<li><p class="vacio">No hay hechos vivos que elegir.</p></li>';
  $('#aps').innerHTML = lista(o.apartados).map((a, i) => `<div class="ed-ap" data-ap="${i}"><div class="cab"><b>${i + 1}</b><label class="sr" for="ap-${i}">Título del apartado ${i + 1}</label><input id="ap-${i}" type="text" value="${esc(a.titulo)}" placeholder="${p.modo === 'estudiar' ? 'El epígrafe' : 'El apartado'}" data-ap-tit="${i}">${lista(o.apartados).length > 1 ? `<button class="acc suave" type="button" data-quita-ap="${i}">Quitar</button>` : ''}</div>
    ${lista(a.parrafos).map((x, j) => `<div class="ed-par"><label class="sr" for="par-${i}-${j}">Párrafo ${j + 1} del apartado ${i + 1}</label><textarea class="campo-t" id="par-${i}-${j}" data-par="${i}-${j}" rows="3" placeholder="Escribe con tus hechos. Cada cifra, la de un hecho que cites.">${esc(x.texto)}</textarea>
      <p class="citas"><span>cita:</span>${sel.map(id => { const h = H(p, id); return h ? `<button type="button" data-cita="${i}-${j}-${esc(id)}" aria-pressed="${lista(x.hechos).includes(id)}">${esc(corto(h).length > 34 ? corto(h).slice(0, 33).replace(/\s+\S*$/, '') + '…' : corto(h))}${h.cifra ? ', ' + duro(cifraTxt(h.cifra).replace(/ al mes$/, '')) : ''}</button>` : ''; }).join('') || '<span>elige antes algún hecho arriba</span>'}</p></div>`).join('')}
    <p class="ed-mas"><button class="acc suave" type="button" data-ed="parrafo" data-en="${i}">Otro párrafo</button></p></div>`).join('');
  pintaRevision(pid, oid); pintaPrevia(pid, oid);
}
const PROBLEMA = { parrafo: 'párrafo', cifra: 'cifra', dicho: 'lo dicho', disputa: 'en disputa', vacia: 'vacía' };
/* lo que dice la revisión, sin palabras de dentro. El motor ya da la cifra con su unidad («El 4 % no sale…»), el sitio como
   lo diría una persona («en el titular», «Apartado 1, primer párrafo») y el aviso de lo que falta (11-MOTOR, fase 4).
   Quedan a propósito en el motor los ids (H5) y las fechas ISO, que necesita el segundo intento de redactar: aquí se traducen */
const donde = d => ({ 'selección': 'en los hechos que eliges' }[d] || d || '');
function dice(t, p) {
  return String(t || '')
    .replace(/\b(H\d+)\b/g, (x, id) => { const h = H(p, id); return h ? `«${corto(h)}»` : x; })
    .replace(/\b(\d{4}-\d{2}(?:-\d{2})?)\b/g, x => fFecha(x));
}
function pintaRevision(pid, oid) {
  const { p, o } = obraDe(pid, oid);
  const c = o.comprobacion || Object.assign(C.sinIA.comprueba(p, o), { cuando: '' });
  const pars = lista(o.apartados).flatMap(a => lista(a.parrafos)).filter(x => (x.texto || '').trim());
  const cifras = pars.reduce((n, x) => n + ((x.texto.match(/\d+(?:[.,]\d+)*/g) || []).length), 0);
  const vacio = !pars.length && !(o.titular || '').trim();
  const ok = c.ok && !vacio;
  const np = lista(c.problemas).length;
  const linea = (x, m, et) => `<li><span class="v">${muestra(m)}${esc(et)}</span>${duro(dice(typeof x === 'string' ? x : x.texto, p))}${x.donde ? `<span class="kick">${esc(donde(x.donde))}</span>` : ''}</li>`;
  $('#rev').innerHTML = `<h3 id="t-rev">${ok ? 'Revisada contra tus hechos' : vacio ? 'Todavía no hay texto' : 'No se publica así'}</h3>
    <p class="ok">${ok ? `Cada párrafo cita sus hechos · ${cifras === 1 ? 'la única cifra está en ellos' : cifras ? `las ${cifras} cifras están en ellos` : 'sin cifras'} · lo dicho va como dicho · lo que no ha pasado, con cautela` : vacio ? 'Elige hechos, escribe el titular y un párrafo: se revisa mientras escribes.' : np === 1 ? 'Un problema, marcado abajo.' : `${np} problemas, marcados abajo.`}</p>
    <ul aria-live="polite">${lista(c.problemas).map(x => linea(x, 'no es así', PROBLEMA[x.tipo] || x.tipo)).join('')}${lista(c.avisos).slice(0, 4).map(x => linea(x, 'a medias', 'aviso')).join('')}</ul>
    <div class="acciones"><button class="btn" type="button" data-ed="publicar" aria-disabled="${!ok}" ${ok ? '' : 'title="Con problemas no se publica"'}>${o.publicada ? 'Volver a publicar' : 'Publicar enlace'}${S('flecha')}</button>
      <p class="por-que">${ok ? 'Se abre sin cuenta. Tus notas no salen.' : 'Arregla lo marcado y se puede publicar.'}</p>
      <button class="acc" type="button" data-ed="copiar">Copiar el texto</button></div>
    ${o.publicada ? `<p class="publicada">Publicada · <a href="${esc(urlSegura(o.publicada.url))}" target="_blank" rel="noopener">${esc(o.publicada.url)}</a></p>` : ''}`;
}
function pintaPrevia(pid, oid) {
  const { p, o } = obraDe(pid, oid);
  const citados = [];
  const conCitas = x => { const ids = lista(x.hechos); ids.forEach(id => { if (!citados.includes(id)) citados.push(id); }); return duro(x.texto) + (ids.length ? `<sup class="cita">${ids.map(id => citados.indexOf(id) + 1).join(',')}</sup>` : ''); };
  const aps = lista(o.apartados).filter(a => lista(a.parrafos).some(x => (x.texto || '').trim()));
  const fsTodas = [...new Map(citados.length ? [] : []).values()];
  $('#previa').innerHTML = `<p class="kick">Así se verá al publicarla</p><div class="sub12"><header class="not-cab"><p class="kick"><b>Compuesta con and also</b> · ${esc(fFecha(hoyISO()))}</p><h1>${duro(o.titular || 'Sin titular todavía')}</h1>${o.entradilla ? `<p class="dek">${duro(o.entradilla)}</p>` : ''}</header></div>
    ${aps.map((a, i) => { const ids0 = citados.length; const pars = lista(a.parrafos).filter(x => (x.texto || '').trim()).map(x => `<p>${conCitas(x)}</p>`).join(''); const nuevos = citados.slice(ids0); return `<section class="apart"><h3>${i + 1}<span>${esc(a.titulo || '')}</span></h3><div class="pars">${pars}</div><div class="glosa-not">${nuevos.map(id => { const h = H(p, id); return h ? `<div class="gn"><b>${citados.indexOf(id) + 1}</b>${cifraHTML(h.cifra)}<p class="l">${esc(corto(h))}</p>${estadoHTML(h, false)}</div>` : ''; }).join('')}</div></section>`; }).join('')}
    ${lista(o.nosabe).length ? `<div class="sub12"><div class="nosabe-p"><h3>Lo que no se sabe</h3><ul>${lista(o.nosabe).map(x => `<li>${duro(x)}</li>`).join('')}</ul></div></div>` : ''}
    <div class="sub12"><p class="comprob">${citados.length ? `<b>Fuentes</b> · ${[...new Map(citados.map(id => H(p, id)).filter(Boolean).flatMap(h => lista(h.fuentes)).map(f => [f.url, f])).values()].slice(0, 8).map(fuenteA).join(' · ')}` : 'Sin hechos citados todavía.'}</p></div>`;
  void fsTodas;
}
/* el borrador con IA (POST /redacta): solo con los hechos elegidos; la revisión de aquí decide si se publica */
async function pideBorrador(pid, oid) {
  const { p, o } = obraDe(pid, oid);
  if (!lista(o.seleccion).length) return aviso('Elige antes los hechos: el borrador solo usa los que eliges.');
  if (!C.codigo()) return aviso('Para el borrador hace falta la invitación. Escríbelo tú con tus hechos: la revisión va igual.', { ms: 6000 });
  aviso('Redactando con tus hechos… puedes seguir mirando.', { ms: 120000 });
  const r = await C.redacta(p, { forma: o.forma || (p.modo === 'estudiar' ? 'apuntes' : 'noticia'), seleccion: lista(o.seleccion), obra: oid });
  if (r.error) return aviso(r.error === 'sin IA' ? 'Para el borrador hace falta la invitación. No se ha gastado nada.' : r.error, { reintenta: r.reintentar ? () => pideBorrador(pid, oid) : null });
  const ob = r.obra || lista(r.proyecto && r.proyecto.obras).find(x => x.id === oid);
  if (!ob || !lista(ob.apartados).length) return aviso('El borrador no ha llegado entero. No se ha cambiado nada.');
  const pon_ = x => { x.titular = ob.titular || x.titular; x.entradilla = ob.entradilla || x.entradilla; x.apartados = copia(ob.apartados); if (lista(ob.nosabe).length) x.nosabe = copia(ob.nosabe); x.borrador = 'ia'; };
  if (location.hash === `#/p/${pid}/o/${oid}`) { guardaObra(pid, oid, pon_, true); const t = $('#ed-tit'); if (t) t.value = obraDe(pid, oid).o.titular || ''; const en = $('#ed-ent'); if (en) en.value = obraDe(pid, oid).o.entradilla || ''; }
  else { const q = copia(P(pid)), x = q.obras.find(z => z.id === oid); if (!x) return; pon_(x); x.comprobacion = Object.assign(C.sinIA.comprueba(q, x), { cuando: new Date().toISOString() }); pon(sello(q)); }
  const c = obraDe(pid, oid).o.comprobacion;
  aviso(c && c.ok ? 'Borrador listo y revisado contra tus hechos. Léelo y hazlo tuyo antes de publicar.' : 'Borrador listo, pero no pasa la revisión: lo marcado hay que arreglarlo.', { ms: 6000 });
}
/* que la IA proponga relaciones (POST /relaciones): se suman a las tuyas, nunca las tocan */
function pideRelaciones(pid) {
  const p = P(pid); if (!p) return;
  const s = capa(`<p class="kick"><b>Relaciones</b> · ${esc(p.titulo)}</p><h2 id="capa-t">¿Proponer relaciones?</h2>
    <p class="lect">Se leen tus ${vivos(p).length} hechos y se proponen los que se explican, se contradicen o llevan a otro, con la fuente que lo dice. Las tuyas no se tocan; las propuestas van en gris y se pueden quitar.</p>
    <p class="gasta" style="margin-top:12px"><b>Gasta 1 de tus ${tusOps()} preguntas de hoy</b></p>
    <div class="acciones"><button class="btn" type="button" data-si>Sí, proponer</button><button class="acc suave" type="button" data-cierra>Las pongo yo</button></div>`, { centro: true });
  $('[data-si]', s).addEventListener('click', async () => {
    cierraCapa();
    if (!C.codigo()) return aviso('Para proponer relaciones hace falta la invitación. Relaciónalos tú: arrastra de un hecho a otro.', { ms: 6000 });
    aviso('Leyendo tus hechos… puedes seguir con lo tuyo.', { ms: 60000 });
    const r = await C.relaciones(P(pid));
    if (r.error) return aviso(r.error, { reintenta: r.reintentar ? () => pideRelaciones(pid) : null });
    const q = copia(P(pid)); let n = 0;
    lista(r.proyecto && r.proyecto.relaciones).forEach(x => { if (q.relaciones.some(y => (y.de === x.de && y.a === x.a) || (y.de === x.a && y.a === x.de))) return; if (!H(q, x.de) || !H(q, x.a)) return; q.relaciones.push(Object.assign({}, x, { id: sigId(q.relaciones, 'R') })); n++; });
    if (n) pon(sello(q));
    aviso(n ? `${n === 1 ? 'Una relación nueva' : n + ' relaciones nuevas'}, con su porqué. Las tuyas siguen igual.` : 'No hay relaciones nuevas que se sostengan.', { ms: 6000 });
    if (n && location.hash === '#/p/' + pid && $('#sala')) pintaSala(P(pid));
  });
}
async function publica(pid, oid) {
  const { p, o } = obraDe(pid, oid);
  const c = C.sinIA.comprueba(p, o);
  if (!c.ok) return aviso('Con problemas no se publica. Arregla lo marcado.');
  if (!C.codigo()) return pideInvitacion('Publicar crea un enlace que se abre sin cuenta. Para eso hace falta tu invitación; no gasta ninguna pregunta.');
  aviso('Publicando…', { ms: 15000 });
  const r = await C.publicar(p, o);
  if (r.error) return aviso('No se ha publicado: ' + r.error);
  guardaObra(pid, oid, ob => { ob.publicada = { id: r.id, url: r.url }; }, false);
  aviso(`Publicada: ${r.url}`, { ms: 8000 });
}
function textoObra(p, o) {
  return [o.titular, o.entradilla].concat(lista(o.apartados).flatMap(a => [a.titulo].concat(lista(a.parrafos).map(x => x.texto)))).concat(lista(o.nosabe).length ? ['Lo que no se sabe:'].concat(o.nosabe) : []).filter(x => (x || '').trim()).join('\n\n') + '\n\nCompuesta con and also · andalso.news';
}
/* la lámina: la pinta app/laminas/ (otro encargo) cuando exista; mientras, el hueco preparado */
function vistaLamina(p, o) {
  const L = window.andalsoLaminas;
  $('#app').innerHTML = `<div class="ret" style="padding-top:var(--e7)"><p class="kick"><b>${esc(formaNom(o.forma, p))}</b> · de «${esc(p.titulo)}» · <a class="acc suave" href="#/p/${esc(p.id)}">volver al proyecto</a></p>
    <h1 class="${L ? 'sr' : 'ed-tit'}">${esc(o.titular || formaNom(o.forma, p))}</h1>
    ${L ? '<div class="lamina-cont" id="lamina" style="margin-top:var(--e5)"></div>' : '<p class="vacio">Esta lámina no se ha podido cargar. Vuelve a abrirla en un momento.</p>'}</div>`;
  if (!L) return;
  const pid = p.id, oid = o.id;
  const datos = () => { const { p: q, o: ob } = obraDe(pid, oid); return { proyecto: q, obra: ob, lamina: C.sinIA.lamina(q, oid) }; };
  const cambia = op => { const q = copia(P(pid)); const i = q.obras.findIndex(x => x.id === oid); q.obras[i] = C.sinIA.aplicaLamina(q.obras[i], op); q.obras[i].comprobacion = C.sinIA.compruebaLamina(q, q.obras[i]); pon(sello(q)); if (est.lam && est.lam.actualiza) est.lam.actualiza(datos()); };
  try {
    est.lam = L.pinta($('#lamina'), o.forma, datos(), {
      alTocar: id => { if (H(P(pid), id)) abreFicha(P(pid), id); },
      alPoner: sitio => cambia({ tipo: 'poner', sitio }),
      alMover: sitio => cambia({ tipo: 'mover', sitio }),
      alQuitar: id => cambia({ tipo: 'quitar', id }),
      alPedir: acc => pideInvestigar(P(pid), { hueco: acc }, acc.pregunta || 'Comprueba que siguen siendo ciertos')
    });
  } catch (e) { $('#lamina').innerHTML = '<p class="vacio">La lámina no se ha podido dibujar.</p>'; }
}

/* ======================================================================
   5 · ESTUDIAR: el repaso (repetición a 1, 3, 7, 16 y 35 días) y «Ponte a prueba», sin IA
   ====================================================================== */
function vistaRepaso(p) {
  pintaBarra(p.titulo);
  const hs = vivos(p).filter(h => h.cifra || /^\d{4}/.test(h.fecha || ''));
  const rep = p.repaso || {};
  const hoyT = Date.parse(hoyISO());
  const toca = hs.filter(h => !rep[h.id] || Date.parse(rep[h.id].proxima) <= hoyT);
  const preguntas = pruebaDe(p);
  $('#app').innerHTML = `<header class="pr-cab ret"><div class="kick-fila"><p class="kick"><b>Repaso</b> · ${esc(p.titulo)} · la cifra, tapada; tú la recuerdas</p><p class="acciones"><a class="acc suave" href="#/p/${esc(p.id)}">volver al proyecto</a></p></div>
      <h1>Repaso</h1><p class="dek">${toca.length ? `${toca.length} ${toca.length === 1 ? 'hecho toca' : 'hechos tocan'} hoy. Lo que sabías vuelve dentro de unos días; lo que fallas, antes.` : hs.length ? 'Hoy no toca nada: lo has repasado todo. Vuelve mañana.' : 'Este proyecto aún no tiene hechos con cifra o fecha que repasar.'}</p></header>
    <section class="repaso ret" aria-label="Fichas">${toca.slice(0, 8).map((h, i) => fichaHTML(h, i, rep[h.id])).join('')}</section>
    ${preguntas.length >= 2 ? `<section class="prueba ret" aria-labelledby="t-prueba"><div class="sec-cab gruesa"><h2 class="h-gran" id="t-prueba">Ponte a prueba</h2>${linea(`${preguntas.length} preguntas con tus hechos. Cada respuesta, con su fuente.`)}</div>
      ${preguntas.map((q, i) => `<div class="pregunta-p" data-preg="${i}"><p class="q">${q.q}</p><ol>${q.ops.map((o, j) => `<li><button type="button" data-resp="${i}-${j}"><span class="o">${duro(o)}</span></button></li>`).join('')}</ol><p class="fb" aria-live="polite"></p></div>`).join('')}
      <p class="marcador" id="marcador"></p></section>` : ''}`;
  est.prueba = { preguntas, bien: 0, hechas: 0, pid: p.id };
}
// la pregunta del hecho (la del motor) y su respuesta: «¿Cuándo…?» se contesta con la fecha; lo demás, con la cifra
const deFecha = q => /^¿\s*(?:hasta |desde )?cu[aá]ndo\b|^¿\s*en qu[eé] (?:a[nñ]o|fecha|mes|d[ií]a)\b/i.test(q || '');
const respuestaDe = (h, q) => (deFecha(q) && h.fecha ? fFecha(h.fecha) : cifraTxt(h.cifra) || fFecha(h.fecha));
function fichaHTML(h, i, r) {
  const preg = C.pregunta(h), ct = respuestaDe(h, preg);
  const hueco = '<span class="hueco" aria-label="respuesta tapada"></span>', resp = `<span class="resp" hidden>${duro(ct)}</span>`;
  // con pregunta, la pregunta y el hueco; si no, el enunciado con la cifra tapada; si la cifra no está escrita, su nombre corto
  const tapada = !preg && h.cifra ? tapaCifra(h) : '';
  const q = preg ? `${duro(preg)} ${hueco}${resp}` : tapada ? tapada.replace('\u0001', hueco + resp) : `${duro(corto(h))}: ${hueco}${resp}`;
  return `<div class="ficha" data-ficha-rep="${esc(h.id)}"><p class="num">${i + 1}<small>${r ? `repaso n.º ${r.n + 1}` : 'primera vez'}</small></p><p class="q">${q}</p>
    <div class="acciones"><button class="acc" type="button" data-ver="${esc(h.id)}">${deFecha(preg) && h.fecha ? 'Ver la fecha' : h.cifra ? 'Ver la cifra' : 'Ver la respuesta'}</button><button class="acc suave" type="button" data-sabia="${esc(h.id)}" hidden>Lo sabía</button><button class="acc suave" type="button" data-nosabia="${esc(h.id)}" hidden>No lo sabía</button></div>
    <div class="lado">${estadoHTML(h, false)}</div></div>`;
}
function repasa(pid, hid, sabia) {
  const q = copia(P(pid)); q.repaso = q.repaso || {};
  const r = q.repaso[hid] || { n: -1 };
  const n = sabia ? Math.min(r.n + 1, C.REPASO.length - 1) : 0;
  const dias = sabia ? C.REPASO[n] : 1;
  q.repaso[hid] = { n, proxima: new Date(Date.parse(hoyISO()) + dias * 864e5).toISOString().slice(0, 10) };
  pon(sello(q));
  const f = $(`[data-ficha-rep="${hid}"]`);
  if (f) { $('.acciones', f).innerHTML = `<p class="kick">${sabia ? `Vuelve dentro de ${dias} ${dias === 1 ? 'día' : 'días'}.` : 'Vuelve mañana.'}</p>`; if (sabia) f.querySelector('.q').classList.add('tuyo'); }
}
/* sin pregunta del motor, la pregunta es el enunciado con la cifra tapada (\u0001 marca el sitio del hueco);
   solo si la cifra no está escrita en el enunciado se pregunta por su nombre corto */
function tapaCifra(h) {
  const n = v => String(num(v)).replace(/\./g, '\\.');
  const re = new RegExp('(?<![\\d.,])' + n(h.cifra.valor) + (h.cifra.hasta != null ? '\\s?[–-]\\s?' + n(h.cifra.hasta) : '') + '\\s?(%|€|euros?)?(\\s?\\/\\s?mes| al mes)?');
  return re.test(h.enunciado) ? duro(h.enunciado.replace(re, '\u0001')) : '';
}
/* «Ponte a prueba»: la pregunta del hecho y cuatro opciones de la MISMA unidad. Las malas, por este orden: la cifra que te
   llegó y no era (el error que de verdad se comete) y las del proyecto más cercanas a la buena. Sin dos malas, no hay pregunta */
const claveU = c => { const x = partes(c); return x ? x.u + '|' + x.peq : ''; };
function llegadas(p, h) {   // las cifras de lo que te llegó que este hecho corrige («al 4%», «300 euros al mes»)
  const u = (partes(h.cifra) || {}).u, out = [];
  lista(p.entradas).forEach(e => lista(e.afirmaciones).forEach(a => {
    if (a.hecho !== h.id || a.veredicto !== 'no es así') return;
    const c = C.cifraDe(a.texto); if (c && c.unidad === u) out.push(cifraTxt({ valor: c.valor, unidad: h.cifra.unidad }));
  }));
  return out;
}
function pruebaDe(p) {
  const hs = vivos(p).filter(h => h.cifra && partes(h.cifra));
  const out = [];
  const rnd = semilla => () => { semilla = (semilla * 9301 + 49297) % 233280; return semilla / 233280; };
  const r = rnd(hs.length * 7 + 3);
  const lejos = (a, b) => Math.abs(Math.log((Math.abs(a) + 1e-6) / (Math.abs(b) + 1e-6)));
  hs.forEach(h => {
    if (out.length >= 6) return;
    const preg = C.pregunta(h);
    if (deFecha(preg)) return;   // una pregunta de «cuándo» va con las fechas, abajo
    const buena = cifraTxt(h.cifra), k = claveU(h.cifra);
    const mismas = hs.filter(x => x !== h && claveU(x.cifra) === k).sort((a, b) => lejos(a.cifra.valor, h.cifra.valor) - lejos(b.cifra.valor, h.cifra.valor)).map(x => cifraTxt(x.cifra));
    const malas = [...new Set(llegadas(p, h).concat(mismas))].filter(x => x !== buena).slice(0, 3);
    if (malas.length < 2) return;
    const ops = malas.concat(buena).sort(() => r() - 0.5);
    const tapada = preg ? duro(preg) : tapaCifra(h).replace('\u0001', '<span class="hueco" aria-label="cifra tapada"></span>');
    out.push({ q: tapada || `¿Qué cifra va con «${esc(corto(h))}»?`, ops, buena: ops.indexOf(buena), h, entera: !tapada || !!preg });
  });
  const conFecha = vivos(p).filter(h => /^\d{4}-\d{2}/.test(h.fecha || ''));
  if (conFecha.length >= 3) conFecha.filter(h => !C.pregunta(h) || deFecha(C.pregunta(h))).slice(0, 2).forEach(h => {
    const buena = fFecha(h.fecha), malas = [...new Set(conFecha.filter(x => x !== h).map(x => fFecha(x.fecha)).filter(x => x !== buena))].slice(0, 3);
    if (malas.length < 2) return; const ops = malas.concat(buena).sort(() => r() - 0.5);
    const preg = C.pregunta(h);
    out.push({ q: preg ? duro(preg) : `¿Cuándo es «${esc(corto(h))}»?`, ops, buena: ops.indexOf(buena), h, entera: true });
  });
  return out.slice(0, 6);
}
function responde(i, j) {
  const P_ = est.prueba; if (!P_) return; const q = P_.preguntas[i]; const caja = $(`[data-preg="${i}"]`); if (!q || !caja || caja.dataset.hecha) return;
  caja.dataset.hecha = '1'; P_.hechas++; if (j === q.buena) P_.bien++;
  $$('button', caja).forEach((b, k) => { b.disabled = true; if (k === q.buena) b.classList.add('bien'); else if (k === j) b.classList.add('mal'); });
  const f = lista(q.h.fuentes).find(x => x.tipo === 'oficial') || lista(q.h.fuentes)[0];
  // la respuesta, en Newsreader: el dato bueno y de dónde sale (el enunciado solo si la pregunta no lo enseñaba ya)
  $('.fb', caja).innerHTML = `<b>${j === q.buena ? 'Sí' : 'No'}: ${duro(q.ops[q.buena])}.</b> ${q.entera ? duro(q.h.enunciado) + ' ' : ''}${f ? `Fuente: ${fuenteA(f)}${f.fecha ? ', ' + esc(fFecha(f.fecha)) : ''}.` : ''}`;
  if (P_.hechas === P_.preguntas.length) $('#marcador').innerHTML = `<span class="cifra">${P_.bien}<span class="u-txt">de ${P_.preguntas.length}</span></span><span class="kick">${P_.bien === P_.preguntas.length ? 'Todo bien. Lo que sabes vuelve dentro de unos días.' : 'Lo que has fallado vuelve mañana en el repaso.'}</span>`;
}

/* ======================================================================
   LA INVITACIÓN (activa la IA; nunca se enseña)
   ====================================================================== */
function pideInvitacion(motivo) {
  const s = capa(`<p class="kick"><b>Invitación</b></p><h2 id="capa-t">Tu invitación</h2>
    <p class="lect">${esc(motivo || 'Con la invitación puedes separar o desgranar algo nuevo, investigar y pedir un borrador. Lo ya separado y todo lo demás funciona sin ella.')}</p>
    <form id="inv-f" style="margin-top:16px"><label class="kick" for="inv-t">El código que te dieron</label><input id="inv-t" type="password" autocomplete="off" value="">
      <div class="acciones"><button class="btn" type="submit">Guardar</button>${C.codigo() ? '<button class="acc suave" type="button" data-accion="quita-inv">Quitar la invitación</button>' : ''}</div></form>
    <p class="linea" style="margin-top:18px">Se guarda solo en este navegador, y con ella tus proyectos se guardan también en tu cuenta. Cinco preguntas al día. Lo que ya estaba separado no gasta, y lo que gasta se dice antes.</p>`, { centro: true });
  $('#inv-f', s).addEventListener('submit', ev => { ev.preventDefault(); const v = $('#inv-t', s).value.trim(); if (!v) return; try { localStorage.setItem('aa_codigo', v); } catch (e) { /* sin almacenamiento */ } cierraCapa(); pintaBarra($('#miga').textContent); aviso('Invitación guardada en este navegador.'); C.yo(); traeDelServidor(); guarda(); });
}

/* ======================================================================
   RUTAS Y EVENTOS
   ====================================================================== */
function ir(hash, seccion) { est.seccion = seccion || ''; if (location.hash === hash) render(); else location.hash = hash; }
function render() {
  const h = location.hash || '#/';
  cierraCapa(true);
  borraAvisos();
  if (est.lam && est.lam.destruye) { try { est.lam.destruye(); } catch (e) { /* fuera */ } est.lam = null; } // la lámina se suelta al cambiar de pantalla
  if (est.handle && est.handle.destruye && !h.startsWith('#/p/')) { try { est.handle.destruye(); } catch (e) { /* fuera */ } est.handle = null; }
  const m = h.match(/^#\/p\/([^/]+)(?:\/(o)\/([^/]+)|\/(repaso))?$/);
  const sec = est.seccion; est.seccion = '';
  if (h === '#/llega') vistaLlega();
  else if (m) {
    const p = P(decodeURIComponent(m[1]));
    if (!p) { aviso('Ese proyecto no está en este navegador.'); location.hash = '#/'; return; }
    if (m[2]) vistaObra(p, m[3]); else if (m[4]) vistaRepaso(p); else vistaProyecto(p, sec);
  } else vistaCaja();
  if (!sec) window.scrollTo(0, 0);
  const t = h.startsWith('#/p/') ? (P(decodeURIComponent((m || [])[1] || '')) || {}).titulo : h === '#/llega' ? 'Lo que te llegó' : 'Tu diario';
  doc.title = `and also · ${t || 'Tu diario'}`;
}
window.addEventListener('hashchange', render);

doc.addEventListener('input', e => {
  if (e.target.id === 'caja-t') { puertaElegida = ''; pintaPuerta(); }
  const m = location.hash.match(/^#\/p\/([^/]+)\/o\/([^/]+)$/); if (!m) return;
  const pid = decodeURIComponent(m[1]), oid = m[2], t = e.target;
  const v = t.value;
  // cada campo deja su cambio pendiente; se guardan todos juntos a los 220 ms (escribir en otro campo no pierde el anterior)
  const hazlo = fn => {
    est.pendiente = est.pendiente || {}; est.pendiente[t.id || t.dataset.par || t.dataset.apTit] = fn;
    clearTimeout(doc.t);
    doc.t = setTimeout(() => { const fns = Object.values(est.pendiente || {}); est.pendiente = {}; if (P(pid)) guardaObra(pid, oid, (o, q) => fns.forEach(f => f(o, q)), false); }, 220);
  };
  if (t.id === 'ed-tit') hazlo(o => { o.titular = v; });
  else if (t.id === 'ed-ent') hazlo(o => { o.entradilla = v; });
  else if (t.id === 'ed-nosabe') hazlo(o => { o.nosabe = v.split('\n').map(x => x.trim()).filter(Boolean); });
  else if (t.dataset.apTit != null) hazlo(o => { o.apartados[+t.dataset.apTit].titulo = v; });
  else if (t.dataset.par) { const [i, j] = t.dataset.par.split('-').map(Number); hazlo(o => { o.apartados[i].parrafos[j].texto = v; }); }
});
doc.addEventListener('submit', e => {
  if (e.target.id === 'traer') { e.preventDefault(); tira($('#caja-t').value); }
  if (e.target.id === 'anade') { e.preventDefault(); const m = location.hash.match(/^#\/p\/([^/]+)/); const v = $('#anade-t').value; if (m && v.trim()) tira(v, { proyecto: decodeURIComponent(m[1]) }); }
});
doc.addEventListener('change', e => {
  if (e.target.id === 'caja-img' && e.target.files && e.target.files[0]) {
    const f = e.target.files[0], rd = new FileReader();
    rd.onload = () => { const d = String(rd.result); tira($('#caja-t').value || 'Una captura', { imagen: { tipo: f.type, datos: d.slice(d.indexOf(',') + 1) }, puerta: 'separar' }); };
    rd.readAsDataURL(f);
  }
});
// soltar lo que sea encima de la caja
doc.addEventListener('dragover', e => { const t = e.target.closest && e.target.closest('.traer'); if (t) { e.preventDefault(); t.classList.add('encima'); } });
doc.addEventListener('dragleave', e => { const t = e.target.closest && e.target.closest('.traer'); if (t) t.classList.remove('encima'); });
doc.addEventListener('drop', e => { const t = e.target.closest && e.target.closest('.traer'); if (!t) return; e.preventDefault(); t.classList.remove('encima'); const x = e.dataTransfer.getData('text/uri-list') || e.dataTransfer.getData('text/plain'); if (x) { $('#caja-t').value = x.trim(); pintaPuerta(); $('#caja-t').focus(); } });

doc.addEventListener('click', async e => {
  const b = e.target.closest('button, a'); if (!b) return;
  const d = b.dataset;
  if (d.cierra !== undefined && b.closest('#capas')) { e.preventDefault(); return cierraCapa(); }
  if (e.target.closest('.capa-fondo')) return cierraCapa();
  const mP = location.hash.match(/^#\/p\/([^/]+)/), pid = mP ? decodeURIComponent(mP[1]) : '';
  const mO = location.hash.match(/^#\/p\/([^/]+)\/o\/([^/]+)$/);
  if (d.grabada) { const g = GRABADAS[+d.grabada]; $('#caja-t').value = g.t; pintaPuerta(); return tira(g.t); }
  if (d.puerta) { puertaElegida = d.puerta; return pintaPuerta(); }
  if (d.cambiaPuerta && est.llega) return tira(est.llega.texto, { puerta: d.cambiaPuerta, proyecto: est.llega.destino || undefined });
  if (d.destino) { const on = b.getAttribute('aria-pressed') === 'true'; $$('[data-destino]').forEach(x => x.setAttribute('aria-pressed', 'false')); b.setAttribute('aria-pressed', String(!on)); return; }
  if (d.ficha) { e.preventDefault(); const p = pid ? P(pid) : est.llega && est.llega.proyecto; return p && abreFicha(p, d.ficha); }
  if (d.investiga) { const p = P(pid); cierraCapa(true); return p && pideInvestigar(p, { hecho: d.investiga }, `¿Qué más hay detrás de «${corto(H(p, d.investiga))}»?`); }
  if (d.hilo) { const p = P(pid); return p && pideInvestigar(p, { hilo: d.hilo }); }
  if (d.opcion != null) {
    const enLlega = location.hash === '#/llega';
    const ops = enLlega ? lista(est.llega && est.llega.opciones) : lista(est.opsProyecto);
    const o = ops[+d.opcion]; if (!o) return;
    if (enLlega) { // primero se lleva a un proyecto (sin gastar), y desde ahí se sigue
      const L = est.llega; let p = L.destino ? pon(sello(C.migra(copia(L.proyecto)))) : null;
      if (!p) { p = C.migra(copia(L.proyecto)); const nom = ($('#destino-n') || {}).value; if (nom && nom.trim()) p.titulo = nom.trim().slice(0, 90); pon(sello(p)); }
      est.llega = null; guardaLlega();
      ir('#/p/' + p.id);
      return haz(P(p.id), o);
    }
    return haz(P(pid), o);
  }
  if (d.vista) { e.preventDefault(); est.vista = d.vista; $$('.sala-cab nav a').forEach(a => { const on = a.dataset.vista === d.vista; a.classList.toggle('on', on); a.setAttribute('aria-current', String(on)); }); return pintaSala(P(pid)); }
  if (d.ir) { e.preventDefault(); const el = doc.getElementById(d.ir); if (el) el.scrollIntoView({ block: 'start', behavior: quieto() ? 'auto' : 'smooth' }); $$('.pr-nav nav a').forEach(a => a.classList.toggle('on', a === b)); return; }
  if (d.obra) return nuevaObra(P(pid), d.obra);
  if (d.borra) {
    const i = est.proyectos.findIndex(p => p.id === d.borra); if (i < 0) return;
    const [quitado] = est.proyectos.splice(i, 1); guarda(); render();
    return aviso(`Borrado «${quitado.titulo}».`, { deshacer: () => { est.proyectos.splice(i, 0, quitado); guarda(); render(); } });
  }
  if (d.sel && mO) { const id = d.sel; return guardaObra(pid, mO[2], o => { const i = o.seleccion.indexOf(id); if (i >= 0) { o.seleccion.splice(i, 1); o.apartados.forEach(a => a.parrafos.forEach(x => { x.hechos = lista(x.hechos).filter(z => z !== id); })); } else o.seleccion.push(id); }, true); }
  if (d.cita && mO) { const [i, j, id] = d.cita.split('-'); return guardaObra(pid, mO[2], o => { const x = o.apartados[+i].parrafos[+j]; x.hechos = lista(x.hechos); const k = x.hechos.indexOf(id); if (k >= 0) x.hechos.splice(k, 1); else x.hechos.push(id); }, true); }
  if (d.quitaAp != null && mO) return guardaObra(pid, mO[2], o => { o.apartados.splice(+d.quitaAp, 1); }, true);
  if (d.ver) { const f = b.closest('.ficha'); $('.hueco', f) && $('.hueco', f).remove(); const r = $('.resp', f); if (r) r.hidden = false; b.hidden = true; $$('[data-sabia],[data-nosabia]', f).forEach(x => { x.hidden = false; }); return $('[data-sabia]', f).focus(); }
  if (d.sabia) return repasa(pid, d.sabia, true);
  if (d.nosabia) return repasa(pid, d.nosabia, false);
  if (d.resp) { const [i, j] = d.resp.split('-').map(Number); return responde(i, j); }
  if (d.ed && mO) {
    const oid = mO[2];
    if (d.ed === 'apartado') return guardaObra(pid, oid, o => { o.apartados.push({ titulo: '', parrafos: [{ texto: '', hechos: [] }] }); }, true);
    if (d.ed === 'parrafo') return guardaObra(pid, oid, o => { o.apartados[+d.en].parrafos.push({ texto: '', hechos: [] }); }, true);
    if (d.ed === 'publicar') { if (b.getAttribute('aria-disabled') === 'true') return aviso('Con problemas no se publica. La revisión dice cuáles.'); return publica(pid, oid); }
    if (d.ed === 'copiar') { const { p, o } = obraDe(pid, oid); try { await navigator.clipboard.writeText(textoObra(p, o)); aviso('Texto copiado, con sus fuentes al pie.'); } catch (x) { aviso('No se ha podido copiar desde aquí.'); } return; }
    if (d.ed === 'borrador') {
      const s = capa(`<p class="kick"><b>Borrador</b></p><h2 id="capa-t">¿Un borrador con tus hechos?</h2><p class="lect">Solo con los hechos que has elegido y sus voces; después pasa la misma revisión que lo tuyo. Si falla, se ve lo que falla y no se publica.</p><p class="gasta" style="margin-top:12px"><b>Gasta 1 de tus ${tusOps()} preguntas de hoy</b></p><div class="acciones"><button class="btn" type="button" data-si>Sí, redáctalo</button><button class="acc suave" type="button" data-cierra>Lo escribo yo</button></div>`, { centro: true });
      $('[data-si]', s).addEventListener('click', () => { cierraCapa(); pideBorrador(pid, oid); });
      return;
    }
  }
  const acc = d.accion;
  if (!acc) return;
  if (acc === 'ejemplo') { const T = await C.ejemplo(); if (!T) return aviso('No se ha podido abrir el ejemplo.'); const p = Object.assign(copia(T), { id: 'ejemplo-euribor-' + Date.now().toString(36), ejemploDe: 'ejemplo-euribor', titulo: EJEMPLO_T }); pon(p); return ir('#/p/' + p.id); }
  if (acc === 'invitacion') return pideInvitacion();
  if (acc === 'quita-inv') { try { localStorage.removeItem('aa_codigo'); } catch (x) { /* nada */ } cierraCapa(); pintaBarra($('#miga').textContent); return aviso('Invitación quitada de este navegador.'); }
  if (acc === 'otra') { est.llega = null; guardaLlega(); ir('#/'); return setTimeout(() => $('#caja-t') && $('#caja-t').focus(), 40); }
  if (acc === 'cartel') { const L = est.llega; const p = L.proyecto, e = lista(p.entradas).find(x => x.id === L.entrada.id) || L.entrada; return cartel(p, e); }
  if (acc === 'como-nota') return guardaComoNota();
  if (acc === 'propone') return pideRelaciones(pid);
  if (acc === 'reintenta') { const L = est.llega; if (!L) return; return tira(L.texto, { proyecto: L.destino || '', puerta: L.puertaPedida || '' }); }
  if (acc === 'modo') { const q = copia(P(pid)); q.modo = q.modo === 'estudiar' ? 'informarme' : 'estudiar'; pon(sello(q)); render(); return aviso(q.modo === 'estudiar' ? 'Ahora lo usas para estudiar: tus apuntes, el repaso y «Ponte a prueba».' : 'Ahora lo usas para informarte.', { tuyo: true }); }
  if (acc === 'renombra') {
    const s = capa(`<p class="kick"><b>Renombrar</b></p><h2 id="capa-t">El nombre del proyecto</h2><form id="ren-f"><label class="sr" for="ren-t">Nombre</label><input id="ren-t" type="text" value="${esc(P(pid).titulo)}"><div class="acciones"><button class="btn" type="submit">Guardar</button></div></form>`, { centro: true });
    $('#ren-t', s).select();
    $('#ren-f', s).addEventListener('submit', ev => { ev.preventDefault(); const v = $('#ren-t', s).value.trim(); if (!v) return; const q = copia(P(pid)); q.titulo = v.slice(0, 90); pon(sello(q)); cierraCapa(); render(); });
    return;
  }
  if (acc === 'borra-proyecto') {
    const i = est.proyectos.findIndex(p => p.id === pid); const [quitado] = est.proyectos.splice(i, 1); guarda(); ir('#/');
    return aviso(`Borrado «${quitado.titulo}».`, { deshacer: () => { est.proyectos.splice(i, 0, quitado); guarda(); ir('#/p/' + quitado.id); } });
  }
  if (acc === 'llevar') return llevar();
});
doc.addEventListener('click', e => { if (e.target.closest('#llevar')) llevar(); });

/* arranque */
lee();
// el sitio que deja el aviso abajo sigue al aviso, lo quite quien lo quite
if (window.MutationObserver) new MutationObserver(ajustaAviso).observe($('#avisos'), { childList: true });
render();
C.alCupo(() => pintaBarra($('#miga').textContent));
if (C.codigo()) {
  est.proyectos.forEach(p => modVisto.set(p.id, p.mod || 0));
  C.yo(); traeDelServidor();
  doc.addEventListener('visibilitychange', () => { if (doc.visibilityState === 'visible') { C.yo(); traeDelServidor(); } });
}
window.__app = { est, get proyectos() { return est.proyectos; }, listo: true };
})();
