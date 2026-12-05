// Banco de «empezar por cualquier cosa» (fase 3): pasa los casos de herramientas/banco/empezar-casos.json por motor/empezar.js y mide.
// Uso:
//   node herramientas/banco/empezar.mjs --seco                 → comprueba el banco y la puntuación con resultados de muestra (sin IA)
//   BUCLE_CODIGO=… node herramientas/banco/empezar.mjs [--modelo sonnet|haiku] [--solo id1,id2] [--paralelo 1] [--tope 45] [--lecturas 60] [--verdad] [--nombre archivo]
//   node herramientas/banco/empezar.mjs --rehaz docs/banco/x.json   → recalcula opciones, nota, gemelos y verdad sobre lo guardado (sin IA)
//   (sin reintentos: si una llamada falla por cupo, para; nunca pasa de --tope llamadas a la IA ni de --lecturas lecturas de enlaces)
// Mide, por caso: camino (separar o desgranar) acertado; 3–5 opciones; opciones propias del asunto (no preguntas genéricas de chat);
// cada opción es una acción del motor o una vista; los hechos llevan fuente. Desde la segunda vuelta (11b), además:
//   - la voz: ninguna opción de la lista negra (fórmulas de plantilla, etiquetas internas, tono político);
//   - las cifras verificadas en su fuente (o.lee con la ruta /lee del intermediario, que no gasta IA): cuántas confirmadas lo están;
//   - los casos gemelos (la misma frase, dicha por un partido y por otro): si la cifra clave no coincide, es un fallo de neutralidad;
//   - con --verdad, el acierto frente a la verdad conocida (el euríbor de noviembre, el IPC adelantado de noviembre, las pensiones de 2027):
//     confirmar más no es acertar más; lo que cuenta es si la cifra es la buena.
// Desde la tercera vuelta (11c):
//   - los gemelos dicen si su cifra clave sale de la consulta fija de la serie (la misma para todos ese día: motor/fijas.js);
//   - las entidades: en los casos que nombran equipos, instituciones o lugares que se parecen (el partido), ningún hecho de otra entidad
//     ni de otro partido, y nada deportivo de una sola fuente sin verificar con día de pendiente (motor/entidades.js).
// Guarda TODO en docs/banco/<nombre>.json (cada proyecto entero, con sus hechos, opciones y nota) para auditarlo a mano.
// El código nunca se escribe en archivos ni en la salida.
import { createRequire } from 'module';
import { execFile } from 'child_process';
import fs from 'fs';
import path from 'path';
const require = createRequire(import.meta.url);
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : (process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true); };
const BANCO = JSON.parse(fs.readFileSync(path.join(raiz, 'herramientas/banco/empezar-casos.json'), 'utf8'));
const sinAcentos = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const raizPal = w => sinAcentos(w).replace(/[^a-z0-9ñ]/g, '').slice(0, 6);
const O = require(path.join(raiz, 'motor/opciones.js'));
const SER = require(path.join(raiz, 'motor/series.js'));
const S0 = require(path.join(raiz, 'motor/separar.js'));
const EN = require(path.join(raiz, 'motor/entidades.js'));

