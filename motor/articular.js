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
    noticia: { nombre: 'Noticia de actualidad', papeles: ['comprobacion', 'explica', 'provoco', 'voces', 'nosabe', 'despues'], escenario: 'causa', guia: 'el hecho y su comprobación (es así o no, quién lo dice, fuente, fecha); de dónde viene, qué provoca y a quién (con cifras), quién dice qué (todas las partes), lo que no se sabe y lo que viene (con fecha confirmada).' },
    hecho: { nombre: 'Hecho histórico', papeles: ['comprobacion', 'contexto', 'explica', 'provoco', 'voces', 'nosabe', 'despues'], escenario: 'tiempo', guia: 'fecha exacta y fuente; el contexto de la época; las causas; lo que provocó y a quién; qué dicen los historiadores (con nombre) y en qué discrepan; lo que vino después. Una época larga: museo; un lugar: mapa.' },
    filosofica: { nombre: 'Pregunta filosófica', papeles: ['postura', 'argumento', 'contraargumento', 'depende', 'sostiene', 'nosabe'], escenario: 'constelacion', guia: 'la pregunta y en qué consiste; las posturas con autor y obra (fecha), sus argumentos y lo que se les objeta; de qué depende y los datos empíricos que la tocan. Ninguna gana: decide la persona.' },
    geopolitica: { nombre: 'Duda geopolítica', papeles: ['actor', 'interes', 'historia', 'voces', 'escenario', 'nosabe'], escenario: 'actores', guia: 'los actores (países, bloques, empresas, organismos) con su interés y su posición; la historia, con fechas; quién dice qué; los escenarios posibles, atribuidos y "especulativo"; lo que no se sabe. Neutral entre todos.' },
    sentencia: { nombre: 'Sentencia o decisión', papeles: ['dice', 'cambia', 'afecta', 'opina', 'despues', 'nosabe'], escenario: 'causa', guia: 'qué dice (tribunal, fecha, número, fuente oficial); qué cambia; a quién afecta (cifras); quién opina qué (partes, juristas, votos particulares); lo que viene (recursos, plazos).' },
    ia: { nombre: 'Pregunta sobre la IA y su futuro', papeles: ['medido', 'postura', 'especula', 'depende', 'nosabe'], escenario: 'constelacion', guia: 'separa lo MEDIDO (estudios, cifras, con fuente y fecha) de lo ESPECULADO (siempre con quién y "especulativo"); posturas de investigadores con nombre; de qué depende. NUNCA un pronóstico tuyo.' },
    otro: { nombre: 'Otra cosa', papeles: [], escenario: 'ideas', guia: 'decide TÚ de 3 a 6 papeles. Ej.: un cuadro → la obra (autor, fecha, dónde está), lo que se ve, sus lecturas (de quién), cómo se hizo, su huella; un fenómeno → la explicación, la prueba, los malentendidos, dónde más se ve; un viaje → los sitios por días, cómo moverse; un equipo → la idea de juego, quién la trae, cómo se ve en el campo.' }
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
    mapa: { nombre: 'Mapa', pinta: 'mapa', para: 'un viaje, un lugar o una ruta', pide: 'cada sitio, una idea propia (nunca «día 1» con varios dentro) con "lugar":{"n","lat","lon"} (4 decimales), al menos 5; en un viaje, "dia" y "orden" dentro del día, y relaciones "ruta" entre sitios seguidos' },
    tiempo: { nombre: 'Línea del tiempo', pinta: 'tiempo', para: 'la historia de algo', pide: 'cada idea con "fecha" (AAAA, AAAA-MM o AAAA-MM-DD; antes de Cristo, con signo: "-0399")' },
    museo: { nombre: 'Museo por épocas', pinta: 'tiempo', para: 'una época, un imperio, una obra o una figura por salas', pide: 'en "escenario.salas" de 3 a 5 {"id","n","desde","hasta"} y cada idea con "sala"' },
    constelacion: { nombre: 'Constelación de posturas', pinta: 'red', para: 'la filosofía, las ideas, los debates, el arte', pide: 'posturas con "quien" y muchas relaciones "sostiene", "responde" y "contradice"; y "ejes":{"x":["polo -","polo +"],"y":["polo -","polo +"]}, las dos tensiones de fondo, con cada postura en "eje":[x,y] (de -1 a 1)' },
    campo: { nombre: 'El campo', pinta: 'red', para: 'el fútbol u otro deporte de equipo', pide: 'al menos 4 ideas que pasan en el césped (un puesto, un movimiento, una zona) con "campo":{"x","y"} (0-100; x de banda izquierda a derecha, y de la portería propia al ataque); nunca alineaciones actuales sin comprobar' },
    actores: { nombre: 'Mapa de actores', pinta: 'red', para: 'la geopolítica, un conflicto, una negociación', pide: 'al menos 3 actores, cada uno una idea con "papel":"actor", "quien" = el actor (país, bloque, empresa, organismo), su interés en "d" y, si tiene sede, "lugar"; relaciones entre ellos' },
    causa: { nombre: 'Causa y efecto', pinta: 'causa', para: 'un porqué: ciencia, economía, decisiones y sus efectos', pide: 'cadenas de "explica" y "consecuencia" (de la causa al efecto)' },
    ideas: { nombre: 'Mapa de ideas', pinta: 'red', para: 'lo que no encaja en los demás', pide: 'relaciones variadas' }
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
    // la ESO (12-16 años): el mismo rigor y las mismas fuentes, dicho para quien empieza
    if (/(^|\s)(la )?eso\b|secundaria/i.test(String(p.estudia || ''))) l.push('Es estudiante de la ESO (12-16 años): frases cortas y claras, explica cada palabra difícil la primera vez y usa ejemplos cercanos; el mismo rigor y las mismas fuentes, sin infantilizar.');
    // ampliar: la idea de otro tema se hace tema propio, para estudiarla a fondo
    if (p.padre && p.padre.titulo) l.push(`Amplía una idea de su tema «${String(p.padre.titulo).slice(0, 120)}»${p.padre.idea ? `: «${String(p.padre.idea).slice(0, 160)}»` : ''}. Desgránala para estudiarla: contexto, causas, lo que pasó, consecuencias, personas clave, fechas y conceptos, cada cosa en su apartado; que se entienda sola.`);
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
  const guias = () => Object.entries(TIPOS).map(([k, v]) => `- ${k} (${v.nombre} → "${v.escenario}"): ${v.papeles.length ? v.papeles.join(', ') + '. ' : ''}${v.guia}`).join('\n');
  const escTxt = () => Object.entries(ESCENARIOS).map(([k, v]) => `- "${k}": ${v.para} → ${v.pide}.`).join('\n');
  function prompt(entrada, o) {
    o = o || {};
    const e = typeof entrada === 'string' ? { texto: entrada } : (entrada || {}), p = o.pista || reconoce(e), previo = o.previo;
    const leido = e.leido ? `\nLo que hay en el enlace (${e.leido.sitio || ''}): «${String(e.leido.titulo || '')}» ${String(e.leido.desc || '').slice(0, 300)}\n${String(e.leido.texto || '').slice(0, 2200)}` : '';
    return `Hoy es ${hoyTxt(o.hoy)} (${hoyISO(o.hoy)}).
${previo ? 'Pregunta nueva de la persona sobre su tema' : 'Lo que ha traído la persona'}: «${String(e.texto || '').slice(0, 1500)}»${e.url ? ' ' + e.url : ''}${leido}
${previoTxt(previo)}
QUÉ HACES: ARTICULAS esto en un ESQUEMA QUE RELACIONA IDEAS, como el de quien estudia: un centro, ideas alrededor con su papel, relaciones con su porqué y lo que se escapa. Vale para CUALQUIER cosa: la forma sigue a lo que ha traído.
1. Qué es. La pista automática dice «${p.tipo}»${p.pista ? ` (por «${p.pista}»)` : ''}: puede fallar, decide tú. "tipo": ${Object.keys(TIPOS).join(', ')}; si es "otro", "tipo_libre" en 1-3 palabras (un cuadro, un fenómeno físico, un viaje…).
2. EL CENTRO según lo que es. Un hecho (noticia, hecho, sentencia): "estado" comprobado | no es así | discutido | a medias, con su "fuente". Una pregunta (filosofía, ideas, IA, geopolítica, un porqué): "sabe" (en un porqué, el mecanismo) y "nosabe", o las posturas; nunca "comprobado".
3. Su FORMA: los papeles de sus ideas. EJEMPLOS GUÍA (no son un catálogo cerrado: si le va mejor otra forma, crea tus papeles):
${guias()}
4. El ESCENARIO que mejor deja VER esto (la persona podrá cambiarlo). Sus DATOS SON OBLIGATORIOS (sin ellos no se pinta):
${escTxt()}
5. Reflexiona: qué se le escapa a quien solo mire lo evidente, qué se contradice y qué no se sabe.
6. Opciones para seguir, PERSONALES y nunca genéricas («saber más», «contexto histórico», «profundiza» no valen). QUIÉN ES: ${perfilTxt(o.perfil)} Una la lleva a donde vive (p. ej. «¿Cómo afectó esto a ${(o.perfil && o.perfil.donde) || 'España'}…?»); si tiene otros temas, una cruza este con uno por algo concreto; una va a lo que no se sabe; una le invita a decidir o a poner algo suyo.

REGLAS DE VERDAD (se comprueban después; lo que no las cumple se quita)
- Busca en la web lo que dependa de la actualidad o de una cifra. Solo lo que confirmes o sea conocimiento asentado.
- Cada cifra, con su "fuente" (url real que hayas visto). Sin fuente, no pongas la cifra.
- FUENTES (quien lo usa estudia con esto; la vara, la de un trabajo serio): primero estudios y ciencia: revistas académicas, universidades y centros de investigación (CSIC, Real Academia de la Historia, Dialnet, SciELO, JSTOR, PubMed), libros de autores reconocidos (su nombre en "quien"), archivos, bibliotecas y museos; después, organismos y estadísticas oficiales, tribunales y prensa de referencia. Wikipedia (es.wikipedia.org) NO es fuente de un dato: como mucho orienta; cita la fuente seria que ella cita. Blogs, webs de turismo, de apuntes o foros no valen; si no hay otra cosa, "sin confirmar". Al buscar, añade «estudio», el autor o el organismo.
- Citas: solo literales, en "cita":{"texto","autor","fuente"}; si no, resúmela sin comillas.
- Toda voz, postura, actor o especulación lleva "quien" (con nombre). Nunca personas privadas.
- Nada de pronósticos tuyos: lo futuro, solo si alguien con nombre lo plantea ("especulativo") o tiene fecha confirmada ("previsto").
- Neutralidad: todas las partes, cada una con sus palabras; sin adjetivos que juzguen. Lo legendario, "leyenda".
- "estado": ${ESTADOS.join(' | ')}.
- Castellano de España, tono de revista cultural: concreto, con nombres, fechas y cifras; sin relleno.

Devuelve SOLO esto dentro de <json></json>:
{"tipo":"","tipo_libre":"","titulo":"1-4 palabras","subtitulo":"una frase que enganche, sin opinar",
 "centro":{"n":"máx. 14 palabras","sabe":"1-2 frases","nosabe":"1 frase","estado":"","quien":"","fuente":"","fecha":""},
 "papeles":{"id":"etiqueta (2-4 palabras)"},
 "ideas":[{"id":"corto","papel":"id","n":"máx. 8 palabras","d":"máx. 40 palabras","quien":"","fecha":"","fuente":"url","estado":""}],
 "relaciones":[{"de":"id","a":"id","tipo":"${RELACIONES.join('|')}","porque":"3-8 palabras"}],
 "reflexiona":{"escapa":[{"q":"","porque":""}],"contradice":[{"entre":["id","id"],"porque":""}],"nosabe":[{"q":"","porque":""}]},
 "escenario":{"principal":"${Object.keys(ESCENARIOS).join('|')}","porque":"una frase","otras":["…"],"salas":[]},
 "sigue":[{"q":"máx. 12 palabras","tipo":"donde|cruza|nosabe|decide"}]}
- "papeles" son solo ETIQUETAS ({"contexto":"El contexto"}); TODO el contenido va en "ideas", cada una con su "papel" y su "fuente". Las relaciones unen ideas (o "centro"), nunca papeles.
- ${previo ? 'Entre 4 y 8 ideas NUEVAS, cada una unida con alguna de las que ya había.' : 'Entre 8 y 12 ideas, de 3 a 6 papeles.'} Entre ${previo ? 4 : 8} y 14 relaciones. 2-3 cosas en cada parte de "reflexiona". 4 opciones en "sigue".
- "datos": 1-2 series de 3-8 cifras de una misma unidad (por años o entre partes comparables), [{"t":"título","u":"unidad","serie":[["etiqueta",número]],"fuente":"url"}], para un gráfico. Fuente oficial o estadística (INE, Eurostat, Banco Mundial…) o académica; si no, sin "datos".
- OMITE lo que no uses (nada de null ni ""). Solo si toca: "fuentes":["url","url"] (varias buenas, máx. 3, la mejor primero), "lugar", "campo", "dia" y "orden", "sala", "cita", "eje" y "ejes".
- Breve: la respuesta tiene que caber entera.`;
  }
  function cuerpo(entrada, o) {
    o = o || {};
    const c = { model: o.modelo || MODELO, max_tokens: o.max_tokens || 7000, system: SISTEMA, messages: [{ role: 'user', content: prompt(entrada, o) }] };
    if (o.busquedas !== 0) c.tools = [{ type: 'web_search_20250305', name: 'web_search', max_uses: o.busquedas || 3 }];
    // o.fiables (opcional, apagado por defecto): busca solo en dominios de las tres clases buenas; si no hay nada, el intermediario
    // busca en abierto y avisa (lo hace ya para motor/separar.js). Cuesta una búsqueda más cuando no encuentra: ver 16h-FUENTES.md.
    if (c.tools && o.fiables) c.tools[0].allowed_domains = Array.isArray(o.fiables) ? o.fiables.slice(0, 150) : dominiosFiables(o.tipo || (o.pista && o.pista.tipo) || reconoce(entrada).tipo);
    return c;
  }
  // los dominios de las clases buenas, en el orden que prefiere el tipo (el intermediario acepta 150; Tavily, 300)
  // (por turnos entre las tres clases, para que quepan las tres)
  function dominiosFiables(tipo, max) {
    const ls = (PREFIERE[tipo] || PREFIERE._).filter(c => c !== 'divulgacion').map(c => FUENTES[c]), out = new Set(), n = Math.max(...ls.map(l => l.length));
    for (let k = 0; k < n; k++) ls.forEach(l => { if (l[k]) out.add(l[k]); });
    return [...out].slice(0, max || 150);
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

  // ---------- las fuentes: de qué clase es cada una (docs/presentacion/16h-FUENTES.md) ----------
  // Cuatro clases: «enciclopedia» (enciclopedias, universidades, revistas académicas y centros de estudio), «oficial» (organismos,
  // tribunales, boletines, museos, archivos y webs propias de lo que se habla), «prensa» (prensa de referencia de todas las líneas,
  // agencias y verificadores) y «otros» (blogs, webs de turismo o de posicionamiento, foros…). Se cuenta por dominio y sus subdominios.
  // Lista curada y AMPLIABLE: A.FUENTES.prensa.push('midiario.es') se aplica al momento. Nada entra por ser útil: entra por ser de fiar.
  // «divulgacion»: Wikipedia y las enciclopedias abiertas sin autor. Sirven para orientarse, no para sostener un dato (el fundador, 08-12-2026):
  // una cifra que solo sostienen ellas queda «sin confirmar», como la de un blog. La vara es la de un estudio serio o un autor reconocido.
  const FUENTES = {
    divulgacion: ['wikipedia.org', 'wikiwand.com', 'worldhistory.org', 'encyclopedia.com', 'wikimedia.org'],
    enciclopedia: ['britannica.com', 'enciclopedia.cat', 'rah.es', 'csic.es', 'europepmc.org', 'semanticscholar.org', 'redalyc.org', 'scholar.google.com', 'rae.es', 'philosophica.info', 'treccani.it', 'larousse.fr', 'universalis.fr', 'oxfordreference.com', 'oxfordbibliographies.com', 'cervantesvirtual.com', 'cvc.cervantes.es',
      'jstor.org', 'doi.org', 'scielo.org', 'dialnet.unirioja.es', 'persee.fr', 'cairn.info', 'openedition.org', 'philpapers.org', 'arxiv.org', 'nature.com', 'science.org', 'sciencedirect.com', 'springer.com', 'wiley.com', 'tandfonline.com', 'cambridge.org', 'oup.com', 'pnas.org', 'plos.org', 'thelancet.com', 'nejm.org', 'bmj.com', 'cell.com', 'ourworldindata.org', 'pewresearch.org', 'epoch.ai', 'epochai.org',
      'realinstitutoelcano.org', 'cidob.org', 'cfr.org', 'rand.org', 'chathamhouse.org', 'iiss.org', 'carnegieendowment.org', 'csis.org', 'sipri.org', 'stimson.org', 'understandingwar.org', 'crisisgroup.org', 'ecfr.eu', 'bruegel.org', 'piie.com', 'funcas.es', 'fedea.net', 'iustel.com',
      // universidades españolas sin .edu
      'ucm.es', 'uam.es', 'ub.edu', 'uv.es', 'usal.es', 'unav.edu', 'unav.es', 'uned.es', 'uc3m.es', 'upf.edu', 'ugr.es', 'us.es', 'uab.cat', 'uab.es', 'upm.es', 'upv.es', 'uma.es', 'um.es', 'umh.es', 'uji.es', 'unizar.es', 'uniovi.es', 'unican.es', 'uva.es', 'udc.es', 'usc.es', 'uvigo.es', 'ehu.eus', 'ehu.es', 'uca.es', 'uco.es', 'ujaen.es', 'uhu.es', 'ual.es', 'uib.es', 'ulpgc.es', 'ull.es', 'unirioja.es', 'unileon.es', 'ubu.es', 'uclm.es', 'unex.es', 'uah.es', 'urjc.es', 'upo.es', 'uoc.edu', 'udl.cat', 'urv.cat', 'udg.edu', 'uvic.cat', 'upc.edu', 'ceu.es', 'comillas.edu', 'csic.es'],
    oficial: ['boe.es', 'poderjudicial.es', 'tribunalconstitucional.es', 'congreso.es', 'senado.es', 'ine.es', 'bde.es', 'aemet.es', 'cis.es', 'cnmc.es', 'isciii.es', 'sepe.es', 'seg-social.es', 'agenciatributaria.es', 'dgt.es', 'intef.es', 'cervantes.es', 'bne.es', 'patrimonionacional.es', 'alhambra-patronato.es',
      'madrid.es', 'comunidad.madrid', 'gencat.cat', 'bcn.cat', 'juntadeandalucia.es', 'xunta.gal', 'euskadi.eus', 'gva.es', 'carm.es', 'jcyl.es', 'castillalamancha.es', 'aragon.es', 'navarra.es', 'asturias.es', 'cantabria.es', 'larioja.org', 'caib.es', 'gobiernodecanarias.org', 'juntaex.es',
      'un.org', 'unesco.org', 'unhcr.org', 'unicef.org', 'who.int', 'imf.org', 'oecd.org', 'worldbank.org', 'ilo.org', 'wto.org', 'iea.org', 'ipcc.ch', 'fao.org', 'bis.org', 'cern.ch', 'europarl.europa.eu', 'ecb.europa.eu',
      'museodelprado.es', 'museoreinasofia.es', 'museothyssen.org', 'metmuseum.org', 'britishmuseum.org', 'louvre.fr', 'nationalgallery.org.uk', 'rijksmuseum.nl', 'uffizi.it', 'moma.org', 'tate.org.uk', 'bl.uk',
      'esmadrid.com', 'spain.info', 'visitportugal.com', 'visitlisboa.com', 'lisboa.pt', 'cm-lisboa.pt', 'parquesdesintra.pt', 'castelodesaojorge.pt', 'oceanario.pt', 'carris.pt',
      'fifa.com', 'uefa.com', 'rfef.es', 'laliga.com', 'olympics.com', 'fcbarcelona.com', 'fcbarcelona.es', 'realmadrid.com', 'atleticodemadrid.com'],
    prensa: ['elpais.com', 'elmundo.es', 'abc.es', 'lavanguardia.com', 'elconfidencial.com', 'eldiario.es', 'larazon.es', 'publico.es', 'elperiodico.com', '20minutos.es', 'elespanol.com', 'vozpopuli.com', 'theobjective.com', 'infolibre.es', 'eldebate.com', 'libertaddigital.com', 'elindependiente.com',
      'efe.com', 'europapress.es', 'rtve.es', 'cadenaser.com', 'cope.es', 'ondacero.es', 'lasexta.com', 'antena3.com', 'telecinco.es', 'expansion.com', 'eleconomista.es', 'lavozdegalicia.es', 'elcorreo.com', 'diariovasco.com', 'heraldo.es', 'levante-emv.com', 'lasprovincias.es', 'ideal.es', 'diariodesevilla.es', 'lanuevaespana.es', 'elnortedecastilla.es', 'diariodenavarra.es',
      'ara.cat', 'elnacional.cat', 'vilaweb.cat', 'naciodigital.cat', 'eitb.eus', 'ccma.cat', '3cat.cat', 'newtral.es', 'maldita.es', 'verificat.cat', 'agenciasinc.es', 'elcultural.com', 'revistadelibros.com', 'letraslibres.com', 'jotdown.es', 'elordenmundial.com', 'historia.nationalgeographic.com.es', 'nationalgeographic.com', 'noticias.juridicas.com',
      'reuters.com', 'apnews.com', 'afp.com', 'bbc.com', 'bbc.co.uk', 'theguardian.com', 'nytimes.com', 'washingtonpost.com', 'ft.com', 'economist.com', 'bloomberg.com', 'bloomberglinea.com', 'wsj.com', 'lemonde.fr', 'lefigaro.fr', 'spiegel.de', 'faz.net', 'zeit.de', 'corriere.it', 'repubblica.it', 'publico.pt', 'expresso.pt', 'observador.pt', 'rtp.pt', 'dw.com', 'france24.com', 'aljazeera.com', 'npr.org', 'pbs.org', 'cnn.com', 'politico.com', 'politico.eu', 'theatlantic.com', 'newyorker.com', 'foreignaffairs.com', 'foreignpolicy.com', 'axios.com', 'nikkei.com', 'scmp.com', 'taipeitimes.com', 'focustaiwan.tw', 'technologyreview.com', 'wired.com', 'arstechnica.com', 'smithsonianmag.com', 'scientificamerican.com', 'newscientist.com',
      'clarin.com', 'lanacion.com.ar', 'infobae.com', 'elespectador.com', 'eltiempo.com', 'eluniversal.com.mx', 'milenio.com', 'latercera.com', 'elcomercio.pe', 'fullfact.org', 'politifact.com', 'chequeado.com', 'as.com', 'marca.com', 'mundodeportivo.com', 'sport.es', 'relevo.com', 'espn.com', 'theathletic.com']
  };
  const CLASES_FUENTE = { enciclopedia: 'académica o científica', oficial: 'institucional u oficial', prensa: 'prensa de referencia', divulgacion: 'Wikipedia o divulgación sin autor', otros: 'blog u otras webs' };
  const PATRON_FUENTE = {
    oficial: /(^|\.)(gob|gov|gouv|gv|go|gub)\.[a-z]{2}$|\.(gov|mil|int|museum)$|(^|\.)europa\.eu$|(^|\.)gov\.[a-z]{2}$/,
    enciclopedia: /\.edu(\.[a-z]{2})?$|\.ac\.[a-z]{2}$|(^|\.)(uni|univ)-[a-z0-9-]+\.[a-z]{2,}$/
  };
  const hostDe = u => { try { return new URL(u).hostname.toLowerCase().replace(/^www\d?\./, ''); } catch (e) { return ''; } };
  const enLista = (h, l) => l.some(d => h === d || h.endsWith('.' + d));
  function claseFuente(u) {
    const h = hostDe(u); if (!h) return '';
    if (enLista(h, FUENTES.divulgacion)) return 'divulgacion';
    if (enLista(h, FUENTES.enciclopedia) || PATRON_FUENTE.enciclopedia.test(h)) return 'enciclopedia';
    if (enLista(h, FUENTES.oficial) || PATRON_FUENTE.oficial.test(h)) return 'oficial';
    if (enLista(h, FUENTES.prensa)) return 'prensa';
    return 'otros';
  }
  // qué clase manda según lo que se ha traído: en una sentencia, el boletín o el tribunal; en una noticia, el organismo y la prensa
  const PREFIERE = { sentencia: ['oficial', 'enciclopedia', 'prensa', 'divulgacion'], noticia: ['oficial', 'prensa', 'enciclopedia', 'divulgacion'], geopolitica: ['oficial', 'enciclopedia', 'prensa', 'divulgacion'], _: ['enciclopedia', 'oficial', 'prensa', 'divulgacion'] };
  const rangoFuente = (u, tipo) => { const c = claseFuente(u), l = PREFIERE[tipo] || PREFIERE._, k = l.indexOf(c); return k < 0 ? l.length : k; };
  // todas las fuentes de una pieza («fuente», «fuentes» y la de su cita), sin repetir y de la mejor a la peor (a igual clase, el orden de la IA)
  function fuentesDe(x, tipo) {
    const cita = x && x.cita && typeof x.cita === 'object' && limpia(x.cita.autor) ? x.cita.fuente : ''; // la de una cita, solo si la cita vale (con autor)
    const l = [].concat(x && x.fuente || [], Array.isArray(x && x.fuentes) ? x.fuentes : [], cita || [])
      .map(f => urlOK(f && typeof f === 'object' ? f.url || f.u : f)).filter(Boolean);
    return [...new Set(l)].map((u, k) => [u, rangoFuente(u, tipo), k]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(a => a[0]);
  }
  // pone en la pieza la mejor fuente como «fuente», todas en «fuentes» si hay más de una, su clase y si es débil (solo blogs u otras)
  function ponFuentes(i, fs) {
    i.fuente = fs[0] || '';
    if (fs.length > 1) i.fuentes = fs; else delete i.fuentes;
    if (i.fuente) { i.clase_fuente = claseFuente(i.fuente); if (i.clase_fuente === 'otros' || i.clase_fuente === 'divulgacion') i.debil = true; else delete i.debil; }
    else { delete i.clase_fuente; delete i.debil; }
    return i;
  }
  function recuentoFuentes(es) {
    const r = { enciclopedia: 0, oficial: 0, prensa: 0, divulgacion: 0, otros: 0, sin: 0, debiles: 0, piezas: 0 };
    [es.centro].concat(es.ideas || []).forEach(i => { if (!i) return; r.piezas++; if (!i.fuente) r.sin++; else r[i.clase_fuente || claseFuente(i.fuente)]++; if (i.debil) r.debiles++; });
    return r;
  }
  // sin título de la IA, el del centro sin su fecha y sin cortar a media frase («Boabdil entrega Granada a los Reyes Católicos», no «Boabdil entrega Granada a»)
  const tituloDe = n => { let t = limpia(n).replace(/[.,;:]\s.*$/, '').replace(/\s+(el|en|desde|hacia|hasta)?\s*(\d{1,2}\s+de\s+\w+\s+de\s+)?\d{3,4}.*$/i, '').split(/\s+/).slice(0, 8); while (t.length > 2 && /^(a|al|de|del|el|la|los|las|en|y|e|o|u|con|por|para|que|su|sus|un|una|tras|sobre)$/i.test(t[t.length - 1])) t.pop(); return t.join(' '); };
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
    const CONOCIDAS = new Set(['tipo', 'tipo_libre', 'titulo', 'subtitulo', 'centro', 'papeles', 'ideas', 'relaciones', 'reflexiona', 'escenario', 'sigue', 'ejes', 'datos']);
    Object.keys(j).filter(k => !CONOCIDAS.has(k) && Array.isArray(j[k]) && j[k].some(x => x && typeof x === 'object' && limpia(x.n))).forEach(k => {
      const ya = new Set((Array.isArray(j.ideas) ? j.ideas : []).map(x => x && idOK(x.id)));
      const mas = j[k].filter(x => x && limpia(x.n) && !ya.has(idOK(x.id))).map(x => Object.assign({ papel: k }, x));
      if (mas.length) { j = Object.assign({}, j, { ideas: (Array.isArray(j.ideas) ? j.ideas : []).concat(mas) }); avisos.push(`${mas.length} piezas sueltas en «${k}», sumadas a las ideas`); }
    });
    listaPapeles.forEach(p => { const id = idOK(p && p.id); if (id && !vistos.has(id)) { vistos.add(id); papeles.push({ id, nombre: limpia(p.nombre) || PAPELES[id] || id, que: limpia(p.que) }); } });
    // el centro a veces llega con otro nombre («evento», «analisis», «hecho»…): se rescata el primer objeto suelto que lo parezca
    let c0 = j.centro && typeof j.centro === 'object' && !Array.isArray(j.centro) ? j.centro : null;
    if (!c0) { const k = Object.keys(j).find(k => !CONOCIDAS.has(k) && j[k] && typeof j[k] === 'object' && !Array.isArray(j[k]) && (limpia(j[k].n) || limpia(j[k].titulo) || limpia(j[k].sabe))); if (k) { c0 = j[k]; avisos.push(`el centro venía como «${k}»: rescatado`); } }
    c0 = c0 || {};
    if (!limpia(c0.n) && limpia(c0.titulo)) c0 = Object.assign({}, c0, { n: c0.titulo });
    const centro = ponFuentes({ n: limpia(c0.n) || limpia(j.titulo), sabe: limpia(c0.sabe), nosabe: limpia(c0.nosabe), estado: ESTADOS.includes(c0.estado) ? c0.estado : '', quien: limpia(c0.quien), fuente: '', fecha: fechaOK(c0.fecha) }, fuentesDe(c0, tipo));
    if (tieneCifra(centro.n + ' ' + centro.sabe) && !centro.fuente) { if (centro.estado === 'comprobado' || !centro.estado) centro.estado = 'sin confirmar'; avisos.push('el centro da una cifra sin fuente: queda «sin confirmar»'); }
    if (centro.debil && centro.estado === 'comprobado' && tieneCifra(centro.n + ' ' + centro.sabe)) { centro.estado = 'sin confirmar'; centro.rebaja = 'blog'; avisos.push('el centro da una cifra que solo sostiene un blog, Wikipedia u otra web: queda «sin confirmar»'); }
    const idsPrevios = new Set(previo ? (previo.ideas || []).map(i => i.id) : []);
    const ids = new Set(['centro']); const ideas = [];
    const fuera = (x, motivo) => descartadas.push({ id: x.id || '', n: limpia(x.n), motivo });
    (Array.isArray(j.ideas) ? j.ideas : []).forEach((x, k) => {
      if (!x || !limpia(x.n)) return;
      let id = idOK(x.id) || 'i' + (k + 1); while (ids.has(id) || idsPrevios.has(id)) id += '_';
      const papel = idOK(x.papel) || 'contexto';
      if (!vistos.has(papel)) { vistos.add(papel); papeles.push({ id: papel, nombre: PAPELES[papel] || papel.replace(/_/g, ' '), que: '' }); }
      const i = ponFuentes({ id, papel, n: limpia(x.n), d: limpia(x.d), quien: limpia(x.quien), fecha: fechaOK(x.fecha), fuente: '', estado: ESTADOS.includes(x.estado) ? x.estado : '' }, fuentesDe(x, tipo));
      const texto = i.n + ' ' + i.d;
      const ej = ejeOK(x.eje); if (ej) i.eje = ej; // su sitio entre los dos ejes de las posturas (se valida al final, con todas)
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
      // una cifra que solo sostiene un blog u otra web no está comprobada (16h-FUENTES.md); refuerzaFuentes puede devolverla
      if (i.debil && i.estado === 'comprobado' && tieneCifra(texto)) { i.estado = 'sin confirmar'; i.rebaja = 'blog'; }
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
    const esquema = { tipo, tipo_libre: limpia(j.tipo_libre), titulo: limpia(j.titulo) || tituloDe(centro.n), subtitulo: limpia(j.subtitulo), centro, papeles: papeles.filter(p => ideas.some(i => i.papel === p.id)), ideas, relaciones, reflexiona, escenario: null, sigue: sigue.slice(0, 4) };
    // datos para los gráficos animados: solo con fuente buena y números de verdad (lo demás se quita, con aviso)
    const datos = lista(j.datos).map(d => {
      if (!d || typeof d !== 'object') return null; const f = fuentesDe(d, tipo)[0] || '';
      const serie = lista(d.serie).map(x => Array.isArray(x) ? [limpia(String(x[0] == null ? '' : x[0])).slice(0, 40), Number(String(x[1]).replace(/\s/g, '').replace(',', '.'))] : x && typeof x === 'object' ? [limpia(String(x.e || x.etiqueta || x.n || '')).slice(0, 40), Number(x.v != null ? x.v : x.valor)] : null).filter(x => x && x[0] && Number.isFinite(x[1]));
      if (!limpia(d.t) || serie.length < 2) return null;
      // fechas disfrazadas de cifras (711, 1238, 1492…) o una fila de «total» mezclada con las partes: no es un gráfico
      const sinTotal = serie.filter(x => !/(^|\s|\()total\b/i.test(x[0]));
      if (sinTotal.length < serie.length) avisos.push(`el gráfico «${limpia(d.t)}» mezclaba el total con las partes: quitado el total`);
      if (sinTotal.length < 2 || sinTotal.every(x => Number.isInteger(x[1]) && x[1] >= 300 && x[1] <= 2100) && sinTotal.every((x, k) => !k || x[1] > sinTotal[k - 1][1]) && !/habitantes|personas|muertos|víctimas|votos|km|€|euros|dólares|toneladas/i.test(limpia(d.u) + ' ' + limpia(d.t))) { avisos.push(`el gráfico «${limpia(d.t)}» eran fechas, no cifras: fuera`); return null; }
      serie.length = 0; serie.push(...sinTotal);
      if (!f) { avisos.push(`el gráfico «${limpia(d.t)}» no tenía fuente: fuera`); return null; }
      const c = claseFuente(f); if (c === 'otros' || c === 'divulgacion') { avisos.push(`el gráfico «${limpia(d.t)}» solo lo sostenía un blog o Wikipedia: fuera`); return null; }
      return { t: limpia(d.t).slice(0, 80), u: limpia(d.u).slice(0, 24), serie: serie.slice(0, 12), fuente: f };
    }).filter(Boolean).slice(0, 3);
    if (datos.length) esquema.datos = datos;
    const viable = viables(esquema, salas, previo);
    const pedido = ESCENARIOS[e0.principal] ? e0.principal : '';
    const otras = lista(e0.otras).map(x => limpia(x).split(/[\s:(,]/)[0].toLowerCase()).filter(x => ESCENARIOS[x] && x !== pedido);
    const principal = [pedido].concat(otras, TIPOS[tipo].escenario, 'ideas').find(x => x && viable[x]);
    if (pedido && principal !== pedido) avisos.push(`escenario «${pedido}» sin datos suficientes: se pinta como «${principal}»`);
    esquema.escenario = { principal, nombre: ESCENARIOS[principal].nombre, pinta: ESCENARIOS[principal].pinta, porque: limpia(e0.porque), otras: Object.keys(ESCENARIOS).filter(x => x !== principal && viable[x] && (otras.includes(x) || x !== 'ideas')).slice(0, 3), salas, pedido, viable };
    ponEjes(esquema, j, e0, previo, avisos);
    ponCentro(esquema, formaCentro(esquema, o), avisos);
    const rf0 = recuentoFuentes(esquema), rebajadas = ideas.filter(i => i.rebaja === 'blog').length;
    if (rebajadas) avisos.push(`${rebajadas} cifra${rebajadas > 1 ? 's' : ''} con solo un blog, Wikipedia u otra web de fuente: «sin confirmar»`);
    if (rf0.piezas - rf0.sin > 0 && rf0.debiles * 2 > rf0.piezas - rf0.sin) avisos.push(`fuentes débiles: ${rf0.debiles} de ${rf0.piezas - rf0.sin} piezas con fuente se apoyan solo en blogs u otras webs`);
    esquema.verificacion = { descartadas, avisos, neutralidad: neutralidad(esquema), clases: rf0 };
    return esquema;
  }

  // ---------- el centro según lo que es (lo garantiza el código, no solo el prompt) ----------
  // Un hecho (noticia, hecho, sentencia) lleva su sello con su fuente: es así, no es así, se discute, a medias.
  // Una pregunta (filosofía, IA, geopolítica, ideas, un porqué) lleva lo que se sabe y lo que no, o las posturas: nunca «es así».
  const HECHOS = new Set(['noticia', 'hecho', 'sentencia']), POSTURAS = new Set(['filosofica', 'ia']);
  const SELLOS = ['comprobado', 'no es así', 'discutido', 'a medias', 'sin confirmar', 'previsto', 'leyenda'];
  const esPregunta = t => /^\s*[¿?]|\?\s*$/.test(String(t || ''));
  function formaCentro(es, o) {
    if (HECHOS.has(es.tipo)) return 'hecho';
    const entrada = textoDe((o || {}).entrada), pregunta = esPregunta(entrada || es.titulo);
    if (POSTURAS.has(es.tipo) || (es.escenario.principal === 'constelacion' && (pregunta || es.tipo === 'geopolitica'))) return 'posturas';
    if (es.tipo === 'geopolitica') return 'sabe';
    // «otro»: un porqué o un tema suelto (un cuadro), lo que se sabe y lo que no (el cielo azul: su centro es el mecanismo);
    // una afirmación que se comprueba y resulta falsa o a medias (un bulo) sí es un hecho
    return !pregunta && ['no es así', 'a medias'].includes(es.centro.estado) ? 'hecho' : 'sabe';
  }
  function ponCentro(es, forma, avisos) {
    const c = es.centro, antes = c.estado; c.forma = forma;
    if (forma === 'hecho') {
      if (!SELLOS.includes(c.estado)) c.estado = ['opinión', 'especulativo'].includes(c.estado) ? 'discutido' : c.fuente ? 'comprobado' : 'sin confirmar';
      if (['comprobado', 'no es así'].includes(c.estado) && !c.fuente) { c.estado = 'sin confirmar'; avisos.push(`el centro es un hecho sin fuente: queda «sin confirmar» (decía «${antes}»)`); }
      return;
    }
    const de = papeles => (es.ideas.find(i => papeles.includes(i.papel) && i.d) || {}).d || '';
    if (!c.sabe) c.sabe = de(['explica', 'sostiene', 'medido', 'comprobacion', 'contexto', 'argumento']) || c.n;
    if (!c.nosabe) c.nosabe = (es.reflexiona.nosabe[0] || {}).q || (es.ideas.find(i => i.papel === 'nosabe') || {}).n || '';
    // sin sello: lo que se sabe va en «sabe» con su fuente (y su debilidad, en «debil»/«rebaja»); un sello «sin confirmar» se pintaría «se discute»
    c.estado = forma === 'posturas' || c.estado === 'discutido' ? 'discutido' : '';
    avisos.forEach((a, k) => { if (/^el centro da una cifra/.test(a)) avisos[k] = a.replace('queda «sin confirmar»', 'en una pregunta no lleva sello'); });
    if (antes === 'comprobado' || antes === 'no es así') avisos.push(`el centro es una pregunta: sin el sello «${antes}» (${forma === 'posturas' ? 'las posturas, se discute' : 'lo que se sabe y lo que no'})`);
  }

  // ---------- los ejes de la constelación de posturas (16g-ESQUEMA.md, «API v2»: ejes {x:[-,+], y:[-,+]} y eje [x,y] en cada postura) ----------
  // Se validan; si faltan o no casan, fuera todos: el visor los calcula solo.
  const polos = p => { const l = Array.isArray(p) ? p.map(limpia).filter(Boolean) : []; return l.length === 2 && sinAcentos(l[0]) !== sinAcentos(l[1]) && l.every(x => x.length <= 80) ? l : null; };
  function ejeOK(e) {
    if (!Array.isArray(e) || e.length !== 2) return null;
    const v = e.map(x => typeof x === 'string' && x.trim() ? +x : x);
    return v.every(x => typeof x === 'number' && isFinite(x) && Math.abs(x) <= 1.05) ? v.map(x => Math.round(Math.max(-1, Math.min(1, x)) * 100) / 100) : null;
  }
  function ponEjes(es, j, e0, previo, avisos) {
    const crudos = j.ejes || (e0 && e0.ejes), con = es.ideas.filter(i => i.eje);
    if (!crudos && !con.length) return;
    const ejes = crudos && typeof crudos === 'object' ? { x: polos(crudos.x), y: polos(crudos.y) } : {};
    const todas = con.filter(i => i.quien).concat(previo ? (previo.ideas || []).filter(i => i.eje && i.quien) : []);
    const xs = todas.map(i => i.eje[0]), ys = todas.map(i => i.eje[1]), por = new Map(todas.map(i => [i.id, i.eje]));
    const lejos = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) >= 0.25;
    const motivo = !es.escenario.viable.constelacion ? 'sin posturas que los pidan'
      : !ejes.x || !ejes.y ? 'sin dos polos claros en cada eje'
      : sinAcentos(ejes.x.join('|')) === sinAcentos(ejes.y.join('|')) ? 'iguales'
      : todas.length < 2 ? 'con menos de dos posturas situadas'
      : new Set(todas.map(i => i.eje.join())).size < 2 || Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys)) < 0.4 ? 'con todas las posturas en el mismo sitio'
      : es.relaciones.some(r => r.tipo === 'contradice' && por.has(r.de) && por.has(r.a) && !lejos(por.get(r.de), por.get(r.a))) ? 'con dos posturas que se contradicen en el mismo sitio' : '';
    if (motivo) { es.ideas.forEach(i => { delete i.eje; }); avisos.push(`ejes de las posturas ${motivo}: quitados (los calcula el visor)`); return; }
    con.forEach(i => { if (!i.quien) delete i.eje; }); // una postura siempre es de alguien
    es.ejes = ejes;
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
      // con varias fuentes, de la mejor a la peor, hasta dar con la cifra
      const nums = numerosDe(i.n + ' ' + (i.d || i.sabe || '')), fs = i.fuentes && i.fuentes.length ? i.fuentes : [i.fuente];
      let leida = false, donde = '';
      for (const u of fs) {
        if (!cache.has(u)) {
          if (cache.size >= max) break;
          let t = ''; try { const r = await o.lee(u); t = [r && r.titulo, r && r.desc, r && r.texto].filter(Boolean).join(' '); } catch (e) { t = ''; }
          cache.set(u, t.replace(/[\u00a0\u202f\u2009]/g, ' ').replace(/\s+/g, ' ')); t ? res.leidas++ : res.ilegibles++;
        }
        const pag = cache.get(u);
        if (!pag || pag.length < 200) continue;
        leida = true;
        if (nums.length > 0 && nums.every(x => variantes(x).some(v => pag.includes(v)))) { donde = u; break; }
      }
      if (!leida) { i.fuente_leida = false; continue; }
      i.fuente_leida = true;
      i.cifra_en_fuente = !!donde;
      if (donde) { res.halladas++; if (donde !== i.fuente) i.fuente_cifra = donde; }
      else { res.no_halladas++; if (i.estado === 'comprobado' || !i.estado) { i.estado = 'sin confirmar'; i.rebaja = i.rebaja || 'cifra'; } es.verificacion.avisos.push(`«${i.n}»: la cifra no aparece en su fuente`); }
    }
    es.verificacion.fuentes = res;
    return es;
  }

  // ---------- reforzar con una obra de referencia (opcional, sin IA: o.referencia(q) → [{ url, titulo, texto }], p. ej. A.wikipedia()) ----------
  // Para cada pieza débil (solo blogs), sin fuente o con una cifra que no está en su fuente, busca en la referencia y solo la añade
  // si la página la sostiene de verdad: el artículo es el del tema o nombra algo de la idea, y trae todas sus cifras (con su %) y,
  // junto a la primera, otras dos cosas de la idea. Entonces pasa a ser su fuente (si es mejor), la cifra queda hallada y, si el
  // motor la había rebajado, vuelve a «comprobado». Sin cifras, si sus nombres, años y palabras están juntos en un párrafo, el
  // artículo queda como «lectura» (para seguir leyendo), no como prueba, salvo con o.anclas = 'fuente'. Lo demás, como estaba.
  const VACIAS = new Set('el la los las un una unos unas uno de del al en y e o u por para con sin tras desde hasta sobre entre ante bajo segun su sus se que lo este esta estos estas ese esa como mas pero si no ya hay fue era es son tambien cuando donde porque aunque durante antes despues hoy'.split(' '));
  const VENTANA = 400;
  const escRe = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // palabras demasiado corrientes para probar nada (por su raíz de 6 letras)
  const GENERALES = new Set('contra global mundial primer primera segundo tercer ultimo sistema estrategia estrategico tecnologia dependencia economia economico historia historico importante general durante ademas despues aunque embargo mientras tiempo manera momento politica gobierno internacional nacional social sociedad millones ciudad centro personas cambio proceso desarrollo situacion problema ejemplo formas principal nuevos grandes crisis control fuerzas guerra region posicion periodo siglos decada temporada equipo jugadores partido juegos campeon titulos victoria derrota europeo europea mundo anterior siguiente actual actualmente famoso conocido conocida importancia influencia relacion relaciones caracter elementos diferentes distintos varios muchos algunos cualquier puede pueden podria tienen hacer haber tambien siempre todavia entonces realidad esencial especial personal publico publica obras obra'.split(' ').map(w => w.slice(0, 6)));
  // lo que ancla una idea a una página: sus cifras (las de % llevan su %), sus años, sus nombres propios y sus palabras con contenido.
  // o.tema: lo que ya dice el tema entero no prueba nada de esta idea (en un tema sobre Taiwán, «Taiwán» y «China» salen en todas partes)
  function anclasDe(t, tema) {
    t = limpia(t);
    const fuera = tema ? anclasDe(tema) : null, deTema = fuera ? new Set(fuera.nombres.concat(fuera.claves)) : new Set();
    const nums = [...new Set(numerosDe(t).filter(x => x.replace(/\D/g, '').length >= 2))];
    const pct = [...new Set((t.match(/\d+(?:[.,]\d+)?(?=\s?(?:%|por ciento))/g) || []))];
    const anyos = [...new Set(t.match(/\b(1[0-9]\d\d|20\d\d)\b/g) || [])];
    const nombres = new Set(), claves = new Set();
    t.split(/[.!?:;¿¡]\s+/).forEach(fr => fr.split(/[\s,()«»"“”/]+/).forEach((w, k) => {
      const p = w.replace(/[^\wÁÉÍÓÚÑÜáéíóúñü-]/g, ''), q = sinAcentos(p);
      if (k > 0 && /^[A-ZÁÉÍÓÚÑ][\wáéíóúñü-]{3,}$/.test(p) && !VACIAS.has(q)) { if (!deTema.has(q)) nombres.add(q); }
      else if (/^[a-z-]{6,}$/.test(q) && !VACIAS.has(q) && !GENERALES.has(q.slice(0, 6))) claves.add(q.slice(0, 6)); // por su raíz (eruditos ≈ erudito)
    }));
    const n = [...nombres].filter(x => !deTema.has(x.slice(0, 6)));
    return { nums, pct, anyos, nombres: n, claves: [...claves].filter(c => !n.some(x => x.startsWith(c)) && !(fuera && fuera.nombres.some(x => x.startsWith(c)))).slice(0, 16) };
  }
  // ¿el artículo es el del tema, o su título nombra algo de la idea? (sin esto, «Amerika (miniserie)» o «Relaciones internacionales
  // de la República Popular China» sostenían ideas sobre Taiwán solo por compartir el país)
  const palabrasDe = t => sinAcentos(t).split(/[^a-z0-9ñ]+/).filter(w => (w.length >= 4 || /^\d{3,}$/.test(w)) && !VACIAS.has(w));
  function aTema(titulo, idea, tema) {
    const delTema = new Set(palabrasDe(tema || '')), propias = palabrasDe(titulo).filter(w => !delTema.has(w));
    if (propias.length * 2 <= palabrasDe(titulo).length) return true; // el artículo del tema (la mitad de su título está en el tema)
    const t = ' ' + palabrasDe(idea).join(' ') + ' ';
    return propias.some(w => t.includes(' ' + w.slice(0, Math.max(4, w.length - 2))));
  }
  const plana = t => sinAcentos(String(t || '')).replace(/[\u00a0\u202f\u2009]/g, ' ').replace(/\s+/g, ' ');
  function posiciones(pag, re) { const out = []; let m; re.lastIndex = 0; while ((m = re.exec(pag)) && out.length < 60) { out.push(m.index + (m[1] || '').length); if (re.lastIndex === m.index) re.lastIndex++; } return out; }
  const posNum = (pag, x, pct) => posiciones(pag, new RegExp('(^|[^\\d.,])(?:' + variantes(x).map(escRe).join('|') + ')' + (pct ? '\\s?(?:%|por ciento)' : '(?![\\d]|[.,]\\d)'), 'g'));
  const posPal = (pag, w) => posiciones(pag, new RegExp('(^|[^a-z0-9ñ])' + escRe(w), 'g'));
  function sostiene(texto, a) {
    const pag = plana(texto); if (pag.length < 200) return false;
    const claves = (a.claves || []).map(w => ['c' + w, posPal(pag, w)]);
    const fuertes = a.anyos.map(y => ['a' + y, posNum(pag, y)]).concat(a.nombres.map(w => ['p' + w, posPal(pag, w)]));
    const otras = fuertes.concat(claves);
    // con cifras: todas en la página y, junto a la primera, otras dos cosas de la idea (o una, si no tiene más)
    if (a.nums.length) {
      const pn = a.nums.map(x => posNum(pag, x, (a.pct || []).includes(x))); if (pn.some(l => !l.length) || !otras.length) return false;
      const cerca = otras.filter(([, l]) => l.some(p => pn[0].some(q => Math.abs(p - q) <= VENTANA)));
      return cerca.length >= Math.min(2, otras.length) && cerca.some(([k]) => k[0] !== 'c' || otras.length === claves.length);
    }
    // sin cifras: en un mismo párrafo, la mitad de sus nombres y años (al menos uno) y dos de sus palabras con contenido
    // (las palabras dan lo concreto: un artículo que solo comparte «China» y «Taiwán» no sostiene una idea sobre un bloqueo naval)
    if (!fuertes.length || claves.length < 2 || otras.length < 3) return false;
    const pideF = Math.max(1, Math.ceil(0.5 * fuertes.length)), pideC = Math.min(claves.length, Math.max(2, Math.ceil(0.25 * claves.length)));
    const ev = []; otras.forEach(([k, l]) => l.forEach(p => ev.push([p, k]))); ev.sort((x, y) => x[0] - y[0]);
    const cuenta = new Map(); let ini = 0;
    for (let fin = 0; fin < ev.length; fin++) {
      cuenta.set(ev[fin][1], (cuenta.get(ev[fin][1]) || 0) + 1);
      while (ev[fin][0] - ev[ini][0] > VENTANA) { const k = ev[ini][1]; cuenta.set(k, cuenta.get(k) - 1); if (!cuenta.get(k)) cuenta.delete(k); ini++; }
      const ks = [...cuenta.keys()], c = ks.filter(k => k[0] === 'c').length;
      if (ks.length >= 3 && ks.length - c >= pideF && c >= pideC) return true;
    }
    return false;
  }
  async function refuerzaFuentes(es, o) {
    o = o || {}; const max = o.max == null ? 8 : o.max, cache = o.cache || new Map();
    const res = { consultas: 0, fallos: 0, reforzadas: 0, cifras: 0, devueltas: 0, lecturas: 0 };
    if (typeof o.referencia !== 'function') return Object.assign(es.verificacion, { refuerzo: res }) && es;
    const busca = async q => {
      q = limpia(q).slice(0, 200); if (!q) return [];
      if (cache.has(q)) return cache.get(q);
      if (res.consultas >= max) return [];
      res.consultas++; let r = []; try { r = (await o.referencia(q)) || []; } catch (e) { res.fallos++; r = []; }
      r = r.filter(x => x && urlOK(x.url) && x.texto); cache.set(q, r); return r;
    };
    const tema = limpia(es.titulo || (es.centro && es.centro.n) || es.entrada), temaTxt = [es.titulo, es.entrada, es.centro && es.centro.n].filter(Boolean).join(' ');
    // o.todas (para medir): también las que ya tienen una fuente buena
    const piezas = [es.centro].concat(es.ideas || []).filter(i => i && (o.todas || i.debil || !i.fuente || i.cifra_en_fuente === false));
    for (const i of piezas) {
      const texto = i.n + '. ' + (i.d || i.sabe || ''), a = anclasDe(texto, i === es.centro ? '' : temaTxt);
      if (!a.nums.length && (!(a.nombres.length + a.anyos.length) || a.claves.length < 2)) continue; // sin nada propio que se pueda comprobar
      let hallada = null;
      for (const q of [tema, i.n]) { for (const r of await busca(q)) { if (aTema(r.titulo, texto, temaTxt) && sostiene(r.titulo + '. ' + r.texto, a)) { hallada = r; break; } } if (hallada) break; }
      if (!hallada) continue;
      const u = urlOK(hallada.url), antes = i.fuente;
      // sin cifra, el parecido no basta para probar la idea (en la medición, 5 de 9 eran buenas): queda como lectura para seguir, no como fuente
      // Wikipedia y la divulgación sin autor orientan, pero no prueban (08-12-2026): quedan siempre como lectura
      if ((!a.nums.length && o.anclas !== 'fuente') || claseFuente(u) === 'divulgacion') { i.lectura = { url: u, titulo: limpia(hallada.titulo) }; res.lecturas++; continue; }
      ponFuentes(i, fuentesDe({ fuentes: [u].concat(i.fuentes || (i.fuente ? [i.fuente] : [])) }, es.tipo));
      i.refuerzo = { url: u, por: a.nums.length ? 'cifra' : 'anclas', antes: antes || '' };
      res.reforzadas++;
      if (a.nums.length) { i.cifra_en_fuente = true; if (u !== i.fuente) i.fuente_cifra = u; res.cifras++; }
      if (i.rebaja && (a.nums.length || i.rebaja === 'blog' && !tieneCifra(texto))) { i.estado = 'comprobado'; delete i.rebaja; res.devueltas++; }
      if (!i.estado || (!antes && i.estado === 'sin confirmar' && a.nums.length)) i.estado = 'comprobado';
    }
    es.verificacion.refuerzo = res;
    es.verificacion.clases = recuentoFuentes(es);
    return es;
  }
  // Wikipedia directa (gratis, sin clave ni IA; admite CORS con origin=*): o.fetch, o.idioma ('es'), o.max (artículos por consulta, 2),
  // o.cabeceras (en el navegador, { 'Api-User-Agent': '…' }; en Node, { 'User-Agent': '…' }, que Wikimedia pide). Devuelve la función
  // para refuerzaFuentes: q → [{ url, titulo, texto }] con el texto completo del artículo.
  function wikipedia(o) {
    o = o || {}; const f = o.fetch || (typeof fetch === 'function' ? fetch : null), idioma = o.idioma || 'es', n = o.max || 2, arts = new Map();
    const base = `https://${idioma}.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*&`;
    const pide = async qs => { const r = await f(base + qs, o.cabeceras ? { headers: o.cabeceras } : undefined); if (!r.ok) throw new Error('wikipedia ' + r.status); return r.json(); };
    return async q => {
      if (!f) return [];
      const s = await pide('action=query&list=search&srlimit=' + n + '&srsearch=' + encodeURIComponent(q));
      const out = [];
      for (const t of ((s.query && s.query.search) || []).map(x => x.title)) {
        if (!arts.has(t)) {
          const p = await pide('action=query&prop=extracts&explaintext=1&redirects=1&titles=' + encodeURIComponent(t));
          const pg = ((p.query && p.query.pages) || [])[0] || {};
          arts.set(t, { url: `https://${idioma}.wikipedia.org/wiki/` + encodeURIComponent(String(pg.title || t).replace(/ /g, '_')), titulo: pg.title || t, texto: String(pg.extract || '') });
        }
        out.push(arts.get(t));
      }
      return out;
    };
  }

  // ---------- para mesa/v2/: el esquema como una capa {elementos, enlaces, puertas} (lo adopta el agente del escenario) ----------
  const PUERTA = { donde: 'relaciona', cruza: 'relaciona', nosabe: 'profundiza', decide: 'decide' };
  function aCapa(es, q) {
    const campo = es.escenario && es.escenario.principal === 'campo';
    const el = i => { const y = anyoDe(i.fecha), o = { id: i.id, lado: i.papel || 'centro', n: i.n, a: i.fecha || i.quien || '', t: i.n, d: i.d || i.sabe || '', fuente: i.fuente || '', quien: i.quien || '', fecha: i.fecha || '', marca: i.estado || '' };
      if (i.lugar) Object.assign(o, { lat: i.lugar.lat, lon: i.lugar.lon, lugar: i.lugar.n });
      if (i.dia) o.paso = i.dia; if (i.orden != null) o.orden = i.orden; if (i.sala) o.sala = i.sala; if (i.cita) o.cita = i.cita;
      if (i.campo) { o.px = i.campo.x; o.py = i.campo.y; } if (!campo && y != null) o.y = y;
      if (i.fuentes) o.fuentes = i.fuentes; if (i.clase_fuente) o.clase_fuente = i.clase_fuente; if (i.debil) o.debil = true; if (i.lectura) o.lectura = i.lectura; if (i.eje) o.eje = i.eje;
      if (i.estado === 'leyenda') o.leyenda = true; if (i.estado === 'especulativo') o.especulativo = true; return o; };
    const centro = Object.assign(el(Object.assign({ id: 'centro', papel: 'centro' }, es.centro)), { nosabe: es.centro.nosabe, sabe: es.centro.sabe, forma: es.centro.forma });
    return { q: q || es.entrada || '', titulo: es.titulo, resumen: es.subtitulo, escenario: es.escenario.principal, tiempo: es.escenario.viable && es.escenario.viable.tiempo ? 'anos' : 'ninguno',
      elementos: [centro].concat(es.ideas.map(el)), rutas: es.relaciones.map(r => ({ de: r.de, a: r.a, tipo: r.tipo, porque: r.porque })),
      puertas: es.sigue.map(x => ({ q: x.q, tipo: PUERTA[x.tipo] || 'amplia' })), lados: es.papeles, reflexiona: es.reflexiona, verificacion: es.verificacion, salas: es.escenario.salas || [], ejes: es.ejes || undefined, datos: es.datos || undefined };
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
    const es = lee(textoRespuesta(r), Object.assign({ entrada }, o));
    es.entrada = typeof entrada === 'string' ? entrada : limpia(entrada.texto || entrada.url);
    es.coste = coste(r, c.model, t0);
    return es;
  }

  const api = { formaCentro, ejeOK, aCapa, compruebaFuentes, refuerzaFuentes, wikipedia, anclasDe, sostiene, aTema, FUENTES, CLASES_FUENTE, PREFIERE, claseFuente, fuentesDe, recuentoFuentes, dominiosFiables, numerosDe, MODELO, SISTEMA, TIPOS, PAPELES, ESTADOS, RELACIONES, ESCENARIOS, reconoce, prompt, cuerpo, jsonTolerante, lee, normaliza, viables, neutralidad, articula, coste, textoRespuesta, tieneCifra, urlOK, perfilTxt };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).articular = api;
})(typeof window !== 'undefined' ? window : globalThis);
