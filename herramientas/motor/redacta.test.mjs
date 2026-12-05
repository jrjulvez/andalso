// Prueba de lo nuevo de motor/componer.js: comprueba en estudio, el aviso de lo pendiente y redacta (IA simulada).
// Uso: node herramientas/motor/redacta.test.mjs
import { createRequire } from 'module';
import { respuesta } from './datos/recorridos.mjs';
const require = createRequire(import.meta.url);
const C = require('../../motor/componer.js'), E = require('../../motor/empezar.js');
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };
const HOY = '2026-12-05';
const F = { medio: 'Biblioteca Virtual Miguel de Cervantes', url: 'https://www.cervantesvirtual.com/cadiz', fecha: '2026-01-10', tipo: 'oficial' };
const rel = (texto, hechos, seleccion) => ({ titular: 'Las Cortes de Cádiz', entradilla: '', seleccion: seleccion || hechos, apartados: [{ titulo: 'La Constitución', parrafos: [{ texto, hechos }] }], nosabe: [] });

// ---------- comprueba en estudio: los años cuentan ----------
const estudio = Object.assign(E.nuevoProyecto({ titulo: 'Tema 7: las Cortes de Cádiz', modo: 'estudiar' }), { hechos: [
  { id: 'H1', enunciado: 'Las Cortes de Cádiz promulgaron la Constitución el 19 de marzo de 1812', corto: 'La Pepa', fecha: '1812-03-19', estado: 'confirmado', fuentes: [F] },
  { id: 'H2', enunciado: 'Las Cortes se reunieron por primera vez en la Isla de León', fecha: '1810-09-24', estado: 'confirmado', fuentes: [F] }
] });
let c = C.comprueba(estudio, rel('La Constitución se promulgó en 1810.', ['H1']));
ok(!c.ok && c.problemas.some(p => p.tipo === 'cifra' && /1810/.test(p.texto)), 'estudio: «se promulgó en 1810», apoyado en el hecho de 1812, da un problema');
ok(C.comprueba(estudio, rel('La Constitución se promulgó el 19 de marzo de 1812.', ['H1'])).ok, 'estudio: con el año bueno pasa (y el día sale de la fecha del hecho)');
ok(C.comprueba(estudio, rel('Las Cortes se reunieron en 1810 en la Isla de León.', ['H2'])).ok, 'estudio: el año puede venir de la fecha del hecho');
const euro = m => ({ modo: m, hechos: [{ id: 'H1', enunciado: 'Los billetes y monedas de euro empezaron a circular en España el 1 de enero de 2002', fecha: '2002-01-01', estado: 'confirmado', fuentes: [F] }] });
ok(C.comprueba(euro('informarme'), rel('El euro empezó a circular el 1 de enero de 2001.', ['H1'])).ok && !C.comprueba(euro('estudiar'), rel('El euro empezó a circular el 1 de enero de 2001.', ['H1'])).ok, 'en informarme todo sigue igual (los años de 1900 a 2100 no cuentan); en estudio, sí');

// ---------- el aviso de lo pendiente ----------
const conVence = Object.assign(E.nuevoProyecto({ titulo: 'El euríbor' }), { hechos: [
  { id: 'H1', enunciado: 'El BCE decide los tipos de interés en su reunión del 21 de enero', fecha: '2027-01-21', vence: '2027-01-21', estado: 'confirmado', fuentes: [F] },
  { id: 'H2', enunciado: 'El BCE mantuvo los tipos en su reunión de octubre', fecha: '2026-10-30', vence: '2026-10-30', estado: 'confirmado', fuentes: [F] }
] });
const n = t => ({ titular: 'El BCE', entradilla: '', seleccion: ['H1', 'H2'], apartados: [{ titulo: 'Tipos', parrafos: [{ texto: t, hechos: ['H1'] }, { texto: 'En octubre los mantuvo.', hechos: ['H2'] }] }], nosabe: [] });
c = C.comprueba(conVence, n('El BCE decidió los tipos el 21 de enero.'), { hoy: HOY });
ok(c.ok && c.avisos.some(a => a.tipo === 'pendiente' && /H1/.test(a.texto)), 'un hecho con «vence» futuro contado como pasado: aviso (no problema)');
ok(!C.comprueba(conVence, n('Está previsto que el BCE decida los tipos el 21 de enero.'), { hoy: HOY }).avisos.some(a => a.tipo === 'pendiente'), 'si dice que está previsto, no hay aviso; y un «vence» pasado (H2) nunca avisa');

