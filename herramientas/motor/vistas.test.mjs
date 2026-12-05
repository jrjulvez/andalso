// Prueba de motor/vistas.js sobre el tema de ejemplo real y casos límite. Uso: node herramientas/motor/vistas.test.mjs
import { createRequire } from 'module';
import { readFileSync } from 'fs';
// (desde el encargo 10, también huecos(tema), y su comparación con las vistas en el navegador si hay Playwright)
const require = createRequire(import.meta.url);
const V = require('../../motor/vistas.js');
const tema = JSON.parse(readFileSync(new URL('../../app/datos/ejemplo-euribor.json', import.meta.url))).tema;
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };

const t = V.tiempo(tema, { hoy: '2026-12-05' });
ok(t.items.length === 9 && t.sinFecha.join() === 'H2', `tiempo: 9 hechos con fecha y H2 sin fecha (${t.items.length}, ${t.sinFecha})`);
ok(t.items.every((x, i, a) => !i || a[i - 1].t <= x.t), 'tiempo: en orden');
ok(t.items[0].id === 'H5', `tiempo: lo más antiguo primero (${t.items[0].id})`);
ok(t.items.filter(x => x.futuro).map(x => x.id).sort().join() === 'H29,H3,H30', `tiempo: lo que está por llegar (${t.items.filter(x => x.futuro).map(x => x.id)})`);
ok(t.huecos.some(h => h.desde === 'H5'), `tiempo: hueco de casi un año tras H5 (${JSON.stringify(t.huecos)})`);

const r = V.red(tema);
ok(r.nodos.length === 10 && r.aristas.length === 9, `red: 10 nodos y 9 aristas (el 3,314 % es un solo hecho) (${r.nodos.length}, ${r.aristas.length})`);
ok(r.sueltos.length === 0 && r.grupos === 1, `red: todo conectado (${r.sueltos}, grupos ${r.grupos})`);
const roto = Object.assign({}, tema, { relaciones: tema.relaciones.concat([{ de: 'H1', a: 'NOEXISTE', tipo: 'amplia' }, { de: 'H1', a: 'H1', tipo: 'amplia' }, tema.relaciones[0]]) });
ok(V.red(roto).aristas.length === 9, 'red: ignora relaciones rotas, a sí mismas y repetidas');

const c = V.causa(tema);
const larga = c.cadenas[0] && c.cadenas[0].hechos.join(' → ');
ok(larga === 'H28 → H31 → H1 → H2', `causa: inflación → BCE → euríbor → cuota (${larga})`);
ok(c.cadenas.some(x => x.hechos.join() === 'H3,H1,H2') || c.cadenas.length >= 1, `causa: cadenas ${c.cadenas.map(x => x.hechos.join('→')).join(' | ')}`);
ok(c.cadenas[0].pasos[0].porque.length > 0, 'causa: cada paso lleva su porqué');
const ciclo = { hechos: [{ id: 'a' }, { id: 'b' }], relaciones: [{ de: 'a', a: 'b', tipo: 'explica' }, { de: 'b', a: 'a', tipo: 'explica' }] };
ok(V.causa(ciclo).cadenas.length === 1, 'causa: un ciclo no cuelga la vista');

const m = V.mapa(tema);
ok(m.lugares.length === 4, `mapa: 4 sitios (${m.lugares.map(l => l.nombre + ':' + l.hechos.length).join(', ')})`);
ok(m.lugares[0].hechos.length === 2, 'mapa: dos hechos en el mismo sitio se juntan');
ok(m.sinLugar.length === 4, `mapa: 4 sin lugar (${m.sinLugar})`);
ok(V.mapa({ hechos: [{ id: 'x', lugar: { nombre: 'mal', lat: 200, lon: 0 } }] }).lugares.length === 0, 'mapa: descarta coordenadas imposibles');
ok(JSON.stringify(V.tiempo({})) && V.red(null).nodos.length === 0 && V.causa(undefined).cadenas.length === 0 && V.mapa({}).caja === null, 'vacío: no rompe');

// ---- huecos(tema): lo que falta, con los tipos y las preguntas de alPedir (contrato § 3.8) ----
const TIPOS = ['hueco', 'sin-fecha', 'suelto', 'eslabon', 'antes', 'despues', 'encaja', 'sin-lugar', 'investigar', 'puente'];
const CAMPOS = { hueco: ['desde', 'hasta', 'dias'], 'sin-fecha': ['id'], suelto: ['id'], eslabon: ['de', 'a'], antes: ['id'], despues: ['id'], encaja: ['id'], 'sin-lugar': ['id'], investigar: ['id'], puente: ['de', 'a'] };
const hu = V.huecos(tema, { hoy: '2026-12-05' });
const ids = new Set(tema.hechos.map(h => h.id));
ok(hu.length > 0 && hu.every(a => TIPOS.includes(a.tipo) && typeof a.pregunta === 'string' && /^¿.+\?$/.test(a.pregunta)), `huecos: ${hu.length} acciones, todas con un tipo de alPedir y su pregunta`);
ok(hu.every(a => CAMPOS[a.tipo].every(k => a[k] !== undefined) && ['id', 'de', 'a', 'desde', 'hasta'].every(k => a[k] === undefined || ids.has(a[k]))), 'huecos: cada tipo con sus campos, y los ids existen');
const cuenta = t => hu.filter(a => a.tipo === t).length;
ok(cuenta('hueco') === 2 && cuenta('sin-fecha') === 1 && cuenta('antes') === 1 && cuenta('despues') === 1 && cuenta('eslabon') === 3 && cuenta('encaja') === 5 && cuenta('sin-lugar') === 4 && !cuenta('suelto') && !cuenta('puente'),
  `huecos del ejemplo: 2 huecos, 1 sin fecha, la cadena (antes, después, 3 eslabones), 5 fuera de la cadena, 4 sin lugar (${TIPOS.map(t => t + ':' + cuenta(t)).join(' ')})`);
