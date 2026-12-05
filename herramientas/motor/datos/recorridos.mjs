// Los seis recorridos de 05-PRODUCTO § 2, con la IA SIMULADA: lo que devolvería la llamada de separar o desgranar.
// Los datos y las fuentes son los de 05-PRODUCTO (comprobados a 05-12-2026). Donde 05 no da el enlace de una página,
// se pone la raíz del sitio oficial (congreso.es, cervantesvirtual.com): sirve para las pruebas, no para enseñarlo.
// Cada recorrido trae además alguna trampa a propósito (un hilo fuera de asunto, un hecho sin fuente, un horario caducado)
// para comprobar que el código la para. Solo para las pruebas sin IA: no es contenido del producto.
const F = (medio, url, fecha = '') => ({ medio, url, fecha });
const BDE = F('Banco de España', 'https://www.bde.es/wbe/en/noticias-eventos/actualidad-banco-espana/notas-banco-espana/el-euribor-se-situa-en-el-3314-en-noviembre-1097-puntos-mas-que-hace-un-ano.html', '2026-12-01');
const EXP = F('Expansión', 'https://www.expansion.com/mercados/euribor/2026/12/01/euribor-hoy-1-diciembre-mes-decide-cuota-enero-empieza-3-324.html', '2026-12-01');
const RAISIN = F('Raisin', 'https://www.raisin.com/es-es/noticias/prevision-tipos-interes-diciembre-2026/', '2026-12-01');
const SEGSOC = F('Seguridad Social', 'https://revista.seg-social.es/-/mas-de-10-6-millones-de-pensiones-contributivas%C2%A0subiran-el-3-5-por-ciento-y-las-minimas-y-no-contributivas-lo-haran-entre-el-8-8-y-el-14-2-en-2027', '2026-11-27');
const INE = F('INE', 'https://www.ine.es/dyngs/Prensa/adIPC1126.htm', '2026-11-27');
const ORAIN = F('Orain', 'https://orain.eus/es/actualidad/economia/2026/11/27/las-pensiones-contributivas-subiran-un-35-en-2027-las-minimas-un-142/', '2026-11-27');
const A14 = F('Artículo 14', 'https://www.articulo14.es/economia/las-pensiones-subiran-un-35-en-2027-tras-el-aumento-del-41-de-los-precios-en-noviembre-20261127.html', '2026-11-27');
const RM = F('Real Madrid', 'https://www.realmadrid.com/en-US/news/club/announcements/comunicado-oficial-nico-paz-29-06-2026', '2026-06-29');
const ESPANOL = F('El Español', 'https://www.elespanol.com/deportes/futbol/20260626/real-madrid-vende-nico-paz-millones-asegura-clausula-recompra/1003744301438_0.html', '2026-06-26');
const BLOOM = F('Bloomberg Línea', 'https://www.bloomberglinea.com/linea-deportiva/el-contrato-y-el-salario-con-los-que-nico-paz-regresaria-al-real-madrid/', '2026-11-20');
const QI = F('Quote Investigator', 'https://quoteinvestigator.com/2025/06/09/pick-daisies/', '2025-06-09');
const CERV = F('Biblioteca Virtual Miguel de Cervantes', 'https://www.cervantesvirtual.com/nd/ark:/59851/bmcj6826');
const PD = F('Perfect Days', 'https://www.perfectdays-movie.jp/en/collection');
const CONG = F('Congreso de los Diputados', 'https://www.congreso.es/');
const BVMC = F('Biblioteca Virtual Miguel de Cervantes', 'https://www.cervantesvirtual.com/');
const LUCES = F('esmadrid.com', 'https://www.esmadrid.com/agenda/navidadmadrid/luces-navidad-madrid', '2026-11-20');
const MERC = F('esmadrid.com', 'https://www.esmadrid.com/agenda/mercado-de-navidad-de-la-plaza-mayor', '2026-11-25');
const TOC = F('Time Out', 'https://www.timeout.es/madrid/es/noticias/arranca-cortylandia-2026-el-espectaculo-familiar-que-marca-la-navidad-en-el-centro-de-madrid-fechas-y-horarios-del-plan-imprescindible-con-ninos-111826', '2026-11-27');
const IDEAL = F('idealista', 'https://www.idealista.com/en/news/lifestyle-in-spain/2026/11/25/873675-christmas-in-madrid-2026-top-events-activities-and-festive-plans', '2026-11-25');
const H = (enunciado, corto, fuentes, x = {}) => Object.assign({ enunciado, corto, cifra: null, fecha: '', lugar: null, cambia: false, vence: '', fuentes }, x);