// ---------- redacta ----------
const p = Object.assign(E.nuevoProyecto({ id: 'r', titulo: 'Tema 7: las Cortes de Cádiz', modo: 'estudiar' }), { hechos: estudio.hechos.concat([{ id: 'H3', enunciado: 'Un dato superado', estado: 'superado', fuentes: [F] }]), voces: [{ id: 'V1', quien: 'Un historiador', dice: 'fue la primera constitución liberal española', sobre: 'H1' }], hilos: [{ id: 'L1', pregunta: '¿Cuánto duró en vigor?', estado: 'abierto' }] });
const copia = JSON.stringify(p);
ok((await C.redacta(p, { forma: 'apuntes' }, {})).error === 'sin IA', 'sin o.llama: { error: "sin IA" }');
const MAL = { titular: 'La Pepa', entradilla: '', apartados: [{ titulo: 'La Constitución', parrafos: [{ texto: 'Se promulgó en 1810.', hechos: ['H1'] }] }], nosabe: [] };
const BIEN = { titular: 'La Pepa', entradilla: 'La primera constitución de Cádiz.', apartados: [{ titulo: 'La Constitución', parrafos: [{ texto: 'Las Cortes la promulgaron el <b>19 de marzo de 1812</b>.', hechos: ['H1'] }, { texto: 'Se habían reunido en 1810 en la Isla de León.', hechos: ['H2'] }] }], nosabe: ['¿Cuánto duró en vigor?'] };
const cuerpos = [];
const llamaCon = (...js) => async cu => { cuerpos.push(cu); return respuesta(js[Math.min(cuerpos.length - 1, js.length - 1)]); };
let r = await C.redacta(p, { forma: 'apuntes' }, { llama: llamaCon(MAL, BIEN), hoy: HOY });
ok(r.intentos === 2 && r.comprobacion.ok && r.obra.id === 'O1' && r.proyecto.obras.length === 1, 'primer intento con un año inventado; el segundo, con los problemas delante, pasa');
ok(/1810/.test(cuerpos[1].messages[2].content) && cuerpos[1].messages[1].role === 'assistant' && !cuerpos[0].tools, 'el segundo intento lleva los problemas; ninguno busca');
ok(!/H3/.test(cuerpos[0].messages[0].content) && /historiador/.test(cuerpos[0].messages[0].content) && /Cuánto duró/.test(cuerpos[0].messages[0].content), 'la IA recibe solo los hechos vivos elegidos, sus voces y lo que no se sabe');
ok(r.obra.tipo === 'relato' && r.obra.forma === 'apuntes' && JSON.stringify(r.obra.seleccion) === '["H1","H2"]' && !/<b>/.test(r.obra.apartados[0].parrafos[0].texto) && r.obra.fuentes.length === 1 && r.obra.publicada === null && r.obra.comprobacion.cuando, 'la obra: relato, selección, sin etiquetas, con sus fuentes y sin publicar');
cuerpos.length = 0;
r = await C.redacta(p, { forma: 'noticia', seleccion: ['H1'] }, { llama: llamaCon(MAL), hoy: HOY });
ok(r.intentos === 2 && !r.comprobacion.ok && r.comprobacion.problemas.length && r.obra.publicada === null, 'si falla dos veces, la obra se entrega con los problemas a la vista y sin publicar');
ok(JSON.stringify(p) === copia, 'redacta no muta el proyecto que recibe');
ok((await C.redacta(p, { forma: 'campo' }, { llama: llamaCon(BIEN) })).error && (await C.redacta(p, { forma: 'noticia', seleccion: ['H3'] }, { llama: llamaCon(BIEN) })).error, 'una lámina no se redacta; con solo hechos superados, error claro');

// una obra empezada (los epígrafes del desgranado) se llena respetando sus apartados
const empezada = Object.assign({}, p, { obras: [{ id: 'O1', tipo: 'relato', forma: 'apuntes', titular: 'Tema 7', seleccion: [], apartados: [{ titulo: 'La Constitución', parrafos: [] }, { titulo: 'El regreso de Fernando VII', parrafos: [] }], nosabe: [], comprobacion: null, publicada: null }] });
cuerpos.length = 0;
r = await C.redacta(empezada, { obra: 'O1' }, { llama: llamaCon(BIEN), hoy: HOY });
ok(r.obra.id === 'O1' && r.proyecto.obras.length === 1 && r.obra.apartados.map(a => a.titulo).join('|') === 'La Constitución|El regreso de Fernando VII' && r.obra.apartados[1].parrafos.length === 0, 'la obra empezada se llena: mismo id, mismos epígrafes, y el que no se llena queda vacío a la vista');
ok(r.comprobacion.ok && /«La Constitución», «El regreso de Fernando VII»/.test(cuerpos[0].messages[0].content), 'la IA recibe los epígrafes y la guarda no cuenta como fallo el epígrafe aún vacío');

console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
