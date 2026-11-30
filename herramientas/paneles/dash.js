/* =====================================================================
   andalso · paneles del tema: Conexiones, Tiempo y Causa y efecto
   Viene del prototipo aprobado (mesa/diseno/dash.html). Todo se guarda
   dentro del objeto tema (pos, notas, grupos, hitos, causa, marcas…).
   La app le pasa «api» con el tema, el guardado, las fotos, la IA real
   (preguntaTema con contexto) y el bolsillo.
   ===================================================================== */
window.andalsoDash = function (api) {
'use strict';
let R = null; // el contenedor del panel: se crea una vez y se vuelve a enganchar tras cada pintaTema()
const $ = s => R.querySelector(s), $$ = s => [...R.querySelectorAll(s)];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nid = p => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const esMovil = () => innerWidth <= 760;
const tactil = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
if (tactil) document.documentElement.classList.add('tactil');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const vibra = () => { try { navigator.vibrate && navigator.vibrate(12); } catch (e) {} };
const sinAc = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const okF = f => !!f && /^\d{4}-\d{2}-\d{2}/.test(f) && !isNaN(Date.parse(f.slice(0, 10)));
const msF = f => new Date(f.slice(0, 10) + 'T12:00:00').getTime();
const fCorta = f => { const d = new Date(f.slice(0, 10) + 'T12:00:00'); return `${d.getDate()} ${MESES[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`; };
const fLarga = f => { const d = new Date(f.slice(0, 10) + 'T12:00:00'); return `${d.getDate()} de ${MESES[d.getMonth()]} de ${d.getFullYear()}`; };
const aISO = ms => { const d = new Date(ms); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

const REL = { explica: 'explica', contradice: 'contradice', consecuencia: 'es consecuencia de', amplia: 'amplía', ejemplo: 'es un ejemplo de' };
// fotos: las de la app (Wikimedia Commons con phHTML); se cargan aquí para poder medir al llegar
const fotoURL = k => !!k && api.fotoOk(k) !== false;
const fotoImg = k => k ? api.phHTML(k) : '';
let rafFotos = 0;
function cargaFotos() {
  if (!R) return;
  R.querySelectorAll('[data-img]:not([data-dxc])').forEach(el => {
    el.dataset.dxc = '1'; const k = el.dataset.img;
    api.img(k).then(r => {
      el.classList.remove('cargando');
      if (!r) { if (!rafFotos) rafFotos = setTimeout(() => { rafFotos = 0; repinta(); }, 120); return; }
      const im = new Image(); im.alt = ''; im.decoding = 'async'; im.draggable = false;
      im.onload = () => { el.classList.add('ok'); medir(); pideAristas(); }; im.src = r.url; el.prepend(im);
    });
  });
}

/* ---------- el tema y su guardado ---------- */
let T = null;
function normaliza(t) { t.pos = t.pos || {}; t.notas = t.notas || []; t.grupos = t.grupos || []; t.hitos = t.hitos || []; t.rechazadas = t.rechazadas || []; t.bloques.forEach(b => { b.rel = b.rel || []; }); t.notas.forEach(n => { n.entre = n.entre || []; if (typeof n.x !== 'number') n.x = 0; if (typeof n.y !== 'number') n.y = 0; }); }
function guarda() { T.actualizado = new Date().toISOString(); api.guarda(); }
const secs = () => api.secsDe(T);
const secIdx = k => Math.max(0, secs().findIndex(s => s[0] === k));
const secNom = k => (secs().find(s => s[0] === k) || [0, k])[1];
const colSec = k => `var(--s${secIdx(k) % 7})`;
const pieza = id => T.bloques.find(b => b.id === id);
const nota = id => T.notas.find(n => n.id === id);
const grupo = id => T.grupos.find(g => g.id === id);
const tituloDe = id => { const b = pieza(id); if (b) return b.titulo; const n = nota(id); if (n) return n.txt || 'Nota'; if (id && id.startsWith('g:')) return (grupo(id.slice(2)) || {}).nombre || 'Zona'; if (id && id.startsWith('hueco:')) return secNom(id.slice(6)); return ''; };
const corto = (s, n = 42) => (s = String(s || '')).length > n ? s.slice(0, n - 1) + '…' : s;
const preguntaTema = (q, ctx) => { cierraPop(); api.pregunta(q, ctx || {}); };

/* ---------- deshacer / rehacer (en memoria, por tema) ---------- */
const pila = [], pilaR = [];
const instantanea = () => JSON.stringify({ pos: T.pos, notas: T.notas, grupos: T.grupos, hitos: T.hitos, causa: T.causa || null, rechazadas: T.rechazadas, bloques: T.bloques });
function paso() { pila.push(instantanea()); if (pila.length > 100) pila.shift(); pilaR.length = 0; botonesHist(); }
function restaura(s) { const o = JSON.parse(s); Object.assign(T, o); if (!o.causa) delete T.causa; guarda(); repinta(); botonesHist(); }
function deshaz() { if (!pila.length) return toast('No hay nada que deshacer.'); pilaR.push(instantanea()); restaura(pila.pop()); }
function rehaz() { if (!pilaR.length) return; pila.push(instantanea()); restaura(pilaR.pop()); }
function botonesHist() { if (!R) return; $('#bDeshacer').disabled = !pila.length; $('#bRehacer').disabled = !pilaR.length; }

/* ---------- avisos y menús (dentro del panel, para heredar su piel) ---------- */
let tToast;
function toast(msg, accion) {
  $$('.dx-toast').forEach(x => x.remove()); clearTimeout(tToast);
  const d = document.createElement('div'); d.className = 'dx-toast'; d.setAttribute('role', 'status'); d.innerHTML = `<span>${esc(msg)}</span>${accion ? `<button>${esc(accion.txt)}</button>` : ''}`;
  if (accion) d.querySelector('button').onclick = () => { d.remove(); accion.fn(); };
  if (esMovil()) d.style.bottom = 'calc(130px + env(safe-area-inset-bottom))';
  R.appendChild(d); tToast = setTimeout(() => d.remove(), accion ? 6000 : 3200);
}
function cierraPop() { if (R) $$('.pop,.pop-fondo').forEach(x => x.remove()); }
const ptDe = ev => ev ? [ev.clientX != null ? ev.clientX : ev[0], ev.clientY != null ? ev.clientY : ev[1]] : [innerWidth / 2, innerHeight / 2];
function pop(ev, html, bind) {
  cierraPop();
  const d = document.createElement('div'); d.className = 'pop' + (esMovil() ? ' hoja' : ''); d.setAttribute('role', 'dialog');
  d.innerHTML = `<button class="pop-x" aria-label="Cerrar">×</button>${html}`;
  if (esMovil()) { const f = document.createElement('div'); f.className = 'pop-fondo'; f.onclick = cierraPop; R.appendChild(f); }
  R.appendChild(d);
  if (!esMovil()) { const [x, y] = ptDe(ev), w = d.offsetWidth, h = d.offsetHeight; d.style.left = clamp(x + 14, 8, innerWidth - w - 8) + 'px'; d.style.top = clamp(y - 24, 8, innerHeight - h - 8) + 'px'; }
  d.querySelector('.pop-x').onclick = cierraPop;
  if (bind) bind(d);
  return d;
}
// un menú con acciones y un campo para preguntar a la IA desde ese punto
function menu(ev, titulo, sub, acciones, base, ctx) {
  const html = `<b>${esc(titulo)}</b>${sub ? `<p>${esc(sub)}</p>` : ''}<div class="pop-acc">${acciones.map((a, i) => `<button data-a="${i}" class="${a.cls || ''}">${a.etq ? `<i>${esc(a.etq)}</i>` : ''}${esc(a.txt)}</button>`).join('')}</div>${base === false ? '' : `<form class="pop-f"><input type="text" placeholder="${esc(base ? 'Tu pregunta sobre ' + base + '…' : 'Tu pregunta…')}" aria-label="Tu pregunta"><button class="b dark">Preguntar</button></form>`}`;
  return pop(ev, html, d => {
    d.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const a = acciones[+b.dataset.a]; if (!a.queda) cierraPop(); a.fn(); });
    const f = d.querySelector('form'); if (f) f.onsubmit = e => { e.preventDefault(); const q = f.querySelector('input').value.trim(); if (!q) return; cierraPop(); preguntaTema(base && !sinAc(q).includes(sinAc(base).slice(1, 12)) ? `${q} (sobre ${base})` : q, ctx); };
  });
}
const ask = (etq, txt, q, ctx, cls) => ({ etq, txt, cls, fn: () => preguntaTema(q, ctx) });
document.addEventListener('mousedown', e => { if (R && !esMovil() && $('.pop') && !e.target.closest('.pop')) cierraPop(); }, true);

/* =====================================================================
   CONEXIONES
   ===================================================================== */
const cam = { x: 0, y: 0, k: 1 };
let foco = null, relacionando = null, herramienta = 'mover', busca = '', buscaI = 0, renombrando = null, editando = null;
const sel = new Set(), filtro = { secs: new Set(), marca: 'todo' }, dim = {}, els = new Map();
let anim = null; // arista que se está dibujando
let lineaViva = null, temp = null; // relación a medias

const oculto = id => T.grupos.some(g => g.plegado && (g.miembros || []).includes(id));
const vis = id => { const g = T.grupos.find(g => g.plegado && (g.miembros || []).includes(id)); return g ? 'g:' + g.id : id; };
function huecos() { return secs().filter(([k]) => !T.bloques.some(b => b.sec === k)).map(([k, n, q]) => ({ id: 'hueco:' + k, k, n, q })); }
function posDe(id) {
  if (id.startsWith('g:')) { const g = grupo(id.slice(2)); return g ? [g.x + 130, g.y + 46] : null; }
  const n = nota(id); if (n) return [n.x, n.y];
  return T.pos[id] || null;
}
function ponPos(id, x, y) {
  if (id.startsWith('g:')) { const g = grupo(id.slice(2)); if (!g) return; const [ox, oy] = posDe(id), dx = x - ox, dy = y - oy; g.x += dx; g.y += dy; (g.miembros || []).forEach(m => { const p = posDe(m); if (p) ponPos(m, p[0] + dx, p[1] + dy); }); return; }
  const n = nota(id); if (n) { n.x = x; n.y = y; return; }
  T.pos[id] = [x, y];
}
function visibles() { // todo lo que está en el lienzo
  const out = [];
  T.bloques.forEach(b => { if (!oculto(b.id)) out.push(b.id); });
  huecos().forEach(h => { if (!oculto(h.id)) out.push(h.id); });
  T.notas.forEach(n => { if (!oculto(n.id)) out.push(n.id); });
  T.grupos.forEach(g => { if (g.plegado) out.push('g:' + g.id); });
  return out;
}
const tam = id => dim[id] || (pieza(id) ? [250, pieza(id).foto ? 230 : 120] : id.startsWith('hueco:') ? [236, 150] : [200, 90]);

/* ---------- colocación automática (con animación) ---------- */
function layApartado() {
  const out = {}, colW = 380;
  secs().forEach(([k], i) => {
    const x = i * colW; let y = 0;
    const bs = T.bloques.filter(b => b.sec === k);
    if (!bs.length) out['hueco:' + k] = [x, 75];
    bs.forEach(b => { const h = tam(b.id)[1]; out[b.id] = [x, y + h / 2]; y += h + 70; });
  });
  return out;
}
function layFecha() {
  const out = {}, bs = T.bloques.slice().sort((a, b) => (okF(a.fecha) ? a.fecha : '9999').localeCompare(okF(b.fecha) ? b.fecha : '9999'));
  bs.forEach((b, i) => { out[b.id] = [i * 300, secIdx(b.sec) * 270]; });
  huecos().forEach(h => { out[h.id] = [bs.length * 300, secIdx(h.k) * 270]; });
  return out;
}
function cadenaDe() { const c = (T.causa && T.causa.cadena) || (T.analisis && T.analisis.cadena) || []; return c.filter(id => pieza(id) || nota(id)); }
function layCausa() {
  const out = {}, cad = cadenaDe(), ramas = (T.causa && T.causa.ramas) || {};
  cad.forEach((id, i) => { out[id] = [i * 300, 0]; (ramas[id] || []).forEach((r, j) => { out[r] = [i * 300 - 40 + j * 30, -290 - j * 40]; }); });
  const resto = T.bloques.map(b => b.id).filter(id => !(id in out)).concat(huecos().map(h => h.id));
  resto.forEach((id, i) => { out[id] = [i * 280, 330]; });
  return out;
}
function animaA(dest, ms = 560, fin) {
  const ids = Object.keys(dest).filter(id => posDe(id)), ini = {}; ids.forEach(id => ini[id] = posDe(id).slice());
  const t0 = performance.now();
  const f = now => {
    const p = Math.min(1, (now - t0) / ms), e = suave(p);
    ids.forEach(id => ponPos(id, ini[id][0] + (dest[id][0] - ini[id][0]) * e, ini[id][1] + (dest[id][1] - ini[id][1]) * e));
    mueveEls(); pintaAristas();
    if (p < 1) requestAnimationFrame(f); else { guarda(); cxPinta(); fin && fin(); }
  };
  requestAnimationFrame(f);
}
function ordena(modo) {
  paso(); sel.clear(); foco = null; cierraFicha();
  // las zonas no se recolocan solas: se pliegan las que hubiera abiertas para que no queden huecas
  const dest = modo === 'fecha' ? layFecha() : modo === 'causa' ? layCausa() : layApartado();
  animaA(dest, 620, () => { encaja(null, true); if (modo === 'apartado') toast('Ordenado por apartado.', { txt: 'Convertir columnas en zonas', fn: columnasAZonas }); else toast(modo === 'fecha' ? 'Ordenado por fecha: cada fila es un apartado.' : 'Ordenado de causa a efecto. Lo que no está en la cadena, abajo.'); });
}
function columnasAZonas() {
  paso();
  secs().forEach(([k, n], i) => {
    const ids = T.bloques.filter(b => b.sec === k).map(b => b.id); if (!ids.length) return;
    const bb = caja(ids); T.grupos.push({ id: nid('g'), nombre: n, x: bb.x0 - 24, y: bb.y0 - 40, w: bb.x1 - bb.x0 + 48, h: bb.y1 - bb.y0 + 64, color: i % 5, plegado: false });
  });
  guarda(); cxPinta(); toast('Cada apartado es ahora una zona. Renómbralas a tu manera.');
}
function asegurarPos() {
  const falta = T.bloques.some(b => !T.pos[b.id]) || huecos().some(h => !T.pos[h.id]);
  if (!falta) return;
  const L = layApartado(), vacio = !Object.keys(T.pos).length;
  Object.keys(L).forEach(id => { if (!T.pos[id]) T.pos[id] = vacio ? L[id] : sitioLibre(L[id]); });
}
function sitioLibre(p, evita) { // busca un hueco cerca de p sin pisar nada
  const ocupa = visibles().filter(id => id !== evita).map(id => { const q = posDe(id), s = tam(id); return q ? [q[0] - s[0] / 2 - 20, q[1] - s[1] / 2 - 20, q[0] + s[0] / 2 + 20, q[1] + s[1] / 2 + 20] : null; }).filter(Boolean);
  const libre = (x, y) => !ocupa.some(r => x + 128 > r[0] && x - 128 < r[2] && y + 100 > r[1] && y - 100 < r[3]);
  for (let r = 0; r < 8; r++) for (let a = 0; a < 8; a++) { const ang = a * Math.PI / 4, x = p[0] + Math.cos(ang) * r * 140, y = p[1] + Math.sin(ang) * r * 120; if (libre(x, y)) return [x, y]; }
  return [p[0] + 300, p[1]];
}