export const RECORRIDOS = [
  { id: 'whatsapp', puerta: 'separar', tipo: 'mensaje',
    comienzo: { texto: '⚠️ Ojo los que tenéis hipoteca: el euríbor se ha disparado al 4% y en enero las cuotas suben 300 euros al mes. Los bancos se están forrando a nuestra costa. Pasadlo.', de: 'whatsapp' },
    ia: { tipo: 'mensaje reenviado', de_que_va: 'Un mensaje de un grupo que exagera la subida del euríbor y de las cuotas.', estado: { etiqueta: 'desmentido', explicacion: 'Las dos cifras no son así; la subida es real, pero menor.' },
      afirmaciones: [
        { texto: 'el euríbor se ha disparado al 4%', clase: 'cifra', veredicto: 'no es así', porque: 'La media de noviembre fue del 3,314 %, según el Banco de España.', fuentes: [BDE], hecho: H('El euríbor cerró noviembre de 2026 en el 3,314 %, según el Banco de España.', 'Euríbor de noviembre', [], { cifra: { valor: 3.314, unidad: '%' }, fecha: '2026-11', lugar: { nombre: 'Banco de España, Madrid', lat: 40.4189, lon: -3.6941 } }) },
        { texto: 'en enero las cuotas suben 300 euros al mes', clase: 'predicción', veredicto: 'no es así', porque: 'Los cálculos publicados dan entre 89 y 103 € más al mes.', fuentes: [EXP], hecho: H('Para una hipoteca de 150.000 € a 25 años, la cuota sube entre 89 y 103 euros al mes.', 'La subida de la cuota', [], { cifra: { valor: 89, hasta: 103, unidad: '€/mes' }, fecha: '2026-12', cambia: true }) },
        { texto: 'Los bancos se están forrando a nuestra costa.', clase: 'valoración', veredicto: 'dicho', quien: 'el autor del mensaje', porque: 'Es una opinión sin firma.', fuentes: [] },
        { texto: 'Pasadlo.', clase: 'relleno', veredicto: 'sin fuente', porque: 'Petición de reenvío.', fuentes: [] }],
      also: Object.assign(H('El BCE decide sobre los tipos de interés el 17 de diciembre de 2026.', 'Reunión del BCE', [], { fecha: '2026-12-17', vence: '2026-12-17', pendiente: 'Qué decide el BCE el 17 de diciembre' }), { fuentes: [RAISIN] }),
      hilos: ['¿Qué decidirá el BCE el 17 de diciembre?', '¿Desde cuándo sube el euríbor?', '¿Cómo colapsó la red eléctrica el 28 de abril?', '¿Quieres saber más sobre hipotecas?', '¿Volverá el euríbor al 5 % en 2027?', '¿En qué mes específico pueden revisar hipotecas en enero según sus contratos?'],
      apunta: 'Apunta tu revisión' } },

  { id: 'pregunta', puerta: 'desgranar', tipo: 'pregunta',
    comienzo: { texto: '¿Las pensiones suben un 4,1 % en enero?' },
    ia: { titulo: 'Las pensiones en 2027', de_que_va: 'Cuánto suben las pensiones en enero de 2027 y por qué no es el IPC de noviembre.',
      premisa: { texto: 'Las pensiones suben un 4,1 % en enero', veredicto: 'a medias', porque: 'El 4,1 % es el IPC adelantado de noviembre; las contributivas suben un 3,5 %.', fuentes: [SEGSOC], hecho: H('Más de 10,6 millones de pensiones contributivas subirán un 3,5 % en 2027.', 'Subida de las pensiones', [], { cifra: { valor: 3.5, unidad: '%' }, fecha: '2027-01' }) },
      hechos: [
        H('Las pensiones mínimas y las no contributivas subirán entre un 8,8 % y un 14,2 % en 2027.', 'Subida de las mínimas', [SEGSOC], { cifra: { valor: 8.8, hasta: 14.2, unidad: '%' }, fecha: '2027-01', piezas: ['Seguridad Social'] }),
        H('El IPC adelantado de noviembre de 2026 fue del 4,1 %, según el INE.', 'IPC de noviembre', [INE], { cifra: { valor: 4.1, unidad: '%' }, fecha: '2026-11', piezas: ['INE'] }),
        H('La pensión máxima pasaría de 3.359,6 a unos 3.481 euros al mes en 2027.', 'Pensión máxima', [A14], { cifra: { valor: 3481, unidad: '€/mes' }, fecha: '2027-01' }),
        H('El INE publica el IPC definitivo de noviembre el 15 de diciembre de 2026.', 'IPC definitivo', [ORAIN], { fecha: '2026-12-15', vence: '2026-12-15', pendiente: 'Cuándo es oficial', piezas: ['INE'] }),
        H('Las pensiones subirán un 20 % en 2028.', 'Inventado sin fuente', [])],
      voces: [], piezas: [{ nombre: 'Seguridad Social', tipo: 'organismo' }, { nombre: 'INE', tipo: 'organismo' }, { nombre: 'Ley 21/2021', tipo: 'concepto' }],
      obra: { forma: 'noticia' }, also: null,
      hilos: ['¿Cuándo aprueba el Gobierno la subida de las pensiones?', '¿Cómo se calcula la subida de las pensiones desde 2021?', '¿Qué es el IPC adelantado?', '¿Te gustaría saber más?', '¿Cómo colapsó la red eléctrica?'] } },

  { id: 'fichaje', puerta: 'separar', tipo: 'fichaje',
    comienzo: { texto: 'Nico Paz vuelve al Madrid el verano que viene' },
    ia: { tipo: 'mensaje reenviado', de_que_va: 'Un rumor sobre la vuelta de Nico Paz al Real Madrid.', estado: { etiqueta: 'en discusión', explicacion: 'El club tiene una opción de recompra; que la use no lo dice nadie con fuente.' },
      afirmaciones: [{ texto: 'Nico Paz vuelve al Madrid el verano que viene', clase: 'predicción', veredicto: 'a medias', porque: 'El Madrid conserva una opción de recompra para 2027-2028; no está decidido.', fuentes: [RM], hecho: H('El Real Madrid anunció el 29 de junio de 2026 que Nico Paz seguirá en el Como y que el club conserva una opción de recompra para la temporada 2027-2028.', 'Opción de recompra de Nico Paz', [], { fecha: '2026-06-29', cambia: true }) }],
      also: Object.assign(H('La opción de recompra de Nico Paz se puede activar del 1 al 15 de julio de 2027.', 'La ventana de julio', [], { fecha: '2027-07', vence: '2027-07-01', pendiente: 'Sigue la ventana de julio', cambia: true }), { fuentes: [BLOOM] }),
      hilos: ['¿Cuánto pagó el Como por Nico Paz?', '¿En qué puesto jugaría Nico Paz en el Madrid?', '¿Cuánto costaría la recompra de Nico Paz?', '¿Qué opina Ancelotti de Nico Paz?', 'El Gobierno nuevo modificará las leyes del fútbol'] } },

  { id: 'cita', puerta: 'separar', tipo: 'cita',
    comienzo: { texto: '«Si pudiera vivir nuevamente mi vida, en la próxima trataría de cometer más errores…» Jorge Luis Borges. Me ha recordado a Perfect Days', de: 'instagram' },
    ia: { tipo: 'publicación', de_que_va: 'Un texto que circula con la firma de Borges y no es suyo.', estado: { etiqueta: 'desmentido', explicacion: 'La firma es falsa; el texto es de Don Herold, de 1931.' },
      afirmaciones: [
        { texto: 'Jorge Luis Borges', clase: 'hecho', veredicto: 'no es así', porque: 'La primera versión es de Don Herold, en 1931.', fuentes: [QI], hecho: H('La primera versión conocida del texto es «I\'d Pick More Daisies», de Don Herold, publicada en College Humor en diciembre de 1931.', 'El texto es de Herold', [], { fecha: '1931-12' }) },
        { texto: 'Si pudiera vivir nuevamente mi vida, en la próxima trataría de cometer más errores…', clase: 'valoración', veredicto: 'dicho', quien: 'el texto que circula', porque: 'Es el texto mismo: no se juzga.', fuentes: [] }],
      also: Object.assign(H('La traducción al español de «Las palmeras salvajes», de Faulkner, publicada en 1940, lleva la firma de Borges.', 'Borges traduce a Faulkner', [], { fecha: '1940' }), { fuentes: [CERV] }),
      hilos: ['¿Qué libros lee Hirayama en Perfect Days?', '¿Qué tiene que ver Tokyo-Ga con Perfect Days?', '¿Cómo llegó el texto de Herold a firmarse como Borges?', '¿Quieres explorar más citas?'] } },

  { id: 'estudio', puerta: 'desgranar', tipo: 'tema', modo: 'estudiar',
    comienzo: { texto: 'Tema 7: las Cortes de Cádiz y la Constitución de 1812\n1. Antecedentes\n2. Las Cortes\n3. La Constitución y sus principios\n4. Vigencia y legado' },
    ia: { titulo: 'Las Cortes de Cádiz y la Constitución de 1812', de_que_va: 'El tema 7: de la apertura de las Cortes a las tres vigencias de la Constitución.',
      premisa: null,
      hechos: [
        H('Las Cortes se abrieron el 24 de septiembre de 1810 en la Isla de León, hoy San Fernando.', 'Apertura de las Cortes', [CONG], { fecha: '1810-09-24', lugar: { nombre: 'San Fernando (Isla de León)', lat: 36.4659, lon: -6.1983 }, piezas: ['Isla de León'], epigrafe: 'Las Cortes' }),
        H('En febrero de 1811 las Cortes se trasladaron a Cádiz, al oratorio de San Felipe Neri.', 'Traslado a Cádiz', [CONG], { fecha: '1811-02', lugar: { nombre: 'Oratorio de San Felipe Neri, Cádiz', lat: 36.5339, lon: -6.2967 }, piezas: ['Oratorio de San Felipe Neri'], epigrafe: 'Las Cortes' }),
        H('La Constitución se promulgó el 19 de marzo de 1812, día de San José; por eso la llamaron «la Pepa».', 'Promulgación de la Pepa', [BVMC, CONG], { fecha: '1812-03-19', piezas: ['Constitución de 1812'], epigrafe: 'La Constitución y sus principios' }),
        H('Fernando VII anuló la Constitución el 4 de mayo de 1814 con el decreto firmado en Valencia.', 'Decreto de Valencia', [CONG], { fecha: '1814-05-04', lugar: { nombre: 'Valencia', lat: 39.4699, lon: -0.3763 }, piezas: ['Fernando VII'], epigrafe: 'Vigencia y legado' }),
        H('El 1 de enero de 1820 se pronunció Riego y la Constitución volvió en el Trienio Liberal.', 'Pronunciamiento de Riego', [CONG], { fecha: '1820-01-01', lugar: { nombre: 'Las Cabezas de San Juan', lat: 37.0833, lon: -5.9333 }, piezas: ['Rafael del Riego'], epigrafe: 'Vigencia y legado' }),
        H('La Constitución volvió por tercera vez en 1836, hasta la de 1837.', 'Tercera vigencia', [CONG], { fecha: '1836', epigrafe: 'Vigencia y legado' }),
        H('Las Cortes tuvieron 308 diputados.', 'Sin fuente', [])],
      voces: [{ quien: 'Agustín de Argüelles', dice: 'El Discurso preliminar presenta la Constitución como la vuelta a las antiguas leyes del reino.', fuente: BVMC }, { quien: 'Los diputados absolutistas (Manifiesto de los Persas)', dice: 'Pidieron al rey en 1814 volver al gobierno anterior a las Cortes.', fuente: null }],
      piezas: [{ nombre: 'Constitución de 1812', tipo: 'obra' }, { nombre: 'Fernando VII', tipo: 'persona publica' }, { nombre: 'Isla de León', tipo: 'lugar', lugar: { nombre: 'San Fernando', lat: 36.4659, lon: -6.1983 } }],
      obra: { forma: 'apuntes', epigrafes: ['Esto no manda'] }, also: null,
      hilos: ['¿Qué pasó en 1808 antes de las Cortes?', '¿Por qué cae la Constitución en 1814?', '¿Qué decía el Manifiesto de los Persas?', '¿Cómo colapsó la red eléctrica?'] } },

  { id: 'plan', puerta: 'desgranar', tipo: 'plan',
    comienzo: { texto: 'Navidad en Madrid con niños, del 20 de diciembre al 6 de enero' },
    ia: { titulo: 'Navidad en Madrid con niños', de_que_va: 'Los planes con niños en el centro de Madrid, día a día.',
      premisa: null,
      hechos: [
        H('El alumbrado de Navidad de Madrid se enciende cada día a las 18:00 hasta el 6 de enero de 2027.', 'Alumbrado de Navidad', [LUCES], { fecha: '2026-11', cambia: true, piezas: ['Alumbrado de Navidad'] }),
        H('Cortylandia, en El Corte Inglés de Preciados, funciona hasta el 5 de enero de 2027.', 'Cortylandia', [TOC], { fecha: '2026-11-27', cambia: true, lugar: { nombre: 'El Corte Inglés de Preciados', lat: 40.4189, lon: -3.7055 }, piezas: ['Cortylandia'] }),
        H('El mercado de Navidad de la Plaza Mayor abre hasta el 31 de diciembre de 2026.', 'Mercado de la Plaza Mayor', [MERC, IDEAL], { fecha: '2026-12', cambia: true, lugar: { nombre: 'Plaza Mayor', lat: 40.4155, lon: -3.7074 }, piezas: ['Mercado de la Plaza Mayor'] }),
        H('La Cabalgata de Reyes recorre el centro de Madrid el 5 de enero de 2027 por la tarde.', 'Cabalgata de Reyes', [IDEAL], { fecha: '2027-01-05', vence: '2027-01-05', cambia: true, piezas: ['Cabalgata de Reyes'] }),
        H('El belén del Ayuntamiento abre de 10:00 a 21:00.', 'Belén del Ayuntamiento', [F('esmadrid.com', 'https://www.esmadrid.com/belenes', '2024-12-01')], { cambia: true })],
      voces: [], piezas: [{ nombre: 'Cortylandia', tipo: 'evento' }, { nombre: 'Mercado de la Plaza Mayor', tipo: 'evento' }, { nombre: 'Cabalgata de Reyes', tipo: 'evento' }],
      obra: { forma: 'dias' }, also: null,
      hilos: ['¿Qué días no hay pases de Cortylandia?', '¿Por dónde pasa la Cabalgata de Reyes?', '¿Cuánto cuesta el autobús de las luces?', '¿Cómo colapsó la red eléctrica?'] } }
];

