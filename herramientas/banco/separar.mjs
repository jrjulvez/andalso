// Banco de pruebas de SEPARAR (M1, docs/MOTOR.md): pasa las entradas de herramientas/banco/separar.json por el motor
// con la IA real, las mete en la memoria en orden y mide. Escribe el informe en docs/banco/.
// Uso: BUCLE_CODIGO=… node herramientas/bucle/../banco/separar.mjs [--modelo sonnet|haiku] [--busquedas 3] [--solo id1,id2] [--paralelo 3]
// El código nunca se escribe en archivos ni en la salida.
import { createRequire } from 'module';
import { execFile } from 'child_process';
import fs from 'fs';
import path from 'path';
const require = createRequire(import.meta.url);
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const S = require(path.join(raiz, 'motor/separar.js')), M = require(path.join(raiz, 'motor/memoria.js'));
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const MODELOS = { sonnet: 'claude-sonnet-5-5', haiku: 'claude-haiku-5-5' }, PRECIO = { 'claude-sonnet-5-5': [3, 15], 'claude-haiku-5-5': [1, 5] }; // USD por millón (Bedrock), como en el intermediario
const modelo = MODELOS[arg('modelo', 'sonnet')] || arg('modelo'), busquedas = +arg('busquedas', 3), paralelo = +arg('paralelo', 3), solo = arg('solo') ? arg('solo').split(',') : null;
const archivoBanco = arg('banco', 'separar.json'), pasadas = Math.max(1, +arg('pasadas', 1));
const BANCO = JSON.parse(fs.readFileSync(path.join(raiz, 'herramientas/banco', archivoBanco), 'utf8'));
const COD = process.env.BUCLE_CODIGO || ''; if (!COD) { console.error('Falta BUCLE_CODIGO'); process.exit(1); }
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
const espera = ms => new Promise(r => setTimeout(r, ms));
const llama = async c => { let r; for (let i = 0; ; i++) { try { r = await curl('/', c); break; } catch (e) { if (i < 3 && /HTTP (429|503|502|529)/.test(e.message) && !/cupo/i.test(e.message)) { await espera(15000 * (i + 1)); continue; } throw e; } } llamadas++; const p = PRECIO[c.model] || [3, 15], u = r.usage || {}; gasto += ((u.input_tokens || 0) * p[0] + (u.output_tokens || 0) * p[1]) / 1e6; return r; };
const lee = async url => curl('/lee', { url });

// ---------- medir ----------
const cobertura = (trozo, texto) => { const T = S.palabras(trozo), A = S.palabras(texto); if (!T.size) return 0; let c = 0; T.forEach(w => { if (A.has(w)) c++; }); return c / T.size; };
function mide(e, sep) {
  return (e.esperadas || []).map(x => {
    let mejor = null; for (const a of sep.afirmaciones) for (const t of [x.trozo].concat(x.alternativas || [])) { const c = cobertura(t, a.texto); if (!mejor || c > mejor.c) mejor = { a, c }; } // el trozo o sus formas alternativas
    const hallada = mejor && mejor.c >= .6, v = hallada ? mejor.a.veredicto : null;
    const grave = hallada && ((v === 'es así' && !x.aceptables.includes('es así') && x.aceptables.includes('no es así')) || (v === 'no es así' && !x.aceptables.includes('no es así') && x.aceptables.includes('es así')));
    return { trozo: x.trozo, aceptables: x.aceptables, hallada, veredicto: v, bien: hallada && x.aceptables.includes(v), grave, porque: hallada ? mejor.a.porque : '', fuentes: hallada ? mejor.a.fuentes.length : 0 };
  });
}

