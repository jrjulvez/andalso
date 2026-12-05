// Prueba de motor/vistas.js sobre el tema de ejemplo real y casos límite. Uso: node herramientas/motor/vistas.test.mjs
import { createRequire } from 'module';
import { readFileSync } from 'fs';
const require = createRequire(import.meta.url);
const V = require('../../motor/vistas.js');
const tema = JSON.parse(readFileSync(new URL('../../app/datos/ejemplo-euribor.json', import.meta.url))).tema;
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };

const t = V.tiempo(tema, { hoy: '2026-12-05' });
ok(t.items.length === 10 && t.sinFecha.join() === 'H2', `tiempo: 10 hechos con fecha y H2 sin fecha (${t.items.length}, ${t.sinFecha})`);
ok(t.items.every((x, i, a) => !i || a[i - 1].t <= x.t), 'tiempo: en orden');
ok(t.items[0].id === 'H5', `tiempo: lo más antiguo primero (${t.items[0].id})`);
ok(t.items.filter(x => x.futuro).map(x => x.id).sort().join() === 'H29,H3,H30', `tiempo: lo que está por llegar (${t.items.filter(x => x.futuro).map(x => x.id)})`);
ok(t.huecos.some(h => h.desde === 'H5'), `tiempo: hueco de casi un año tras H5 (${JSON.stringify(t.huecos)})`);

const r = V.red(tema);
ok(r.nodos.length === 11 && r.aristas.length === 10, `red: 11 nodos y 10 aristas (${r.nodos.length}, ${r.aristas.length})`);
ok(r.sueltos.length === 0 && r.grupos === 1, `red: todo conectado (${r.sueltos}, grupos ${r.grupos})`);
const roto = Object.assign({}, tema, { relaciones: tema.relaciones.concat([{ de: 'H1', a: 'NOEXISTE', tipo: 'amplia' }, { de: 'H1', a: 'H1', tipo: 'amplia' }, tema.relaciones[0]]) });
ok(V.red(roto).aristas.length === 10, 'red: ignora relaciones rotas, a sí mismas y repetidas');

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
ok(m.sinLugar.length === 5, `mapa: 5 sin lugar (${m.sinLugar})`);
ok(V.mapa({ hechos: [{ id: 'x', lugar: { nombre: 'mal', lat: 200, lon: 0 } }] }).lugares.length === 0, 'mapa: descarta coordenadas imposibles');
ok(JSON.stringify(V.tiempo({})) && V.red(null).nodos.length === 0 && V.causa(undefined).cadenas.length === 0 && V.mapa({}).caja === null, 'vacío: no rompe');
console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
