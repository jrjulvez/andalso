// Prueba de motor/laminas.js (contrato § 3.7 y § 6.4), sin IA. Uso: node herramientas/motor/laminas.test.mjs
// Casos del contrato: el aviso de Carvajal (una pieza que hoy juega en otro equipo), Cortylandia el 25 y que lo tuyo no se comprueba.
// El «caso Carvajal» se prueba con datos INVENTADOS (un jugador y un club de prueba): el proyecto no tiene ningún hecho
// con fuente sobre dónde juega hoy Carvajal, y la prueba no se lo inventa.
import { createRequire } from 'module';
import { readFileSync } from 'fs';
const require = createRequire(import.meta.url);
const L = require('../../motor/laminas.js');
const lee = n => JSON.parse(readFileSync(new URL('../../app/datos/' + n, import.meta.url))).tema;
const campo = lee('ejemplo-campo.json'), dias = lee('ejemplo-dias.json');
const HOY = { hoy: '2026-12-05' };
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };
const copia = x => JSON.parse(JSON.stringify(x));
const conSitios = (p, sitios, fondo) => { const q = copia(p); q.obras[0].sitios = sitios; if (fondo) q.obras[0].fondo = Object.assign({}, q.obras[0].fondo, fondo); return q; };

// ---- 1 · el caso Carvajal: una pieza que hoy juega en otro equipo es un aviso, no un problema ----
const prueba = {
  id: 'p', hechos: [{ id: 'H1', enunciado: 'Hecho de prueba: el Jugador de Prueba ficha por el Otro Club.', corto: 'Ficha por el Otro Club', estado: 'confirmado', fecha: '2026-07-01', cambia: true, comprobado: '2026-12-01', fuentes: [{ medio: 'Prueba', url: 'https://example.org/', tipo: 'oficial' }] }],
  piezas: [{ id: 'Z1', nombre: 'Jugador de Prueba', tipo: 'persona publica', hechos: ['H1'], ahora: { en: 'Otro Club', desde: '', hecho: 'H1' }, origen: 'motor' }],
  obras: [{ id: 'O1', tipo: 'lamina', forma: 'campo', fondo: { tipo: 'campo', equipo: 'Real Madrid' }, sitios: [{ id: 'S1', puesto: 'LD', pieza: 'Z1', x: 85, y: 71, tuyo: false }] }]
};
let c = L.compruebaLamina(prueba, prueba.obras[0], HOY);
const eq = c.avisos.find(a => a.tipo === 'equipo');
ok(c.ok && !!eq, `Carvajal: aviso «equipo» y la lámina sigue valiendo (${eq && eq.texto})`);
ok(eq && /Otro Club/.test(eq.texto) && /Real Madrid/.test(eq.texto) && eq.hechos[0] === 'H1' && eq.sitio === 'S1', 'Carvajal: el aviso dice dónde juega, dónde lo pusiste y con qué hecho');
const sinHecho = copia(prueba); sinHecho.piezas[0].ahora.hecho = ''; sinHecho.piezas[0].hechos = ['H1'];
ok(/Ningún hecho/.test((L.compruebaLamina(sinHecho, sinHecho.obras[0], HOY).avisos.find(a => a.tipo === 'equipo') || {}).texto || ''), 'Carvajal: si nada lo dice, el aviso pide comprobarlo');
const mismo = copia(prueba); mismo.piezas[0].ahora.en = 'real madrid';
ok(!L.compruebaLamina(mismo, mismo.obras[0], HOY).avisos.some(a => a.tipo === 'equipo'), 'el mismo equipo, escrito de otra manera, no avisa');
// el ejemplo: Nico Paz en el once del Madrid, aviso (juega en el Como) y no problema: un once soñado puede llevar a quien aún no está
c = L.compruebaLamina(campo, campo.obras[0], HOY);
ok(c.ok && c.avisos.some(a => a.tipo === 'equipo' && a.sitio === 'S9' && /Como/.test(a.texto)), 'Nico Paz: aviso «juega hoy en el Como», sin problema');
ok(c.avisos.some(a => a.tipo === 'equipo' && a.sitio === 'S9' && /el Madrid conserva una opción de recompra/.test(a.texto) && /29 jun 2026/.test(a.texto)), 'Nico Paz: el aviso usa las palabras del hecho (`ahora.dice`) y su fecha');
ok(!c.avisos.some(a => a.sitio === 'S2') && !campo.obras[0].sitios.find(s => s.id === 'S2').texto, 'el lateral derecho del ejemplo, vacío: ningún nombre del que no haya un hecho (revisión de la fase 3, arreglo 5)');
const aMano = conSitios(campo, campo.obras[0].sitios.map(s => s.id === 'S2' ? Object.assign({}, s, { texto: 'Un lateral de prueba' }) : s));
ok(L.compruebaLamina(aMano, aMano.obras[0], HOY).avisos.some(a => a.tipo === 'sin comprobar' && a.sitio === 'S2' && /no tienes ningún hecho/.test(a.texto)), 'un nombre escrito a mano, sin hechos: sin comprobar («no tienes ningún hecho»)');