/* ---------- cámara ---------- */
let vuelo = null;
function aplicaCam() {
  const L = $('#cxL'); $('#mundo').style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.k})`;
  const lejos = cam.k < .52, cerca = cam.k >= 1.15;
  const cambia = L.classList.contains('lejos') !== lejos || L.classList.contains('cerca') !== cerca;
  L.classList.toggle('lejos', lejos); L.classList.toggle('cerca', cerca);
  L.style.setProperty('--inv', Math.min(2.3, 1 / cam.k).toFixed(3));
  const g = 26 * cam.k * (cam.k < .5 ? 2 : 1); L.style.backgroundSize = `${g}px ${g}px`; L.style.backgroundPosition = `${cam.x}px ${cam.y}px`;
  $('#pct').textContent = Math.round(cam.k * 100) + ' %';
  if (cambia) { medir(); }
  pideAristas(); pideMini();
}
let rafA = 0, rafM = 0;
const pideAristas = () => { if (!rafA) rafA = requestAnimationFrame(() => { rafA = 0; pintaAristas(); }); };
const pideMini = () => { if (!rafM) rafM = requestAnimationFrame(() => { rafM = 0; mini(); }); };
function zoomEn(f, sx, sy) { const k = clamp(cam.k * f, .15, 3); cam.x = sx - (sx - cam.x) * k / cam.k; cam.y = sy - (sy - cam.y) * k / cam.k; cam.k = k; aplicaCam(); }
function vuela(dest, ms = 480) {
  if (vuelo) cancelAnimationFrame(vuelo);
  const a = { x: cam.x, y: cam.y, k: cam.k }, t0 = performance.now();
  const f = now => { const p = Math.min(1, (now - t0) / ms), e = suave(p); cam.x = a.x + (dest.x - a.x) * e; cam.y = a.y + (dest.y - a.y) * e; cam.k = a.k + (dest.k - a.k) * e; aplicaCam(); vuelo = p < 1 ? requestAnimationFrame(f) : null; };
  vuelo = requestAnimationFrame(f);
}
function caja(ids) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  ids.forEach(id => { const p = posDe(id); if (!p) return; const [w, h] = tam(id); x0 = Math.min(x0, p[0] - w / 2); y0 = Math.min(y0, p[1] - h / 2); x1 = Math.max(x1, p[0] + w / 2); y1 = Math.max(y1, p[1] + h / 2); });
  return { x0, y0, x1, y1 };
}
function zonaUtil() { // la parte del lienzo que no tapan la ficha ni las barras
  const L = $('#cxL'), W = L.clientWidth, H = L.clientHeight, fi = !$('#ficha').hidden;
  if (esMovil()) return { x: 0, y: 0, w: W, h: H - (fi ? H * .6 : 130) };
  return { x: 70, y: 10, w: W - 70 - (fi ? 390 : 20), h: H - 90 };
}
function encaja(ids, animar) {
  ids = ids && ids.length ? ids : visibles(); if (!ids.length) return;
  const b = caja(ids), Z = zonaUtil();
  const gs = T.grupos.filter(g => !g.plegado); if (!arguments[0]) gs.forEach(g => { b.x0 = Math.min(b.x0, g.x); b.y0 = Math.min(b.y0, g.y - 20); b.x1 = Math.max(b.x1, g.x + g.w); b.y1 = Math.max(b.y1, g.y + g.h); });
  const pad = 40, kf = Math.min(Z.w / (b.x1 - b.x0 + pad * 2), Z.h / (b.y1 - b.y0 + pad * 2)), kMin = esMovil() ? .45 : .52, k = clamp(kf, kMin, 1.25);
  // si no cabe todo legible, se empieza por la izquierda (el orden de lectura) en vez de encoger hasta no leer nada
  const d = { k, x: kf < kMin ? Z.x + 16 - (b.x0 - pad / 2) * k : Z.x + Z.w / 2 - (b.x0 + b.x1) / 2 * k, y: Z.y + Z.h / 2 - (b.y0 + b.y1) / 2 * k };
  if (animar) vuela(d); else { Object.assign(cam, d); aplicaCam(); }
}
function centraEn(id, k) {
  const p = posDe(id); if (!p) return; const Z = zonaUtil(); k = k || clamp(Math.max(cam.k, .95), .95, 1.3);
  vuela({ k, x: Z.x + Z.w / 2 - p[0] * k, y: Z.y + Z.h / 2 - p[1] * k }, 520);
}
const rectL = () => $('#cxL').getBoundingClientRect();
function aMundo(cx, cy) { const r = rectL(); return [(cx - r.left - cam.x) / cam.k, (cy - r.top - cam.y) / cam.k]; }
function aPantalla(wx, wy) { const r = rectL(); return [r.left + cam.x + wx * cam.k, r.top + cam.y + wy * cam.k]; }

/* ---------- pintar piezas, notas, huecos y zonas ---------- */
function piezaHTML(b) {
  const pie = [b.fecha && okF(b.fecha) ? fCorta(b.fecha) : '', (b.fuentes && b.fuentes[0] && (b.fuentes[0].t || b.fuentes[0][0])) || ''].filter(Boolean).join(' · ');
  return `${b.foto && fotoURL(b.foto) ? `<div class="pz-foto">${fotoImg(b.foto)}</div>` : ''}<div class="pz-in"><span class="pz-sec"><i></i>${esc(secNom(b.sec))}</span><b class="pz-t"><span>${esc(b.titulo)}</span></b><p class="pz-tx">${esc(b.texto)}</p>${pie ? `<span class="pz-pie">${esc(pie)}</span>` : ''}</div><span class="pz-marca" aria-hidden="true">${b.marca === 'imp' ? '★' : b.marca === 'duda' ? '?' : b.marca === 'desc' ? '×' : ''}</span><span class="asa" data-asa="${b.id}" title="Arrastra para relacionar"></span>`;
}
function notaHTML(n) {
  const de = n.tipo === 'recorte' ? 'Recorte · ' + (n.fuente || 'bolsillo') : n.tipo === 'eslabon' ? 'Eslabón por investigar' : 'Tu nota';
  return `<span class="nt-de">${esc(de)}</span><p class="nt-tx"${editando === n.id ? ' contenteditable="true"' : ''}>${esc(n.txt)}</p><span class="asa" data-asa="${n.id}" title="Arrastra para unirla"></span>`;
}
function cxPinta() {
  if (vista !== 'cx' || !activo()) return;
  asegurarPos();
  const cap = $('#cxItems'), vivos = new Set();
  const pon = (id, cls, html, p, extra) => {
    vivos.add(id); let el = els.get(id);
    if (!el) { el = document.createElement('div'); el.dataset.it = id; cap.appendChild(el); els.set(id, el); el._sig = ''; }
    const sig = cls + '|' + html;
    if (el._sig !== sig) { if (editando && id === editando && el._sig) { /* no pisar lo que se escribe */ } else { el.className = 'it ' + cls; el.innerHTML = html; el._sig = sig; } }
    el.style.left = p[0] + 'px'; el.style.top = p[1] + 'px'; if (extra) extra(el);
  };
  T.bloques.forEach(b => { if (oculto(b.id)) return; pon(b.id, `pz${b.foto && fotoURL(b.foto) ? ' cf' : ''}${b.marca ? ' m-' + b.marca : ''}`, piezaHTML(b), posDe(b.id), el => el.style.setProperty('--c', colSec(b.sec))); });
  huecos().forEach(h => { if (oculto(h.id)) return; pon(h.id, 'dx-hueco', `<span>Apartado vacío</span><b>${esc(h.n)}</b><p>${esc(h.q)}</p><em>Investigar</em>`, posDe(h.id)); });
  T.notas.forEach(n => { if (oculto(n.id)) return; pon(n.id, `dx-nota t-${n.tipo || 'nota'}`, notaHTML(n), [n.x, n.y]); });
  T.grupos.forEach(g => { if (!g.plegado) return; const ms = (g.miembros || []); const fotos = ms.map(pieza).filter(b => b && b.foto && fotoURL(b.foto)).slice(0, 4).map(b => fotoImg(b.foto)).join('');
    pon('g:' + g.id, `gplegado gc${g.color || 0}`, `<b>${esc(g.nombre)}</b><span>Zona plegada · ${ms.length} ${ms.length === 1 ? 'elemento' : 'elementos'} · toca para abrir</span>${fotos ? `<div class="gp-fotos">${fotos}</div>` : ''}`, posDe('g:' + g.id)); });
  els.forEach((el, id) => { if (!vivos.has(id)) { el.remove(); els.delete(id); } });
  pintaGrupos(); medir(); estados(); pintaAristas(); mini(); selbar(); sigue(); herr(); cargaFotos();
}
function mueveEls() { els.forEach((el, id) => { const p = posDe(id); if (p) { el.style.left = p[0] + 'px'; el.style.top = p[1] + 'px'; } }); pintaGrupos(); }
function medir() { els.forEach((el, id) => { dim[id] = [el.offsetWidth, el.offsetHeight]; }); }
function pintaGrupos() {
  if (renombrando) return;
  $('#cxGrupos').innerHTML = T.grupos.filter(g => !g.plegado).map(g => {
    const n = dentroDe(g).length;
    return `<div class="dx-grupo gc${g.color || 0}${foco && !dentroDe(g).includes(foco) ? ' atenuado' : ''}" data-g="${g.id}" style="left:${g.x}px;top:${g.y}px;width:${g.w}px;height:${g.h}px"><div class="g-cab" data-gcab="${g.id}"><b class="g-nom">${esc(g.nombre)}</b><span class="g-n">${n}</span><button class="g-b" data-gpleg="${g.id}" title="Plegar zona" aria-label="Plegar zona">▴</button><button class="g-b" data-gmenu="${g.id}" title="Opciones de la zona" aria-label="Opciones de la zona">⋯</button></div><span class="g-res" data-gres="${g.id}" title="Cambiar tamaño"></span></div>`;
  }).join('');
}
function dentroDe(g) { return visibles().filter(id => { if (id === 'g:' + g.id) return false; const p = posDe(id); return p && p[0] > g.x && p[0] < g.x + g.w && p[1] > g.y && p[1] < g.y + g.h; }); }

/* ---------- relaciones: confirmadas, propuestas por la IA y uniones de notas ---------- */
function aristas() {
  const out = [];
  T.bloques.forEach(b => (b.rel || []).forEach(r => { if (pieza(r.con)) out.push({ key: `c:${b.id}>${r.con}`, a: b.id, b: r.con, tipo: r.tipo, porque: r.porque, clase: 'conf' }); }));
  const hay = (a, b) => out.some(x => (x.a === a && x.b === b) || (x.a === b && x.b === a));
  ((T.analisis && T.analisis.relaciones) || []).forEach(r => { if (pieza(r.a) && pieza(r.b) && !hay(r.a, r.b) && !T.rechazadas.includes(r.a + '>' + r.b)) out.push({ key: `p:${r.a}>${r.b}`, a: r.a, b: r.b, tipo: r.tipo, porque: r.porque, clase: 'prop' }); });
  T.notas.forEach(n => (n.entre || []).forEach(id => { if (pieza(id) || nota(id)) out.push({ key: `n:${n.id}>${id}`, a: n.id, b: id, tipo: 'nota', clase: 'nota' }); }));
  return out;
}
const aristaDe = key => aristas().find(a => a.key === key);
function vecinas(id) { const s = new Set(); aristas().forEach(r => { const a = vis(r.a), b = vis(r.b); if (a === id) s.add(b); if (b === id) s.add(a); }); return s; }
function borde(c, s, hacia, pad = 7) { const dx = hacia[0] - c[0], dy = hacia[1] - c[1]; if (!dx && !dy) return c; const f = Math.min((s[0] / 2 + pad) / Math.abs(dx || 1e-9), (s[1] / 2 + pad) / Math.abs(dy || 1e-9)); return [c[0] + dx * f, c[1] + dy * f]; }
function geo(a, b) { // curva suave entre dos elementos
  const pa = posDe(a), pb = posDe(b); if (!pa || !pb) return null;
  const mx = (pa[0] + pb[0]) / 2, my = (pa[1] + pb[1]) / 2, dx = pb[0] - pa[0], dy = pb[1] - pa[1], L = Math.hypot(dx, dy) || 1;
  const q = [mx - dy / L * L * .09, my + dx / L * L * .09];
  const p1 = borde(pa, tam(a), q), p2 = borde(pb, tam(b), q, 9);
  const m = [(p1[0] + 2 * q[0] + p2[0]) / 4, (p1[1] + 2 * q[1] + p2[1]) / 4];
  return { p1, p2, q, m };
}
function largo(g) { let l = 0, prev = g.p1; for (let i = 1; i <= 16; i++) { const t = i / 16, x = (1 - t) * (1 - t) * g.p1[0] + 2 * (1 - t) * t * g.q[0] + t * t * g.p2[0], y = (1 - t) * (1 - t) * g.p1[1] + 2 * (1 - t) * t * g.q[1] + t * t * g.p2[1]; l += Math.hypot(x - prev[0], y - prev[1]); prev = [x, y]; } return l; }
// la etiqueta de una relación busca un punto de la curva que no tape ninguna pieza
let etqPuestas = [];
function sitioEtq(g, w, a, b) {
  const cajas = etqPuestas.concat(visibles().filter(id => id !== a && id !== b).map(id => { const p = posDe(id), s = tam(id); return p ? [p[0] - s[0] / 2, p[1] - s[1] / 2, p[0] + s[0] / 2, p[1] + s[1] / 2] : null; }).filter(Boolean));
  const pon = (x, y) => { etqPuestas.push([x - w / 2, y - 13, x + w / 2, y + 13]); return [x, y]; };
  const en = t => [(1 - t) * (1 - t) * g.p1[0] + 2 * (1 - t) * t * g.q[0] + t * t * g.p2[0], (1 - t) * (1 - t) * g.p1[1] + 2 * (1 - t) * t * g.q[1] + t * t * g.p2[1]];
  for (const t of [.5, .42, .58, .34, .66, .26, .74, .18, .82]) { const [x, y] = en(t); if (!cajas.some(c => x + w / 2 > c[0] && x - w / 2 < c[2] && y + 13 > c[1] && y - 13 < c[3])) return pon(x, y); }
  return pon(...en(.5));
}
function pintaAristas() {
  if (vista !== 'cx' || !T || !activo()) return;
  const s = 1 / cam.k, vec = foco ? vecinas(foco) : null; etqPuestas = [];
  let svg = '', etq = '';
  const hechas = new Set();
  aristas().forEach(r => {
    const a = vis(r.a), b = vis(r.b); if (a === b) return; const dk = [a, b].sort().join('|') + r.clase; if (a !== r.a || b !== r.b) { if (hechas.has(dk)) return; hechas.add(dk); }
    const g = geo(a, b); if (!g) return;
    const on = foco && (a === foco || b === foco), off = foco && !on, filt = !pasaFiltro(r.a) || !pasaFiltro(r.b);
    const w = (r.tipo === 'consecuencia' ? 2.6 : r.clase === 'prop' ? 1.5 : 1.8) * s * (on ? 1.35 : 1);
    const dash = r.clase === 'prop' ? `${6 * s} ${5 * s}` : r.clase === 'nota' ? `${.1 * s} ${5 * s}` : r.tipo === 'amplia' ? `${.1 * s} ${4.5 * s}` : r.tipo === 'ejemplo' ? `${8 * s} ${5 * s}` : '';
    let estilo = `stroke-width:${w}px;${dash ? `stroke-dasharray:${dash};` : ''}`;
    if (anim && anim.key === r.key) { const L = largo(g), p = Math.min(1, (performance.now() - anim.t0) / 650); estilo = `stroke-width:${w * 1.4}px;stroke-dasharray:${L * suave(p)} ${L};`; }
    const d = `M${g.p1[0].toFixed(1)},${g.p1[1].toFixed(1)} Q${g.q[0].toFixed(1)},${g.q[1].toFixed(1)} ${g.p2[0].toFixed(1)},${g.p2[1].toFixed(1)}`;
    let punta = '';
    if (r.clase !== 'nota') { const ang = Math.atan2(g.p2[1] - g.q[1], g.p2[0] - g.q[0]), L = 11 * s, A = 5 * s, bx = g.p2[0] - Math.cos(ang) * L, by = g.p2[1] - Math.sin(ang) * L; punta = `<polygon class="punta" points="${g.p2[0]},${g.p2[1]} ${bx - Math.sin(ang) * A},${by + Math.cos(ang) * A} ${bx + Math.sin(ang) * A},${by - Math.cos(ang) * A}"/>`; }
    svg += `<g class="${r.clase} t-${r.tipo}${off || filt ? ' off' : ''}${on ? ' on' : ''}" data-arista="${r.key}"><path class="hit" d="${d}" style="stroke-width:${16 * s}px"/>${r.clase !== 'nota' ? `<path class="gl" d="${d}" style="stroke-width:${w * 4.5}px"/>` : ''}<path class="ar" d="${d}" style="${estilo}"/>${punta}</g>`;
    if (r.clase !== 'nota') { const txt = r.clase === 'prop' ? REL[r.tipo] + '??' : REL[r.tipo] || ''; g.m = sitioEtq(g, txt.length * 7.4 + 26, a, b); }
    if (r.clase !== 'nota') etq += `<div class="dx-etq ${r.clase} t-${r.tipo}${off || filt ? ' off' : ''}${on ? ' on' : ''}" data-arista="${r.key}" style="left:${g.m[0]}px;top:${g.m[1]}px">${r.clase === 'prop' ? `¿${esc(REL[r.tipo])}?<b>✓</b>` : esc(REL[r.tipo] || r.tipo)}</div>`;
  });
  // la línea que se dibuja al relacionar
  if (lineaViva) {
    const pa = posDe(lineaViva.desde), p1 = borde(pa, tam(lineaViva.desde), lineaViva.hasta), p2 = lineaViva.hasta;
    svg += `<path class="viva" d="M${p1[0]},${p1[1]} L${p2[0]},${p2[1]}" style="stroke-width:${3 * s}px;stroke-dasharray:${9 * s} ${6 * s}"/><circle class="viva-p" cx="${p2[0]}" cy="${p2[1]}" r="${7 * s}"/>`;
  }
  if (temp) { const g = geo(temp.a, temp.b); if (g) svg += `<path class="viva" d="M${g.p1[0]},${g.p1[1]} Q${g.q[0]},${g.q[1]} ${g.p2[0]},${g.p2[1]}" style="stroke-width:${3 * s}px"/>`; }
  $('#cxSvg').innerHTML = svg; $('#cxEtq').innerHTML = etq;
}
function dibujaArista(key) { anim = { key, t0: performance.now() }; const f = () => { pintaAristas(); if (performance.now() - anim.t0 < 700) requestAnimationFrame(f); else { anim = null; pintaAristas(); } }; requestAnimationFrame(f); }

/* ---------- estados: foco, selección, filtros, búsqueda ---------- */
function pasaFiltro(id) {
  const b = pieza(id); if (!b) return !filtro.secs.size && filtro.marca === 'todo';
  if (filtro.secs.size && !filtro.secs.has(b.sec)) return false;
  if (filtro.marca === 'imp') return b.marca === 'imp';
  if (filtro.marca === 'duda') return b.marca === 'duda';
  if (filtro.marca === 'nodesc') return b.marca !== 'desc';
  return true;
}
const coincide = id => { const q = sinAc(busca); if (!q) return true; const b = pieza(id), n = nota(id); return sinAc(b ? b.titulo + ' ' + b.texto : n ? n.txt : tituloDe(id)).includes(q); };
function estados() {
  const vec = foco ? vecinas(foco) : null;
  els.forEach((el, id) => {
    const c = el.classList;
    c.toggle('sel', sel.has(id)); c.toggle('foco', foco === id); c.toggle('vecina', !!vec && vec.has(id)); c.toggle('atenuado', !!foco && id !== foco && !vec.has(id));
    c.toggle('filtrado', !pasaFiltro(id)); c.toggle('coincide', !!busca && coincide(id)); c.toggle('nocoincide', !!busca && !coincide(id)); c.toggle('origen', relacionando === id);
  });
}

/* ---------- gestos: ratón, rueda, trackpad y táctil (un dedo arrastra, dos pellizcan) ---------- */
// Reutilizable: h = {down(p) → estado | null, start, move, up, tap, largo, cancel, pinch(f, cx, cy, dx, dy), wheel(e)}
function gestos(el, h) {
  let st = null, pin = null, supr = false, gs = 1;
  const P = (x, y, t, e) => ({ x, y, t, shift: e.shiftKey || e.metaKey, touch: !!e.touches, e });
  const mov = (x, y, e) => {
    const s = st; s.x = x; s.y = y;
    if (!s.movido) { if (Math.hypot(x - s.x0, y - s.y0) < (s.touch ? 8 : 4)) return; if (s.espera) { st = null; clearTimeout(s.largoT); return 'suelta'; } s.movido = true; clearTimeout(s.largoT); h.start && h.start(s, P(x, y, e.target, e)); }
    h.move && h.move(s, P(x, y, e.target, e));
  };
  const fin = (x, y, e) => { const s = st; st = null; clearTimeout(s.largoT); if (s.movido) { supr = true; setTimeout(() => supr = false, 60); h.up && h.up(s, P(x, y, e.target, e)); } else if (!s.largoHecho) h.tap && h.tap(s, P(x, y, e.target, e)); };
  const arranca = (s, x, y, touch) => { s.x0 = s.x = x; s.y0 = s.y = y; s.movido = false; s.touch = touch; if (h.largo || s.espera) s.largoT = setTimeout(() => { if (st === s && !s.movido) { s.largoHecho = !s.espera; s.espera = false; h.largo && h.largo(s); } }, s.espera ? 380 : 470); };
  el.addEventListener('mousedown', e => { if (e.button !== 0 && e.button !== 1) return; if (h.ignora && h.ignora(e.target)) return; const s = h.down(P(e.clientX, e.clientY, e.target, e)); if (!s) return; if (e.button === 1) s.modo = 'pan'; s.espera = false; st = s; arranca(s, e.clientX, e.clientY, false); if (!e.target.closest('input,select,textarea')) e.preventDefault(); });
  addEventListener('mousemove', e => { if (st && !st.touch) mov(e.clientX, e.clientY, e); });
  addEventListener('mouseup', e => { if (st && !st.touch) fin(e.clientX, e.clientY, e); });
  el.addEventListener('touchstart', e => {
    if (h.ignora && h.ignora(e.target)) return;
    if (e.touches.length === 1) { const t = e.touches[0], s = h.down(P(t.clientX, t.clientY, e.target, e)); pin = null; if (!s) return; st = s; arranca(s, t.clientX, t.clientY, true); }
    else if (e.touches.length === 2 && h.pinch) { if (st) { h.cancel && h.cancel(st); clearTimeout(st.largoT); st = null; } e.preventDefault(); const [a, b] = e.touches; pin = { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1, cx: (a.clientX + b.clientX) / 2, cy: (a.clientY + b.clientY) / 2 }; }
  }, { passive: false });
  el.addEventListener('touchmove', e => {
    if (pin && e.touches.length >= 2) { e.preventDefault(); const [a, b] = e.touches, d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1, cx = (a.clientX + b.clientX) / 2, cy = (a.clientY + b.clientY) / 2; h.pinch(d / pin.d, cx, cy, cx - pin.cx, cy - pin.cy); pin = { d, cx, cy }; return; }
    if (st && e.touches.length === 1) { if (st.espera && !st.movido) { const t = e.touches[0]; if (mov(t.clientX, t.clientY, e) === 'suelta') return; return; } e.preventDefault(); const t = e.touches[0]; mov(t.clientX, t.clientY, e); }
  }, { passive: false });
  el.addEventListener('touchend', e => { if (pin) { if (e.touches.length < 2) pin = null; return; } if (st && !e.touches.length) { const t = e.changedTouches[0]; const s = st; fin(t.clientX, t.clientY, e); if (s.movido || s.largoHecho) e.preventDefault(); } });
  el.addEventListener('touchcancel', () => { if (st) { h.cancel && h.cancel(st); clearTimeout(st.largoT); } st = null; pin = null; });
  if (h.wheel) el.addEventListener('wheel', e => { e.preventDefault(); h.wheel(e); }, { passive: false });
  // Safari: cortar el zoom de página; en Mac, el pellizco del trackpad llega como gesture*
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(n => el.addEventListener(n, e => {
    e.preventDefault(); if (tactil || !h.pinch) return;
    if (n === 'gesturestart') gs = 1; else if (n === 'gesturechange') { h.pinch(e.scale / gs, e.clientX, e.clientY, 0, 0); gs = e.scale; }
  }, { passive: false }));
  el.addEventListener('click', e => { if (supr) { e.stopPropagation(); e.preventDefault(); supr = false; } }, true);
}
const esRaton = e => e.deltaMode === 1 || (e.deltaX === 0 && Math.abs(e.deltaY) >= 40 && Number.isInteger(e.deltaY));

let ultimoTap = { t: 0, id: null, x: 0, y: 0 };
function dobleTap(id, x, y) { const n = Date.now(), d = n - ultimoTap.t < 340 && ultimoTap.id === id && Math.hypot(x - ultimoTap.x, y - ultimoTap.y) < 30; ultimoTap = d ? { t: 0 } : { t: n, id, x, y }; return d; }

function gestosCx() {
  const L = $('#cxL');
  gestos(L, {
    ignora: t => !!t.closest('[contenteditable="true"],.g-ren'),
    down(p) {
      const t = p.t;
      if (t.closest('button')) return { modo: 'boton' };
      const asa = t.closest('[data-asa]'); if (asa) return { modo: 'rel', desde: asa.dataset.asa };
      const res = t.closest('[data-gres]'); if (res) return { modo: 'resize', g: grupo(res.dataset.gres) };
      const cab = t.closest('[data-gcab]'); if (cab) return { modo: 'grupo', g: grupo(cab.dataset.gcab) };
      const it = t.closest('[data-it]'); if (it) return { modo: 'item', id: it.dataset.it };
      if (p.shift || herramienta === 'lazo') return { modo: 'lazo', pts: [[p.x, p.y]], suma: p.shift };
      const ar = t.closest('[data-arista]'); if (ar) return { modo: 'arista', key: ar.dataset.arista };
      return { modo: 'pan', cam: { x: cam.x, y: cam.y } };
    },
    largo(s) {
      if (s.modo === 'item') { alternaSel(s.id); vibra(); }
      else if (s.modo === 'pan') { s.modo = 'lazo'; s.pts = [[s.x, s.y]]; s.trasLargo = true; s.largoHecho = false; vibra(); pintaLazo(s.pts, true); }
    },
    start(s, p) {
      if (vuelo) { cancelAnimationFrame(vuelo); vuelo = null; }
      if (s.modo === 'pan') { L.classList.add('arrastrando'); s.cam = { x: cam.x, y: cam.y }; }
      if (s.modo === 'item') {
        paso(); const ids = sel.has(s.id) && sel.size > 1 ? [...sel] : [s.id]; s.ini = new Map(ids.map(id => [id, posDe(id).slice()]));
        ids.forEach(id => els.get(id) && els.get(id).classList.add('levantada'));
      }
      if (s.modo === 'grupo') { paso(); s.miembros = dentroDe(s.g).map(id => [id, posDe(id).slice()]); s.gi = [s.g.x, s.g.y]; }
      if (s.modo === 'resize') { paso(); s.gi = [s.g.w, s.g.h]; }
      if (s.modo === 'rel') { lineaViva = { desde: s.desde, hasta: aMundo(p.x, p.y) }; foco = null; cierraFicha(); }
    },
    move(s, p) {
      const dx = (p.x - s.x0) / cam.k, dy = (p.y - s.y0) / cam.k;
      if (s.modo === 'pan') { cam.x = s.cam.x + p.x - s.x0; cam.y = s.cam.y + p.y - s.y0; aplicaCam(); }
      else if (s.modo === 'item') { s.ini.forEach((q, id) => ponPos(id, q[0] + dx, q[1] + dy)); mueveEls(); pideAristas(); bordeAuto(s, p); }
      else if (s.modo === 'grupo') { s.g.x = s.gi[0] + dx; s.g.y = s.gi[1] + dy; s.miembros.forEach(([id, q]) => ponPos(id, q[0] + dx, q[1] + dy)); mueveEls(); pideAristas(); }
      else if (s.modo === 'resize') { s.g.w = Math.max(240, s.gi[0] + dx); s.g.h = Math.max(140, s.gi[1] + dy); pintaGrupos(); }
      else if (s.modo === 'rel') {
        bordeAuto(s, p); lineaViva.hasta = aMundo(p.x, p.y);
        const bajo = document.elementFromPoint(p.x, p.y), it = bajo && bajo.closest('[data-it]'), id = it && it.dataset.it !== s.desde && !it.dataset.it.startsWith('hueco:') ? it.dataset.it : null;
        els.forEach((e, k) => e.classList.toggle('diana', k === id)); s.diana = id; pideAristas();
      }
      else if (s.modo === 'lazo') { s.pts.push([p.x, p.y]); pintaLazo(s.pts); }
    },
    up(s, p) {
      L.classList.remove('arrastrando');
      if (s.modo === 'item') { s.ini.forEach((q, id) => els.get(id) && els.get(id).classList.remove('levantada')); guarda(); cxPinta(); }
      else if (s.modo === 'grupo' || s.modo === 'resize') { guarda(); cxPinta(); }
      else if (s.modo === 'rel') { els.forEach(e => e.classList.remove('diana')); const w = aMundo(p.x, p.y); lineaViva = null; terminaRel(s.desde, s.diana, w, p); }
      else if (s.modo === 'lazo') { cierraLazo(s); }
    },
    tap(s, p) {
      if (s.modo === 'boton') return;
      if (s.modo === 'arista') return menuArista(p.e.changedTouches ? { clientX: p.x, clientY: p.y } : p.e, s.key);
      if (s.modo === 'grupo') { if (dobleTap('gc' + s.g.id, p.x, p.y)) renombra(s.g.id); return; }
      if (s.modo === 'item') return tapItem(s.id, p);
      if (s.modo === 'lazo' && s.trasLargo) { pintaLazo(null); return menuVacio({ clientX: p.x, clientY: p.y }, aMundo(p.x, p.y)); }
      if (s.modo === 'pan' || s.modo === 'lazo') {
        pintaLazo(null);
        if (dobleTap('vacio', p.x, p.y)) { const [x, y] = aMundo(p.x, p.y); return nuevaNota(x, y); }
        if (relacionando) { relacionando = null; modo(null); cxPinta(); return; }
        if (sel.size || foco) { sel.clear(); desenfoca(true); cxPinta(); }
      }
    },
    cancel(s) { if (s.modo === 'rel') { lineaViva = null; pideAristas(); } if (s.modo === 'lazo') pintaLazo(null); L.classList.remove('arrastrando'); },
    pinch(f, cx, cy, dx, dy) { const r = rectL(); cam.x += dx; cam.y += dy; zoomEn(f, cx - r.left, cy - r.top); },
    wheel(e) { const r = rectL(); if (e.ctrlKey || esRaton(e)) zoomEn(Math.exp(-e.deltaY * (e.ctrlKey ? .012 : .0016)), e.clientX - r.left, e.clientY - r.top); else { cam.x -= e.deltaX; cam.y -= e.deltaY; aplicaCam(); } }
  });
  L.addEventListener('contextmenu', e => { e.preventDefault(); if (tactil) return; const it = e.target.closest('[data-it]'); if (it) return tapItem(it.dataset.it, { x: e.clientX, y: e.clientY, e, menu: true }); menuVacio(e, aMundo(e.clientX, e.clientY)); });
  L.addEventListener('dblclick', e => { const it = e.target.closest('[data-it]'); if (it && nota(it.dataset.it)) editaNota(it.dataset.it); });
  $('#cxGrupos').addEventListener('click', e => { const p = e.target.closest('[data-gpleg]'), m = e.target.closest('[data-gmenu]'); if (p) plegar(p.dataset.gpleg); if (m) menuGrupo(e, m.dataset.gmenu); });
}
// al arrastrar una pieza hacia el borde, el lienzo se desplaza solo
function bordeAuto(s, p) { const r = rectL(), m = 40; let vx = 0, vy = 0; if (p.x < r.left + m) vx = 12; if (p.x > r.right - m) vx = -12; if (p.y < r.top + m) vy = 12; if (p.y > r.bottom - m) vy = -12; if (vx || vy) { cam.x += vx; cam.y += vy; s.x0 += vx; s.y0 += vy; aplicaCam(); } }
function tapItem(id, p) {
  const ev = { clientX: p.x, clientY: p.y };
  if (p.shift) { alternaSel(id); return; }
  if (relacionando) { if (id !== relacionando && !id.startsWith('hueco:')) terminaRel(relacionando, id, posDe(id), p); return; }
  if (id.startsWith('hueco:')) return menuHueco(ev, id.slice(6));
  if (id.startsWith('g:')) return plegar(id.slice(2));
  if (nota(id)) { if (dobleTap(id, p.x, p.y)) return editaNota(id); return enfoca(id); }
  enfoca(id);
}
function alternaSel(id) { if (sel.has(id)) sel.delete(id); else sel.add(id); if (foco) desenfoca(); estados(); selbar(); }
function pintaLazo(pts, pulso) {
  const s = $('#lazo'); if (!pts) { s.innerHTML = ''; return; } const r = rectL();
  s.innerHTML = pts.length > 1 ? `<path d="M${pts.map(q => (q[0] - r.left) + ',' + (q[1] - r.top)).join(' L')} Z"/>` : pulso ? `<circle cx="${pts[0][0] - r.left}" cy="${pts[0][1] - r.top}" r="22" fill="rgba(90,162,255,.25)" stroke="#5AA2FF" stroke-width="2"/>` : '';
}
function cierraLazo(s) {
  const poly = s.pts; pintaLazo(null); if (poly.length < 3) return;
  const dentro = (x, y) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  if (!s.suma) sel.clear();
  visibles().forEach(id => { const p = posDe(id); if (!p) return; const [x, y] = aPantalla(p[0], p[1]); if (dentro(x, y)) sel.add(id); });
  if (foco) desenfoca(); estados(); selbar();
  if (sel.size) toast(`${sel.size} ${sel.size === 1 ? 'elemento seleccionado' : 'elementos seleccionados'}. Muévelos juntos o agrúpalos en una zona.`);
  if (herramienta === 'lazo' && esMovil()) { herramienta = 'mover'; herr(); }
}

/* ---------- foco y ficha ---------- */
let camAntes = null;
function enfoca(id, sinVuelo) { if (!foco && !sinVuelo) camAntes = { x: cam.x, y: cam.y, k: cam.k }; foco = id; sel.clear(); relacionando = null; modo(null); cxPinta(); abreFicha(id); if (!sinVuelo) requestAnimationFrame(() => centraEn(id)); }
function desenfoca(volver) { foco = null; cierraFicha(); if (volver && camAntes && vista === 'cx') vuela(camAntes); camAntes = null; }
function cierraFicha() { const f = $('#ficha'); if (!f.hidden) { f.hidden = true; if (vista === 'cx') { estados(); pintaAristas(); pintaGrupos(); } sigue(); } if (vista === 'tx') txPinta(); }
function ideasDe(id) {
  const b = pieza(id), A = T.analisis || {}, out = [];
  (A.explorar || []).filter(e => e.a === id || e.b === id).forEach(e => out.push({ etq: 'Relaciona', q: e.q }));
  (A.faltan || []).filter(f => f.entre && f.entre.includes(id)).forEach(f => out.push({ etq: 'Falta', q: f.q }));
  if (b) { out.push({ etq: 'Profundiza', q: 'Profundiza en: ' + b.titulo }); out.push({ etq: 'Contrasta', q: `¿Hay otra versión o datos que contradigan «${b.titulo}»?` }); }
  return out;
}
function abreFicha(id) {
  const F = $('#ficha'), b = pieza(id), n = nota(id);
  if (!b && !n) return;
  if (b) {
    const rels = aristas().filter(r => (r.a === id || r.b === id) && r.clase !== 'nota');
    const relH = rels.filter(r => r.clase === 'conf').map(r => { const otro = r.a === id ? r.b : r.a, frase = r.a === id ? REL[r.tipo] : `«${corto(tituloDe(r.a), 28)}» ${REL[r.tipo]} esta`; return r.a === id ? `<button data-ir="${otro}" class="t-${r.tipo}"><i>${esc(REL[r.tipo])}</i>«${esc(tituloDe(otro))}»</button>` : `<button data-ir="${otro}" class="t-${r.tipo}">«${esc(tituloDe(otro))}» <i>${esc(REL[r.tipo])} esta</i></button>`; }).join('');
    const propH = rels.filter(r => r.clase === 'prop').map(r => `<div class="fi-prop"><span>La IA cree que «${esc(corto(tituloDe(r.a), 30))}» <b>${esc(REL[r.tipo])}</b> «${esc(corto(tituloDe(r.b), 30))}»</span><button data-acepta="${r.key}">Sí</button><button data-rechaza="${r.key}">No</button></div>`).join('');
    const notasH = T.notas.filter(x => (x.entre || []).includes(id)).map(x => `<button data-ir="${x.id}"><i>nota</i>${esc(corto(x.txt || 'Nota', 60))}</button>`).join('');
    F.innerHTML = `<button class="fi-x" aria-label="Cerrar">×</button>${b.foto && fotoURL(b.foto) ? `<div class="fi-foto">${fotoImg(b.foto)}</div>` : ''}<div class="fi-in" style="--c:${colSec(b.sec)}">
