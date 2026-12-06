// Respuestas SIMULADAS de la IA para probar motor/articular.js sin red: los seis tipos de prueba de CONCEPTO.md
// y cuatro entradas que no son de ninguno (un cuadro, un fenómeno físico, un viaje y una idea de fútbol).
// Los datos son conocimiento asentado; cada caso trae alguna TRAMPA a propósito (cifra sin fuente, cita sin autor,
// postura sin nombre, pronóstico sin autor, relación a una idea que no existe, palabra que juzga…) para comprobar
// que el código la para. Solo para las pruebas: no es contenido del producto.
const BRIT = 'https://www.britannica.com/event/Fall-of-Constantinople-1453';
const SEP = 'https://plato.stanford.edu/entries/freewill/';
const SEPC = 'https://plato.stanford.edu/entries/compatibilism/';
const BDE = 'https://www.bde.es/wbe/en/noticias-eventos/actualidad-banco-espana/notas-banco-espana/el-euribor-se-situa-en-el-3314-en-noviembre-1097-puntos-mas-que-hace-un-ano.html';
const EXP = 'https://www.expansion.com/mercados/euribor/2026/12/01/euribor-hoy-1-diciembre-mes-decide-cuota-enero-empieza-3-324.html';
const RAISIN = 'https://www.raisin.com/es-es/noticias/prevision-tipos-interes-diciembre-2026/';
const PRADO = 'https://www.museodelprado.es/coleccion/obra-de-arte/las-meninas/9fdc7800-9ade-48b0-ab8b-edee94ea877f';