// ---- 2 · Cortylandia el 25: un día de `horario.no` es un problema ----
c = L.compruebaLamina(dias, dias.obras[0], HOY);
const p25 = c.problemas.find(x => x.sitio === 'S5');
ok(!c.ok && p25 && p25.texto === 'El 25 no hay pases de Cortylandia.' && p25.hechos.includes('H3'), `Cortylandia el 25: «${p25 && p25.texto}»`);
ok(c.problemas.length === 1, `el plan de ejemplo solo tiene ese problema (${c.problemas.map(x => x.texto).join(' | ')})`);
const el1 = conSitios(dias, [{ id: 'S1', pieza: 'Z2', dia: '2027-01-01', hora: 'tarde' }]);
ok(L.compruebaLamina(el1, el1.obras[0], HOY).problemas.some(x => x.texto === 'El 1 no hay pases de Cortylandia.'), 'Cortylandia el 1 de enero: tampoco');
const el26 = conSitios(dias, [{ id: 'S1', pieza: 'Z2', dia: '2026-12-26', hora: 'tarde' }]);
ok(L.compruebaLamina(el26, el26.obras[0], HOY).ok, 'Cortylandia el 26: sin problema');
const el6 = conSitios(dias, [{ id: 'S1', pieza: 'Z2', dia: '2027-01-06', hora: 'tarde' }, { id: 'S2', pieza: 'Z3', dia: '2027-01-02', hora: 'mañana' }]);
const pr6 = L.compruebaLamina(el6, el6.obras[0], HOY).problemas;
ok(pr6.some(x => x.sitio === 'S1' && /acaba el 5 ene 2027/.test(x.texto)) && pr6.some(x => x.sitio === 'S2' && /acaba el 31 dic 2026/.test(x.texto)), 'fuera de `horario.desde`–`hasta`: problema (Cortylandia el 6, el mercado el 2)');
const antes = conSitios(dias, [{ id: 'S1', pieza: 'Z5', dia: '2027-01-04', hora: 'tarde' }]);
ok(L.compruebaLamina(antes, antes.obras[0], HOY).problemas.some(x => /empieza el 5 ene 2027/.test(x.texto)), 'antes de `horario.desde`: problema (la Cabalgata el 4)');

// ---- 3 · lo tuyo no se comprueba ----
const tuyo25 = conSitios(dias, [{ id: 'S1', pieza: 'Z2', dia: '2026-12-25', hora: 'tarde', tuyo: true }, { id: 'S2', texto: 'Cena de Nochebuena', dia: '2026-12-24', hora: 'noche', tuyo: true }]);
c = L.compruebaLamina(tuyo25, tuyo25.obras[0], HOY);
ok(c.ok && !c.problemas.length && !c.avisos.length, 'lo tuyo no se comprueba: ni Cortylandia el 25 marcado como tuyo, ni la cena');
const tuyoCampo = copia(prueba); tuyoCampo.obras[0].sitios[0].tuyo = true;
ok(!L.compruebaLamina(tuyoCampo, tuyoCampo.obras[0], HOY).avisos.length, 'lo tuyo en el campo tampoco avisa del equipo');
ok(!L.compruebaLamina(campo, campo.obras[0], HOY).avisos.some(a => a.sitio === 'S11'), '«Un nueve que fichar», tuyo: sin avisos');