<div class="fi-meta"><i></i><select data-fsec aria-label="Apartado">${secs().map(([k, nn]) => `<option value="${k}"${k === b.sec ? ' selected' : ''}>${esc(nn)}</option>`).join('')}</select>${b.fecha && okF(b.fecha) ? `<span>${fLarga(b.fecha)}</span>` : '<span>Sin fecha</span>'}</div>
<h2>${esc(b.titulo)}</h2><p class="fi-tx">${esc(b.texto)}</p>
<div class="fi-marcas" role="group" aria-label="Marcar">${[['imp', '★ Importante'], ['duda', '? Dudosa'], ['desc', 'Descartada']].map(([m, t]) => `<button data-marca="${m}" aria-pressed="${b.marca === m}">${t}</button>`).join('')}</div>
<h3>Se relaciona con</h3><div class="fi-rel">${relH || notasH ? relH + notasH : '<span style="font-size:13.5px;color:var(--grey)">Aún con nada. Arrastra su asa hasta otra pieza.</span>'}${propH}</div>
<div class="fi-acc"><button class="b" data-relaciona>Relacionar con otra…</button><button class="b" data-nnota>Nota unida</button></div>
<h3>Sigue por aquí</h3><div class="fi-preg">${ideasDe(id).slice(0, 4).map(x => `<button class="chip" data-q="${esc(x.q)}"><i>${esc(x.etq)}</i>${esc(x.q)}</button>`).join('')}</div>
${(b.fuentes || []).length ? `<p class="fi-fuentes">Fuentes: ${b.fuentes.map(f => `<a href="${esc(f.u || f[1])}" target="_blank" rel="noopener">${esc(f.t || f[0])}</a>`).join(', ')}</p>` : ''}</div>`;
    F.querySelector('[data-fsec]').onchange = e => { paso(); b.sec = e.target.value; guarda(); repinta(); abreFicha(id); };
    F.querySelectorAll('[data-marca]').forEach(x => x.onclick = () => { marca([id], x.dataset.marca); abreFicha(id); });
    F.querySelectorAll('[data-ir]').forEach(x => x.onclick = () => { if (vista === 'cx') enfoca(x.dataset.ir); });
    F.querySelectorAll('[data-acepta]').forEach(x => x.onclick = () => { aceptaProp(x.dataset.acepta); abreFicha(id); });
    F.querySelectorAll('[data-rechaza]').forEach(x => x.onclick = () => { rechazaProp(x.dataset.rechaza); abreFicha(id); });
    F.querySelector('[data-relaciona]').onclick = () => { if (vista !== 'cx') cambiaVista('cx'); empiezaRelacionar(id); };
    F.querySelector('[data-nnota]').onclick = () => { if (vista !== 'cx') cambiaVista('cx'); const p = sitioLibre(posDe(id)); const nn = nuevaNota(p[0], p[1], '', 'nota', [id]); };
  } else {
    const unidas = (n.entre || []).map(x => `<button data-ir="${x}"><i>unida a</i>${esc(tituloDe(x))}</button>`).join('');
    F.innerHTML = `<button class="fi-x" aria-label="Cerrar">×</button><div class="fi-in"><div class="fi-meta">${n.tipo === 'recorte' ? 'Recorte de tu bolsillo · ' + esc(n.fuente || '') : n.tipo === 'eslabon' ? 'Eslabón por investigar' : 'Tu nota'}</div>
