// Mide la calidad de las FUENTES de articular con lo ya grabado, sin IA y sin gastar: docs/presentacion/16h-FUENTES.md.
// Uso:
//   node herramientas/articular/fuentes.mjs                 → antes (esquemas grabados) y después (el texto grabado, leído con el motor de hoy)
//   NODE_USE_ENV_PROXY=1 node herramientas/articular/fuentes.mjs --wikipedia → además (detrás de un proxy, con NODE_USE_ENV_PROXY=1), refuerza con Wikipedia directa (gratis, sin clave; unas 300-500 peticiones)
//   … --anclas                                              → el parecido sin cifras también cuenta como fuente (para medir el techo)
//   … --guarda docs/banco/fuentes-2026-12-06.json           → deja el detalle en un archivo
// Datos: docs/banco/articular-2026-12-06-{haiku,haiku-v2,sonnet}.json (15 articulaciones) y docs/bucle/escenario/*.json (la app de escenarios).
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import os from 'os';
const require = createRequire(import.meta.url);
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const A = require(path.join(raiz, 'motor/articular.js'));
const arg = n => process.argv.includes('--' + n);
const val = n => { const i = process.argv.indexOf('--' + n); return i < 0 ? '' : process.argv[i + 1] || ''; };

const BANCO = ['haiku', 'haiku-v2', 'sonnet'].map(n => `docs/banco/articular-2026-12-06-${n}.json`);
const CLASES = ['enciclopedia', 'oficial', 'prensa', 'otros'];
const pc = (a, b) => b ? Math.round(a / b * 100) : 0;

// una pieza: { n, d, fuente, fuentes, estado } (centro e ideas de un esquema, o elementos de una capa del escenario)
function mide(piezas) {
  const r = { piezas: piezas.length, con_fuente: 0, enciclopedia: 0, oficial: 0, prensa: 0, otros: 0, debiles: 0, urls: new Map(), cifras: 0, cifras_buena: 0, cifras_blog: 0, cifras_comprobado_blog: 0, cifras_comprobado_buena: 0, comprobado: 0, sin_confirmar: 0, cifras_en_fuente: 0 };
  for (const i of piezas) {
    const fsx = A.fuentesDe(i, i._tipo);
    fsx.forEach(u => r.urls.set(u, A.claseFuente(u)));
    if (i.estado === 'comprobado' || i.marca === 'comprobado') r.comprobado++;
    if (i.estado === 'sin confirmar' || i.marca === 'sin confirmar') r.sin_confirmar++;
    if (!fsx.length) continue;
    r.con_fuente++;
    const c = A.claseFuente(fsx[0]); r[c]++; if (c === 'otros') r.debiles++;
    if (A.tieneCifra(i.n + ' ' + (i.d || i.sabe || ''))) {
      r.cifras++; c === 'otros' ? r.cifras_blog++ : r.cifras_buena++; if (i.cifra_en_fuente) r.cifras_en_fuente++;
      if (i.estado === 'comprobado' || i.marca === 'comprobado') c === 'otros' ? r.cifras_comprobado_blog++ : r.cifras_comprobado_buena++;
    }
  }
  const u = [...r.urls.values()];
  r.urls_unicas = u.length; CLASES.forEach(c => { r['urls_' + c] = u.filter(x => x === c).length; });
  delete r.urls;
  return r;
}
const suma = l => l.reduce((t, r) => { Object.keys(r).forEach(k => { if (typeof r[k] === 'number') t[k] = (t[k] || 0) + r[k]; }); return t; }, {});
const piezasDe = es => [Object.assign({ _tipo: es.tipo }, es.centro)].concat((es.ideas || []).map(i => Object.assign({ _tipo: es.tipo }, i)));
// una capa del escenario como esquema (para medir y reforzar igual)
const esquemaDeTema = t => { const els = (t.capas || []).flatMap(c => c.elementos || []); const c = els.find(e => e.lado === 'centro') || { n: t.titulo }; return { tipo: 'otro', titulo: t.titulo, centro: Object.assign({}, c, { estado: c.marca || '' }), ideas: els.filter(e => e !== c).map(e => Object.assign({}, e, { estado: e.marca || '', fuente: A.urlOK(e.fuente) })), verificacion: { avisos: [] } }; };

const filas = [], antes = [], despues = [];
let cifrasLeidas = { halladas: 0, no_halladas: 0, leidas: 0, ilegibles: 0 };
for (const f of BANCO) {
  const d = JSON.parse(fs.readFileSync(path.join(raiz, f), 'utf8'));
  for (const fl of d.filas) {
    if (!fl.esquema) continue;
    const fu = (fl.medida && fl.medida.fuentes) || {}; Object.keys(cifrasLeidas).forEach(k => { cifrasLeidas[k] += fu[k] || 0; });
    const a = mide(piezasDe(fl.esquema));
    const es = A.lee(fl.texto, {}); es.entrada = fl.entrada;
    filas.push({ archivo: path.basename(f), id: fl.id, es, antes: a });
    antes.push(a);
  }
}
const temas = fs.readdirSync(path.join(raiz, 'docs/bucle/escenario')).filter(f => /\.json$/.test(f) && !/llamadas|sonnet|motor/.test(f)).map(f => ({ id: f.replace('.json', ''), t: JSON.parse(fs.readFileSync(path.join(raiz, 'docs/bucle/escenario', f), 'utf8')) })).filter(x => x.t.capas);
const escAntes = temas.map(x => mide(piezasDe(esquemaDeTema(x.t))));

