// Escribe los dos ejemplos de las láminas (encargo 10), con los recorridos § 2.3 y § 2.6 de docs/presentacion/05-PRODUCTO.md:
//   app/datos/ejemplo-campo.json  · el fichaje de Nico Paz y tu once del Madrid 2027-2028 (forma 'campo')
//   app/datos/ejemplo-dias.json   · la Navidad en Madrid con niños, del 20 de diciembre al 6 de enero (forma 'dias')
// Sin IA. Solo hechos que trae 05-PRODUCTO, con sus fuentes (comprobados por el equipo a 05-12-2026). El estado de cada hecho
// lo da el motor a partir de sus fuentes (separar.estadoFuentes), como en la app; «en disputa» es el de la memoria.
// Lo que no tiene fuente va como pieza o sitio «sin comprobar», o como nota tuya. Uso: node herramientas/laminas/ejemplos.mjs
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire(import.meta.url);
const S = require('../../motor/separar.js');
const HOY = '2026-12-05T12:00:00.000Z';
const F = (medio, url, fecha = '') => ({ medio, url, fecha, tipo: S.tipoFuente(url, medio) });

function hecho(id, enunciado, corto, fuentes, x = {}) {
  const sobre = enunciado;
  const fs_ = fuentes.map(f => Object.assign({}, f, { tipo: S.tipoFuente(f.url, sobre) }));
  const h = Object.assign({
    id, enunciado, corto, cifra: null, fecha: '', lugar: null,
    estado: S.estadoFuentes(fs_, sobre), vence: '', cambia: false, comprobado: HOY, verificada: null,
    huella: '', piezas: [], fuentes: fs_, vistas: [{ entrada: 'E1', afirmaciones: [], corrige: false }],
    origen: 'desgranar', desmiente: 0, also: false, creado: HOY, actualizado: HOY
  }, x);
  h.huella = S.huellaHecho(h.enunciado, h.cifra, h.fecha);
  return h;
}
const envuelve = (nota, tema) => ({ nota, tema });
const escribe = (nombre, j) => { fs.writeFileSync(new URL('../../app/datos/' + nombre, import.meta.url), JSON.stringify(j, null, 1) + '\n'); console.log('escrito app/datos/' + nombre, '·', j.tema.hechos.map(h => h.id + ' ' + h.estado).join(', ')); };

