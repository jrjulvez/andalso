/* and also · APP · cliente: la única capa entre las pantallas y el motor (encargo 09, 05-CONTRATO.md § 3)
 *
 *   andalsoCliente.reconoce(comienzo)                 → { puerta, tipo, duda }                  sin IA
 *   andalsoCliente.empezar(proyecto|null, comienzo, o) → Promise<{ proyecto, puerta, tipo, duda, entrada, sep, informe, opciones, origen, aviso }>
 *   andalsoCliente.opciones(proyecto, o)              → [Opcion]                                sin IA
 *   andalsoCliente.investigar(proyecto, pedido, o)    → Promise<{ proyecto, hechos, informe } | { error }>
 *   andalsoCliente.publicar(proyecto, obra)           → Promise<{ id, url } | { error }>
 *   andalsoCliente.diario(proyectos, hoy)             → lo que ha cambiado, fechas, a medias, repaso, entre
 *   andalsoCliente.migra(tema)                        → el proyecto en núcleo 2 (05-CONTRATO § 7)
 *
 * Con código de invitación, habla con el motor en el servidor (POST /empezar, /investigar, /relaciones, /redacta; 12-INTERMEDIARIO § 2).
 * Lo que va sin IA (incorporar lo grabado, la nota, las opciones, la guarda, las vistas) lo hace el motor cargado en la página.
 * Si no, usa RESPUESTAS GRABADAS: el ejemplo del euríbor (app/datos/ejemplo-euribor.json), los ejemplos de las láminas
 * cuando existan, y las separaciones reales del banco de pruebas (docs/banco/*.json). Lo que necesita IA y no tiene
 * grabación devuelve { error: 'sin IA' } y la pantalla lo dice; todo lo demás funciona igual.
 * Las pantallas no saben de dónde sale cada cosa.
 */
