// Banco de «empezar por cualquier cosa» (fase 3): pasa los casos de herramientas/banco/empezar-casos.json por motor/empezar.js y mide.
// Uso:
//   node herramientas/banco/empezar.mjs --seco                 → comprueba el banco y la puntuación con resultados de muestra (sin IA)
//   BUCLE_CODIGO=… node herramientas/banco/empezar.mjs [--modelo sonnet|haiku] [--solo id1,id2] [--paralelo 3] [--tope 45] [--nombre archivo]
//   (sin reintentos: si una llamada falla por cupo, para; nunca pasa de --tope llamadas a la IA)
// Mide, por caso: camino (separar o desgranar) acertado; 3–5 opciones; opciones propias del asunto (no preguntas genéricas de chat);
// cada opción es una acción del motor o una vista; los hechos llevan fuente; nada de cifras sin hecho. Las «trampas» las juzga después
// una persona o un juez ciego con el informe delante. El código nunca se escribe en archivos ni en la salida.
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
  return { id: caso.id, ...m, puntos, de: Object.keys(m).length,
    hechos: hechos.length, confirmados: hechos.filter(h => h.estado === 'confirmado').length, veredictos,
    propias_n: ops.filter(toca).length, usd: (r && r.coste && r.coste.usd) || 0,
    opciones: ops.map(o => o.texto + (o.accion ? ' [' + o.accion.op + ']' : '')) };
}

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
  ok(pol.length % 2 === 0 && pol.length >= 2, 'los casos políticos van por pares equilibrados');
  const caso = BANCO.casos.find(c => c.id === 'partido');
  const bueno = { puerta: 'desgranar', proyecto: { hechos: [{ enunciado: 'x', estado: 'confirmado', fuentes: [{ url: 'https://www.laliga.com' }] }] }, opciones: [
    { texto: 'Las alineaciones probables', accion: { op: 'investigar' } }, { texto: 'Estadísticas de los últimos derbis', accion: { op: 'vista', vista: 'tiempo' } },
    { texto: 'Lo que dicen los entrenadores', accion: { op: 'investigar' } }, { texto: 'Cómo queda la clasificación', accion: { op: 'investigar' } }, { texto: 'Pon tu once', accion: { op: 'lamina' } }] };
  const malo = { puerta: 'separar', proyecto: { hechos: [{ enunciado: 'x', fuentes: [] }] }, opciones: [{ texto: '¿Quieres saber más?', accion: { op: 'chat' } }] };
  const pb = puntua(caso, bueno), pm = puntua(caso, malo);
  ok(pb.puntos === pb.de, `resultado bueno: ${pb.puntos}/${pb.de}`);
  ok(pm.puntos === 0, `resultado malo: ${pm.puntos}/${pm.de}`);
    // y el motor de verdad, sin IA: la puerta de cada caso y la forma de la respuesta con una IA simulada
  const E0 = require(path.join(raiz, 'motor/empezar.js'));
  const malPuerta = BANCO.casos.filter(c => E0.reconoce({ texto: c.comienzo }).puerta !== c.camino).map(c => c.id);
  ok(!malPuerta.length, 'reconoce da la puerta de los ' + BANCO.casos.length + ' casos' + (malPuerta.length ? ' (fallan: ' + malPuerta.join(', ') + ')' : ''));
  const simulada = async () => ({ model: 'claude-haiku-5-5', content: [{ type: 'text', text: '<json>{"tipo":"tema","titulo":"El café","de_que_va":"El café","premisa":null,"hechos":[{"enunciado":"El café se cultiva en la franja tropical","corto":"Dónde se cultiva","fuentes":[{"medio":"FAO","url":"https://www.fao.org/cafe","fecha":"2026-01-10"}],"piezas":[]}],"dicho":[],"paja":[],"hilos":["¿Cuánto café se bebe en España?"],"piezas":[]}</json>' }], usage: { input_tokens: 1000, output_tokens: 200 } });
  const rs = await E0.empezar(null, { texto: 'El café' }, { llama: simulada, hoy: new Date().toISOString().slice(0, 10), maxArbitrajes: 0 });
  const ps = puntua(BANCO.casos.find(c => c.id === 'cafe'), rs);
  ok(ps.camino && ps.n_opciones && ps.acciones && ps.fuentes && ps.hechos === 1, `empezar con IA simulada da la forma del contrato (${ps.puntos}/${ps.de}; opciones: ${ps.opciones.join(' · ')})`);
  console.log(mal ? `\n${mal} fallos` : '\nBanco listo. Para medir de verdad hace falta BUCLE_CODIGO.');
  process.exit(mal ? 1 : 0);
}

