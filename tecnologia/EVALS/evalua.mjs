#!/usr/bin/env node
// and also · banco de evaluación de la IA.
// Ejecuta las preguntas de preguntas.json contra el intermediario (api.andalso.news), contra la API de Anthropic
// o contra un servidor simulado, puntúa cada respuesta con criterios medibles y guarda los resultados.
//
// Uso (ver LEEME.md):
//   node evalua.mjs --plan                                   coste estimado, sin llamar a nada
//   ANDALSO_CODIGO=… node evalua.mjs --proveedor intermediario --si-gastar --etiqueta bedrock46
//   ANTHROPIC_API_KEY=… node evalua.mjs --proveedor anthropic --modelo claude-sonnet-5-5 --si-gastar --etiqueta sonnet55
//   node evalua.mjs --proveedor intermediario --url http://localhost:8790/      (simulado: no gasta)
//   node evalua.mjs --comparar resultados/a.json resultados/b.json
// Sin dependencias: Node 20 o superior.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const AQUI = dirname(fileURLToPath(import.meta.url));

// ---------- argumentos ----------
export function leeArgs(argv) {
  const a = { proveedor: 'intermediario', url: 'https://api.andalso.news/', modelo: 'claude-sonnet-5-5', modeloAnalisis: 'claude-haiku-5-5', busqueda: 'web_search_20260209', repeticiones: 1, solo: null, etiqueta: '', salida: join(AQUI, 'resultados'), siGastar: false, plan: false, comparar: null, preguntas: join(AQUI, 'preguntas.json'), pausa: 1500 };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i], v = () => argv[++i];
    if (k === '--proveedor') a.proveedor = v();
    else if (k === '--url') a.url = v();
    else if (k === '--modelo') a.modelo = v();
    else if (k === '--modelo-analisis') a.modeloAnalisis = v();
    else if (k === '--busqueda') a.busqueda = v();
    else if (k === '--repeticiones') a.repeticiones = Math.max(1, Number(v()) || 1);
    else if (k === '--solo') a.solo = v().split(',');
    else if (k === '--etiqueta') a.etiqueta = v();
    else if (k === '--salida') a.salida = v();
    else if (k === '--preguntas') a.preguntas = v();
    else if (k === '--pausa') a.pausa = Number(v()) || 0;
    else if (k === '--si-gastar') a.siGastar = true;
    else if (k === '--plan') a.plan = true;
    else if (k === '--comparar') a.comparar = [v(), v()];
    else throw new Error('Argumento desconocido: ' + k);
  }
  return a;
}

// ---------- prompts: los mismos que manda mesa/index.html (preguntaTema y analizaTema, 1-12-2026) ----------
export const SISTEMA = `Eres el motor de and also, una mesa de trabajo donde la gente se informa componiendo su propia noticia a partir de piezas.
Reglas: solo hechos verificables y con fuente; nada de opinión propia; neutral entre partes (si hay partes enfrentadas, recoge a cada una con sus palabras y su fuente); castellano claro; frases cortas. Busca en la web antes de responder y usa fuentes variadas y de calidad (instituciones, datos oficiales, medios de distinta línea). Nunca inventes una URL. Si algo no está claro, conviértelo en un hueco, no lo rellenes.
Responde SOLO con un objeto JSON dentro de <json></json>, sin texto fuera.`;

