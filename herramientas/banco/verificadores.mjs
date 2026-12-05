// Construye un banco de pruebas de SEPARAR con desmentidos REALES de verificadores españoles: las etiquetas las ponen
// profesionales (Maldita, Newtral, EFE Verifica, Verificat, AFP Factual), no nosotros.
// 1) La IA (con búsqueda) propone verificaciones recientes con su enlace.
// 2) Se lee cada enlace con /lee (sin IA) y solo se quedan las que existen, son del verificador y contienen la afirmación y la calificación.
// 3) Se escribe herramientas/banco/verificadores.json en el formato del banco.
// Uso: BUCLE_CODIGO=… node herramientas/banco/verificadores.mjs [--n 12]
import { createRequire } from 'module';
import { execFile } from 'child_process';
import fs from 'fs';
import path from 'path';
const require = createRequire(import.meta.url);
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const S = require(path.join(raiz, 'motor/separar.js'));
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const N = +arg('n', 12), COD = process.env.BUCLE_CODIGO || ''; if (!COD) { console.error('Falta BUCLE_CODIGO'); process.exit(1); }
const tmp = fs.mkdtempSync(path.join(process.env.TMPDIR || '/tmp', 'verif-'));
const curl = (ruta, cuerpo) => new Promise((ok, ko) => {
  const f = path.join(tmp, Math.random().toString(36).slice(2) + '.json'); fs.writeFileSync(f, JSON.stringify(cuerpo));
  execFile('curl', ['-sS', '--max-time', '200', '-X', 'POST', 'https://api.andalso.news' + ruta, '-H', 'content-type: application/json', '-H', 'Authorization: Bearer ' + COD, '--data-binary', '@' + f, '-w', '\n%{http_code}'], { maxBuffer: 30e6 }, (e, out) => {
    fs.rmSync(f, { force: true }); if (e) return ko(e);
    const k = out.lastIndexOf('\n'), st = +out.slice(k + 1); let j; try { j = JSON.parse(out.slice(0, k)); } catch (x) { j = { error: { message: out.slice(0, 200) } }; }
    if (st >= 400 || j.error) return ko(new Error('HTTP ' + st + ': ' + ((j.error && j.error.message) || ''))); ok(j);
  });
});
const VERIFICADORES = ['maldita.es', 'newtral.es', 'verifica.efe.com', 'efe.com', 'verificat.cat', 'factual.afp.com', 'afp.com'];
// la calificación del verificador, traducida a los veredictos de ERA
function aceptables(etq) {
  const e = S.palabras(etq), t = String(etq || '').toLowerCase();
  if (/sátira|satira|humor/.test(t)) return null;
  if (/verdader|cierto|es real|correcto|^real$/.test(t)) return ['es así'];
  if (/engañ|contexto|exager|impreci|cuestion|parcial|medias|manipul|sesgad/.test(t)) return ['a medias', 'no es así'];
  if (/no hay prueba|sin prueba|sin evidencia|no hay evidencia|no se sostiene|sin fundamento|no consta/.test(t)) return ['sin fuente', 'no es así'];
  if (/bulo|fals|mentira|fake|desmentid|inventad|no es cierto|montaje/.test(t) || e.has('bulo')) return ['no es así'];
  return null;
}
const hoyTxt = new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' });
const pide = `Hoy es ${hoyTxt}. Busca verificaciones publicadas en los últimos 30 días por verificadores españoles (Maldita.es, Newtral, EFE Verifica, Verificat, AFP Factual) sobre mensajes, publicaciones o titulares que circularon en España.
Solo contenidos VIRALES (mensajes de WhatsApp, vídeos de TikTok, publicaciones de X, Facebook o Instagram), cada uno desmentido en su PROPIO artículo: nunca recopilaciones ni directos. Nada de declaraciones de políticos ni de campaña: un banco político tiene que montarse aparte y equilibrado entre partidos. Varía los temas: salud, ciencia, economía doméstica, consumo y timos, sucesos, tecnología, deporte. Que haya también alguna que el verificador da por VERDADERA o ENGAÑOSA, no solo bulos.
Devuelve ${N} dentro de <json></json>:
{"items":[{"url":"enlace exacto del artículo del verificador","verificador":"","fecha":"AAAA-MM-DD","circulo_por":"WhatsApp, X, TikTok, Facebook…","texto":"el mensaje o la publicación tal como circuló, copiado de la verificación, sin nombres de personas privadas","afirmacion":"la afirmación central, copiada EXACTAMENTE de «texto»","etiqueta":"la calificación que le da el verificador (bulo, falso, engañoso, falta contexto, verdadero…)"}]}
Solo verificaciones que hayas visto en esta búsqueda, con su url real. Nada inventado.`;
console.log('Pidiendo verificaciones recientes…');
const r = await curl('/', { model: 'claude-sonnet-5-5', max_tokens: 6000, messages: [{ role: 'user', content: pide }], tools: [{ type: 'web_search_20260209', name: 'web_search', max_uses: 5 }] });
const items = (S.sacarJSON(S.textoDe(r)).items || []).filter(x => x && x.url && x.texto && x.afirmacion);
console.log(`Propuestas: ${items.length}. Comprobando cada enlace…`);
const validas = [], descartes = [];
for (const it of items) {
  const host = S.medioDe(it.url);
  if (!VERIFICADORES.some(d => host === d || host.endsWith('.' + d))) { descartes.push([it.url, 'no es de un verificador']); continue; }
  const ac = aceptables(it.etiqueta); if (!ac) { descartes.push([it.url, 'calificación sin traducir: ' + it.etiqueta]); continue; }
  let p; try { p = await curl('/lee', { url: it.url }); } catch (e) { descartes.push([it.url, 'no se puede leer']); continue; }
  const cuerpo = (p.titulo || '') + ' ' + (p.desc || '') + ' ' + (p.texto || '');
  if (cuerpo.length < 200) { descartes.push([it.url, 'página vacía o sin texto']); continue; }
  const A = S.palabras(it.afirmacion), C = S.palabras(cuerpo); let c = 0; A.forEach(w => { if (C.has(w)) c++; });
  const cubre = A.size ? c / A.size : 0;
  if (cubre < .5) { descartes.push([it.url, `la afirmación no aparece en la página (${Math.round(cubre * 100)} %)`]); continue; }
  const etq = String(it.etiqueta || '').toLowerCase().split(/[\s,/]+/)[0].slice(0, 6);
  if (etq && !cuerpo.toLowerCase().includes(etq)) { descartes.push([it.url, 'la calificación no aparece en la página']); continue; }
  if (!it.texto.includes(it.afirmacion)) it.afirmacion = it.texto.split(/(?<=[.!?])\s/)[0];
  validas.push({ id: 'v-' + host.split('.')[0] + '-' + (validas.length + 1), grupo: 'verificadores', de: it.circulo_por || 'redes', tipo: 'publicación', texto: it.texto, esperadas: [{ trozo: it.afirmacion, aceptables: ac, nota: `${it.verificador || host}: «${it.etiqueta}» (${it.fecha || 'sin fecha'})`, url: it.url }] });
  console.log(`✓ ${host} · ${it.etiqueta} · ${it.afirmacion.slice(0, 80)}`);
}
descartes.forEach(([u, m]) => console.log(`✗ ${u} · ${m}`));
const banco = { nota: `Banco de verificadores: desmentidos y verificaciones reales de verificadores españoles, comprobados enlace a enlace. Construido el ${new Date().toISOString().slice(0, 10)} con herramientas/banco/verificadores.mjs. La calificación del verificador se traduce a los veredictos de ERA.`, fecha: new Date().toISOString().slice(0, 10), entradas: validas, comunes: [], descartes: descartes.map(([url, motivo]) => ({ url, motivo })) };
fs.writeFileSync(path.join(raiz, 'herramientas/banco/verificadores.json'), JSON.stringify(banco, null, 2));
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\n${validas.length} válidas de ${items.length} → herramientas/banco/verificadores.json`);