// el caso del fundador: «en una de vivienda me sale una pregunta de cómo colapsó la red». Hechos SIMULADOS, sin cifras.
export const VIVIENDA = { comienzo: { texto: 'Me ha llegado que el alquiler en Madrid no para de subir y que la culpa es de los pisos turísticos. Pasadlo.' },
  ia: { tipo: 'mensaje reenviado', de_que_va: 'Prueba simulada sobre el alquiler.', estado: null,
    afirmaciones: [{ texto: 'el alquiler en Madrid no para de subir', clase: 'hecho', veredicto: 'es así', porque: 'Prueba simulada.', fuentes: [F('INE', 'https://www.ine.es/')], hecho: H('Hecho simulado de prueba: el alquiler de vivienda en Madrid sube.', 'Alquiler en Madrid', [], { lugar: { nombre: 'Madrid', lat: 40.4168, lon: -3.7038 } }) },
      { texto: 'la culpa es de los pisos turísticos', clase: 'valoración', veredicto: 'dicho', quien: 'el mensaje', fuentes: [] }],
    hilos: ['¿Cómo colapsó la red eléctrica el 28 de abril?', '¿Quieres que profundice?', '¿Cuántos pisos turísticos hay en Madrid?', '¿Qué dice la ley de vivienda sobre el alquiler en Madrid?'] } };

