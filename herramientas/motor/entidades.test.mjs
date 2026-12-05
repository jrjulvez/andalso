// Prueba de motor/entidades.js (tercera vuelta, 11c): equipos, instituciones y lugares que se parecen, sin IA real ni red.
// El partido sale de lo que trajo Haiku de verdad en el banco del 05-12 (docs/banco/empezar-2v-haiku.json): el Athletic–Real Madrid
// del 6 de diciembre colado como si fuera el derbi.
// Uso: node herramientas/motor/entidades.test.mjs
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const EN = require('../../motor/entidades.js'), E = require('../../motor/empezar.js'), D = require('../../motor/desgranar.js'), S = require('../../motor/separar.js');
let fallos = 0;
const ok = (c, msg) => { console.log((c ? 'OK   ' : 'FALLO ') + msg); if (!c) fallos++; };
const HOY = '2026-12-05';

// ---------- detectar ----------
const d = t => EN.detecta(t).join(',');
ok(d('Real Madrid - Atlético de Madrid de esta jornada') === 'atletico-madrid,real-madrid' && d('El Athletic Club juega en San Mamés') === 'athletic' && d('el Atlético de Bilbao de los años 80') === 'athletic' && d('el Atleti') === 'atletico-madrid', 'equipos: Atlético de Madrid y Athletic Club no se mezclan (ni con «Atlético de Bilbao» ni con «Atleti»)');
ok(d('Inter Miami contra el Inter de Milán') === 'inter-miami,inter-milan' && d('Santiago Bernabéu') === '' && d('la Real Sociedad') === 'real-sociedad' && d('un rayo cayó en la sierra') === '', 'las formas concretas van antes; «Santiago Bernabéu» no es Santiago y un rayo no es el Rayo');
ok(EN.POR_ID.get('athletic').c.includes('atletico-madrid') && EN.POR_ID.get('atletico-madrid').c.includes('athletic') && EN.POR_ID.get('tribunal-supremo').c.includes('tribunal-constitucional'), 'los pares confundibles van en los dos sentidos');

// ---------- el partido: los dos equipos y la competición ----------
const ctx = EN.contexto('Real Madrid - Atlético de Madrid de esta jornada', 'partido', HOY);
const por = t => EN.comprueba({ enunciado: t }, ctx).por;
ok(/confunde Atlético de Madrid con Athletic Club/.test(por('El Athletic Club juega contra el Real Madrid el domingo 6 de diciembre a las 16:15 h en San Mamés por la jornada 15 de LaLiga.')), 'el fallo del banco: el Athletic–Real Madrid del 6 de diciembre se descarta (confunde Atlético con Athletic)');
ok(/es otro partido/.test(por('El Real Madrid juega el domingo contra el Getafe a las 21:00.')) && !por('El primer derbi de la temporada entre Atlético de Madrid y Real Madrid fue en la jornada 7 en el Metropolitano.'), 'un partido por jugar de uno solo de los dos es otro partido; el derbi con los dos equipos vale');
ok(!por('El Atlético de Madrid ganó 2-0 al Betis en la jornada 15.') && !por('El Real Madrid venció a la Real Sociedad el 2 de diciembre.') && !por('José Mourinho es el entrenador del Real Madrid.'), 'un resultado de antes de uno de los dos (cómo llega) y lo que no es un partido se quedan');
const liga = EN.contexto('Real Madrid - Atlético de Madrid de Liga', 'partido', HOY);
ok(/otra competición/.test(EN.comprueba({ enunciado: 'El Real Madrid y el Atlético de Madrid se enfrentan en la Champions el 10 de marzo.' }, liga).por) && EN.comprueba({ enunciado: 'El Real Madrid recibe al Atlético de Madrid en la jornada 16 de LaLiga.' }, liga).ok, 'si la entrada dice la competición, el mismo cruce de otra competición no vale');
ok(/Atlético de Madrid» \(no es «Athletic Club»\)/.test(EN.instrucciones('Real Madrid - Atlético de Madrid de esta jornada', 'partido')) && /nombre completo/.test(EN.instrucciones('Real Madrid - Atlético de Madrid', 'partido')) && EN.instrucciones('El café') === '', 'lo que se le pide a la IA: el nombre completo y con qué no confundirlo (nada si no hay entidades)');