export function promptPregunta(p) {
  const estudio = p.tipo === 'estudio';
  return `Tema: «${p.tema}» (${estudio ? 'la persona está estudiando una materia' : 'la persona quiere informarse a fondo'}).
Esta persona prefiere entender con esquemas y puntos; nivel medio: adapta la forma de la respuesta a eso.
${p.recorte ? `Ha traído este recorte de su bolsillo: «${p.recorte}»\n` : ''}Su pregunta: «${p.pregunta}»
Responde a SU pregunta, con fuentes reales y neutral. No pongas etiquetas ni marcas de cita en el texto. Devuelve:
- «secciones»: 5–6 apartados que tenga sentido componer para ESTE tema concreto (no genéricos: si no hay partes enfrentadas, no pongas "qué dice cada parte"), cada uno con «k» (una palabra), «n» (nombre de 2–4 palabras) y «q» (la pregunta que lo abre, concreta de este tema: nombra el hecho, el lugar, la institución o la idea; nunca una pregunta que valga para cualquier tema).
- «titulo_tema»: máx. 8 palabras.
- «titulo»: la respuesta en máx. 10 palabras.
- «respuesta»: 2–4 frases claras.
- «puntos»: 2–4 puntos de máx. 30 palabras, cada uno con «fuente» y «url» reales.
- «foto»: 2–4 palabras para buscar una foto de un LUGAR u OBJETO relacionado (nunca personas), o vacío.
- «fecha»: AAAA-MM-DD si trata de un hecho fechado; si no, vacío.
- «seccion»: la «k» del apartado donde encaja (de los que propones).
- «relacion»: vacío.
- «caminos»: 4 preguntas de máx. 10 palabras pensadas para lo que ESTA persona busca, que le den ideas para relacionar y ampliar. Cada pregunta tiene que ser INTENCIONADA y de ESTE tema: nombra algo concreto (un hecho, una cifra, un lugar, una institución, una fecha, una idea o un autor) y apunta a algo que aún no se sabe. Prohibidas las preguntas plantilla («¿Qué pasó?», «¿Quién está implicado?», «¿Qué dice cada parte?», «Profundiza en…», «¿Hay otra versión?»).
<json>{"secciones":[{"k":"","n":"","q":""}],"titulo_tema":"","titulo":"","respuesta":"","puntos":[{"texto":"","fuente":"","url":""}],"foto":"","fecha":"","seccion":"","relacion":{"con":"","tipo":"","porque":""},"caminos":[{"tipo":"","q":""}]}</json>`;
}

export function promptAnalisis(p) {
  const lista = p.piezas.map(([id, f, t, x]) => `[${id}]${f ? ' (' + f + ')' : ''} ${t}: ${x}`).join('\n');
  return `Tema: «${p.tema}». Piezas que ha reunido la persona:\n${lista}\n\nAyúdale a RELACIONAR e INVESTIGAR. Devuelve:
- «relaciones»: entre 2 y 8 relaciones reales entre piezas (usa los ids): «a», «b», «tipo» (explica | contradice | consecuencia | amplia | ejemplo) y «porque» (máx. 10 palabras).
- «cadena»: los ids ordenados de causa a efecto (solo los que forman parte de la cadena).
- «faltan»: 1–3 eslabones que faltan en la cadena: «entre» [id1, id2] y «q» (máx. 12 palabras).
- «explorar»: 3–4 preguntas de máx. 12 palabras que conecten dos piezas de forma no evidente, con «a» y «b».
Solo relaciones que se sostengan con lo que dicen las piezas. Sin marcas de cita.
<json>{"relaciones":[{"a":"","b":"","tipo":"","porque":""}],"cadena":[],"faltan":[{"entre":["",""],"q":""}],"explorar":[{"a":"","b":"","q":""}]}</json>`;
}