// después (sin red): el texto grabado, leído con el motor de hoy
for (const fl of filas) { fl.despues = mide(piezasDe(fl.es)); fl.rebajadas = fl.es.ideas.filter(i => i.rebaja === 'blog').length + (fl.es.centro.rebaja ? 1 : 0); despues.push(fl.despues); }

// con Wikipedia directa (gratis): refuerza lo débil, lo que no tiene fuente y las cifras
const UA = { 'User-Agent': 'andalso-banco-fuentes/1.0 (medicion sin animo de lucro)' };
const espera = ms => new Promise(r => setTimeout(r, ms));
// la salida de esta máquina es compartida y Wikimedia limita por IP: con 429 se espera y se reintenta (hasta 8 veces)
// lo ya pedido se guarda en una caché local (fuera del repo) para repetir la medición sin volver a pedirlo
let reintentos = 0;
const CACHE = val('cache') || path.join(os.tmpdir(), 'andalso-wikipedia-cache.json');
const enDisco = (() => { try { return JSON.parse(fs.readFileSync(CACHE, 'utf8')); } catch (e) { return {}; } })();
const comoRespuesta = t => ({ ok: true, status: 200, json: async () => JSON.parse(t) });
const lentoFetch = async (u, o) => {
  if (enDisco[u]) return comoRespuesta(enDisco[u]);
  for (let k = 0; ; k++) {
    await espera(k ? Math.min(30000, 1500 * 2 ** k) : 250);
    const r = await fetch(u, o);
    if (r.ok) { const t = await r.text(); enDisco[u] = t; fs.writeFileSync(CACHE, JSON.stringify(enDisco)); return comoRespuesta(t); }
    if (r.status !== 429 || k >= 7) return r; reintentos++;
  }
};
let wiki = null, escWiki = null, todas = null;
if (arg('wikipedia')) {
  const ref = A.wikipedia({ fetch: lentoFetch, cabeceras: UA }), cache = new Map();
  wiki = []; todas = { cifras: 0, halladas: 0 };
  for (const fl of filas) {
    const es = JSON.parse(JSON.stringify(fl.es));
    await A.refuerzaFuentes(es, { referencia: ref, cache, max: 10, anclas: arg('anclas') ? 'fuente' : undefined });
    fl.wiki = mide(piezasDe(es)); fl.refuerzo = es.verificacion.refuerzo; wiki.push(fl.wiki);
    fl.reforzadas = [es.centro].concat(es.ideas).filter(i => i.refuerzo || i.lectura).map(i => ({ id: i.id || 'centro', n: i.n, d: (i.d || i.sabe || '').slice(0, 160), por: i.refuerzo ? i.refuerzo.por : 'lectura', antes: i.refuerzo ? i.refuerzo.antes : i.fuente, ahora: i.refuerzo ? i.refuerzo.url : i.lectura.url }));
    // todas las cifras con fuente: ¿están también en Wikipedia? (para comparar con las 35 leídas en su fuente)
    const es2 = JSON.parse(JSON.stringify(fl.es)); es2.ideas = es2.ideas.filter(i => i.fuente && A.tieneCifra(i.n + ' ' + i.d));
    await A.refuerzaFuentes(es2, { referencia: ref, cache: new Map(), max: 12, todas: true });
    const cs = [es2.centro].concat(es2.ideas).filter(i => i.fuente && A.tieneCifra(i.n + ' ' + (i.d || i.sabe || '')));
    todas.cifras += cs.length; todas.halladas += cs.filter(i => i.refuerzo && i.refuerzo.por === 'cifra').length;
    process.stderr.write(`${fl.id} (${fl.archivo}): ${fl.refuerzo.reforzadas} reforzadas, ${fl.refuerzo.cifras} cifras · ${fl.refuerzo.consultas} consultas\n`);
  }
  escWiki = [];
  for (const x of temas) {
    const es = esquemaDeTema(x.t);
    await A.refuerzaFuentes(es, { referencia: ref, cache, max: 10, anclas: arg('anclas') ? 'fuente' : undefined });
    x.refuerzo = es.verificacion.refuerzo; escWiki.push(mide(piezasDe(es)));
    process.stderr.write(`escenario ${x.id}: ${x.refuerzo.reforzadas} reforzadas\n`);
  }
}