// ---------- instituciones y lugares ----------
ok(/confunde Tribunal Supremo con Tribunal Constitucional/.test(EN.comprueba({ enunciado: 'El Constitucional avaló la ley.' }, EN.contexto('El Tribunal Supremo y la amnistía')).por) && EN.comprueba({ enunciado: 'El Supremo recurrió al Constitucional.' }, EN.contexto('El Tribunal Supremo y la amnistía')).ok, 'instituciones: el Constitucional en vez del Supremo se descarta; si nombra los dos, vale');
const cor = EN.contexto('Qué ver en Córdoba en un fin de semana');
ok(!EN.comprueba({ enunciado: 'La Manzana Jesuítica de Córdoba es Patrimonio de la Humanidad.', lugar: { nombre: 'Córdoba', lat: -31.42, lon: -64.18 } }, cor).ok && EN.comprueba({ enunciado: 'La Mezquita de Córdoba recibió 2 millones de visitas.', lugar: { nombre: 'Córdoba', lat: 37.88, lon: -4.78 } }, cor).ok, 'lugares homónimos: la Córdoba de Argentina se reconoce por sus coordenadas');

// ---------- lo deportivo que cambia, con una sola fuente y sin verificar, no puede ser el dato bueno ----------
ok(EN.provisional({ enunciado: 'El Real Madrid juega el domingo a las 16:15.', cambia: true, estado: 'una fuente', verificada: null }, ctx) && !EN.provisional({ enunciado: 'El Real Madrid juega el domingo a las 16:15.', cambia: true, estado: 'confirmado' }, ctx) && !EN.provisional({ enunciado: 'El Real Madrid juega el domingo a las 16:15.', cambia: true, estado: 'una fuente', verificada: true }, ctx) && !EN.provisional({ enunciado: 'El euríbor sube', cambia: true, estado: 'una fuente' }, EN.contexto('El euríbor')), 'provisional: deportivo, de lo que cambia, una sola fuente y sin verificar; si está confirmado o verificado, no; fuera de deportes, no');

// ---------- el partido del banco, de punta a punta (desgranar con la IA simulada con lo que trajo Haiku) ----------
const RM = u => ({ medio: 'Real Madrid', url: 'https://www.realmadrid.com/es-ES/noticias/futbol/primer-equipo/' + u, fecha: '2026-12-04' });
const IA = { titulo: 'Real Madrid - Atlético de Madrid esta jornada', de_que_va: 'El derbi madrileño de esta jornada.', premisa: null, hechos: [
  { enunciado: 'El Athletic Club juega contra el Real Madrid el domingo 6 de diciembre a las 16:15 h en San Mamés por la jornada 15 de LaLiga.', corto: 'Athletic–Real Madrid', cifra: { valor: 16, unidad: 'hora' }, fecha: '2026-12-06', vence: '2026-12-06', pendiente: 'Se juega el partido el 6 de diciembre', cambia: true, fuentes: [RM('actualidad/horarios-de-la-15a-jornada-de-liga-04-12-2026')], piezas: ['Real Madrid', 'Athletic Club'] },
  { enunciado: 'El Real Madrid venció a la Real Sociedad en el partido adelantado de la jornada 23 de Liga el 2 de diciembre.', corto: 'Victoria ante la Real Sociedad', fecha: '2026-12-02', cambia: true, fuentes: [RM('actualidad/real-sociedad-02-12-2026')], piezas: ['Real Madrid'] },
  { enunciado: 'José Mourinho es el entrenador del Real Madrid en la temporada 2026/2027.', corto: 'Mourinho, entrenador', fecha: '2026', cambia: true, fuentes: [RM('actualidad/los-seis-partidos-de-diciembre-29-11-2026')], piezas: ['Real Madrid'] },
  { enunciado: 'El primer derbi de la temporada 2026/2027 entre Atlético de Madrid y Real Madrid fue en la jornada 7 el 20 de septiembre en el Metropolitano.', corto: 'Primer derbi de la temporada', cifra: { valor: 7, unidad: 'jornada' }, fecha: '2026-09-20', fuentes: [{ medio: 'elDiario.es', url: 'https://www.eldiario.es/spin/deportes/derbi-atletico-real-madrid.html', fecha: '2026-09-19' }], piezas: ['Real Madrid', 'Atlético de Madrid'] },
  { enunciado: 'Rodrygo y Asencio continúan con su recuperación; Konaté se ejercitó en solitario en el entrenamiento del 4 de diciembre.', corto: 'Lesionados', fecha: '2026-12-04', vence: '2026-12-06', pendiente: 'Quién llega al partido del domingo', cambia: true, fuentes: [RM('entrenamientos/el-equipo-se-esta-entrenando-04-12-2026')], piezas: ['Real Madrid'] }],
  voces: [], piezas: [{ nombre: 'Real Madrid', tipo: 'equipo' }, { nombre: 'Atlético de Madrid', tipo: 'equipo' }, { nombre: 'Athletic Club', tipo: 'equipo' }, { nombre: 'San Mamés', tipo: 'lugar' }], obra: { forma: 'campo', equipo: 'Real Madrid' }, also: null,
  hilos: ['Cómo llega el Atlético de Madrid al derbi', 'Quién arbitra el derbi'] };