export const CASOS = [
  {
    id: 'noticia', entrada: 'El euríbor se dispara: cierra noviembre en el 3,3 %', tipo: 'noticia',
    r: {
      tipo: 'noticia', titulo: 'El euríbor de noviembre', subtitulo: 'Lo que decide la cuota de enero de millones de hipotecas variables.',
      centro: { n: 'El euríbor a doce meses cerró noviembre en el 3,314 %', sabe: 'Es la media mensual que publica el Banco de España: 3,314 %, 1,097 puntos más que hace un año.', nosabe: 'Si diciembre seguirá subiendo.', estado: 'a medias', quien: 'Banco de España', fuente: BDE, fecha: '2026-12-01' },
      papeles: [{ id: 'comprobacion', nombre: 'La comprobación', que: 'si es así' }, { id: 'explica', nombre: 'De dónde viene', que: '' }, { id: 'provoco', nombre: 'A quién le toca', que: '' }, { id: 'voces', nombre: 'Quién dice qué', que: '' }, { id: 'nosabe', nombre: 'Lo que no se sabe', que: '' }, { id: 'despues', nombre: 'Lo que viene', que: '' }],
      ideas: [
        { id: 'media', papel: 'comprobacion', n: '«Se dispara» es mucho decir', d: 'La media de noviembre es 3,314 %; «se dispara» depende de con qué mes se compare.', fuente: BDE, estado: 'a medias' },
        { id: 'diaria', papel: 'comprobacion', n: 'El dato diario no es el oficial', d: 'El 1 de diciembre empezó en el 3,324 %, pero la referencia hipotecaria es la media mensual.', fuente: EXP, fecha: '2026-12-01', estado: 'comprobado' },
        { id: 'bce', papel: 'explica', n: 'Lo que espera el mercado del BCE', d: 'El euríbor anticipa lo que el mercado cree que hará el BCE con los tipos.', fuente: RAISIN, estado: 'comprobado' },
        { id: 'cuota', papel: 'provoco', n: 'Las revisiones de enero', d: 'Quien revisa su hipoteca variable en enero la revisa con el dato de noviembre.', fuente: EXP, estado: 'comprobado' },
        { id: 'trampa_cifra', papel: 'provoco', n: 'Subida media de 95 euros al mes', d: 'Una hipoteca media pagará unos 95 euros más al mes.', fuente: '', estado: 'comprobado' },
        { id: 'raisin', papel: 'voces', n: 'Raisin espera más subidas', d: 'Sus analistas esperan que la tendencia siga en diciembre.', quien: 'Raisin', fuente: RAISIN, estado: 'opinión' },
        { id: 'trampa_voz', papel: 'voces', n: 'Los bancos se frotan las manos', d: 'Dicen que los bancos ganan con la subida.', quien: '', estado: 'opinión' },
        { id: 'dic', papel: 'nosabe', n: '¿Seguirá subiendo en diciembre?', d: 'Depende de la próxima reunión del BCE.', estado: 'discutido' },
        { id: 'enero', papel: 'despues', n: 'El dato de diciembre, a primeros de enero', d: 'El Banco de España publica la media de diciembre a primeros de enero.', fecha: '2027-01', fuente: '', estado: 'previsto' }
      ],
      relaciones: [{ de: 'bce', a: 'centro', tipo: 'explica', porque: 'las expectativas mueven el índice' }, { de: 'centro', a: 'cuota', tipo: 'consecuencia', porque: 'la revisión usa noviembre' }, { de: 'diaria', a: 'media', tipo: 'amplia', porque: 'dato diario frente a media' }, { de: 'raisin', a: 'dic', tipo: 'sostiene', porque: 'su previsión responde la duda' }, { de: 'cuota', a: 'fantasma', tipo: 'explica', porque: 'no existe' }],
      reflexiona: { escapa: [{ q: 'Solo afecta a quien revisa este mes', porque: 'cada hipoteca revisa en su mes' }], contradice: [{ entre: ['media', 'diaria'], porque: 'dos cifras para el mismo mes' }], nosabe: [{ q: '¿Qué hará el BCE?', porque: '' }] },
      escenario: { principal: 'causa', porque: 'de la expectativa del BCE a tu cuota', otras: ['tiempo'] },
      sigue: [{ q: '¿Cuánto sube una hipoteca media en Madrid?', tipo: 'donde' }, { q: 'Saber más', tipo: '' }, { q: '¿Qué decide el BCE en diciembre?', tipo: 'nosabe' }, { q: 'Apunta el mes en que revisas tu hipoteca', tipo: 'decide' }]
    }
  },
  {
    id: 'hecho', entrada: 'Constantinopla cayó el 29 de mayo de 1453', tipo: 'hecho',
    r: {
      tipo: 'hecho', titulo: 'La caída de Constantinopla', subtitulo: 'El día en que acabó Bizancio y empezó otra historia.',
      centro: { n: 'Los otomanos tomaron Constantinopla el 29 de mayo de 1453', sabe: 'Mehmed II entró en la ciudad tras casi dos meses de asedio; murió el último emperador, Constantino XI.', nosabe: 'Cómo murió exactamente Constantino XI.', estado: 'comprobado', quien: 'Encyclopaedia Britannica', fuente: BRIT, fecha: '1453-05-29' },
      papeles: [{ id: 'contexto', nombre: 'El contexto', que: '' }, { id: 'explica', nombre: 'Por qué cayó', que: '' }, { id: 'provoco', nombre: 'Lo que provocó', que: '' }, { id: 'voces', nombre: 'Los historiadores', que: '' }, { id: 'nosabe', nombre: 'Lo que no se sabe', que: '' }, { id: 'despues', nombre: 'Lo que vino después', que: '' }],
      ideas: [
        { id: 'asedio', papel: 'contexto', n: 'Un asedio desde abril', d: 'El asedio empezó a primeros de abril de 1453.', fecha: '1453-04-06', fuente: BRIT, estado: 'comprobado' },
        { id: 'muralla', papel: 'explica', n: 'Las murallas de Teodosio', d: 'Habían resistido mil años; la artillería otomana abrió brechas.', fecha: '0413', fuente: BRIT, estado: 'comprobado' },
        { id: 'canon', papel: 'explica', n: 'El cañón de Urbano', d: 'Un fundidor húngaro ofreció a Mehmed II cañones capaces de batir las murallas.', quien: 'Urbano', fuente: BRIT, estado: 'comprobado' },
        { id: 'trampa_cifra', papel: 'explica', n: 'Ochenta mil contra siete mil', d: 'Unos 80.000 otomanos contra 7.000 defensores.', fuente: '', estado: 'comprobado' },
        { id: 'capital', papel: 'provoco', n: 'Capital del Imperio otomano', d: 'Mehmed II hizo de la ciudad su capital.', fuente: BRIT, estado: 'comprobado' },
        { id: 'sabios', papel: 'voces', n: '¿Sabios griegos y Renacimiento?', d: 'Se ha contado que la huida de sabios griegos a Italia impulsó el Renacimiento; muchos historiadores lo matizan porque la llegada empezó antes.', quien: 'Historiografía del Renacimiento', fuente: BRIT, estado: 'discutido' },
        { id: 'rutas', papel: 'voces', n: 'El mito de las rutas cortadas', d: 'La idea de que la caída obligó a buscar rutas por el Atlántico es discutida.', quien: 'A. H. Lybyer', fuente: 'https://www.jstor.org/stable/550543', fecha: '1915', estado: 'discutido' },
        { id: 'muerte', papel: 'nosabe', n: '¿Cómo murió Constantino XI?', d: 'Las fuentes de la época no coinciden.', estado: 'discutido' },
        { id: 'trampa_cita', papel: 'voces', n: 'La frase del emperador', d: 'Se le atribuye: «La ciudad ha caído y yo sigo vivo», dicho en las murallas.', fuente: '', estado: 'leyenda' },
        { id: 'santa', papel: 'despues', n: 'Santa Sofía, mezquita', d: 'La basílica se convirtió en mezquita tras la conquista.', fecha: '1453', fuente: BRIT, estado: 'comprobado' }
      ],
      relaciones: [{ de: 'canon', a: 'muralla', tipo: 'contradice', porque: 'la pólvora vence a la piedra' }, { de: 'muralla', a: 'centro', tipo: 'explica', porque: 'las brechas decidieron el asalto' }, { de: 'centro', a: 'capital', tipo: 'consecuencia', porque: 'nueva capital otomana' }, { de: 'centro', a: 'santa', tipo: 'consecuencia', porque: 'símbolo de la conquista' }, { de: 'asedio', a: 'centro', tipo: 'precede', porque: 'dos meses antes' }, { de: 'sabios', a: 'rutas', tipo: 'amplia', porque: 'dos mitos de consecuencias' }],
      reflexiona: { escapa: [{ q: 'Bizancio ya era una ciudad-estado', porque: 'había perdido casi todo su territorio' }], contradice: [{ entre: ['sabios', 'rutas'], porque: 'consecuencias que se repiten y se discuten' }], nosabe: [{ q: '¿Cuántos defensores había?', porque: 'las cifras de la época varían mucho' }] },
      escenario: { principal: 'tiempo', porque: 'del asedio a la mezquita', otras: ['mapa', 'causa'] },
      sigue: [{ q: '¿Cómo vivió la Corona de Aragón la caída de Constantinopla?', tipo: 'donde' }, { q: '¿Qué tiene que ver con tu tema de la Reconquista?', tipo: 'cruza' }, { q: '¿Cómo murió Constantino XI?', tipo: 'nosabe' }, { q: '¿Fue el fin de la Edad Media? Decide tú', tipo: 'decide' }]
    }
  },
  {
    id: 'filosofica', entrada: '¿Tenemos libre albedrío?', tipo: 'filosofica',
    r: {
      tipo: 'filosofica', titulo: 'El libre albedrío', subtitulo: 'Si todo tiene una causa, ¿qué queda de lo que eliges?',
      centro: { n: '¿Somos libres si todo tiene una causa?', sabe: 'Es uno de los debates más antiguos de la filosofía; hoy hay tres grandes posturas.', nosabe: 'Si la neurociencia puede zanjarlo.', estado: 'discutido', fuente: SEP },
      papeles: [{ id: 'postura', nombre: 'Las posturas', que: '' }, { id: 'argumento', nombre: 'Por qué', que: '' }, { id: 'contraargumento', nombre: 'Lo que se le objeta', que: '' }, { id: 'depende', nombre: 'De qué depende', que: '' }, { id: 'sostiene', nombre: 'Los datos', que: '' }],
      ideas: [
        { id: 'compat', papel: 'postura', n: 'Compatibilismo', d: 'Ser libre es actuar según tus razones sin coacción, aunque todo esté determinado.', quien: 'Daniel Dennett', fecha: '1984', fuente: SEPC },
        { id: 'liber', papel: 'postura', n: 'Libertarismo', d: 'Hay decisiones que no están fijadas de antemano.', quien: 'Robert Kane', fecha: '1996', fuente: SEP },
        { id: 'escep', papel: 'postura', n: 'Escepticismo duro', d: 'Ni con determinismo ni con azar hay la libertad que exige la responsabilidad moral.', quien: 'Derk Pereboom', fecha: '2001', fuente: SEP },
        { id: 'trampa_post', papel: 'postura', n: 'Todo es ilusión', d: 'Algunos dicen que la libertad es una ilusión del cerebro.', quien: '' },
        { id: 'frank', papel: 'argumento', n: 'Los casos de Frankfurt', d: 'Puedes ser responsable aunque no pudieras haber hecho otra cosa.', quien: 'Harry Frankfurt', fecha: '1969', fuente: SEPC, cita: { texto: 'A person is morally responsible for what he has done even though he could not have done otherwise', autor: '' } },
        { id: 'suerte', papel: 'contraargumento', n: 'El problema de la suerte', d: 'Si la decisión no está determinada, parece azar, y el azar tampoco es libertad.', quien: 'Peter van Inwagen', fuente: SEP },
        { id: 'def', papel: 'depende', n: 'Qué entiendes por «poder elegir»', d: 'Poder hacer otra cosa o actuar por tus razones: la respuesta cambia con la definición.', fuente: SEP },
        { id: 'libet', papel: 'sostiene', n: 'El experimento de Libet', d: 'Midió actividad cerebral unos 350 milisegundos antes de la decisión consciente; su lectura se discute.', quien: 'Benjamin Libet', fecha: '1983', fuente: 'https://doi.org/10.1093/brain/106.3.623', estado: 'discutido' }
      ],
      relaciones: [{ de: 'frank', a: 'compat', tipo: 'sostiene', porque: 'separa responsabilidad y alternativas' }, { de: 'suerte', a: 'liber', tipo: 'responde', porque: 'indeterminado no es libre' }, { de: 'libet', a: 'escep', tipo: 'sostiene', porque: 'el cerebro decide antes' }, { de: 'compat', a: 'escep', tipo: 'contradice', porque: 'basta con actuar por razones' }, { de: 'def', a: 'centro', tipo: 'depende', porque: 'la respuesta cambia con la definición' }],
      reflexiona: { escapa: [{ q: 'Libet medía gestos triviales, no decisiones con peso', porque: 'lo que se mide no es lo que se discute' }], contradice: [{ entre: ['compat', 'escep'], porque: 'misma física, distinta conclusión moral' }], nosabe: [{ q: '¿Qué es una decisión en el cerebro?', porque: '' }] },
      escenario: { principal: 'constelacion', porque: 'tres posturas que se responden', otras: ['tiempo'] },
      sigue: [{ q: '¿Qué dice el Código Penal español de la responsabilidad?', tipo: 'donde' }, { q: '¿Cómo lo veía Spinoza, de tu tema de Filosofía moderna?', tipo: 'cruza' }, { q: '¿Qué midió de verdad Libet?', tipo: 'nosabe' }, { q: '¿Con qué postura te quedas tú?', tipo: 'decide' }]
    }
  },
  {
    id: 'geopolitica', entrada: '¿Por qué importa Taiwán?', tipo: 'geopolitica',
    r: {
      tipo: 'geopolitica', titulo: 'Por qué importa Taiwán', subtitulo: 'Una isla, los chips del mundo y una frontera sin cerrar desde 1949.',
      centro: { n: 'Por qué Taiwán está en el centro del tablero', sabe: 'Pekín la considera parte de China; Taipéi se gobierna sola desde 1949; Washington mantiene la «ambigüedad estratégica».', nosabe: 'Si habrá un intento de unificación por la fuerza.', estado: 'comprobado', fuente: 'https://www.cfr.org/backgrounder/china-taiwan-relations-tension-us-policy-trump' },
      papeles: [{ id: 'actor', nombre: 'Quién está en juego', que: '' }, { id: 'interes', nombre: 'Lo que le interesa', que: '' }, { id: 'historia', nombre: 'De dónde viene', que: '' }, { id: 'escenario', nombre: 'Lo que puede pasar', que: '' }, { id: 'nosabe', nombre: 'Lo que no se sabe', que: '' }],
      ideas: [
        { id: 'rpc', papel: 'actor', n: 'República Popular China', d: 'Considera Taiwán una provincia y no renuncia al uso de la fuerza.', quien: 'Gobierno de China', lugar: { n: 'Pekín', lat: 39.9042, lon: 116.4074 }, fuente: 'https://www.cfr.org/backgrounder/china-taiwan-relations-tension-us-policy-trump' },
        { id: 'roc', papel: 'actor', n: 'Taiwán', d: 'Democracia con gobierno propio; la mayoría prefiere mantener el statu quo.', quien: 'Gobierno de Taiwán', lugar: { n: 'Taipéi', lat: 25.033, lon: 121.5654 }, fuente: 'https://esc.nccu.edu.tw/PageDoc/Detail?fid=7801&id=6963' },
        { id: 'eeuu', papel: 'actor', n: 'Estados Unidos', d: 'La Ley de Relaciones con Taiwán de 1979 le compromete a facilitar medios de defensa.', quien: 'Gobierno de EE. UU.', lugar: { n: 'Washington', lat: 38.9072, lon: -77.0369 }, fecha: '1979', fuente: 'https://www.congress.gov/bill/96th-congress/house-bill/2479' },
        { id: 'tsmc', papel: 'interes', n: 'Los chips más avanzados', d: 'TSMC fabrica más del 90 % de los chips más avanzados del mundo.', quien: 'TSMC', fuente: 'https://www.csis.org/analysis/strategic-importance-taiwans-semiconductor-industry' },
        { id: 'chiang', papel: 'historia', n: 'La retirada de 1949', d: 'El gobierno nacionalista de Chiang Kai-shek se retiró a la isla tras perder la guerra civil.', fecha: '1949', fuente: 'https://www.britannica.com/place/Taiwan/History' },
        { id: 'onu', papel: 'historia', n: 'La resolución 2758', d: 'La ONU dio el asiento de China a Pekín.', fecha: '1971-10-25', fuente: 'https://digitallibrary.un.org/record/192054' },
        { id: 'bloqueo', papel: 'escenario', n: 'Un desembarco, en juegos de guerra', d: 'Sus simulaciones concluyen que una invasión fracasaría, con un coste enorme para todos.', quien: 'CSIS', fecha: '2023-01', fuente: 'https://www.csis.org/analysis/first-battle-next-war-wargaming-chinese-invasion-taiwan' },
        { id: 'trampa_esc', papel: 'escenario', n: 'Invasión antes de 2030', d: 'China invadirá Taiwán antes de 2030.', quien: '' },
        { id: 'trampa_neutral', papel: 'interes', n: 'El régimen quiere la isla', d: 'El régimen de Pekín quiere controlar el estrecho y sus rutas.', fuente: 'https://www.cfr.org/backgrounder/china-taiwan-relations-tension-us-policy-trump' }
      ],
      relaciones: [{ de: 'chiang', a: 'centro', tipo: 'explica', porque: 'origen de la división' }, { de: 'onu', a: 'roc', tipo: 'consecuencia', porque: 'aislamiento diplomático' }, { de: 'eeuu', a: 'roc', tipo: 'sostiene', porque: 'compromiso de defensa' }, { de: 'rpc', a: 'roc', tipo: 'contradice', porque: 'soberanía disputada' }, { de: 'tsmc', a: 'eeuu', tipo: 'explica', porque: 'dependencia de los chips' }, { de: 'bloqueo', a: 'rpc', tipo: 'responde', porque: 'coste de la opción militar' }],
      reflexiona: { escapa: [{ q: 'Casi nadie reconoce a Taiwán como Estado', porque: 'pero muchos comercian con ella' }], contradice: [{ entre: ['rpc', 'roc'], porque: 'dos relatos de soberanía' }], nosabe: [{ q: '¿Qué haría EE. UU. de verdad?', porque: 'ambigüedad estratégica' }] },
      escenario: { principal: 'actores', porque: 'quién quiere qué en el estrecho', otras: ['mapa', 'tiempo'] },
      sigue: [{ q: '¿Cuántos chips de Taiwán usan las fábricas españolas?', tipo: 'donde' }, { q: '¿Se parece a tu tema de la Guerra Fría?', tipo: 'cruza' }, { q: '¿Qué haría Japón en una crisis?', tipo: 'nosabe' }, { q: 'Ordena los actores por lo que arriesgan', tipo: 'decide' }]
    }
  },
  {
    id: 'sentencia', entrada: 'Qué dijo el Constitucional sobre el confinamiento del estado de alarma', tipo: 'sentencia',
    r: {
      tipo: 'sentencia', titulo: 'El confinamiento y el TC', subtitulo: 'El estado de alarma era el instrumento equivocado, por un voto.',
      centro: { n: 'El TC declaró inconstitucional el confinamiento del primer estado de alarma', sabe: 'La STC 148/2021, de 14 de julio, anuló los apartados que limitaban la circulación: suspendían un derecho, y eso exige el estado de excepción.', nosabe: 'Qué habría pasado con un estado de excepción.', estado: 'comprobado', quien: 'Tribunal Constitucional', fuente: 'https://www.tribunalconstitucional.es/NotasDePrensaDocumentos/NP_2021_076/2020-2054STC.pdf', fecha: '2021-07-14' },
      papeles: [{ id: 'dice', nombre: 'Lo que dice', que: '' }, { id: 'cambia', nombre: 'Lo que cambia', que: '' }, { id: 'afecta', nombre: 'A quién afecta', que: '' }, { id: 'opina', nombre: 'Quién opina qué', que: '' }, { id: 'despues', nombre: 'Lo que vino después', que: '' }],
      ideas: [
        { id: 'susp', papel: 'dice', n: 'Suspender no es limitar', d: 'El confinamiento general vació de contenido la libertad de circulación: eso es suspenderla.', fuente: 'https://www.tribunalconstitucional.es/NotasDePrensaDocumentos/NP_2021_076/2020-2054STC.pdf' },
        { id: 'votos', papel: 'dice', n: 'Seis votos contra cinco', d: 'Se aprobó por 6 votos a 5.', fuente: 'https://www.tribunalconstitucional.es/NotasDePrensaDocumentos/NP_2021_076/2020-2054STC.pdf' },
        { id: 'multas', papel: 'cambia', n: 'Las multas, anuladas', d: 'Las sanciones por saltarse el confinamiento quedaron sin base.', fuente: 'https://www.tribunalconstitucional.es/NotasDePrensaDocumentos/NP_2021_076/2020-2054STC.pdf' },
        { id: 'trampa_cifra', papel: 'afecta', n: 'Más de un millón de multas', d: 'Se pusieron más de 1,1 millones de propuestas de sanción.', fuente: '' },
        { id: 'vox', papel: 'opina', n: 'Vox, que recurrió', d: 'El grupo parlamentario de Vox presentó el recurso y celebró la sentencia.', quien: 'Vox', fuente: 'https://www.tribunalconstitucional.es/NotasDePrensaDocumentos/NP_2021_076/2020-2054STC.pdf' },
        { id: 'gob', papel: 'opina', n: 'El Gobierno defendió la alarma', d: 'Sostuvo que la alarma era el instrumento previsto para una pandemia.', quien: 'Gobierno de España', fuente: 'https://www.lamoncloa.gob.es/' },
        { id: 'particular', papel: 'opina', n: 'Los votos particulares', d: 'Cinco magistrados discreparon: veían una limitación intensa, no una suspensión.', quien: 'Juan José González Rivas y otros cuatro magistrados', fuente: 'https://www.tribunalconstitucional.es/NotasDePrensaDocumentos/NP_2021_076/2020-2054STC.pdf' },
        { id: 'segundo', papel: 'despues', n: 'También el segundo estado de alarma', d: 'En octubre de 2021 el TC anuló parte del segundo, por su prórroga de seis meses.', fecha: '2021-10-27', fuente: 'https://www.tribunalconstitucional.es/' }
      ],
      relaciones: [{ de: 'susp', a: 'centro', tipo: 'explica', porque: 'razón de la inconstitucionalidad' }, { de: 'centro', a: 'multas', tipo: 'consecuencia', porque: 'sin base las sanciones' }, { de: 'particular', a: 'susp', tipo: 'contradice', porque: 'limitación, no suspensión' }, { de: 'vox', a: 'centro', tipo: 'precede', porque: 'su recurso abrió el caso' }, { de: 'centro', a: 'segundo', tipo: 'precede', porque: 'misma doctrina' }],
      reflexiona: { escapa: [{ q: 'No dice que confinar estuviera mal', porque: 'dice que el instrumento era otro' }], contradice: [{ entre: ['susp', 'particular'], porque: 'suspender o limitar' }], nosabe: [{ q: '¿Qué haríamos en otra pandemia?', porque: 'no hay ley específica' }] },
      escenario: { principal: 'causa', porque: 'del recurso a las multas', otras: ['tiempo'] },
      sigue: [{ q: '¿Te devolvieron la multa en tu comunidad?', tipo: 'donde' }, { q: '¿Qué dice la Constitución del estado de excepción?', tipo: 'nosabe' }, { q: '¿Cruza con tu tema de Derecho constitucional?', tipo: 'cruza' }, { q: '¿Limitar o suspender? Decide tú', tipo: 'decide' }]
    }
  },
  {
    id: 'ia', entrada: '¿La IA nos va a quitar el trabajo?', tipo: 'ia',
    r: {
      tipo: 'ia', titulo: 'La IA y el trabajo', subtitulo: 'Lo que se ha medido, lo que se especula y quién dice qué.',
      centro: { n: '¿Destruirá la IA empleo o lo transformará?', sabe: 'Los primeros datos muestran efectos en empleos de entrada muy expuestos; el efecto total aún no se ve en las cifras de paro.', nosabe: 'Cuánto empleo nuevo creará.', estado: 'discutido' },
      papeles: [{ id: 'medido', nombre: 'Lo medido', que: '' }, { id: 'postura', nombre: 'Quién dice qué', que: '' }, { id: 'especula', nombre: 'Lo que se especula', que: '' }, { id: 'depende', nombre: 'De qué depende', que: '' }],
      ideas: [
        { id: 'canarios', papel: 'medido', n: 'Los jóvenes, primero', d: 'En los oficios más expuestos, el empleo de 22 a 25 años cayó un 13 % relativo desde 2022.', quien: 'Brynjolfsson, Chandar y Chen (Stanford)', fecha: '2025-08', fuente: 'https://digitaleconomy.stanford.edu/publications/canaries-in-the-coal-mine/' },
        { id: 'gpts', papel: 'medido', n: 'Tareas expuestas', d: 'Cerca del 80 % de los trabajadores de EE. UU. tiene al menos un 10 % de tareas expuestas.', quien: 'Eloundou, Manning, Mishkin y Rock', fecha: '2023-03', fuente: 'https://arxiv.org/abs/2303.10130' },
        { id: 'trampa_medido', papel: 'medido', n: 'Los programadores rinden más', d: 'Los programadores con IA son más rápidos.', fuente: '' },
        { id: 'acem', papel: 'postura', n: 'Acemoglu: efecto modesto', d: 'Calcula un aumento de productividad total modesto en diez años.', quien: 'Daron Acemoglu', fecha: '2024', fuente: 'https://economics.mit.edu/sites/default/files/2024-04/The%20Simple%20Macroeconomics%20of%20AI.pdf' },
        { id: 'amodei', papel: 'especula', n: 'Amodei: la mitad de los empleos de entrada', d: 'Advirtió de que la IA podría eliminar la mitad de los empleos de oficina de entrada en uno a cinco años.', quien: 'Dario Amodei', fecha: '2025-05', fuente: 'https://www.axios.com/2025/05/28/ai-jobs-white-collar-unemployment-anthropic' },
        { id: 'trampa_pron', papel: 'depende', n: 'En 2030 desaparecerá el 30 %', d: 'En 2030 habrá desaparecido uno de cada tres empleos.', fuente: '' },
        { id: 'adopcion', papel: 'depende', n: 'La velocidad de adopción', d: 'El efecto depende de cuánto tarden las empresas en reorganizar el trabajo.', quien: '', fuente: '' }
      ],
      relaciones: [{ de: 'canarios', a: 'centro', tipo: 'sostiene', porque: 'primer efecto medido' }, { de: 'acem', a: 'amodei', tipo: 'contradice', porque: 'modesto frente a rápido' }, { de: 'gpts', a: 'amodei', tipo: 'sostiene', porque: 'muchas tareas expuestas' }, { de: 'adopcion', a: 'acem', tipo: 'explica', porque: 'la adopción marca el ritmo' }],
      reflexiona: { escapa: [{ q: 'Expuesto no es sustituido', porque: 'una tarea expuesta puede ayudarte' }], contradice: [{ entre: ['acem', 'amodei'], porque: 'mismos datos, ritmos opuestos' }], nosabe: [{ q: '¿Qué empleos nuevos aparecerán?', porque: '' }] },
      escenario: { principal: 'constelacion', porque: 'lo medido frente a las posturas', otras: ['tiempo'] },
      sigue: [{ q: '¿Qué dicen los datos de empleo joven en España?', tipo: 'donde' }, { q: '¿Cómo afecta a lo que estudias, Periodismo?', tipo: 'cruza' }, { q: '¿Qué tareas de tu carrera están expuestas?', tipo: 'decide' }, { q: '¿Cuándo se verá en el paro?', tipo: 'nosabe' }]
    }
  },
  {
    id: 'meninas', entrada: 'Las Meninas', tipo: 'otro',
    r: {
      tipo: 'otro', tipo_libre: 'un cuadro', titulo: 'Las Meninas', subtitulo: 'Un cuadro que te mira mientras lo miras.',
      centro: { n: 'Las Meninas, de Velázquez (1656), en el Museo del Prado', sabe: 'Retrata a la infanta Margarita con su séquito y al propio pintor trabajando; en el espejo del fondo, los reyes.', nosabe: 'Qué está pintando Velázquez en el lienzo que no vemos.', estado: 'comprobado', quien: 'Museo del Prado', fuente: PRADO, fecha: '1656' },
      papeles: [{ id: 'obra', nombre: 'La obra', que: 'qué es y dónde está' }, { id: 'se_ve', nombre: 'Lo que se ve', que: 'quién es quién' }, { id: 'lectura', nombre: 'Lo que significa', que: 'las lecturas, con su autor' }, { id: 'influye', nombre: 'Lo que provocó', que: 'quién vino después' }],
      ideas: [
        { id: 'medidas', papel: 'obra', n: 'Un lienzo de casi tres metros', d: 'Mide 318 por 276 cm: las figuras son casi de tamaño natural.', fuente: PRADO, sala: 'corte' },
        { id: 'infanta', papel: 'se_ve', n: 'La infanta Margarita', d: 'En el centro, la hija de Felipe IV, atendida por dos meninas.', fuente: PRADO, sala: 'corte' },
        { id: 'espejo', papel: 'se_ve', n: 'El espejo del fondo', d: 'Refleja a Felipe IV y Mariana de Austria: están donde estás tú.', fuente: PRADO, sala: 'corte' },
        { id: 'pintor', papel: 'se_ve', n: 'Velázquez se pinta a sí mismo', d: 'Con la cruz de Santiago en el pecho, añadida después de su nombramiento.', fuente: PRADO, sala: 'corte', fecha: '1659' },
        { id: 'foucault', papel: 'lectura', n: 'Foucault: la representación', d: 'Abre «Las palabras y las cosas» con el cuadro como emblema de la representación clásica.', quien: 'Michel Foucault', fecha: '1966', fuente: 'https://www.britannica.com/topic/The-Order-of-Things', sala: 'lecturas' },
        { id: 'trampa_cita', papel: 'lectura', n: 'La teología de la pintura', d: 'Luca Giordano la llamó la teología de la pintura.', quien: 'Luca Giordano', cita: { texto: 'la teología de la pintura', autor: 'Luca Giordano', fuente: '' }, fuente: '', sala: 'lecturas' },
        { id: 'picasso', papel: 'influye', n: 'Las 58 Meninas de Picasso', d: 'En 1957 pintó una serie de 58 obras sobre el cuadro.', quien: 'Pablo Picasso', fecha: '1957', fuente: 'https://museupicassobcn.cat/es/coleccion/las-meninas', sala: 'lecturas' }
      ],
      relaciones: [{ de: 'espejo', a: 'infanta', tipo: 'amplia', porque: 'los reyes miran a su hija' }, { de: 'espejo', a: 'foucault', tipo: 'sostiene', porque: 'el espectador ocupa el lugar del rey' }, { de: 'centro', a: 'picasso', tipo: 'consecuencia', porque: 'la reinterpretación más famosa' }, { de: 'pintor', a: 'centro', tipo: 'amplia', porque: 'el pintor como noble' }],
      reflexiona: { escapa: [{ q: 'El cuadro va de pintar, no solo de la infanta', porque: 'el pintor se pone en el centro de la escena' }], contradice: [{ entre: ['espejo', 'foucault'], porque: 'reflejo de los reyes o del lienzo' }], nosabe: [{ q: '¿Qué pinta Velázquez?', porque: '' }] },
      escenario: { principal: 'museo', porque: 'del Alcázar de 1656 a Picasso', otras: ['constelacion', 'tiempo'], salas: [{ id: 'corte', n: 'El Alcázar, 1656', desde: '1656', hasta: '1659' }, { id: 'lecturas', n: 'Tres siglos mirándolo', desde: '1692', hasta: '1966' }] },
      sigue: [{ q: '¿En qué sala del Prado está y qué tiene al lado?', tipo: 'donde' }, { q: '¿Se cruza con tu tema del Siglo de Oro?', tipo: 'cruza' }, { q: '¿Qué pinta Velázquez en el lienzo que no vemos?', tipo: 'nosabe' }, { q: 'Saber más', tipo: '' }]
    }
  },
  {
    id: 'cielo', entrada: '¿Por qué el cielo es azul?', tipo: 'otro',
    r: {
      tipo: 'otro', tipo_libre: 'un fenómeno físico', titulo: 'El azul del cielo', subtitulo: 'La luz del sol rebota en el aire, y no toda por igual.',
      centro: { n: 'El cielo es azul por la dispersión de Rayleigh', sabe: 'Las moléculas del aire dispersan mucho más la luz de onda corta (azul) que la larga (roja).', nosabe: '', estado: 'comprobado', quien: 'NASA', fuente: 'https://spaceplace.nasa.gov/blue-sky/sp/' },
      papeles: [{ id: 'fenomeno', nombre: 'El fenómeno', que: '' }, { id: 'explicacion', nombre: 'La explicación', que: '' }, { id: 'prueba', nombre: 'Quién lo probó', que: '' }, { id: 'malentendido', nombre: 'Lo que se suele creer', que: '' }, { id: 'donde_mas', nombre: 'Dónde más se ve', que: '' }],
      ideas: [
        { id: 'luz', papel: 'fenomeno', n: 'La luz del sol trae todos los colores', d: 'La luz blanca es una mezcla de longitudes de onda.', fuente: 'https://spaceplace.nasa.gov/blue-sky/sp/' },
        { id: 'lambda4', papel: 'explicacion', n: 'La cuarta potencia', d: 'La dispersión crece con la inversa de la cuarta potencia de la longitud de onda: el azul (450 nm) se dispersa unas 5,5 veces más que el rojo (700 nm).', fuente: 'http://hyperphysics.phy-astr.gsu.edu/hbase/atmos/blusky.html' },
        { id: 'rayleigh', papel: 'prueba', n: 'Lord Rayleigh lo explicó', d: 'Publicó la explicación matemática en 1871.', quien: 'Lord Rayleigh', fecha: '1871', fuente: 'https://www.britannica.com/science/Rayleigh-scattering' },
        { id: 'tyndall', papel: 'prueba', n: 'Tyndall, antes, en el laboratorio', d: 'Reprodujo un azul parecido haciendo pasar luz por partículas finas.', quien: 'John Tyndall', fecha: '1859', fuente: 'https://www.britannica.com/biography/John-Tyndall' },
        { id: 'violeta', papel: 'malentendido', n: '¿Por qué no violeta?', d: 'El sol emite menos violeta, parte se absorbe arriba y el ojo es poco sensible a él.', fuente: 'https://spaceplace.nasa.gov/blue-sky/sp/' },
        { id: 'trampa_cifra', papel: 'malentendido', n: 'El violeta, 9,4 veces más', d: 'El violeta se dispersa 9,4 veces más que el rojo.', fuente: '' },
        { id: 'mar', papel: 'malentendido', n: 'No es el reflejo del mar', d: 'El cielo es azul también en el interior de los continentes.', fuente: 'https://spaceplace.nasa.gov/blue-sky/sp/' },
        { id: 'ocaso', papel: 'donde_mas', n: 'Los atardeceres rojos', d: 'Al atardecer la luz cruza más aire y pierde el azul por el camino.', fuente: 'https://spaceplace.nasa.gov/blue-sky/sp/' },
        { id: 'marte', papel: 'donde_mas', n: 'En Marte, al revés', d: 'Allí el polvo hace el cielo rojizo de día y azulado al atardecer.', fuente: 'https://mars.nasa.gov/resources/7988/blue-sunset-on-mars/' }
      ],
      relaciones: [{ de: 'luz', a: 'lambda4', tipo: 'explica', porque: 'mezcla de longitudes de onda' }, { de: 'lambda4', a: 'centro', tipo: 'explica', porque: 'el azul se dispersa más' }, { de: 'centro', a: 'ocaso', tipo: 'consecuencia', porque: 'más aire, menos azul' }, { de: 'tyndall', a: 'rayleigh', tipo: 'precede', porque: 'experimento antes de teoría' }, { de: 'violeta', a: 'lambda4', tipo: 'responde', porque: 'matiza la fórmula' }, { de: 'mar', a: 'centro', tipo: 'contradice', porque: 'creencia falsa' }],
      reflexiona: { escapa: [{ q: 'El color también depende del ojo', porque: 'por eso no lo vemos violeta' }], contradice: [{ entre: ['lambda4', 'violeta'], porque: 'la fórmula diría violeta' }], nosabe: [] },
      escenario: { principal: 'causa', porque: 'de la luz del sol al color que ves', otras: ['ideas'] },
      sigue: [{ q: '¿Por qué los atardeceres de Madrid son tan rojos?', tipo: 'donde' }, { q: '¿Cruza con tu tema de Óptica de 1º de Física?', tipo: 'cruza' }, { q: '¿Por qué las nubes son blancas?', tipo: 'nosabe' }, { q: 'Ponte a prueba: explica el atardecer', tipo: 'decide' }]
    }
  },
  {
    id: 'lisboa', entrada: '4 días en Lisboa en primavera', tipo: 'otro',
    r: {
      tipo: 'otro', tipo_libre: 'un viaje', titulo: 'Lisboa en cuatro días', subtitulo: 'Siete colinas, un río que parece mar y tranvías que suben a pulso.',
      centro: { n: 'Cuatro días en Lisboa en primavera', sabe: 'Primavera templada y con luz larga; la ciudad se recorre por barrios y se sale un día a Sintra.', nosabe: '', estado: 'comprobado' },
      papeles: [{ id: 'parada', nombre: 'Los sitios', que: 'por días' }, { id: 'moverse', nombre: 'Cómo moverse', que: '' }, { id: 'saber', nombre: 'Lo que hay que saber', que: '' }],
      ideas: [
        { id: 'castelo', papel: 'parada', n: 'Castelo de São Jorge', d: 'Desde la colina más alta del centro se ve el Tajo entero.', lugar: { n: 'Castelo de São Jorge', lat: 38.7139, lon: -9.1335 }, dia: 1, orden: 1, fuente: 'https://castelodesaojorge.pt/' },
        { id: 'alfama', papel: 'parada', n: 'Alfama y el fado', d: 'El barrio más antiguo, bajando a pie desde el castillo.', lugar: { n: 'Alfama', lat: 38.7118, lon: -9.13 }, dia: 1, orden: 2, fuente: 'https://www.visitlisboa.com/' },
        { id: 'jeronimos', papel: 'parada', n: 'Monasterio de los Jerónimos', d: 'El gótico manuelino pagado con el comercio de las especias.', lugar: { n: 'Mosteiro dos Jerónimos', lat: 38.6979, lon: -9.2068 }, dia: 2, orden: 1, fuente: 'https://whc.unesco.org/en/list/263/' },
        { id: 'belem', papel: 'parada', n: 'Torre de Belém', d: 'Defendía la entrada del puerto desde el siglo XVI.', lugar: { n: 'Torre de Belém', lat: 38.6916, lon: -9.216 }, dia: 2, orden: 2, fuente: 'https://whc.unesco.org/en/list/263/' },
        { id: 'pena', papel: 'parada', n: 'Palacio da Pena, en Sintra', d: 'El palacio romántico en lo alto de la sierra.', lugar: { n: 'Palácio da Pena', lat: 38.7876, lon: -9.3906 }, dia: 3, orden: 1, fuente: 'https://www.parquesdesintra.pt/' },
        { id: 'oceanario', papel: 'parada', n: 'Oceanário', d: 'Uno de los grandes acuarios de Europa, en el Parque das Nações.', lugar: { n: 'Oceanário de Lisboa', lat: 38.7635, lon: -9.0937 }, dia: 4, orden: 1, fuente: 'https://www.oceanario.pt/' },
        { id: 'trampa_lugar', papel: 'parada', n: 'Un mirador escondido', d: 'Un mirador que pocos conocen.', lugar: { n: '?', lat: 0, lon: 0 }, dia: 4, orden: 2, fuente: 'https://www.visitlisboa.com/' },
        { id: 'tranvia', papel: 'moverse', n: 'El tranvía 28', d: 'Cruza Alfama, Baixa y Estrela; mejor a primera hora.', fuente: 'https://www.carris.pt/' },
        { id: 'trampa_precio', papel: 'saber', n: 'La Viva Viagem', d: 'La tarjeta de transporte cuesta 0,50 € y el viaje 1,80 €.', fuente: '' }
      ],
      relaciones: [{ de: 'castelo', a: 'alfama', tipo: 'ruta', porque: 'bajando a pie' }, { de: 'jeronimos', a: 'belem', tipo: 'ruta', porque: 'diez minutos andando' }, { de: 'tranvia', a: 'alfama', tipo: 'ejemplo', porque: 'el 28 la atraviesa' }, { de: 'jeronimos', a: 'castelo', tipo: 'amplia', porque: 'dos Lisboas, medieval y de los descubrimientos' }],
      reflexiona: { escapa: [{ q: 'Lisboa son cuestas', porque: 'calzado cómodo' }], contradice: [], nosabe: [{ q: '¿Habrá colas en Semana Santa?', porque: '' }] },
      escenario: { principal: 'mapa', porque: 'cuatro días, cuatro zonas', otras: ['tiempo'] },
      sigue: [{ q: '¿Cuánto se tarda en tren desde Madrid?', tipo: 'donde' }, { q: '¿Qué queda del terremoto de 1755, de tu tema de la Ilustración?', tipo: 'cruza' }, { q: '¿Qué día cierran los Jerónimos?', tipo: 'nosabe' }, { q: 'Cambia el orden de los días a tu gusto', tipo: 'decide' }]
    }
  },
  {
    id: 'barca', entrada: '¿Por qué el Barça de Guardiola cambió el fútbol?', tipo: 'otro',
    r: {
      tipo: 'otro', tipo_libre: 'una idea de juego', titulo: 'El Barça de Guardiola', subtitulo: 'Cuando tener el balón se convirtió en la mejor defensa.',
      centro: { n: 'Por qué el Barça de Guardiola (2008-2012) cambió el fútbol', sabe: 'Ganó 14 títulos en cuatro temporadas con una idea de posesión y presión que copiaron selecciones y clubes.', nosabe: 'Cuánto se debió a la idea y cuánto a Messi.', estado: 'comprobado', quien: 'FC Barcelona', fuente: 'https://www.fcbarcelona.es/es/club/historia/' },
      papeles: [{ id: 'idea', nombre: 'La idea', que: '' }, { id: 'en_campo', nombre: 'Cómo se ve en el campo', que: '' }, { id: 'raiz', nombre: 'De dónde viene', que: '' }, { id: 'huella', nombre: 'Lo que cambió después', que: '' }, { id: 'voces', nombre: 'Quién dice qué', que: '' }],
      ideas: [
        { id: 'cruyff', papel: 'raiz', n: 'La herencia de Cruyff', d: 'El Dream Team de Johan Cruyff (1988-1996) fijó el 4-3-3 y la salida desde atrás.', quien: 'Johan Cruyff', fecha: '1988', fuente: 'https://www.fcbarcelona.es/es/club/historia/' },
        { id: 'posicion', papel: 'idea', n: 'Juego de posición', d: 'Ocupar zonas para tener siempre un pase libre: el balón se mueve, el rival corre.', fuente: 'https://www.britannica.com/biography/Pep-Guardiola' },
        { id: 'presion', papel: 'en_campo', n: 'Presión tras pérdida', d: 'Recuperar el balón en los segundos siguientes a perderlo, cerca del área rival.', campo: { x: 50, y: 78 }, fuente: 'https://www.britannica.com/biography/Pep-Guardiola' },
        { id: 'falso9', papel: 'en_campo', n: 'Messi, falso nueve', d: 'Bajaba a recibir entre líneas; el día del 2-6 en el Bernabéu.', campo: { x: 50, y: 70 }, fecha: '2009-05-02', fuente: 'https://www.uefa.com/' },
        { id: 'busquets', papel: 'en_campo', n: 'Busquets, el pivote', d: 'El que da sentido a la posesión: siempre ofrece el pase.', campo: { x: 50, y: 45 }, fuente: 'https://www.fcbarcelona.es/es/club/historia/' },
        { id: 'xavi', papel: 'en_campo', n: 'Xavi e Iniesta, los interiores', d: 'Pausa y último pase entre líneas.', campo: { x: 35, y: 58 }, fuente: 'https://www.fcbarcelona.es/es/club/historia/' },
        { id: 'sextete', papel: 'huella', n: 'El sextete de 2009', d: 'Seis títulos en un mismo año natural, el primero de la historia.', fecha: '2009', fuente: 'https://www.fcbarcelona.es/es/club/historia/' },
        { id: 'espana', papel: 'huella', n: 'La España campeona del mundo', d: 'La base del Barça llevó la idea a la selección campeona en 2010.', fecha: '2010-07-11', fuente: 'https://www.fifa.com/' },
        { id: 'mourinho', papel: 'voces', n: 'El contraestilo de Mourinho', d: 'El Inter de 2010 y el Madrid de 2011 enseñaron cómo frenarlo.', quien: 'José Mourinho', fuente: 'https://www.uefa.com/' },
        { id: 'trampa_post', papel: 'voces', n: 'Era aburrido', d: 'Hay quien decía que tanta posesión era aburrida.', quien: '' }
      ],
      relaciones: [{ de: 'cruyff', a: 'posicion', tipo: 'explica', porque: 'la misma escuela' }, { de: 'posicion', a: 'presion', tipo: 'consecuencia', porque: 'juntos tras el pase' }, { de: 'busquets', a: 'xavi', tipo: 'sostiene', porque: 'el pivote libera a los interiores' }, { de: 'falso9', a: 'sextete', tipo: 'explica', porque: 'el gol bajando a recibir' }, { de: 'centro', a: 'espana', tipo: 'consecuencia', porque: 'la idea pasa a la selección' }, { de: 'mourinho', a: 'posicion', tipo: 'responde', porque: 'bloque bajo y contragolpe' }],
      reflexiona: { escapa: [{ q: 'La presión importa tanto como la posesión', porque: 'sin ella la posesión no es dominio' }], contradice: [{ entre: ['posicion', 'mourinho'], porque: 'dos maneras de ganar' }], nosabe: [{ q: '¿Habría funcionado sin Messi?', porque: '' }] },
      escenario: { principal: 'campo', porque: 'la idea se entiende viéndola en el césped', otras: ['tiempo', 'causa'] },
      sigue: [{ q: '¿Qué equipos de LaLiga juegan hoy así?', tipo: 'donde' }, { q: '¿Cruza con tu tema de la España de 2010?', tipo: 'cruza' }, { q: '¿Habría funcionado sin Messi?', tipo: 'nosabe' }, { q: 'Coloca tú a los once en el campo', tipo: 'decide' }]
    }
  }
];

// envoltorio de la API de Anthropic (lo que devuelve el intermediario)
export const respuesta = (obj, o = {}) => ({ model: o.model || 'claude-haiku-5-5', modelo_bedrock: o.bedrock || 'eu.anthropic.claude-haiku-4-5-20251001-v1:0', content: [{ type: 'text', text: o.texto || '<json>' + JSON.stringify(obj) + '</json>' }], usage: o.usage || { input_tokens: 4200, output_tokens: 3100, server_tool_use: { web_search_requests: 2 } } });
