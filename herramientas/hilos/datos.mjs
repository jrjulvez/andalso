// Datos de las pruebas de motor/hilos.js: los seis tipos de entrada de docs/equipo/CONCEPTO.md, dos de fuera
// («Las Meninas» y «¿por qué el cielo es azul?», pedidos por el fundador: «vale para todo») y uno sin nada escrito a mano
// en la base de reglas («Mediterráneo», de Serrat), para ver que la estructura del tema basta. Sin red y sin IA.
import fs from 'fs';

// Constantinopla, tal cual está en docs/contenido (comprobado a mano). Aquí, sin sus opciones grabadas y con otro id, para probar las reglas solas;
// los ejemplos grabados se prueban aparte, con CONTENIDO.
const lee = id => JSON.parse(fs.readFileSync(new URL(`../../docs/contenido/${id}.json`, import.meta.url)));
export const CONTENIDO = Object.fromEntries(['constantinopla-1453', 'libre-albedrio', 'ia-entender', 'roma-constantinopla', 'guernica-1937', 'biblioteca-alejandria', 'desamortizacion-mendizabal', 'desastre-98', 'constitucion-1978'].map(id => [id, lee(id)]));
const constantinopla = Object.assign({}, CONTENIDO['constantinopla-1453'], { id: 'constantinopla', titulo: 'La caída de Constantinopla', opciones: [] });