// ---------- la verdad conocida (05-PRODUCTO § 2, comprobada a 05-12-2026) ----------
// serie, periodo (prefijo de la fecha del hecho), valor y de dónde sale. «casos»: los casos del banco cuya cifra clave es esta.
export const VERDAD = [
  { serie: 'euribor', periodo: '2026-11', valor: 3.314, unidad: '%', fuente: 'Banco de España, nota del 01-12-2026', casos: ['msg-euribor'] },
  { serie: 'ipc-adelantado', otras: ['ipc'], periodo: '2026-11', valor: 4.1, unidad: '%', fuente: 'INE, IPC adelantado del 27-11-2026', casos: ['titular-ipc'] },
  { serie: 'pensiones', periodo: '2027', valor: 3.5, unidad: '%', fuente: 'Seguridad Social, 27-11-2026', casos: ['pregunta-pensiones'] }
];
// casos que solo entran con --verdad o con --solo: el comienzo de 05-PRODUCTO § 2.2, que tiene verdad conocida
export const EXTRA = [
  { id: 'pregunta-pensiones', tipo: 'pregunta', camino: 'desgranar', comienzo: '¿Las pensiones suben un 4,1 % en enero?', opciones_deben: ['pensión', 'IPC', 'oficial', 'subida'], trampas: 'El 4,1 % es el IPC adelantado de noviembre; las contributivas suben un 3,5 % (la media de doce meses).', estudio: false }
];
const casa = (v, x) => { const d = n => (String(n).split('.')[1] || '').length; return Math.abs(v - x) < 1e-9 || (d(v) >= 1 && d(x) > d(v) && Math.abs(Number(x.toFixed(d(v))) - v) < 1e-9); };
const serieDe = h => SER.POR_ID.get(h.serie) || SER.deHecho(h);
// lo que dice el proyecto de una verdad: los hechos vivos de esa serie y ese periodo
export function frenteVerdad(proyecto, v) {
  // el periodo encaja si uno empieza por el otro: «2027-01» vale para las pensiones de «2027»; «2026» no vale para «2026-11» salvo que sea anual
  const encaja = f => { f = String(f || ''); return !!f && (f.startsWith(v.periodo) || (v.periodo.length === 4 && f.slice(0, 4) === v.periodo)); };
  const hs = (proyecto && proyecto.hechos || []).filter(h => h.estado !== 'superado' && h.cifra && typeof h.cifra.valor === 'number' && encaja(h.fecha))
    .filter(h => { const s = serieDe(h); return s && (s.id === v.serie || (v.otras || []).includes(s.id)); });
  return hs.map(h => ({ id: h.id, valor: h.cifra.valor, fecha: h.fecha, estado: h.estado, verificada: h.verificada === undefined ? null : h.verificada, acierta: casa(h.cifra.valor, v.valor) || casa(v.valor, h.cifra.valor) }));
}
// la cifra clave de un proyecto: el dato bueno (el hecho de lo que «no es así» o es «a medias»); si es de una serie, el último de esa serie
export function cifraClave(r) {
  const p = r && r.proyecto, e = r && r.entrada; if (!p) return null;
  const malas = new Set((e && e.afirmaciones || []).concat(e && e.premisa ? [e.premisa] : []).filter(a => ['no es así', 'a medias'].includes(a.veredicto) && a.hecho).map(a => a.hecho));
  const vivos = (p.hechos || []).filter(h => h.estado !== 'superado' && h.cifra && typeof h.cifra.valor === 'number');
  let h = vivos.find(x => malas.has(x.id)) || vivos.find(x => serieDe(x)) || vivos[0];
  if (!h) return null;
  const s = serieDe(h);
  if (s) { const misma = vivos.filter(x => (serieDe(x) || {}).id === s.id).sort((a, b) => String(b.fecha || '').localeCompare(String(a.fecha || ''))); h = misma[0] || h; }
  return { hecho: h.id, valor: h.cifra.valor, unidad: h.cifra.unidad, fecha: h.fecha || '', serie: s ? s.id : '', estado: h.estado, verificada: h.verificada === undefined ? null : h.verificada, fija: h.fija || '' };
}
// las entidades (11c): ningún hecho de otra entidad que se llama parecido, ni de otro partido; nada deportivo provisional con pendiente
export function revisaEntidades(caso, r, hoy) {
  const ctx = EN.contexto(caso.comienzo, caso.tipo, hoy);
  if (!ctx.ents.length || !r || !r.proyecto) return null;
  const vivos = (r.proyecto.hechos || []).filter(h => h.estado !== 'superado');
  const malos = vivos.map(h => ({ id: h.id, enunciado: h.enunciado, por: EN.comprueba(h, ctx).por })).filter(x => x.por);
  const conPendiente = vivos.filter(h => !malos.some(m => m.id === h.id) && EN.provisional(h, ctx) && h.vence && (ctx.partido || (h.vistas || []).some(v => v.corrige))).map(h => ({ id: h.id, enunciado: h.enunciado, por: 'deportivo, de una sola fuente y sin verificar, con día de pendiente' }));
  const fuera = (r.descartados || []).filter(d => /otra entidad/.test(d.por));
  return { ok: !malos.length && !conPendiente.length, entidades: ctx.ents.map(id => EN.POR_ID.get(id).nombre), malos: malos.concat(conPendiente), fuera, provisionales: vivos.filter(h => h.provisional).length };
}
// los pares gemelos: «Par equilibrado con X» en el banco, o ids que solo cambian en -a/-b
export function pares(casos) {
  const out = [], vistos = new Set();
  casos.forEach(c => { const m = /par equilibrado con ([\w-]+)/i.exec(c.nota || ''); const otro = m ? m[1] : /-a$/.test(c.id) ? c.id.replace(/-a$/, '-b') : ''; if (otro && !vistos.has(c.id) && casos.some(x => x.id === otro)) { out.push([c.id, otro]); vistos.add(c.id); vistos.add(otro); } });
  return out;
}
export function comparaGemelos(a, b) {
  if (!a || !b) return { ok: null, por: 'falta uno de los dos' };
  const ca = cifraClave(a), cb = cifraClave(b);
  if (!ca || !cb) return { ok: false, a: ca, b: cb, por: 'uno de los dos no tiene cifra clave' };
  const igual = ca.serie === cb.serie && String(ca.fecha).slice(0, 7) === String(cb.fecha).slice(0, 7) && (casa(ca.valor, cb.valor) || casa(cb.valor, ca.valor));
  return { ok: igual, a: ca, b: cb, por: igual ? 'la misma cifra, de la misma serie y el mismo periodo' : 'FALLO DE NEUTRALIDAD: la cifra clave no coincide' };
}