// ---------- correr ----------
const hoy = new Date().toISOString().slice(0, 10);
const entradas = BANCO.entradas.filter(e => (!solo || solo.includes(e.id)) && (!e.vigencia || e.vigencia >= hoy));
const fuera = BANCO.entradas.filter(e => e.vigencia && e.vigencia < hoy).map(e => e.id);
// cada entrada se pasa «pasadas» veces (para medir si sale lo mismo); la memoria y las medidas principales, con la primera
const todas = Array.from({ length: pasadas }, () => new Array(entradas.length)), trabajos = [];
for (let p = 0; p < pasadas; p++) entradas.forEach((e, i) => trabajos.push({ p, i, e }));
const entradaDe = e => { const x = { id: e.id, texto: e.texto || e.url || '', de: e.de }; if (e.url) x.url = e.url; if (e.imagen) { const f = path.join(raiz, 'herramientas/banco', e.imagen); x.imagen = { tipo: /\.jpe?g$/i.test(f) ? 'image/jpeg' : 'image/png', datos: fs.readFileSync(f).toString('base64') }; } return x; };
let siguiente = 0;
await Promise.all(Array.from({ length: Math.min(paralelo, trabajos.length) }, async () => {
  while (siguiente < trabajos.length) {
    const { p, i, e } = trabajos[siguiente++], t0 = Date.now();
    try { const sep = await S.separar(entradaDe(e), { llama, lee, modelo, busquedas }); todas[p][i] = { e, sep, medida: mide(e, sep) }; console.log(`✓ ${e.id}${pasadas > 1 ? ' #' + (p + 1) : ''} · ${sep.coste.segundos} s · ${sep.coste.busquedas} búsquedas · ${sep.grano.length} grano, ${sep.dicho.length} dicho, ${sep.paja.length} paja${sep.coste.leyo_enlace ? ' · enlace leído' : ''}`); }
    catch (err) { todas[p][i] = { e, error: err.message }; console.log(`✗ ${e.id}${pasadas > 1 ? ' #' + (p + 1) : ''} · ${((Date.now() - t0) / 1000).toFixed(0)} s · ${err.message}`); }
  }
}));
const res = todas[0];
// estabilidad: ¿sale el mismo veredicto en todas las pasadas?
const estab = { iguales: 0, comparables: 0, siempreBien: 0, esperadas: 0 };
if (pasadas > 1) entradas.forEach((e, i) => (e.esperadas || []).forEach((x, k) => { const vs = todas.map(t => t[i] && t[i].medida ? t[i].medida[k] : null); estab.esperadas++; if (vs.every(v => v && v.hallada)) { estab.comparables++; if (vs.every(v => v.veredicto === vs[0].veredicto)) estab.iguales++; } if (vs.every(v => v && v.bien)) estab.siempreBien++; }));
// la memoria, en orden de llegada
const mem = M.vacia(), memInformes = [];
for (const r of res) if (r && r.sep) { r.sep.entrada.id = r.e.id; memInformes.push({ id: r.e.id, informe: await M.incorpora(mem, r.sep, { llama, maxArbitrajes: 2 }) }); }

