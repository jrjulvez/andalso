// Bucle de ARTICULACIÓN (encargo 16): hace las mismas llamadas que mesa/escenario/ al traer algo (capa + verificación, y /empezar
// si es algo que hay que comprobar) con la IA real, mide tiempo y coste, y guarda el tema listo para abrirlo en la página.
// Uso: BUCLE_CODIGO=… node herramientas/bucle/articula.mjs --nombre alejandria [--modelo sonnet] [--motor] "lo que se trae" ["puerta 1" …]
// El código nunca se escribe en archivos ni en la salida.
import { createRequire } from 'module';
import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
const require = createRequire(import.meta.url);
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const M = require(path.join(raiz, 'mesa/escenario/motor.js')), EMP = require(path.join(raiz, 'motor/empezar.js'));
const args = process.argv.slice(2), saca = (k, def) => { const i = args.indexOf('--' + k); if (i < 0) return def; const v = args[i + 1]; args.splice(i, 2); return v; }, bandera = k => { const i = args.indexOf('--' + k); if (i < 0) return false; args.splice(i, 1); return true; };
const nombre = saca('nombre', 'tema'), modeloN = saca('modelo', 'haiku'), conMotor = bandera('motor');
const MODELO = { haiku: 'claude-haiku-5-5', sonnet: 'claude-sonnet-5-5' }[modeloN] || modeloN, PRECIO = { 'claude-haiku-5-5': [1, 5], 'claude-sonnet-5-5': [3, 15] }[MODELO];
const dir = path.join(raiz, 'docs/bucle/articula'); fs.mkdirSync(dir, { recursive: true });
let gasto = 0, llamadas = 0;
function curl(ruta, cuerpo) {
  const tmp = path.join(dir, `.${nombre}-${process.pid}.json`); fs.writeFileSync(tmp, JSON.stringify(cuerpo));
  try {
    const out = execFileSync('curl', ['-sS', '--max-time', '200', '-X', 'POST', 'https://api.andalso.news' + ruta, '-H', 'content-type: application/json', '-H', 'Authorization: Bearer ' + (process.env.BUCLE_CODIGO || ''), '--data-binary', '@' + tmp, '-w', '\n%{http_code}'], { encoding: 'utf8', maxBuffer: 30e6 });
    const k = out.lastIndexOf('\n'), st = +out.slice(k + 1); let j; try { j = JSON.parse(out.slice(0, k)); } catch (e) { j = { error: { message: out.slice(0, 200) } }; }
    if (st >= 400 || j.error) throw new Error('HTTP ' + st + ': ' + ((j.error && j.error.message) || ''));
    return j;
  } finally { fs.rmSync(tmp, { force: true }); llamadas++; }
}
function llama(cuerpo) {
  const t0 = Date.now(), j = curl('/', cuerpo), u = j.usage || {}, usd = ((u.input_tokens || 0) * PRECIO[0] + (u.output_tokens || 0) * PRECIO[1]) / 1e6; gasto += usd;
  return { txt: (j.content || []).filter(b => b.type === 'text').map(b => b.text).join(''), modelo: j.model, uso: u, usd, s: (Date.now() - t0) / 1000 };
}
// el mismo reconocimiento que la página (mesa/escenario/app.js, escenarioDe)
function escenarioDe(q) {
  const rc = EMP.reconoce({ texto: q }); let escenario = '';
  if (rc.puerta === 'separar') escenario = 'hecho'; else if (['pregunta', 'duda', 'idea'].includes(rc.tipo)) escenario = 'pregunta'; else if (rc.tipo === 'tema' && rc.duda) escenario = 'hecho'; else if (['tema', 'obra'].includes(rc.tipo)) escenario = 'pregunta';
  if (!escenario) return { escenario: '', tipo: rc.tipo, forma: '' };
  let forma = M.reconoceForma(q, escenario); if (M.FORMAS[forma] && M.FORMAS[forma].esc !== escenario) escenario = M.FORMAS[forma].esc;
  return { escenario, forma, tipo: rc.tipo };
}
const [trae, ...puertas] = args, r = escenarioDe(trae);
const tema = { id: 'b-' + nombre, esc: 1, titulo: '', sub: '', escenario: r.escenario, forma: r.forma, ambiente: (M.FORMAS[r.forma] || {}).amb || '', semilla: { texto: trae, tipo: r.tipo }, capas: [], mios: [], off: {}, pos: {}, lazos: [], ajustes: {}, creado: Date.now(), mod: Date.now() };
const informe = { nombre, trae, modelo: MODELO, escenario: r.escenario, forma: r.forma, tipo: r.tipo, capas: [] };
console.log(`${nombre}: «${trae}» → ${r.escenario || '(elige la IA)'} · ${r.forma} · ${r.tipo} · ${MODELO}`);
let motor = null;
if (conMotor) { const t0 = Date.now(); try { motor = curl('/empezar', { comienzo: { texto: trae }, puerta: 'separar' }); fs.writeFileSync(path.join(dir, `${nombre}-motor.json`), JSON.stringify(motor, null, 1)); informe.motor = { s: (Date.now() - t0) / 1000, usd: motor.servidor && motor.servidor.usd, llamadas: motor.servidor && motor.servidor.llamadas }; console.log(`  /empezar: ${informe.motor.s} s · ${informe.motor.usd} USD`); } catch (e) { console.log('  /empezar falla:', e.message); } }
for (const q of [trae, ...puertas]) {
  const perfil = { donde: 'España', otros: [], antes: tema.capas.map(c => c.q) };
  const a = llama(Object.assign(M.cuerpo(M.armaPrompt(tema, q, { escenario: tema.escenario, tipo: r.tipo, perfil })), { model: MODELO })); fs.writeFileSync(path.join(dir, `${nombre}-${tema.capas.length + 1}-capa.txt`), a.txt);
  let capa = M.leeCapa(a.txt, q, tema.escenario); if (!tema.escenario) tema.escenario = capa.escenario; const antes = capa.elementos.length;
  const v = llama(Object.assign(M.cuerpo(M.verificaPrompt(capa)), { model: MODELO })); fs.writeFileSync(path.join(dir, `${nombre}-${tema.capas.length + 1}-verif.txt`), v.txt);
  const cen = capa.elementos.find(e => e.lado === 'centro'); capa = M.aplicaVerificacion(capa, v.txt);
  if (cen && !capa.elementos.some(e => e.lado === 'centro')) capa.elementos.unshift(Object.assign({}, cen, tema.escenario === 'hecho' ? { marca: 'sin confirmar' } : {}));
  capa.q = q; capa.tiempo = 'ninguno';
  if (!tema.titulo) { tema.titulo = capa.titulo_tema || q.slice(0, 40); tema.sub = capa.subtitulo || ''; }
  tema.capas.push(capa);
  const fila = { q, s: +(a.s + v.s).toFixed(1), usd: +(a.usd + v.usd).toFixed(4), tokens: [a.uso.input_tokens, a.uso.output_tokens, v.uso.input_tokens, v.uso.output_tokens], antes, despues: capa.elementos.length, quitados: (capa.verificacion.quitados || []).length, corregidos: (capa.verificacion.corregidos || []).length, puertas: capa.puertas.map(p => p.q), modelo_real: a.modelo };
  informe.capas.push(fila);
  console.log(`  «${q}» · ${fila.s} s · ${fila.usd} USD · ${antes}→${capa.elementos.length} elementos · ${fila.quitados} quitados · ${fila.corregidos} corregidos · ${a.modelo}`);
  console.log('   puertas: ' + fila.puertas.join(' | '));
}
informe.usd = +gasto.toFixed(4); informe.llamadas = llamadas;
fs.writeFileSync(path.join(dir, nombre + '.json'), JSON.stringify(tema, null, 1));
fs.writeFileSync(path.join(dir, nombre + '-informe.json'), JSON.stringify(informe, null, 1));
console.log(`  total: ${llamadas} llamadas · ${informe.usd} USD`);