<h2 style="margin-top:10px">${n.tipo === 'recorte' ? 'Lo que trajiste' : 'Tu idea'}</h2><textarea class="fi-ed" data-ned aria-label="Texto de la nota">${esc(n.txt)}</textarea>
<div class="fi-acc"><button class="b dark" data-npreg>${n.tipo === 'recorte' ? '¿Qué aporta a mi tema?' : 'Preguntárselo a la IA'}</button><button class="b" data-npieza>Convertir en pieza</button></div>
<h3>Unida a</h3><div class="fi-rel">${unidas || '<span style="font-size:13.5px;color:var(--grey)">A nada todavía. Arrastra su asa hasta una pieza.</span>'}</div>
<div class="fi-acc"><button class="b" data-relaciona>Unir a una pieza…</button><button class="b" data-nquita style="color:#a8352b">Quitar la nota</button></div></div>`;
    const ta = F.querySelector('[data-ned]'); let tm;
    ta.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { n.txt = ta.value; guarda(); if (vista === 'cx') cxPinta(); }, 250); };
    ta.onfocus = () => paso();
    F.querySelector('[data-npreg]').onclick = () => preguntaTema(n.tipo === 'recorte' ? '¿Qué aporta este recorte a lo que ya tengo?' : n.txt, { cerca: n.id, recorte: n.tipo === 'recorte' ? n.txt : null });
    F.querySelector('[data-npieza]').onclick = e => notaAPieza(e, n.id);
    F.querySelector('[data-relaciona]').onclick = () => empiezaRelacionar(n.id);
    F.querySelector('[data-nquita]').onclick = () => quitaNotas([n.id]);
    F.querySelectorAll('[data-ir]').forEach(x => x.onclick = () => enfoca(x.dataset.ir));
  }
  F.querySelector('.fi-x').onclick = () => { desenfoca(true); if (vista === 'cx') cxPinta(); };
  F.querySelectorAll('[data-q]').forEach(x => x.onclick = () => preguntaTema(x.dataset.q, { cerca: id }));
  F.hidden = false; F.scrollTop = 0; sigue(); cargaFotos();
}

/* ---------- relaciones: dibujar, elegir tipo, editar ---------- */
function empiezaRelacionar(id) { relacionando = id; foco = null; cierraFicha(); modo(`Toca la pieza con la que se relaciona «${corto(tituloDe(id), 34)}»`); cxPinta(); }
function modo(txt) { const m = $('#modo'); if (!txt) { m.hidden = true; return; } m.innerHTML = `<span>${esc(txt)}</span><button>Cancelar</button>`; m.hidden = false; m.querySelector('button').onclick = () => { relacionando = null; modo(null); cxPinta(); }; }
function terminaRel(desde, hacia, w, p) {
  relacionando = null; modo(null);
  const ev = { clientX: p.x, clientY: p.y };
  if (!hacia) { // soltar en vacío: nace una nota unida
    if (Math.hypot(w[0] - posDe(desde)[0], w[1] - posDe(desde)[1]) < 140) { pideAristas(); return; }
    nuevaNota(w[0] + 100, w[1], '', 'nota', [desde]); return;
  }
  if (nota(desde) || nota(hacia)) { // las notas se unen sin tipo
    paso(); const n = nota(desde) || nota(hacia), otro = n.id === desde ? hacia : desde; n.entre = [...new Set((n.entre || []).concat(otro))]; guarda(); cxPinta(); dibujaArista(`n:${n.id}>${otro}`); toast('Nota unida.'); return;
  }
  if (hacia.startsWith('g:') || desde.startsWith('g:')) { toast('Abre la zona para relacionar sus piezas.'); pideAristas(); return; }
  eligeTipo(ev, desde, hacia);
}
function eligeTipo(ev, a, b, editar) {
  temp = { a, b }; pintaAristas();
  let A = a, B = b, porque = editar ? editar.porque || '' : '';
  const frase = k => `«${esc(corto(tituloDe(A), 46))}» <em>${esc(REL[k] || '…')}</em> «${esc(corto(tituloDe(B), 46))}»`;
  const d = pop(ev, `<b>${editar ? 'Cambiar la relación' : '¿Cómo se relacionan?'}</b><p class="pop-frase" data-fr>${frase(editar ? editar.tipo : '')}</p>
<div class="pop-tipos">${Object.keys(REL).map(k => `<button data-tipo="${k}" class="t-${k}"${editar && editar.tipo === k ? ' aria-pressed="true"' : ''}>${esc(REL[k])}</button>`).join('')}</div>
<div class="pop-f"><input type="text" data-porque placeholder="Por qué (opcional): «preceden al colapso»" value="${esc(porque)}" aria-label="Por qué"></div>
<div class="pop-acc"><button data-inv><i>Sentido</i>⇄ Invertir el sentido</button><button data-ia><i>Investiga</i>¿Qué relación hay entre las dos?</button></div>`, dd => {
    dd.querySelectorAll('[data-tipo]').forEach(x => { x.onmouseenter = () => { dd.querySelector('[data-fr]').innerHTML = frase(x.dataset.tipo); }; x.onclick = () => { const p = dd.querySelector('[data-porque]').value.trim(); temp = null; cierraPop(); fijaRel(A, B, x.dataset.tipo, p, editar); }; });
    dd.querySelector('[data-inv]').onclick = () => { [A, B] = [B, A]; temp = { a: A, b: B }; pintaAristas(); dd.querySelector('[data-fr]').innerHTML = frase(editar ? editar.tipo : ''); };
    dd.querySelector('[data-ia]').onclick = () => { temp = null; cierraPop(); pintaAristas(); preguntaTema(`¿Qué relación hay entre «${tituloDe(A)}» y «${tituloDe(B)}»?`, { cerca: A }); };
  });
  const obs = new MutationObserver(() => { if (!R.contains(d)) { obs.disconnect(); if (temp) { temp = null; pintaAristas(); } } }); obs.observe(R, { childList: true });
}
function fijaRel(a, b, tipo, porque, editar) {
  paso();
  if (editar) { const o = pieza(editar.a); o.rel = o.rel.filter(r => r.con !== editar.b); }
  T.bloques.forEach(x => { if (x.id === b) x.rel = x.rel.filter(r => r.con !== a); });
  const A = pieza(a); A.rel = A.rel.filter(r => r.con !== b).concat({ con: b, tipo, porque: porque || '' });
  guarda(); cxPinta(); dibujaArista(`c:${a}>${b}`);
  toast(`«${corto(tituloDe(a), 30)}» ${REL[tipo]} «${corto(tituloDe(b), 30)}».`);
}
function aceptaProp(key) { const r = aristaDe(key); if (!r) return; fijaRel(r.a, r.b, r.tipo, r.porque); }
function rechazaProp(key) { const r = aristaDe(key); if (!r) return; paso(); T.rechazadas.push(r.a + '>' + r.b); guarda(); cxPinta(); toast('Propuesta descartada.', { txt: 'Deshacer', fn: deshaz }); }
function menuArista(ev, key) {
  const r = aristaDe(key); if (!r) return; const A = tituloDe(r.a), B = tituloDe(r.b);
  if (r.clase === 'nota') return menu(ev, 'Nota unida', `«${corto(A, 40)}» y «${corto(B, 40)}»`, [{ txt: 'Desunir', cls: 'peligro', fn: () => { paso(); const n = nota(r.a); n.entre = n.entre.filter(x => x !== r.b); guarda(); cxPinta(); } }], false);
  const frase = `«${corto(A, 40)}» ${REL[r.tipo]} «${corto(B, 40)}»`;
  if (r.clase === 'prop') return menu(ev, frase, r.porque ? 'La IA lo propone: ' + r.porque + '.' : 'La propone la IA. ¿Te encaja?', [
    { txt: 'Sí, relacionarlas', cls: 'pri', fn: () => aceptaProp(key) },
    { etq: 'Otro tipo', txt: 'Se relacionan, pero de otra manera…', fn: () => eligeTipo(ev, r.a, r.b) },
    { etq: 'Meter algo en medio', txt: '¿Qué hay entre las dos?', fn: () => meteEnMedio(r) },
    ask('Investiga', '¿Por qué estarían relacionadas?', `¿Por qué «${A}» ${REL[r.tipo]} «${B}»?`, { cerca: r.a }),
    { txt: 'No, descartar la propuesta', cls: 'peligro', fn: () => rechazaProp(key) }
  ], 'esta relación', { cerca: r.a });
  menu(ev, frase, r.porque ? 'Por qué: ' + r.porque : 'Relación hecha por ti.', [
    { etq: 'Editar', txt: 'Cambiar el tipo, el sentido o el porqué', fn: () => eligeTipo(ev, r.a, r.b, r) },
    { etq: 'Meter algo en medio', txt: '¿Qué hay entre las dos?', fn: () => meteEnMedio(r) },
    ask('Investiga', '¿Por qué?', `¿Por qué «${A}» ${REL[r.tipo]} «${B}»?`, { cerca: r.a }),
    ask('Contrasta', '¿Hay quien lo discuta?', `¿Hay quien discuta que «${A}» ${REL[r.tipo]} «${B}»?`, { cerca: r.a }),
    { txt: 'Quitar esta relación', cls: 'peligro', fn: () => { paso(); const o = pieza(r.a); o.rel = o.rel.filter(x => x.con !== r.b); guarda(); cxPinta(); toast('Relación quitada.', { txt: 'Deshacer', fn: deshaz }); } }
  ], 'esta relación', { cerca: r.a });
}
function meteEnMedio(r) {
  paso(); const pa = posDe(r.a), pb = posDe(r.b), x = (pa[0] + pb[0]) / 2, y = (pa[1] + pb[1]) / 2;
  const dest = {}; [[r.a, pa], [r.b, pb]].forEach(([id, p]) => { const dx = p[0] - x, dy = p[1] - y, d = Math.hypot(dx, dy) || 1, f = Math.max(0, 230 - d); dest[id] = [p[0] + dx / d * f, p[1] + dy / d * f]; });
  const n = { id: nid('n'), x, y, txt: `¿Qué hay entre «${corto(tituloDe(r.a), 30)}» y «${corto(tituloDe(r.b), 30)}»?`, entre: [r.a, r.b], tipo: 'eslabon' };
  T.notas.push(n); animaA(dest, 500, () => { const el = els.get(n.id); if (el) el.classList.add('nace'); enfoca(n.id); });
  toast('Eslabón puesto en medio. Investígalo o escríbelo tú.');
}

/* ---------- notas ---------- */
function nuevaNota(x, y, txt = '', tipo = 'nota', entre = [], fuente) {
  paso(); const n = { id: nid('n'), x, y, txt, entre, tipo }; if (fuente) n.fuente = fuente; T.notas.push(n); guarda();
  if (!txt) editando = n.id;
  cxPinta(); const el = els.get(n.id); if (el) el.classList.add('nace');
  (entre || []).forEach(id => dibujaArista(`n:${n.id}>${id}`));
  if (!txt) setTimeout(() => editaNota(n.id), 30);
  return n;
}
function editaNota(id) {
  const n = nota(id), el = els.get(id); if (!n || !el) return;
  editando = id; const p = el.querySelector('.nt-tx'); p.contentEditable = 'true'; p.focus({ preventScroll: true });
  const r = document.createRange(); r.selectNodeContents(p); r.collapse(false); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
  const antes = n.txt;
  const sale = () => { p.removeEventListener('blur', sale); p.contentEditable = 'false'; editando = null; const v = p.innerText.trim(); if (!v && !antes) { T.notas = T.notas.filter(x => x !== n); guarda(); cxPinta(); return; } if (v !== antes) { if (antes) paso(); n.txt = v; guarda(); } el._sig = ''; cxPinta(); };
  p.addEventListener('blur', sale);
  p.onkeydown = e => { if ((e.key === 'Enter' && !e.shiftKey) || e.key === 'Escape') { e.preventDefault(); p.blur(); } e.stopPropagation(); };
}
function quitaNotas(ids) { paso(); T.notas = T.notas.filter(n => !ids.includes(n.id)); ids.forEach(id => sel.delete(id)); if (ids.includes(foco)) desenfoca(); guarda(); cxPinta(); toast(ids.length > 1 ? 'Notas quitadas.' : 'Nota quitada.', { txt: 'Deshacer', fn: deshaz }); }
function notaAPieza(ev, id) {
  const n = nota(id);
  menu(ev, 'Convertir en pieza', '¿En qué apartado va?', secs().map(([k, nn]) => ({ txt: nn, fn: () => {
    paso();
    const b = { id: nid('b'), sec: k, titulo: n.txt.slice(0, 110) || 'Pieza nueva', texto: n.tipo === 'recorte' ? n.txt : '', fecha: '', foto: null, puntos: [], fuentes: n.fuente ? [{ t: n.fuente, u: '' }] : [], cuando: new Date().toISOString(), de: n.tipo === 'recorte' ? 'recorte' : 'nota', rel: (n.entre || []).filter(pieza).map(c => ({ con: c, tipo: 'amplia', porque: '' })) };
    T.bloques.push(b); T.pos[b.id] = [n.x, n.y]; T.notas = T.notas.filter(x => x !== n);
    T.notas.forEach(x => { if ((x.entre || []).includes(n.id)) x.entre = x.entre.map(e => e === n.id ? b.id : e); });
    guarda(); enfoca(b.id, true); const el = els.get(b.id); if (el) el.classList.add('nace');
    toast(b.rel.length ? 'Ya es una pieza. Revisa el tipo de sus relaciones.' : `Ya es una pieza de «${nn}».`);
  } })), false);
}

/* ---------- zonas ---------- */
function nuevaZona(ids, x, y) {
  paso(); let g;
  if (ids && ids.length) { const b = caja(ids), mismos = new Set(ids.map(i => (pieza(i) || {}).sec)); g = { id: nid('g'), nombre: mismos.size === 1 && pieza(ids[0]) ? secNom(pieza(ids[0]).sec) : 'Zona nueva', x: b.x0 - 28, y: b.y0 - 44, w: b.x1 - b.x0 + 56, h: b.y1 - b.y0 + 72, color: T.grupos.length % 5, plegado: false }; }
  else g = { id: nid('g'), nombre: 'Zona nueva', x: x - 200, y: y - 140, w: 400, h: 280, color: T.grupos.length % 5, plegado: false };
  T.grupos.push(g); sel.clear(); guarda(); cxPinta();
  const [, sy] = aPantalla(g.x, g.y), r = rectL(); if (sy < r.top + 40) { cam.y += r.top + 60 - sy; aplicaCam(); pintaGrupos(); }
  setTimeout(() => renombra(g.id), 40);
}
function renombra(gid) {
  const g = grupo(gid), el = document.querySelector(`[data-gcab="${gid}"] .g-nom`); if (!g || !el) return;
  renombrando = gid; const inp = document.createElement('input'); inp.className = 'g-ren'; inp.value = g.nombre; inp.setAttribute('aria-label', 'Nombre de la zona'); el.replaceWith(inp); inp.focus({ preventScroll: true }); inp.select();
  const fin = ok => { if (!renombrando) return; renombrando = null; const v = inp.value.trim(); if (ok && v && v !== g.nombre) { paso(); g.nombre = v; guarda(); } cxPinta(); };
  inp.onkeydown = e => { e.stopPropagation(); if (e.key === 'Enter') fin(true); if (e.key === 'Escape') fin(false); };
  inp.onblur = () => fin(true);
  ['mousedown', 'touchstart'].forEach(t => inp.addEventListener(t, e => e.stopPropagation()));
}
function plegar(gid) {
  const g = grupo(gid); if (!g) return; paso();
  if (g.plegado) { g.plegado = false; delete g.miembros; toast(`Zona «${g.nombre}» abierta.`); }
  else { g.miembros = dentroDe(g); g.plegado = true; sel.clear(); if (g.miembros.includes(foco)) desenfoca(); toast(`Zona «${g.nombre}» plegada: ${g.miembros.length} elementos dentro.`, { txt: 'Deshacer', fn: deshaz }); }
  guarda(); cxPinta();
}
function menuGrupo(ev, gid) {
  const g = grupo(gid); const ids = dentroDe(g).filter(pieza);
  const d = menu(ev, g.nombre, `${ids.length} piezas dentro. Arrastra la etiqueta para moverla con todo lo que tiene.`, [
    { txt: 'Renombrar', fn: () => renombra(gid) },
    { txt: g.plegado ? 'Abrir la zona' : 'Plegar la zona', fn: () => plegar(gid) },
    ask('Investiga', '¿Qué tienen en común estas piezas?', `¿Qué tienen en común ${ids.map(i => '«' + tituloDe(i) + '»').join(', ')}?`, { cerca: ids[0] }),
    { txt: 'Quitar la zona (las piezas se quedan)', cls: 'peligro', fn: () => { paso(); T.grupos = T.grupos.filter(x => x !== g); guarda(); cxPinta(); toast('Zona quitada.', { txt: 'Deshacer', fn: deshaz }); } }
  ], 'la zona «' + g.nombre + '»', { cerca: ids[0] });
  const c = document.createElement('div'); c.className = 'pop-colores'; c.innerHTML = [0, 1, 2, 3, 4].map(i => `<button class="gc${i}" aria-label="Color ${i + 1}" aria-pressed="${(g.color || 0) === i}"></button>`).join('');
  d.insertBefore(c, d.querySelector('.pop-acc')); c.querySelectorAll('button').forEach((b, i) => b.onclick = () => { paso(); g.color = i; guarda(); cxPinta(); c.querySelectorAll('button').forEach((x, j) => x.setAttribute('aria-pressed', i === j)); });
}

/* ---------- marcas ---------- */
function marca(ids, m) {
  const ps = ids.map(pieza).filter(Boolean); if (!ps.length) return toast('Las marcas son para piezas.');
  paso(); const todas = ps.every(b => b.marca === m); ps.forEach(b => { if (todas) delete b.marca; else b.marca = m; }); guarda(); repinta();
  const nom = { imp: 'importante', duda: 'dudosa', desc: 'descartada' }[m];
  toast(todas ? 'Marca quitada.' : `${ps.length > 1 ? ps.length + ' piezas marcadas' : 'Marcada'} como ${nom}${ps.length > 1 ? 's' : ''}.`);
}

/* ---------- barra de selección ---------- */
function selbar() {
  const b = $('#selbar'); sigue(); if (!sel.size || vista !== 'cx') { b.hidden = true; return; }
  const ps = [...sel].filter(pieza);
  b.innerHTML = `<span class="n">${sel.size} ${sel.size === 1 ? 'elemento' : 'elementos'}</span><button class="pri" data-s="zona">Agrupar en zona</button>${ps.length ? '<button data-s="imp">★ Importante</button><button data-s="duda">? Dudosa</button><button data-s="desc">Descartar</button>' : ''}${sel.size > 1 ? '<button data-s="fila">En fila</button>' : ''}${ps.length ? '<button data-s="ia">Preguntar por estas</button>' : ''}${[...sel].some(nota) ? '<button data-s="borra">Quitar notas</button>' : ''}<button data-s="x" aria-label="Quitar selección">×</button>`;
  b.hidden = false;
  b.querySelectorAll('[data-s]').forEach(x => x.onclick = e => {
    const s = x.dataset.s, ids = [...sel];
    if (s === 'zona') nuevaZona(ids);
    else if (s === 'fila') enFila(ids);
    else if (s === 'ia') preguntaTema(`¿Qué relación hay entre ${ps.map(i => '«' + tituloDe(i) + '»').join(', ')}?`, { cerca: ps[0] });
    else if (s === 'borra') quitaNotas(ids.filter(nota));
    else if (s === 'x') { sel.clear(); estados(); selbar(); }
    else marca(ids, s);
  });
}
function enFila(ids) {
  const o = ids.slice().sort((a, b) => posDe(a)[0] - posDe(b)[0]), y = o.reduce((s, id) => s + posDe(id)[1], 0) / o.length; let x = posDe(o[0])[0] - tam(o[0])[0] / 2;
  const dest = {}; o.forEach(id => { const w = tam(id)[0]; dest[id] = [x + w / 2, y]; x += w + 34; });
  paso(); animaA(dest, 450);
}

/* ---------- herramientas ---------- */
const IC = {
  mover: '<svg class="ic" viewBox="0 0 20 20"><path d="M5 3.5l10 6-4.2 1.2L8.6 15z"/></svg>',
  lazo: '<svg class="ic" viewBox="0 0 20 20"><path d="M10 3.5c4.1 0 7 1.9 7 4.3s-2.9 4.3-7 4.3-7-1.9-7-4.3 2.9-4.3 7-4.3z" stroke-dasharray="2.6 2.2"/><path d="M6.2 11.6c-.7 1.6-.3 3.4 1.6 4"/></svg>',
  nota: '<svg class="ic" viewBox="0 0 20 20"><path d="M4 4h12v8l-4 4H4z"/><path d="M12 16v-4h4"/></svg>',
  zona: '<svg class="ic" viewBox="0 0 20 20"><rect x="3" y="5" width="14" height="11" rx="2.5" stroke-dasharray="3 2"/><path d="M5 5V3.8h6.5V5"/></svg>',
  bol: '<svg class="ic" viewBox="0 0 20 20"><path d="M3.5 4h13v5.5a6.5 6.5 0 0 1-13 0z"/><path d="m7 8.5 3 3 3-3"/></svg>',
  ordenar: '<svg class="ic" viewBox="0 0 20 20"><rect x="3" y="3.5" width="5" height="5" rx="1"/><rect x="12" y="3.5" width="5" height="5" rx="1"/><rect x="3" y="11.5" width="5" height="5" rx="1"/><rect x="12" y="11.5" width="5" height="5" rx="1"/></svg>',
  filtro: '<svg class="ic" viewBox="0 0 20 20"><path d="M3 5h14l-5.5 6.5V16l-3-1.5v-3z"/></svg>',
  buscar: '<svg class="ic" viewBox="0 0 20 20"><circle cx="9" cy="9" r="5"/><path d="m13 13 3.5 3.5"/></svg>',
  exportar: '<svg class="ic" viewBox="0 0 20 20"><path d="M10 3v9M6.5 6.5 10 3l3.5 3.5"/><path d="M4 11v4.5A1.5 1.5 0 0 0 5.5 17h9a1.5 1.5 0 0 0 1.5-1.5V11"/></svg>',
  encajar: '<svg class="ic" viewBox="0 0 20 20"><path d="M3.5 7.5v-4h4M16.5 7.5v-4h-4M3.5 12.5v4h4M16.5 12.5v4h-4"/></svg>',
  mas: '<svg class="ic" viewBox="0 0 20 20"><circle cx="5" cy="10" r="1.2"/><circle cx="10" cy="10" r="1.2"/><circle cx="15" cy="10" r="1.2"/></svg>'
};
function herr() {
  const filtrando = filtro.secs.size || filtro.marca !== 'todo', m = esMovil();
  const bs = [
    ['mover', 'Mover y seleccionar', herramienta === 'mover'], ['lazo', 'Lazo: rodea varias (o Mayús + arrastrar)', herramienta === 'lazo'], '-',
    ['nota', 'Nota nueva (N)'], ['zona', 'Zona nueva (G)'], ['bol', 'Tu bolsillo', !$('#bolsillo').hidden], '-',
    ['ordenar', 'Ordenar'], ['filtro', 'Filtrar', false, filtrando], ...(m ? [['mas', 'Más']] : [['exportar', 'Exportar como imagen'], ['encajar', 'Encajar todo (F)']])
  ].filter(x => !(m && x[0] === 'mover'));
  $('#herr').innerHTML = bs.map(b => b === '-' ? '<hr>' : `<button data-h="${b[0]}" data-tip="${esc(b[1])}" aria-label="${esc(b[1])}"${b[2] != null ? ` aria-pressed="${!!b[2]}"` : ''}>${IC[b[0]]}${b[3] ? '<span class="dot"></span>' : ''}</button>`).join('');
  $('#herr').querySelectorAll('[data-h]').forEach(x => x.onclick = e => accionHerr(x.dataset.h, e));
  $('#cxL').classList.toggle('m-lazo', herramienta === 'lazo');
}
function centroVista() { const Z = zonaUtil(), r = rectL(); return aMundo(r.left + Z.x + Z.w / 2, r.top + Z.y + Z.h / 2); }
function accionHerr(h, e) {
  if (h === 'mover' || h === 'lazo') { herramienta = herramienta === h && h === 'lazo' ? 'mover' : h; herr(); if (herramienta === 'lazo') toast(tactil ? 'Rodea con el dedo las piezas que quieras.' : 'Arrastra para rodear piezas. También: Mayús + arrastrar.'); return; }
  if (h === 'nota') { const [x, y] = centroVista(); return nuevaNota(x + (Math.random() - .5) * 60, y + (Math.random() - .5) * 60); }
  if (h === 'zona') { if (sel.size) return nuevaZona([...sel]); const [x, y] = centroVista(); return nuevaZona(null, x, y); }
  if (h === 'bol') return alternaBolsillo();
  if (h === 'encajar') return encaja(null, true);
  if (h === 'exportar') return exporta();
  if (h === 'ordenar') return menu(e, 'Ordenar el mapa', 'Coloca las piezas de nuevo. Puedes deshacerlo.', [
    { etq: 'Columnas', txt: 'Por apartado', fn: () => ordena('apartado') }, { etq: 'De izquierda a derecha', txt: 'Por fecha', fn: () => ordena('fecha') }, { etq: 'En cadena', txt: 'De causa a efecto', fn: () => ordena('causa') }], false);
  if (h === 'filtro') return menuFiltro(e);
  if (h === 'mas') return menu(e, 'Más', '', [{ txt: 'Buscar en el mapa', fn: () => { const q = prompt('Buscar en el mapa'); if (q != null) { busca = q; buscaI = 0; estados(); saltaBusca(); } } }, { txt: 'Encajar todo', fn: () => encaja(null, true) }, { txt: 'Exportar como imagen', fn: exporta }, { txt: 'Fondo: ' + (R.dataset.fondo === 'mesa' ? 'pasar a Papel' : 'pasar a Mesa'), fn: () => ponFondo(R.dataset.fondo === 'mesa' ? 'papel' : 'mesa') }], false);
}
function menuFiltro(e) {
  const d = pop(e, `<div class="filtros"><b>Filtrar</b><p>Lo que no pasa el filtro se atenúa, sin desaparecer.</p><h4>Apartados</h4><div class="pop-tipos">${secs().map(([k, n]) => `<button data-fs="${k}" style="--c:${colSec(k)}" aria-pressed="${filtro.secs.has(k)}"><i></i>${esc(n)}</button>`).join('')}</div>