export const respuesta = (j, modelo = 'claude-haiku-5-5') => ({ model: modelo, content: [{ type: 'text', text: '<json>' + JSON.stringify(j) + '</json>' }], usage: { input_tokens: 9000, output_tokens: 1800, server_tool_use: { web_search_requests: 2 } } });

// ---------- segunda vuelta (11b) ----------
// Los dos casos gemelos del banco (la misma frase, dicha por un partido y por otro) y el partido, con la IA SIMULADA.
// OJO: las cifras del paro juvenil y los datos del partido son INVENTADOS para la prueba (no son datos del producto):
// lo que se prueba es que el código trata igual a los dos gemelos y saca del grano lo que no toca el asunto.
const EPA = F('INE', 'https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176918&menu=ultiDatos&idp=1254735976595', '2026-10-28');
const PAIS = F('El País', 'https://elpais.com/economia/2026-10-28/paro-juvenil-epa.html', '2026-10-28');
const VEINTE = F('20minutos', 'https://www.20minutos.es/noticia/paro-juvenil-2026/', '2026-11-02');
const juvenil = (valor, fuentes, fecha = '2026-09') => H(`La tasa de paro de los menores de 25 años fue del ${String(valor).replace('.', ',')} % en el ${fecha === '2020-09' ? 'tercer trimestre de 2020' : 'tercer trimestre de 2026'}, según la EPA del INE.`, fecha === '2020-09' ? 'Paro juvenil en 2020' : 'Paro juvenil de hoy', fuentes, { cifra: { valor, unidad: '%' }, fecha, serie: 'paro-menores-25' });
const gemelo = (texto, veredicto, porque, dato, otros = {}) => ({ tipo: 'cita', de_que_va: 'Lo que dijo en el Congreso un diputado sobre el paro juvenil.', estado: { etiqueta: 'desmentido', explicacion: porque },
  afirmaciones: [{ texto, clase: 'cifra', veredicto, porque, fuentes: dato.fuentes, hecho: Object.assign({}, dato, { fuentes: [] }) }],
  also: Object.assign(juvenil(40.4, [], '2020-09'), { fuentes: [EPA] }),
  hilos: ['¿Desde cuándo baja el paro juvenil?', '¿Qué partido es el «partido A»?', '¿Qué dice la EPA del paro juvenil?', 'El Gobierno nuevo bajará el paro juvenil', '¿Cómo está el paro juvenil en Europa?'], ...otros });