// ---- 4 · regla 1: hechos que existen y no están superados ----
const sup = copia(prueba); sup.hechos.push({ id: 'H2', enunciado: 'Dato nuevo de prueba.', corto: 'Dato nuevo', estado: 'confirmado', fuentes: [] }); sup.hechos[0].estado = 'superado';
sup.relaciones = [{ id: 'R1', de: 'H2', a: 'H1', tipo: 'actualiza' }];
sup.obras[0].sitios.push({ id: 'S2', hecho: 'H1', x: 50, y: 50 }, { id: 'S3', hecho: 'H9', x: 40, y: 40 }, { id: 'S4', pieza: 'Z9', x: 30, y: 30 });
c = L.compruebaLamina(sup, sup.obras[0], HOY);
ok(c.problemas.some(x => x.sitio === 'S2' && x.tipo === 'superado' && /Dato nuevo/.test(x.texto)), 'un hecho superado es un problema, y dice cuál lo actualiza');
ok(c.problemas.some(x => x.sitio === 'S1' && x.tipo === 'superado'), 'una pieza cuyos hechos están todos superados es un problema');
ok(c.problemas.some(x => x.sitio === 'S3' && x.tipo === 'hecho') && c.problemas.some(x => x.sitio === 'S4' && x.tipo === 'pieza'), 'un hecho o una pieza que no están en el proyecto son un problema');
const sinNada = { hechos: [], piezas: [{ id: 'Z1', nombre: 'Pieza de un escenario', tipo: 'lugar', hechos: [] }], obras: [] };
c = L.compruebaLamina(sinNada, { id: 'O', forma: 'mapa', fondo: { tipo: 'mapa' }, sitios: [{ id: 'S1', pieza: 'Z1' }, { id: 'S2' }] }, HOY);
ok(c.ok && c.avisos.length === 1 && c.avisos[0].tipo === 'sin comprobar', 'una pieza sin hechos (las de los escenarios migrados) es «sin comprobar»; un sitio vacío no afirma nada');

// ---- 5 · regla 2: lo que cambia caduca a los 30 días ----
const viejo = copia(prueba); viejo.piezas[0].ahora = null; viejo.hechos[0].comprobado = '2026-10-01';
c = L.compruebaLamina(viejo, viejo.obras[0], HOY);
ok(c.avisos.some(a => a.tipo === 'sin comprobar' && /hace 65 días/.test(a.texto)), 'un hecho que cambia, mirado hace 65 días: sin comprobar');
viejo.hechos[0].comprobado = '2026-11-10';
ok(!L.compruebaLamina(viejo, viejo.obras[0], HOY).avisos.length, 'mirado hace 25 días: vale');
viejo.hechos[0].comprobado = '';
ok(L.compruebaLamina(viejo, viejo.obras[0], HOY).avisos.some(a => /no consta cuándo se miró/.test(a.texto)), 'sin fecha de comprobación: sin comprobar');
viejo.hechos[0].cambia = false; viejo.hechos[0].comprobado = '2020-01-01';
ok(!L.compruebaLamina(viejo, viejo.obras[0], HOY).avisos.length, 'lo que no cambia no caduca');
ok(L.compruebaLamina(campo, campo.obras[0], { hoy: '2027-02-01' }).avisos.some(a => a.tipo === 'sin comprobar' && a.sitio === 'S9'), 'el once de ejemplo, mirado el 1 de febrero: Nico Paz pasa a «sin comprobar»');

// ---- 6 · regla 4: lo que se pisa, las horas y el plan ----
c = L.compruebaLamina(dias, dias.obras[0], HOY);
const pisa = c.avisos.find(a => a.tipo === 'se pisan');
ok(pisa && pisa.sitio === 'S9' && pisa.otro === 'S8' && /El 5 por la tarde/.test(pisa.texto), `el 5 por la tarde se pisan la Cabalgata y el autobús (${pisa && pisa.texto})`);
const franjas = conSitios(dias, [{ id: 'S1', texto: 'Una cosa', dia: '2026-12-22', hora: 'tarde', tuyo: false }, { id: 'S2', texto: 'Otra', dia: '2026-12-22', hora: 'tarde' }, { id: 'S3', pieza: 'Z4', dia: '2026-12-22', hora: '20:00-21:00' }, { id: 'S4', pieza: 'Z4', dia: '2026-12-22', hora: '21:30' }]);
c = L.compruebaLamina(franjas, franjas.obras[0], HOY);
ok(!c.avisos.some(a => a.tipo === 'se pisan' && ['S1', 'S2'].includes(a.sitio) && ['S1', 'S2'].includes(a.otro)), 'dos cosas «por la tarde» no se pisan: es la misma tarde');
ok(!c.avisos.some(a => a.tipo === 'se pisan' && a.sitio === 'S4' && a.otro === 'S3'), '20:00-21:00 y 21:30 no se pisan');
const horas = conSitios(dias, [{ id: 'S1', pieza: 'Z1', dia: '2026-12-22', hora: 'mañana' }, { id: 'S2', pieza: 'Z4', dia: '2026-12-22', hora: '23:00' }, { id: 'S3', pieza: 'Z4', dia: '2026-12-23', hora: '19:00' }, { id: 'S4', pieza: 'Z3', dia: '2027-01-09', hora: 'tarde' }]);
c = L.compruebaLamina(horas, horas.obras[0], HOY);
ok(c.avisos.some(a => a.sitio === 'S1' && a.tipo === 'hora' && /desde las 18:00: por la mañana no hay/.test(a.texto)), 'las luces por la mañana: aviso de hora');
ok(c.avisos.some(a => a.sitio === 'S2' && a.tipo === 'hora' && /de 18:00 a 22:15: a las 23:00 no hay/.test(a.texto)) && !c.avisos.some(a => a.sitio === 'S3' && a.tipo === 'hora'), 'el autobús a las 23:00 avisa; a las 19:00, no');
ok(c.avisos.some(a => a.sitio === 'S4' && a.tipo === 'fuera'), 'un día fuera del plan: aviso');
ok(L.compruebaLamina(dias, dias.obras[0], HOY).avisos.some(a => a.sitio === 'S3' && a.tipo === 'en disputa' && a.hechos.includes('H6')), 'el autobús: el precio está en disputa');