<h4>Marcas</h4><div class="pop-tipos">${[['todo', 'Todo'], ['imp', '★ Importantes'], ['duda', '? Dudosas'], ['nodesc', 'Sin descartadas']].map(([k, n]) => `<button data-fm="${k}" aria-pressed="${filtro.marca === k}">${n}</button>`).join('')}</div>
<div class="pop-acc"><button data-fx>Quitar filtros</button></div></div>`, dd => {
    const re = () => { dd.querySelectorAll('[data-fs]').forEach(x => x.setAttribute('aria-pressed', filtro.secs.has(x.dataset.fs))); dd.querySelectorAll('[data-fm]').forEach(x => x.setAttribute('aria-pressed', filtro.marca === x.dataset.fm)); estados(); pintaAristas(); herr(); };
    dd.querySelectorAll('[data-fs]').forEach(x => x.onclick = () => { const k = x.dataset.fs; filtro.secs.has(k) ? filtro.secs.delete(k) : filtro.secs.add(k); re(); });
    dd.querySelectorAll('[data-fm]').forEach(x => x.onclick = () => { filtro.marca = x.dataset.fm; re(); });
    dd.querySelector('[data-fx]').onclick = () => { filtro.secs.clear(); filtro.marca = 'todo'; re(); };
  });
}
function menuVacio(ev, w) {
  menu(ev, 'Aquí', 'Deja una idea o abre una zona en este punto.', [
    { etq: '', txt: 'Nota aquí', cls: 'pri', fn: () => nuevaNota(w[0], w[1]) },
    { txt: 'Zona aquí', fn: () => nuevaZona(null, w[0], w[1]) },
    { txt: 'Encajar todo', fn: () => encaja(null, true) }
  ], false);
}
function menuHueco(ev, k) {
  const s = secs().find(x => x[0] === k);
  menu(ev, s[1], 'Este apartado está vacío. Es un buen siguiente paso.', [
    ask('Investiga', s[2], s[2] + ` (${T.titulo})`, { hueco: k }, 'pri'),
    { txt: 'Escribir una nota aquí', fn: () => { const p = posDe('hueco:' + k); nuevaNota(p[0], p[1] + 130); } }
  ], s[1].toLowerCase(), { hueco: k });
}

/* ---------- búsqueda ---------- */
function saltaBusca() {
  const ids = visibles().filter(id => busca && coincide(id)); $('#buscaN').textContent = busca ? (ids.length ? `${(buscaI % ids.length) + 1} de ${ids.length}` : 'nada') : '';
  if (ids.length) { const id = ids[buscaI % ids.length]; centraEn(id, Math.max(cam.k, 1)); }
}

/* ---------- minimapa ---------- */
function mini() {
  const c = $('#mini'); if (vista !== 'cx' || !T || !c || c.offsetParent === null) return;
  const dpr = devicePixelRatio || 1, W = c.clientWidth, H = c.clientHeight; if (c.width !== W * dpr) { c.width = W * dpr; c.height = H * dpr; }
  const x = c.getContext('2d'); x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H);
  const ids = visibles(); if (!ids.length) return; const b = caja(ids); T.grupos.filter(g => !g.plegado).forEach(g => { b.x0 = Math.min(b.x0, g.x); b.y0 = Math.min(b.y0, g.y); b.x1 = Math.max(b.x1, g.x + g.w); b.y1 = Math.max(b.y1, g.y + g.h); });
  const L = $('#cxL'), v0 = aMundo(rectL().left, rectL().top), v1 = aMundo(rectL().left + L.clientWidth, rectL().top + L.clientHeight);
  const X0 = Math.min(b.x0, v0[0]), Y0 = Math.min(b.y0, v0[1]), X1 = Math.max(b.x1, v1[0]), Y1 = Math.max(b.y1, v1[1]);
  const s = Math.min((W - 16) / (X1 - X0), (H - 16) / (Y1 - Y0)), ox = (W - (X1 - X0) * s) / 2 - X0 * s, oy = (H - (Y1 - Y0) * s) / 2 - Y0 * s;
  mini.t = { s, ox, oy };
  const css = getComputedStyle(R);
  T.grupos.filter(g => !g.plegado).forEach(g => { x.strokeStyle = css.getPropertyValue('--g' + (g.color || 0)).trim(); x.lineWidth = 1.5; x.strokeRect(g.x * s + ox, g.y * s + oy, g.w * s, g.h * s); });
  ids.forEach(id => { const p = posDe(id); if (!p) return; const [w, h] = tam(id), b2 = pieza(id); x.fillStyle = b2 ? css.getPropertyValue('--s' + (secIdx(b2.sec) % 7)).trim() : nota(id) ? '#FFE07A' : 'rgba(200,200,200,.6)'; if (foco && id !== foco && !vecinas(foco).has(id)) x.globalAlpha = .3; x.fillRect((p[0] - w / 2) * s + ox, (p[1] - h / 2) * s + oy, Math.max(3, w * s), Math.max(3, h * s)); x.globalAlpha = 1; });
  x.strokeStyle = '#fff'; x.lineWidth = 1.5; x.strokeRect(v0[0] * s + ox, v0[1] * s + oy, (v1[0] - v0[0]) * s, (v1[1] - v0[1]) * s);
}
function gestosMini() {
  const c = $('#mini');
  const ir = (cx, cy) => { const r = c.getBoundingClientRect(), t = mini.t; if (!t) return; const wx = (cx - r.left - t.ox) / t.s, wy = (cy - r.top - t.oy) / t.s, L = $('#cxL'); cam.x = L.clientWidth / 2 - wx * cam.k; cam.y = L.clientHeight / 2 - wy * cam.k; aplicaCam(); };
  let abajo = false;
  c.addEventListener('mousedown', e => { abajo = true; ir(e.clientX, e.clientY); e.preventDefault(); });
  addEventListener('mousemove', e => { if (abajo) ir(e.clientX, e.clientY); });
  addEventListener('mouseup', () => abajo = false);
}

/* ---------- exportar como imagen ---------- */
async function exporta() {
  // las fotos vienen de Commons: se vuelven a pedir con CORS para no «manchar» el lienzo (si no se puede, se exporta sin esa foto)
  const fotosX = {};
  await Promise.all(visibles().filter(pieza).map(id => new Promise(ok => { const im0 = els.get(id) && els.get(id).querySelector('img'); if (!im0 || !im0.src) return ok(); const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => { fotosX[id] = im; ok(); }; im.onerror = () => ok(); setTimeout(ok, 5000); im.src = im0.src; })));
  const ids = visibles(); const b = caja(ids); T.grupos.filter(g => !g.plegado).forEach(g => { b.x0 = Math.min(b.x0, g.x); b.y0 = Math.min(b.y0, g.y - 20); b.x1 = Math.max(b.x1, g.x + g.w); b.y1 = Math.max(b.y1, g.y + g.h); });
  const pad = 60, W = b.x1 - b.x0 + pad * 2, H = b.y1 - b.y0 + pad * 2 + 60, esc2 = Math.min(2, 4000 / Math.max(W, H));
  const c = document.createElement('canvas'); c.width = W * esc2; c.height = H * esc2; const x = c.getContext('2d'); x.scale(esc2, esc2);
  const css = getComputedStyle(R), v = n => css.getPropertyValue(n).trim(), ox = pad - b.x0, oy = pad + 60 - b.y0;
  x.fillStyle = v('--lienzo'); x.fillRect(0, 0, W, H);
  x.fillStyle = v('--sobre'); x.font = '600 26px "Instrument Sans", sans-serif'; x.fillText(T.titulo, pad, 52);
  x.font = '14px "Instrument Sans", sans-serif'; x.fillStyle = v('--sobre-2'); x.fillText('andalso · mapa de conexiones', pad, 76);
  const rr = (X, Y, w, h, r) => { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); };
  const envuelve = (txt, X, Y, maxW, lh, max) => { const ws = txt.split(' '); let l = '', n = 0; for (const w of ws) { const t = l ? l + ' ' + w : w; if (x.measureText(t).width > maxW && l) { x.fillText(l, X, Y + n * lh); l = w; n++; if (n >= max) return; } else l = t; } if (l && n < max) x.fillText(l, X, Y + n * lh); };
  T.grupos.filter(g => !g.plegado).forEach(g => { const col = v('--g' + (g.color || 0)); x.strokeStyle = col; x.lineWidth = 2; rr(g.x + ox, g.y + oy, g.w, g.h, 20); x.stroke(); x.fillStyle = col; x.font = '650 15px "Instrument Sans", sans-serif'; const tw = x.measureText(g.nombre).width; rr(g.x + ox + 12, g.y + oy - 14, tw + 28, 28, 14); x.fill(); x.fillStyle = '#10151f'; x.fillText(g.nombre, g.x + ox + 26, g.y + oy + 5); });
  aristas().forEach(r => { const a = vis(r.a), bb = vis(r.b); if (a === bb) return; const g = geo(a, bb); if (!g) return; x.strokeStyle = r.tipo === 'contradice' ? v('--contra') : r.clase === 'prop' ? v('--arista-prop') : r.clase === 'nota' ? v('--arista-nota') : v('--arista'); x.lineWidth = r.tipo === 'consecuencia' ? 2.6 : 1.8; x.setLineDash(r.clase === 'prop' ? [6, 5] : r.tipo === 'amplia' || r.clase === 'nota' ? [2, 5] : r.tipo === 'ejemplo' ? [8, 5] : []); x.beginPath(); x.moveTo(g.p1[0] + ox, g.p1[1] + oy); x.quadraticCurveTo(g.q[0] + ox, g.q[1] + oy, g.p2[0] + ox, g.p2[1] + oy); x.stroke(); x.setLineDash([]);
    if (r.clase !== 'nota') { const ang = Math.atan2(g.p2[1] - g.q[1], g.p2[0] - g.q[0]); x.fillStyle = x.strokeStyle; x.beginPath(); x.moveTo(g.p2[0] + ox, g.p2[1] + oy); x.lineTo(g.p2[0] + ox - Math.cos(ang) * 11 - Math.sin(ang) * 5, g.p2[1] + oy - Math.sin(ang) * 11 + Math.cos(ang) * 5); x.lineTo(g.p2[0] + ox - Math.cos(ang) * 11 + Math.sin(ang) * 5, g.p2[1] + oy - Math.sin(ang) * 11 - Math.cos(ang) * 5); x.fill();
      const t = r.clase === 'prop' ? '¿' + REL[r.tipo] + '?' : REL[r.tipo]; x.font = '550 12.5px "Instrument Sans", sans-serif'; const tw = x.measureText(t).width; x.fillStyle = '#fff'; rr(g.m[0] + ox - tw / 2 - 9, g.m[1] + oy - 11, tw + 18, 22, 11); x.fill(); x.fillStyle = '#1A2233'; x.fillText(t, g.m[0] + ox - tw / 2, g.m[1] + oy + 4.5); } });
  for (const id of ids) {
    const p = posDe(id), [w, h] = tam(id), X = p[0] - w / 2 + ox, Y = p[1] - h / 2 + oy, bl = pieza(id), n = nota(id);
    x.save(); x.shadowColor = 'rgba(0,0,0,.3)'; x.shadowBlur = 18; x.shadowOffsetY = 6;
    x.fillStyle = bl ? '#fff' : n ? (n.tipo === 'nota' ? v('--nota') : '#fff') : 'rgba(255,255,255,.08)'; rr(X, Y, w, h, 14); x.fill(); x.restore();
    if (bl) { x.fillStyle = v('--s' + (secIdx(bl.sec) % 7)); x.fillRect(X, Y + 8, 5, h - 16);
      let ty = Y + 28; const img = fotosX[id];
      if (img && img.complete && img.naturalWidth) { const ih = 112, r = img.naturalWidth / img.naturalHeight, sw = Math.min(img.naturalWidth, img.naturalHeight * (w / ih)), sh = sw / (w / ih); x.save(); rr(X, Y, w, h, 14); x.clip(); x.drawImage(img, (img.naturalWidth - sw) / 2, (img.naturalHeight - sh) / 2, sw, sh, X, Y, w, ih); x.restore(); ty = Y + ih + 24; }
      x.fillStyle = '#5B6272'; x.font = '12px "Instrument Sans", sans-serif'; x.fillText(secNom(bl.sec), X + 16, ty - 4);
      if (bl.marca === 'imp') { x.fillStyle = v('--fluo'); x.fillRect(X + 14, ty + 4, w - 30, 12); }
      x.fillStyle = '#1A2233'; x.font = '600 15px "Instrument Sans", sans-serif'; envuelve(bl.titulo, X + 16, ty + 14, w - 30, 19, 4); }
    else if (n) { x.fillStyle = '#3B3420'; x.font = '14px "Instrument Sans", sans-serif'; envuelve(n.txt || '', X + 12, Y + 34, w - 24, 18, 5); }
    else { x.fillStyle = v('--sobre'); x.font = '600 16px "Instrument Sans", sans-serif'; x.fillText(tituloDe(id), X + 16, Y + 40); x.font = '13px "Instrument Sans", sans-serif'; x.fillStyle = v('--sobre-2'); x.fillText('Apartado vacío', X + 16, Y + 22); }
  }
  try { c.toBlob(async bl => {
    if (!bl) return toast('No he podido exportar la imagen.');
    const nombre = (T.titulo || 'tema').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-') + '-mapa.png';
    const f = new File([bl], nombre, { type: 'image/png' });
    if (tactil && navigator.canShare && navigator.canShare({ files: [f] })) { try { await navigator.share({ files: [f], title: T.titulo }); return; } catch (e) {} }
    const a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('Mapa exportado como imagen.');
  }, 'image/png'); } catch (e) { toast('No he podido exportar la imagen.'); }
}

/* ---------- bolsillo: traer recortes al mapa (el bolsillo real de la app) ---------- */
const recortes = () => (api.bolsillo() || []).map(r => ({ id: r.id, de: api.redDe(r) || r.de || 'Recorte', t: (r.titulo ? r.titulo + (r.t ? '. ' + r.t : '') : (r.t || r.desc || r.url || '')).slice(0, 400) })).filter(r => r.id && r.t);
const recorte = id => recortes().find(r => r.id === id);
function alternaBolsillo() {
  const B = $('#bolsillo');
  if (!B.hidden) { B.hidden = true; herr(); sigue(); return; }
  const usados = new Set(T.notas.filter(n => n.rc).map(n => n.rc)), L = recortes();
  B.innerHTML = `<div class="bo-cab"><div><b>Tu bolsillo</b><p>${L.length ? 'Arrastra un recorte al mapa.' : 'Aún está vacío.'}</p></div><button class="icb" data-bx aria-label="Cerrar">×</button></div><ul class="bo-l">${L.length ? L.map(r => `<li class="rc${usados.has(r.id) ? ' usado' : ''}" data-rc="${esc(r.id)}"><small>${esc(r.de)}</small><p>${esc(corto(r.t, 220))}</p><button class="b" data-almapa="${esc(r.id)}">Al mapa</button></li>`).join('') : '<li class="bo-vacio">Mientras lees en cualquier web, selecciona un texto y pulsa «+ and also»; en el móvil, comparte con and also. Lo que guardes aparece aquí para traerlo al mapa.</li>'}</ul>`;
  B.hidden = false; herr(); sigue(); if (foco) { desenfoca(); cxPinta(); }
  B.querySelector('[data-bx]').onclick = alternaBolsillo;
  B.querySelectorAll('[data-almapa]').forEach(x => x.onclick = () => { const [wx, wy] = centroVista(); traeRecorte(x.dataset.almapa, sitioLibre([wx, wy])); });
  B.querySelectorAll('[data-rc]').forEach(li => arrastraFantasma(li, {
    espera: esMovil(), // en el móvil la lista se desliza: toque largo para despegar el recorte
    fantasma: () => { const r = recorte(li.dataset.rc) || { de: '', t: '' }; const d = document.createElement('div'); d.className = 'dx-nota t-recorte fantasma'; d.innerHTML = `<span class="nt-de">${esc(r.de)}</span><p class="nt-tx">${esc(corto(r.t, 160))}</p>`; return d; },
    suelta: (x, y) => { const r = rectL(), bajo = document.elementFromPoint(x, y); if (x < r.left || x > r.right || y < r.top || y > r.bottom || !bajo || bajo.closest('#bolsillo')) return; traeRecorte(li.dataset.rc, aMundo(x, y)); }
  }));
}
function traeRecorte(rid, w) {
  const r = recorte(rid); if (!r) return;
  const n = nuevaNota(w[0], w[1], r.t, 'recorte', [], r.de); n.rc = rid; guarda();
  if (esMovil()) { $('#bolsillo').hidden = true; herr(); }
  // como «Traer a este tema»: queda entre las fuentes del tema y la IA mira qué aporta; la respuesta se podrá añadir junto al recorte
  toast('Recorte en el mapa. La IA mira qué aporta a lo que ya tienes.');
  api.llevaRecorte(rid, { cerca: n.id });
}
// arrastrar algo de fuera del lienzo (bolsillo, piezas sin fecha, eslabones) con un «fantasma»
function arrastraFantasma(el, o) {
  let f = null;
  gestos(el, {
    ignora: t => { const bt = t.closest('button'); return !!bt && bt !== el; },
    down: () => ({ espera: o.espera }),
    largo: s => { s.espera = false; vibra(); el.style.opacity = '.5'; },
    start: (s, p) => { f = o.fantasma(); R.appendChild(f); f.style.left = p.x + 'px'; f.style.top = p.y + 'px'; el.style.opacity = '.5'; o.empieza && o.empieza(); },
    move: (s, p) => { f.style.left = p.x + 'px'; f.style.top = p.y + 'px'; o.sobre && o.sobre(p.x, p.y); },
    up: (s, p) => { f.remove(); f = null; el.style.opacity = ''; o.suelta(p.x, p.y); },
    tap: () => { el.style.opacity = ''; o.tap && o.tap(); },
    cancel: () => { if (f) f.remove(); f = null; el.style.opacity = ''; o.cancela && o.cancela(); }
  });
}

/* ---------- «Sigue por aquí» ---------- */
function ideasTema() {
  const out = [], A = T.analisis || {};
  huecos().forEach(h => out.push({ etq: 'Hueco', txt: `${h.n}: ${h.q}`, q: h.q + ` (${T.titulo})`, ctx: { hueco: h.k }, cls: 'fluo' }));
  const props = aristas().filter(r => r.clase === 'prop');
  if (props.length && vista === 'cx') out.push({ etq: 'La IA propone', txt: `${props.length} ${props.length === 1 ? 'relación' : 'relaciones'} por revisar`, fn: () => { const r = props[0]; enfoca(r.a); } });
  (A.faltan || []).forEach(f => out.push({ etq: 'Falta', q: f.q, ctx: { cerca: f.entre && f.entre[0] } }));
  (A.explorar || []).forEach(e => out.push({ etq: 'Relaciona', q: e.q, ctx: { cerca: e.a } }));
  if (vista === 'tx') (A.tiempo || []).forEach(q => out.unshift({ etq: 'Línea', q }));
  return out;
}
function sigue() {
  const S = $('#sigue'), fi = !$('#ficha').hidden, bo = !$('#bolsillo').hidden;
  if (fi || bo || (vista === 'cx' && sel.size) || vista === 'cz' || (vista === 'tx' && esMovil())) { S.hidden = true; return; }
  const ideas = ideasTema().slice(0, vista === 'tx' ? 3 : 4);
  S.innerHTML = `<span>Sigue por aquí</span><div class="chips">${ideas.map((x, i) => `<button class="chip ${x.cls || ''}" data-i="${i}"><i>${esc(x.etq)}</i>${esc(corto(x.txt || x.q, 64))}</button>`).join('')}<button class="chip tuya" data-tuya>Tu pregunta…</button></div>`;
  S.hidden = false;
  S.classList.toggle('en-tx', vista === 'tx');
  S.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const x = ideas[+b.dataset.i]; if (x.fn) x.fn(); else preguntaTema(x.q, x.ctx); });
  S.querySelector('[data-tuya]').onclick = () => api.chat(true);
}

/* =====================================================================
   IA REAL: las acciones llaman a preguntaTema(q, ctx) de la app con
   ctx {cerca:id} | {hueco:k} | {recorte}. Al añadir la respuesta, la app
   llama a colocaNueva() y la pieza cae junto al origen de la pregunta.
   ===================================================================== */
let recien = null; // pieza recién añadida desde el chat: se anima cuando el mapa está a la vista
function colocaNueva(t, b, ctx) {
  ctx = ctx || {};
  const antes = T; T = t; normaliza(t);
  try {
    if (ctx.cerca && pieza(ctx.cerca) && ctx.cerca !== b.id && !b.rel.some(r => r.con === ctx.cerca)) b.rel.push({ con: ctx.cerca, tipo: 'amplia', porque: 'surge de tu pregunta' });
    if (ctx.cerca && nota(ctx.cerca)) { const n = nota(ctx.cerca); n.entre = [...new Set((n.entre || []).concat(b.id))]; }
    if (Object.keys(t.pos).length) {
      const base = ctx.hueco ? t.pos['hueco:' + ctx.hueco] : ctx.cerca ? posDe(ctx.cerca) : null;
      t.pos[b.id] = ctx.hueco && base && b.sec === ctx.hueco ? base.slice() : sitioLibre(base || (R && R.isConnected && vista === 'cx' ? centroVista() : [0, 0]), b.id);
      if (ctx.hueco && b.sec === ctx.hueco) delete t.pos['hueco:' + ctx.hueco];
    }
    recien = { id: b.id, rel: b.rel.length ? b.rel[b.rel.length - 1].con : null, t: t.id };
  } finally { T = antes || t; }
}
function animaRecien() {
  if (!recien || !T || recien.t !== T.id || vista !== 'cx' || !activo()) return;
  const r = recien; recien = null; if (foco) desenfoca(); const el0 = els.get(r.id); if (!el0) return; cxPinta(); const el = els.get(r.id);
  el.classList.add('nace'); if (r.rel) dibujaArista(`c:${r.id}>${r.rel}`);
  setTimeout(() => centraEn(r.id, Math.max(cam.k, .8)), esMovil() ? 300 : 60);
  toast('Añadida al mapa, junto a donde preguntaste.', { txt: 'Ver la ficha', fn: () => enfoca(r.id) });
}

/* =====================================================================
   TIEMPO: el zoom estira el tiempo, no las tarjetas
   ===================================================================== */
const txs = { ppd: null, x0: 0, y: 0, carriles: true, maxY: 0 };
const REF = new Date(2000, 0, 1).getTime();
const tX = ms => txs.x0 + (ms - REF) / 864e5 * txs.ppd;
const tF = x => REF + (x - txs.x0) / txs.ppd * 864e5;
const txDatos = () => T.bloques.filter(b => okF(b.fecha)).sort((a, b) => a.fecha.localeCompare(b.fecha));
function txFit(animar) {
  const fs = txDatos().map(b => msF(b.fecha)).concat(T.hitos.map(h => msF(h.fecha))); const L = $('#txL'), W = L.clientWidth;
  if (!fs.length) { txs.ppd = 1; txs.x0 = 0; return; }
  const a = Math.min(...fs), z = Math.max(...fs), izq = esMovil() ? 16 : 170, der = esMovil() ? 150 : 240, span = Math.max(20, (z - a) / 864e5);
  const ppd = clamp((W - izq - der) / span, .02, 300), x0 = izq - (a - REF) / 864e5 * ppd;
  if (animar) txVuela(ppd, x0); else { txs.ppd = ppd; txs.x0 = x0; }
}
let txVueloF = null;
function txVuela(ppd, x0, ms = 520) {
  if (txVueloF) cancelAnimationFrame(txVueloF);
  const a = { ppd: txs.ppd, x0: txs.x0 }, t0 = performance.now();
  // interpolamos en escala logarítmica para que el zoom se sienta uniforme
  const f = now => { const p = Math.min(1, (now - t0) / ms), e = suave(p), lp = Math.exp(Math.log(a.ppd) + (Math.log(ppd) - Math.log(a.ppd)) * e); const c = $('#txL').clientWidth / 2, fa = (c - a.x0) / a.ppd, fb = (c - x0) / ppd, fc = fa + (fb - fa) * e; txs.ppd = lp; txs.x0 = c - fc * lp; txPinta(); txVueloF = p < 1 ? requestAnimationFrame(f) : null; };
  txVueloF = requestAnimationFrame(f);
}
function txZoom(f, sx) { const ppd = clamp(txs.ppd * f, .02, 300); txs.x0 = sx - (sx - txs.x0) * ppd / txs.ppd; txs.ppd = ppd; txPinta(); }
function txAbrir(a, b) { const W = $('#txL').clientWidth, izq = esMovil() ? 20 : 170, span = Math.max(1, (b - a) / 864e5), ppd = clamp((W - izq - 260) / span, .02, 300); txVuela(ppd, izq - (a - REF) / 864e5 * ppd); }
const txCards = new Map();
function txPinta() {
  if (vista !== 'tx' || !activo()) return;
  const L = $('#txL'), W = L.clientWidth, H = L.clientHeight, bs = txDatos(), m = esMovil();
  if (txs.ppd == null) txFit();
  if (!bs.length && !T.hitos.length) { $('#txEje').innerHTML = ''; $('#txRej').innerHTML = ''; $('#txCards').innerHTML = '<div class="tx-vacio">Ninguna pieza tiene fecha todavía. Arrastra una desde abajo hasta la línea, o pregunta «¿cuándo pasó…?».</div>'; txCards.clear(); txSin(); return; }
  const AX = 56, HIT = T.hitos.length ? 70 : 34, top0 = AX + HIT;
  // ---- marcas del eje: años, meses y días según la escala
  const d0 = new Date(tF(-50)), d1 = new Date(tF(W + 50)); let eje = '', rej = '';
  const verMes = txs.ppd * 30.4 >= 34, mesLargo = txs.ppd * 30.4 >= 90, verDia = txs.ppd >= 26;
  for (let y = d0.getFullYear(); y <= d1.getFullYear(); y++) {
    const xa = tX(new Date(y, 0, 1).getTime());
    if (txs.ppd * 365 >= 46 || y % 5 === 0) { eje += `<button class="tx-ano" data-anio="${y}" style="left:${xa}px">${y}</button>`; rej += `<span class="tx-rej anio" style="left:${xa}px"></span>`; }
    if (verMes) for (let mm = 1; mm < 12; mm++) { const xm = tX(new Date(y, mm, 1).getTime()); if (xm < -80 || xm > W + 20) continue; eje += `<button class="tx-mesb" data-mes="${y}-${mm}" style="left:${xm}px">${mesLargo ? MESES[mm] : MESES[mm].slice(0, 3)}</button>`; rej += `<span class="tx-rej" style="left:${xm}px"></span>`; }
  }
  if (verDia) { for (let t = new Date(d0.getFullYear(), d0.getMonth(), d0.getDate()).getTime(); t < d1.getTime(); t += 864e5) { const d = new Date(t); if (d.getDate() === 1) continue; if (txs.ppd < 40 && d.getDate() % 5) continue; eje += `<span class="tx-dia" style="left:${tX(t + 432e5)}px">${d.getDate()}</span>`; } }
  // huecos entre piezas
  for (let i = 1; i < bs.length; i++) { const a = msF(bs[i - 1].fecha), b = msF(bs[i].fecha), g = (b - a) / 864e5; if (g < 45) continue; const xa = tX(a) + 12, xb = tX(b) - 12; if (xb - xa < 70) continue; eje += `<button class="tx-hue" data-gap="${i}" style="left:${xa}px;width:${xb - xa}px">${g > 400 ? Math.round(g / 365) + ' años' : Math.round(g / 30.4) + ' meses'} sin piezas</button>`; }
  // hoy
  const hoy = Date.now(); rej += `<span class="tx-hoy" style="left:${tX(hoy)}px"><span>Hoy</span></span>`;
  // hitos propios (tuyos: amarillos)
  eje += `<div class="tx-hitos">${T.hitos.map(h => `<div class="hito" data-hito="${h.id}" style="left:${tX(msF(h.fecha))}px">${esc(h.txt)}<small>${fCorta(h.fecha)}</small></div>`).join('')}</div>`;
  const anioIzq = new Date(tF(m ? 10 : 160)).getFullYear(), xSig = tX(new Date(anioIzq + 1, 0, 1).getTime());
  $('#txEje').innerHTML = `<div class="tx-ejeb"></div>` + eje + (tX(new Date(anioIzq, 0, 1).getTime()) < (m ? 10 : 150) && xSig > 90 ? `<span class="tx-anio-fijo">${anioIzq}</span>` : '');
  // ---- carriles: uno por apartado (o una sola línea)
  const CW = m ? 172 : 210, CH = 72, filas = txs.carriles ? secs().filter(([k]) => bs.some(b => b.sec === k)).map(([k, n]) => ({ k, n, bs: bs.filter(b => b.sec === k) })) : [{ k: null, n: '', bs }];
  let y = top0 + 14 - txs.y; const pos = {}; let carriles = '';
  filas.forEach(f => {
    const sub = []; f.bs.forEach(b => { const x = tX(msF(b.fecha)); let r = 0; while (sub[r] != null && sub[r] > x - 12) r++; sub[r] = x + CW; pos[b.id] = [x, r]; });
    const alto = Math.max(1, sub.length) * (CH + 14) + 30;
    f.bs.forEach(b => { pos[b.id] = [pos[b.id][0], y + 26 + pos[b.id][1] * (CH + 14)]; });
    if (txs.carriles) carriles += `<div class="tx-carril" style="top:${y}px;height:${alto}px"><div class="tx-cl" style="--c:${colSec(f.k)}"><i></i>${esc(f.n)}</div></div>`;
    y += alto;
  });
  txs.maxY = Math.max(0, y + txs.y - H + 140);
  $('#txRej').innerHTML = rej + carriles;
  // tarjetas, sin recrearlas para que las fotos no parpadeen
  const cap = $('#txCards'); if (cap.querySelector('.tx-vacio')) cap.innerHTML = '';
  const vivos = new Set();
  bs.forEach(b => {
    vivos.add(b.id); let el = txCards.get(b.id);
    const html = `${b.foto && fotoURL(b.foto) ? fotoImg(b.foto) : ''}<div><i>${fCorta(b.fecha)}</i><b><span>${esc(b.titulo)}</span></b></div>`, cls = `dx-tc${b.marca ? ' m-' + b.marca : ''}${foco === b.id ? ' foco' : ''}`;
    if (!el) { el = document.createElement('div'); el.dataset.tc = b.id; cap.appendChild(el); txCards.set(b.id, el); }
    if (el._h !== html) { el.innerHTML = html; el._h = html; } el.className = cls; el.style.setProperty('--c', colSec(b.sec));
    el.style.left = (pos[b.id][0] + 6) + 'px'; el.style.top = pos[b.id][1] + 'px';
  });
  txCards.forEach((el, id) => { if (!vivos.has(id)) { el.remove(); txCards.delete(id); } });
  txSin(); txCtl(); cargaFotos();
}
function txSin() {
  const S = $('#txSin'), sin = T.bloques.filter(b => !okF(b.fecha));
  if (!sin.length) { S.hidden = true; return; }
  S.innerHTML = `<span>Sin fecha: arrástrala a la línea</span>${sin.map(b => `<button class="chip" data-sinf="${b.id}" style="--c:${colSec(b.sec)}">${esc(corto(b.titulo, 40))}</button>`).join('')}`; S.hidden = false;
  S.querySelectorAll('[data-sinf]').forEach(ch => arrastraFantasma(ch, {
    espera: false,
    fantasma: () => { const d = document.createElement('div'); d.className = 'dx-tc fantasma'; d.style.setProperty('--c', colSec(pieza(ch.dataset.sinf).sec)); d.innerHTML = `<div><i>Suéltala en su fecha</i><b>${esc(pieza(ch.dataset.sinf).titulo)}</b></div>`; return d; },
    sobre: (x) => { const r = $('#txL').getBoundingClientRect(); const f = $('.fantasma i'); if (f) f.textContent = fCorta(aISO(tF(x - r.left))); },
    suelta: (x, y) => { const r = $('#txL').getBoundingClientRect(); if (y < r.top || y > r.bottom || document.elementFromPoint(x, y).closest('#txSin')) return; const b = pieza(ch.dataset.sinf); paso(); b.fecha = aISO(tF(x - r.left)); guarda(); txPinta(); toast(`«${corto(b.titulo, 30)}» fechada el ${fLarga(b.fecha)}.`, { txt: 'Deshacer', fn: deshaz }); },
    tap: () => { const b = pieza(ch.dataset.sinf); menu(ch.getBoundingClientRect(), b.titulo, 'Aún no tiene fecha.', [ask('Investiga', '¿Cuándo pasó?', `¿Cuándo pasó: ${b.titulo}?`, { cerca: b.id }, 'pri'), { txt: 'Ponerle fecha a mano', fn: () => pideFecha(b) }], false); }
  }));
}
function pideFecha(b) { pop(null, `<b>Fecha de «${esc(corto(b.titulo, 40))}»</b><div class="pop-f"><input type="date" value="${aISO(Date.now())}"><button class="b dark">Poner</button></div>`, d => { d.querySelector('button.b').onclick = () => { const v = d.querySelector('input').value; if (!v) return; paso(); b.fecha = v; guarda(); cierraPop(); txPinta(); }; }); }
function txCtl() {
  const C = $('#txCtl');
  C.innerHTML = `<div class="grupo-b"><button data-tc="carriles" aria-pressed="${txs.carriles}">${esMovil() ? 'Apartados' : 'Por apartado'}</button><button data-tc="linea" aria-pressed="${!txs.carriles}">${esMovil() ? 'Línea' : 'Una línea'}</button></div><div class="grupo-b"><button data-tc="hito">${esMovil() ? '+ Hito' : '+ Hito tuyo'}</button></div><div class="grupo-b"><button data-tc="-" aria-label="Alejar">−</button><button data-tc="fit">Encajar</button><button data-tc="+" aria-label="Acercar">+</button></div>`;
  C.querySelectorAll('[data-tc]').forEach(b => b.onclick = e => {
    const k = b.dataset.tc, W = $('#txL').clientWidth;
    if (k === 'carriles' || k === 'linea') { txs.carriles = k === 'carriles'; txs.y = 0; txPinta(); }
    else if (k === 'fit') txFit(true); else if (k === '+') txZoom(1.5, W / 2); else if (k === '-') txZoom(1 / 1.5, W / 2);
    else if (k === 'hito') nuevoHito(e, aISO(tF(W / 2)));
  });
}
function nuevoHito(ev, fecha) {
  pop(ev, `<b>Un hito tuyo</b><p>Algo que quieres situar en la línea, aunque no sea una pieza: «Empiezo a seguirlo», «Examen», «Vence el plazo».</p><div class="pop-f"><input type="text" data-ht placeholder="Qué pasó o qué marcas" aria-label="Hito"></div><div class="pop-f"><input type="date" data-hf value="${fecha}" aria-label="Fecha"><button class="b dark">Poner</button></div>`, d => {
    const ok = () => { const t = d.querySelector('[data-ht]').value.trim(), f = d.querySelector('[data-hf]').value; if (!t || !f) return d.querySelector('[data-ht]').focus({ preventScroll: true }); paso(); T.hitos.push({ id: nid('h'), fecha: f, txt: t }); guarda(); cierraPop(); txPinta(); toast('Hito puesto. Arrástralo para moverlo.'); };
    d.querySelector('button.b').onclick = ok; d.querySelector('[data-ht]').onkeydown = e => { if (e.key === 'Enter') ok(); }; setTimeout(() => d.querySelector('[data-ht]').focus({ preventScroll: true }), 30);
  });
}
function gestosTx() {
  const L = $('#txL');
  gestos(L, {
    down(p) {
      const t = p.t; if (t.closest('button')) return { modo: 'boton' };
      const h = t.closest('[data-hito]'); if (h) return { modo: 'hito', id: h.dataset.hito };
      const c = t.closest('[data-tc]'); if (c) return { modo: 'card', id: c.dataset.tc };
      return { modo: 'pan', x0s: txs.x0, ys: txs.y };
    },
    start(s) { if (s.modo === 'hito') paso(); if (s.modo === 'card') { s.modo = 'pan'; s.x0s = txs.x0; s.ys = txs.y; } if (txVueloF) cancelAnimationFrame(txVueloF); },
    move(s, p) {
      if (s.modo === 'pan') { txs.x0 = s.x0s + p.x - s.x0; txs.y = clamp(s.ys - (p.y - s.y0), 0, txs.maxY); txPinta(); }
      if (s.modo === 'hito') { const h = T.hitos.find(x => x.id === s.id), r = L.getBoundingClientRect(); h.fecha = aISO(tF(p.x - r.left)); txPinta(); }
    },
    up(s) { if (s.modo === 'hito') { guarda(); txPinta(); } },
    tap(s, p) {
      const ev = { clientX: p.x, clientY: p.y };
      if (s.modo === 'card') { foco = s.id; abreFicha(s.id); txPinta(); return; }
      if (s.modo === 'hito') { const h = T.hitos.find(x => x.id === s.id); return menu(ev, h.txt, 'Hito tuyo · ' + fLarga(h.fecha), [ask('Investiga', `¿Qué pasaba entonces con el tema?`, `¿Qué pasaba con ${T.titulo} hacia el ${fLarga(h.fecha)}?`, {}), { txt: 'Quitar el hito', cls: 'peligro', fn: () => { paso(); T.hitos = T.hitos.filter(x => x !== h); guarda(); txPinta(); } }], false); }
      if (s.modo === 'pan') { if (foco) { foco = null; cierraFicha(); } if (dobleTap('tx', p.x, p.y)) { const r = L.getBoundingClientRect(); nuevoHito(ev, aISO(tF(p.x - r.left))); } }
    },
    largo(s) { if (s.modo === 'pan') { const r = L.getBoundingClientRect(); vibra(); nuevoHito({ clientX: s.x, clientY: s.y }, aISO(tF(s.x - r.left))); } },
    pinch(f, cx, cy, dx) { const r = L.getBoundingClientRect(); txs.x0 += dx; txZoom(f, cx - r.left); },
    wheel(e) { const r = L.getBoundingClientRect(); if (e.ctrlKey || esRaton(e)) txZoom(Math.exp(-e.deltaY * (e.ctrlKey ? .012 : .0016)), e.clientX - r.left); else { txs.x0 -= e.deltaX; txs.y = clamp(txs.y + e.deltaY, 0, txs.maxY); txPinta(); } }
  });
  L.addEventListener('click', e => {
    const a = e.target.closest('[data-anio]'), mm = e.target.closest('[data-mes]'), g = e.target.closest('[data-gap]'), tit = T.titulo;
    if (a) { const y = +a.dataset.anio, n = txDatos().filter(b => b.fecha.startsWith(y)).length; menu(e, String(y), n ? `Tienes ${n} pieza${n > 1 ? 's' : ''} de ${y}.` : `Aún no tienes nada de ${y}.`, [{ txt: `Acercarme a ${y}`, cls: 'pri', fn: () => txAbrir(new Date(y, 0, 1).getTime(), new Date(y + 1, 0, 1).getTime()) }, ask('Investiga', `¿Qué pasó en ${y}?`, `¿Qué pasó en ${y} en relación con ${tit}?`, {}), ask('Relaciona', `¿Qué venía de antes de ${y}?`, `¿Qué antecedentes de ${tit} había antes de ${y}?`, {})], 'el año ' + y); }
    if (mm) { const [y, m2] = mm.dataset.mes.split('-').map(Number), nom = MESES[m2] + ' de ' + y; menu(e, nom[0].toUpperCase() + nom.slice(1), '', [{ txt: 'Acercarme a este mes', cls: 'pri', fn: () => txAbrir(new Date(y, m2, 1).getTime(), new Date(y, m2 + 1, 1).getTime()) }, ask('Investiga', `¿Qué pasó en ${nom}?`, `¿Qué pasó en ${nom} en relación con ${tit}?`, {}), ask('Relaciona', '¿Qué se decía entonces?', `¿Qué se decía en ${nom} sobre ${tit}?`, {})], nom); }
    if (g) { const bs = txDatos(), i = +g.dataset.gap, A = bs[i - 1], B = bs[i]; menu(e, 'Un hueco en tu línea', `Entre «${corto(A.titulo, 40)}» y «${corto(B.titulo, 40)}» no tienes nada.`, [{ txt: 'Abrir el hueco', etq: 'Acercarme', cls: 'pri', fn: () => txAbrir(msF(A.fecha), msF(B.fecha)) }, ask('Investiga', '¿Qué pasó entre medias?', `¿Qué pasó entre «${A.titulo}» y «${B.titulo}»?`, { cerca: A.id }), { txt: 'Poner un hito mío aquí', fn: () => nuevoHito(e, aISO((msF(A.fecha) + msF(B.fecha)) / 2)) }], 'ese periodo', { cerca: A.id }); }
  });
}

/* =====================================================================
   CAUSA Y EFECTO: una cadena que se reordena, se ramifica y se completa
   ===================================================================== */
function czAsegura() { if (!T.causa) T.causa = { cadena: cadenaDe().slice(), ramas: {}, porque: {} }; T.causa.ramas = T.causa.ramas || {}; T.causa.porque = T.causa.porque || {}; return T.causa; }
const elCz = id => { const b = pieza(id); if (b) return { id, titulo: b.titulo, texto: b.texto, foto: b.foto, sec: b.sec, marca: b.marca, tipo: 'pieza' }; const n = nota(id); return n ? { id, titulo: n.txt || 'Eslabón', texto: '', tipo: 'eslabon' } : null; };
function relEntre(a, b) { const r = aristas().find(x => x.clase !== 'nota' && ((x.a === a && x.b === b) || (x.a === b && x.b === a))); return r; }
function czPinta() {
  if (vista !== 'cz' || !activo()) return;
  const C = (T.causa) || { cadena: cadenaDe(), ramas: {}, porque: {} }, cad = C.cadena.filter(id => elCz(id)), ramas = C.ramas || {}, faltan = (T.analisis && T.analisis.faltan) || [];
  let h = `<button class="cz-borde" data-borde="ini"><b>¿Qué lo provocó?</b>Lo que hubo antes del primer eslabón</button><div class="cz-con"><span class="cz-fle"></span></div>`;
  cad.forEach((id, i) => {
    const e = elCz(id);
    if (i > 0) {
      const prev = cad[i - 1], falta = faltan.find(f => f.entre && ((f.entre[0] === prev && f.entre[1] === id) || (f.entre[1] === prev && f.entre[0] === id)) && !C.porque['f:' + prev + '>' + id]);
      const r = relEntre(prev, id), etq = C.porque[prev + '>' + id] || (r ? (r.porque || REL[r.tipo]) : 'lleva a');
      if (falta) h += `<div class="cz-hue" data-falta="${i}"><i>Falta un eslabón</i><p>${esc(falta.q)}</p><button data-fq="${i}">Investigarlo</button><button data-fe="${i}">Lo escribo yo</button></div>`;
      else h += `<div class="cz-con" data-con="${i}"><span class="cz-fle"></span><button class="cz-por" data-por="${i}">${esc(etq)}</button><button class="cz-ins" data-ins="${i}" aria-label="Meter un eslabón aquí" title="Meter un eslabón aquí">+</button></div>`;
    }
    const rs = (ramas[id] || []).map(elCz).filter(Boolean);
    h += `<div class="cz-col" data-col="${i}" data-id="${id}"><div class="cz-ramas" data-ramas="${id}">${rs.map(r => `<button class="cz-rama t-${r.tipo}" data-rama-id="${r.id}" data-de="${id}" style="--c:${r.sec ? colSec(r.sec) : '#999'}">${esc(corto(r.titulo, 60))}</button>`).join('')}<button class="cz-mas" data-rama="${id}">+ Otra causa</button></div>