let pedido = '';
const llama = async c => { pedido = JSON.stringify(c.messages); return { model: 'claude-haiku-5-5', content: [{ type: 'text', text: '<json>' + JSON.stringify(IA) + '</json>' }], usage: { input_tokens: 9000, output_tokens: 1800 } }; };
const r = await E.empezar(null, { texto: 'Real Madrid - Atlético de Madrid de esta jornada' }, { hoy: HOY, llama, maxArbitrajes: 0 });
const hs = r.proyecto.hechos;
ok(!hs.some(h => /Athletic/.test(h.enunciado)) && hs.some(h => /primer derbi/.test(h.enunciado)) && hs.some(h => /Mourinho/.test(h.enunciado)), `el Athletic–Real Madrid sale del grano; el derbi de la primera vuelta y el entrenador se quedan (${hs.length} hechos)`);
ok(!r.proyecto.piezas.some(z => /Athletic/.test(z.nombre)), 'tampoco queda el Athletic Club como pieza');
ok(!r.opciones.some(o => /6 de diciembre|San Mamés|Athletic/.test(o.texto)), `ninguna opción del partido equivocado (${r.opciones.map(o => o.texto).join(' · ')})`);
const lesion = hs.find(h => /Konaté/.test(h.enunciado));
ok(lesion && lesion.provisional === true && !lesion.vence && hs.filter(h => h.provisional).every(h => h.estado !== 'confirmado' && h.verificada !== true), 'lo que cambia con una sola fuente y sin verificar queda provisional y sin día de pendiente: no puede ser el dato bueno');
ok(/«Atlético de Madrid» \(no es «Athletic Club»\)/.test(pedido) && /ESTE partido/.test(pedido), 'la IA recibe el nombre completo, con qué no confundirlo y que el partido tiene que ser este');
const sep = D.normaliza(IA, { texto: 'Real Madrid - Atlético de Madrid de esta jornada', tipo: 'partido' }, { hoy: HOY });
ok(sep.descartados.some(x => /Athletic/.test(x.enunciado) && /confunde Atlético de Madrid con Athletic Club/.test(x.por)), 'en desgranar, lo descartado dice por qué: «otra entidad: confunde Atlético de Madrid con Athletic Club»');
// en la nota de una galerada: lo deportivo provisional no se da como dato bueno
const fich = { tipo: 'mensaje', original: 'El Madrid recompra a Nico Paz por 9 millones', de_que_va: 'Un rumor de fichaje.', afirmaciones: [{ texto: 'El Madrid recompra a Nico Paz por 9 millones', clase: 'hecho', veredicto: 'a medias', porque: 'Tiene opción de recompra, no la ha ejercido.', fuentes: [{ medio: 'AS', url: 'https://as.com/futbol/nico-paz-recompra.html', fecha: '2026-12-03' }], hecho: { enunciado: 'El Real Madrid tiene una opción de recompra sobre Nico Paz de 9 millones, sin ejercer.', corto: 'Recompra de Nico Paz', cifra: { valor: 9, unidad: 'millones de euros' }, fecha: '2026-12', cambia: true } }], also: {}, hilos: [] };
const rf = await E.empezar(null, { texto: 'El Madrid recompra a Nico Paz por 9 millones' }, { hoy: HOY, maxArbitrajes: 0, llama: async () => ({ content: [{ type: 'text', text: '<json>' + JSON.stringify(fich) + '</json>' }], usage: {} }) });
ok(/está por comprobar: cambia a menudo y no hay dos fuentes/.test(E.nota(rf.proyecto, rf.entrada.id).texto), `un fichaje con una sola fuente y sin verificar: la nota no lo da como dato bueno («${E.nota(rf.proyecto, rf.entrada.id).texto}»)`);

console.log(fallos ? `\n${fallos} fallos` : '\nTodo bien');
process.exit(fallos ? 1 : 0);