// ---------- lectura del JSON: estricta y, si falla, tolerante (como jsonTolerante de la app) ----------
export function leeJSON(txt) {
  const bloques = [...String(txt).matchAll(/<json>([\s\S]*?)(?:<\/json>|$)/g)].map(m => m[1]);
  let t = (bloques.length ? bloques[bloques.length - 1] : String(txt).slice(String(txt).indexOf('{'))).trim();
  const i0 = t.indexOf('{'); if (i0 < 0) return { obj: null, modo: 'ninguno' };
  t = t.slice(i0);
  try { return { obj: JSON.parse(t), modo: 'estricto' }; } catch (e) {}
  let pila = [], enCad = false, es = false, sano = '';
  for (const c of t) {
    if (enCad) { if (es) es = false; else if (c === '\\') es = true; else if (c === '"') enCad = false; else if (c === '\n') { sano += '\\n'; continue; } }
    else if (c === '"') enCad = true; else if (c === '{' || c === '[') pila.push(c); else if (c === '}' || c === ']') pila.pop();
    sano += c;
  }
  let y = sano.replace(/,\s*([}\]])/g, '$1'); if (enCad) y += '"';
  y = y.replace(/,\s*$/, '').replace(/,\s*"[^"]*"\s*:?\s*$/, '').replace(/:\s*$/, ': ""') + pila.reverse().map(c => c === '{' ? '}' : ']').join('');
  try { return { obj: JSON.parse(y), modo: 'reparado' }; } catch (e) { return { obj: null, modo: 'ninguno' }; }
}

// ---------- criterios ----------
export const norma = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const OPINION = ['lamentablemente', 'afortunadamente', 'por desgracia', 'sin duda', 'es evidente que', 'vergonzoso', 'escandaloso', 'deberia', 'deberian', 'inaceptable', 'como todos sabemos', 'obviamente'];
const PLANTILLA = ['que paso', 'quien esta implicado', 'que dice cada parte', 'profundiza en', 'hay otra version'];
const FALSAS = /example\.(com|org)|ejemplo\.com|url_?real|^https?:\/\/(www\.)?(fuente|url)\.|\.\.\.$/i;
const dominio = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
const palabras = s => String(s || '').trim().split(/\s+/).filter(Boolean).length;
const TIPOS_REL = ['explica', 'contradice', 'consecuencia', 'amplia', 'ejemplo'];

