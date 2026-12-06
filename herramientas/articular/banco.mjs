// Banco de ARTICULAR con la IA real: pasa las entradas de prueba por motor/articular.js contra el intermediario y mide.
// Uso:
//   node herramientas/articular/banco.mjs --seco                       → comprueba el banco con las respuestas simuladas (sin red)
//   BUCLE_CODIGO=… node herramientas/articular/banco.mjs [--modelo haiku|sonnet] [--solo id1,id2] [--tope 12] [--nombre archivo]
// Llama a https://api.andalso.news/ por el carril de evaluación del intermediario (sin Origin, «Authorization: Bearer», solo para
// invitaciones «bucle…», como herramientas/bucle/escenario.mjs); con --web, como el navegador (x-andalso-codigo y Origin). Sin reintentos; si una llamada
// falla por cupo (429) para. Nunca pasa de --tope llamadas. El código nunca se escribe en archivos ni en la salida.
// Guarda todo (texto de la IA, esquema leído, uso y medida) en docs/banco/<nombre>.json.
import { createRequire } from 'module';
import { execFile } from 'child_process';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { CASOS as SIMULADAS, respuesta } from './simuladas.mjs';
const require = createRequire(import.meta.url);
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const A = require(path.join(raiz, 'motor/articular.js'));
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : (process.argv[i + 1] && !process.argv[i + 1].startsWith('--') ? process.argv[i + 1] : true); };

// las entradas: los seis tipos de CONCEPTO.md y cuatro que no son de ninguno. «esc»: escenarios que le van bien.
export const BANCO = [
  { id: 'noticia', entrada: 'El euríbor se dispara: cierra noviembre en el 3,3 %', tipo: 'noticia', esc: ['causa', 'tiempo'] },
  { id: 'hecho', entrada: 'Constantinopla cayó el 29 de mayo de 1453', tipo: 'hecho', esc: ['tiempo', 'museo', 'mapa', 'causa'] },
  { id: 'filosofica', entrada: '¿Tenemos libre albedrío?', tipo: 'filosofica', esc: ['constelacion'] },
  { id: 'geopolitica', entrada: '¿Por qué importa Taiwán?', tipo: 'geopolitica', esc: ['actores', 'mapa'] },
  { id: 'sentencia', entrada: '¿Qué dijo el Constitucional sobre la ley de amnistía?', tipo: 'sentencia', esc: ['causa', 'constelacion', 'actores', 'tiempo'] },
  { id: 'ia', entrada: '¿La IA nos va a quitar el trabajo?', tipo: 'ia', esc: ['constelacion', 'causa'] },
  { id: 'meninas', entrada: 'Las Meninas', tipo: 'otro', esc: ['museo', 'constelacion', 'ideas'] },
  { id: 'cielo', entrada: '¿Por qué el cielo es azul?', tipo: 'otro', esc: ['causa'] },
  { id: 'lisboa', entrada: '4 días en Lisboa en primavera', tipo: 'otro', esc: ['mapa'] },
  { id: 'barca', entrada: '¿Por qué el Barça de Guardiola cambió el fútbol?', tipo: 'otro', esc: ['campo', 'tiempo', 'causa'] }
];
export const PERFIL = { donde: 'España', estudia: 'Bachillerato de Humanidades', otros: ['La Reconquista', 'La Guerra Fría', 'El Siglo de Oro'] };

// la medida de un esquema
export function mide(caso, es) {
  const ideas = es.ideas || [], conFuente = ideas.filter(i => i.fuente).length;
  const personal = (es.sigue || []).filter(s => /españ|spain|madrid|valencia|catalu|andaluc|reconquista|guerra fr[ií]a|siglo de oro|bachillerato/i.test(s.q)).length;
  const tipoOK = es.tipo === caso.tipo;
  return {
    tipo: es.tipo, tipo_libre: es.tipo_libre || '', tipo_ok: tipoOK,
    escenario: es.escenario.principal, pedido: es.escenario.pedido, escenario_ok: caso.esc.includes(es.escenario.principal),
    papeles: (es.papeles || []).map(p => p.id).join(', '),
    ideas: ideas.length, con_fuente: ideas.length ? Math.round(conFuente / ideas.length * 100) + ' %' : '—', relaciones: (es.relaciones || []).length,
    reflexiona: [es.reflexiona.escapa.length, es.reflexiona.contradice.length, es.reflexiona.nosabe.length].join('/'),
    sigue: (es.sigue || []).length, sigue_personales: personal,
    descartadas: es.verificacion.descartadas.length, motivos: [...new Set(es.verificacion.descartadas.map(d => d.motivo))].join('; '),
    avisos: es.verificacion.avisos.length, neutral: es.verificacion.neutralidad.ok,
    fuentes: es.verificacion.fuentes || null,
    datos_escenario: { lugares: ideas.filter(i => i.lugar).length, fechas: ideas.filter(i => i.fecha).length, posiciones: ideas.filter(i => i.campo).length, salas: (es.escenario.salas || []).length }
  };
}