// ---------- informe ----------
const linea = (nombre, r) => `| ${nombre} | ${r.con_fuente} | ${pc(r.enciclopedia, r.con_fuente)} % | ${pc(r.oficial, r.con_fuente)} % | ${pc(r.prensa, r.con_fuente)} % | **${pc(r.otros, r.con_fuente)} %** | ${r.urls_unicas} (${pc(r.urls_otros, r.urls_unicas)} % otros) | ${r.cifras} (${r.cifras_blog} solo blog) |`;
const A0 = suma(antes), D0 = suma(despues), E0 = suma(escAntes);
console.log('| Conjunto | Piezas con fuente | Enciclopedia/académica | Institucional/oficial | Prensa de referencia | Blog/otros (débiles) | URL únicas | Cifras con fuente |');
console.log('|---|---|---|---|---|---|---|---|');
console.log(linea('Articular, antes (grabado)', A0));
console.log(linea('Articular, después (motor de hoy)', D0));
if (wiki) console.log(linea('Articular, después + Wikipedia', suma(wiki)));
console.log(linea('Escenario (app), antes', E0));
if (escWiki) console.log(linea('Escenario (app) + Wikipedia', suma(escWiki)));
console.log(`\nCifras leídas en su fuente (grabado): ${cifrasLeidas.halladas} halladas de ${cifrasLeidas.halladas + cifrasLeidas.no_halladas} (${pc(cifrasLeidas.halladas, cifrasLeidas.halladas + cifrasLeidas.no_halladas)} %); ${cifrasLeidas.ilegibles} fuentes ilegibles.`);
console.log(`Cifras dadas por «comprobadas» con solo un blog: antes ${A0.cifras_comprobado_blog}, después ${D0.cifras_comprobado_blog}${wiki ? `, con Wikipedia ${suma(wiki).cifras_comprobado_blog}` : ''}; «comprobadas» con fuente buena: antes ${A0.cifras_comprobado_buena}, después ${D0.cifras_comprobado_buena}${wiki ? `, con Wikipedia ${suma(wiki).cifras_comprobado_buena}` : ''}.`);
console.log(`Estado «comprobado»: antes ${A0.comprobado} de ${A0.piezas} piezas; después ${D0.comprobado} (${filas.reduce((t, f) => t + f.rebajadas, 0)} cifras con solo un blog pasan a «sin confirmar»)${wiki ? `; con Wikipedia ${suma(wiki).comprobado}` : ''}.`);
if (wiki) {
  const W = suma(wiki), R = filas.reduce((t, f) => { Object.keys(f.refuerzo).forEach(k => { t[k] = (t[k] || 0) + f.refuerzo[k]; }); return t; }, {});
  console.log(`Wikipedia${arg('anclas') ? ' (con --anclas: el parecido también cuenta como fuente)' : ''}: ${R.consultas} consultas (${R.fallos} fallos), ${R.reforzadas} piezas reforzadas, ${R.cifras} cifras halladas, ${R.lecturas || 0} lecturas para seguir, ${R.devueltas} devueltas a «comprobado». Débiles: ${D0.debiles} → ${W.debiles}.`);
  console.log(`(reintentos por 429 de Wikimedia: ${reintentos})`);
  console.log(`Todas las cifras con fuente, buscadas en Wikipedia: ${todas.halladas} de ${todas.cifras} (${pc(todas.halladas, todas.cifras)} %).`);
}
console.log('\nPor caso (piezas con fuente · % blog/otros antes → después' + (wiki ? ' → con Wikipedia' : '') + '):');
filas.forEach(f => console.log(`  ${(f.id + ' ' + f.archivo.replace('articular-2026-12-06-', '').replace('.json', '')).padEnd(22)} ${String(f.antes.con_fuente).padStart(2)} · ${pc(f.antes.otros, f.antes.con_fuente)} % → ${pc(f.despues.otros, f.despues.con_fuente)} %${f.wiki ? ` → ${pc(f.wiki.otros, f.wiki.con_fuente)} %` : ''}`));
if (val('guarda')) {
  const sal = { fecha: new Date().toISOString(), datos: BANCO, antes: A0, despues: D0, wikipedia: wiki ? suma(wiki) : null, escenario: { antes: E0, wikipedia: escWiki ? suma(escWiki) : null }, cifras_leidas: cifrasLeidas, cifras_en_wikipedia: todas,
    casos: filas.map(f => ({ id: f.id, archivo: f.archivo, antes: f.antes, despues: f.despues, wikipedia: f.wiki || null, refuerzo: f.refuerzo || null, reforzadas: f.reforzadas || [] })),
    escenario_temas: temas.map((x, k) => ({ id: x.id, antes: escAntes[k], wikipedia: escWiki ? escWiki[k] : null, refuerzo: x.refuerzo || null })) };
  fs.writeFileSync(path.join(raiz, val('guarda')), JSON.stringify(sal, null, 1));
  console.log('\nGuardado en ' + val('guarda'));
}