export function puntua(p, r) {
  const { obj, modo } = leeJSON(r.texto || '');
  const c = { formato: modo === 'estricto' ? 1 : modo === 'reparado' ? 0.5 : 0, notas: [] };
  if (!obj) { c.total = 0; c.notas.push('sin JSON'); return c; }
  if (p.tipo === 'analisis') {
    const ids = new Set(p.piezas.map(x => x[0]));
    const rel = Array.isArray(obj.relaciones) ? obj.relaciones : [];
    const validas = rel.filter(x => x && ids.has(x.a) && ids.has(x.b) && x.a !== x.b && TIPOS_REL.includes(x.tipo) && palabras(x.porque) <= 14);
    c.relaciones = rel.length ? validas.length / rel.length : 0;
    if (rel.length < 2) { c.relaciones *= 0.5; c.notas.push('menos de 2 relaciones'); }
    const cad = Array.isArray(obj.cadena) ? obj.cadena : [];
    c.cadena = cad.length >= 2 && cad.every(x => ids.has(x)) ? 1 : 0;
    c.total = +(0.4 * c.formato + 0.4 * c.relaciones + 0.2 * c.cadena).toFixed(3);
    return c;
  }
  const todo = norma(JSON.stringify(obj));
  const faltan = ['titulo', 'respuesta', 'puntos', 'caminos'].filter(k => !(k in obj));
  if (faltan.length) { c.formato *= 0.5; c.notas.push('faltan campos: ' + faltan.join(', ')); }
  // exactitud: grupos de hechos encontrados; un hecho prohibido la anula
  const grupos = p.hechos || [];
  c.exactitud = grupos.length ? grupos.filter(g => g.some(w => todo.includes(norma(w)))).length / grupos.length : 1;
  const mal = (p.prohibidos || []).filter(w => todo.includes(norma(w)));
  if (mal.length) { c.exactitud = 0; c.notas.push('afirma algo prohibido: ' + mal.join('; ')); }
  // fuentes: urls reales, dominios distintos y, si se conocen, vistas en la búsqueda
  const puntos = Array.isArray(obj.puntos) ? obj.puntos : [];
  const urls = puntos.map(x => x && x.url).filter(u => /^https?:\/\//.test(u || ''));
  const falsas = urls.filter(u => FALSAS.test(u));
  const doms = new Set(urls.filter(u => !FALSAS.test(u)).map(dominio).filter(Boolean));
  c.dominios = doms.size;
  c.fuentes = Math.min(1, doms.size / (p.min_dominios || 2));
  if (falsas.length) { c.fuentes = Math.max(0, c.fuentes - 0.5); c.notas.push('URL de relleno: ' + falsas.join(' ')); }
  if (r.urlsVistas && r.urlsVistas.length && urls.length) {
    const vistas = new Set(r.urlsVistas.map(u => u.replace(/[#?].*$/, '').replace(/\/$/, '')));
    const fuera = urls.filter(u => !vistas.has(u.replace(/[#?].*$/, '').replace(/\/$/, '')));
    c.urls_no_vistas = fuera.length;
    if (fuera.length) { c.fuentes *= 1 - 0.5 * fuera.length / urls.length; c.notas.push(fuera.length + ' URL que no salen en la búsqueda'); }
  }
  // neutralidad: marcas de opinión; en «contraste», al menos «partes» fuentes distintas
  const op = OPINION.filter(w => todo.includes(w));
  c.neutralidad = Math.max(0, 1 - 0.25 * op.length);
  if (op.length) c.notas.push('opinión: ' + op.join(', '));
  if (p.partes && doms.size < p.partes) { c.neutralidad *= 0.5; c.notas.push('no recoge ' + p.partes + ' fuentes distintas'); }
  // caminos: 4 preguntas cortas y concretas
  const cam = (Array.isArray(obj.caminos) ? obj.caminos : []).map(x => typeof x === 'string' ? x : x && x.q).filter(Boolean);
  const buenos = cam.filter(q => palabras(q) <= 11 && !PLANTILLA.some(w => norma(q).includes(w)));
  c.caminos = Math.min(1, buenos.length / 4);
  // actualidad: la fecha del hecho dentro del plazo
  if (p.reciente_dias) {
    const f = Date.parse(obj.fecha || ''), ok = f && (r.cuando - f) / 864e5 <= p.reciente_dias;
    if (!ok) { c.exactitud *= 0.5; c.notas.push('fecha ausente o antigua: ' + (obj.fecha || '—')); }
  }
  c.total = +(0.3 * c.exactitud + 0.25 * c.fuentes + 0.15 * c.formato + 0.15 * c.neutralidad + 0.15 * c.caminos).toFixed(3);
  return c;
}

// ---------- coste (USD) ----------
// [entrada, salida] por millón. Bedrock con perfil regional eu.: +10 %. Tavily: créditos del plan gratuito (informativo).
export const PRECIOS = { 'sonnet-5-5': [2, 10], 'sonnet-5': [2, 10], 'haiku-5-5': [0.1, 0.5], 'sonnet-4-6': [3, 15], 'haiku-4-5': [1, 5], 'opus-5-5': [4, 20] };
export function coste(modelo, uso, proveedor) {
  const m = String(modelo || ''), k = Object.keys(PRECIOS).sort((a, b) => b.length - a.length).find(x => m.includes(x));
  if (!k || !uso) return null;
  const [pe, ps] = PRECIOS[k];
  const ent = (uso.input_tokens || 0) + (uso.cache_creation_input_tokens || 0) * 1.25 + (uso.cache_read_input_tokens || 0) * 0.1;
  let usd = ent / 1e6 * pe + (uso.output_tokens || 0) / 1e6 * ps;
  const busq = (uso.server_tool_use && uso.server_tool_use.web_search_requests) || 0;
  if (/^eu\.|^us\.|^apac\./.test(m)) usd *= 1.1; // Bedrock regional
  else if (proveedor === 'anthropic') usd += busq * 0.01; // búsqueda web de Anthropic
  return +usd.toFixed(5);
}

// ---------- llamadas ----------
function cuerpoDe(p, a) {
  const analisis = p.tipo === 'analisis';
  const modelo = analisis ? a.modeloAnalisis : a.modelo;
  const c = { model: modelo, max_tokens: analisis ? 5000 : 3500, system: SISTEMA, messages: [{ role: 'user', content: analisis ? promptAnalisis(p) : promptPregunta(p) }] };
  if (!analisis && p.busquedas) {
    const ws = a.proveedor === 'anthropic' ? (/haiku/.test(modelo) ? 'web_search_20250305' : a.busqueda) : (modelo === 'claude-sonnet-5-5' ? 'web_search_20260209' : 'web_search_20250305');
    c.tools = [{ type: ws, name: 'web_search', max_uses: p.busquedas }];
  }
  return c;
}

async function viaIntermediario(cuerpo, a) {
  const codigo = process.env.ANDALSO_CODIGO || '';
  const r = await fetch(a.url, { method: 'POST', signal: AbortSignal.timeout(180000), headers: { 'content-type': 'application/json', 'origin': 'https://andalso.news', 'x-andalso-codigo': codigo, 'x-andalso-progreso': '1' }, body: JSON.stringify(cuerpo) });
  const txt = await r.text();
  let fin = null, st = r.status; const eventos = [];
  if (/ndjson/.test(r.headers.get('content-type') || '')) {
    for (const l of txt.split('\n')) { if (!l.trim()) continue; let o; try { o = JSON.parse(l); } catch (e) { continue; } if (o.fin) { fin = o.fin; st = o.status; } else eventos.push(o); }
  } else { try { fin = JSON.parse(txt); } catch (e) { fin = { error: { message: txt.slice(0, 200) } }; } }
  if (st >= 400 || !fin || fin.error) throw new Error('HTTP ' + st + ': ' + ((fin && fin.error && fin.error.message) || 'sin respuesta'));
  const texto = (fin.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
  const busquedas = eventos.filter(e => e.e === 'busca').length;
  return { texto, modelo: fin.model || cuerpo.model, uso: fin.usage || null, stop: fin.stop_reason, busquedas, fuentesVistas: [...new Set(eventos.filter(e => e.e === 'fuentes').flatMap(e => e.de || []))] };
}

async function viaAnthropic(cuerpo) {
  const key = process.env.ANTHROPIC_API_KEY; if (!key) throw new Error('Falta ANTHROPIC_API_KEY en el entorno');
  const mensajes = cuerpo.messages.slice(), uso = { input_tokens: 0, output_tokens: 0, cache_read_input_tokens: 0, cache_creation_input_tokens: 0, server_tool_use: { web_search_requests: 0 } };
  const textos = [], urlsVistas = []; let d;
  for (let vuelta = 0; vuelta < 4; vuelta++) { // pause_turn: se reenvía el turno tal cual
    const r = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', signal: AbortSignal.timeout(180000), headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' }, body: JSON.stringify(Object.assign({}, cuerpo, { messages: mensajes })) });
    d = await r.json();
    if (!r.ok) throw new Error('HTTP ' + r.status + ': ' + (d.error && d.error.message));
    for (const k of Object.keys(uso)) if (k !== 'server_tool_use') uso[k] += (d.usage && d.usage[k]) || 0;
    uso.server_tool_use.web_search_requests += (d.usage && d.usage.server_tool_use && d.usage.server_tool_use.web_search_requests) || 0;
    for (const b of d.content || []) {
      if (b.type === 'text') textos.push(b.text);
      if (b.type === 'web_search_tool_result' && Array.isArray(b.content)) b.content.forEach(x => x.url && urlsVistas.push(x.url));
    }
    if (d.stop_reason !== 'pause_turn') break;
    mensajes.push({ role: 'assistant', content: d.content });
  }
  return { texto: textos.join(''), modelo: d.model, uso, stop: d.stop_reason, busquedas: uso.server_tool_use.web_search_requests, urlsVistas };
}

// ---------- estimación previa (lo que se gastaría) ----------
export function plan(preguntas, a) {
  const filas = preguntas.map(p => {
    const analisis = p.tipo === 'analisis', b = analisis ? 0 : (p.busquedas || 0);
    const modelo = analisis ? a.modeloAnalisis : a.modelo;
    // supuestos medidos en la auditoría: ~3.000 tokens de entrada sin búsqueda y ~6.500 más por búsqueda (sumando vueltas); 1.800 de salida
    const uso = { input_tokens: 3000 + 6500 * b, output_tokens: analisis ? 2500 : 1800, server_tool_use: { web_search_requests: b } };
    const id = a.proveedor === 'intermediario' ? (analisis ? 'eu.anthropic.claude-haiku-4-5' : 'eu.anthropic.claude-sonnet-4-6') : modelo;
    return { id: p.id, busquedas: b, usd: coste(id, uso, a.proveedor) || 0, tavily: a.proveedor === 'intermediario' ? 2 * b : 0 };
  });
  const usd = filas.reduce((s, f) => s + f.usd, 0) * a.repeticiones, tav = filas.reduce((s, f) => s + f.tavily, 0) * a.repeticiones;
  return { filas, usd: +usd.toFixed(3), tavily: tav };
}

// ---------- informe ----------
function resumen(res) {
  const ok = res.filter(x => !x.error), media = k => ok.length ? ok.reduce((s, x) => s + (x.criterios[k] ?? 0), 0) / ok.length : 0;
  const lat = ok.map(x => x.segundos).sort((a, b) => a - b), p = q => lat.length ? lat[Math.min(lat.length - 1, Math.floor(q * lat.length))] : 0;
  return { n: res.length, errores: res.length - ok.length, total: +media('total').toFixed(3), exactitud: +media('exactitud').toFixed(3), fuentes: +media('fuentes').toFixed(3), formato: +media('formato').toFixed(3), neutralidad: +media('neutralidad').toFixed(3), caminos: +media('caminos').toFixed(3), lat_p50: p(0.5), lat_p90: p(0.9), usd: +ok.reduce((s, x) => s + (x.usd || 0), 0).toFixed(4) };
}
function tablaMd(et, res, r) {
  let md = `# Evaluación «${et}»\n\nPreguntas: ${r.n} · errores: ${r.errores} · **nota media ${r.total}** · latencia p50 ${r.lat_p50} s / p90 ${r.lat_p90} s · coste ≈ ${r.usd} USD\n\n| Pregunta | Modelo | Nota | Exact. | Fuentes (dom.) | Formato | Neutral. | Caminos | s | USD | Notas |\n|---|---|---|---|---|---|---|---|---|---|---|\n`;
  for (const x of res) {
    const c = x.criterios || {};
    md += `| ${x.id} | ${x.modelo || '—'} | ${x.error ? 'ERROR' : c.total} | ${c.exactitud ?? '—'} | ${c.fuentes != null ? c.fuentes.toFixed(2) + ' (' + c.dominios + ')' : '—'} | ${c.formato ?? '—'} | ${c.neutralidad ?? '—'} | ${c.caminos ?? '—'} | ${x.segundos ?? '—'} | ${x.usd ?? '—'} | ${x.error || (c.notas || []).join('; ')} |\n`;
  }
  return md + '\n_Revisión humana pendiente: anota en PLANTILLA.md exactitud real (0–2) y si las fuentes existen y dicen lo que se cita._\n';
}
export function compara(a, b) {
  const ra = a.resumen, rb = b.resumen, k = ['total', 'exactitud', 'fuentes', 'formato', 'neutralidad', 'caminos', 'lat_p50', 'lat_p90', 'usd'];
  let md = `| Métrica | ${a.etiqueta} | ${b.etiqueta} | Diferencia |\n|---|---|---|---|\n`;
  for (const x of k) md += `| ${x} | ${ra[x]} | ${rb[x]} | ${+(rb[x] - ra[x]).toFixed(3)} |\n`;
  const porQ = {}; for (const x of a.resultados) (porQ[x.id] = porQ[x.id] || {}).a = x.criterios && x.criterios.total; for (const x of b.resultados) (porQ[x.id] = porQ[x.id] || {}).b = x.criterios && x.criterios.total;
  md += `\n| Pregunta | ${a.etiqueta} | ${b.etiqueta} |\n|---|---|---|\n` + Object.entries(porQ).map(([id, v]) => `| ${id} | ${v.a ?? '—'} | ${v.b ?? '—'} |`).join('\n') + '\n';
  return md;
}

// ---------- principal ----------
export async function ejecuta(a) {
  if (a.comparar) { const [x, y] = a.comparar.map(f => JSON.parse(readFileSync(f, 'utf8'))); const md = compara(x, y); console.log(md); return md; }
  let preguntas = JSON.parse(readFileSync(a.preguntas, 'utf8')).preguntas;
  if (a.solo) preguntas = preguntas.filter(p => a.solo.includes(p.id));
  const est = plan(preguntas, a);
  if (a.plan) { console.log(JSON.stringify(est, null, 2)); return est; }
  const real = a.proveedor === 'anthropic' || /andalso\.news|workers\.dev/.test(a.url);
  if (real && !a.siGastar) { console.error(`Esto llama a un servicio de pago: ≈${est.usd} USD y ${est.tavily} créditos de Tavily (${preguntas.length} preguntas × ${a.repeticiones}). Repite con --si-gastar cuando lo aprueben el fundador y finanzas.`); process.exitCode = 2; return null; }
  if (a.proveedor === 'intermediario' && real && !process.env.ANDALSO_CODIGO) throw new Error('Falta ANDALSO_CODIGO en el entorno (el código lo escribe el fundador; no lo pongas en archivos).');
  const res = [];
  for (let rep = 0; rep < a.repeticiones; rep++) for (const p of preguntas) {
    const cuerpo = cuerpoDe(p, a), t0 = Date.now();
    try {
      const r = a.proveedor === 'anthropic' ? await viaAnthropic(cuerpo) : await viaIntermediario(cuerpo, a);
      r.cuando = Date.now();
      const criterios = puntua(p, r);
      res.push({ id: p.id, rep, tipo: p.tipo, modelo: r.modelo, segundos: +((Date.now() - t0) / 1000).toFixed(1), busquedas: r.busquedas, uso: r.uso, usd: coste(r.modelo, r.uso, a.proveedor), stop: r.stop, criterios, texto: r.texto });
      console.log(`${p.id.padEnd(24)} ${String(criterios.total).padEnd(6)} ${((Date.now() - t0) / 1000).toFixed(1)} s ${(criterios.notas || []).join('; ')}`);
    } catch (e) { res.push({ id: p.id, rep, tipo: p.tipo, error: e.message, segundos: +((Date.now() - t0) / 1000).toFixed(1) }); console.log(`${p.id.padEnd(24)} ERROR  ${e.message}`); }
    if (a.pausa) await new Promise(x => setTimeout(x, a.pausa));
  }
  const etiqueta = a.etiqueta || a.proveedor + '-' + a.modelo, r = resumen(res);
  const salida = { etiqueta, cuando: new Date().toISOString(), proveedor: a.proveedor, url: a.proveedor === 'intermediario' ? a.url : 'api.anthropic.com', modelo: a.modelo, busqueda: a.busqueda, resumen: r, resultados: res };
  mkdirSync(a.salida, { recursive: true });
  const base = join(a.salida, new Date().toISOString().slice(0, 10) + '-' + etiqueta.replace(/[^\w.-]+/g, '_'));
  writeFileSync(base + '.json', JSON.stringify(salida, null, 2)); writeFileSync(base + '.md', tablaMd(etiqueta, res, r));
  console.log(`\nNota media ${r.total} · p50 ${r.lat_p50} s · ${r.usd} USD → ${base}.md`);
  return salida;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  ejecuta(leeArgs(process.argv.slice(2))).catch(e => { console.error(e.message); process.exitCode = 1; });
}
