// Bucle de and also (docs/METODOLOGIA.md): ejecuta los escenarios con la IA REAL y guarda las respuestas.
// Uso:
//   node herramientas/bucle/ejecuta.mjs --vuelta 1                 → los 7 escenarios
//   node herramientas/bucle/ejecuta.mjs --vuelta 1 --solo E1,E5    → solo esos
//   node herramientas/bucle/ejecuta.mjs --vuelta 0 --simulado      → sin IA, para probar el bucle (gratis)
// La IA se llama con la invitación de evaluación («bucle»). En este entorno la pone el proxy como
// credencial de api.andalso.news (Authorization: Bearer); fuera de él, en la variable BUCLE_CODIGO.
// Nunca se escribe el código en archivos ni en la salida.
import { createRequire } from 'module';
import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
const require = createRequire(import.meta.url);
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const motor = require(path.join(raiz, 'mesa/vivo/motor.js'));
const ESC = JSON.parse(fs.readFileSync(path.join(raiz, 'herramientas/bucle/escenarios.json'), 'utf8'));
const arg = n => { const i = process.argv.indexOf('--' + n); return i < 0 ? null : (process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true); };
const vuelta = String(arg('vuelta') || '0'), simulado = !!arg('simulado'), solo = arg('solo') ? String(arg('solo')).split(',') : null;
const dir = path.join(raiz, 'docs/bucle', 'v' + vuelta); fs.mkdirSync(dir, { recursive: true });
const TIPOS = ['relato', 'idea', 'cita', 'ficha', 'cifras', 'comparar', 'plan', 'linea', 'red', 'mapa', 'pizarra'];

function llamaIA(prompt) {
  if (simulado) return { content: [{ type: 'text', text: '<json>' + JSON.stringify({ titulo: 'SIMULADO', entradilla: 'Respuesta simulada para probar el bucle.', formas: [{ tipo: 'relato', parrafos: ['Texto de prueba con [un concepto].'] }, { tipo: 'cifras', cifras: [{ v: '1', u: 'prueba', d: 'simulado' }] }], puertas: [{ tipo: 'amplia', q: '¿Y luego?' }], conecta: null }) + '</json>' }], model: 'simulado', usage: {} };
  const tmp = path.join(dir, '.cuerpo.json'); fs.writeFileSync(tmp, JSON.stringify(motor.cuerpo(prompt)));
  const cab = ['-H', 'content-type: application/json', '-H', 'Authorization: Bearer ' + (process.env.BUCLE_CODIGO || 'lo-pone-el-proxy')];
  try {
    const out = execFileSync('curl', ['-sS', '--max-time', '150', '-X', 'POST', 'https://api.andalso.news/', ...cab, '--data-binary', '@' + tmp, '-w', '\n%{http_code}'], { encoding: 'utf8', maxBuffer: 20e6 });
    const i = out.lastIndexOf('\n'), cuerpo = out.slice(0, i), st = +out.slice(i + 1);
    let j; try { j = JSON.parse(cuerpo); } catch (e) { j = { error: { message: cuerpo.slice(0, 300) } }; }
    if (st >= 400 || j.error) throw new Error('HTTP ' + st + ': ' + ((j.error && j.error.message) || '').slice(0, 200));
    return j;
  } finally { fs.rmSync(tmp, { force: true }); }
}

const resumen = [];
for (const e of ESC) {
  if (solo && !solo.includes(e.id)) continue;
  const tema = { id: 'bucle-' + e.id, titulo: e.tema, de: e.frase, capitulos: [] }, meta = { escenario: e.id, pasos: [] };
  let origen = null;
  for (const q of e.preguntas) {
    const t0 = Date.now();
    try {
      const r = llamaIA(motor.armaPrompt(tema, q, origen));
      const txt = (r.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
      fs.writeFileSync(path.join(dir, `${e.id}-${tema.capitulos.length + 1}.txt`), txt);
      let cap = motor.leeCapitulo(txt, q, origen, TIPOS);
      if (!arg('sin-verificar')) { // pasada de verificación (metodología, vuelta 2)
        const rv = llamaIA(motor.verificaPrompt(cap)), tv = (rv.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
        fs.writeFileSync(path.join(dir, `${e.id}-${tema.capitulos.length + 1}-verificado.txt`), tv);
        cap = motor.aplicaVerificacion(cap, tv); cap.formas = cap.formas.filter(f => TIPOS.includes(f.tipo));
      }
      tema.capitulos.push(cap); origen = cap.id;
      meta.pasos.push({ q, segundos: Math.round((Date.now() - t0) / 100) / 10, modelo: r.model, uso: r.usage, formas: cap.formas.map(f => f.tipo) });
      console.log(`${e.id} ✓ ${(Date.now() - t0) / 1000}s · ${cap.formas.map(f => f.tipo).join(', ')} · «${cap.titulo}»${cap.verificacion ? ` · corregidos ${(cap.verificacion.corregidos || []).length}, quitados ${(cap.verificacion.quitados || []).length}` : ''}`);
    } catch (x) { meta.pasos.push({ q, error: String(x.message || x) }); console.log(`${e.id} ✗ ${x.message}`); break; }
  }
  fs.writeFileSync(path.join(dir, e.id + '.json'), JSON.stringify({ tema, meta }, null, 1));
  resumen.push(meta);
}
fs.writeFileSync(path.join(dir, 'resumen.json'), JSON.stringify(resumen, null, 1));
console.log('Guardado en', path.relative(raiz, dir));