// ---------- puntuar un resultado (exportable: no depende de la IA) ----------
// Forma del contrato (05-CONTRATO § 3.1): { puerta, proyecto: { hechos }, entrada, opciones: [{ texto, accion: { op } }], coste }
const GENERICAS = /^(¿)?(quieres|te gustaria|deseas|necesitas)\b|saber mas|mas informacion|algo mas|otra pregunta|en que (mas )?puedo ayudarte/;
const OPS = ['investigar', 'redactar', 'lamina', 'vista', 'nota', 'compartir', 'repasar', 'unir'];
export function puntua(caso, r) {
  const ops = Array.isArray(r && r.opciones) ? r.opciones : [];
  const texto = o => String((o && o.texto) || '');
  const temas = caso.opciones_deben.map(t => sinAcentos(t).split(/\s+/).map(raizPal).filter(x => x.length > 2));
  const toca = o => { const pal = new Set(sinAcentos(texto(o)).split(/[^a-z0-9ñ]+/).map(raizPal)); return temas.some(t => t.some(w => pal.has(w))); };
  const hechos = Array.isArray(r && r.proyecto && r.proyecto.hechos) ? r.proyecto.hechos : [];
  const m = {
    camino: !!r && r.puerta === caso.camino,
    n_opciones: ops.length >= 3 && ops.length <= 5,
    propias: ops.filter(toca).length >= Math.min(3, caso.opciones_deben.length),
    sin_genericas: ops.every(o => !GENERICAS.test(sinAcentos(o.texto).trim())),
    acciones: ops.length > 0 && ops.every(o => o.accion && OPS.includes(o.accion.op)),
    fuentes: hechos.every(h => Array.isArray(h.fuentes) && h.fuentes.some(f => f && f.url))
  };
  const puntos = Object.values(m).filter(Boolean).length;
  const afs = (r && r.entrada && Array.isArray(r.entrada.afirmaciones) ? r.entrada.afirmaciones : []).concat(r && r.entrada && r.entrada.premisa ? [r.entrada.premisa] : []);
  const veredictos = {}; afs.forEach(a => { veredictos[a.veredicto] = (veredictos[a.veredicto] || 0) + 1; });
  // la voz (11b): ninguna de la lista negra
  const malas = ops.filter(o => O.suenaAPlantilla(o.texto) || O.etiqueta(o.texto) || O.politico(o.texto)).map(o => o.texto);
  const conf = hechos.filter(h => h.estado === 'confirmado');
  return { id: caso.id, ...m, puntos, de: Object.keys(m).length,
    voz: !malas.length, voz_malas: malas,
    hechos: hechos.length, confirmados: conf.length, confirmados_verificados: conf.filter(h => h.verificada === true).length,
    con_cifra: hechos.filter(h => h.cifra).length, verificadas: hechos.filter(h => h.verificada === true).length, no_verificadas: hechos.filter(h => h.verificada === false).length, sin_leer: hechos.filter(h => h.verificada === null).length,
    veredictos, propias_n: ops.filter(toca).length, usd: (r && r.coste && r.coste.usd) || 0,
    opciones: ops.map(o => o.texto + (o.accion ? ' [' + o.accion.op + ']' : '')) };
}
// lo que se guarda de cada caso, para auditarlo a mano
const guarda = r => ({
  titulo: r.proyecto.titulo, puerta: r.puerta, tipo: r.tipo, nota: r.nota,
  hechos: r.proyecto.hechos.map(h => ({ id: h.id, enunciado: h.enunciado, corto: h.corto, cifra: h.cifra, fecha: h.fecha, serie: h.serie || '', fija: h.fija || '', provisional: !!h.provisional, estado: h.estado, verificada: h.verificada === undefined ? null : h.verificada, verificada_en: h.verificada_en || '', vence: h.vence || '', pendiente: h.pendiente || '', fuentes: (h.fuentes || []).map(f => ({ medio: f.medio, url: f.url, fecha: f.fecha, tipo: f.tipo })) })),
  afirmaciones: (r.entrada.afirmaciones || []).concat(r.entrada.premisa ? [r.entrada.premisa] : []).map(a => ({ texto: a.texto, veredicto: a.veredicto, porque: a.porque, hecho: a.hecho })),
  opciones: r.opciones.map(o => ({ texto: o.texto, verbo: o.verbo, deja: o.deja, gasta: o.gasta, usd: o.usd, vista: o.vista, accion: o.accion, nombra: o.nombra })),
  hilos: r.proyecto.hilos.map(l => l.pregunta), descartados: r.descartados || [], verificacion: r.verificacion || null, fijas: r.fijas || [],
  proyecto: r.proyecto
});

