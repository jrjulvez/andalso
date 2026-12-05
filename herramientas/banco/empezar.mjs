// Banco de «empezar por cualquier cosa» (fase 3): pasa los casos de herramientas/banco/empezar-casos.json por motor/empezar.js y mide.
// Uso:
//   node herramientas/banco/empezar.mjs --seco                 → comprueba el banco y la puntuación con resultados de muestra (sin IA)
//   BUCLE_CODIGO=… node herramientas/banco/empezar.mjs [--modelo sonnet|haiku] [--solo id1,id2] [--paralelo 3]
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
const GENERICAS = /^(¿)?(quieres|te gustaria|deseas|necesitas)\b|saber mas|mas informacion|algo mas|otra pregunta|en que (mas )?puedo ayudarte/;
const ACCIONES = ['investigar', 'separar', 'relacionar', 'componer', 'vista', 'tiempo', 'red', 'causa', 'mapa', 'repaso', 'comparar', 'construir', 'alineacion', 'museo'];
export function puntua(caso, r) {
  const ops = Array.isArray(r && r.opciones) ? r.opciones : [];
  const texto = o => [o.titulo, o.texto, o.pregunta].filter(Boolean).join(' ');
  const temas = caso.opciones_deben.map(t => sinAcentos(t).split(/\s+/).map(raizPal).filter(x => x.length > 2));
  const toca = o => { const pal = new Set(sinAcentos(texto(o)).split(/[^a-z0-9ñ]+/).map(raizPal)); return temas.some(t => t.some(w => pal.has(w))); };
  const hechos = Array.isArray(r && r.hechos) ? r.hechos : [];
  const m = {
    camino: !!r && r.camino === caso.camino,
    n_opciones: ops.length >= 3 && ops.length <= 5,
    propias: ops.filter(toca).length >= Math.min(3, caso.opciones_deben.length),
    sin_genericas: ops.every(o => !GENERICAS.test(sinAcentos(texto(o)).trim())),
    acciones: ops.length > 0 && ops.every(o => ACCIONES.some(a => sinAcentos(o.accion || o.tipo || '').includes(a))),
    fuentes: hechos.every(h => Array.isArray(h.fuentes) && h.fuentes.some(f => f && f.url))
  };
  const puntos = Object.values(m).filter(Boolean).length;
  return { id: caso.id, ...m, puntos, de: Object.keys(m).length, opciones: ops.map(texto) };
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
  const bueno = { camino: 'desgranar', hechos: [{ enunciado: 'x', fuentes: [{ url: 'https://www.laliga.com' }] }], opciones: [
    { titulo: 'Las alineaciones probables', accion: 'investigar' }, { titulo: 'Estadísticas de los últimos derbis', accion: 'vista:tiempo' },
    { titulo: 'Lo que dicen los entrenadores', accion: 'investigar' }, { titulo: 'Cómo queda la clasificación', accion: 'investigar' }, { titulo: 'Pon tu once', accion: 'construir' }] };
  const malo = { camino: 'separar', hechos: [{ enunciado: 'x', fuentes: [] }], opciones: [{ titulo: '¿Quieres saber más?', accion: 'chat' }] };
  const pb = puntua(caso, bueno), pm = puntua(caso, malo);
  ok(pb.puntos === pb.de, `resultado bueno: ${pb.puntos}/${pb.de}`);
  ok(pm.puntos === 0, `resultado malo: ${pm.puntos}/${pm.de}`);
  console.log(mal ? `\n${mal} fallos` : '\nBanco listo. Para medir de verdad hace falta motor/empezar.js y BUCLE_CODIGO.');
  process.exit(mal ? 1 : 0);
}