ok(hu.find(a => a.tipo === 'hueco').pregunta === '¿Qué pasó entre nov 2025 y sept 2026?' && hu.find(a => a.tipo === 'antes').pregunta === '¿Qué provocó «Inflación de la zona euro»?', 'huecos: las preguntas, con fechas cortas y nombres cortos, como en las vistas');
const partido = { hechos: [{ id: 'a', enunciado: 'Uno' }, { id: 'b', enunciado: 'Dos' }, { id: 'c', enunciado: 'Tres' }, { id: 'd', enunciado: 'Cuatro' }, { id: 'e', enunciado: 'Cinco', estado: 'en disputa' }], relaciones: [{ de: 'a', a: 'b', tipo: 'amplia' }, { de: 'c', a: 'd', tipo: 'ejemplo' }] };
const hp = V.huecos(partido);
ok(hp.some(a => a.tipo === 'puente' && a.de && a.a) && hp.some(a => a.tipo === 'suelto' && a.id === 'e'), 'huecos: dos grupos sin nada que los una (puente) y un suelto');
ok(hp.some(a => a.tipo === 'investigar' && a.id === 'e' && a.pregunta === '¿Qué más hay detrás de «Cinco»?'), 'huecos: lo que está en disputa pide investigar, con la pregunta de la ficha');
ok(Array.isArray(V.huecos({})) && !V.huecos(null).length, 'huecos vacío: no rompe');

// ---- y coinciden con las preguntas que enseñan las vistas (app/vistas/), en el navegador ----
// Monta un servidor estático propio y abre las cuatro vistas con el ejemplo; junta lo que manda cada «Lo que falta aquí»
// (y «Fuera de la cadena») a alPedir. Sin Playwright, se salta con un aviso.
let pw = null;
try { pw = require('playwright'); } catch (e) { console.log('(aviso) sin Playwright: no se comparan huecos y vistas en el navegador'); }
if (pw) {
  const http = require('http'), path = require('path'), fs = require('fs');
  const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', '..');
  const TIPO = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.png': 'image/png', '.svg': 'image/svg+xml' };
  const srv = http.createServer((q, r) => {
    let f = path.join(RAIZ, decodeURIComponent(q.url.split('?')[0]));
    if (!f.startsWith(RAIZ)) { r.writeHead(403); return r.end(); }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': TIPO[path.extname(f)] || 'application/octet-stream' }); r.end(d); });
  });
  await new Promise(res => srv.listen(0, '127.0.0.1', res));
  const base = `http://127.0.0.1:${srv.address().port}/app/vistas/`;
  const b = await pw.chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const vistas = [];
  for (const v of ['tiempo', 'red', 'causa', 'mapa']) {
    await p.goto(`${base}?vista=${v}&datos=ejemplo`);
    await p.waitForFunction(() => window.__listo);
    for (const acc of ['falta-todo', 'fuera-todo']) { const bt = await p.$(`[data-acc="${acc}"]`); if (bt) { await bt.click(); await p.waitForTimeout(150); } }
    const n = await p.evaluate(() => { window.__registro.length = 0; const bs = [...document.querySelectorAll('.av-falta [data-pide], .av-fuera [data-pide]')]; bs.forEach(x => x.click()); return bs.length; });
    const reg = await p.evaluate(() => window.__registro.filter(r => r.que === 'alPedir').map(r => r.txt));
    reg.forEach(t => { const i = t.indexOf(' · '), j = t.lastIndexOf(' · '); vistas.push(Object.assign({ tipo: t.slice(0, i), pregunta: t.slice(i + 3, j) }, JSON.parse(t.slice(j + 3)))); });
    if (reg.length !== n) ok(false, `${v}: ${n} botones y ${reg.length} llamadas a alPedir`);
  }
  await b.close(); srv.close();
  const firma = a => [a.tipo, a.id || '', a.de || '', a.a || '', a.desde || '', a.hasta || '', a.dias || '', a.pregunta].join('|');
  const deVistas = [...new Set(vistas.map(firma))].sort(), deMotor = hu.filter(a => a.tipo !== 'investigar').map(firma).sort();
  const sobran = deMotor.filter(x => !deVistas.includes(x)), faltan = deVistas.filter(x => !deMotor.includes(x));
  ok(deVistas.length > 0 && !sobran.length && !faltan.length, `huecos = lo que piden las vistas en el ejemplo (${deVistas.length} preguntas)${sobran.length ? ' · solo en el motor: ' + sobran.join(' ; ') : ''}${faltan.length ? ' · solo en las vistas: ' + faltan.join(' ; ') : ''}`);
}

console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