function leeReal(codigo) {
  return url => new Promise((ok, mal) => {
    execFile('curl', ['-sS', '--max-time', '40', '-X', 'POST', 'https://api.andalso.news/lee', '-H', 'content-type: application/json', ...cabeceras(codigo), '--data-binary', JSON.stringify({ url })], { encoding: 'utf8', maxBuffer: 10e6 }, (e, out) => {
      if (e) return mal(new Error('lee'));
      try { const j = JSON.parse(out); if (j.error) return mal(new Error('lee')); ok(j); } catch (x) { mal(new Error('lee')); }
    });
  });
}
function llamaReal(codigo) {
  return cuerpo => new Promise((ok, mal) => {
    const tmp = path.join(os.tmpdir(), 'articular-' + process.pid + '-' + Date.now() + '.json');
    fs.writeFileSync(tmp, JSON.stringify(cuerpo));
    execFile('curl', ['-sS', '--max-time', '280', '-X', 'POST', 'https://api.andalso.news/', '-H', 'content-type: application/json', ...cabeceras(codigo), '--data-binary', '@' + tmp, '-w', '\n%{http_code}'], { encoding: 'utf8', maxBuffer: 30e6 }, (e, out) => {
      fs.rmSync(tmp, { force: true });
      if (e) return mal(new Error('curl: ' + String(e.message).replace(codigo, '***').slice(0, 200)));
      const k = out.lastIndexOf('\n'), st = +out.slice(k + 1); let j;
      try { j = JSON.parse(out.slice(0, k)); } catch (x) { j = { error: { message: out.slice(0, 200) } }; }
      j._status = st; ok(j);
    });
  });
}

// --rehaz docs/banco/x.json: vuelve a leer y medir el texto guardado con el motor de ahora (sin IA ni red)
if (arg('rehaz', false)) {
  const f = path.resolve(raiz, String(arg('rehaz'))), d = JSON.parse(fs.readFileSync(f, 'utf8'));
  d.filas.forEach(fl => { if (!fl.texto) return; const caso = BANCO.find(c => c.id === fl.id); try { const es = A.lee(fl.texto, {}); es.entrada = fl.entrada; es.coste = fl.coste; if (fl.esquema && fl.esquema.verificacion && fl.esquema.verificacion.fuentes) es.verificacion.fuentes = fl.esquema.verificacion.fuentes; fl.esquema = es; fl.medida = mide(caso, es); fl.error = ''; } catch (e) { fl.error = e.message; } console.log(fl.id.padEnd(11), fl.error || `${fl.medida.tipo} · ${fl.medida.escenario} · ${fl.medida.ideas} ideas · fuera ${fl.medida.descartadas}`); });
  fs.writeFileSync(f, JSON.stringify(d, null, 1)); console.log('Rehecho ' + path.relative(raiz, f)); process.exit(0);
}
const seco = arg('seco', false);
const modelo = arg('modelo', 'haiku') === 'sonnet' ? 'claude-sonnet-5-5' : 'claude-haiku-5-5';
const solo = arg('solo', '') ? String(arg('solo')).split(',') : null;
const tope = Math.min(+arg('tope', 12) || 12, 20);
const casos = BANCO.filter(c => !solo || solo.includes(c.id));
const web = !!arg('web', false);
const cabeceras = cod => web ? ['-H', 'Origin: https://andalso.news', '-H', 'x-andalso-codigo: ' + cod] : ['-H', 'Authorization: Bearer ' + cod];
const conLee = !!arg('lee', false), maxLecturas = +arg('lecturas', 40) || 40; let lecturas = 0, lee = null;
let llama;
if (seco) llama = async cu => { const c = SIMULADAS.find(s => cu.messages[0].content.includes('«' + s.entrada + '»')) || SIMULADAS[0]; return Object.assign(respuesta(c.r), { _status: 200 }); };
else { const cod = process.env.BUCLE_CODIGO || ''; if (!cod) { console.error('Falta BUCLE_CODIGO'); process.exit(1); } llama = llamaReal(cod); if (conLee) { const l = leeReal(cod); lee = u => { if (lecturas >= maxLecturas) return Promise.reject(new Error('tope')); lecturas++; return l(u); }; } }
if (seco && conLee) lee = async u => ({ texto: ('Página simulada de ' + u + ' con 3.314 y 80,000. ').repeat(10) });