<div class="cz-card t-${e.tipo}${e.marca ? ' m-' + e.marca : ''}" data-cz="${id}" style="--c:${e.sec ? colSec(e.sec) : '#999'}"><span class="num">${i + 1}</span>${e.foto && fotoURL(e.foto) ? `<div class="pz-foto">${fotoImg(e.foto)}</div>` : ''}<div class="pz-in">${e.tipo === 'eslabon' ? '<span class="pz-sec">Eslabón tuyo</span>' : ''}<b><span>${esc(e.titulo)}</span></b>${e.texto ? `<p>${esc(corto(e.texto, 110))}</p>` : ''}</div></div></div>`;
  });
  if (!cad.length) h += `<div class="cz-vacia"><b>Tu cadena está vacía</b>Arrastra aquí piezas de «Aún fuera de la cadena» y ordénalas de causa a efecto.</div>`;
  h += `<div class="cz-con"><span class="cz-fle"></span></div><button class="cz-borde" data-borde="fin"><b>¿Y después?</b>Qué puede venir ahora</button>`;
  $('#czFila').innerHTML = h;
  const usados = new Set(cad.concat(...Object.values(ramas))), fuera = T.bloques.filter(b => !usados.has(b.id));
  $('#czFuera').innerHTML = `<span>${fuera.length ? 'Aún fuera de la cadena: arrástralas dentro' : 'Todas tus piezas están en la cadena.'}</span>${fuera.map(b => `<button class="chip" data-fuera="${b.id}" style="--c:${colSec(b.sec)}">${esc(corto(b.titulo, 44))}</button>`).join('')}`;
  czBind(); cargaFotos();
}
function czBind() {
  const F = $('#czFila'), C = () => czAsegura(), tit = id => tituloDe(id);
  F.querySelectorAll('[data-por]').forEach(b => b.onclick = e => { const i = +b.dataset.por, cad = C().cadena, a = cad[i - 1], z = cad[i]; menu(e, `De «${corto(tit(a), 34)}» a «${corto(tit(z), 34)}»`, '', [
    { etq: 'Tú decides', txt: 'Escribir por qué lleva a lo siguiente', fn: () => pop(e, `<b>¿Por qué una lleva a la otra?</b><div class="pop-f"><input type="text" value="${esc(C().porque[a + '>' + z] || '')}" placeholder="«provocan las desconexiones»"><button class="b dark">Poner</button></div>`, d => { const ok = () => { paso(); C().porque[a + '>' + z] = d.querySelector('input').value.trim(); guarda(); cierraPop(); czPinta(); }; d.querySelector('button.b').onclick = ok; d.querySelector('input').onkeydown = ev => { if (ev.key === 'Enter') ok(); }; setTimeout(() => d.querySelector('input').focus({ preventScroll: true }), 30); }) },
    { etq: 'Meter un eslabón', txt: 'Hay algo entre las dos', fn: () => czInserta(e, i) },
    ask('Contrasta', '¿Seguro que una lleva a la otra?', `¿Es seguro que «${tit(a)}» llevó a «${tit(z)}»? ¿Qué otras causas hay?`, { cerca: a }),
    ask('Investiga', '¿Qué pasó entre medias?', `¿Qué pasó entre «${tit(a)}» y «${tit(z)}»?`, { cerca: a })], 'ese paso', { cerca: a }); });
  F.querySelectorAll('[data-ins]').forEach(b => b.onclick = e => czInserta(e, +b.dataset.ins));
  F.querySelectorAll('[data-fq]').forEach(b => b.onclick = () => { const i = +b.dataset.fq, cad = C().cadena, f = T.analisis.faltan.find(x => x.entre.includes(cad[i])); preguntaTema(f.q, { cerca: cad[i - 1] }); });
  F.querySelectorAll('[data-fe]').forEach(b => b.onclick = e => czInserta(e, +b.dataset.fe));
  F.querySelectorAll('[data-rama]').forEach(b => b.onclick = e => czRama(e, b.dataset.rama));
  F.querySelectorAll('[data-borde]').forEach(b => b.onclick = () => { const cad = C().cadena.filter(id => elCz(id)); if (!cad.length) return preguntaTema(`¿Qué causas y qué consecuencias tiene ${T.titulo || 'este tema'}?`, {}); if (b.dataset.borde === 'ini') preguntaTema(`¿Qué provocó «${tit(cad[0])}»? ¿Qué hubo antes?`, { cerca: cad[0] }); else preguntaTema(`¿Qué consecuencias puede tener «${tit(cad[cad.length - 1])}»?`, { cerca: cad[cad.length - 1] }); });
  // arrastrar para reordenar: tarjetas de la cadena, ramas y piezas de fuera
  const arrastrables = [...F.querySelectorAll('[data-cz]'), ...F.querySelectorAll('[data-rama-id]'), ...$('#czFuera').querySelectorAll('[data-fuera]')];
  arrastrables.forEach(el => {
    const id = el.dataset.cz || el.dataset.ramaId || el.dataset.fuera;
    arrastraFantasma(el, {
      espera: tactil, // en táctil, toque largo para no pelear con el desplazamiento
      fantasma: () => { const d = el.cloneNode(true); d.classList.add('fantasma'); d.style.width = el.offsetWidth + 'px'; return d; },
      empieza: () => el.classList.add('levantada'),
      sobre: (x, y) => { const S = $('#czS'), r = S.getBoundingClientRect(); if (x > r.right - 60) S.scrollLeft += 16; if (x < r.left + 60) S.scrollLeft -= 16; if (y > r.bottom - 50) S.scrollTop += 14; if (y < r.top + 50) S.scrollTop -= 14; czMarca(x, y, id); },
      suelta: (x, y) => { el.classList.remove('levantada'); czSuelta(x, y, id); },
      cancela: () => { el.classList.remove('levantada'); czMarca(-1, -1); },
      tap: () => { if (el.dataset.cz && pieza(id)) { abreFicha(id); } else if (el.dataset.ramaId) czMenuRama(el, id, el.dataset.de); else if (el.dataset.fuera) abreFicha(id); else if (nota(id)) czMenuEslabon(el, id); }
    });
  });
}
let czDest = null;
function czMarca(x, y, id) {
  $$('.cz-col').forEach(c => c.classList.remove('antes', 'despues')); $$('.cz-ramas').forEach(c => c.classList.remove('diana')); $('#czFuera').classList.remove('diana'); czDest = null;
  if (x < 0) return;
  const bajo = document.elementFromPoint(x, y); if (!bajo) return;
  if (bajo.closest('#czFuera')) { $('#czFuera').classList.add('diana'); czDest = { fuera: true }; return; }
  const ra = bajo.closest('[data-ramas]'); if (ra && ra.dataset.ramas !== id) { ra.classList.add('diana'); czDest = { rama: ra.dataset.ramas }; return; }
  const cols = $$('.cz-col'), vert = esMovil(); if (!cols.length) { czDest = { idx: 0 }; return; }
  let idx = cols.length; for (let i = 0; i < cols.length; i++) { const r = cols[i].querySelector('.cz-card').getBoundingClientRect(); if (vert ? y < r.top + r.height / 2 : x < r.left + r.width / 2) { idx = i; break; } }
  if (idx < cols.length) cols[idx].classList.add('antes'); else cols[cols.length - 1].classList.add('despues');
  czDest = { idx };
}
function czSuelta(x, y, id) {
  czMarca(x, y, id); const d = czDest; czMarca(-1, -1); if (!d) return;
  paso(); const C = czAsegura(), viejo = C.cadena.indexOf(id);
  C.cadena = C.cadena.filter(z => z !== id); Object.keys(C.ramas).forEach(k => { C.ramas[k] = C.ramas[k].filter(z => z !== id); });
  if (d.fuera) { if (C.ramas[id]) delete C.ramas[id]; toast('Fuera de la cadena.', { txt: 'Deshacer', fn: deshaz }); }
  else if (d.rama) { C.ramas[d.rama] = (C.ramas[d.rama] || []).concat(id); toast(`Ahora es otra causa de «${corto(tituloDe(d.rama), 34)}».`); }
  else { let i = d.idx; if (viejo > -1 && viejo < i) i--; C.cadena.splice(i, 0, id); }
  guarda(); czPinta();
}
function czInserta(ev, i) {
  const C = czAsegura(), a = C.cadena[i - 1], z = C.cadena[i];
  pop(ev, `<b>Meter un eslabón</b><p>Entre «${esc(corto(tituloDe(a), 40))}» y «${esc(corto(tituloDe(z), 40))}».</p><div class="pop-f"><input type="text" placeholder="Qué pasó entre medias" aria-label="Eslabón"><button class="b dark">Meter</button></div><div class="pop-acc"><button data-ia><i>Investiga</i>¿Qué pasó entre las dos?</button></div>`, d => {
    const ok = () => { const v = d.querySelector('input').value.trim(); if (!v) return d.querySelector('input').focus({ preventScroll: true }); paso(); const pa = posDe(a) || [0, 0], pz = posDe(z) || [300, 0]; const n = { id: nid('n'), x: (pa[0] + pz[0]) / 2, y: (pa[1] + pz[1]) / 2 + 60, txt: v, entre: [a, z].filter(pieza), tipo: 'eslabon' }; T.notas.push(n); C.cadena.splice(i, 0, n.id); C.porque['f:' + a + '>' + z] = '1'; guarda(); cierraPop(); czPinta(); toast('Eslabón metido. También aparece como nota en Conexiones.'); };
    d.querySelector('button.b').onclick = ok; d.querySelector('input').onkeydown = e => { if (e.key === 'Enter') ok(); }; setTimeout(() => d.querySelector('input').focus({ preventScroll: true }), 30);
    d.querySelector('[data-ia]').onclick = () => preguntaTema(`¿Qué pasó entre «${tituloDe(a)}» y «${tituloDe(z)}»?`, { cerca: a });
  });
}
function czRama(ev, id) {
  const C = czAsegura(), usados = new Set(C.cadena.concat(...Object.values(C.ramas))), fuera = T.bloques.filter(b => !usados.has(b.id));
  pop(ev, `<b>Otra causa de «${esc(corto(tituloDe(id), 40))}»</b><p>Las cosas rara vez tienen una sola causa.</p>${fuera.length ? `<div class="pop-acc">${fuera.map(b => `<button data-f="${b.id}"><i>Una pieza tuya</i>${esc(b.titulo)}</button>`).join('')}</div>` : ''}<div class="pop-f"><input type="text" placeholder="O escríbela tú" aria-label="Otra causa"><button class="b dark">Poner</button></div><div class="pop-acc"><button data-ia><i>Investiga</i>¿Qué otras causas hubo?</button></div>`, d => {
    d.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { paso(); C.ramas[id] = (C.ramas[id] || []).concat(b.dataset.f); guarda(); cierraPop(); czPinta(); });
    const ok = () => { const v = d.querySelector('input').value.trim(); if (!v) return; paso(); const p = posDe(id) || [0, 0]; const n = { id: nid('n'), x: p[0], y: p[1] - 260, txt: v, entre: pieza(id) ? [id] : [], tipo: 'eslabon' }; T.notas.push(n); C.ramas[id] = (C.ramas[id] || []).concat(n.id); guarda(); cierraPop(); czPinta(); };
    d.querySelector('button.b').onclick = ok; d.querySelector('input').onkeydown = e => { if (e.key === 'Enter') ok(); };
    d.querySelector('[data-ia]').onclick = () => preguntaTema(`¿Qué otras causas hubo de «${tituloDe(id)}»?`, { cerca: id });
  });
}
function czMenuRama(el, id, de) {
  const C = czAsegura(); menu(el.getBoundingClientRect(), tituloDe(id), `Otra causa de «${corto(tituloDe(de), 40)}».`, [
    { txt: 'Pasarla a la cadena, justo antes', fn: () => { paso(); C.ramas[de] = C.ramas[de].filter(z => z !== id); C.cadena.splice(C.cadena.indexOf(de), 0, id); guarda(); czPinta(); } },
    ask('Investiga', '¿Cuánto pesó esta causa?', `¿Cuánto pesó «${tituloDe(id)}» en «${tituloDe(de)}»?`, { cerca: id }),
    { txt: 'Quitarla de las causas', cls: 'peligro', fn: () => { paso(); C.ramas[de] = C.ramas[de].filter(z => z !== id); guarda(); czPinta(); } }], false);
}
function czMenuEslabon(el, id) { const n = nota(id); menu(el.getBoundingClientRect(), n.txt, 'Eslabón tuyo, por investigar.', [ask('Investiga', 'Preguntárselo a la IA', n.txt, { cerca: id }, 'pri'), { txt: 'Sacarlo de la cadena', cls: 'peligro', fn: () => { paso(); const C = czAsegura(); C.cadena = C.cadena.filter(z => z !== id); guarda(); czPinta(); } }], false); }

/* =====================================================================
   VISTAS, TECLADO Y ARRANQUE
   ===================================================================== */
let vista = 'cx';
function cambiaVista(v) {
  vista = v; cierraPop(); $$('.dx-toast').forEach(x => x.remove());
  $('#vCx').hidden = v !== 'cx'; $('#vTx').hidden = v !== 'tx'; $('#vCz').hidden = v !== 'cz';
  $('#ficha').hidden = true; $('#bolsillo').hidden = true; foco = null; sel.clear(); relacionando = null; modo(null);
  $('#buscarW').style.display = v === 'cx' ? '' : 'none';
  repinta();
  if (v === 'tx' && txs.ppd == null && activo()) { txFit(); txPinta(); }
}
function repinta() { if (vista === 'cx') cxPinta(); else if (vista === 'tx') txPinta(); else czPinta(); selbar(); sigue(); }
function ponFondo(f) { R.dataset.fondo = f; try { localStorage.setItem('aa_dash_fondo', f); } catch (e) {} $$('[data-fondo-b]').forEach(b => b.setAttribute('aria-pressed', b.dataset.fondoB === f)); if (T && activo()) { pintaAristas(); mini(); } }
function ayuda() {
  pop(null, `<b>Atajos de teclado</b><div class="ayuda-k">${[['N', 'Nota nueva'], ['G', 'Agrupar la selección en una zona'], ['1 · 2 · 3', 'Importante · Dudosa · Descartada'], ['R', 'Relacionar la pieza enfocada'], ['Mayús + arrastrar', 'Rodear con el lazo'], ['Mayús + clic', 'Añadir a la selección'], ['Ctrl/Cmd + A', 'Seleccionar todo'], ['Flechas', 'Mover la selección (Mayús: más)'], ['Supr', 'Quitar notas seleccionadas'], ['/', 'Buscar en el mapa'], ['F', 'Encajar todo'], ['+ · −', 'Acercar · alejar'], ['Ctrl/Cmd + Z', 'Deshacer (Mayús: rehacer)'], ['Esc', 'Salir del foco o de la selección'], ['Doble clic en vacío', 'Nota nueva ahí']].map(([k, t]) => `<kbd>${k}</kbd><span>${t}</span>`).join('')}</div>`);
}
addEventListener('keydown', e => {
  if (!activo() || !T) return;
  const enCampo = e.target.closest && e.target.closest('input,textarea,select,[contenteditable="true"]');
  const mod = e.ctrlKey || e.metaKey;
  if (mod && e.key.toLowerCase() === 'z') { if (enCampo) return; e.preventDefault(); e.shiftKey ? rehaz() : deshaz(); return; }
  if (mod && e.key.toLowerCase() === 'y') { if (enCampo) return; e.preventDefault(); rehaz(); return; }
  if (e.key === 'Escape') { if (enCampo && e.target.id === 'busca') { busca = ''; e.target.value = ''; e.target.blur(); estados(); $('#buscaN').textContent = ''; return; } cierraPop(); if (relacionando) { relacionando = null; modo(null); } if (temp) { temp = null; } sel.clear(); if (foco) desenfoca(true); foco = null; cierraFicha(); repinta(); return; }
  if (enCampo || vista !== 'cx') { if (!enCampo && vista === 'tx' && (e.key === 'f' || e.key === 'F')) txFit(true); return; }
  const k = e.key, ids = sel.size ? [...sel] : foco ? [foco] : [];
  if (mod && k.toLowerCase() === 'a') { e.preventDefault(); visibles().forEach(id => sel.add(id)); estados(); selbar(); return; }
  if (mod) return;
  if (k === 'n' || k === 'N') { e.preventDefault(); accionHerr('nota'); }
  else if (k === 'g' || k === 'G') { e.preventDefault(); accionHerr('zona'); }
  else if (k === '1' || k === '2' || k === '3') { if (ids.length) marca(ids, ['imp', 'duda', 'desc'][+k - 1]); else toast('Toca o selecciona primero una pieza.'); }
  else if ((k === 'r' || k === 'R') && foco && pieza(foco)) empiezaRelacionar(foco);
  else if (k === 'f' || k === 'F') encaja(null, true);
  else if (k === '/') { e.preventDefault(); $('#busca').focus({ preventScroll: true }); }
  else if (k === '+' || k === '=') { const L = $('#cxL'); zoomEn(1.25, L.clientWidth / 2, L.clientHeight / 2); }
  else if (k === '-') { const L = $('#cxL'); zoomEn(.8, L.clientWidth / 2, L.clientHeight / 2); }
  else if (k === '?') ayuda();
  else if ((k === 'Delete' || k === 'Backspace') && ids.length) { const ns = ids.filter(nota); if (ns.length) quitaNotas(ns); else toast('Las piezas no se borran aquí: márcalas como descartadas (3).'); }
  else if (k.startsWith('Arrow') && sel.size) { e.preventDefault(); if (!e.repeat) paso(); const d = e.shiftKey ? 50 : 10, dx = k === 'ArrowLeft' ? -d : k === 'ArrowRight' ? d : 0, dy = k === 'ArrowUp' ? -d : k === 'ArrowDown' ? d : 0; sel.forEach(id => { const p = posDe(id); ponPos(id, p[0] + dx, p[1] + dy); }); mueveEls(); pintaAristas(); guarda(); }
});

/* ---------- el contenedor: se construye una vez; pintaTema() lo vuelve a enganchar ---------- */
const ICV = {
  volver: '<svg class="ic" viewBox="0 0 20 20"><path d="M12.5 4.5 7 10l5.5 5.5"/></svg>',
  ancho: '<svg class="ic" viewBox="0 0 20 20"><path d="M3.5 7.5v-4h4M16.5 7.5v-4h-4M3.5 12.5v4h4M16.5 12.5v4h-4"/></svg>',
  estrecho: '<svg class="ic" viewBox="0 0 20 20"><path d="M7.5 3.5v4h-4M12.5 3.5v4h4M7.5 16.5v-4h-4M12.5 16.5v-4h4"/></svg>',
  chat: '<svg class="ic" viewBox="0 0 20 20"><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h9A1.5 1.5 0 0 1 16 5.5v6a1.5 1.5 0 0 1-1.5 1.5H9l-3.5 3v-3A1.5 1.5 0 0 1 4 11.5z"/></svg>',
  fondo: '<svg class="ic" viewBox="0 0 20 20"><circle cx="10" cy="10" r="6.5"/><path d="M10 3.5a6.5 6.5 0 0 0 0 13z" fill="currentColor"/></svg>'
};
const VISTAS_D = [['apartados', 'Apartados'], ['conexiones', 'Conexiones'], ['tiempo', 'Tiempo'], ['causa', 'Causa y efecto']];
function construye() {
  R = document.createElement('div'); R.id = 'dx'; R.dataset.fondo = 'mesa';
  R.innerHTML = `<header class="dx-cab">
  <button class="icb dx-volver" id="bVolver" aria-label="Volver a tu composición" title="Volver a tu composición">${ICV.volver}</button>
  <div class="dx-tit"><small>Tu tema</small><h1 id="titulo"></h1></div>
  <nav class="vistas" role="tablist" aria-label="Cómo ver tu composición">${VISTAS_D.map(([k, n]) => `<button role="tab" data-vistad="${k}" aria-selected="false">${n}</button>`).join('')}</nav>
  <div class="barra-der">
    <span class="dx-ia" id="dxIA" hidden><i></i>La IA busca relaciones…</span>
    <label class="buscar" id="buscarW"><svg class="ic" viewBox="0 0 20 20"><circle cx="9" cy="9" r="5"/><path d="m13 13 3.5 3.5"/></svg><span class="sr">Buscar en el mapa</span><input id="busca" placeholder="Buscar en el mapa  /" autocomplete="off"><span class="n" id="buscaN"></span></label>
    <button class="icb" id="bDeshacer" aria-label="Deshacer" title="Deshacer (Ctrl+Z)"><svg class="ic" viewBox="0 0 20 20"><path d="M7 5 3.5 8.5 7 12"/><path d="M4 8.5h8a4 4 0 0 1 0 8H9"/></svg></button>
    <button class="icb" id="bRehacer" aria-label="Rehacer" title="Rehacer (Mayús+Ctrl+Z)"><svg class="ic" viewBox="0 0 20 20"><path d="M13 5l3.5 3.5L13 12"/><path d="M16 8.5H8a4 4 0 0 0 0 8h3"/></svg></button>
    <button class="icb solo-esc" id="bAyuda" aria-label="Atajos de teclado" title="Atajos (?)">?</button>
    <button class="icb solo-esc" id="bFondo" aria-label="Cambiar el fondo" title="Fondo: Mesa o Papel">${ICV.fondo}</button>
    <button class="icb pri" id="bChat" title="Abrir el chat para investigar">${ICV.chat}<span>Investigar</span></button>
    <button class="icb solo-esc" id="bAncho" aria-label="Ampliar el panel" title="Ampliar el panel">${ICV.ancho}</button>
  </div>