export const TEMAS = {
  noticia: {
    id: 'apagon', tipo: 'hecho', titulo: 'El apagón del 28 de abril', clase: 'noticia',
    centro: { n: 'La Península Ibérica se quedó sin luz el 28 de abril de 2025 a las 12:33', a: '2025' },
    ideas: [
      { id: 'tension', lado: 'explica', n: 'Una oscilación de tensión en el sur', a: '12:33' },
      { id: 'desconex', lado: 'explica', n: 'Las centrales se desconectan en cascada', a: '12:33' },
      { id: 'trenes', lado: 'provoca', n: 'Trenes parados y semáforos apagados', a: '28 abr 2025' },
      { id: 'hospitales', lado: 'provoca', n: 'Los hospitales tiran de generadores' },
      { id: 'ree', lado: 'voces', n: 'Red Eléctrica' }, { id: 'gob', lado: 'voces', n: 'El comité de análisis del Gobierno' },
      { id: 'causa', lado: 'falta', n: '¿Qué disparó la primera desconexión?' },
      { id: 'vuelta', lado: 'viene', n: 'La luz vuelve casi del todo de madrugada', a: '29 abr 2025' }
    ],
    relaciones: [{ de: 'tension', a: 'desconex', tipo: 'explica' }, { de: 'desconex', a: 'trenes', tipo: 'consecuencia' }, { de: 'ree', a: 'causa', tipo: 'explica' }]
  },
  hecho: constantinopla,
  filosofica: {
    id: 'albedrio', tipo: 'pregunta', titulo: '¿Tenemos libre albedrío?', clase: 'filosofia',
    centro: '¿Tenemos libre albedrío?',
    ideas: [
      { id: 'libet', lado: 'sostienen', n: 'El experimento de Libet', a: '1983' },
      { id: 'neuro', lado: 'sostienen', n: 'El cerebro decide antes de que lo sepas', a: '2008' },
      { id: 'determ', lado: 'posturas', n: 'El determinismo duro' }, { id: 'liber', lado: 'posturas', n: 'El libertarismo' }, { id: 'compat', lado: 'posturas', n: 'El compatibilismo' },
      { id: 'quees', lado: 'depende', n: 'Qué llamas «elegir»' },
      { id: 'abierto', lado: 'abierto', n: '¿Puede la neurociencia zanjarlo?' }
    ],
    relaciones: [{ de: 'libet', a: 'determ', tipo: 'explica' }, { de: 'neuro', a: 'determ', tipo: 'explica' }, { de: 'quees', a: 'compat', tipo: 'explica' }]
  },
  geopolitica: {
    id: 'taiwan', tipo: 'pregunta', titulo: '¿Por qué importa Taiwán?', clase: 'geopolitica',
    centro: '¿Por qué importa Taiwán?',
    ideas: [
      { id: 'chips', lado: 'sostienen', n: 'TSMC fabrica la mayoría de los chips más avanzados' },
      { id: 'estrecho', lado: 'sostienen', n: 'El estrecho, una ruta comercial clave' },
      { id: 'pekin', lado: 'posturas', n: 'Pekín la considera una provincia' }, { id: 'taipei', lado: 'posturas', n: 'Taipéi tiene gobierno y ejército propios' },
      { id: 'eeuu', lado: 'depende', n: 'La ambigüedad estratégica de Washington' },
      { id: 'abierto', lado: 'abierto', n: '¿Cuánto aguanta el statu quo?' }
    ],
    relaciones: [{ de: 'chips', a: 'eeuu', tipo: 'explica' }, { de: 'pekin', a: 'abierto', tipo: 'explica' }]
  },
  sentencia: {
    id: 'suelo', tipo: 'hecho', titulo: 'La sentencia de las cláusulas suelo', clase: 'sentencia',
    centro: { n: 'El TJUE obliga a devolver todo lo cobrado por las cláusulas suelo', a: '21 dic 2016' },
    ideas: [
      { id: 'ts2013', lado: 'explica', n: 'El Supremo limitó la devolución a 2013', a: '9 may 2013', fuente: 'si' },
      { id: 'dir', lado: 'explica', n: 'La Directiva 93/13 sobre cláusulas abusivas', a: '1993', fuente: 'si' },
      { id: 'devol', lado: 'provoca', n: 'Devoluciones a cientos de miles de familias', marca: 'sin confirmar' },
      { id: 'banca', lado: 'voces', n: 'La banca' }, { id: 'consum', lado: 'voces', n: 'Las asociaciones de consumidores' },
      { id: 'cuanto', lado: 'falta', n: '¿Cuánto se ha devuelto de verdad?' },
      { id: 'rdl', lado: 'viene', n: 'El decreto de devolución extrajudicial', a: '2017' }
    ],
    relaciones: [{ de: 'ts2013', a: 'centro', tipo: 'contradice' }, { de: 'dir', a: 'centro', tipo: 'explica' }, { de: 'consum', a: 'devol', tipo: 'explica' }]
  },
  ia: {
    id: 'iatrabajo', tipo: 'pregunta', titulo: '¿La IA va a quitar trabajos?', clase: 'ia',
    centro: '¿La IA va a quitar trabajos?',
    ideas: [
      { id: 'tareas', lado: 'sostienen', n: 'Lo que se automatiza son tareas, no oficios enteros' },
      { id: 'estudios', lado: 'sostienen', n: 'Los estudios no se ponen de acuerdo en la cifra' },
      { id: 'pesim', lado: 'posturas', n: 'Desaparecerán muchos empleos de oficina' }, { id: 'optim', lado: 'posturas', n: 'Cambiarán los empleos más que desaparecer' },
      { id: 'ritmo', lado: 'depende', n: 'El ritmo al que lo adopten las empresas' },
      { id: 'abierto', lado: 'abierto', n: '¿Qué oficios nuevos saldrán?' }
    ],
    relaciones: [{ de: 'tareas', a: 'optim', tipo: 'explica' }, { de: 'estudios', a: 'pesim', tipo: 'explica' }, { de: 'ritmo', a: 'pesim', tipo: 'explica' }]
  },
  meninas: {
    id: 'meninas', tipo: 'hecho', titulo: 'Las Meninas', clase: 'obra',
    centro: { n: 'Velázquez pinta Las Meninas en 1656', a: '1656' },
    ideas: [
      { id: 'infanta', lado: 'explica', n: 'La infanta Margarita en el centro' },
      { id: 'pintor', lado: 'explica', n: 'El pintor se pinta a sí mismo' },
      { id: 'espejo', lado: 'falta', n: 'El espejo del fondo' },
      { id: 'prado', lado: 'provoca', n: 'Pasa a la colección real y luego al Prado', a: '1819' },
      { id: 'palomino', lado: 'voces', n: 'Palomino, su primer biógrafo' }, { id: 'giordano', lado: 'voces', n: 'Luca Giordano: «la teología de la pintura»' },
      { id: 'picasso', lado: 'viene', n: 'Picasso y su serie', a: '1957' }
    ],
    relaciones: [{ de: 'pintor', a: 'centro', tipo: 'explica' }, { de: 'giordano', a: 'pintor', tipo: 'amplia' }, { de: 'giordano', a: 'centro', tipo: 'amplia' }]
  },
  cielo: {
    id: 'cielo', tipo: 'pregunta', titulo: '¿Por qué el cielo es azul?', clase: 'ciencia',
    centro: '¿Por qué el cielo es azul?',
    ideas: [
      { id: 'disp', lado: 'sostienen', n: 'La dispersión de Rayleigh' },
      { id: 'onda', lado: 'sostienen', n: 'La luz azul tiene la onda más corta que vemos bien' },
      { id: 'ojo', lado: 'depende', n: 'Cómo ve el color el ojo humano' },
      { id: 'mar', lado: 'posturas', n: 'Porque refleja el mar' }, { id: 'aire', lado: 'posturas', n: 'Porque el aire dispersa la luz' },
      { id: 'atard', lado: 'abierto', n: '¿Por qué se pone rojo al atardecer?' }
    ],
    relaciones: [{ de: 'disp', a: 'aire', tipo: 'explica' }, { de: 'onda', a: 'disp', tipo: 'explica' }, { de: 'ojo', a: 'aire', tipo: 'amplia' }]
  },
  // sin nada escrito a mano: solo la estructura, la época y el perfil
  cancion: {
    id: 'mediterraneo', tipo: 'hecho', titulo: '«Mediterráneo», de Serrat', clase: 'obra',
    centro: { n: 'Serrat publica el disco «Mediterráneo» en 1971', a: '1971' },
    ideas: [
      { id: 'bloqueo', lado: 'explica', n: 'Grabado tras su choque con Eurovisión', a: '1968' },
      { id: 'calella', lado: 'explica', n: 'Compuesto en un hotel de Calella', a: '1970' },
      { id: 'himno', lado: 'provoca', n: 'Se convierte en himno popular' },
      { id: 'critica', lado: 'voces', n: 'La crítica musical de la época' }, { id: 'lista', lado: 'voces', n: 'La lista de los mejores discos en castellano' },
      { id: 'por', lado: 'falta', n: '¿Por qué conecta tanto fuera de Cataluña?' },
      { id: 'sigue', lado: 'viene', n: 'Fija en las listas de mejores discos en castellano' }
    ],
    relaciones: [{ de: 'calella', a: 'centro', tipo: 'explica' }, { de: 'lista', a: 'sigue', tipo: 'explica' }]
  }
};

export const PERFILES = {
  bach: { pais: 'España', estudia: '2.º de Bachillerato', temas: ['La Reconquista', 'La Segunda República', 'Kant'] },
  derecho: { pais: 'España', estudia: '3.º de Derecho', temas: ['Derecho romano', 'La Constitución de 1978', 'El Tribunal de Justicia de la UE'] },
  curioso: { pais: 'España', temas: ['La Ruta de la Seda', 'Chernóbil', 'Los templarios'] }
};

// lo que ya ha preguntado cada uno en cada tema (el curioso pregunta mucho «por qué»)
export const HISTORIAL = {
  curioso: {
    hecho: ['¿Por qué cayó Constantinopla?', '¿Por qué no llegó la ayuda de Venecia?', '¿Por qué eran tan buenos los cañones de Urbano?'],
    noticia: ['¿Por qué se fue la luz?', '¿Por qué tardó tanto en volver?'],
    cielo: ['¿Por qué el cielo es azul?']
  },
  bach: { filosofica: ['¿Qué demostró Libet?', '¿Quién defiende el determinismo duro?'] },
  derecho: { sentencia: ['¿Por qué el Supremo limitó la devolución?'] }
};