(function (raiz) {
'use strict';
const API = 'https://api.andalso.news/';
const M = () => raiz.andalsoMotor || {};
const lista = x => (Array.isArray(x) ? x : []);
const copia = o => JSON.parse(JSON.stringify(o));
const ahoraISO = () => new Date().toISOString();

/* ---------- texto ---------- */
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  .replace(/\p{Extended_Pictographic}|️/gu, ' ').replace(/[^a-z0-9ñ%€ ]+/g, ' ').replace(/\s+/g, ' ').trim();
const VACIAS = new Set('que los las del por con una para como mas pero sus este esta esto ese eso son hay han fue ser muy sin sobre entre desde hasta cuando donde quien cual tiene tienen todo todos'.split(' '));
const palabras = s => new Set(norm(s).split(' ').filter(w => w.length > 2 && !VACIAS.has(w)));
const jaccard = (a, b) => { const A = palabras(a), B = palabras(b); if (!A.size || !B.size) return 0; let c = 0; A.forEach(w => { if (B.has(w)) c++; }); return c / (A.size + B.size - c); };
const cubre = (pide, en) => { const A = palabras(pide), B = palabras(en); if (!A.size) return 0; let c = 0; A.forEach(w => { if (B.has(w)) c++; }); return c / A.size; };
function huella(s) { let h = 0x811c9dc5; const t = norm(s); for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); }
const huellaHecho = h => huella(h.enunciado + '|' + (h.cifra ? h.cifra.valor + (h.cifra.unidad || '') : ''));

/* el nombre corto de un hecho: el del motor; si no, el arranque del enunciado (como hacen las vistas) */
function corto(h) {
  if (!h) return '';
  if (h.corto) return h.corto;
  let t = String(h.enunciado || '').replace(/\s+/g, ' ').trim();
  const c = t.search(/[,;:(]/); if (c > 18 && c < 70) t = t.slice(0, c);
  if (t.length > 64) t = t.slice(0, 64).replace(/\s+\S*$/, '') + '…';
  return t.replace(/\.$/, '');
}
/* la pregunta del hecho para el repaso y «Ponte a prueba» (05 § 2.2): la que trae el motor; en lo guardado antes de la fase 4,
   la que saca el motor con reglas; si no sale, vacía (mejor ninguna que una de plantilla) */
function pregunta(h) {
  if (!h) return '';
  if (typeof h.pregunta === 'string') return h.pregunta.trim();
  const S = M().separar;
  try { return S && typeof S.preguntaDe === 'function' ? String(S.preguntaDe(h) || '') : ''; } catch (e) { return ''; }
}
/* la cifra de un enunciado, para lo grabado que aún no la trae (05-CONTRATO § 2.2): solo % y €, que no engañan */
function cifraDe(enunciado) {
  const t = String(enunciado || '');
  const m = t.match(/(\d{1,3}(?:\.\d{3})+|\d+)(?:,(\d+))?\s?(%|€|euros)/);
  if (!m) return null;
  const valor = Number(m[1].replace(/\./g, '') + (m[2] ? '.' + m[2] : ''));
  if (!isFinite(valor)) return null;
  return { valor, unidad: m[3] === '%' ? '%' : '€' };
}

/* ---------- el código de invitación y el intermediario (12-INTERMEDIARIO § 2) ----------
   Con invitación, la app llama a las rutas del motor en el servidor: POST /empezar, /investigar, /relaciones y /redacta.
   Manda la entrada y el proyecto; las instrucciones, los dominios fiables y los topes los pone el servidor.
   Nunca manda cuerpos de mensajes de la IA. */
const codigo = () => { try { return localStorage.getItem('aa_codigo') || ''; } catch (e) { return ''; } };
const conServidor = () => !!codigo();
const ESPERA = 150000;   // 2 min y medio: una operación puede encadenar dos o tres llamadas y esperar cola
const TIPO_POR_CODIGO = { 400: 'peticion', 409: 'ocupado', 422: 'motor', 429: 'cupo', 502: 'formato', 503: 'ocupada' };
// lo que ve la persona: una sola voz (marca/VOZ.md), sin «operaciones», «motor» ni «nosotros»; el texto del servidor solo si el tipo no se conoce
const MENSAJE = {
  cupo: 'Hoy ya has preguntado lo tuyo. Mañana vuelves a tener 5. Mientras, relaciona lo que tienes: eso no gasta.',
  ocupado: 'Ya tienes otra pregunta en marcha. Cuando termine, sigue con esta: esta no ha gastado.',
  cola: 'Hay mucha gente usando and also ahora mismo. No ha gastado: prueba otra vez en un minuto.',
  ocupada: 'La IA está saturada ahora mismo; se ha intentado tres veces. No ha gastado: prueba otra vez en un minuto.',
  formato: 'La IA ha contestado algo que no se puede leer. Prueba otra vez.',
  peticion: 'Eso no se puede mandar así: es demasiado largo o el enlace no es público.',
  motor: 'Con esto no ha salido. Prueba con otro texto o con el enlace.',
  espera: 'Ha tardado más de dos minutos y se ha dejado. Prueba otra vez en un rato.',
  red: 'Sin conexión. Lo que no necesita IA sigue funcionando.'
};
const REINTENTA = new Set(['ocupado', 'cola', 'ocupada', 'formato', 'espera', 'red']);
const falla = (tipo, mensaje, status) => ({ error: MENSAJE[tipo] || mensaje || MENSAJE.red, tipo, status: status || 0, reintentar: REINTENTA.has(tipo) });
/* el cupo del día: lo dice /yo y lo repite cada operación (servidor.cupo); la barra lo escucha */
let cupo = null;
const atentos = [];
function ponCupo(c) { if (!c || typeof c !== 'object') return; cupo = Object.assign({}, cupo || {}, c); atentos.forEach(f => { try { f(cupo); } catch (e) { /* nada */ } }); }
const cabeceras = () => ({ 'content-type': 'application/json', 'x-andalso-codigo': codigo() });
async function servidor(ruta, cuerpo) {
  const ctl = typeof AbortController === 'function' ? new AbortController() : null;
  const reloj = ctl ? setTimeout(() => ctl.abort(), ESPERA) : 0;
  let r;
  try { r = await fetch(API + ruta, { method: 'POST', headers: cabeceras(), body: JSON.stringify(cuerpo), signal: ctl ? ctl.signal : undefined }); }
  catch (e) { return falla(e && e.name === 'AbortError' ? 'espera' : 'red'); }
  finally { clearTimeout(reloj); }
  const j = await r.json().catch(() => null);
  if (!r.ok || !j || j.error) {
    const er = j && j.error, tipo = (er && er.type) || TIPO_POR_CODIGO[r.status] || 'red';
    if (tipo === 'cupo') ponCupo({ quedan: 0 });
    return falla(tipo, er && typeof er === 'object' ? er.message : typeof er === 'string' ? er : '', r.status);
  }
  if (j.servidor && j.servidor.cupo) ponCupo(j.servidor.cupo);
  return j;
}
/* quién eres y cuántas operaciones te quedan hoy (GET /yo, campo operaciones) */
async function yo() {
  if (!codigo()) return null;
  try {
    const r = await fetch(API + 'yo', { headers: { 'x-andalso-codigo': codigo() } });
    if (!r.ok) return null;
    const j = await r.json();
    if (j && j.operaciones) ponCupo(j.operaciones);
    return j;
  } catch (e) { return null; }
}
const sinVacios = o => { Object.keys(o).forEach(k => { if (o[k] === undefined || o[k] === null || o[k] === '' || (Array.isArray(o[k]) && !o[k].length)) delete o[k]; }); return o; };
/* lo que se manda de un proyecto: sin los campos que solo usa esta pantalla */
const paraServidor = p => { if (!p) return undefined; const q = copia(p); delete q.provisional; delete q.visto; return q; };

/* ---------- la sincronización de proyectos con /temas (12-INTERMEDIARIO § 7) ----------
   Como mucho una subida por proyecto cada 60 s, y siempre al salir de la página (fetch con keepalive).
   Solo con invitación. Gana el mod mayor; el servidor rechaza lo más antiguo. */
const SYNC_CADA = 60000;
const pendientes = new Map();   // id → proyecto por subir
const subido = new Map();       // id → ms de la última subida
let relojSync = 0;
function sincroniza(p) {
  if (!codigo() || !p || !p.id || p.provisional) return;
  pendientes.set(p.id, p);
  programaSync();
}
function programaSync() {
  if (relojSync || !pendientes.size) return;
  const ahora = Date.now();
  const listo = Math.min(...[...pendientes.keys()].map(id => (subido.get(id) || 0) + SYNC_CADA));
  relojSync = setTimeout(() => { relojSync = 0; subeSync(false); }, Math.max(0, listo - ahora));
}
function subeSync(saliendo) {
  if (!codigo() || !pendientes.size) return;
  const ahora = Date.now();
  const lote = [...pendientes.values()].filter(p => saliendo || ahora - (subido.get(p.id) || 0) >= SYNC_CADA).slice(0, 50);
  if (!lote.length) return programaSync();
  lote.forEach(p => { pendientes.delete(p.id); subido.set(p.id, ahora); });
  const cuerpo = JSON.stringify({ temas: lote.map(paraServidor) });
  // keepalive admite como mucho 64 KB: al salir, lo que no cabe se queda para la próxima vez (está en este navegador)
  const keepalive = !!saliendo && cuerpo.length < 60000;
  try { fetch(API + 'temas', { method: 'POST', headers: cabeceras(), body: cuerpo, keepalive }).catch(() => { lote.forEach(p => { if (!pendientes.has(p.id)) pendientes.set(p.id, p); }); }); } catch (e) { /* sin red */ }
  if (!saliendo) programaSync();
}
if (raiz.addEventListener) {
  raiz.addEventListener('pagehide', () => subeSync(true));
  if (raiz.document) raiz.document.addEventListener('visibilitychange', () => { if (raiz.document.visibilityState === 'hidden') subeSync(true); });
}
/* trae los proyectos del servidor (solo los de núcleo 2: los de la Mesa y los escenarios no son de esta app) */
async function traeProyectos() {
  if (!codigo()) return [];
  try {
    const r = await fetch(API + 'temas', { headers: { 'x-andalso-codigo': codigo() } });
    if (!r.ok) return [];
    const j = await r.json();
    return lista(j && j.temas).filter(t => t && t.id && t.nucleo === 2);
  } catch (e) { return []; }
}

/* ==========================================================================
   RECONOCER: separar o desgranar, con reglas en código (05-CONTRATO § 3.2)
   ========================================================================== */
const FIRMA = /(?:^|[»"”.!…])\s*[—–-]\s*[A-ZÁÉÍÓÚÑ][\wáéíóúñ.]+(?:\s+(?:de\s+|del\s+)?[A-ZÁÉÍÓÚÑ][\wáéíóúñ]+){0,3}\s*$/;
const DIJO = /\b(dijo|dice|dicen|afirma|asegura|declar[oó]|seg[uú]n)\b/i;
const REENVIO = /pasadlo|compart[ií]dlo|avisad|reenv|difund|que no lo quieren contar|⚠|urgente|importante/i;
const PLAN = /\b(viaje|viajar|planes?|vacaciones|navidad|puente|fin de semana|escapada|ruta|itinerario|excursi[oó]n)\b/i;
const ESTUDIO = /\b(tema\s+\d+|examen|selectividad|pau|ebau|oposici[oó]n|oposiciones|bachillerato|apuntes de|para estudiar|asignatura|temario)\b/i;
const PARTIDO = /\b[A-ZÁÉÍÓÚ][\wáéíóú.]+(?:\s[A-Za-zÁÉÍÓÚáéíóú.]+){0,3}\s*(?:\d+\s*[-–]\s*\d+|[-–]|vs\.?|contra)\s*[A-ZÁÉÍÓÚ][\wáéíóú.]+/;
function reconoce(comienzo) {
  const m = M().empezar;
  if (m && typeof m.reconoce === 'function') { try { return m.reconoce(comienzo); } catch (e) { /* sigue con las reglas de aquí */ } }
  const c = typeof comienzo === 'string' ? { texto: comienzo } : (comienzo || {});
  const t = String(c.texto || '').trim();
  if (c.imagen) return { puerta: 'separar', tipo: 'captura', duda: false };
  if (/^https?:\/\/\S+$/i.test(t) || c.url) return { puerta: 'separar', tipo: 'articulo', duda: false };
  if (!t) return { puerta: 'desgranar', tipo: 'idea', duda: false };
  const largo = t.length, interroga = /\?\s*$/.test(t) || /^¿/.test(t);
  const comillas = /[«"“][^»"”]{12,}[»"”]/.test(t);
  if (/https?:\/\//i.test(t)) return { puerta: 'separar', tipo: 'mensaje', duda: false };
  if (/^apuntes\b/i.test(t) || (largo > 160 && /\d{3,4}/.test(t) && !interroga)) return { puerta: 'separar', tipo: largo > 400 ? 'articulo' : 'mensaje', duda: false };
  if (REENVIO.test(t)) return { puerta: 'separar', tipo: 'mensaje', duda: false };
  if (comillas && (FIRMA.test(t) || DIJO.test(t))) return { puerta: 'separar', tipo: 'cita', duda: interroga };
  if (comillas && /\b(hilo|viral|visto en|comentario|me gusta|publicaci[oó]n)\b/i.test(t)) return { puerta: 'separar', tipo: 'comentario', duda: false };
  if (DIJO.test(t) && largo > 40 && !interroga) return { puerta: 'separar', tipo: 'cita', duda: false };
  if (ESTUDIO.test(t)) return { puerta: 'desgranar', tipo: 'tema', duda: false };
  if (PLAN.test(t)) return { puerta: 'desgranar', tipo: 'plan', duda: false };
  if (interroga) return { puerta: 'desgranar', tipo: /\b(me|mi|tengo|puedo|debo)\b/i.test(t) ? 'duda' : 'pregunta', duda: comillas };
  if (PARTIDO.test(t) && /\b(jornada|partido|derbi|final|liga|copa)\b|\d+\s*[-–]\s*\d+/i.test(t)) return { puerta: 'desgranar', tipo: 'partido', duda: false };
  // una afirmación con cifra que alguien te pasa: se comprueba; si es corta y sin firma, duda
  const cifra = /\d/.test(t), verbo = /\b(es|son|est[aá]n?|ha|han|fue|sube|suben|baja|bajan|dispara|cae|caen|cierra|llega|multa|cura|propagan|modifican|tiene|tienen)\b/i.test(t);
  if (largo > 50 && verbo) return { puerta: 'separar', tipo: largo > 300 ? 'articulo' : 'titular', duda: !cifra };
  if (cifra && verbo) return { puerta: 'desgranar', tipo: 'idea', duda: true };
  return { puerta: 'desgranar', tipo: largo < 40 ? 'tema' : 'idea', duda: false };
}

/* ==========================================================================
   RESPUESTAS GRABADAS
   ========================================================================== */
const GRABADAS = {
  ejemplo: 'datos/ejemplo-euribor.json',
  laminas: ['datos/ejemplo-campo.json', 'datos/ejemplo-dias.json'],   // los hace el encargo 10; se leen si están en la lista de abajo
  banco: ['../docs/banco/separar-2026-12-03-sonnet-x2-arreglos.json', '../docs/banco/separar-2026-12-03-sonnet-x2.json', '../docs/banco/separar-2026-12-03-haiku.json', '../docs/banco/separar-2026-12-02-sonnet.json']
};
let base = raiz.ANDALSO_BASE || '';
const leidos = {};
async function leeJSON(ruta) {
  if (!(ruta in leidos)) leidos[ruta] = fetch(base + ruta).then(r => (r.ok ? r.json() : null)).catch(() => null);
  return leidos[ruta];
}
/* el ejemplo del euríbor, en núcleo 2 */
async function ejemplo() { const j = await leeJSON(GRABADAS.ejemplo); return j ? migra(copia(j.tema || j)) : null; }
/* las láminas de ejemplo solo se piden si la página dice que están (sin peticiones que den 404) */
async function ejemplosLaminas() {
  const hay = lista(raiz.ANDALSO_LAMINAS_EJEMPLOS);
  const out = [];
  for (const r of GRABADAS.laminas.filter(x => hay.includes(x))) { const j = await leeJSON(r); if (j) out.push(migra(copia(j.tema || j))); }
  return out;
}
/* el banco: la separación más reciente de cada comienzo */
async function banco() {
  const vistos = new Set(), out = [];
  for (const r of GRABADAS.banco) {
    const j = await leeJSON(r); if (!j) continue;
    lista(j.resultados).forEach(x => { if (x && x.sep && !vistos.has(x.id)) { vistos.add(x.id); out.push({ id: x.id, sep: x.sep, archivo: r.split('/').pop(), modelo: j.modelo || '' }); } });
  }
  return out;
}

/* una entrada del ejemplo como Separacion (los hechos son los del ejemplo, con su cifra, fecha, lugar y fuentes).
   El grano lleva id, de qué afirmaciones sale y si corrige lo que llegó, como lo devuelve separar() */
function sepDeEjemplo(T, e) {
  let n = 0;
  const grano = T.hechos.filter(h => lista(h.vistas).some(v => v.entrada === e.id)).map(h => {
    const v = h.vistas.find(x => x.entrada === e.id), de = lista(v.afirmaciones);
    return { id: 'h' + (++n), enunciado: h.enunciado, corto: h.corto || '', cifra: h.cifra ? copia(h.cifra) : null, fecha: h.fecha || '', lugar: h.lugar ? copia(h.lugar) : null, cambia: !!h.cambia, vence: h.vence || '', fuentes: copia(lista(h.fuentes)), de, corrige: v.corrige ? (de[0] || 'si') : '', also: !!h.also, estado: h.estado, verificada: h.verificada === undefined ? null : h.verificada, verificada_en: h.verificada_en || '', piezas: [] };
  });
  return {
    titulo: T.titulo || '', tipo: e.tipo, original: e.original, de_que_va: e.de_que_va, estado: e.estado || null,
    afirmaciones: copia(lista(e.afirmaciones)).map(a => Object.assign(a, { hecho: '' })), premisa: null, grano,
    dicho: T.voces.filter(v => v.entrada === e.id).map(v => ({ texto: v.dice, quien: v.quien, fuente: v.fuente || null })),
    paja: T.paja.filter(p => p.entrada === e.id).map(p => ({ texto: p.texto, veredicto: p.veredicto, por: p.por })),
    also: null, hilos: T.hilos.filter(l => l.desde === e.id).map(l => l.pregunta), piezas: [], obra: null,
    entrada: { id: e.id, cuando: e.cuando, de: e.de, url: e.url || '', titulo: e.titulo || '', medio: e.medio || '', tipo: e.tipo, lectura: e.lectura || '' },
    coste: Object.assign({ segundos: 0, llamadas: 0, busquedas: 0, modelo: '', usd: 0 }, e.coste || {}, { cache: true })
  };
}
/* una separación del banco como Separacion del contrato (la cifra sale del enunciado si no viene) */
function sepDeBanco(b) {
  const s = copia(b.sep);
  s.grano = lista(s.grano).map((g, i) => Object.assign({ id: 'h' + (i + 1), corto: '', cifra: cifraDe(g.enunciado), fecha: '', lugar: null, cambia: false, vence: '', piezas: [] }, g));
  s.dicho = lista(s.dicho); s.paja = lista(s.paja); s.hilos = lista(s.hilos).filter(Boolean); s.piezas = []; s.obra = null; s.premisa = null;
  s.entrada = Object.assign({ id: 'b-' + b.id, cuando: ahoraISO(), de: 'algo que te llegó' }, s.entrada || {}, { id: 'b-' + b.id });
  s.coste = Object.assign({}, s.coste || {}, { cache: true });
  return s;
}

/* busca una grabación para lo que llega; devuelve { sep, puerta, origen } o null */
async function grabada(texto, puerta) {
  const n = norm(texto); if (!n) return null;
  const T = await ejemplo();
  if (T) {
    for (const e of T.entradas) if (e.original && (norm(e.original) === n || jaccard(e.original, texto) >= 0.72)) return { sep: sepDeEjemplo(T, e), puerta: 'separar', origen: 'el ejemplo del euríbor (separación real del 3 dic 2026)' };
  }
  for (const L of await ejemplosLaminas()) {
    for (const e of lista(L.entradas)) if (e.original && (norm(e.original) === n || jaccard(e.original, texto) >= 0.6)) return { proyecto: L, puerta: e.puerta || 'desgranar', entrada: e, origen: `el ejemplo «${L.titulo}»` };
    if (jaccard(L.titulo, texto) >= 0.5) return { proyecto: L, puerta: 'desgranar', entrada: lista(L.entradas)[0] || null, origen: `el ejemplo «${L.titulo}»` };
  }
  for (const b of await banco()) {
    const o = b.sep.original || '';
    if (norm(o) === n || jaccard(o, texto) >= 0.6) return { sep: sepDeBanco(b), puerta: 'separar', origen: `el banco de pruebas (${b.archivo.replace(/\.json$/, '')})` };
  }
  // una pregunta o una semilla sobre lo que ya hay en el ejemplo: se desgrana con sus hechos reales
  if (T && puerta === 'desgranar') {
    const hilo = T.hilos.find(l => jaccard(l.pregunta, texto) >= 0.55);
    const rel = T.hechos.map(h => ({ h, s: cubre(texto, h.enunciado + ' ' + (h.corto || '')) })).filter(x => x.s >= 0.34).sort((a, b) => b.s - a.s);
    if (hilo || rel.length >= 2) {
      const usados = (rel.length ? rel : T.hechos.map(h => ({ h, s: 0 }))).slice(0, 5).map(x => x.h);
      const id = 'd-' + huella(texto);
      return { puerta: 'desgranar', origen: 'el ejemplo del euríbor: los hechos de partida son los suyos, con sus fuentes', sep: {
        tipo: 'pregunta', original: texto, de_que_va: '', estado: null,
        afirmaciones: [], premisa: null,
        grano: usados.map((h, i) => ({ id: 'h' + (i + 1), estado: h.estado, enunciado: h.enunciado, corto: h.corto || '', cifra: h.cifra || null, fecha: h.fecha || '', lugar: h.lugar || null, cambia: !!h.cambia, vence: h.vence || '', fuentes: copia(lista(h.fuentes)), de: [], corrige: '', also: false, piezas: [] })),
        dicho: [], paja: [], also: null,
        hilos: [hilo ? hilo.pregunta : texto].concat(T.hilos.filter(l => l !== hilo && cubre(texto, l.pregunta) > 0.2).slice(0, 3).map(l => l.pregunta)),
        piezas: [], obra: null,
        entrada: { id, cuando: ahoraISO(), de: 'escrito', url: '', titulo: '', medio: '', tipo: 'pregunta' },
        coste: { segundos: 0, llamadas: 0, busquedas: 0, modelo: '', usd: 0, cache: true }
      } };
    }
  }
  return null;
}

/* ==========================================================================
   EL PROYECTO
   ========================================================================== */
function vacio(titulo) {
  const t = Date.now();
  return migra({ id: 'p' + t.toString(36) + Math.random().toString(36).slice(2, 5), titulo: titulo || 'Sin título', creado: new Date(t).toISOString(), actualizado: new Date(t).toISOString(), mod: t });
}
/* núcleo 1 → 2, y lo que falte (05-CONTRATO § 7) */
function migra(t) {
  if (!t) return t;
  t.nucleo = 2;
  t.modo = t.modo === 'estudiar' || t.modo === 'estudio' ? 'estudiar' : 'informarme';
  t.para = t.para || ''; t.cerrado = !!t.cerrado; t.forma = t.forma || '';
  ['entradas', 'hechos', 'voces', 'paja', 'relaciones', 'hilos', 'piezas', 'notas'].forEach(k => { t[k] = lista(t[k]); });
  t.obras = lista(t.obras).length ? t.obras : lista(t.noticias).map(n => Object.assign({}, n, { tipo: 'relato', forma: 'noticia' }));
  delete t.noticias;
  t.n = t.n || t.hechos.reduce((m, h) => Math.max(m, +(String(h.id).match(/^H(\d+)$/) || [0, 0])[1]), 0);
  t.hechos.forEach(h => {
    h.fuentes = lista(h.fuentes); h.vistas = lista(h.vistas);
    if (!h.huella) h.huella = huellaHecho(h);
    if (!h.origen) h.origen = 'separar';
  });
  if (t.id === 'ejemplo-euribor') t.hechos.forEach(h => { if (!h.corto && CORTO_EJEMPLO[h.id]) h.corto = CORTO_EJEMPLO[h.id]; });
  return t;
}
/* nombres cortos del ejemplo, los que escribió a mano la maqueta, hasta que el ejemplo los traiga (encargo 10) */
const CORTO_EJEMPLO = {
  H1: 'euríbor, media de noviembre de 2026', H2: 'lo que sube la cuota en la revisión (150.000 € a 25 años)', H3: 'lo que el mercado espera del BCE el 17 de diciembre',
  H4: 'la media mensual más alta de 2026', H5: 'el euríbor un año antes', H6: 'hipotecas nuevas a tipo fijo en septiembre',
  H28: 'inflación de la zona euro en octubre', H29: 'probabilidad de que el BCE suba el 17 de diciembre', H30: 'probabilidad de otra subida en marzo de 2027',
  H31: 'cada una de las dos subidas del BCE en 2026', H32: 'IPC adelantado de noviembre en España'
};
const sigId = (arr, letra) => letra + (lista(arr).reduce((m, x) => Math.max(m, +(String(x.id || '').match(new RegExp('^' + letra + '(\\d+)$')) || [0, 0])[1]), 0) + 1);
const sello = p => { const t = Date.now(); p.actualizado = new Date(t).toISOString(); p.mod = t; return p; };

/* incorporaEnProyecto (05-CONTRATO § 3.9): la del motor si existe; si no, esta, sobre memoria.incorpora */
async function incorpora(proyecto, sep, o) {
  const me = M().empezar;
  if (me && typeof me.incorporaEnProyecto === 'function') return me.incorporaEnProyecto(proyecto, sep, o || {});
  const p = migra(copia(proyecto)); const e = copia(sep.entrada); const eid = e.id;
  const informe = { nuevos: [], unidos: [], actualiza: [], disputa: [], arbitrajes: 0, repetida: false };
  if (p.entradas.some(x => x.id === eid)) { informe.repetida = true; return { proyecto: p, informe }; }
  const sepM = Object.assign({}, sep, { grano: lista(sep.grano).map(g => Object.assign({}, g, { fuentes: lista(g.fuentes) })) });
  const mem = M().memoria;
  if (mem && typeof mem.incorpora === 'function') Object.assign(informe, await mem.incorpora(p, sepM, { llama: o && o.llama }));
  else lista(sepM.grano).forEach(g => { const h = { id: 'H' + (++p.n), enunciado: g.enunciado, fuentes: g.fuentes, vistas: [{ entrada: eid, afirmaciones: g.de || [], corrige: !!g.corrige }], desmiente: g.corrige ? 1 : 0, also: !!g.also, creado: ahoraISO(), actualizado: ahoraISO(), estado: g.estado || 'sin confirmar', relaciones: [] }; p.hechos.push(h); informe.nuevos.push({ hecho: h.id, enunciado: h.enunciado }); });
  // la entrada completa, con sus afirmaciones (la memoria solo guarda un resumen)
  const entrada = Object.assign(e, { puerta: sep.puerta || o && o.puerta || 'separar', original: sep.original || '', de_que_va: sep.de_que_va || '', estado: sep.estado || null, afirmaciones: copia(lista(sep.afirmaciones)), premisa: sep.premisa || null, huella: huella(sep.original || eid), coste: sep.coste || null });
  p.entradas = p.entradas.filter(x => x.id !== eid).concat(entrada);
  // los campos que la memoria aún no copia (05-CONTRATO § 5)
  informe.nuevos.forEach(n => {
    const h = p.hechos.find(x => x.id === n.hecho), g = lista(sepM.grano).find(x => x.enunciado === n.enunciado);
    if (!h || !g) return;
    ['corto', 'cifra', 'fecha', 'lugar', 'cambia', 'vence', 'piezas'].forEach(k => { if (g[k] !== undefined && g[k] !== '' && g[k] !== null) h[k] = copia(g[k]); });
    h.origen = entrada.puerta === 'desgranar' ? 'desgranar' : 'separar';
    h.huella = huellaHecho(h);
  });
  // cada afirmación apunta a su hecho del proyecto
  entrada.afirmaciones.forEach(a => { const h = p.hechos.find(x => lista(x.vistas).some(v => v.entrada === eid && lista(v.afirmaciones).includes(a.id))); a.hecho = h ? h.id : ''; });
  // las relaciones que la memoria deja dentro de cada hecho pasan al proyecto
  p.hechos.forEach(h => lista(h.relaciones).forEach(r => {
    if (r.tipo !== 'actualiza' && r.tipo !== 'contradice') return;
    if (p.relaciones.some(x => x.tipo === r.tipo && ((x.de === h.id && x.a === r.con) || (x.de === r.con && x.a === h.id)))) return;
    p.relaciones.push({ id: sigId(p.relaciones, 'R'), de: h.id, a: r.con, tipo: r.tipo, porque: r.tipo === 'actualiza' ? 'es el mismo dato, más reciente' : 'dicen cosas que no pueden ser verdad a la vez', sostiene: 'fuente', fuentes: [] });
  }));
  lista(sep.dicho).forEach(v => { if (!p.voces.some(x => x.dice === v.dice && x.quien === v.quien)) p.voces.push({ id: sigId(p.voces, 'V'), quien: v.quien || '', dice: v.dice || '', sobre: '', entrada: eid, fuente: v.fuente || null }); });
  lista(sep.paja).forEach(x => p.paja.push({ id: sigId(p.paja, 'P'), texto: x.texto || '', veredicto: x.veredicto || '', por: x.por || '', entrada: eid }));
  lista(sep.hilos).forEach(q => { const pregunta = typeof q === 'string' ? q : q && q.pregunta; if (pregunta && !p.hilos.some(l => norm(l.pregunta) === norm(pregunta))) p.hilos.push({ id: sigId(p.hilos, 'L'), pregunta, desde: eid, estado: 'abierto', resultado: null }); });
  lista(sep.piezas).forEach(z => { if (!p.piezas.some(x => x.nombre === z.nombre)) p.piezas.push(Object.assign({}, z, { id: sigId(p.piezas, 'Z'), origen: z.origen || 'motor' })); });
  if (sep.obra && !p.obras.length) p.obras.push(Object.assign({}, sep.obra, { id: sigId(p.obras, 'O') }));
  return { proyecto: sello(p), informe };
}

/* ==========================================================================
   EMPEZAR (05-CONTRATO § 3.1)
   ========================================================================== */
const cache = new Map();
function tituloDe(sep, texto) {
  const g = lista(sep && sep.grano)[0];
  if (sep && sep.puerta === 'desgranar') return String(texto).replace(/^¿|\?$/g, '').trim().replace(/^./, c => c.toUpperCase()).slice(0, 70);
  if (g) { const c = corto(g); return c.replace(/^./, x => x.toUpperCase()).slice(0, 70); }
  return String(texto).slice(0, 60);
}
async function empezar(proyecto, comienzo, o) {
  o = o || {};
  const c = typeof comienzo === 'string' ? { texto: comienzo } : (comienzo || {});
  const r = reconoce(c), puerta = o.puerta || r.puerta;
  const clave = huella((c.texto || c.url || '') + '|' + puerta);
  const t0 = Date.now();
  const hoy = o.hoy || new Date().toISOString().slice(0, 10);
  const otros = lista(o.otros);
  // 1 · con invitación: el motor en el servidor (POST /empezar). Si falla, se dice y se sigue con lo grabado si lo hay
  let fallo = null;
  if (conServidor() && !o.soloGrabado) {
    const res = await servidor('empezar', sinVacios({ comienzo: c, proyecto: paraServidor(proyecto), puerta: o.puerta, modo: o.modo, a_fondo: o.a_fondo ? true : undefined, otros }));
    if (!res.error && res.proyecto) {
      const P = migra(res.proyecto);
      if (!proyecto) P.provisional = true;
      const ent = res.entrada || {};
      const entrada = P.entradas.find(x => x.id === ent.id) || (ent.id ? null : P.entradas[P.entradas.length - 1]) || ent;
      return Object.assign({ tipo: r.tipo, duda: r.duda }, res, { proyecto: P, puerta: res.puerta || puerta, entrada, opciones: lista(res.opciones).length ? res.opciones : opciones(P, { hoy, otros }), origen: 'servidor', cache: !!(res.servidor && res.servidor.cache), ms: Date.now() - t0 });
    }
    fallo = res.error ? res : falla('formato');
  }
  // 2 · respuestas grabadas
  let g = cache.get(clave);
  if (!g) { g = await grabada(c.texto || c.url || '', puerta); if (g) cache.set(clave, g); }
  if (g && g.proyecto) {   // un ejemplo entero (las láminas): es el desgranado
    const P = proyecto ? copia(proyecto) : Object.assign(copia(g.proyecto), { id: vacio().id, ejemploDe: g.proyecto.id, provisional: true });
    return { proyecto: migra(P), puerta: g.puerta, tipo: r.tipo, duda: r.duda, entrada: g.entrada, sep: null, informe: { nuevos: [], unidos: [] }, opciones: opciones(P, { hoy, otros }), origen: 'grabada', de: g.origen, aviso: fallo && fallo.error };
  }
  if (g && g.sep) {
    const sep = Object.assign({}, copia(g.sep), { puerta: g.puerta });
    const me = M().empezar;
    // con el motor cargado, el recorrido es el suyo (incorporar, nota, opciones): la IA la pone la grabación, a través de su caché
    if (me && typeof me.empezar === 'function') {
      const res = await me.empezar(proyecto ? copia(proyecto) : null, c, { hoy, puerta: g.puerta, otros, cache: { get: async () => copia(sep), put: async () => {} } });
      if (res && !res.error) {
        const P = migra(res.proyecto);
        if (!proyecto) { P.provisional = true; if (sep.titulo) P.titulo = sep.titulo; }
        const entrada = P.entradas.find(x => x.id === (res.entrada && res.entrada.id)) || P.entradas[P.entradas.length - 1];
        return { proyecto: P, puerta: g.puerta, tipo: res.tipo || r.tipo, duda: r.duda, entrada, sep, informe: res.informe, opciones: lista(res.opciones).length ? res.opciones : opciones(P, { hoy, otros }), origen: 'grabada', de: g.origen, aviso: fallo && fallo.error, ms: Date.now() - t0 };
      }
    }
    const base = proyecto || Object.assign(vacio(sep.titulo || tituloDe(sep, c.texto || '')), { provisional: true });
    const res = await incorpora(base, sep, { puerta: g.puerta });
    const entrada = res.proyecto.entradas.find(x => x.id === sep.entrada.id);
    return { proyecto: res.proyecto, puerta: g.puerta, tipo: r.tipo, duda: r.duda, entrada, sep, informe: res.informe, opciones: opciones(res.proyecto, { hoy, otros, entrada: entrada && entrada.id }), origen: 'grabada', de: g.origen, aviso: fallo && fallo.error, ms: Date.now() - t0 };
  }
  // 3 · sin grabación: el fallo del servidor, con su mensaje, o «sin IA» si no hay invitación
  if (fallo) return { error: fallo.error, tipoError: fallo.tipo, reintentar: fallo.reintentar, puerta, tipo: r.tipo, duda: r.duda, proyecto: proyecto || null, texto: c.texto || '' };
  return { error: 'sin IA', puerta, tipo: r.tipo, duda: r.duda, proyecto: proyecto || null, texto: c.texto || '' };
}

/* la nota del corrector: la escribe el motor a partir del estado de los hechos (nunca por su cuenta) */
function nota(p, idEntrada) {
  const me = M().empezar;
  let r = me && typeof me.nota === 'function' ? me.nota(p, idEntrada) : { texto: '', hechos: [] };
  // en mitad de la frase, los números van en minúscula («Dos cifras … y dos opiniones»)
  const t = String(r.texto || '').replace(/(, | y )(Dos|Tres|Cuatro|Cinco|Seis|Siete|Ocho)\b/g, (m, a, n) => a + n.toLowerCase());
  return Object.assign({}, r, { texto: t });
}

/* ==========================================================================
   OPCIONES (05-CONTRATO § 3.4): en código, de 3 a 5, al menos una construye y una no gasta
   ========================================================================== */
const DIA = 864e5;
const fechaMs = f => { const m = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?/.exec(String(f || '')); return m ? Date.UTC(+m[1], (m[2] || 1) - 1, m[3] || 1) : NaN; };
function opciones(p, o) {
  const om = M().opciones;
  if (om && typeof om.opciones === 'function') { try { const r = om.opciones(p, o || {}); if (Array.isArray(r) && r.length) return r; } catch (e) { /* las de aquí */ } }
  o = o || {};
  if (!p) return [];
  const hoy = o.hoy ? fechaMs(o.hoy) : Date.now();
  const vivos = p.hechos.filter(h => h.estado !== 'superado');
  const out = [], usado = new Set();
  const pon = op => { if (out.some(x => x.id === op.id)) return; out.push(op); };
  // lo que vence o está por llegar
  const fut = vivos.filter(h => { const t = fechaMs(h.vence || h.fecha); return isFinite(t) && t >= hoy - DIA; }).sort((a, b) => fechaMs(a.vence || a.fecha) - fechaMs(b.vence || b.fecha));
  if (fut[0]) pon({ id: 'o-fecha', verbo: 'Sigue', texto: `Sigue «${corto(fut[0])}»`, hace: 'Queda en tus fechas: ese día tu diario abre con él.', deja: 'fecha', vista: 'tiempo', forma: '', gasta: 0, usd: 0, nombra: [fut[0].id], accion: { op: 'vista', vista: 'tiempo', id: fut[0].id } });
  // un hilo abierto
  const hilo = p.hilos.find(l => l.estado === 'abierto');
  if (hilo) pon({ id: 'o-hilo', verbo: 'Investiga', texto: hilo.pregunta, hace: 'Trae hechos nuevos con fuente y los engancha a los que ya tienes.', deja: 'hecho', vista: '', forma: '', gasta: 'hilo', usd: 0.02, nombra: [hilo.id], accion: { op: 'investigar', hilo: hilo.id } });
  // los huecos de las vistas
  const V = M().vistas;
  if (V && vivos.length > 1) {
    const hs = typeof V.huecos === 'function' ? lista(V.huecos(p)) : [];
    const ti = V.tiempo(p, { hoy: new Date(hoy).toISOString() });
    if (ti.items.length >= 2) {
      const a = ti.items[0], b = ti.items[ti.items.length - 1], A = p.hechos.find(h => h.id === a.id), B = p.hechos.find(h => h.id === b.id);
      pon({ id: 'o-tiempo', verbo: 'Ordénalo', texto: `Ordénalo en el tiempo, de «${corto(A)}» a «${corto(B)}»`, hace: ti.huecos.length ? `Tiempo, con ${ti.huecos.length === 1 ? 'un hueco' : ti.huecos.length + ' huecos'} a la vista. Mirarlo no gasta; llenarlo es investigar.` : 'Tiempo, con lo que ya tienes. Mirarlo no gasta.', deja: 'vista', vista: 'tiempo', forma: '', gasta: 0, usd: 0, nombra: [a.id, b.id], accion: { op: 'vista', vista: 'tiempo' } });
    }
    const ca = V.causa(p);
    if (ca.cadenas.length) {
      const z = ca.cadenas[0].hechos, Z = p.hechos.find(h => h.id === z[z.length - 1]);
      pon({ id: 'o-causa', verbo: 'Sigue la cadena', texto: `Qué lleva a «${corto(Z)}»`, hace: 'Causa y efecto, paso a paso, con quién puso cada flecha.', deja: 'vista', vista: 'causa', forma: '', gasta: 0, usd: 0, nombra: z, accion: { op: 'vista', vista: 'causa' } });
    }
    const re = V.red(p);
    if (re.sueltos.length >= 2 && !out.some(x => x.vista === 'red')) {
      const S = p.hechos.find(h => h.id === re.sueltos[0]);
      pon({ id: 'o-rel', verbo: 'Relaciona', texto: `Relaciona «${corto(S)}» con lo demás`, hace: 'Conexiones: arrastra de un hecho a otro para relacionarlos.', deja: 'vista', vista: 'red', forma: '', gasta: 0, usd: 0, nombra: [S.id], accion: { op: 'vista', vista: 'red' } });
    }
    usado.add(hs.length);
  }
  // construir
  if (!p.obras.length && vivos.length) {
    const prin = principal(p);
    const tipo = (p.entradas[0] || {}).tipo;
    const lam = raiz.andalsoLaminas && (tipo === 'partido' || tipo === 'fichaje' || tipo === 'plan');
    if (lam) pon({ id: 'o-lamina', verbo: tipo === 'plan' ? 'Repártelo en días' : 'Monta tu once', texto: tipo === 'plan' ? 'Repártelo en días' : 'Monta tu once', hace: 'Una lámina tuya: pones tú las piezas y se avisa de lo que no cuadra.', deja: 'obra', vista: '', forma: tipo === 'plan' ? 'dias' : 'campo', gasta: 0, usd: 0, nombra: [prin.id], accion: { op: 'lamina', forma: tipo === 'plan' ? 'dias' : 'campo' } });
    else pon({ id: 'o-obra', verbo: 'Escribe', texto: p.modo === 'estudiar' ? `Tus apuntes, con «${corto(prin)}» y ${vivos.length - 1 > 0 ? 'lo demás que sabes' : 'lo que sabes'}` : `Tu noticia, a partir de «${corto(prin)}»`, hace: 'Eliges los hechos y escribes; cada cifra se revisa contra ellos antes de publicar.', deja: 'obra', vista: '', forma: p.modo === 'estudiar' ? 'apuntes' : 'noticia', gasta: 0, usd: 0, nombra: [prin.id], accion: { op: 'redactar', forma: p.modo === 'estudiar' ? 'apuntes' : 'noticia' } });
  }
  // la corrección, si lo que llegó traía algo que no es así
  const conNo = p.entradas.filter(e => lista(e.afirmaciones).some(a => a.veredicto === 'no es así'));
  const en = o.entrada ? conNo.find(e => e.id === o.entrada) : conNo[conNo.length - 1];
  if (en) { const a = en.afirmaciones.find(x => x.veredicto === 'no es así' && x.hecho) || en.afirmaciones.find(x => x.veredicto === 'no es así'); const H = a && p.hechos.find(h => h.id === a.hecho); pon({ id: 'o-correccion', verbo: 'Manda', texto: H ? `Manda la corrección: «${corto(H)}»` : 'Manda la corrección', hace: 'La imagen de lo que te llegó, con las marcas y el dato bueno encima. Corrige el mensaje, no a quien lo mandó.', deja: 'obra', vista: '', forma: '', gasta: 0, usd: 0, nombra: [en.id].concat(H ? [H.id] : []), accion: { op: 'compartir', entrada: en.id } }); }
  // repasar
  if (p.modo === 'estudiar' && vivos.length >= 2) pon({ id: 'o-repaso', verbo: 'Ponte a prueba', texto: `Ponte a prueba con tus ${vivos.length} hechos`, hace: 'Preguntas sacadas de tus propios hechos.', deja: 'nota', vista: '', forma: '', gasta: 0, usd: 0, nombra: vivos.slice(0, 3).map(h => h.id), accion: { op: 'repasar' } });
  // entre proyectos
  lista(o.otros).forEach(q => { if (q.id === p.id) return; const comun = vivos.find(h => lista(q.huellas).includes(h.huella)); if (comun && !out.some(x => x.id === 'o-unir')) pon({ id: 'o-unir', verbo: 'Une', texto: `Une con «${q.titulo}»: los dos tienen «${corto(comun)}»`, hace: 'Conexiones entre tus dos proyectos, con el hecho que comparten en medio.', deja: 'vista', vista: 'red', forma: '', gasta: 0, usd: 0, nombra: [comun.id], accion: { op: 'unir', con: q.id } }); });
  // tu nota, si faltan opciones
  if (out.length < 3 && vivos.length) { const h = principal(p); pon({ id: 'o-nota', verbo: 'Apunta', texto: `Apunta lo tuyo sobre «${corto(h)}»`, hace: 'Queda como nota tuya.', deja: 'nota', vista: '', forma: '', gasta: 0, usd: 0, nombra: [h.id], accion: { op: 'nota', sobre: h.id } }); }
  // orden: una de construir siempre dentro; como mucho 5
  const obra = out.find(x => x.deja === 'obra');
  let sel = out.slice(0, 5);
  if (obra && !sel.includes(obra)) sel = sel.slice(0, 4).concat(obra);
  return sel;
}
/* el hecho que manda: el que más veces te ha llegado; a igualdad, el más firme con cifra */
const FIRME = { confirmado: 0, 'sin confirmar': 1, 'una fuente': 1, 'fuentes menores': 2, 'en disputa': 3, superado: 4 };   // «una fuente», nombre antiguo de «sin confirmar»
function principal(p) {
  const vivos = lista(p && p.hechos).filter(h => h.estado !== 'superado');
  return vivos.slice().sort((a, b) => lista(b.vistas).length - lista(a.vistas).length || (b.cifra ? 1 : 0) - (a.cifra ? 1 : 0) || (FIRME[a.estado] || 0) - (FIRME[b.estado] || 0))[0] || null;
}

/* ==========================================================================
   INVESTIGAR (05-CONTRATO § 3.5): primero, lo que ya sabe el proyecto
   ========================================================================== */
async function investigar(p, pedido, o) {
  o = o || {};
  const hoy = o.hoy || new Date().toISOString().slice(0, 10);
  // 1 · lo que el proyecto ya sabe, en local y sin IA (el motor lo mira antes de llamar a nadie): no gasta
  const mi = M().investigar;
  if (mi && typeof mi.investigar === 'function') {
    try {
      const r = await mi.investigar(copia(p), pedido, { hoy });
      if (r && r.proyecto && r.informe && r.informe.yaLoSabia) { r.proyecto = migra(r.proyecto); return r; }
    } catch (e) { /* sigue */ }
  } else {
    const pregunta = pedido.pregunta || (pedido.hilo && (p.hilos.find(l => l.id === pedido.hilo) || {}).pregunta) || (pedido.hueco && pedido.hueco.pregunta) || '';
    const ya = pregunta ? p.hechos.filter(h => h.estado !== 'superado' && cubre(pregunta, h.enunciado + ' ' + (h.corto || '')) >= 0.6).map(h => h.id) : [];
    if (ya.length) return { proyecto: p, hechos: ya, informe: { yaLoSabia: true }, usd: 0 };
  }
  // 2 · con invitación, el servidor (POST /investigar)
  if (!conServidor()) return { error: 'sin IA' };
  const res = await servidor('investigar', sinVacios({ proyecto: paraServidor(p), pedido, a_fondo: o.a_fondo ? true : undefined }));
  if (res.error) return { error: res.error, tipoError: res.tipo, reintentar: res.reintentar };
  if (!res.proyecto) return falla('formato');
  return Object.assign({}, res, { proyecto: migra(res.proyecto) });
}
/* que la IA proponga relaciones entre los hechos (POST /relaciones); sin invitación, no hay */
async function relaciones(p) {
  if (!conServidor()) return { error: 'sin IA' };
  const res = await servidor('relaciones', { proyecto: paraServidor(p) });
  if (res.error) return { error: res.error, tipoError: res.tipo, reintentar: res.reintentar };
  if (!res.proyecto) return falla('formato');
  return Object.assign({}, res, { proyecto: migra(res.proyecto) });
}
/* un borrador con los hechos elegidos (POST /redacta); la guarda del servidor y la de aquí deciden si se publica */
async function redacta(p, pedido) {
  if (!conServidor()) return { error: 'sin IA' };
  const res = await servidor('redacta', { proyecto: paraServidor(p), pedido: sinVacios(Object.assign({}, pedido)) });
  if (res.error) return { error: res.error, tipoError: res.tipo, reintentar: res.reintentar };
  if (!res.proyecto && !res.obra) return falla('formato');
  return Object.assign({}, res, { proyecto: res.proyecto ? migra(res.proyecto) : null });
}

/* lo que va sin IA, a través de esta capa (las pantallas no llaman al motor directamente) */
const sinIA = {
  comprueba: (p, obra) => { const c = M().componer; return c && c.comprueba ? c.comprueba(p, obra, { hoy: new Date().toISOString() }) : { ok: false, problemas: [{ tipo: 'motor', donde: '', texto: 'Ahora no se puede revisar. Prueba otra vez.' }], avisos: [] }; },
  tuya: (p, de, a, tipo, porque) => M().relacionar.tuya(p, de, a, tipo, porque || ''),
  quita: (p, id) => M().relacionar.quita(p, id),
  une: (o, d, h) => { const r = M().relacionar; return r && r.une ? r.une(o, d, h) : { error: 'No se pueden unir todavía.' }; },
  vistas: p => { const V = M().vistas; return { tema: p, tiempo: V.tiempo(p), red: V.red(p), causa: V.causa(p), mapa: V.mapa(p) }; },
  lamina: (p, id) => { const L = M().laminas; return L && L.lamina ? L.lamina(p, id, { hoy: new Date().toISOString().slice(0, 10) }) : null; },
  compruebaLamina: (p, obra) => { const L = M().laminas; return L && L.compruebaLamina ? L.compruebaLamina(p, obra, { hoy: new Date().toISOString().slice(0, 10) }) : null; },
  aplicaLamina: (obra, op) => { const L = M().laminas; return L && L.aplica ? L.aplica(obra, op) : obra; },
  nuevo: o => { const me = M().empezar; return me && me.nuevoProyecto ? me.nuevoProyecto(o) : vacio(o && o.titulo); }
};

/* ==========================================================================
   COMPARTIR (05-CONTRATO § 3.11): /n del intermediario
   ========================================================================== */
async function publicar(p, obra) {
  if (!codigo()) return { error: 'sin código' };
  const citados = new Set(lista(obra.apartados).flatMap(a => lista(a.parrafos).flatMap(x => lista(x.hechos))));
  const hechos = p.hechos.filter(h => citados.has(h.id)).map(h => ({ id: h.id, enunciado: h.enunciado, corto: corto(h), cifra: h.cifra || null, fecha: h.fecha || '', estado: h.estado, fuentes: lista(h.fuentes) }));
  const noticia = { titular: obra.titular || '', entradilla: obra.entradilla || '', forma: obra.forma || 'noticia', apartados: lista(obra.apartados), nosabe: lista(obra.nosabe), hechos, fuentes: [...new Map(hechos.flatMap(h => h.fuentes).map(f => [f.url, f])).values()], comprobado: (obra.comprobacion && obra.comprobacion.cuando) || ahoraISO() };
  try {
    const r = await fetch(API + 'n', { method: 'POST', headers: { 'content-type': 'application/json', 'x-andalso-codigo': codigo() }, body: JSON.stringify({ id: obra.publicada && obra.publicada.id, noticia, tema: p.titulo }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.id) return { error: (j.error && (j.error.message || j.error)) || 'No se pudo publicar.' };
    return { id: j.id, url: j.url };
  } catch (e) { return { error: 'Sin conexión.' }; }
}

/* ==========================================================================
   EL DIARIO (05-CONTRATO § 3.10): el del motor si existe; si no, este, en código
   ========================================================================== */
const REPASO = [1, 3, 7, 16, 35];
function diario(proyectos, hoy) {
  const md = M().diario;
  if (md && typeof md.diario === 'function') { try { return md.diario(proyectos, hoy); } catch (e) { /* el de aquí */ } }
  const H = fechaMs(hoy || new Date().toISOString().slice(0, 10)), out = { cambios: [], fechas: [], aMedias: [], repaso: [], entre: [], cerrar: [] };
  proyectos.forEach(p => {
    const visto = p.visto ? Date.parse(p.visto) : 0;
    p.hechos.forEach(h => {
      if ((h.estado === 'superado' || h.estado === 'en disputa') && Date.parse(h.actualizado || 0) > visto) out.cambios.push({ proyecto: p.id, hecho: h.id, que: h.estado });
      const t = fechaMs(h.vence || (/^\d{4}-\d{2}-\d{2}$/.test(h.fecha || '') ? h.fecha : ''));
      if (isFinite(t) && t >= H && t <= H + 7 * DIA && h.estado !== 'superado') out.fechas.push({ proyecto: p.id, hecho: h.id, vence: h.vence || h.fecha });
    });
    const sinPar = lista(p.obras).find(o => o.tipo === 'relato' && !lista(o.apartados).some(a => lista(a.parrafos).some(x => (x.texto || '').trim())));
    if (sinPar) out.aMedias.push({ proyecto: p.id, que: 'obra', ids: [sinPar.id] });
    const hilos = p.hilos.filter(l => l.estado === 'abierto');
    if (hilos.length) out.aMedias.push({ proyecto: p.id, que: 'hueco', ids: hilos.map(l => l.id) });
    if (p.modo === 'estudiar') { const toca = p.hechos.filter(h => h.estado !== 'superado' && (!p.repaso || !p.repaso[h.id] || Date.parse(p.repaso[h.id].proxima) <= H + DIA)).map(h => h.id); if (toca.length) out.repaso.push({ proyecto: p.id, hechos: toca }); }
    if (p.para && fechaMs(p.para) < H && !p.cerrado) out.cerrar.push(p.id);
  });
  out.entre = entre(proyectos);
  return out;
}
function entre(proyectos) {
  const mr = M().relacionar;
  if (mr && typeof mr.entre === 'function') { try { return mr.entre(proyectos); } catch (e) { /* el de aquí */ } }
  const por = new Map();
  proyectos.forEach(p => p.hechos.forEach(h => { if (h.estado === 'superado' || !h.huella) return; if (!por.has(h.huella)) por.set(h.huella, { huella: h.huella, corto: corto(h), en: [] }); const x = por.get(h.huella); if (!x.en.some(e => e.proyecto === p.id)) x.en.push({ proyecto: p.id, hecho: h.id }); }));
  return [...por.values()].filter(x => x.en.length > 1);
}
/* las fechas que esperan, más allá de la semana (para decir «la próxima»): en código */
function proximas(proyectos, hoy, dias) {
  const H = fechaMs(hoy || new Date().toISOString().slice(0, 10)), out = [];
  proyectos.forEach(p => p.hechos.forEach(h => { const f = h.vence || (/^\d{4}-\d{2}(-\d{2})?$/.test(h.fecha || '') ? h.fecha : ''); const t = fechaMs(f); if (isFinite(t) && t >= H && t <= H + (dias || 120) * DIA && h.estado !== 'superado') out.push({ proyecto: p.id, hecho: h.id, vence: f, t }); }));
  return out.sort((a, b) => a.t - b.t);
}

raiz.andalsoCliente = {
  reconoce, empezar, opciones, investigar, publicar, nota, sinIA, diario, proximas, entre, migra, vacio, incorpora, ejemplo, principal,
  relaciones, redacta, yo, sincroniza, traeProyectos, alCupo: f => { atentos.push(f); if (cupo) f(cupo); }, get cupo() { return cupo; },
  corto, pregunta, cifraDe, huella, huellaHecho, norm, jaccard, codigo, hayMotor: conServidor, conServidor, REPASO, MENSAJE,
  set base(b) { base = b; }, get base() { return base; },
  _grabada: grabada, _banco: banco
};
})(typeof window !== 'undefined' ? window : globalThis);
