// Prueba de motor/diario.js (contrato § 3.10), sin IA, con los tres ejemplos (euríbor, campo y días) y casos de prueba.
// Uso: node herramientas/motor/diario.test.mjs
import { createRequire } from 'module';
import { readFileSync } from 'fs';
const require = createRequire(import.meta.url);
const D = require('../../motor/diario.js');
const R = require('../../motor/relacionar.js');
const lee = n => JSON.parse(readFileSync(new URL('../../app/datos/' + n, import.meta.url))).tema;
const euribor = lee('ejemplo-euribor.json'), campo = lee('ejemplo-campo.json'), dias = lee('ejemplo-dias.json');
const todos = [euribor, campo, dias];
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };
const copia = x => JSON.parse(JSON.stringify(x));
const antes = JSON.stringify(todos);

// ---- si no ha cambiado nada, `cambios` va vacío (la portada lo dice; no se rellena) ----
let d = D.diario(todos.map(p => Object.assign(copia(p), { visto: '2026-12-05T13:00:00Z' })), '2026-12-05');
ok(Array.isArray(d.cambios) && d.cambios.length === 0, 'sin nada nuevo desde la última visita: cambios vacío');
ok(['cambios', 'fechas', 'aMedias', 'repaso', 'entre', 'cerrar'].every(k => Array.isArray(d[k])), 'devuelve las seis listas del contrato');

// ---- «Fechas que esperan»: de hoy a siete días ----
d = D.diario(todos, '2026-12-12');
ok(d.fechas.length === 2 && d.fechas.every(f => f.proyecto === 'ejemplo-euribor' && f.vence === '2026-12-17') && d.fechas.map(f => f.hecho).sort().join() === 'H29,H3', `el 12 de diciembre espera la reunión del BCE del 17 (${JSON.stringify(d.fechas)})`);
ok(D.diario(todos, '2026-12-05').fechas.length === 0, 'el 5 de diciembre, el 17 queda a más de siete días: nada');
ok(D.diario(todos, '2026-12-17').fechas.length === 2 && D.diario(todos, '2026-12-18').fechas.length === 0, 'el mismo día cuenta; el día después, ya no');
ok(D.diario(todos, '2027-06-25').fechas.some(f => f.proyecto === 'ejemplo-campo' && f.hecho === 'H5' && f.vence === '2027-07-01'), 'la ventana de julio de Nico Paz, una semana antes');

// ---- lo que ha cambiado: superado, en disputa y cumplido ----
const e2 = copia(euribor); e2.visto = '2026-12-05T10:00:00Z';
const h3 = e2.hechos.find(h => h.id === 'H3'); h3.comprobado = '2026-12-17T20:00:00Z'; h3.actualizado = '2026-12-17T20:00:00Z';
const h5 = e2.hechos.find(h => h.id === 'H5'); h5.estado = 'superado'; h5.actualizado = '2026-12-06T08:00:00Z';
d = D.diario([e2], '2026-12-18');
ok(d.cambios.some(c => c.hecho === 'H3' && c.que === 'cumplido') && d.cambios.some(c => c.hecho === 'H5' && c.que === 'superado'), `cumplido (la reunión del BCE, ya mirada) y superado (${JSON.stringify(d.cambios)})`);
ok(!D.diario([Object.assign(copia(e2), { visto: '2026-12-18T09:00:00Z' })], '2026-12-18').cambios.length, 'lo ya visto no vuelve a salir');
const c2 = copia(campo); c2.visto = '2026-12-05T13:00:00Z'; const n1 = c2.hechos.find(h => h.id === 'H1'); n1.estado = 'superado'; n1.actualizado = '2027-01-10T09:00:00Z';
d = D.diario([c2], '2027-01-10');
const cn = d.cambios.find(c => c.hecho === 'H1');
ok(cn && cn.que === 'superado' && cn.obras && cn.obras[0] === 'O1', '«Tu once tiene un jugador que ya no está»: el cambio dice qué lámina toca');
const sinVisto = copia(euribor); sinVisto.hechos[0].estado = 'en disputa'; sinVisto.hechos[0].actualizado = '2026-12-02T00:00:00Z';
ok(D.diario([sinVisto], '2026-12-05').cambios.some(c => c.que === 'en disputa'), 'sin `visto`, se mira la última semana');