</header>
<div class="dx-cuerpo"><section class="escena" id="escena">
  <div class="vista" id="vCx">
    <div class="lienzo" id="cxL" aria-label="Mapa de conexiones">
      <div class="mundo" id="mundo"><div id="cxGrupos"></div><svg id="cxSvg"></svg><div id="cxItems"></div><div id="cxEtq"></div></div>
      <svg id="lazo"></svg>
    </div>
    <div class="herr" id="herr" role="toolbar" aria-label="Herramientas del mapa"></div>
    <div class="selbar" id="selbar" hidden></div>
    <div class="dx-modo" id="modo" hidden></div>
    <div class="zoomctl" role="group" aria-label="Zoom"><button data-z="-" aria-label="Alejar">−</button><button class="pct" data-z="100" id="pct" title="Volver al 100 %">100 %</button><button data-z="+" aria-label="Acercar">+</button><button data-z="fit" aria-label="Encajar todo" title="Encajar todo (F)">${ICV.ancho}</button></div>
    <canvas id="mini" aria-label="Minimapa"></canvas>
  </div>
  <div class="vista" id="vTx" hidden>
    <div class="tx-l" id="txL"><div id="txRej"></div><div id="txCards"></div><div id="txEje"></div></div>
    <div class="tx-sin" id="txSin" hidden></div>
    <div class="tx-ctl" id="txCtl"></div>
  </div>
  <div class="vista" id="vCz" hidden>
    <div class="czv"><p class="cz-ayuda">Arrastra para reordenar la cadena. Suelta encima de un eslabón para hacerlo causa suya.</p><div class="cz-s" id="czS"><div class="cz-fila" id="czFila"></div></div><div class="cz-fuera" id="czFuera"></div></div>
  </div>
  <div class="sigue" id="sigue" hidden></div>
  <aside class="dx-ficha" id="ficha" hidden aria-label="Ficha"></aside>
  <aside class="dx-bols" id="bolsillo" hidden aria-label="Tu bolsillo"></aside>