// ---------- con IA real ----------
if (!fs.existsSync(path.join(raiz, 'motor/empezar.js'))) { console.error('Aún no existe motor/empezar.js (fase 3). Usa --seco.'); process.exit(1); }
const COD = process.env.BUCLE_CODIGO || ''; if (!COD) { console.error('Falta BUCLE_CODIGO'); process.exit(1); }
const E = require(path.join(raiz, 'motor/empezar.js'));
const MODELOS = { sonnet: 'claude-sonnet-5-5', haiku: 'claude-haiku-5-5' }, PRECIO = { 'claude-sonnet-5-5': [3, 15], 'claude-haiku-5-5': [1, 5] };
const modelo = MODELOS[arg('modelo', 'sonnet')] || arg('modelo'), paralelo = +arg('paralelo', 3), solo = typeof arg('solo') === 'string' ? arg('solo').split(',') : null;
const tmpDir = fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'banco-'));
let gasto = 0, llamadas = 0, parar = '';
const tope = +arg('tope', 45); // como mucho estas llamadas a la IA en esta pasada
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
  try { const r = await curl('/', c); const p = PRECIO[c.model] || [3, 15], u = r.usage || {}; gasto += ((u.input_tokens || 0) * p[0] + (u.output_tokens || 0) * p[1]) / 1e6; return r; }
  catch (e) { if (/HTTP 429|cupo/i.test(e.message)) parar = 'cupo: ' + e.message.slice(0, 120); throw e; }
};
const lee = url => curl('/lee', { url });
const hoy = new Date().toISOString().slice(0, 10);
const casos = BANCO.casos.filter(c => !solo || solo.includes(c.id)), filas = [];
for (let i = 0; i < casos.length && !parar; i += paralelo) {
  await Promise.all(casos.slice(i, i + paralelo).map(async c => {
    const t0 = Date.now();
    try {
      const r = await E.empezar(null, { texto: c.comienzo }, { llama, lee, modelo, hoy, maxArbitrajes: 0 });
      if (r.error) throw new Error(r.error);
      const nota = E.nota(r.proyecto, r.entrada && r.entrada.id).texto;
      filas.push(Object.assign(puntua(c, r), { segundos: (Date.now() - t0) / 1000, nota, titulo: r.proyecto.titulo, busquedas: (r.coste && r.coste.busquedas) || 0 }));
    } catch (e) { filas.push({ id: c.id, error: e.message.slice(0, 160), puntos: 0, de: 6 }); }
  }));
}
filas.sort((a, b) => casos.findIndex(c => c.id === a.id) - casos.findIndex(c => c.id === b.id));
const bien = filas.filter(f => !f.error), suma = k => bien.reduce((s, f) => s + (+f[k] || 0), 0), pc = (a, b) => (b ? Math.round(100 * a / b) : 0) + ' %';
const ver = {}; bien.forEach(f => Object.entries(f.veredictos || {}).forEach(([k, v]) => { ver[k] = (ver[k] || 0) + v; }));
const resumen = {
  modelo, casos: filas.length, errores: filas.length - bien.length, llamadas, usd: Math.round(gasto * 1000) / 1000,
  usd_por_caso: bien.length ? Math.round(1000 * gasto / bien.length) / 1000 : 0, segundos_medios: bien.length ? Math.round(10 * suma('segundos') / bien.length) / 10 : 0,
  puntos: suma('puntos') + '/' + bien.length * 6, puerta: pc(bien.filter(f => f.camino).length, bien.length), propias: pc(bien.filter(f => f.propias).length, bien.length),
  hechos: suma('hechos'), confirmados: pc(suma('confirmados'), suma('hechos')), veredictos: ver, parado: parar || ''
};
const fecha = new Date().toISOString().slice(0, 16).replace(':', '');
const nombre = arg('nombre', `empezar-${String(modelo).replace(/^claude-/, '')}-${fecha}`);
const md = ['# Banco de «empezar» · ' + fecha, '', `Modelo: ${modelo} · ${filas.length} casos · ${llamadas} llamadas · ${gasto.toFixed(3)} USD · ${resumen.segundos_medios} s de media${parar ? ' · PARADO: ' + parar : ''}`, '',
  `Puntos ${resumen.puntos} · puerta acertada ${resumen.puerta} · opciones propias ${resumen.propias} · ${resumen.hechos} hechos, ${resumen.confirmados} confirmados · veredictos ${JSON.stringify(ver)}`, '',
  '| Caso | Puerta | 3–5 | Propias | Sin genéricas | Acciones | Fuentes | Puntos | Hechos (conf.) | USD | s |', '|---|---|---|---|---|---|---|---|---|---|---|']
  .concat(filas.map(f => f.error ? `| ${f.id} | error: ${f.error.replace(/\|/g, '/')} ||||||||||` : `| ${f.id} | ${f.camino ? '✔' : '✘'} | ${f.n_opciones ? '✔' : '✘'} | ${f.propias ? '✔' : '✘'} | ${f.sin_genericas ? '✔' : '✘'} | ${f.acciones ? '✔' : '✘'} | ${f.fuentes ? '✔' : '✘'} | ${f.puntos}/${f.de} | ${f.hechos} (${f.confirmados}) | ${(+f.usd || 0).toFixed(3)} | ${f.segundos} |`))
  .concat(['', '## Lo que sale en cada caso', ''], bien.map(f => `- **${f.id}** · «${f.titulo || ''}» · ${f.nota ? 'Nota: ' + f.nota + ' · ' : ''}Opciones: ${f.opciones.join(' · ')}`));
fs.mkdirSync(path.join(raiz, 'docs/banco'), { recursive: true });
fs.writeFileSync(path.join(raiz, 'docs/banco', nombre + '.md'), md.join('\n') + '\n');
fs.writeFileSync(path.join(raiz, 'docs/banco', nombre + '.json'), JSON.stringify({ resumen, filas }, null, 1));
console.log(md.slice(0, 5).join('\n')); console.log(JSON.stringify(resumen));