// ---- lo que dejaste a medias ----
d = D.diario(todos, '2026-12-05');
const am = p => d.aMedias.filter(x => x.proyecto === p).map(x => x.que).sort().join();
ok(am('ejemplo-campo').includes('obra') && d.aMedias.find(x => x.proyecto === 'ejemplo-campo' && x.que === 'obra').ids[0] === 'O1', 'el once a medias (ocho puestos vacíos)');
ok(am('ejemplo-dias').includes('obra'), 'el plan a medias (Cortylandia el 25)');
ok(am('ejemplo-euribor').includes('hueco') && d.aMedias.find(x => x.proyecto === 'ejemplo-euribor' && x.que === 'hueco').ids.includes('H5'), 'el euríbor: el hueco de la línea del tiempo tras noviembre de 2025');
const lleno = copia(dias); lleno.obras[0].sitios = lleno.obras[0].sitios.filter(s => s.id !== 'S5' && s.id !== 'S7');
ok(!D.diario([lleno], '2026-12-05').aMedias.some(x => x.que === 'obra'), 'un plan sin problemas ni piezas sin comprobar no está a medias (los avisos de hora no bastan)');
const publicada = copia(campo); publicada.obras[0].publicada = { id: 'x', url: 'https://andalso.news/n/x' };
ok(!D.diario([publicada], '2026-12-05').aMedias.some(x => x.que === 'obra'), 'lo publicado no está a medias');

// ---- repaso: 1, 3, 7, 16 y 35 días, solo en estudio ----
const est = { id: 'est', modo: 'estudiar', hechos: [
  { id: 'H1', enunciado: 'Uno', estado: 'confirmado', creado: '2026-12-04T10:00:00Z' },
  { id: 'H2', enunciado: 'Dos', estado: 'confirmado', creado: '2026-12-03T10:00:00Z' },
  { id: 'H3', enunciado: 'Tres', estado: 'confirmado', creado: '2026-12-02T10:00:00Z' },
  { id: 'H4', enunciado: 'Cuatro', estado: 'superado', creado: '2026-12-02T10:00:00Z' },
  { id: 'H5', enunciado: 'Cinco', estado: 'confirmado', creado: '2026-10-31T10:00:00Z' }], obras: [] };
d = D.diario([est], '2026-12-05');
ok(d.repaso.length === 1 && d.repaso[0].hechos.join() === 'H1,H3,H5', `repaso: el del día 1, el del día 3 y el del día 35; no el del día 2 ni el superado (${JSON.stringify(d.repaso)})`);
ok(!D.diario([Object.assign(copia(est), { modo: 'informarme' })], '2026-12-05').repaso.length, 'informarme: sin repaso');
const conRep = Object.assign(copia(est), { repaso: { H2: { proximo: '2026-12-05' } } });
ok(D.diario([conRep], '2026-12-05').repaso[0].hechos.includes('H2'), 'la fecha que dejó el último repaso manda');

// ---- entre: relacionar.entre ----
const otro = copia(euribor); otro.id = 'otro'; otro.titulo = 'Otro proyecto'; otro.hechos = otro.hechos.filter(h => h.id === 'H1');
d = D.diario([euribor, otro], '2026-12-05');
ok(JSON.stringify(d.entre) === JSON.stringify(R.entre([euribor, otro])) && d.entre.length === 1 && d.entre[0].en.length === 2, 'entre: lo mismo que relacionar.entre (el 3,314 % en los dos)');

// ---- cerrar ----
ok(!D.diario(todos, '2027-01-06').cerrar.length && D.diario(todos, '2027-01-07').cerrar.join() === 'ejemplo-dias', 'el plan se cierra al pasar el 6 de enero, no antes');
const cerrado = Object.assign(copia(dias), { cerrado: true });
d = D.diario([cerrado], '2027-01-07');
ok(!d.cerrar.length && !d.aMedias.length && !d.fechas.length, 'lo cerrado va al archivo: no pide nada');

// ---- hoy, en los planes ----
d = D.diario(todos, '2027-01-05');
ok(d.hoy && d.hoy.length === 1 && d.hoy[0].obra === 'O1' && d.hoy[0].sitios.join() === 'S8,S9', `«hoy», el 5 de enero: la Cabalgata por la tarde y el autobús a las 19:00 (${JSON.stringify(d.hoy)})`);

// ---- vencen: una vez por huella, aunque esté en varios proyectos ----
const a = copia(euribor), b = copia(euribor); b.id = 'copia';
let v = D.vencen([a, b], '2026-12-17');
ok(v.length === 2 && v.every(x => x.proyectos.join() === 'ejemplo-euribor,copia'), `vencen el 17: dos hechos, cada uno una vez con sus dos proyectos (${v.map(x => x.hecho.id + ':' + x.proyectos).join(' ')})`);
ok(!D.vencen([a], '2026-12-16').length, 'el 16 no vence nada');
ok(D.vencen([a], '2026-12-20').length === 2, 'lo vencido y aún sin mirar sigue saliendo');
const mirado = copia(euribor); mirado.hechos.forEach(h => { if (h.vence) h.comprobado = '2026-12-17T21:00:00Z'; });
ok(!D.vencen([mirado], '2026-12-18').length, 'lo ya mirado ese día no vuelve');
ok(D.huella(euribor.hechos[0]) === euribor.hechos[0].huella && D.huella({ enunciado: 'x' }) !== '', 'huella: la del hecho; si no, la de separar');
ok(JSON.stringify(todos) === antes, 'no muta los proyectos');
ok(D.diario([], '2026-12-05').cambios.length === 0 && D.vencen(null, '2026-12-05').length === 0, 'vacío: no rompe');

console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
