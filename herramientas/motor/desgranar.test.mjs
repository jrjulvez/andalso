// Prueba de motor/desgranar.js con la IA simulada (los recorridos de 05 § 2). Uso: node herramientas/motor/desgranar.test.mjs
import { createRequire } from 'module';
import { RECORRIDOS, respuesta } from './datos/recorridos.mjs';
const require = createRequire(import.meta.url);
const D = require('../../motor/desgranar.js');
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };
const HOY = '2026-12-05', R = id => RECORRIDOS.find(r => r.id === id);
const corre = async (id, extra) => { const r = R(id); let cuerpo; const sep = await D.desgranar(Object.assign({ tipo: r.tipo }, r.comienzo, extra), { hoy: HOY, modo: r.modo, llama: async c => { cuerpo = c; return respuesta(r.ia); } }); return { sep, cuerpo }; };

ok((await D.desgranar({ texto: 'El café' }, {})).error === 'sin IA', 'sin o.llama: { error: "sin IA" }');
// la pregunta: la premisa, separada
const { sep: p, cuerpo: cp } = await corre('pregunta');
ok(cp.tools[0].type === 'web_search_20260209' && cp.tools[0].allowed_domains.includes('seg-social.es'), 'la misma llamada que separar: búsqueda en dominios fiables');
ok(p.premisa && p.premisa.veredicto === 'a medias' && p.premisa.literal && p.grano[0].de[0] === 'p1', 'la premisa de la pregunta, con su veredicto, localizada en el texto y con su hecho');
ok(p.paja.length === 1 && p.paja[0].id === 'p1', 'una premisa «a medias» va a la paja');
ok(p.grano.every(h => h.fuentes.length) && !p.grano.some(h => /20 %/.test(h.enunciado)) && p.descartados.some(d => /sin fuente/.test(d.por)), 'un hecho sin fuente no entra: se aparta con su porqué');
ok(p.grano.find(h => h.corto === 'IPC definitivo').vence === '2026-12-15', 'lo pendiente lleva su fecha («vence»)');
ok(p.obra && p.obra.tipo === 'relato' && p.obra.forma === 'noticia', 'una pregunta deja empezada una respuesta corta (relato)');
ok(Array.isArray(p.afirmaciones) && p.grano && p.dicho && p.hilos && p.entrada.huella && p.coste.usd > 0, 'la misma forma que separar (Separacion), con huella y coste');
// el tema de estudio: epígrafes de la persona, voces como contenido, años como datos
const { sep: e, cuerpo: ce } = await corre('estudio');
ok(/ESTUDIAR/.test(ce.system) && /voces/.test(ce.system), 'en estudio, las instrucciones lo dicen');
ok(e.obra.forma === 'apuntes' && e.obra.apartados.map(a => a.titulo).join('|') === 'Antecedentes|Las Cortes|La Constitución y sus principios|Vigencia y legado' && e.obra.apartados.every(a => !a.parrafos.length), 'los epígrafes del índice son apartados vacíos (y mandan sobre los de la IA)');
ok(e.dicho.length === 2 && e.paja.length === 0, 'en estudio, lo dicho es contenido (voces) y nada va a la paja');
ok(e.grano.length === 6 && e.grano.find(h => h.corto === 'Promulgación de la Pepa').fecha === '1812-03-19', 'seis hechos con fecha; el que no tiene fuente, fuera');
ok(e.piezas.some(z => z.nombre === 'Isla de León' && z.lugar) && e.piezas.some(z => z.nombre === 'Rafael del Riego'), 'las piezas, también las que nombran los hechos');
// el plan: días sin sitios, y lo que cambia solo con fuente reciente
const { sep: pl } = await corre('plan', { fechas: { desde: '2026-12-20', hasta: '2027-01-06' } });
ok(pl.obra.tipo === 'lamina' && pl.obra.forma === 'dias' && pl.obra.fondo.desde === '2026-12-20' && pl.obra.fondo.hasta === '2027-01-06' && pl.obra.sitios.length === 0, 'un plan deja los días (fondo.desde y hasta) sin sitios');
ok(!pl.grano.some(h => /Belén/.test(h.enunciado)) && pl.descartados.some(d => /cambia/.test(d.por)), 'un horario con fuente de 2024 no entra como hecho');
ok(pl.grano.find(h => h.corto === 'Mercado de la Plaza Mayor').estado === 'confirmado', 'esmadrid.com cuenta como fuente oficial');
// un partido: once puestos sin pieza
const part = D.obraEmpezada('campo', { equipo: 'Real Madrid' }, [], {}, 'Mi once');
ok(part.sitios.length === 11 && part.sitios.every(s => !s.pieza && !s.hecho && !s.tuyo) && part.fondo.equipo === 'Real Madrid', 'un once: once puestos sin pieza');
ok(D.epigrafesDe('Tema 3. Índice: la guerra, las juntas y las Cortes').length === 3 && D.epigrafesDe('El café').length === 0, 'epígrafes de un índice en una línea; sin índice, ninguno');
console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