</section></div>`;
  let f = 'mesa'; try { f = localStorage.getItem('aa_dash_fondo') || 'mesa'; } catch (e) {}
  ponFondo(f);
  $$('[data-vistad]').forEach(b => b.onclick = () => api.vista(b.dataset.vistad));
  $('#bVolver').onclick = () => api.vista('apartados');
  $('#bFondo').onclick = () => { ponFondo(R.dataset.fondo === 'mesa' ? 'papel' : 'mesa'); toast(R.dataset.fondo === 'mesa' ? 'Fondo Mesa: oscuro, para que destaquen las fotos.' : 'Fondo Papel: claro, para imprimir o con mucha luz.'); };
  $('#bDeshacer').onclick = deshaz; $('#bRehacer').onclick = rehaz; $('#bAyuda').onclick = ayuda;
  $('#bChat').onclick = () => api.chat(true);
  $('#bAncho').onclick = () => api.ancho();
  $$('.zoomctl [data-z]').forEach(b => b.onclick = () => { const L = $('#cxL'), z = b.dataset.z; if (z === 'fit') encaja(null, true); else if (z === '100') { const c = aMundo(rectL().left + L.clientWidth / 2, rectL().top + L.clientHeight / 2); vuela({ k: 1, x: L.clientWidth / 2 - c[0], y: L.clientHeight / 2 - c[1] }); } else zoomEn(z === '+' ? 1.3 : 1 / 1.3, L.clientWidth / 2, L.clientHeight / 2); });
  const bi = $('#busca'); bi.oninput = () => { busca = bi.value.trim(); buscaI = 0; estados(); pintaAristas(); const ids = visibles().filter(id => busca && coincide(id)); $('#buscaN').textContent = busca ? (ids.length ? ids.length + (ids.length === 1 ? ' pieza' : ' piezas') : 'nada') : ''; };
  bi.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); saltaBusca(); buscaI++; } };
  gestosCx(); gestosMini(); gestosTx();
  // cambia el tamaño (ampliar, girar el móvil, abrir el chat encima): recolocar sin perder la cámara
  let tr, ultimo = '';
  const ro = new ResizeObserver(() => { const e = $('#escena'), k = e.clientWidth + 'x' + e.clientHeight; if (k === ultimo || !e.clientWidth) return; ultimo = k; clearTimeout(tr); tr = setTimeout(() => { if (!activo()) return; herr(); if (vista === 'cx' && !camLista) { cxPinta(); encaja(); camLista = true; } else repinta(); }, 90); });
  ro.observe($('#escena'));
}
function activo() { return !!R && R.isConnected && R.getClientRects().length > 0; }
let camLista = false;
// pintaTema() de la app llama aquí cada vez que reconstruye el tema
function monta(slot, o) {
  const t = api.tema(); if (!t || !slot) return;
  if (!R) construye();
  if (!T || T.id !== t.id) { pila.length = 0; pilaR.length = 0; foco = null; sel.clear(); txs.ppd = null; txs.y = 0; camLista = false; filtro.secs.clear(); filtro.marca = 'todo'; busca = ''; $('#busca').value = ''; $('#buscaN').textContent = ''; els.forEach(el => el.remove()); els.clear(); txCards.forEach(el => el.remove()); txCards.clear(); }
  T = t; normaliza(T);
  if (R.parentNode !== slot) slot.appendChild(R);
  R.classList.toggle('es-ancho', !!o.ancho);
  const bA = $('#bAncho'); bA.innerHTML = o.ancho ? ICV.estrecho : ICV.ancho; bA.title = bA.ariaLabel = o.ancho ? 'Volver a ver el chat al lado' : 'Ampliar el panel (esconde el chat)';
  $('#titulo').textContent = T.titulo || 'Tu tema';
  $$('[data-vistad]').forEach(b => b.setAttribute('aria-selected', b.dataset.vistad === o.vista));
  $('#dxIA').hidden = !o.analizando;
  const v = { conexiones: 'cx', tiempo: 'tx', causa: 'cz' }[o.vista] || 'cx';
  if (v !== vista) cambiaVista(v); else repinta();
  if (activo()) {
    if (vista === 'cx' && !camLista) { encaja(); camLista = true; }
    if (vista === 'tx' && txs.ppd == null) { txFit(); txPinta(); }
  }
  botonesHist(); animaRecien();
}
function sale() { cierraPop(); if (R) { $$('.dx-toast,.fantasma').forEach(x => x.remove()); } }
// para pruebas
window.dash = { T: () => T, cam, sel, cambiaVista: v => api.vista({ cx: 'conexiones', tx: 'tiempo', cz: 'causa' }[v] || v), enfoca, encaja, ordena, nuevaZona, deshaz, rehaz, txs, activo, posDe, sitioLibre };
return { monta, colocaNueva, activo, sale, abreFicha: id => { if (activo() && vista === 'cx') enfoca(id); } };
};