// ---------------------------------------------------------------------------------------------------------------
// 1 · El fichaje: Nico Paz (05-PRODUCTO § 2.3)
// ---------------------------------------------------------------------------------------------------------------
{
  const RM = F('Real Madrid', 'https://www.realmadrid.com/en-US/news/club/announcements/comunicado-oficial-nico-paz-29-06-2026', '2026-06-29');
  const GOAL = F('Goal', 'https://www.goal.com/en-us/lists/como-confirm-nico-paz-stay-real-madrid-retain-buy-back-option-argentina/blt4057d1531a96dc57');
  const ESP = F('El Español', 'https://www.elespanol.com/deportes/futbol/20260626/real-madrid-vende-nico-paz-millones-asegura-clausula-recompra/1003744301438_0.html', '2026-06-26');
  const ESD = F('esdiario', 'https://www.esdiario.com/deportes/260629/191907/real-madrid-confirma-venta-nico-paz-peticion-propio-jugador.html', '2026-06-29');
  const BEIN = F('beIN Sports', 'https://www.beinsports.com/en-us/soccer/la-liga/articles/how-much-would-it-cost-real-madrid-to-bring-nico-paz-back-2026-11-20', '2026-11-20');
  const BLOOM = F('Bloomberg Línea', 'https://www.bloomberglinea.com/linea-deportiva/el-contrato-y-el-salario-con-los-que-nico-paz-regresaria-al-real-madrid/');
  const AMB = F('Ámbito', 'https://www.ambito.com/deportes/real-madrid-ejecuta-la-clausula-compra-nico-paz-y-volvera-al-club-luego-del-mundial-2026-n6271011');

  const hechos = [
    hecho('H1', 'El Real Madrid anunció el 29 de junio de 2026 que, a petición del jugador, Nico Paz seguirá en el Como la temporada 2026-2027, y que el club conserva una opción unilateral de recompra para la 2027-2028.', 'Opción de recompra', [RM, GOAL, ESD], { fecha: '2026-06-29', cambia: true, piezas: ['Z1', 'Z2', 'Z3'], origen: 'separar' }),
    hecho('H2', 'El Real Madrid vendió a Nico Paz al Como y se guardó la vuelta con una cláusula de recompra: no está cedido.', 'Vendido, no cedido', [ESP, ESD], { fecha: '2026-06', cambia: true, piezas: ['Z1', 'Z2', 'Z3'] }),
    hecho('H3', 'El Como pagó 60 millones de euros por el 50 % de Nico Paz que aún tenía el Real Madrid.', 'Lo que pagó el Como', [BLOOM], { cifra: { valor: 60, unidad: 'millones de €' }, piezas: ['Z1', 'Z3'] }),
    hecho('H4', 'El precio de la recompra de Nico Paz rondaría los 80 millones de euros, según varios medios, sin confirmación del club.', 'Precio de la recompra', [BEIN], { cifra: { valor: 80, unidad: 'millones de €' }, cambia: true, fecha: '2026-11-20', piezas: ['Z1'] }),
    hecho('H5', 'La opción de recompra de Nico Paz se podría activar del 1 al 15 de julio de 2027.', 'La ventana de julio', [BLOOM], { fecha: '2027-07', vence: '2027-07-01', cambia: true, piezas: ['Z1', 'Z2'] }),
    hecho('H6', 'El Real Madrid ejecutó la cláusula de compra de Nico Paz y el jugador volverá al club después del Mundial de 2026.', 'Cláusula ejecutada, según Ámbito', [AMB], { estado: 'en disputa', cambia: true, desmiente: 1, piezas: ['Z1', 'Z2'] })
  ];
  hechos[5].huella = S.huellaHecho(hechos[5].enunciado, null, '');
  const tema = {
    id: 'ejemplo-campo', nucleo: 2, ejemplo: true, titulo: 'Nico Paz y tu once del Madrid', modo: 'informarme', para: '', cerrado: false, forma: 'campo',
    creado: HOY, actualizado: HOY, mod: Date.parse(HOY), n: 6,
    entradas: [{
      id: 'E1', cuando: HOY, de: 'escrito', url: '', titulo: '', medio: '', tipo: 'fichaje', puerta: 'separar',
      original: 'Nico Paz vuelve al Madrid el verano que viene', lectura: '',
      de_que_va: 'Lo que se oye de la vuelta de Nico Paz al Real Madrid.',
      estado: { etiqueta: 'a medias', explicacion: 'Una que es así a medias. El Madrid conserva una opción de recompra para la 2027-2028; que vaya a usarla no lo dice nadie con fuente.' },
      afirmaciones: [{ id: 'a1', texto: 'Nico Paz vuelve al Madrid el verano que viene', pos: [0, 45], literal: true, clase: 'predicción', veredicto: 'a medias', porque: 'El Madrid conserva una opción de recompra para la 2027-2028 (comunicado del 29-06-2026); que vaya a usarla no lo dice nadie con fuente.', quien: '', fuentes: [RM], hecho: 'H1', nota: '' }],
      premisa: null, huella: S.huellaEntrada({ texto: 'Nico Paz vuelve al Madrid el verano que viene' }), coste: null
    }],
    hechos,
    voces: [
      { id: 'V1', quien: 'Real Madrid (comunicado oficial)', dice: 'Nico Paz seguirá en el Como la temporada 2026-2027, a petición del jugador; el club conserva una opción de recompra para la 2027-2028.', sobre: 'H1', entrada: 'E1', fuente: RM },
      { id: 'V2', quien: 'Ámbito', dice: 'El Real Madrid ejecuta la cláusula de compra de Nico Paz y volverá al club luego del Mundial 2026.', sobre: 'H6', entrada: 'E1', fuente: AMB }
    ],
    paja: [],
    relaciones: [
      { id: 'R1', de: 'H1', a: 'H6', tipo: 'contradice', porque: 'El comunicado del club habla de una opción de recompra, no de una compra ya hecha.', sostiene: 'fuente', fuentes: [RM] },
      { id: 'R2', de: 'H2', a: 'H1', tipo: 'explica', porque: 'Al venderlo, el club se guardó la vuelta: de ahí la opción de recompra.', sostiene: 'fuente', fuentes: [ESP] },
      { id: 'R3', de: 'H5', a: 'H1', tipo: 'amplia', porque: 'La ventana de julio es cuándo se podría usar la opción.', sostiene: 'fuente', fuentes: [BLOOM] },
      { id: 'R4', de: 'H3', a: 'H2', tipo: 'amplia', porque: 'Lo que pagó el Como en la venta.', sostiene: 'fuente', fuentes: [BLOOM] },
      { id: 'R5', de: 'H4', a: 'H1', tipo: 'amplia', porque: 'Lo que costaría usar la opción.', sostiene: 'fuente', fuentes: [BEIN] }
    ],
    hilos: [
      { id: 'L1', pregunta: '¿Cuánto costaría de verdad la recompra de Nico Paz?', desde: 'H4', estado: 'abierto', resultado: null },
      { id: 'L2', pregunta: '¿En qué puesto jugaría Nico Paz en el Madrid?', desde: 'H1', estado: 'abierto', resultado: null }
    ],
    piezas: [
      { id: 'Z1', nombre: 'Nico Paz', corto: 'Nico Paz', tipo: 'persona publica', hechos: ['H1', 'H2', 'H3', 'H4', 'H5', 'H6'], lugar: null, ahora: { en: 'Como', desde: '', hecho: 'H1', dice: 'el Madrid conserva una opción de recompra' }, horario: null, origen: 'motor' },
      { id: 'Z2', nombre: 'Real Madrid', corto: 'Real Madrid', tipo: 'equipo', hechos: ['H1', 'H2', 'H5'], lugar: null, ahora: null, horario: null, origen: 'motor' },
      { id: 'Z3', nombre: 'Como', corto: 'Como', tipo: 'equipo', hechos: ['H1', 'H3'], lugar: null, ahora: null, horario: null, origen: 'motor' }
    ],
    notas: [{ id: 'N1', texto: 'Le veo de mediapunta, detrás del nueve.', sobre: 'Z1', cuando: HOY }],
    obras: [{
      id: 'O1', tipo: 'lamina', forma: 'campo', titular: 'Mi once del Madrid 2027-2028', creado: HOY, actualizado: HOY,
      fondo: { tipo: 'campo', equipo: 'Real Madrid', temporada: '2027-2028', dibujo: '4-2-3-1' },
      // 4-2-3-1. x de 0 (banda izquierda) a 100; y de 0 (portería rival, arriba) a 100 (la propia)
      sitios: [
        { id: 'S1', puesto: 'POR', pieza: '', hecho: '', texto: '', x: 50, y: 91, tuyo: false },
        { id: 'S2', puesto: 'LD', pieza: '', hecho: '', texto: '', x: 85, y: 71, tuyo: false }, // vacío: de ningún otro jugador hay un hecho con fuente (revisión de la fase 3, arreglo 5)
        { id: 'S3', puesto: 'DFC', pieza: '', hecho: '', texto: '', x: 62, y: 77, tuyo: false },
        { id: 'S4', puesto: 'DFC', pieza: '', hecho: '', texto: '', x: 38, y: 77, tuyo: false },
        { id: 'S5', puesto: 'LI', pieza: '', hecho: '', texto: '', x: 15, y: 71, tuyo: false },
        { id: 'S6', puesto: 'MC', pieza: '', hecho: '', texto: '', x: 62, y: 57, tuyo: false },
        { id: 'S7', puesto: 'MC', pieza: '', hecho: '', texto: '', x: 38, y: 57, tuyo: false },
        { id: 'S8', puesto: 'ED', pieza: '', hecho: '', texto: '', x: 83, y: 36, tuyo: false },
        { id: 'S9', puesto: 'MP', pieza: 'Z1', hecho: '', texto: '', x: 50, y: 38, tuyo: false },
        { id: 'S10', puesto: 'EI', pieza: '', hecho: '', texto: '', x: 17, y: 36, tuyo: false },
        { id: 'S11', puesto: 'DC', pieza: '', hecho: '', texto: 'Un nueve que fichar', x: 50, y: 17, tuyo: true }
      ],
      comprobacion: null, publicada: null
    }]
  };
  escribe('ejemplo-campo.json', envuelve(
    'DATOS DE DESARROLLO, núcleo 2. El recorrido del fichaje de 05-PRODUCTO § 2.3, con sus fuentes (comprobadas por el equipo a 05-12-2026); el estado de cada hecho lo da el motor por sus fuentes. '
    + 'El once lo pone la persona: Nico Paz de mediapunta (el motor avisa de que hoy juega en el Como y de que el Madrid conserva una opción de recompra); «Un nueve que fichar» es suyo, en verde. El resto de puestos, vacíos: de ningún otro jugador hay un hecho con fuente en 05-PRODUCTO, y no se pone un nombre del que no se sabe nada (revisión de la fase 3, arreglo 5). '
    + 'Ningún dato de otros jugadores: lo que no está en 05-PRODUCTO no se pone. Generado con herramientas/laminas/ejemplos.mjs.', tema));
}

