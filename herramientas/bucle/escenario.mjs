// Bucle de ESCENARIOS (docs/REPLANTEAMIENTO.md, fase 1): hace las mismas llamadas que mesa/escenario/
// (capa + verificación) con la IA real y guarda el tema listo para abrirlo en la página.
// Uso: BUCLE_CODIGO=… node herramientas/bucle/escenario.mjs --nombre navidad "pregunta 1" ["pregunta 2" …]
// El código nunca se escribe en archivos ni en la salida.
import { createRequire } from 'module';
import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
const require = createRequire(import.meta.url);
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const M = require(path.join(raiz, 'mesa/escenario/motor.js'));
const args = process.argv.slice(2), i = args.indexOf('--nombre'), nombre = i >= 0 ? args.splice(i, 2)[1] : 'tema';
const dir = path.join(raiz, 'docs/bucle/escenarios'); fs.mkdirSync(dir, { recursive: true });
function llama(cuerpo) {
  const tmp = path.join(dir, `.${nombre}.json`); fs.writeFileSync(tmp, JSON.stringify(cuerpo));
  try {
    const out = execFileSync('curl', ['-sS', '--max-time', '170', '-X', 'POST', 'https://api.andalso.news/', '-H', 'content-type: application/json', '-H', 'Authorization: Bearer ' + (process.env.BUCLE_CODIGO || ''), '--data-binary', '@' + tmp, '-w', '\n%{http_code}'], { encoding: 'utf8', maxBuffer: 20e6 });
    const k = out.lastIndexOf('\n'), st = +out.slice(k + 1); let j; try { j = JSON.parse(out.slice(0, k)); } catch (e) { j = { error: { message: out.slice(0, 200) } }; }
    if (st >= 400 || j.error) throw new Error('HTTP ' + st + ': ' + ((j.error && j.error.message) || ''));
    return { txt: (j.content || []).filter(b => b.type === 'text').map(b => b.text).join(''), modelo: j.model, uso: j.usage };
  } finally { fs.rmSync(tmp, { force: true }); }
}
const tema = { id: 'b-' + nombre, esc: 1, titulo: '', sub: '', escenario: '', capas: [], mios: [], off: {}, pos: {}, lazos: [], ajustes: {}, creado: Date.now(), mod: Date.now() };
for (const q of args) {
  const t0 = Date.now();
  const a = llama(M.cuerpo(M.armaPrompt(tema, q))); fs.writeFileSync(path.join(dir, `${nombre}-${tema.capas.length + 1}-capa.txt`), a.txt);
  let capa = M.leeCapa(a.txt, q, tema.escenario); if (!tema.escenario) tema.escenario = capa.escenario; const antes = capa.elementos.length;
  const v = llama(M.cuerpo(M.verificaPrompt(capa))); fs.writeFileSync(path.join(dir, `${nombre}-${tema.capas.length + 1}-verif.txt`), v.txt);
  capa = M.aplicaVerificacion(capa, v.txt);
  if (!tema.titulo) { tema.titulo = capa.titulo_tema || q; tema.sub = capa.subtitulo || ''; }
  tema.capas.push(capa);
  console.log(`${nombre} [${tema.escenario}] · «${q}» · ${((Date.now() - t0) / 1000).toFixed(0)} s · ${a.modelo} · ${antes}→${capa.elementos.length} elementos · tiempo ${capa.tiempo} · rutas ${capa.rutas.length} · quitados ${(capa.verificacion.quitados || []).length}`);
}
fs.writeFileSync(path.join(dir, nombre + '.json'), JSON.stringify(tema, null, 1));