// ---------- con IA real ----------
if (!fs.existsSync(path.join(raiz, 'motor/empezar.js'))) { console.error('Aún no existe motor/empezar.js (fase 3). Usa --seco.'); process.exit(1); }
const COD = process.env.BUCLE_CODIGO || ''; if (!COD) { console.error('Falta BUCLE_CODIGO'); process.exit(1); }
const E = require(path.join(raiz, 'motor/empezar.js'));
const MODELOS = { sonnet: 'claude-sonnet-5-5', haiku: 'claude-haiku-5-5' }, PRECIO = { 'claude-sonnet-5-5': [3, 15], 'claude-haiku-5-5': [1, 5] };
const modelo = MODELOS[arg('modelo', 'sonnet')] || arg('modelo'), paralelo = +arg('paralelo', 3), solo = typeof arg('solo') === 'string' ? arg('solo').split(',') : null;
const tmpDir = fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'banco-'));
let gasto = 0, llamadas = 0;
const curl = (ruta, cuerpo) => new Promise((ok, ko) => {
  const f = path.join(tmpDir, Math.random().toString(36).slice(2) + '.json'); fs.writeFileSync(f, JSON.stringify(cuerpo));
  execFile('curl', ['-sS', '--max-time', '200', '-X', 'POST', 'https://api.andalso.news' + ruta, '-H', 'content-type: application/json', '-H', 'Authorization: Bearer ' + COD, '--data-binary', '@' + f, '-w', '\n%{http_code}'], { maxBuffer: 30e6 }, (e, out) => {
    fs.rmSync(f, { force: true }); if (e) return ko(e);
    const k = out.lastIndexOf('\n'), st = +out.slice(k + 1); let j; try { j = JSON.parse(out.slice(0, k)); } catch (x) { j = { error: { message: out.slice(0, 200) } }; }
    if (st >= 400 || j.error) return ko(new Error('HTTP ' + st + ': ' + ((j.error && j.error.message) || '')));
    ok(j);
  });
});
const llama = async c => { const r = await curl('/', c); llamadas++; const p = PRECIO[c.model] || [3, 15], u = r.usage || {}; gasto += ((u.input_tokens || 0) * p[0] + (u.output_tokens || 0) * p[1]) / 1e6; return r; };
const lee = url => curl('/lee', { url });
const casos = BANCO.casos.filter(c => !solo || solo.includes(c.id)), filas = [];
for (let i = 0; i < casos.length; i += paralelo) {
  await Promise.all(casos.slice(i, i + paralelo).map(async c => {
    const t0 = Date.now();
    try { const r = await E.empezar({ titulo: '', hechos: [] }, { texto: c.comienzo }, { llama, lee, modelo }); filas.push(Object.assign(puntua(c, r), { segundos: (Date.now() - t0) / 1000 })); }
    catch (e) { filas.push({ id: c.id, error: e.message, puntos: 0, de: 6 }); }
  }));
}
const fecha = new Date().toISOString().slice(0, 16).replace(':', '');
const md = ['# Banco de «empezar» · ' + fecha, '', `Modelo: ${modelo} · ${llamadas} llamadas · ${gasto.toFixed(2)} USD`, '', '| Caso | Camino | 3–5 opciones | Propias | Sin genéricas | Acciones | Fuentes | Puntos | s |', '|---|---|---|---|---|---|---|---|---|']
  .concat(filas.map(f => f.error ? `| ${f.id} | error: ${f.error} |||||||| ` : `| ${f.id} | ${f.camino ? '✔' : '✘'} | ${f.n_opciones ? '✔' : '✘'} | ${f.propias ? '✔' : '✘'} | ${f.sin_genericas ? '✔' : '✘'} | ${f.acciones ? '✔' : '✘'} | ${f.fuentes ? '✔' : '✘'} | ${f.puntos}/${f.de} | ${f.segundos} |`));
fs.mkdirSync(path.join(raiz, 'docs/banco'), { recursive: true });
fs.writeFileSync(path.join(raiz, 'docs/banco', `empezar-${fecha}.md`), md.join('\n') + '\n');
fs.writeFileSync(path.join(raiz, 'docs/banco', `empezar-${fecha}.json`), JSON.stringify(filas, null, 1));
console.log(md.join('\n'));