// ---------------------------------------------------------------------------------------------------------------
// 2 · El plan: la Navidad con niños en Madrid (05-PRODUCTO § 2.6)
// ---------------------------------------------------------------------------------------------------------------
{
  const LUCES = F('esmadrid.com', 'https://www.esmadrid.com/agenda/navidadmadrid/luces-navidad-madrid');
  const TOC = F('Time Out', 'https://www.timeout.es/madrid/es/noticias/arranca-cortylandia-2026-el-espectaculo-familiar-que-marca-la-navidad-en-el-centro-de-madrid-fechas-y-horarios-del-plan-imprescindible-con-ninos-111826');
  const TOL = F('Time Out', 'https://www.timeout.es/madrid/es/noticias/luces-de-navidad-2026-en-madrid-fechas-horarios-mapa-novedades-y-todo-lo-que-debes-saber-111826');
  const IDEAL = F('idealista', 'https://www.idealista.com/en/news/lifestyle-in-spain/2026/11/25/873675-christmas-in-madrid-2026-top-events-activities-and-festive-plans', '2026-11-25');
  const IDLUC = F('idealista', 'https://www.idealista.com/en/news/lifestyle-in-spain/2026/11/05/872651-christmas-lights-in-madrid-2026-switch-on-highlights-and-more', '2026-11-05');
  const MERC = F('esmadrid.com', 'https://www.esmadrid.com/agenda/mercado-de-navidad-de-la-plaza-mayor');
  const TOM = F('Time Out', 'https://www.timeout.es/madrid/es/noticias/vuelven-las-casetas-de-navidad-a-la-plaza-mayor-el-mercadillo-mas-grande-de-madrid-figuras-para-el-belen-arboles-y-luces-decorativas-en-pleno-centro-111926');
  const ECI = { nombre: 'El Corte Inglés de Preciados', lat: 40.4189, lon: -3.7055 };
  const PM = { nombre: 'Plaza Mayor', lat: 40.4155, lon: -3.7074 };

  const hechos = [
    hecho('H1', 'El alumbrado de Navidad de Madrid se enciende cada día a las 18:00, hasta el 6 de enero de 2027.', 'Alumbrado de Navidad', [LUCES, TOL], { cambia: true, fecha: '2027-01-06', piezas: ['Z1'] }),
    hecho('H2', 'Cortylandia, en El Corte Inglés de Preciados, junto a Sol, funciona hasta el 5 de enero de 2027.', 'Cortylandia, hasta el 5', [TOC], { cambia: true, lugar: ECI, piezas: ['Z2'] }),
    hecho('H3', 'Cortylandia no tiene pases el 25 de diciembre ni el 1 de enero.', 'Sin pases el 25 y el 1', [TOC], { cambia: true, lugar: ECI, piezas: ['Z2'] }),
    hecho('H4', 'El mercado de Navidad de la Plaza Mayor abre hasta el 31 de diciembre de 2026.', 'Mercado de la Plaza Mayor', [MERC, TOM], { cambia: true, lugar: PM, fecha: '2026-12-31', piezas: ['Z3'] }),
    hecho('H5', 'El autobús de las luces circula del 23 de noviembre de 2026 al 6 de enero de 2027, con salidas de 18:00 a 22:15 cada cuarto de hora.', 'Autobús de las luces', [IDLUC], { cambia: true, piezas: ['Z4'] }),
    hecho('H6', 'El nombre y el precio del autobús de las luces no cuadran entre fuentes: Naviluz o City Tour Navidad, 12 o 16 €.', 'Precio del autobús', [IDLUC, TOL], { estado: 'en disputa', cambia: true, cifra: { valor: 12, hasta: 16, unidad: '€' }, piezas: ['Z4'] }),
    hecho('H7', 'La Cabalgata de Reyes recorre el centro de Madrid el 5 de enero de 2027 por la tarde.', 'Cabalgata de Reyes', [IDEAL], { cambia: true, fecha: '2027-01-05', piezas: ['Z5'] })
  ];
  const tema = {
    id: 'ejemplo-dias', nucleo: 2, ejemplo: true, titulo: 'Navidad en Madrid con niños', modo: 'informarme', para: '2027-01-06', cerrado: false, forma: 'dias',
    creado: HOY, actualizado: HOY, mod: Date.parse(HOY), n: 7,
    entradas: [{
      id: 'E1', cuando: HOY, de: 'escrito', url: '', titulo: '', medio: '', tipo: 'plan', puerta: 'desgranar',
      original: 'Navidad en Madrid con niños, del 20 de diciembre al 6 de enero', lectura: '',
      de_que_va: 'Los planes con niños en el centro de Madrid, día a día.', estado: null,
      afirmaciones: [], premisa: null, huella: S.huellaEntrada({ texto: 'Navidad en Madrid con niños, del 20 de diciembre al 6 de enero' }), coste: null
    }],
    hechos,
    voces: [],
    paja: [],
    relaciones: [
      { id: 'R1', de: 'H3', a: 'H2', tipo: 'amplia', porque: 'Los días sin pases dentro de su temporada.', sostiene: 'fuente', fuentes: [TOC] },
      { id: 'R2', de: 'H6', a: 'H5', tipo: 'contradice', porque: 'Las fuentes no dan el mismo nombre ni el mismo precio del autobús.', sostiene: 'fuente', fuentes: [IDLUC, TOL] }
    ],
    hilos: [
      { id: 'L1', pregunta: '¿Por dónde pasa la Cabalgata de Reyes?', desde: 'H7', estado: 'abierto', resultado: null },
      { id: 'L2', pregunta: '¿Cuánto cuesta de verdad el autobús de las luces?', desde: 'H6', estado: 'abierto', resultado: null }
    ],
    piezas: [
      { id: 'Z1', nombre: 'Alumbrado de Navidad', corto: 'Las luces', tipo: 'evento', hechos: ['H1'], lugar: null, ahora: null, horario: { desde: '', hasta: '2027-01-06', no: [], horas: ['18:00', ''], hecho: ['H1'] }, origen: 'motor' },
      { id: 'Z2', nombre: 'Cortylandia', corto: 'Cortylandia', tipo: 'evento', hechos: ['H2', 'H3'], lugar: ECI, ahora: null, horario: { desde: '', hasta: '2027-01-05', no: ['2026-12-25', '2027-01-01'], horas: [], dice: 'no hay pases de Cortylandia', hecho: ['H2', 'H3'] }, origen: 'motor' },
      { id: 'Z3', nombre: 'Mercado de Navidad de la Plaza Mayor', corto: 'Mercado de la Plaza Mayor', tipo: 'evento', hechos: ['H4'], lugar: PM, ahora: null, horario: { desde: '', hasta: '2026-12-31', no: [], horas: [], hecho: ['H4'] }, origen: 'motor' },
      { id: 'Z4', nombre: 'Autobús de las luces', corto: 'Autobús de las luces', tipo: 'evento', hechos: ['H5', 'H6'], lugar: null, ahora: null, horario: { desde: '2026-11-23', hasta: '2027-01-06', no: [], horas: ['18:00', '22:15'], hecho: ['H5'] }, origen: 'motor' },
      { id: 'Z5', nombre: 'Cabalgata de Reyes', corto: 'Cabalgata de Reyes', tipo: 'evento', hechos: ['H7'], lugar: null, ahora: null, horario: { desde: '2027-01-05', hasta: '2027-01-05', no: [], horas: [], hecho: ['H7'] }, origen: 'motor' }
    ],
    notas: [{ id: 'N1', texto: 'Los niños aguantan mejor por la tarde.', sobre: '', cuando: HOY }],
    obras: [{
      id: 'O1', tipo: 'lamina', forma: 'dias', titular: 'Nuestro plan de Navidad', creado: HOY, actualizado: HOY,
      fondo: { tipo: 'dias', desde: '2026-12-20', hasta: '2027-01-06' },
      sitios: [
        { id: 'S1', pieza: 'Z1', hecho: '', texto: '', dia: '2026-12-20', hora: '18:00', tuyo: false },
        { id: 'S2', pieza: 'Z3', hecho: '', texto: '', dia: '2026-12-21', hora: 'mañana', tuyo: false },
        { id: 'S3', pieza: 'Z4', hecho: '', texto: '', dia: '2026-12-23', hora: '18:30', tuyo: false },
        { id: 'S4', pieza: '', hecho: '', texto: 'Cena de Nochebuena', dia: '2026-12-24', hora: 'noche', tuyo: true },
        { id: 'S5', pieza: 'Z2', hecho: '', texto: '', dia: '2026-12-25', hora: 'tarde', tuyo: false },
        { id: 'S6', pieza: '', hecho: '', texto: 'Merienda con los primos', dia: '2026-12-27', hora: 'tarde', tuyo: true },
        { id: 'S7', pieza: '', hecho: '', texto: 'Patinar sobre hielo', dia: '2027-01-02', hora: 'mañana', tuyo: false },
        { id: 'S8', pieza: 'Z5', hecho: '', texto: '', dia: '2027-01-05', hora: 'tarde', tuyo: false },
        { id: 'S9', pieza: 'Z4', hecho: '', texto: '', dia: '2027-01-05', hora: '19:00', tuyo: false }
      ],
      comprobacion: null, publicada: null
    }]
  };
  escribe('ejemplo-dias.json', envuelve(
    'DATOS DE DESARROLLO, núcleo 2. El recorrido del plan de 05-PRODUCTO § 2.6, con sus fuentes (comprobadas por el equipo a 05-12-2026); el estado de cada hecho lo da el motor por sus fuentes. '
    + 'El nombre y el precio del autobús de las luces no cuadran entre fuentes: en disputa. El recorrido de la Cabalgata aún no está publicado: es un hilo abierto. '
    + 'El plan lo pone la persona; la guarda avisa del 25 en Cortylandia y del 5 por la tarde. «Patinar sobre hielo», escrito a mano y sin hechos, queda «sin comprobar». Generado con herramientas/laminas/ejemplos.mjs.', tema));
}