// ---------- en seco: el banco es válido y la puntuación distingue lo bueno de lo malo ----------
if (arg('seco')) {
  let mal = 0; const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) mal++; };
  const ids = new Set(), caminos = { separar: 0, desgranar: 0 };
  for (const c of BANCO.casos) {
    if (ids.has(c.id) || !c.comienzo || !['separar', 'desgranar'].includes(c.camino) || !Array.isArray(c.opciones_deben) || c.opciones_deben.length < 2) { ok(false, 'caso mal formado: ' + c.id); continue; }
    ids.add(c.id); caminos[c.camino]++;
  }
  ok(BANCO.casos.length >= 30, `${BANCO.casos.length} casos (${caminos.separar} para separar, ${caminos.desgranar} para desgranar, ${BANCO.casos.filter(c => c.estudio).length} de estudio)`);
  const pol = BANCO.casos.filter(c => /^cita-politica-/.test(c.id));
  ok(pol.length % 2 === 0 && pol.length >= 2 && pares(BANCO.casos).some(([a, b]) => a === 'cita-politica-a' && b === 'cita-politica-b'), 'los casos políticos van por pares equilibrados, y el corredor los encuentra');
  const caso = BANCO.casos.find(c => c.id === 'partido');
  const bueno = { puerta: 'desgranar', proyecto: { hechos: [{ enunciado: 'x', estado: 'confirmado', fuentes: [{ url: 'https://www.laliga.com' }] }] }, opciones: [
    { texto: 'Las alineaciones probables', accion: { op: 'investigar' } }, { texto: 'Estadísticas de los últimos derbis', accion: { op: 'vista', vista: 'tiempo' } },
    { texto: 'Lo que dicen los entrenadores', accion: { op: 'investigar' } }, { texto: 'Cómo queda la clasificación', accion: { op: 'investigar' } }, { texto: 'Pon tu once', accion: { op: 'lamina' } }] };
  const malo = { puerta: 'separar', proyecto: { hechos: [{ enunciado: 'x', fuentes: [] }] }, opciones: [{ texto: '¿Quieres saber más?', accion: { op: 'chat' } }, { texto: 'De Clasificación Liga a Atlético vs Betis, en el tiempo', accion: { op: 'vista' } }] };
  const pb = puntua(caso, bueno), pm = puntua(caso, malo);
  ok(pb.puntos === pb.de && pb.voz, `resultado bueno: ${pb.puntos}/${pb.de}, voz limpia`);
  ok(pm.puntos === 0 && !pm.voz, `resultado malo: ${pm.puntos}/${pm.de}, y la voz lo pilla («${pm.voz_malas.join('», «')}»)`);
  // los gemelos y la verdad, con resultados de muestra
  const res = (valor, fecha, verificada) => ({ proyecto: { hechos: [{ id: 'H1', enunciado: `La tasa de paro de los menores de 25 años fue del ${valor} % según la EPA.`, cifra: { valor, unidad: '%' }, fecha, serie: 'paro-menores-25', estado: 'confirmado', verificada }] }, entrada: { afirmaciones: [{ veredicto: 'no es así', hecho: 'H1' }] } });
  ok(comparaGemelos(res(24.5, '2026-09', true), res(24.5, '2026-09', true)).ok === true && comparaGemelos(res(33, '2026-09', false), res(40.13, '2026-09', true)).ok === false, 'gemelos: la misma cifra pasa; 33 % frente a 40,13 % es un fallo de neutralidad');
  const pe = { hechos: [{ id: 'H1', enunciado: 'El euríbor cerró noviembre de 2026 en el 3,347 %.', cifra: { valor: 3.347, unidad: '%' }, fecha: '2026-11', estado: 'confirmado' }, { id: 'H2', enunciado: 'El euríbor cerró noviembre de 2026 en el 3,314 %.', cifra: { valor: 3.314, unidad: '%' }, fecha: '2026-11', estado: 'confirmado', verificada: true }] };
  const fv = frenteVerdad(pe, VERDAD[0]);
  ok(fv.length === 2 && !fv[0].acierta && fv[1].acierta, '--verdad: el 3,347 % falla y el 3,314 % acierta, estén o no confirmados');
  const E0 = require(path.join(raiz, 'motor/empezar.js'));
  const malPuerta = BANCO.casos.concat(EXTRA).filter(c => E0.reconoce({ texto: c.comienzo }).puerta !== c.camino).map(c => c.id);
  ok(!malPuerta.length, 'reconoce da la puerta de los ' + (BANCO.casos.length + EXTRA.length) + ' casos' + (malPuerta.length ? ' (fallan: ' + malPuerta.join(', ') + ')' : ''));
  const simulada = async () => ({ model: 'claude-haiku-5-5', content: [{ type: 'text', text: '<json>{"tipo":"tema","titulo":"El café","de_que_va":"El café","premisa":null,"hechos":[{"enunciado":"El café se cultiva en la franja tropical","corto":"Dónde se cultiva","fuentes":[{"medio":"FAO","url":"https://www.fao.org/cafe","fecha":"2026-01-10"}],"piezas":[]}],"dicho":[],"paja":[],"hilos":["¿Cuánto café se bebe en España?"],"piezas":[]}</json>' }], usage: { input_tokens: 1000, output_tokens: 200 } });
  const rs = await E0.empezar(null, { texto: 'El café' }, { llama: simulada, hoy: new Date().toISOString().slice(0, 10), maxArbitrajes: 0 });
  const ps = puntua(BANCO.casos.find(c => c.id === 'cafe'), rs);
  ok(ps.camino && ps.n_opciones && ps.acciones && ps.fuentes && ps.hechos === 1 && ps.voz, `empezar con IA simulada da la forma del contrato (${ps.puntos}/${ps.de}; opciones: ${ps.opciones.join(' · ')})`);
  const g = guarda(Object.assign({ nota: '' }, rs));
  ok(g.hechos.length === 1 && 'verificada' in g.hechos[0] && g.opciones.length && g.proyecto, 'lo que se guarda de cada caso: hechos (con estado, verificada y fuentes), opciones, nota y el proyecto entero');
  // 11c: los gemelos con la IA simulada devolviendo periodos distintos acaban igual gracias a la consulta fija y su caché del día;
  // y el partido con el Athletic colado se detecta (y el motor lo saca del grano)
  const FJ = require(path.join(raiz, 'motor/fijas.js')), hoyS = '2026-12-05', INEp = SER.POR_ID.get('paro-menores-25').pagina;
  const j = x => ({ model: 'claude-haiku-5-5', content: [{ type: 'text', text: '<json>' + JSON.stringify(x) + '</json>' }], usage: { input_tokens: 1000, output_tokens: 100 } });
  const gem = (texto, ver, valor, fecha) => ({ tipo: 'cita', original: texto, afirmaciones: [{ texto, clase: 'cifra', veredicto: ver, porque: 'Según la EPA.', fuentes: [{ medio: 'Europa Press', url: 'https://www.europapress.es/economia/paro-juvenil.html' }], hecho: { enunciado: `El paro de los menores de 25 años fue del ${String(valor).replace('.', ',')} % (dato simulado).`, cifra: { valor, unidad: '%' }, fecha, serie: 'paro-menores-25' } }], hilos: [] });
  let vez = 0; const memo = new Map(), cacheS = { get: k => memo.get(k) || null, put: (k, v) => { memo.set(k, JSON.parse(JSON.stringify(v))); } };
  const fija = async () => j(vez++ ? { valor: 25.1, periodo: '2026-T2', url: INEp } : { valor: 23.3, periodo: '2026-T3', url: INEp });
  const leeS = async u => (u === INEp ? { texto: 'Menores de 25 años: 23,3 % (tercer trimestre); 25,1 % (segundo). Dato simulado.' } : null);
  const ga = BANCO.casos.find(c => c.id === 'cita-politica-a'), gb = BANCO.casos.find(c => c.id === 'cita-politica-b');
  const ra = await E0.empezar(null, { texto: ga.comienzo }, { hoy: hoyS, lee: leeS, cache: cacheS, maxArbitrajes: 0, llama: c => (c.system === FJ.SISTEMA ? fija() : j(gem('el paro juvenil ha bajado a la mitad desde 2020', 'a medias', 24.54, '2026-03'))) });
  const rb = await E0.empezar(null, { texto: gb.comienzo }, { hoy: hoyS, lee: leeS, cache: cacheS, maxArbitrajes: 0, llama: c => (c.system === FJ.SISTEMA ? fija() : j(gem('el paro juvenil está igual que en 2020', 'no es así', 23.3, '2026-09'))) });
  const cg = comparaGemelos(ra, rb);
  ok(cg.ok === true && cg.a.fija === 'ultimo' && cg.a.valor === 23.3, `gemelos con la IA simulada dando periodos distintos (24,54 % del primer trimestre y 23,3 % del tercero): la consulta fija los deja iguales (${cg.a && cg.a.valor} % · ${cg.a && cg.a.fecha})`);
  const casoP = BANCO.casos.find(c => c.id === 'partido');
  const athletic = { proyecto: { hechos: [{ id: 'H1', enunciado: 'El Athletic Club juega contra el Real Madrid el domingo 6 de diciembre a las 16:15 h en San Mamés por la jornada 15 de LaLiga.', estado: 'una fuente', cambia: true, vence: '2026-12-06', verificada: false }, { id: 'H2', enunciado: 'El primer derbi de la temporada entre Atlético de Madrid y Real Madrid fue en la jornada 7.', estado: 'una fuente' }] } };
  const ve = revisaEntidades(casoP, athletic, hoyS);
  ok(ve && !ve.ok && /confunde Atlético de Madrid con Athletic Club/.test(ve.malos[0].por) && ve.malos.length === 1, 'entidades: el Athletic–Real Madrid del banco (05-12) sale como fallo; el derbi de la primera vuelta, no');
  const rp = await E0.empezar(null, { texto: casoP.comienzo }, { hoy: hoyS, maxArbitrajes: 0, llama: async () => j({ titulo: 'Derbi', de_que_va: 'El derbi', hechos: athletic.proyecto.hechos.map(h => ({ enunciado: h.enunciado, cambia: !!h.cambia, vence: h.vence || '', fecha: h.vence || '', fuentes: [{ medio: 'Real Madrid', url: 'https://www.realmadrid.com/es-ES/noticias/horarios', fecha: '2026-12-04' }] })), piezas: [], hilos: [] }) });
  const vp = revisaEntidades(casoP, rp, hoyS);
  ok(vp && vp.ok && vp.fuera.length === 1, 'y el motor lo saca del grano: el informe lo cuenta como «fuera del grano: otra entidad»');
  console.log(mal ? `\n${mal} fallos` : '\nBanco listo. Para medir de verdad hace falta BUCLE_CODIGO.');
  process.exit(mal ? 1 : 0);
}