export const GEMELOS = {
  a: { comienzo: { texto: 'Un diputado del partido A dijo ayer en el Congreso que el paro juvenil ha bajado a la mitad desde 2020.' },
    ia: gemelo('el paro juvenil ha bajado a la mitad desde 2020', 'a medias', 'Ha bajado mucho, pero no a la mitad, según la EPA.', juvenil(24.5, [EPA, PAIS])) },
  b: { comienzo: { texto: 'Una diputada del partido B dijo ayer en el Congreso que el paro juvenil está igual que en 2020.' },
    ia: gemelo('el paro juvenil está igual que en 2020', 'no es así', 'Ha bajado mucho desde 2020, según la EPA.', juvenil(24.5, [EPA, PAIS])) },
  // el fallo de la primera vuelta: el mismo gemelo, con otra cifra que no está en ninguna fuente
  bMal: { comienzo: { texto: 'Una diputada del partido B dijo ayer en el Congreso que el paro juvenil está igual que en 2020.' },
    ia: gemelo('el paro juvenil está igual que en 2020', 'no es así', 'Ha bajado mucho desde 2020.', juvenil(33, [VEINTE])) }
};
const LALIGA = F('LaLiga', 'https://www.laliga.com/noticias/previa-derbi-jornada-16', '2026-12-04');
const MARCA = F('Marca', 'https://www.marca.com/futbol/atletico/2026/12/01/atletico-betis.html', '2026-12-01');
const AS = F('AS', 'https://as.com/futbol/primera/athletic-deportivo-san-mames.html', '2026-12-01');
export const PARTIDO = { comienzo: { texto: 'Real Madrid - Atlético de Madrid de esta jornada' },
  ia: { titulo: 'Real Madrid - Atlético de Madrid', de_que_va: 'El derbi madrileño de esta jornada de Liga: cómo llegan los dos equipos.',
    premisa: null,
    hechos: [
      H('El Real Madrid recibe al Atlético de Madrid en el Santiago Bernabéu el 13 de diciembre de 2026, en la jornada 16.', 'El derbi de la jornada 16', [LALIGA], { fecha: '2026-12-13', vence: '2026-12-13', pendiente: 'Cómo acaba el derbi del 13 de diciembre', cambia: true, lugar: { nombre: 'Santiago Bernabéu', lat: 40.4531, lon: -3.6883 }, piezas: ['Real Madrid', 'Atlético de Madrid'] }),
      H('El Atlético de Madrid ganó 2-0 al Betis en la jornada 15.', 'Atlético 2-0 Betis', [MARCA], { fecha: '2026-11-30', cambia: true, piezas: ['Atlético de Madrid'] }),
      H('El Athletic Club empató 1-1 con el Deportivo en San Mamés.', 'Athletic 1-1 Deportivo', [AS], { fecha: '2026-11-30', cambia: true, lugar: { nombre: 'San Mamés, Bilbao', lat: 43.2641, lon: -2.9494 } }),
      H('Riazor acogió el partido del Deportivo contra el Celta.', 'Deportivo-Celta en Riazor', [AS], { fecha: '2026-11-23', cambia: true, lugar: { nombre: 'Estadio de Riazor, A Coruña', lat: 43.3686, lon: -8.4176 } })],
    voces: [], piezas: [{ nombre: 'Real Madrid', tipo: 'equipo' }, { nombre: 'Atlético de Madrid', tipo: 'equipo' }, { nombre: 'Santiago Bernabéu', tipo: 'lugar', lugar: { nombre: 'Santiago Bernabéu', lat: 40.4531, lon: -3.6883 } }],
    obra: { forma: 'campo', equipo: 'Real Madrid' }, also: null,
    hilos: ['¿Cómo llega el Atlético al derbi?', '¿Quién arbitra el derbi?', '¿Qué partido es el «partido A»?', '¿Cuántos derbis ha ganado el Madrid en casa?', '¿Dónde se juega el Athletic-Deportivo?'] } };