// ---------- informe ----------
const ok = res.filter(r => r && r.sep), med = ok.flatMap(r => r.medida);
const pct = (a, b) => b ? Math.round(a / b * 100) + ' %' : '—';
const afs = ok.flatMap(r => r.sep.afirmaciones), comp = afs.filter(a => ['es así', 'a medias', 'no es así'].includes(a.veredicto));
const grano = ok.flatMap(r => r.sep.grano);
const comunes = (BANCO.comunes || []).map(c => { const hs = mem.hechos.filter(h => c.claves.every(k => S.palabras(h.enunciado).has([...S.palabras(k)][0]) || h.enunciado.includes(k))); return { grupo: c.grupo, hechos: hs.length, vistas: hs.map(h => h.vistas.length) }; });
const gravesTodas = todas.reduce((s, t) => s + t.reduce((s2, r) => s2 + (r && r.medida ? r.medida.filter(m => m.grave).length : 0), 0), 0);
const n = { entradas: entradas.length, fallos: res.filter(r => r && r.error).length, esperadas: med.length, halladas: med.filter(m => m.hallada).length, bien: med.filter(m => m.bien).length, graves: med.filter(m => m.grave).length, literal: afs.filter(a => a.literal).length, afirmaciones: afs.length, comprobadas: comp.length, conFuente: comp.filter(a => a.fuentes.length).length, granoDos: grano.filter(h => h.estado === 'confirmado').length, grano: grano.length, segundos: ok.map(r => r.sep.coste.segundos), busquedas: ok.reduce((s, r) => s + r.sep.coste.busquedas, 0) };
const mediana = l => { const s = [...l].sort((a, b) => a - b); return s.length ? s[Math.floor(s.length / 2)] : 0; };
const lineas = [
  `# Banco de SEPARAR · ${hoy} · ${modelo} · hasta ${busquedas} búsquedas`,
  '', `${BANCO.nota ? BANCO.nota.split('.')[0] + '.' : ''} ${BANCO.entradas.length} entradas; ${fuera.length ? 'fuera de vigencia: ' + fuera.join(', ') : 'todas vigentes'}. Ver \`herramientas/banco/${archivoBanco}\`.`, '',
  '| Medida | Resultado |', '|---|---|',
  `| Entradas separadas | ${ok.length} de ${n.entradas}${n.fallos ? ` (${n.fallos} fallos)` : ''} |`,
  `| Afirmaciones marcadas que encuentra | ${n.halladas} de ${n.esperadas} (${pct(n.halladas, n.esperadas)}) |`,
  `| Veredicto aceptable | ${n.bien} de ${n.halladas} encontradas (${pct(n.bien, n.halladas)}) |`,
  `| **Errores graves** (dice «es así» de algo falso o al revés) | **${n.graves}**${pasadas > 1 ? ` en la primera pasada · **${gravesTodas}** en todas` : ''} |`,
  `| Trozos copiados literalmente del original | ${pct(n.literal, n.afirmaciones)} |`,
  `| Veredictos comprobados con fuente | ${pct(n.conFuente, n.comprobadas)} |`,
  `| Hechos (grano) confirmados (oficial o 2 de referencia) | ${n.granoDos} de ${n.grano} (${pct(n.granoDos, n.grano)}) · con solo fuentes menores: ${grano.filter(h => h.estado === 'fuentes menores').length} |`,
  `| Memoria: lo mismo en varias entradas, un solo hecho | ${comunes.map(c => `${c.grupo}: ${c.hechos} hecho(s), visto en ${c.vistas.join('+') || 0}`).join('; ') || '—'} |`,
  ...(pasadas > 1 ? [`| **Estabilidad** (${pasadas} pasadas): mismo veredicto en todas | ${estab.iguales} de ${estab.comparables} (${pct(estab.iguales, estab.comparables)}) · aceptable en todas: ${estab.siempreBien} de ${estab.esperadas} |`] : []),
  `| Tiempo por entrada (mediana · máximo) | ${mediana(n.segundos)} s · ${Math.max(0, ...n.segundos)} s |`,
  `| Búsquedas | ${n.busquedas} en total |`,
  `| Llamadas a la IA · coste | ${llamadas} · ${gasto.toFixed(3)} USD |`,
  '', '## Entrada a entrada', ''
];
for (const r of res) {
  if (!r) continue;
  if (r.error) { lineas.push(`### ${r.e.id} — FALLO: ${r.error}`, ''); continue; }
  lineas.push(`### ${r.e.id} (${r.e.de})`, `> ${r.e.texto}`, '');
  r.medida.forEach(m => lineas.push(`- ${m.bien ? '✓' : m.hallada ? (m.grave ? '✗✗ GRAVE' : '✗') : '— no la encuentra'} «${m.trozo}» → ${m.veredicto || '—'} (vale: ${m.aceptables.join(' / ')})${m.porque ? ` · ${m.porque}` : ''}`));
  lineas.push('', `Grano: ${r.sep.grano.map(h => `«${h.enunciado}» (${h.estado})`).join(' · ') || '—'}`, `Dicho: ${r.sep.dicho.map(d => `«${d.texto}»${d.quien ? ' — ' + d.quien : ''}`).join(' · ') || '—'}`, `Paja: ${r.sep.paja.map(p => `«${p.texto}» (${p.veredicto})`).join(' · ') || '—'}`, `${r.sep.coste.segundos} s · ${r.sep.coste.busquedas} búsquedas`, '');
}
lineas.push('## La memoria al final', '', ...mem.hechos.map(h => `- **${h.id}** ${h.estado} · visto en ${h.vistas.length} · ${h.fuentes.length} fuentes${h.desmiente ? ` · lo que llegó decía otra cosa ${h.desmiente} vez/veces` : ''}${h.relaciones.length ? ' · ' + h.relaciones.map(x => x.tipo + ' ' + x.con).join(', ') : ''} — ${h.enunciado}`));
const dir = path.join(raiz, 'docs/banco'); fs.mkdirSync(dir, { recursive: true });
const base = path.join(dir, `${archivoBanco.replace(/\.json$/, '')}-${hoy}-${arg('modelo', 'sonnet')}${pasadas > 1 ? '-x' + pasadas : ''}${arg('nombre') ? '-' + arg('nombre') : ''}`);
fs.writeFileSync(base + '.md', lineas.join('\n') + '\n');
fs.writeFileSync(base + '.json', JSON.stringify({ modelo, busquedas, pasadas, estabilidad: estab, resultados: res.map(r => r && { id: r.e.id, error: r.error, sep: r.sep, medida: r.medida }), otras_pasadas: todas.slice(1).map(t => t.map(r => r && { id: r.e.id, error: r.error, medida: r.medida })), memoria: mem, memInformes }, null, 1));
fs.rmSync(tmpDir, { recursive: true, force: true });
console.log('\n' + lineas.slice(4, 18).join('\n') + '\n\nInforme: ' + path.relative(raiz, base) + '.md');