// ---- 7 · lamina(): lo que se pinta ----
const lc = L.lamina(campo, 'O1', HOY), ld = L.lamina(dias, 'O1', HOY);
const est = l => Object.fromEntries(l.sitios.map(s => [s.id, s.estado]));
ok(lc.fondo.tipo === 'campo' && lc.fondo.equipo === 'Real Madrid' && lc.sitios.length === 11, 'lamina(campo): fondo y once sitios');
ok(JSON.stringify(est(lc)) === JSON.stringify({ S1: 'vacio', S2: 'vacio', S3: 'vacio', S4: 'vacio', S5: 'vacio', S6: 'vacio', S7: 'vacio', S8: 'vacio', S9: 'aviso', S10: 'vacio', S11: 'tuyo' }), `lamina(campo): estados (${JSON.stringify(est(lc))})`);
const s9 = lc.sitios.find(s => s.id === 'S9');
ok(s9.nombre === 'Nico Paz' && s9.pieza.id === 'Z1' && s9.hechos.length === 6 && s9.ahora.en === 'Como' && s9.comprobado === '2026-12-05', 'lamina: cada sitio con su pieza, sus hechos, dónde está y cuándo se miró');
ok(ld.dias.length === 18 && ld.dias[0].dia === '2026-12-20' && ld.dias[0].semana === 'dom' && ld.dias[17].dia === '2027-01-06', 'lamina(días): los 18 días del 20 de diciembre al 6 de enero');
ok(est(ld).S5 === 'problema' && est(ld).S4 === 'tuyo' && est(ld).S7 === 'sin comprobar' && est(ld).S1 === 'ok' && est(ld).S8 === 'aviso', 'lamina(días): estados de cada sitio');
ok(ld.sitios.find(s => s.id === 'S2').franja === 'mañana' && ld.sitios.find(s => s.id === 'S3').franja === 'tarde' && ld.sitios.find(s => s.id === 'S4').franja === 'noche', 'lamina(días): la franja de cada sitio');
ok(ld.bandeja.length === 5 && ld.bandeja.every(b => b.origen === 'motor'), 'lamina(días): la bandeja trae las cinco piezas del plan');
ok(lc.bandeja.length === 0, 'lamina(campo): la bandeja no repite a quien ya está en el campo');
ok(ld.cuenta.problemas === 1 && ld.cuenta.tuyos === 2 && lc.cuenta.llenos === 2, 'lamina: la cuenta');
ok(L.lamina(campo, 'NO') === null, 'lamina: una obra que no existe da null');

// ---- 8 · aplica: poner, mover y quitar, sin mutar ----
const o0 = campo.obras[0], antesTxt = JSON.stringify(campo);
const o1 = L.aplica(o0, { tipo: 'poner', sitio: { puesto: 'POR', texto: 'Un portero', x: 50, y: 91, tuyo: true } });
ok(o1.sitios.length === 12 && o1.sitios[11].id === 'S12', 'poner: sitio nuevo con id S12');
const o2 = L.aplica(o1, { tipo: 'mover', sitio: { id: 'S9', x: 60, y: 30 } });
ok(o2.sitios.find(s => s.id === 'S9').x === 60 && o2.sitios.find(s => s.id === 'S9').pieza === 'Z1', 'mover: cambia el sitio y conserva la pieza');
const o3 = L.aplica(o2, { tipo: 'quitar', id: 'S12' });
ok(o3.sitios.length === 11 && !o3.sitios.some(s => s.id === 'S12'), 'quitar');
ok(JSON.stringify(campo) === antesTxt && o0.sitios.length === 11, 'nada muta el proyecto ni la obra que recibe');
L.compruebaLamina(dias, dias.obras[0], HOY); L.lamina(dias, 'O1', HOY);
ok(JSON.stringify(dias) === JSON.stringify(lee('ejemplo-dias.json')), 'compruebaLamina y lamina no mutan');
ok(L.compruebaLamina({}, null).ok === false && L.lamina(null, 'x') === null && L.compruebaLamina({}, { sitios: [] }).ok, 'vacío: no rompe');

console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