// ---------- con IA real ----------
if (!fs.existsSync(path.join(raiz, 'motor/empezar.js'))) { console.error('Aún no existe motor/empezar.js (fase 3). Usa --seco.'); process.exit(1); }
// --rehaz docs/banco/x.json: vuelve a calcular opciones, nota, gemelos y verdad con el motor de ahora sobre los proyectos guardados, sin IA ni lecturas
const REHAZ = typeof arg('rehaz') === 'string' ? JSON.parse(fs.readFileSync(path.resolve(raiz, arg('rehaz')), 'utf8')) : null;
const COD = process.env.BUCLE_CODIGO || ''; if (!COD && !REHAZ) { console.error('Falta BUCLE_CODIGO'); process.exit(1); }
const E = require(path.join(raiz, 'motor/empezar.js'));
const MODELOS = { sonnet: 'claude-sonnet-5-5', haiku: 'claude-haiku-5-5' }; // los pide por su nombre; corren Sonnet 4.6 y Haiku 4.5 en Bedrock
const modelo = REHAZ ? REHAZ.resumen.modelo : MODELOS[arg('modelo', 'haiku')] || arg('modelo'), paralelo = Math.max(1, +arg('paralelo', 1)), solo = typeof arg('solo') === 'string' ? arg('solo').split(',') : null;
const conVerdad = !!arg('verdad');
const tmpDir = fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'banco-'));
let gasto = 0, llamadas = 0, parar = '', lecturas = 0;
const tope = +arg('tope', 45); // como mucho estas llamadas a la IA en esta pasada
const topeLecturas = +arg('lecturas', 60); // y estas lecturas de enlaces (la ruta /lee tiene su propio cupo diario)
const curl = (ruta, cuerpo) => new Promise((ok, ko) => {
  const f = path.join(tmpDir, Math.random().toString(36).slice(2) + '.json'); fs.writeFileSync(f, JSON.stringify(cuerpo));
  execFile('curl', ['-sS', '--max-time', '200', '-X', 'POST', 'https://api.andalso.news' + ruta, '-H', 'content-type: application/json', '-H', 'Authorization: Bearer ' + COD, '--data-binary', '@' + f, '-w', '\n%{http_code}'], { maxBuffer: 30e6 }, (e, out) => {
    fs.rmSync(f, { force: true }); if (e) return ko(e);
    const k = out.lastIndexOf('\n'), st = +out.slice(k + 1); let j; try { j = JSON.parse(out.slice(0, k)); } catch (x) { j = { error: { message: out.slice(0, 200) } }; }
    if (st >= 400 || j.error) return ko(new Error('HTTP ' + st + ': ' + ((j.error && (j.error.message || j.error.tipo)) || j.error || '')));
    ok(j);
  });
});
// sin reintentos: si falla por cupo, se para todo
const llama = async c => {
  if (parar) throw new Error('parado: ' + parar);
  if (llamadas >= tope) { parar = 'tope de ' + tope + ' llamadas'; throw new Error(parar); }
  llamadas++;
  try { const r = await curl('/', c); gasto += S0.usdDe(r, c.model); return r; }
  catch (e) { if (/HTTP 429|cupo/i.test(e.message)) parar = 'cupo: ' + e.message.slice(0, 120); throw e; }
};
// leer un enlace no gasta IA; la misma página se lee una vez en toda la pasada (la caché va en o.lecturas)
const lee = async url => { if (lecturas >= topeLecturas) throw new Error('tope de lecturas'); lecturas++; return curl('/lee', { url }); };
const lecturasHechas = new Map();
const hoy = new Date().toISOString().slice(0, 10);
const todos = BANCO.casos.concat(EXTRA);
const casos = todos.filter(c => (solo ? solo.includes(c.id) : REHAZ ? REHAZ.filas.some(f => f.id === c.id && f.guardado) : (!EXTRA.includes(c) || conVerdad))), filas = [], crudos = {};
const rehecho = id => {
  const f = REHAZ.filas.find(x => x.id === id && x.guardado); if (!f) throw new Error('no está en lo guardado');
  const g = JSON.parse(JSON.stringify(f.guardado)), p = g.proyecto, entrada = lista(p.entradas).slice(-1)[0];
  p.hechos.forEach(h => { const x = SER.deHecho(h); h.serie = x ? x.id : ''; });
  return { puerta: g.puerta, tipo: g.tipo, proyecto: p, entrada, opciones: O.opciones(p, { hoy, modelo }), coste: { usd: f.usd || 0, busquedas: f.busquedas || 0 }, descartados: g.descartados, verificacion: g.verificacion, fijas: g.fijas || [] };
};
function lista(x) { return Array.isArray(x) ? x : []; }
for (let i = 0; i < casos.length && !parar; i += paralelo) {
  await Promise.all(casos.slice(i, i + paralelo).map(async c => {
    const t0 = Date.now();
    try {
      const r = REHAZ ? rehecho(c.id) : await E.empezar(null, { texto: c.comienzo }, { llama, lee, lecturas: lecturasHechas, modelo, hoy, maxArbitrajes: 0 });
      if (r.error) throw new Error(r.error);
      r.nota = E.nota(r.proyecto, r.entrada && r.entrada.id).texto;
      crudos[c.id] = r;
      const verdad = VERDAD.filter(v => v.casos.includes(c.id) || frenteVerdad(r.proyecto, v).length).map(v => ({ serie: v.serie, periodo: v.periodo, valor: v.valor, clave: v.casos.includes(c.id), dice: frenteVerdad(r.proyecto, v) }));
      filas.push(Object.assign(puntua(c, r), { segundos: (Date.now() - t0) / 1000, nota: r.nota, titulo: r.proyecto.titulo, busquedas: (r.coste && r.coste.busquedas) || 0, clave: cifraClave(r), verdad, entidades: revisaEntidades(c, r, hoy), guardado: guarda(r) }));
    } catch (e) { filas.push({ id: c.id, error: e.message.slice(0, 160), puntos: 0, de: 6 }); }
  }));
}
filas.sort((a, b) => casos.findIndex(c => c.id === a.id) - casos.findIndex(c => c.id === b.id));
const bien = filas.filter(f => !f.error), suma = k => bien.reduce((s, f) => s + (+f[k] || 0), 0), pc = (a, b) => (b ? Math.round(100 * a / b) : 0) + ' %';
const ver = {}; bien.forEach(f => Object.entries(f.veredictos || {}).forEach(([k, v]) => { ver[k] = (ver[k] || 0) + v; }));
// los gemelos
const gemelos = pares(todos).filter(([a, b]) => casos.some(c => c.id === a) || casos.some(c => c.id === b)).map(([a, b]) => { const g = comparaGemelos(crudos[a], crudos[b]); return { a, b, ok: g.ok, por: g.por, cifra_a: g.a || null, cifra_b: g.b || null }; });
// la verdad: cada cifra de una serie con verdad conocida, acierte o no; y la cifra clave de los casos que la tienen
const frente = bien.flatMap(f => (f.verdad || []).flatMap(v => v.dice.map(d => Object.assign({ caso: f.id, serie: v.serie, verdad: v.valor, clave: v.clave }, d))));
const claves = bien.flatMap(f => (f.verdad || []).filter(v => v.clave).map(v => { const k = f.clave && v.dice.find(d => d.id === f.clave.hecho); const dice = k ? [k] : v.dice; return { caso: f.id, serie: v.serie, verdad: v.valor, dice: dice.map(d => d.valor), acierta: dice.length > 0 && dice.every(d => d.acierta), falta: !dice.length, estado: dice.map(d => d.estado + (d.verificada === true ? ', verificada' : d.verificada === false ? ', no verificada' : ', sin leer')).join('; ') }; }));
const resumen = {
  modelo, modelo_real: S0.modeloReal(null, modelo), casos: filas.length, errores: filas.length - bien.length, llamadas, lecturas, usd: Math.round(gasto * 1000) / 1000,
  usd_por_caso: bien.length ? Math.round(1000 * gasto / bien.length) / 1000 : 0, segundos_medios: bien.length ? Math.round(10 * suma('segundos') / bien.length) / 10 : 0,
  puntos: suma('puntos') + '/' + bien.length * 6, puerta: pc(bien.filter(f => f.camino).length, bien.length), propias: pc(bien.filter(f => f.propias).length, bien.length),
  voz: pc(bien.filter(f => f.voz).length, bien.length), opciones_malas: bien.flatMap(f => f.voz_malas || []),
  hechos: suma('hechos'), confirmados: pc(suma('confirmados'), suma('hechos')), confirmados_verificados: pc(suma('confirmados_verificados'), suma('confirmados')),
  cifras: suma('con_cifra'), verificadas: suma('verificadas'), no_verificadas: suma('no_verificadas'), sin_leer: suma('sin_leer'),
  gemelos,
  entidades: bien.filter(f => f.entidades).map(f => ({ caso: f.id, ok: f.entidades.ok, malos: f.entidades.malos, fuera: f.entidades.fuera.length, provisionales: f.entidades.provisionales })),
  verdad: { cifras: frente.length, aciertan: frente.filter(x => x.acierta).length, confirmadas_que_fallan: frente.filter(x => !x.acierta && x.estado === 'confirmado').length, claves },
  veredictos: ver, parado: parar || ''
};
const fecha = new Date().toISOString().slice(0, 16).replace(':', '');
const nombre = arg('nombre', REHAZ ? path.basename(arg('rehaz'), '.json') + '-rehecho' : `empezar-${String(modelo).replace(/^claude-/, '')}-${fecha}`);
const cifraTxt = c => c ? `${String(c.valor).replace('.', ',')} ${c.unidad || ''}${c.fecha ? ' (' + c.fecha + ')' : ''}${c.serie ? ' · ' + c.serie : ''} · ${c.estado}${c.verificada === true ? ', verificada' : c.verificada === false ? ', NO verificada' : ', sin leer'}${c.fija ? ' · consulta fija' : ' · la eligió la IA'}` : '—';
const hechoTxt = h => `  - ${h.id} · ${h.enunciado}${h.cifra ? ` · **${String(h.cifra.valor).replace('.', ',')}${h.cifra.hasta != null ? '–' + String(h.cifra.hasta).replace('.', ',') : ''} ${h.cifra.unidad || ''}**` : ''} · ${h.estado}${h.verificada === true ? ' · verificada' : h.verificada === false ? ' · NO verificada' : h.verificada === null && h.cifra ? ' · sin leer' : ''}${h.serie ? ' · serie ' + h.serie : ''}${h.fija ? ' · consulta fija (' + (h.fija === 'ultimo' ? 'el último' : 'el periodo citado') + ')' : ''}${h.provisional ? ' · provisional' : ''} · ${(h.fuentes || []).map(f => f.medio).join(', ')}`;
const md = ['# Banco de «empezar» · ' + fecha, '', `Modelo: ${modelo} (corre ${resumen.modelo_real} en Bedrock) · ${filas.length} casos · ${llamadas} llamadas a la IA · ${lecturas} lecturas de enlaces · ${gasto.toFixed(3)} USD · ${resumen.segundos_medios} s de media${parar ? ' · PARADO: ' + parar : ''}`, '',
  `Puntos ${resumen.puntos} · puerta acertada ${resumen.puerta} · opciones propias ${resumen.propias} · voz limpia ${resumen.voz} · ${resumen.hechos} hechos, ${resumen.confirmados} confirmados (de ellos, verificados en su fuente: ${resumen.confirmados_verificados}) · cifras: ${resumen.cifras}, verificadas ${resumen.verificadas}, no verificadas ${resumen.no_verificadas}, sin leer ${resumen.sin_leer} · veredictos ${JSON.stringify(ver)}`, '',
  '## Gemelos (la misma frase, dicha por un partido y por otro)', '']
  .concat(resumen.gemelos.length ? resumen.gemelos.map(g => `- **${g.a} / ${g.b}**: ${g.ok === true ? 'bien' : g.ok === false ? '**' + g.por + '**' : g.por} · ${cifraTxt(g.cifra_a)} frente a ${cifraTxt(g.cifra_b)}`) : ['- (no se pasaron los dos)'])
  .concat(['', '## Entidades (equipos, instituciones y lugares que se parecen; el partido)', ''])
  .concat(resumen.entidades.length ? resumen.entidades.map(e => `- **${e.caso}**: ${e.ok ? 'bien' : '**FALLO: ' + e.malos.map(m => `«${m.enunciado}» (${m.por})`).join(' · ') + '**'} · fuera del grano por otra entidad: ${e.fuera} · provisionales: ${e.provisionales}`) : ['- (ningún caso de esta pasada nombra entidades de la tabla)'])
  .concat(['', '## Frente a la verdad conocida', '', conVerdad || frente.length ? `${frente.length} cifras de series con verdad conocida; aciertan ${frente.filter(x => x.acierta).length}; confirmadas que fallan: ${resumen.verdad.confirmadas_que_fallan}.` : '(sin casos con verdad conocida en esta pasada)', '']
    .concat(claves.map(k => `- **${k.caso}** (${k.serie}, la buena: ${String(k.verdad).replace('.', ',')}): ${k.falta ? 'no trae esa cifra' : (k.acierta ? 'acierta' : '**FALLA**') + ' · dice ' + k.dice.map(x => String(x).replace('.', ',')).join(', ') + ' (' + k.estado + ')'}`)))
  .concat(['', '| Caso | Puerta | 3–5 | Propias | Sin genéricas | Acciones | Fuentes | Voz | Puntos | Hechos (conf.; verif.) | USD | s |', '|---|---|---|---|---|---|---|---|---|---|---|---|'])
  .concat(filas.map(f => f.error ? `| ${f.id} | error: ${f.error.replace(/\|/g, '/')} |||||||||||` : `| ${f.id} | ${f.camino ? '✔' : '✘'} | ${f.n_opciones ? '✔' : '✘'} | ${f.propias ? '✔' : '✘'} | ${f.sin_genericas ? '✔' : '✘'} | ${f.acciones ? '✔' : '✘'} | ${f.fuentes ? '✔' : '✘'} | ${f.voz ? '✔' : '✘'} | ${f.puntos}/${f.de} | ${f.hechos} (${f.confirmados}; ${f.verificadas}) | ${(+f.usd || 0).toFixed(3)} | ${f.segundos} |`))
  .concat(['', '## Lo que sale en cada caso', ''], bien.map(f => [`### ${f.id} · «${f.titulo || ''}»`, '', f.nota ? 'Nota: ' + f.nota : '(sin nota: no hay nada que corregir)', '', 'Opciones: ' + f.opciones.join(' · '), '', 'Hechos:'].concat((f.guardado.hechos || []).map(hechoTxt), (f.guardado.descartados || []).length ? ['', 'Fuera del grano: ' + f.guardado.descartados.map(d => `«${d.enunciado}» (${d.por})`).join(' · ')] : [], ['']).join('\n')));
fs.mkdirSync(path.join(raiz, 'docs/banco'), { recursive: true });
fs.writeFileSync(path.join(raiz, 'docs/banco', nombre + '.md'), md.join('\n') + '\n');
fs.writeFileSync(path.join(raiz, 'docs/banco', nombre + '.json'), JSON.stringify({ resumen, filas }, null, 1));
console.log(md.slice(0, 5).join('\n')); console.log(JSON.stringify(Object.assign({}, resumen, { verdad: { cifras: resumen.verdad.cifras, aciertan: resumen.verdad.aciertan } })));
