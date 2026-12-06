// and also · MOTOR · ARTICULAR: lo que traes (cualquier cosa) → un esquema que relaciona ideas, con la forma que le va.
// Lo manda docs/equipo/CONCEPTO.md: «vale para todo» y «la app se adapta al tema». No es un catálogo de seis plantillas:
// los seis tipos de prueba (noticia, hecho histórico, filosófica, geopolítica, sentencia, IA) van en el prompt como EJEMPLOS
// GUÍA, y la IA decide la forma (los papeles de las ideas) y el escenario en que se pinta (mapa, tiempo, museo, constelación,
// campo, actores, causa o ideas) a partir de la entrada. Un cuadro, una canción, un fenómeno físico o un viaje se articulan igual.
//
// Uso (navegador: window.andalsoMotor.articular; Node: require):
//   const A = require('./motor/articular.js');
//   A.reconoce('¿tenemos libre albedrío?')            → { tipo: 'filosofica', pista: '…' }   (pista local, sin IA; la IA decide)
//   A.cuerpo(entrada, { perfil, previo, modelo })      → cuerpo de mensajes de Anthropic, listo para POST a api.andalso.news
//   A.lee(textoDeLaIA, { entrada, previo })            → esquema leído, reparado y verificado (puro, sin red)
//   await A.articula(entrada, { llama, perfil, previo }) → lo mismo de una vez; llama(cuerpo) devuelve la respuesta de la API
// entrada: un texto o { texto, url, leido: { titulo, desc, texto } }.
// perfil: { donde, estudia, otros: [títulos de sus temas], antes: [lo que ya ha preguntado] } → opciones personales, no genéricas.
// previo: un esquema ya articulado del mismo tema → la IA añade ideas nuevas y las une con las que había (el tema crece).
//
// Lo que devuelve (esquema):
//   { tipo, tipo_libre, titulo, subtitulo,
//     centro: { n, sabe, nosabe, estado, quien, fuente, fecha },
//     papeles: [{ id, nombre, que }],                       ← la forma que ha elegido para ESTA entrada
//     ideas: [{ id, papel, n, d, quien, fecha, lugar:{n,lat,lon}, dia, orden, sala, campo:{x,y}, cita:{texto,autor,fuente}, fuente, estado }],
//     relaciones: [{ de, a, tipo, porque }],                ← de/a son ids de ideas, 'centro' o ids del previo
//     reflexiona: { escapa:[{q,porque}], contradice:[{entre:[id,id],porque}], nosabe:[{q,porque}] },
//     escenario: { principal, porque, otras:[…], salas:[{id,n,desde,hasta}], pedido, viable:{…} },
//     sigue: [{ q, tipo }],
//     verificacion: { descartadas:[{id,n,motivo}], avisos:[…], neutralidad:{ ok, avisos } },
//     coste: { modelo, modelo_real, usd, entrada, salida, busquedas, segundos } }
(function (raiz) {
  const MODELO = 'claude-haiku-5-5';
  const SISTEMA = 'Eres el motor de and also: articulas lo que trae la persona en un esquema de ideas verificado. Responde SOLO con JSON dentro de <json></json>.';

  // ---------- los ejemplos guía (no un switch cerrado) ----------
  // Cada uno: cómo se reconoce de un vistazo, su forma propia (papeles) y el escenario que suele irle.
  const TIPOS = {
    noticia: { nombre: 'Noticia de actualidad', papeles: ['comprobacion', 'explica', 'provoco', 'voces', 'nosabe', 'despues'], escenario: 'causa', guia: 'el hecho en el centro con su comprobación (es así o no, quién lo dice, fuente y fecha); alrededor, de dónde viene, qué provoca y a quién le toca (con cifras), quién dice qué (todas las partes), lo que no se sabe y lo que viene (con fecha confirmada).' },
    hecho: { nombre: 'Hecho histórico', papeles: ['comprobacion', 'contexto', 'explica', 'provoco', 'voces', 'nosabe', 'despues'], escenario: 'tiempo', guia: 'comprobación del centro (fecha exacta, fuente); el contexto de la época; las causas; lo que provocó y a quién le tocó; qué dicen los historiadores (con nombre) y en qué discrepan; lo que vino después, con fechas. Si es una época larga, museo por salas; si es un lugar, mapa.' },
    filosofica: { nombre: 'Pregunta filosófica', papeles: ['postura', 'argumento', 'contraargumento', 'depende', 'sostiene', 'nosabe'], escenario: 'constelacion', guia: 'en el centro, la pregunta y en qué consiste; las posturas con su autor y obra (con fecha), los argumentos de cada una y los contraargumentos que se le hacen, de qué depende (definiciones, supuestos) y los datos empíricos que la tocan, si los hay. Ninguna postura gana: la persona decide.' },
    geopolitica: { nombre: 'Duda geopolítica', papeles: ['actor', 'interes', 'historia', 'voces', 'escenario', 'nosabe'], escenario: 'actores', guia: 'los actores (países, bloques, empresas, organismos) con su interés concreto y su posición (con "lugar" si tienen sede); la historia que lo explica, con fechas; quién dice qué; los escenarios posibles, cada uno atribuido a quien lo plantea y marcado "especulativo"; lo que no se sabe. Neutralidad entre todos.' },
    sentencia: { nombre: 'Sentencia o decisión', papeles: ['dice', 'cambia', 'afecta', 'opina', 'despues', 'nosabe'], escenario: 'causa', guia: 'qué dice exactamente (tribunal u órgano, fecha, número si lo hay, con fuente oficial); qué cambia respecto a antes; a quién afecta (con cifras si las hay); quién opina qué (partes, juristas, votos particulares, con nombre); lo que viene (recursos, plazos, aplicación).' },
    ia: { nombre: 'Pregunta sobre la IA y su futuro', papeles: ['medido', 'postura', 'especula', 'depende', 'nosabe'], escenario: 'constelacion', guia: 'separa lo MEDIDO (estudios, pruebas, cifras, con fuente y fecha) de lo ESPECULADO; las posturas de investigadores con nombre (y dónde lo dijeron); lo especulado siempre con quién lo plantea y "especulativo"; de qué depende. NUNCA un pronóstico tuyo ni una fecha futura que no sea de alguien con nombre.' },
    otro: { nombre: 'Otra cosa', papeles: [], escenario: 'ideas', guia: 'decide TÚ los 3 a 6 papeles que mejor la articulan. Ejemplos: un cuadro → la obra (autor, fecha, dónde está), lo que se ve, lo que significa (lecturas, con quién las propone), cómo se hizo, lo que influyó en otros; un fenómeno de la ciencia → el fenómeno, la explicación, la prueba o el experimento, los malentendidos, dónde más se ve; un viaje → los sitios por días con su orden, cómo moverse, lo que hay que saber; un deporte o un equipo → la idea de juego, quién la trae, cómo se ve en el campo, qué cambió después; una canción o una frase → de dónde viene, qué dice, quién la usa y cómo.' }
  };
  // papeles conocidos (la IA puede declarar otros propios para su entrada)
  const PAPELES = {
    comprobacion: 'La comprobación', contexto: 'El contexto', explica: 'Lo que lo explica', provoco: 'Lo que provocó', voces: 'Quién dice qué',
    nosabe: 'Lo que no se sabe', despues: 'Lo que vino después', postura: 'Una postura', argumento: 'Un argumento', contraargumento: 'Lo que se le objeta',
    depende: 'De qué depende', sostiene: 'Lo que lo sostiene', contradice: 'Lo que lo contradice', actor: 'Quién está en juego', interes: 'Lo que le interesa',
    historia: 'De dónde viene', escenario: 'Lo que puede pasar', dice: 'Lo que dice', cambia: 'Lo que cambia', afecta: 'A quién afecta',
    opina: 'Quién opina qué', medido: 'Lo medido', especula: 'Lo que se especula'
  };
  const CON_QUIEN = new Set(['voces', 'postura', 'opina', 'actor', 'especula', 'escenario']); // sin «quien», no se sostienen
  const OPINAN = new Set(['voces', 'postura', 'opina']);
  const FUTURIBLES = new Set(['escenario', 'especula']);                                       // siempre «especulativo» y atribuidos
  const ESTADOS = ['comprobado', 'a medias', 'no es así', 'discutido', 'opinión', 'sin confirmar', 'especulativo', 'previsto', 'leyenda'];
  const RELACIONES = ['explica', 'consecuencia', 'contradice', 'sostiene', 'responde', 'amplia', 'ejemplo', 'depende', 'precede', 'ruta'];
  const CAUSALES = new Set(['explica', 'consecuencia']);

  // ---------- los escenarios: la forma sigue al tema (CONCEPTO.md, «La app se adapta al tema») ----------
  // pinta: qué función de motor/vistas.js lo dibuja hoy, mientras el escenario no tenga la suya.
  const ESCENARIOS = {
    mapa: { nombre: 'Mapa', pinta: 'mapa', para: 'un viaje, un lugar, una ruta o algo que pasa por el mundo', pide: 'CADA SITIO es una idea propia (nunca «día 1» con varios sitios dentro) con "lugar":{"n","lat","lon"} exactos (4 decimales), al menos 5; en un viaje, cada sitio con "dia" (1, 2, 3…) y "orden" dentro del día, y relaciones "ruta" entre sitios seguidos del mismo día' },
    tiempo: { nombre: 'Línea del tiempo', pinta: 'tiempo', para: 'la historia de algo, una sucesión de hechos', pide: 'cada idea con "fecha" (AAAA, AAAA-MM o AAAA-MM-DD; antes de Cristo, con signo: "-0399")' },
    museo: { nombre: 'Museo por épocas', pinta: 'tiempo', para: 'una época, un imperio, una obra o una figura contada por salas', pide: 'en "escenario.salas" de 3 a 5 salas {"id","n","desde","hasta"} y cada idea con "sala" (id de su sala)' },
    constelacion: { nombre: 'Constelación de posturas', pinta: 'red', para: 'ideas, filosofía, debates, arte y su significado', pide: 'posturas y argumentos con "quien"; muchas relaciones "sostiene", "responde" y "contradice"' },
    campo: { nombre: 'El campo', pinta: 'red', para: 'el fútbol u otro deporte de equipo: tácticas, ideas de juego, partidos', pide: 'al menos 4 ideas que ocurren en el césped (un puesto, un movimiento, una zona: el pivote, el falso nueve, la presión arriba, los extremos abiertos) con "campo":{"x","y"} (0-100; x de banda izquierda a derecha, y de la portería propia al ataque); nunca alineaciones ni plantillas actuales sin comprobar' },
    actores: { nombre: 'Mapa de actores', pinta: 'red', para: 'geopolítica, conflictos, negociaciones: quién está en juego y qué quiere', pide: 'cada actor es una idea propia con "papel":"actor", "quien" = el actor (país, bloque, empresa, organismo) y su interés en "d"; si tiene sede, "lugar"; al menos 3 actores y relaciones entre ellos' },
    causa: { nombre: 'Causa y efecto', pinta: 'causa', para: 'por qué pasa algo: ciencia, economía, decisiones y sus efectos', pide: 'cadenas de relaciones "explica" y "consecuencia" (de la causa al efecto)' },
    ideas: { nombre: 'Mapa de ideas', pinta: 'red', para: 'lo que no encaja en los demás', pide: 'relaciones variadas entre ideas' }
  };

  // ---------- reconocer (una pista local y barata; la última palabra es de la IA) ----------
  const sinAcentos = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const textoDe = e => typeof e === 'string' ? e : [e && e.texto, e && e.url, e && e.leido && e.leido.titulo, e && e.leido && e.leido.desc].filter(Boolean).join(' ');
  const PISTAS = [
    ['sentencia', /\b(sentencia|tribunal|supremo|constitucional|tjue|audiencia nacional|fallo|recurso de|auto judicial|condena(do|da)?|absuelt|jurisprudencia|decreto|real decreto|boe)\b/],
    ['ia', /\b(ia|i\.a\.|inteligencia artificial|agi|superinteligencia|llms?|modelos? de lenguaje|chatgpt|claude|gemini|openai|anthropic|deepmind|aprendizaje automatico|redes neuronales)\b/],
    ['geopolitica', /\b(taiwan|ucrania|rusia|china|otan|nato|israel|gaza|iran|corea del norte|sahel|groenlandia|aranceles|geopolitic|frontera|sanciones|onu|brics|union europea|estrecho)\b/],
    ['filosofica', /\b(libre albedrio|existe dios|sentido de la vida|conciencia|etica|moral(mente)?|el bien|la verdad|la justicia|la felicidad|identidad personal|determinismo|filosof|es justo|deberiamos|la muerte|el alma)\b/],
    ['hecho', /\b(siglo [ivxlc]+|a\.? ?c\.?|d\.? ?c\.?|imperio|batalla|cayo|conquist|reinado|rey|reina|revolucion|guerra civil|dinastia|faraon|romanos?|medieval|edad media)\b|\b(1[0-8]\d\d|[1-9]\d\d)\b/],
    ['noticia', /https?:\/\/|\d\s*%|\b(euribor|ipc|paro|bolsa|ibex|hoy|ayer|esta semana|este lunes|este martes|este miercoles|este jueves|este viernes|anuncia|segun|ultima hora|el gobierno|ministr[oa]|elecciones|20[2-3]\d)\b/]
  ];
  function reconoce(entrada) {
    const t = sinAcentos(textoDe(entrada));
    for (const [tipo, re] of PISTAS) { const m = re.exec(t); if (m) return { tipo, pista: m[0] }; }
    return { tipo: 'otro', pista: '' };
  }

  // ---------- el prompt ----------
  const hoyISO = h => (h ? new Date(h) : new Date()).toISOString().slice(0, 10);
  function hoyTxt(h) { const d = h ? new Date(h) : new Date(); return d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' }); }
  function perfilTxt(p) {
    p = p || {}; const l = [`Vive en ${p.donde || 'España'}.`];
    if (p.estudia) l.push(`Estudia: ${p.estudia}.`);
    if ((p.otros || []).length) l.push(`Sus otros temas: ${p.otros.map(x => '«' + x + '»').join(', ')}.`);
    if ((p.antes || []).length) l.push(`Ya ha preguntado: ${p.antes.map(x => '«' + x + '»').join(', ')}.`);
    return l.join(' ');
  }
  function previoTxt(pr) {
    if (!pr || !(pr.ideas || []).length) return '';
    return `ESQUEMA QUE YA TIENE (no repitas estas ideas; une las nuevas con ellas por su id):
centro: ${pr.centro ? pr.centro.n : ''}
${pr.ideas.map(i => `- ${i.id} [${i.papel}] ${i.n}`).join('\n')}
Escenario actual: ${(pr.escenario && pr.escenario.principal) || 'ideas'}.
`;
  }
  const guias = () => Object.entries(TIPOS).map(([k, v]) => `- ${k} (${v.nombre}; suele ir en "${v.escenario}"): ${v.papeles.length ? 'papeles ' + v.papeles.join(', ') + '. ' : ''}${v.guia}`).join('\n');
  const escTxt = () => Object.entries(ESCENARIOS).map(([k, v]) => `- "${k}" (${v.nombre}): para ${v.para}. Necesita: ${v.pide}.`).join('\n');
  function prompt(entrada, o) {
    o = o || {};
    const e = typeof entrada === 'string' ? { texto: entrada } : (entrada || {}), p = o.pista || reconoce(e), previo = o.previo;
    const leido = e.leido ? `\nLo que hay en el enlace (${e.leido.sitio || ''}): «${String(e.leido.titulo || '')}» ${String(e.leido.desc || '').slice(0, 300)}\n${String(e.leido.texto || '').slice(0, 2500)}` : '';
    return `Hoy es ${hoyTxt(o.hoy)} (${hoyISO(o.hoy)}).
${previo ? 'Pregunta nueva de la persona sobre su tema' : 'Lo que ha traído la persona'}: «${String(e.texto || '').slice(0, 1500)}»${e.url ? ' ' + e.url : ''}${leido}
${previoTxt(previo)}
QUÉ HACES: ARTICULAS esto en un ESQUEMA QUE RELACIONA IDEAS, como el que se hace quien estudia: un centro, ideas alrededor con su papel, relaciones con su porqué, y una reflexión sobre lo que se escapa. Vale para CUALQUIER cosa: la forma sigue a lo que ha traído.
1. Reconoce qué es. Una pista automática dice «${p.tipo}»${p.pista ? ` (por «${p.pista}»)` : ''}: puede fallar, decide tú. "tipo" es uno de ${Object.keys(TIPOS).join(', ')}; si es "otro", di en "tipo_libre" qué es en 1-3 palabras (un cuadro, un fenómeno físico, un viaje, una canción…).
2. Elige su FORMA: los papeles de sus ideas. EJEMPLOS GUÍA (no son un catálogo cerrado: si a esta entrada le va mejor otra forma, crea tus papeles):
${guias()}
3. Elige el ESCENARIO en que se pinta, el que mejor deja VER esto (la persona podrá cambiarlo). La forma sigue al tema: un viaje o un lugar → mapa; la historia → tiempo o museo; la filosofía, las ideas o el arte → constelacion; el fútbol o un deporte → campo; la geopolítica → actores; la ciencia o un porqué → causa. Si eliges un escenario, sus DATOS SON OBLIGATORIOS (sin ellos no se puede pintar y se pierde):
${escTxt()}
4. Reflexiona: qué se le escapa a quien solo mire lo evidente, qué se contradice entre las ideas o las fuentes, y qué no se sabe.
5. Opciones para seguir, PERSONALES y nunca genéricas («saber más», «contexto histórico», «profundiza» no valen). QUIÉN ES: ${perfilTxt(o.perfil)} Una la lleva a donde vive (p. ej. «¿Cómo afectó esto a ${(o.perfil && o.perfil.donde) || 'España'}…?»); si tiene otros temas, una cruza este con uno de ellos por algo concreto; una va a lo que no se sabe o a lo que se le escapa; una le invita a decidir o a poner algo suyo.

REGLAS DE VERDAD (se comprueban después; lo que no las cumple se quita)
- Busca en la web lo que dependa de la actualidad o de una cifra. Solo lo que confirmes o sea conocimiento asentado.
- Cada cifra, con su "fuente" (url real que hayas visto). Sin fuente, no pongas la cifra.
- Citas: solo literales, en "cita":{"texto","autor","fuente"}; si no la tienes literal y con fuente, no la pongas (resúmela sin comillas).
- Toda voz, postura, actor o especulación lleva "quien" (con nombre). Nunca personas privadas.
- Nada de pronósticos tuyos: lo futuro, solo si alguien con nombre lo plantea ("especulativo") o tiene fecha confirmada ("previsto").
- Neutralidad: si hay partes, todas, cada una con sus palabras; sin adjetivos que juzguen. Lo legendario, "leyenda".
- "estado" de cada idea: ${ESTADOS.join(' | ')}.
- Castellano de España, tono de revista cultural: concreto, con nombres, fechas y cifras; nada de relleno.

Devuelve SOLO esto dentro de <json></json>:
{"tipo":"","tipo_libre":"","titulo":"1-4 palabras","subtitulo":"una frase que enganche, sin opinar",
 "centro":{"n":"el centro en limpio (máx. 14 palabras)","sabe":"lo que se sabe (1-2 frases)","nosabe":"lo que no (1 frase)","estado":"","quien":"","fuente":"","fecha":""},
 "papeles":{"id_de_papel":"su etiqueta visible (2-4 palabras)"},
 "ideas":[{"id":"corto","papel":"id de papel","n":"máx. 8 palabras","d":"1-2 frases (máx. 40 palabras)","quien":"","fecha":"","fuente":"url","estado":"", …y solo si tocan: "lugar":{"n","lat","lon"}, "dia", "orden", "sala", "campo":{"x","y"}, "cita":{"texto","autor","fuente"}}],
 "relaciones":[{"de":"id","a":"id","tipo":"${RELACIONES.join('|')}","porque":"3-8 palabras"}],
 "reflexiona":{"escapa":[{"q":"","porque":""}],"contradice":[{"entre":["id","id"],"porque":""}],"nosabe":[{"q":"","porque":""}]},
 "escenario":{"principal":"${Object.keys(ESCENARIOS).join('|')}","porque":"una frase","otras":["…"],"salas":[]},
 "sigue":[{"q":"pregunta concreta (máx. 12 palabras)","tipo":"donde|cruza|nosabe|decide"}]}
- "papeles" son solo las ETIQUETAS de los grupos (p. ej. {"contexto":"El contexto","explica":"Por qué cayó"}): ningún dato va ahí. TODO el contenido va en "ideas": cada idea es una pieza con su "papel" (uno de esos ids) y su "fuente". Las relaciones unen IDEAS (o el "centro"), nunca papeles.
- ${previo ? 'Entre 4 y 8 ideas NUEVAS, y cada una unida con alguna de las que ya había.' : 'Entre 8 y 12 ideas, de 3 a 6 papeles.'} Entre ${previo ? 4 : 8} y 14 relaciones; "de" y "a" son ids (el centro es "centro"). 2-3 cosas en cada parte de "reflexiona". 4 opciones en "sigue".
- OMITE los campos que no uses (nada de null ni ""): "lugar" solo si hay sitio, "campo" solo en el campo, "dia" y "orden" solo en un viaje, "sala" solo en el museo, "cita" solo si es literal.
- Breve en todo: la respuesta tiene que caber entera.`;
  }
  function cuerpo(entrada, o) {
    o = o || {};
    const c = { model: o.modelo || MODELO, max_tokens: o.max_tokens || 7000, system: SISTEMA, messages: [{ role: 'user', content: prompt(entrada, o) }] };
    if (o.busquedas !== 0) c.tools = [{ type: 'web_search_20250305', name: 'web_search', max_uses: o.busquedas || 3 }];
    return c;
  }

  // ---------- leer: JSON tolerante (el de mesa/index.html, con la reparación de comillas y cortes) ----------
  function jsonTolerante(txt) {
    txt = String(txt || '');
    const bloques = [...txt.matchAll(/<json>([\s\S]*?)(?:<\/json>|$)/g)].map(m => m[1]);
    let t = (bloques.length ? bloques[bloques.length - 1] : txt.slice(Math.max(0, txt.indexOf('{')))).trim();
    const i0 = t.indexOf('{'); if (i0 < 0) return null; t = t.slice(i0);
    const prueba = x => { try { return JSON.parse(x); } catch (e) { return null; } };
    const cierra = x => {
      const pila = []; let enCad = false, es = false;
      for (const c of x) { if (enCad) { if (es) es = false; else if (c === '\\') es = true; else if (c === '"') enCad = false; continue; } if (c === '"') enCad = true; else if (c === '{' || c === '[') pila.push(c); else if (c === '}' || c === ']') pila.pop(); }
      let y = x; if (enCad) y += '"'; y = y.replace(/,\s*$/, '').replace(/,\s*"[^"]*"\s*:?\s*$/, '').replace(/:\s*$/, ': ""');
      return y + pila.reverse().map(c => c === '{' ? '}' : ']').join('');
    };
    let sano = '', dentro = false, es = false;
    // dentro de una cadena, una comilla que no cierra de verdad es una comilla del texto («dijo "no"»): se escapa
    for (let i = 0; i < t.length; i++) { const c = t[i]; if (dentro) { if (es) es = false; else if (c === '\\') es = true; else if (c === '"') { if (!/^\s*(?:[}\]:]|,\s*["{\[\]}\d\-tfn]|$)/.test(t.slice(i + 1, i + 40))) { sano += '\\"'; continue; } dentro = false; } else if (c === '\n') { sano += '\\n'; continue; } else if (c === '\r' || c === '\t') { sano += ' '; continue; } } else if (c === '"') dentro = true; sano += c; }
    const limpio = sano.replace(/,\s*([}\]])/g, '$1');
    let r = prueba(limpio) || prueba(cierra(limpio)); if (r) return r;
    for (let k = limpio.length - 1, n = 0; k > 0 && n < 400; k--) { if (limpio[k] !== '}') continue; n++; r = prueba(cierra(limpio.slice(0, k + 1))); if (r && ((r.ideas || []).length || r.centro)) return r; }
    return null;
  }

  // ---------- utilidades de verificación ----------
  const limpia = s => (typeof s === 'string' ? s : s == null ? '' : String(s)).replace(/\s+/g, ' ').trim();
  const NO_FUENTE = /youtube\.|youtu\.be|tiktok\.|facebook\.|instagram\.|twitter\.|\/\/x\.com|t\.me\/|whatsapp|reddit\.|forocoches|threads\.net|example\.(com|org)/i;
  const urlOK = u => { try { const x = new URL(limpia(u)); return /^https?:$/.test(x.protocol) && /\./.test(x.hostname) && !NO_FUENTE.test(x.href) ? x.href : ''; } catch (e) { return ''; } };
  const idOK = s => limpia(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\w-]/g, '').slice(0, 30);
  const num = v => v !== null && v !== '' && v !== undefined && typeof v !== 'boolean' && isFinite(+v);
  const fechaOK = f => { f = limpia(f); return /^-?\d{1,4}(-\d{2}(-\d{2})?)?$/.test(f) ? f : ''; };
  const anyoDe = f => { const m = /^(-?\d{1,4})/.exec(f || ''); return m ? +m[1] : null; };
  // una CIFRA es un dato que se puede equivocar: decimales, miles, porcentajes, cantidades con unidad o números grandes.
  // Un año suelto («1453»), un siglo o «tres posturas» no lo son.
  const UNIDADES = '%|por ciento|millon(es)?|millones|mil millones|billon(es)?|mil\\b|km|kilometros|km2|metros|m2|cm|mm|kg|kilos|litros|anos luz|euros|€|\\$|dolares|libras|habitantes|personas|muertos|victimas|heridos|soldados|toneladas|barriles|nm|nanometros|grados|°|hectareas|votos|escanos|goles|puntos|veces|parametros|gw|mw|kwh';
  const RE_CIFRA = new RegExp(`(\\d+[.,]\\d+)|(\\d+\\s*(?:${UNIDADES}))|(\\b(?:[3-9]\\d{3}|\\d{5,})\\b)`, 'i');
  const tieneCifra = s => RE_CIFRA.test(sinAcentos(s).replace(/\b(1[0-9]|20)\d\d-\d\d(-\d\d)?\b/g, ''));
  const CITA_LARGA = /[«"“]([^»"”]{25,})[»"”]/;
  const CARGADAS = ['régimen', 'dictadorzuelo', 'facha', 'fachas', 'golpista', 'golpistas', 'ultras', 'progre', 'progres', 'casta', 'vergonzoso', 'vergonzosa', 'escandaloso', 'escandalosa', 'nefasto', 'nefasta', 'lamentable', 'heroico', 'heroica', 'genocida', 'criminal', 'invasor', 'liberticida', 'traidor', 'traidores', 'chiringuito', 'paguitas', 'okupas'];
  const RE_CARGADA = new RegExp(`(^|[^a-záéíóúñ])(${CARGADAS.join('|')})(?=$|[^a-záéíóúñ])`, 'i');
  const GENERICAS = /^(¿)?\s*(saber m[aá]s|m[aá]s informaci[oó]n|contexto hist[oó]rico|profundiza|investiga m[aá]s|ampl[ií]a|sigue leyendo|qu[eé] m[aá]s)\b/i;

  // ---------- normalizar y verificar ----------
  function normaliza(j, o) {
    o = o || {};
    const previo = o.previo || null, hoy = hoyISO(o.hoy), anyoHoy = +hoy.slice(0, 4);
    const descartadas = [], avisos = [];
    const tipo = TIPOS[j.tipo] ? j.tipo : 'otro';
    // papeles: los que declara + los conocidos que use
    const papeles = []; const vistos = new Set();
    const listaPapeles = Array.isArray(j.papeles) ? j.papeles : (j.papeles && typeof j.papeles === 'object' ? Object.entries(j.papeles).map(([id, v]) => typeof v === 'string' ? { id, nombre: v } : Object.assign({ id }, v)) : []);
    // a veces la IA mete el contenido en los papeles y no da ideas: se rescatan como ideas (sin fuente, así que la verificación manda)
    if (!(Array.isArray(j.ideas) && j.ideas.length) && listaPapeles.some(p => p && limpia(p.que).length > 40)) {
      j = Object.assign({}, j, { ideas: listaPapeles.filter(p => p && limpia(p.que)).map(p => ({ id: p.id, papel: p.id, n: limpia(p.nombre), d: limpia(p.que), fuente: p.fuente || '', quien: p.quien || '' })) });
      avisos.push('la IA metió las ideas dentro de los papeles: rescatadas');
    }
    // listas sueltas de nivel superior con piezas («campo», «lugares», «actores»…): se suman a las ideas
    const CONOCIDAS = new Set(['tipo', 'tipo_libre', 'titulo', 'subtitulo', 'centro', 'papeles', 'ideas', 'relaciones', 'reflexiona', 'escenario', 'sigue']);
    Object.keys(j).filter(k => !CONOCIDAS.has(k) && Array.isArray(j[k]) && j[k].some(x => x && typeof x === 'object' && limpia(x.n))).forEach(k => {
      const ya = new Set((Array.isArray(j.ideas) ? j.ideas : []).map(x => x && idOK(x.id)));
      const mas = j[k].filter(x => x && limpia(x.n) && !ya.has(idOK(x.id))).map(x => Object.assign({ papel: k }, x));
      if (mas.length) { j = Object.assign({}, j, { ideas: (Array.isArray(j.ideas) ? j.ideas : []).concat(mas) }); avisos.push(`${mas.length} piezas sueltas en «${k}», sumadas a las ideas`); }
    });
    listaPapeles.forEach(p => { const id = idOK(p && p.id); if (id && !vistos.has(id)) { vistos.add(id); papeles.push({ id, nombre: limpia(p.nombre) || PAPELES[id] || id, que: limpia(p.que) }); } });
    const c0 = j.centro || {};
    const centro = { n: limpia(c0.n) || limpia(j.titulo), sabe: limpia(c0.sabe), nosabe: limpia(c0.nosabe), estado: ESTADOS.includes(c0.estado) ? c0.estado : '', quien: limpia(c0.quien), fuente: urlOK(c0.fuente), fecha: fechaOK(c0.fecha) };
    if (tieneCifra(centro.n + ' ' + centro.sabe) && !centro.fuente) { if (centro.estado === 'comprobado' || !centro.estado) centro.estado = 'sin confirmar'; avisos.push('el centro da una cifra sin fuente: queda «sin confirmar»'); }
    const idsPrevios = new Set(previo ? (previo.ideas || []).map(i => i.id) : []);
    const ids = new Set(['centro']); const ideas = [];
    const fuera = (x, motivo) => descartadas.push({ id: x.id || '', n: limpia(x.n), motivo });
    (Array.isArray(j.ideas) ? j.ideas : []).forEach((x, k) => {
      if (!x || !limpia(x.n)) return;
      let id = idOK(x.id) || 'i' + (k + 1); while (ids.has(id) || idsPrevios.has(id)) id += '_';
      const papel = idOK(x.papel) || 'contexto';
      if (!vistos.has(papel)) { vistos.add(papel); papeles.push({ id: papel, nombre: PAPELES[papel] || papel.replace(/_/g, ' '), que: '' }); }
      const i = { id, papel, n: limpia(x.n), d: limpia(x.d), quien: limpia(x.quien), fecha: fechaOK(x.fecha), fuente: urlOK(x.fuente), estado: ESTADOS.includes(x.estado) ? x.estado : '' };
      const texto = i.n + ' ' + i.d;
      // escenario: datos que necesita
      const L = x.lugar || x.coordenadas || x.coords || (num(x.lat) && num(x.lon) ? { n: x.n, lat: x.lat, lon: x.lon } : null);
      if (!x.campo) x = Object.assign({}, x, { campo: x.field || x.posicion || x.pos || null });
      if (L && num(L.lat) && num(L.lon) && Math.abs(+L.lat) <= 90 && Math.abs(+L.lon) <= 180 && !(+L.lat === 0 && +L.lon === 0)) i.lugar = { n: limpia(L.n) || i.n, lat: +(+L.lat).toFixed(5), lon: +(+L.lon).toFixed(5) };
      if (num(x.dia) && +x.dia >= 1 && +x.dia <= 60) i.dia = Math.round(+x.dia);
      if (num(x.orden)) i.orden = +x.orden;
      if (limpia(x.sala)) i.sala = idOK(x.sala);
      if (x.campo && typeof x.campo === 'object' && num(x.campo.x) && num(x.campo.y)) i.campo = { x: Math.max(0, Math.min(100, +x.campo.x)), y: Math.max(0, Math.min(100, +x.campo.y)) };
      // citas: literales, con autor y fuente; si no, fuera la cita (la idea se queda si se sostiene sin ella)
      if (x.cita && typeof x.cita === 'object' && limpia(x.cita.texto)) {
        const cf = urlOK(x.cita.fuente) || i.fuente;
        if (limpia(x.cita.autor) && cf) i.cita = { texto: limpia(x.cita.texto).replace(/^[«"“]|[»"”]$/g, ''), autor: limpia(x.cita.autor), fuente: cf };
        else avisos.push(`«${i.n}»: cita sin autor o sin fuente, quitada`);
      }
      if (CITA_LARGA.test(texto) && !i.fuente) return fuera(i, 'cita entre comillas sin fuente');
      // cifras: solo con su fuente
      if (tieneCifra(texto) && !i.fuente) return fuera(i, 'cifra sin fuente');
      // voces, posturas, actores y especulaciones: con nombre
      if (CON_QUIEN.has(papel) && !i.quien) return fuera(i, 'voz o postura sin quién');
      if (FUTURIBLES.has(papel)) { if (!i.quien) return fuera(i, 'especulación sin autor'); i.estado = 'especulativo'; }
      if (i.estado === 'especulativo' && !i.quien) return fuera(i, 'especulación sin autor');
      // lo futuro: solo si alguien con nombre lo plantea o tiene fecha confirmada con fuente
      const fut = (i.fecha && i.fecha > hoy && i.fecha.length >= 4 && (anyoDe(i.fecha) > anyoHoy || i.fecha.length > 4)) || ((sinAcentos(texto).match(/\b(20\d\d|21\d\d)\b/g) || []).some(a => +a > anyoHoy));
      if (fut) {
        if (i.estado === 'previsto' && i.fuente) { /* fecha confirmada */ }
        else if (i.quien && (i.estado === 'especulativo' || i.estado === 'opinión')) { /* atribuido */ }
        else if (i.quien) i.estado = 'especulativo';
        else return fuera(i, tipo === 'ia' ? 'pronóstico sin autor (IA)' : 'futuro sin autor ni fecha confirmada');
      }
      if (tipo === 'ia' && papel === 'medido' && !i.fuente) return fuera(i, 'lo «medido» sin estudio ni fuente');
      // estado: «comprobado» exige fuente; si no hay, se rebaja
      if (!i.estado) i.estado = i.fuente ? 'comprobado' : (papel === 'nosabe' ? 'discutido' : 'sin confirmar');
      if (i.estado === 'comprobado' && !i.fuente) i.estado = 'sin confirmar';
      if (OPINAN.has(papel) && i.estado === 'comprobado' && !tieneCifra(texto)) i.estado = 'opinión';
      ids.add(id); ideas.push(i);
    });
    // relaciones: entre ideas que existen (o del esquema previo), de tipo conocido, con porqué, sin repetir
    const existe = id => ids.has(id) || idsPrevios.has(id);
    const vistasR = new Set(), relaciones = [];
    (Array.isArray(j.relaciones) ? j.relaciones : []).forEach(r => {
      if (!r) return; const de = idOK(r.de), a = idOK(r.a), tipoR = limpia(r.tipo).toLowerCase(), porque = limpia(r.porque);
      if (!existe(de) || !existe(a) || de === a) return avisos.push(`relación ${de}→${a}: una de las dos ideas no existe`);
      if (!RELACIONES.includes(tipoR)) return avisos.push(`relación ${de}→${a}: tipo «${tipoR}» desconocido`);
      if (!porque) return avisos.push(`relación ${de}→${a}: sin porqué`);
      const k = de + '>' + a + '>' + tipoR; if (vistasR.has(k)) return; vistasR.add(k);
      relaciones.push({ de, a, tipo: tipoR, porque });
    });
    if (previo && ideas.length && !relaciones.some(r => idsPrevios.has(r.de) || idsPrevios.has(r.a))) avisos.push('las ideas nuevas no se unen con ninguna de las que ya había');
    // reflexiona
    const rf = j.reflexiona || {};
    const lista = x => Array.isArray(x) ? x : [];
    const reflexiona = {
      escapa: lista(rf.escapa).map(x => typeof x === 'string' ? { q: limpia(x), porque: '' } : { q: limpia(x && x.q), porque: limpia(x && x.porque) }).filter(x => x.q).slice(0, 4),
      contradice: lista(rf.contradice).map(x => typeof x === 'string' ? { entre: [], porque: limpia(x) } : { entre: lista(x && x.entre).map(idOK).filter(existe).slice(0, 2), porque: limpia(x && x.porque) }).filter(x => x.porque).slice(0, 4),
      nosabe: lista(rf.nosabe).map(x => typeof x === 'string' ? { q: limpia(x), porque: '' } : { q: limpia(x && x.q), porque: limpia(x && x.porque) }).filter(x => x.q).slice(0, 4)
    };
    // sigue: personales, sin las genéricas
    const sigue = lista(j.sigue).map(x => typeof x === 'string' ? { q: limpia(x), tipo: '' } : { q: limpia(x && x.q), tipo: limpia(x && x.tipo) }).filter(x => x.q && !GENERICAS.test(x.q));
    if (lista(j.sigue).length > sigue.length) avisos.push('opciones genéricas quitadas');
    // escenario: el que pide, si se puede pintar con lo que hay; si no, el primero de sus alternativas que se pueda; si no, ideas
    const e0 = j.escenario && typeof j.escenario === 'object' ? j.escenario : { principal: j.escenario };
    const salas = lista(e0.salas).map(s => ({ id: idOK(s && s.id), n: limpia(s && s.n), desde: fechaOK(s && s.desde), hasta: fechaOK(s && s.hasta) })).filter(s => s.id && s.n);
    const esquema = { tipo, tipo_libre: limpia(j.tipo_libre), titulo: limpia(j.titulo) || centro.n.split(' ').slice(0, 4).join(' '), subtitulo: limpia(j.subtitulo), centro, papeles: papeles.filter(p => ideas.some(i => i.papel === p.id)), ideas, relaciones, reflexiona, escenario: null, sigue: sigue.slice(0, 4) };
    const viable = viables(esquema, salas, previo);
    const pedido = ESCENARIOS[e0.principal] ? e0.principal : '';
    const otras = lista(e0.otras).map(x => limpia(x).split(/[\s:(,]/)[0].toLowerCase()).filter(x => ESCENARIOS[x] && x !== pedido);
    const principal = [pedido].concat(otras, TIPOS[tipo].escenario, 'ideas').find(x => x && viable[x]);
    if (pedido && principal !== pedido) avisos.push(`escenario «${pedido}» sin datos suficientes: se pinta como «${principal}»`);
    esquema.escenario = { principal, nombre: ESCENARIOS[principal].nombre, pinta: ESCENARIOS[principal].pinta, porque: limpia(e0.porque), otras: Object.keys(ESCENARIOS).filter(x => x !== principal && viable[x] && (otras.includes(x) || x !== 'ideas')).slice(0, 3), salas, pedido, viable };
    esquema.verificacion = { descartadas, avisos, neutralidad: neutralidad(esquema) };
    return esquema;
  }
  // qué escenarios se pueden pintar de verdad con los datos que hay
  function viables(es, salas, previo) {
    const todas = (es.ideas || []).concat(previo ? previo.ideas || [] : []), rel = (es.relaciones || []).concat(previo ? previo.relaciones || [] : []);
    const conQuien = new Set(todas.filter(i => i.quien).map(i => i.quien.toLowerCase()));
    const salasOK = (salas || []).filter(s => todas.some(i => i.sala === s.id)).length;
    return {
      mapa: todas.filter(i => i.lugar).length >= 2,
      tiempo: todas.filter(i => i.fecha).length >= 3,
      museo: salasOK >= 2,
      constelacion: conQuien.size >= 2 && rel.filter(r => ['sostiene', 'responde', 'contradice'].includes(r.tipo)).length >= 2,
      campo: todas.filter(i => i.campo).length >= 3,
      actores: todas.filter(i => /^actor/.test(i.papel) && i.quien).length >= 2 || conQuien.size >= 3, // los actores son los «quien»
      causa: rel.filter(r => CAUSALES.has(r.tipo)).length >= 2,
      ideas: true
    };
  }
  // neutralidad: palabras que juzgan fuera de una cita atribuida, y voces de una sola parte
  function neutralidad(es) {
    const av = [];
    (es.ideas || []).concat([{ id: 'centro', n: es.centro.n, d: es.centro.sabe + ' ' + es.subtitulo }]).forEach(i => {
      const m = RE_CARGADA.exec(i.n + ' ' + i.d);
      if (m && !(i.cita && i.cita.autor) && !(CON_QUIEN.has(i.papel) && i.quien)) av.push(`«${m[2]}» en ${i.id}, sin atribuir`);
    });
    const voces = (es.ideas || []).filter(i => ['voces', 'postura', 'opina', 'actor'].includes(i.papel));
    const quienes = new Set(voces.map(i => i.quien.toLowerCase()));
    if (voces.length && quienes.size < 2) av.push('una sola voz: falta la otra parte');
    return { ok: !av.length, avisos: av };
  }

  // ---------- las cifras, en su fuente (opcional: o.lee(url) → { titulo, desc, texto }, p. ej. la ruta /lee del intermediario) ----------
  // Lee la fuente de cada idea con cifra y busca la cifra en la página. Hallada: «cifra_en_fuente: true». No hallada: deja de estar
  // «comprobado» y queda «sin confirmar» (la página puede estar cortada: no se quita). Ilegible: solo se apunta.
  const numerosDe = s => (String(s || '').match(/\d+(?:[.,]\d+)*/g) || []).filter(x => !(/^\d{4}$/.test(x) && +x >= 1000 && +x <= 2100) && !(/^\d$/.test(x)));
  const variantes = x => { const sin = x.replace(/[.,]/g, ''), v = new Set([x, x.replace(/,/g, '.'), x.replace(/\./g, ',')]); if (/^\d{1,3}([.,]\d{3})+$/.test(x)) { v.add(sin); v.add(sin.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')); v.add(sin.replace(/\B(?=(\d{3})+(?!\d))/g, ',')); v.add(sin.replace(/\B(?=(\d{3})+(?!\d))/g, '.')); } return [...v]; };
  async function compruebaFuentes(es, o) {
    o = o || {}; const max = o.max == null ? 12 : o.max, cache = o.cache || new Map();
    const res = { leidas: 0, ilegibles: 0, halladas: 0, no_halladas: 0 };
    if (typeof o.lee !== 'function') return Object.assign(es.verificacion, { fuentes: res }) && es;
    const lista = [es.centro].concat(es.ideas).filter(i => i.fuente && tieneCifra(i.n + ' ' + (i.d || i.sabe || '')));
    for (const i of lista) {
      if (!cache.has(i.fuente)) {
        if (cache.size >= max) break;
        let t = ''; try { const r = await o.lee(i.fuente); t = [r && r.titulo, r && r.desc, r && r.texto].filter(Boolean).join(' '); } catch (e) { t = ''; }
        cache.set(i.fuente, t.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ')); t ? res.leidas++ : res.ilegibles++;
      }
      const pag = cache.get(i.fuente);
      if (!pag || pag.length < 200) { i.fuente_leida = false; continue; }
      i.fuente_leida = true;
      const nums = numerosDe(i.n + ' ' + (i.d || i.sabe || ''));
      const ok = nums.length > 0 && nums.every(x => variantes(x).some(v => pag.includes(v)));
      i.cifra_en_fuente = ok;
      if (ok) res.halladas++;
      else { res.no_halladas++; if (i.estado === 'comprobado' || !i.estado) i.estado = 'sin confirmar'; es.verificacion.avisos.push(`«${i.n}»: la cifra no aparece en su fuente`); }
    }
    es.verificacion.fuentes = res;
    return es;
  }

  // ---------- para mesa/escenario/: el esquema como una capa {elementos, enlaces, puertas} (lo adopta el agente del escenario) ----------
  const PUERTA = { donde: 'relaciona', cruza: 'relaciona', nosabe: 'profundiza', decide: 'decide' };
  function aCapa(es, q) {
    const campo = es.escenario && es.escenario.principal === 'campo';
    const el = i => { const y = anyoDe(i.fecha), o = { id: i.id, lado: i.papel || 'centro', n: i.n, a: i.fecha || i.quien || '', t: i.n, d: i.d || i.sabe || '', fuente: i.fuente || '', quien: i.quien || '', fecha: i.fecha || '', marca: i.estado || '' };
      if (i.lugar) Object.assign(o, { lat: i.lugar.lat, lon: i.lugar.lon, lugar: i.lugar.n });
      if (i.dia) o.paso = i.dia; if (i.orden != null) o.orden = i.orden; if (i.sala) o.sala = i.sala; if (i.cita) o.cita = i.cita;
      if (i.campo) { o.px = i.campo.x; o.py = i.campo.y; } if (!campo && y != null) o.y = y;
      if (i.estado === 'leyenda') o.leyenda = true; if (i.estado === 'especulativo') o.especulativo = true; return o; };
    const centro = Object.assign(el(Object.assign({ id: 'centro', papel: 'centro' }, es.centro)), { nosabe: es.centro.nosabe, sabe: es.centro.sabe });
    return { q: q || es.entrada || '', titulo: es.titulo, resumen: es.subtitulo, escenario: es.escenario.principal, tiempo: es.escenario.viable && es.escenario.viable.tiempo ? 'anos' : 'ninguno',
      elementos: [centro].concat(es.ideas.map(el)), rutas: es.relaciones.map(r => ({ de: r.de, a: r.a, tipo: r.tipo, porque: r.porque })),
      puertas: es.sigue.map(x => ({ q: x.q, tipo: PUERTA[x.tipo] || 'amplia' })), lados: es.papeles, reflexiona: es.reflexiona, verificacion: es.verificacion, salas: es.escenario.salas || [] };
  }

  // ---------- coste ----------
  const PRECIOS = { 'claude-haiku-4-5': [1, 5], 'claude-sonnet-4-6': [3, 15] };
  const REAL = { 'claude-haiku-5-5': 'claude-haiku-4-5', 'claude-sonnet-5-5': 'claude-sonnet-4-6' };
  const modeloReal = (r, m) => { const b = String((r && r.modelo_bedrock) || ''); if (/haiku/i.test(b)) return 'claude-haiku-4-5'; if (/sonnet/i.test(b)) return 'claude-sonnet-4-6'; m = String(m || (r && r.model) || ''); return REAL[m] || (/haiku/i.test(m) ? 'claude-haiku-4-5' : 'claude-sonnet-4-6'); };
  function coste(r, modelo, t0) {
    const u = (r && r.usage) || {}, real = modeloReal(r, modelo), p = PRECIOS[real];
    return { modelo: modelo || (r && r.model) || '', modelo_real: real, entrada: u.input_tokens || 0, salida: u.output_tokens || 0, busquedas: (u.server_tool_use && u.server_tool_use.web_search_requests) || 0, usd: Math.round(((u.input_tokens || 0) * p[0] + (u.output_tokens || 0) * p[1]) / 1e3) / 1e3, segundos: t0 ? Math.round((Date.now() - t0) / 100) / 10 : null };
  }
  const textoRespuesta = r => typeof r === 'string' ? r : ((r && r.content) || []).filter(b => b && b.type === 'text').map(b => b.text).join('');

  // ---------- lo de fuera ----------
  function lee(txt, o) {
    const j = jsonTolerante(txt);
    if (!j || typeof j !== 'object') { const e = new Error('La respuesta ha llegado incompleta. Vuelve a probar.'); e.codigo = 'formato'; throw e; }
    return normaliza(j, o);
  }
  async function articula(entrada, o) {
    o = o || {};
    if (typeof o.llama !== 'function') return { error: 'sin IA' };
    const t0 = Date.now(), c = cuerpo(entrada, o);
    const r = await o.llama(c);
    if (r && r.error) return { error: (r.error && r.error.message) || String(r.error) };
    const es = lee(textoRespuesta(r), o);
    es.entrada = typeof entrada === 'string' ? entrada : limpia(entrada.texto || entrada.url);
    es.coste = coste(r, c.model, t0);
    return es;
  }

  const api = { aCapa, compruebaFuentes, numerosDe, MODELO, SISTEMA, TIPOS, PAPELES, ESTADOS, RELACIONES, ESCENARIOS, reconoce, prompt, cuerpo, jsonTolerante, lee, normaliza, viables, neutralidad, articula, coste, textoRespuesta, tieneCifra, urlOK, perfilTxt };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).articular = api;
})(typeof window !== 'undefined' ? window : globalThis);