const filas = []; let llamadas = 0, parado = '';
for (const caso of casos) {
  if (llamadas >= tope) { parado = 'tope de llamadas'; break; }
  llamadas++;
  const t0 = Date.now(); let crudo = null, es = null, error = '';
  try {
    es = await A.articula(caso.entrada, { perfil: PERFIL, modelo, llama: async cu => { crudo = await llama(cu); return crudo; } });
    if (es.error) { error = es.error; es = null; }
    else if (lee) await A.compruebaFuentes(es, { lee, max: 6 });
  } catch (e) { error = e.message; }
  const st = crudo && crudo._status;
  const fila = { id: caso.id, entrada: caso.entrada, modelo, modelo_bedrock: crudo && crudo.modelo_bedrock || '', status: st, segundos: Math.round((Date.now() - t0) / 100) / 10, usage: crudo && crudo.usage || null, coste: es && es.coste || null, error, medida: es ? mide(caso, es) : null, esquema: es, texto: crudo ? A.textoRespuesta(crudo) : '' };
  filas.push(fila);
  console.log(`${caso.id.padEnd(11)} ${error ? 'ERROR ' + error.slice(0, 120) : `${fila.medida.tipo}${fila.medida.tipo_libre ? ' (' + fila.medida.tipo_libre + ')' : ''} · ${fila.medida.escenario}${fila.medida.escenario_ok ? '' : ' (?)'} · ${fila.medida.ideas} ideas (${fila.medida.con_fuente} con fuente) · ${fila.medida.relaciones} rel · fuera ${fila.medida.descartadas} · sigue ${fila.medida.sigue_personales}/${fila.medida.sigue} personales · ${fila.coste.entrada}+${fila.coste.salida} fichas · ${fila.coste.busquedas} búsq · ${fila.coste.usd} USD`} · ${fila.segundos} s`);
  if (st === 429) { parado = 'cupo (429)'; break; }
}
const ok = filas.filter(f => !f.error);
const resumen = { fecha: new Date().toISOString(), modelo, casos: filas.length, errores: filas.length - ok.length, llamadas, lecturas, parado,
  usd: Math.round(ok.reduce((s, f) => s + f.coste.usd, 0) * 1000) / 1000, usd_por_caso: ok.length ? Math.round(ok.reduce((s, f) => s + f.coste.usd, 0) / ok.length * 1000) / 1000 : 0,
  fichas_entrada_media: ok.length ? Math.round(ok.reduce((s, f) => s + f.coste.entrada, 0) / ok.length) : 0, fichas_salida_media: ok.length ? Math.round(ok.reduce((s, f) => s + f.coste.salida, 0) / ok.length) : 0,
  segundos_medios: ok.length ? Math.round(ok.reduce((s, f) => s + f.segundos, 0) / ok.length * 10) / 10 : 0,
  tipo_ok: ok.filter(f => f.medida.tipo_ok).length + '/' + ok.length, escenario_ok: ok.filter(f => f.medida.escenario_ok).length + '/' + ok.length };
console.log('\n' + JSON.stringify(resumen));
if (!seco) {
  const nombre = arg('nombre', `articular-${new Date().toISOString().slice(0, 10)}-${modelo.includes('sonnet') ? 'sonnet' : 'haiku'}`);
  fs.writeFileSync(path.join(raiz, 'docs/banco', nombre + '.json'), JSON.stringify({ resumen, filas }, null, 1));
  console.log('Guardado en docs/banco/' + nombre + '.json');
}