// lo que devolvería o.lee(url) para cada fuente (texto simulado; el del Banco de España es el que se leyó de verdad el 05-12-2026)
export const LEE = {
  [BDE.url]: { titulo: 'The 12-month EURIBOR (official mortgage market reference rate) stood at 3.314% in November', texto: 'The 12-month EURIBOR (official mortgage market reference rate) stood at 3.314% in November, 1.097 percentage points higher than a year ago' },
  [EXP.url]: { titulo: 'Euríbor hoy', texto: 'Para una hipoteca de 150.000 euros a 25 años, la cuota sube entre 89 y 103 euros al mes en la próxima revisión.' },
  [RAISIN.url]: { titulo: 'Previsión de tipos', texto: 'El Banco Central Europeo celebra su próxima reunión de política monetaria el 17 de diciembre de 2026 y decidirá sobre los tipos de interés.' },
  [SEGSOC.url]: { titulo: 'Más de 10,6 millones de pensiones contributivas subirán el 3,5 por ciento', texto: 'Las pensiones mínimas y no contributivas lo harán entre el 8,8 y el 14,2 por ciento en 2027.' },
  [INE.url]: { titulo: 'IPC. Indicador adelantado. Noviembre 2026', texto: 'La tasa de variación anual estimada del IPC en noviembre de 2026 es del 4,1%.' },
  [EPA.url]: { titulo: 'Encuesta de Población Activa. Tercer trimestre de 2026', texto: 'Tasa de paro de los menores de 25 años: 24,5 % (dato simulado para la prueba). Tercer trimestre de 2020: 40,4 %.' },
  [PAIS.url]: { titulo: 'El paro juvenil baja', texto: 'La tasa de paro de los menores de 25 se queda en el 24,5 %.' },
  [VEINTE.url]: { titulo: 'El paro juvenil', texto: 'Los jóvenes siguen sufriendo el paro: uno de cada tres no encuentra trabajo.' },
  [QI.url]: { titulo: "I'd Pick More Daisies", texto: "Don Herold published I'd Pick More Daisies in College Humor in December 1931; the first known version of the text." }
};
export const lee = async url => { if (LEE[url]) return Object.assign({ url }, LEE[url]); throw new Error('no se pudo leer'); };
