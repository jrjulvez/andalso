// and also · MOTOR · hilos: de 3 a 5 hilos para seguir, personales y no al azar (docs/equipo/CONCEPTO.md, clave 1)
//   hilos(tema, perfil?, historial?, o?) → [Hilo]                 sin IA: reglas sobre el tema, el perfil y lo ya preguntado
//   prompt(tema, perfil?, historial?, o?) → { sistema, usuario, max_tokens }   para que la IA afine con lo que acaba de devolver
//   deIA(texto, tema, perfil?, historial?) → [Hilo]                lee lo que devuelve la IA y tira lo que no pasa las reglas
//   afina(base, ia, tema, perfil?, historial?, o?) → [Hilo]        junta los de reglas y los de la IA (la IA manda si pasa)
//   revisa(hilo, tema, perfil?, historial?) → [problemas]          las reglas de un hilo, para las pruebas y para la IA
//   generica(texto) → motivo | ''                                  la lista negra: lo que valdría para cualquiera
//   normaliza(tema) · perfilDe(perfil) · TIPOS · ABRE
//
// tema: lo que sea que crece. Vale cualquiera de estas tres formas:
//   - un escenario (aa_escenarios): { titulo, semilla, capas:[{ elementos:[{ id, lado, n, a, d, fuente, marca, tira }], rutas, puertas }], lazos }
//   - un proyecto del núcleo 2: { titulo, entradas, hechos:[{ id, enunciado, corto, fecha, lugar }], relaciones:[{ de, a, tipo }] }
//   - la forma corta: { titulo, tipo:'hecho'|'pregunta', centro:'texto'|{ n, a }, ideas:[{ id, n, lado, a, tira }], relaciones }
//   Lados de un hecho: explica, provoca, voces, falta, viene. Lados de una pregunta: sostienen, posturas, depende, abierto.
// perfil: { pais:'España' (por defecto), ciudad?, estudia?: '2.º de Bachillerato' | 'Derecho' | 'oposiciones a judicatura'…,
//           temas?: [ 'La Reconquista' | { id, titulo, anios:[desde, hasta], claves:[…] } ] }
// historial: las preguntas que ya ha hecho en este tema (texto o { q }).
// Hilo { id, tipo, nombre, pregunta, porque, para, anade:{ lado, rama, cuelga:[ids], vista, texto }, gasta, de }
//   tipo: acercar | cruzar | escapa | postura | despues | prueba;  para: estudia | pais | tema:<id> | historial | esquema
//   porque empieza siempre por «Porque estudias», «Porque vives en», «Se cruza con tu tema», «Te falta» o «Porque preguntaste».
// Las reglas:
//   1. de 3 a 5, sin dos del mismo tipo mientras haya donde elegir, y al menos uno sale de quién eres (estudias, vives, tus temas);
//   2. nada que valga para cualquiera: ni «Saber más», ni «Contexto histórico», ni preguntas sin un ancla del tema o del perfil;
//   3. el «porque» dice de dónde sale el hilo y, cuando sale del perfil, lo nombra (tu carrera, tu país, tu tema);
//   4. nada de tono político (se reutiliza `politico` de opciones.js) y nada que repita lo ya preguntado;
//   5. cada hilo dice qué rama añade al esquema y de qué idea cuelga.
// La base de reglas (DOMINIOS) trae hilos escritos a mano para los asuntos que más salen; lo demás se resuelve con la
// estructura del tema (lo que está suelto, lo que no se sabe, el tramo sin nada, la postura con menos flechas), la época
// de España en ese año, tus temas y tu historial. La IA, con `prompt`, afina a partir de lo que acaba de devolver.
// Funciona en el navegador (window.andalsoMotor.hilos) y en Node (require).
(function (raiz) {
  const nodo = typeof module !== 'undefined' && module.exports;
  const S = nodo ? require('./separar.js') : (raiz.andalsoMotor || {}).separar;
  const OP = () => { try { return nodo ? require('./opciones.js') : (raiz.andalsoMotor || {}).opciones; } catch (e) { return null; } };
  const limpia = s => (typeof s === 'string' ? s : s == null ? '' : String(s)).replace(/\s+/g, ' ').trim();
  const sinAcentos = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const lista = x => (Array.isArray(x) ? x : []);

  const TIPOS = { acercar: 'Acercar a tu mundo', cruzar: 'Cruzar con otro tema', escapa: 'Lo que se te escapa', postura: 'La otra postura', despues: 'Qué pasó después', prueba: 'Ponte a prueba' };
  const ABRE = ['Porque estudias', 'Porque vives en', 'Se cruza con tu tema', 'Te falta', 'Porque preguntaste'];
  const LADOS = { explica: 'De dónde viene', provoca: 'Lo que provoca', voces: 'Quién dice qué', falta: 'Lo que no se sabe', viene: 'Lo que vino después', sostienen: 'Lo que la sostiene', posturas: 'Las posturas', depende: 'De qué depende', abierto: 'Lo que sigue abierto', lazo: 'Lazo con otro tema', repaso: 'Tu repaso' };
  const HUECAS_CRUCE = new Set('centro ciudad mundo grande grandes primer primera historia gobierno pueblo tiempo momento parte nuevo nueva final epoca'.split(' '));
  const DE_HECHO = ['explica', 'provoca', 'voces', 'falta', 'viene'];
  const DE_PREGUNTA = ['sostienen', 'posturas', 'depende', 'abierto'];
  const NUM = ['cero', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez'];
  const num = n => (n >= 0 && n <= 10 ? NUM[n] : String(n));
  const ROMANOS = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  const romano = n => { let r = ''; for (const [v, s] of ROMANOS) while (n >= v) { r += s; n -= v; } return r; };
  const siglo = a => (a == null ? '' : a < 0 ? `el siglo ${romano(Math.ceil(-a / 100))} a. C.` : `el siglo ${romano(Math.floor((a - 1) / 100) + 1)}`);

  // ---------- la lista negra: lo que valdría para cualquiera ----------
  const NEGRA = [
    [/\bsaber mas\b|\bmas (informacion|detalles|datos)\b|\bconoce mas\b/, '«Saber más»'],
    [/\bcontexto (historico|general|actual)\b|\bel contexto de\b|\bcual es el contexto\b/, '«Contexto histórico»'],
    [/\bprofundiz|\ben profundidad\b|\bahond|\bexplora|\bdescubre\b|\bdescubrir mas\b/, 'verbo de folleto'],
    [/\bcuriosidades\b|\bdatos curiosos\b|\banecdotas\b/, '«Curiosidades»'],
    [/\bque opinas\b|\bque te parece\b|\btu opinion\b|\bque piensas\b/, 'pregunta de chat'],
    [/\bimportancia de\b|\bpor que es importante\b|\bcual es (su|la) (importancia|relevancia)\b|\brelevancia\b/, '«Por qué es importante»'],
    [/\bimpacto de\b|\brepercusiones\b|\bantecedentes\b(?! penales)|\bpanorama\b|\baspectos (clave|principales)\b/, 'epígrafe de manual'],
    [/\btemas relacionados\b|\botros temas\b|\bseguir leyendo\b|\bresumen de\b|\ben resumen\b/, 'navegación, no hilo'],
    [/^¿?(y )?(que mas|algo mas|y despues)\??$/, 'pregunta vacía'],
    [/\b(experiencia|contenido|usuario|insights|increible|magia|magico|revolucion(ar|ario))\b/, 'palabra prohibida (VOZ.md)']
  ];
  const generica = t => { const s = sinAcentos(limpia(t)); const m = NEGRA.find(([re]) => re.test(s)); return m ? m[1] : ''; };

  // ---------- palabras con contenido (para anclar un hilo a su tema o al perfil) ----------
  const VACIAS = new Set('como cual cuales cuando donde quien quienes porque para pero sino desde hasta entre sobre tras ante bajo segun durante mediante contra hacia este esta estos estas ese esa esos esas aquel aquella todo toda todos todas otro otra otros otras mismo misma tiene tienen tenia habia hubo haber hacer hizo hace pasa paso pasar pasaba sabrias podrias habria seria eran fueron esto eso algo nada cosa cosas tema temas tuyo tuya tuyos tus mientras luego despues antes ahora aqui alli entonces tanto tantos tanta cada solo tambien vez veces mucho mucha muchos muchas poco poca pocos casi mas menos bien verdad exactamente decir dice dicen contar cuenta cuentan sale salen queda quedaba queria quedo sigue siguen anos siglo siglos historia historico historica asunto'.split(' '));
  const raiz5 = w => { const k = sinAcentos(w).replace(/[^a-z0-9ñ]/g, ''); return k.length > 5 ? k.slice(0, 5) : k.replace(/(es|s)$/, ''); };
  const raices = s => new Set(String(s || '').split(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+/).filter(w => (w.length > 3 || /^[A-ZÁÉÍÓÚÑ]{2,5}$/.test(w) || /^\d{3,4}$/.test(w)) && !VACIAS.has(sinAcentos(w))).map(raiz5).filter(Boolean));
  const parecido = (a, b) => { if (S && S.parecido) return S.parecido(a, b); const x = raices(a), y = raices(b); const c = [...x].filter(w => y.has(w)).length; return c / Math.max(1, Math.min(x.size, y.size)); };

  // ---------- el tema, en una sola forma ----------
  const anioDe = s => {
    const t = sinAcentos(limpia(s));
    let m = /\b(\d{1,4})\s*a\.?\s*c\b/.exec(t); if (m) return -(+m[1]);
    const sg = /\b(?:s\.\s*|[Ss]iglos?\s+)([IVXL]+)\b/.exec(limpia(s)); // «s. XV», «siglo XV»; nunca «si pienso»
    if (sg && !/\d{3}/.test(t)) { const r = { I: 1, V: 5, X: 10, L: 50 }; let n = 0; const c = sg[1].split(''); c.forEach((ch, i) => { const v = r[ch], w = r[c[i + 1]] || 0; n += v < w ? -v : v; }); return (n - 1) * 100 + 50; }
    m = /(?:^|[^\d])(1\d{3}|20\d{2}|[5-9]\d{2})(?!\d)/.exec(t); return m ? +m[1] : null;
  };
  const rectas = t => limpia(t).replace(/'([^']{2,40})'/g, '«$1»').replace(/"([^"]{2,40})"/g, '«$1»');
  // un papel libre («lo_que_se_ve · Composición visual», «critica · Lo que se cuestionó») → uno de nuestros lados
  function ladoDe(id, nombre, hecho) {
    const s = sinAcentos([id, nombre].join(' ').replace(/_/g, ' '));
    if (/nosabe|no se sabe|falta|abierto|duda|incierto|pendiente|aclarar|sin resolver/.test(s)) return hecho ? 'falta' : 'abierto';
    if (/despues|vino|influencia|repercus|legado|herencia|futuro|emerge|que provoca|posterior/.test(s)) return 'viene';
    if (/provoc|afecta|impacto|efecto|cambia|muertes|consecuencia|resultado|desaparece/.test(s)) return hecho ? 'provoca' : 'depende';
    if (/voces|postura|opina|critica|cuestion|contra|discute|impugna|actor|actitud|interpret|significa|lectura|malentendido|lo que no es|cronista|tension/.test(s)) return hecho ? 'voces' : 'posturas';
    if (/depende|dependencia|variacion|percepcion|condicion/.test(s)) return hecho ? 'explica' : 'depende';
    return hecho ? 'explica' : 'sostienen';
  }
  function normaliza(tema) {
    tema = tema || {};
    if (tema.proyecto && lista(tema.proyecto.hechos).length) tema = tema.proyecto; // un proyecto del núcleo 2 con su envoltorio
    const T = { id: tema.id || 'tema', titulo: limpia(tema.titulo), tipo: '', clase: limpia(tema.clase), centro: null, ideas: [], rels: [], tira: [], texto: '', anio: null };
    const papeles = {}; let refl = tema.reflexiona || null; // los papeles libres que pone articular («lo_que_se_ve», «critica»…) y su reflexión (lo que se escapa, se contradice o no se sabe)
    if (lista(tema.capas).length) {
      tema.capas.forEach((c, ci) => {
        lista(c.elementos).forEach(e => {
          const idea = { id: e.id, n: rectas(e.n), lado: e.lado || '', a: limpia(e.a), d: limpia(e.d), t: limpia(e.t), fuente: e.fuente || '', marca: e.marca || '', fecha: e.fecha || '', quien: limpia(e.quien), tira: lista(e.tira).map(limpia).filter(Boolean), capa: ci };
          if (e.lado === 'centro' && e.nosabe) idea.nosabe = limpia(e.nosabe);
          if (e.lado === 'centro' && !T.centro) T.centro = idea; else T.ideas.push(idea);
          idea.tira.forEach(q => T.tira.push({ q, desde: e.id }));
        });
        lista(c.rutas).forEach(r => T.rels.push({ de: r.de, a: r.a, tipo: r.tipo || '' }));
        lista(c.puertas).filter(p => p && !p.hilo && !p.porque && p.grabada == null).forEach(p => T.tira.push({ q: limpia(p.q), desde: '', tipo: p.tipo || '' })); // lo que puso este motor no es tema
        if (c.esquema) { lista(c.esquema.papeles).forEach(x => x && x.id && (papeles[x.id] = limpia(x.nombre))); if (c.esquema.reflexiona) refl = c.esquema.reflexiona; }
        if (!T.tipo && ['hecho', 'pregunta'].includes(c.escenario)) T.tipo = c.escenario;
      });
      lista(tema.lazos).forEach(r => r && r.de && r.a && T.rels.push({ de: r.de, a: r.a, tipo: r.tipo || '' }));
      lista(tema.formaLibre && tema.formaLibre.lados).forEach(l => Array.isArray(l) && l[0] && !papeles[l[0]] && (papeles[l[0]] = limpia(l[1])));
      if (!T.tipo && tema.formaLibre && tema.formaLibre.esc) T.tipo = tema.formaLibre.esc;
      if (!T.centro && tema.semilla) T.centro = { id: 'centro', n: limpia(tema.semilla.texto), lado: 'centro', a: '', d: '' };
      if (!T.tipo && tema.semilla && tema.semilla.tipo) T.tipo = tema.semilla.tipo === 'pregunta' ? 'pregunta' : 'hecho';
    } else if (lista(tema.piezas).length && tema.centro && typeof tema.centro === 'object') { // docs/contenido/*.json tal cual
      const esc = tema.tipo === 'pregunta' ? 'pregunta' : 'hecho', ej = EJEMPLOS[tema.id];
      T.titulo = T.titulo || (ej && ej.titulo) || limpia(tema.entrada);
      T.centro = { id: 'centro', n: limpia(tema.entrada), lado: 'centro', a: '', d: limpia(tema.centro.texto) };
      tema.piezas.forEach(x => T.ideas.push({ id: x.id, n: limpia(x.titulo), lado: CONT_LADO[esc][x.papel] || (esc === 'pregunta' ? 'sostienen' : 'explica'), a: limpia(x.fecha || x.lugar), d: limpia(x.texto), fuente: lista(x.fuentes).length ? 'si' : '', marca: x.estado || '', fecha: x.fecha || '', tira: [] }));
      lista(tema.relaciones).forEach(r => T.rels.push({ de: r.de, a: r.a, tipo: r.tipo || '' }));
      lista(tema.opciones).forEach(o => T.tira.push({ q: limpia(o.texto), desde: '' }));
      T.tipo = esc;
    } else if (lista(tema.hechos).length) {
      const e = lista(tema.entradas)[0] || {};
      T.centro = { id: e.id || 'centro', n: limpia(e.original || e.titulo || tema.titulo), lado: 'centro', a: '', d: limpia(e.de_que_va) };
      tema.hechos.filter(h => h && h.estado !== 'superado' && !h.borrado).forEach(h => T.ideas.push({ id: h.id, n: limpia(h.corto || h.enunciado), lado: h.lado || '', a: limpia(h.fecha), d: limpia(h.enunciado), fuente: lista(h.fuentes).length ? 'si' : '', marca: h.estado || '', fecha: h.fecha || '', tira: [] }));
      lista(tema.relaciones).forEach(r => T.rels.push({ de: r.de, a: r.a, tipo: r.tipo || '' }));
      lista(tema.hilos).filter(l => l.estado === 'abierto').forEach(l => T.tira.push({ q: limpia(l.pregunta), desde: l.desde || '' }));
      refl = refl || { escapa: lista(tema.hilos).filter(l => l.estado === 'abierto').map(l => ({ q: l.pregunta })) };
      lista(tema.voces).filter(v => v && v.dice).forEach(v => T.ideas.push({ id: v.id, n: limpia(v.dice), lado: 'voces', a: '', d: '', quien: limpia(v.quien), fuente: v.fuente ? 'si' : '', marca: '', fecha: '', tira: [] }));
      T.tipo = ['pregunta', 'duda', 'idea'].includes(e.tipo) ? 'pregunta' : 'hecho';
    } else {
      const c = tema.centro;
      T.centro = typeof c === 'string' ? { id: 'centro', n: limpia(c), lado: 'centro', a: '', d: '' } : Object.assign({ id: 'centro', lado: 'centro', a: '', d: '' }, c || {}, { n: limpia((c && (c.n || c.texto)) || tema.titulo) });
      if (c && typeof c === 'object' && c.nosabe) { T.centro.nosabe = limpia(c.nosabe); T.centro.d = T.centro.d || limpia(c.sabe); }
      lista(tema.papeles).forEach(x => x && x.id && (papeles[x.id] = limpia(x.nombre)));
      lista(tema.ideas).forEach((x, i) => { const idea = { id: x.id || 'i' + (i + 1), n: rectas(x.n || x.texto), lado: x.lado || x.papel || '', a: limpia(x.a || x.fecha), d: limpia(x.d), fuente: x.fuente || '', marca: x.marca || x.estado || '', fecha: x.fecha || '', quien: limpia(x.quien), tira: lista(x.tira).map(limpia).filter(Boolean) }; T.ideas.push(idea); idea.tira.forEach(q => T.tira.push({ q, desde: idea.id })); });
      lista(tema.sigue).forEach(x => x && x.q && T.tira.push({ q: limpia(x.q), desde: '' }));
      // un esquema de articular: es pregunta si su centro dice lo que no se sabe y no es una noticia, un hecho o una sentencia
      if (c && typeof c === 'object' && c.nosabe && !['noticia', 'hecho', 'sentencia'].includes(tema.tipo) && !tema.capas) T.tipo = 'pregunta';
      if (!T.clase && ['noticia', 'sentencia', 'obra'].includes(tema.tipo)) T.clase = tema.tipo;
      lista(tema.relaciones).forEach(r => T.rels.push({ de: r.de, a: r.a, tipo: r.tipo || '' }));
      lista(tema.puertas).forEach(p => T.tira.push({ q: limpia(p.q || p), desde: '' }));
    }
    if (!T.centro) T.centro = { id: 'centro', n: T.titulo, lado: 'centro', a: '', d: '' };
    if (!T.titulo) T.titulo = T.centro.n;
    if (!T.tipo) T.tipo = tema.tipo === 'pregunta' || /\?\s*$/.test(T.centro.n) || /^¿/.test(T.centro.n) ? 'pregunta' : 'hecho';
    if (!['hecho', 'pregunta'].includes(T.tipo)) T.tipo = /\?/.test(T.centro.n) ? 'pregunta' : 'hecho';
    // los papeles que no son los nuestros se leen por su id y su nombre; el original queda en «grupo»
    const validos = (T.tipo === 'hecho' ? DE_HECHO : DE_PREGUNTA).concat(['viene']);
    T.ideas.forEach(i => { i.grupo = i.lado; i.nombreGrupo = papeles[i.lado] || ''; if (!validos.includes(i.lado)) i.lado = ladoDe(i.lado, papeles[i.lado], T.tipo === 'hecho'); i.mito = /malentendido|lo que no es|\bmito|leyenda|no es asi/.test(sinAcentos(i.grupo + ' ' + i.nombreGrupo + ' ' + i.marca)); });
    T.refl = { escapa: lista(refl && refl.escapa), contradice: lista(refl && refl.contradice), nosabe: lista(refl && refl.nosabe) };
    // ¿es un ejemplo grabado? (el tema que hace la app lleva «grabado»; el JSON crudo, su id). Lo que ya ha crecido no se vuelve a ofrecer
    const gid = tema.grabado || (lista(tema.piezas).length && tema.id) || '';
    T.ej = EJEMPLOS[gid] || null; T.grabado = T.ej ? gid : '';
    T.crecidas = new Set(lista(tema.capas).map(c => (new RegExp('^' + gid + '-o(\\d+)$').exec(c && c.id) || [])[1]).filter(x => x != null).map(Number));
    T.anio = tema.anio != null ? +tema.anio : T.ej && T.ej.anio != null ? T.ej.anio : anioDe([T.centro.a, T.centro.fecha, T.centro.n].join(' ')) ?? anioDe(T.titulo);
    T.texto = [T.titulo, T.centro.n, T.centro.d, tema.sub, ...T.ideas.map(i => [i.n, i.t, i.d, i.a].join(' ')), ...T.tira.map(x => x.q)].filter(Boolean).join(' ');
    T.grado = id => T.rels.filter(r => r.de === id || r.a === id).length;
    return T;
  }

  // ---------- el perfil ----------
  const AREAS = [
    ['bach', /bachiller|\bbach\b|ebau|evau|pau\b|selectividad|\bpevau\b/],
    ['eso', /\beso\b|secundaria obligatoria/],
    ['derecho', /derecho|judicatura|fiscal|notari|abogac|juridic|leyes|registros/],
    ['arte', /bellas artes|historia del arte|\barte\b|restaur|conservacion/],
    ['historia', /historia|arqueolog|geografia e historia/],
    ['filosofia', /filosof/],
    ['economia', /economi|\bade\b|empresa|finanzas|contabil/],
    ['ciencias', /fisica|quimica|biolog|matemat|ciencias|astro|geolog/],
    ['ingenieria', /ingenier|informatic|teleco|software|industrial/],
    ['medicina', /medicin|enfermer|farmac|psicolog/],
    ['periodismo', /periodis|comunicacion|audiovisual/],
    ['politicas', /politicas|relaciones internacionales|sociolog/]
  ];
  // dónde vives: la ciudad manda sobre el país (si la app pone «España» por defecto y la persona dijo «Buenos Aires», es Argentina)
  const CIUDADES = [
    ['España', /\b(espana|madrid|barcelona|valencia|sevilla|zaragoza|malaga|murcia|palma|mallorca|bilbao|alicante|cordoba|valladolid|vigo|gijon|oviedo|a coruna|coruna|granada|vitoria|gasteiz|elche|santander|pamplona|iruna|san sebastian|donostia|salamanca|segovia|toledo|burgos|leon|cadiz|huelva|jaen|almeria|badajoz|caceres|logrono|albacete|castellon|tarragona|lleida|lerida|girona|gerona|huesca|teruel|cuenca|guadalajara|soria|avila|zamora|palencia|lugo|ourense|pontevedra|santiago de compostela|las palmas|tenerife|canarias|ceuta|melilla|ibiza|menorca|cataluna|catalunya|andalucia|galicia|asturias|cantabria|euskadi|pais vasco|navarra|aragon|extremadura|castilla|comunitat valenciana|comunidad valenciana|baleares|illes balears|rioja)\b/],
    ['Argentina', /\b(argentina|buenos aires|rosario|mendoza|la plata|tucuman|mar del plata|caba)\b/], ['México', /\b(mexico|cdmx|monterrey|puebla|tijuana|merida)\b/],
    ['Colombia', /\b(colombia|bogota|medellin|cali|barranquilla|cartagena de indias)\b/], ['Chile', /\b(chile|santiago de chile|valparaiso|concepcion)\b/],
    ['Perú', /\b(peru|lima|cusco|cuzco|arequipa)\b/], ['Uruguay', /\b(uruguay|montevideo)\b/], ['Venezuela', /\b(venezuela|caracas|maracaibo)\b/],
    ['Ecuador', /\b(ecuador|quito|guayaquil)\b/], ['Bolivia', /\b(bolivia|la paz|santa cruz de la sierra)\b/], ['Paraguay', /\b(paraguay|asuncion)\b/], ['Cuba', /\b(cuba|la habana)\b/],
    ['Portugal', /\b(portugal|lisboa|oporto|porto)\b/], ['Francia', /\b(francia|paris|lyon|marsella|toulouse)\b/], ['Italia', /\b(italia|roma|milan|napoles|florencia)\b/],
    ['Alemania', /\b(alemania|berlin|munich|hamburgo)\b/], ['Reino Unido', /\b(reino unido|inglaterra|londres|edimburgo|manchester)\b/], ['Estados Unidos', /\b(estados unidos|eeuu|nueva york|miami|los angeles|chicago)\b/]
  ];
  const AMERICA = new Set(['Argentina', 'México', 'Colombia', 'Chile', 'Perú', 'Uruguay', 'Venezuela', 'Ecuador', 'Bolivia', 'Paraguay', 'Cuba', 'Estados Unidos']);
  const ARAGON = /\b(valencia|castellon|alicante|barcelona|girona|gerona|lleida|lerida|tarragona|zaragoza|huesca|teruel|palma|mallorca|menorca|ibiza|baleares|illes balears|cataluna|catalunya|aragon|comunitat valenciana|comunidad valenciana)\b/;
  const paisDe = x => { const s = sinAcentos(limpia(x)); if (!s) return ''; const c = CIUDADES.find(([, re]) => re.test(s)); return c ? c[0] : ''; };
  function perfilDe(p) {
    p = p || {};
    if (p.__perfil) return p;
    const crudo = limpia(p.estudia), s = sinAcentos(crudo);
    const curiosidad = !crudo || /curiosidad|por gusto|nada en concreto|no estudio|^nada$|me interesa/.test(s);
    const estudia = curiosidad ? '' : crudo;
    const oposicion = /oposici/.test(s);
    const area = estudia ? (AREAS.find(([, re]) => re.test(s)) || [''])[0] : '';
    const nivel = !estudia ? (crudo ? 'curiosidad' : '') : area === 'bach' || area === 'eso' ? area : 'uni';
    // cómo se dice: lo que dijo, tal cual («2.º de Bachillerato», «Bachillerato», «3.º de Derecho», «en la universidad»)
    const dicho = !estudia ? '' : oposicion ? `para ${/^oposiciones/i.test(estudia) ? 'las ' + estudia : estudia}` : /^(la )?universidad$/i.test(estudia) ? 'en la universidad' : estudia.replace(/^(estudio|curso|hago)\s+/i, '');
    // dónde: lo que dijo; la ciudad, si es conocida, decide el país. Sin decirlo, no se supone ninguno.
    const donde = limpia(p.donde), ciudadDicha = limpia(p.ciudad) || (donde && !CIUDADES.some(([k]) => sinAcentos(k) === sinAcentos(donde)) ? donde : '');
    const deCiudad = paisDe(ciudadDicha), pais = deCiudad || paisDe(p.pais) && limpia(p.pais) || paisDe(donde) || limpia(p.pais);
    const paisN = CIUDADES.find(([k]) => sinAcentos(k) === sinAcentos(pais)) ? CIUDADES.find(([k]) => sinAcentos(k) === sinAcentos(pais))[0] : pais;
    const ciudad = ciudadDicha && sinAcentos(ciudadDicha) !== sinAcentos(paisN) ? ciudadDicha : '';
    const temas = lista(p.temas).map((x, i) => {
      const o = typeof x === 'string' ? { titulo: x } : (x || {});
      const titulo = limpia(o.titulo);
      const k = CONOCIDOS.find(c => c.re.test(sinAcentos(titulo)));
      return { id: o.id || 't' + (i + 1), titulo, conocido: k ? k.id : '', vivo: !!(k && k.vivo), palabras: new Set([titulo, lista(o.claves).join(' '), k ? k.claves : ''].join(' ').split(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/).filter(w => w.length >= 5).map(w => sinAcentos(w).replace(/(es|s)$/, ''))), anios: o.anios || (k && k.anios) || [anioDe(titulo), anioDe(titulo)].filter(v => v != null), claves: new Set([...raices(titulo), ...raices(lista(o.claves).join(' ')), ...raices(k ? k.claves : '')]), de: k ? k.de : 'tu tema «' + titulo + '»' };
    }).filter(t => t.titulo);
    const espana = paisN === 'España';
    return { __perfil: true, pais: paisN, ciudad, donde: ciudad || paisN, espana, america: AMERICA.has(paisN), aragon: espana && ARAGON.test(sinAcentos(ciudad)), estudia, area, nivel, oposicion, dicho, temas };
  }

  // ---------- temas que la gente ya tiene (para cruzar): con sus años y sus palabras ----------
  const CONOCIDOS = [
    { id: 'reconquista', re: /reconquista|al-?andalus|reinos cristianos/, anios: [711, 1492], claves: 'Granada Castilla Aragón al-Ándalus nazarí cristianos musulmanes', de: 'tu tema de la Reconquista' },
    { id: 'republica', re: /segunda republica|ii republica/, anios: [1931, 1939], claves: 'República Guerra Civil Azaña Constitución 1931', de: 'tu tema de la Segunda República' },
    { id: 'guerracivil', re: /guerra civil/, anios: [1936, 1939], claves: 'Guerra Civil República Franco', de: 'tu tema de la Guerra Civil' },
    { id: 'kant', re: /\bkant\b|ilustracion/, anios: [1724, 1804], claves: 'Kant Ilustración libertad autonomía razón imperativo deber', de: 'tu tema de Kant' },
    { id: 'romano', re: /derecho romano|justiniano/, anios: [-450, 565], claves: 'Roma Justiniano Corpus propiedad Digesto', de: 'tu tema de Derecho romano' },
    { id: 'constitucion', re: /constitucion( espanola)?( de)? 1978|constitucion espanola/, anios: [1978, 1978], vivo: true, claves: 'Constitución artículo derechos fundamentales Tribunal Constitucional', de: 'tu tema de la Constitución de 1978' },
    { id: 'tjue', re: /tribunal de justicia de la (ue|union)|tjue|luxemburgo/, anios: [1952, 2026], vivo: true, claves: 'Luxemburgo directiva prejudicial Unión Europea primacía', de: 'tu tema del Tribunal de Justicia de la UE' },
    { id: 'rutaseda', re: /ruta de la seda/, anios: [-130, 1453], claves: 'China seda Samarcanda Venecia caravanas comercio Asia', de: 'tu tema de la Ruta de la Seda' },
    { id: 'chernobil', re: /chern[oó]bil/, anios: [1986, 1986], claves: 'nuclear central radiación URSS energía reactor', de: 'tu tema de Chernóbil' },
    { id: 'templarios', re: /templari|cruzadas/, anios: [1119, 1312], claves: 'cruzadas Jerusalén órdenes militares templarios', de: 'tu tema de los templarios' },
    { id: 'siglodeoro', re: /siglo de oro|barroco/, anios: [1550, 1680], claves: 'Barroco Velázquez Cervantes Felipe IV Austrias', de: 'tu tema del Siglo de Oro' },
    { id: 'guerrafria', re: /guerra fria/, anios: [1947, 1991], claves: 'URSS Estados Unidos China telón muro', de: 'tu tema de la Guerra Fría' },
    { id: 'meninas', re: /meninas|velazquez/, anios: [1656, 1656], claves: 'Velázquez Prado Felipe IV pintura espejo', de: 'tu tema de Las Meninas' }
  ];

  // ---------- España en cada época (para «acercar» cuando no hay nada escrito a mano) ----------
  const ESPANA = [
    [-218, 409, 'Hispania, una provincia de Roma', 'la Hispania romana'], [409, 711, 'el reino visigodo de Toledo', 'la Hispania visigoda'],
    [711, 1031, 'al-Ándalus, con capital en Córdoba, y unos reinos cristianos en el norte', 'la Córdoba de los omeyas'],
    [1031, 1212, 'taifas al sur y reinos cristianos al norte', 'la España de las taifas'],
    [1212, 1479, 'Castilla, Aragón, Navarra y la Granada nazarí, cada una a lo suyo', 'la Castilla y el Aragón de entonces'],
    [1479, 1516, 'la de los Reyes Católicos', 'la España de los Reyes Católicos'], [1516, 1700, 'la monarquía de los Austrias', 'la España de los Austrias'],
    [1700, 1808, 'la de los primeros Borbones', 'la España de los Borbones ilustrados'], [1808, 1833, 'un país en guerra con Napoleón y luego con Fernando VII', 'la España de Fernando VII'],
    [1833, 1874, 'un ensayo liberal a trompicones', 'la España isabelina'], [1874, 1923, 'la de la Restauración', 'la España de la Restauración'],
    [1923, 1931, 'la dictadura de Primo de Rivera', 'la España de Primo de Rivera'], [1931, 1936, 'la Segunda República', 'la España de la República'],
    [1936, 1939, 'un país en guerra civil', 'la España de la guerra'], [1939, 1975, 'una dictadura, la de Franco', 'la España del franquismo'],
    [1975, 1982, 'la de la Transición', 'la España de la Transición'], [1982, 2100, 'la democracia que conoces, en la Unión Europea desde 1986', 'la España de hoy']
  ];
  const espanaEn = a => { if (a == null) return null; const e = ESPANA.find(([d, h]) => a >= d && a < h); return e ? { que: e[2], de: e[3], corta: e[3].replace(/^la España del /, 'el ').replace(/^la España de (la |los |las )?/, (m, x) => x || '') } : null; };

  // ---------- hilos escritos a mano para los asuntos que más salen ----------
  // Cada uno: q (la pregunta), por (el porque, con su apertura), rama (lo que añade), lado (opcional), vista (opcional).
  // espana: para quien vive en España. Por área de estudios: bach, derecho, historia, filosofia, ciencias, arte…
  // puentes: con un tema conocido del perfil (CONOCIDOS). quita: el hilo de estudio al que sustituye el puente.
  const DOMINIOS = [
    {
      id: 'bizancio', obvia: 'cañones', re: /constantinopla|bizanc|otoman|mehmed|estambul/, anclas: 'Constantinopla Bizancio otomanos Mehmed murallas',
      espana: { q: '¿Qué hacían unos catalanes defendiendo las murallas en 1453?', por: 'Porque vives en España: el cónsul de los catalanes en la ciudad, Pere Julià, luchó en la defensa y lo pagó caro.', rama: 'Catalanes en las murallas', lado: 'voces', vista: 'mapa' },
      bach: { es: true, q: '¿Por qué unos manuales cierran la Edad Media en 1453 y otros en 1492?', por: 'Porque estudias 2.º de Bachillerato, y en Historia de España la Edad Moderna empieza con los Reyes Católicos, no con Mehmed II.', rama: '1453 o 1492', lado: 'voces', vista: 'tiempo' },
      derecho: { q: '¿Qué ley tenían los cristianos de Estambul al día siguiente de la caída?', por: 'Porque estudias Derecho: Mehmed II dejó que el patriarca ortodoxo juzgara a los suyos en lo civil, un derecho por comunidad y no por territorio.', rama: 'Un derecho para cada fe', lado: 'provoca' },
      historia: { q: '¿Cuánto pesaron los cañones y cuánto la falta de ayuda de Venecia?', por: 'Porque estudias Historia, y aquí la explicación de una sola causa no aprueba.', rama: 'Las causas, pesadas', lado: 'explica', vista: 'causa' },
      despues: { q: '¿Cuándo dejó Constantinopla de llamarse así?', por: 'Te falta lo que vino después: los otomanos ya decían Estambul, pero el nombre no fue el único oficial hasta 1930.', rama: 'De Constantinopla a Estambul', lado: 'viene', vista: 'tiempo' },
      postura: { q: '¿Cómo contó la caída Tursun Beg, que la vio desde el bando de Mehmed?', por: 'Te falta la otra orilla: la caída también tiene cronistas otomanos, y no cuentan el mismo día.', rama: 'La versión otomana', lado: 'voces' },
      puentes: {
        reconquista: { q: '¿Por qué una ciudad cristiana cae en 1453 y una musulmana en 1492?', por: 'Se cruza con tu tema de la Reconquista: Constantinopla y Granada son la misma escena con los papeles cambiados, a 39 años de distancia.', rama: 'Constantinopla y Granada', vista: 'tiempo', quita: 'bach' },
        romano: { q: '¿Cómo llegó el Derecho de Justiniano a Bolonia antes de que cayera la ciudad?', por: 'Se cruza con tu tema de Derecho romano: el Corpus se compiló aquí y en 1453 ya llevaba siglos estudiándose en Bolonia.', rama: 'De Constantinopla a Bolonia', vista: 'mapa' },
        rutaseda: { q: '¿Es verdad que la caída cerró la Ruta de la Seda y empujó a Colón?', por: 'Se cruza con tu tema de la Ruta de la Seda: lo cuentan muchos manuales y los historiadores llevan décadas matizándolo.', rama: 'El mito de la ruta cerrada', vista: 'mapa' },
        templarios: { q: '¿Por qué los cruzados saquearon Constantinopla en 1204 si iban a Jerusalén?', por: 'Se cruza con tu tema de los templarios: es la cruzada que se desvió, y Bizancio no volvió a levantar cabeza.', rama: 'La cruzada desviada', vista: 'tiempo' }
      }
    },
    {
      id: 'albedrio', obvia: 'Libet', re: /libre albedrio|libertad de (la )?voluntad|determinis|\blibet\b|compatibil|libres de verdad|elegimos/, anclas: 'libre albedrío libertad elegir determinismo voluntad Libet',
      espana: { q: '¿Cómo decide un juez español si pudiste elegir?', por: 'Porque vives en España, y el Código Penal da por hecho que eliges, salvo en los casos de su artículo 20.', rama: 'La ley lo da por hecho', lado: 'depende', no: ['derecho'] },
      derecho: { q: '¿Qué queda de la culpabilidad si nadie pudo obrar de otro modo?', por: 'Porque estudias Derecho, y todo el Penal descansa en ese «pudo obrar de otro modo».', rama: 'Culpa sin libertad', lado: 'depende' },
      bach: { es: true, q: '¿Qué contesta Ortega con eso de «yo soy yo y mi circunstancia»?', por: 'Porque estudias 2.º de Bachillerato, Ortega suele caer en Historia de la Filosofía y su circunstancia es media respuesta a esto.', rama: 'Ortega y la circunstancia', lado: 'posturas' },
      filosofia: { q: '¿Qué separa la libertad de Spinoza de la de Kant?', por: 'Porque estudias Filosofía: los dos dicen «libertad» y no hablan de lo mismo.', rama: 'Dos libertades', lado: 'posturas' },
      postura: { q: '¿Qué responde un compatibilista al experimento de Libet?', por: 'Te falta la postura de en medio: ni todo está escrito ni eliges desde la nada, y es la que firma la mayoría de los filósofos.', rama: 'El compatibilismo', lado: 'posturas' },
      escapa: { q: '¿Qué midió exactamente Libet en 1983, y qué no?', por: 'Te falta mirar el experimento por dentro: se cita mucho y se lee poco.', rama: 'El experimento por dentro', lado: 'sostienen' },
      despues: { q: '¿Qué cambió cuando se releyó el experimento de Libet en 2012?', por: 'Te falta lo que vino después: en 2012 un equipo francés volvió a mirar las mismas ondas y sacó otra conclusión.', rama: 'Libet, releído', lado: 'sostienen', vista: 'tiempo' },
      puentes: {
        kant: { q: '¿Cómo encaja Kant la libertad en un mundo donde todo tiene causa?', por: 'Se cruza con tu tema de Kant: lo resolvió partiendo al ser humano en dos, y no todo el mundo se lo compra.', rama: 'Kant: libres y causados' },
        constitucion: { q: '¿Qué protege el «libre desarrollo de la personalidad» si no elegimos?', por: 'Se cruza con tu tema de la Constitución de 1978: el artículo 10 da por hecho justo lo que aquí se discute.', rama: 'El artículo 10' }
      }
    },
    {
      id: 'taiwan', obvia: 'chips', re: /taiwan|taipei|formosa|tsmc|semiconductor/, anclas: 'Taiwán China Pekín Taipéi estrecho chips isla',
      espana: { q: '¿Qué hacían los españoles en el norte de Taiwán en 1626?', por: 'Porque vives en España, y durante dieciséis años hubo allí un fuerte español, el de San Salvador.', rama: 'La Formosa española', lado: 'sostienen', vista: 'mapa' },
      derecho: { q: '¿Es Taiwán un Estado para el derecho internacional?', por: 'Porque estudias Derecho: cumple casi todo lo que pide la Convención de Montevideo y apenas una docena de países lo reconoce.', rama: 'Un Estado sin reconocer', lado: 'depende' },
      bach: { q: '¿Qué pasó en 1949 para que dos gobiernos se llamen China?', por: 'Porque estudias 2.º de Bachillerato, y en un examen de historia no caen los chips: cae 1949.', rama: '1949, las dos Chinas', lado: 'sostienen', vista: 'tiempo' },
      postura: { q: '¿Cómo cuentan lo mismo en Pekín y en Taipéi?', por: 'Te falta oír a las dos orillas: para una es una provincia, para la otra un país, y cada palabra cuenta.', rama: 'Pekín y Taipéi', lado: 'posturas' },
      escapa: { q: '¿Por qué los chips más avanzados salen casi todos de una sola isla?', por: 'Te falta lo que no sale en el mapa: lo que se juega allí no es solo territorio.', rama: 'Los chips', lado: 'depende' },
      despues: { q: '¿Qué cambió en 1971, cuando la ONU dio el asiento de China a Pekín?', por: 'Te falta el giro: desde 1971 el asiento de China en la ONU es de Pekín, y Taipéi se quedó fuera.', rama: '1971, la ONU', lado: 'sostienen', vista: 'tiempo' },
      puentes: {
        rutaseda: { q: '¿Es el estrecho de Taiwán la Ruta de la Seda de los chips?', por: 'Se cruza con tu tema de la Ruta de la Seda: cambia la seda por silicio y el camello por portacontenedores.', rama: 'Seda y silicio', vista: 'mapa' },
        guerrafria: { q: '¿Por qué Taiwán aguantó la Guerra Fría sin que nadie la reconociera?', por: 'Se cruza con tu tema de la Guerra Fría: la isla fue una de sus fronteras calientes.', rama: 'Una frontera de la Guerra Fría', vista: 'tiempo' }
      }
    },
    {
      id: 'hipoteca', obvia: 'abusiva', re: /clausulas? suelo|\birph\b|clausulas? abusiva|93\/13|hipotec[^.]{0,80}\bsuelo\b|\bsuelo\b[^.]{0,80}hipotec/, anclas: 'hipoteca suelo cláusula banca Supremo Luxemburgo devolución',
      espana: { q: '¿Llevaba suelo la hipoteca de tu casa?', por: 'Porque vives en España, donde casi todas las hipotecas eran a tipo variable y muchas traían suelo.', rama: 'La hipoteca de casa', lado: 'provoca' },
      derecho: { es: true, q: '¿Cómo pudo un tribunal de Luxemburgo enmendar al Supremo?', por: 'Porque estudias Derecho, y esto es primacía del Derecho de la UE en estado puro: la Directiva 93/13 frente a la sentencia del Supremo de 2013.', rama: 'Luxemburgo y el Supremo', lado: 'explica' },
      bach: { q: '¿Qué es exactamente un suelo en una hipoteca variable?', por: 'Porque estudias 2.º de Bachillerato y, dentro de no tanto, la firma de una hipoteca puede ser la tuya.', rama: 'Qué es un suelo', lado: 'explica' },
      economia: { q: '¿Cuánto movió el suelo la cuota cuando el euríbor bajó de cero?', por: 'Porque estudias Economía: el suelo convertía una hipoteca variable en una fija solo hacia un lado.', rama: 'El suelo en números', lado: 'explica', vista: 'tiempo' },
      postura: { q: '¿Qué argumentó la banca para devolver solo desde 2013?', por: 'Te falta la otra parte: el Supremo le dio la razón en 2013 y Luxemburgo se la quitó en 2016.', rama: 'El argumento de la banca', lado: 'voces' },
      escapa: { q: '¿Qué es la «transparencia material», y por qué tumbó los suelos?', por: 'Te falta la palabra clave: el suelo no era ilegal en sí, el problema era cómo se explicó.', rama: 'Transparencia material', lado: 'explica' },
      despues: { q: '¿Qué fue de los juzgados que se abrieron solo para las cláusulas suelo?', por: 'Te falta lo que vino después: en 2017 se especializaron juzgados en toda España solo para estos pleitos.', rama: 'Los juzgados de 2017', lado: 'viene', vista: 'tiempo' },
      puentes: {
        tjue: { q: '¿Qué preguntó el juzgado de Granada que llevó los suelos a Luxemburgo?', por: 'Se cruza con tu tema del Tribunal de Justicia de la UE: todo empezó con una cuestión prejudicial de un juzgado de Granada.', rama: 'La cuestión prejudicial', quita: 'derecho' },
        constitucion: { q: '¿Qué pinta el artículo 51 de la Constitución en los suelos?', por: 'Se cruza con tu tema de la Constitución de 1978: el 51 manda a los poderes públicos defender a los consumidores.', rama: 'El artículo 51' }
      }
    },
    {
      id: 'ia', obvia: 'automatización', re: /\bia\b|inteligencia artificial|chatgpt|\bllm\b|automatiz|robots?\b|maquinas? que piens/, anclas: 'IA máquinas trabajo empleo algoritmos',
      espana: { q: '¿Por qué la agencia española que vigila la IA está en A Coruña?', por: 'Porque vives en España, el primer país de la UE que montó una agencia solo para esto: la AESIA.', rama: 'La AESIA', lado: 'depende', vista: 'mapa' },
      derecho: { es: true, q: '¿Quién responde si una IA se equivoca contigo?', por: 'Porque estudias Derecho: el Reglamento europeo de IA ordena los sistemas por riesgo, pero quién paga los platos rotos sigue a medio escribir.', rama: 'Quién responde', lado: 'depende' },
      bach: { es: true, q: '¿Qué diría Descartes de una máquina que conversa?', por: 'Porque estudias 2.º de Bachillerato, Descartes suele caer en Filosofía y escribió que una máquina jamás respondería con sentido a lo que se le dice.', rama: 'Descartes y las máquinas', lado: 'posturas' },
      ingenieria: { q: '¿Qué tareas de tu futuro trabajo ya hace una IA, y cuáles no?', por: 'Porque estudias Ingeniería, y la pregunta no es abstracta: es tu primer empleo.', rama: 'Tu oficio', lado: 'depende' },
      postura: { q: '¿Quién sostiene que creará más empleo del que destruye, y con qué datos?', por: 'Te falta la otra postura: aquí hay economistas serios en las dos orillas.', rama: 'Los optimistas, con datos', lado: 'posturas' },
      escapa: { q: '¿Qué pasó con los empleados de banca cuando llegaron los cajeros automáticos?', por: 'Te falta el precedente: hay un caso muy estudiado y no salió como todo el mundo esperaba.', rama: 'El precedente del cajero', lado: 'sostienen', vista: 'tiempo' },
      puentes: {
        kant: { q: '¿Puede una máquina ser autónoma en el sentido de Kant?', por: 'Se cruza con tu tema de Kant: para él, autonomía es darte tus propias leyes, y una IA las recibe hechas.', rama: 'Autonomía según Kant' },
        chernobil: { q: '¿Se puede vigilar la IA como se vigila lo nuclear desde Chernóbil?', por: 'Se cruza con tu tema de Chernóbil: hay quien propone para la IA un organismo como el que vigila las centrales.', rama: 'Un vigilante como el nuclear' }
      }
    },
    {
      id: 'apagon', obvia: 'tensión', re: /apagon|red electrica|cero (energetico|electrico)|blackout|sin luz|interconexion/, anclas: 'apagón red luz electricidad centrales tensión',
      espana: { q: '¿Cómo se arranca una red que se ha apagado entera?', por: 'Porque vives en España, y aquel día la luz volvió por tramos, con las hidroeléctricas y las conexiones con Francia y Marruecos tirando del resto.', rama: 'El arranque en negro', lado: 'viene', vista: 'mapa' },
      derecho: { q: '¿Quién paga lo que se estropeó en el apagón?', por: 'Porque estudias Derecho: responsabilidad civil, fuerza mayor y una factura que nadie quiere firmar.', rama: 'Quién paga', lado: 'provoca' },
      bach: { q: '¿Qué es la inercia de una red eléctrica y por qué importa que algo gire?', por: 'Porque estudias 2.º de Bachillerato y, si das Física o Tecnología, esto es tu temario con titular de periódico.', rama: 'La inercia', lado: 'explica' },
      ingenieria: { q: '¿Qué protecciones saltaron primero, y por qué en cascada?', por: 'Porque estudias Ingeniería, y un apagón así se aprende leyendo la secuencia de disparos, segundo a segundo.', rama: 'La cascada', lado: 'explica', vista: 'tiempo' },
      postura: { q: '¿Por qué no coinciden los informes sobre la causa?', por: 'Te falta poner los informes uno al lado del otro: no dicen lo mismo, y conviene saber en qué se separan.', rama: 'Los informes, enfrentados', lado: 'voces' },
      escapa: { q: '¿Por qué se apagó también Portugal, y no Francia?', por: 'Te falta mirar el mapa entero: la península cayó entera y la frontera con Francia aguantó.', rama: 'El mapa del apagón', lado: 'explica', vista: 'mapa' },
      puentes: {
        chernobil: { q: '¿Qué hicieron las centrales nucleares cuando se fue la luz?', por: 'Se cruza con tu tema de Chernóbil: las nucleares españolas se desconectaron solas ese día y tardaron en volver.', rama: 'Las nucleares, ese día' }
      }
    },
    {
      id: 'meninas', obvia: 'espejo', re: /meninas|velazquez/, anclas: 'Meninas Velázquez Prado espejo infanta cuadro',
      espana: { q: '¿Quiénes son los dos borrosos del espejo del fondo?', por: 'Porque vives en España: lo tienes en el Prado, y el cuadro entero gira alrededor de ese espejo.', rama: 'El espejo del fondo', lado: 'explica' },
      bach: { es: true, q: '¿Qué cuenta el cuadro de la corte de Felipe IV, en plena crisis?', por: 'Porque estudias 2.º de Bachillerato y, si das Historia del Arte, este cuadro cae casi seguro.', rama: 'La corte en crisis', lado: 'explica', vista: 'tiempo' },
      derecho: { q: '¿Por qué le costó tanto a Velázquez la cruz que lleva pintada?', por: 'Porque estudias Derecho: para entrar en la Orden de Santiago había que probar que no vivías de un oficio, y pintar lo era.', rama: 'La cruz de Santiago', lado: 'voces' },
      arte: { q: '¿Desde dónde está pintado, y dónde te deja a ti?', por: 'Porque estudias Arte, y la perspectiva de este cuadro es una trampa puesta a propósito.', rama: 'El punto de vista', lado: 'explica' },
      postura: { q: '¿Es un retrato de la infanta o de los reyes que miran?', por: 'Te falta la otra lectura: Foucault defendió que el centro del cuadro es quien lo mira, y no todos le compran la idea.', rama: 'La lectura de Foucault', lado: 'voces' },
      despues: { q: '¿Por qué Picasso lo pintó 58 veces en 1957?', por: 'Te falta lo que vino después: tres siglos más tarde, Picasso se encerró con él en Cannes.', rama: 'Las Meninas de Picasso', lado: 'viene', vista: 'tiempo' },
      escapa: { q: '¿Qué hay en el lienzo enorme que vemos del revés?', por: 'Te falta lo que no se ve: medio cuadro es la trasera de otro cuadro.', rama: 'El lienzo de espaldas', lado: 'falta' },
      puentes: {
        republica: { q: '¿Cómo acabó Las Meninas en Ginebra en 1939?', por: 'Se cruza con tu tema de la Segunda República: en la guerra, el Gobierno republicano sacó el cuadro del Prado y acabó expuesto en Suiza.', rama: 'El viaje a Ginebra', vista: 'mapa' },
        guerracivil: { q: '¿Cómo acabó Las Meninas en Ginebra en 1939?', por: 'Se cruza con tu tema de la Guerra Civil: el cuadro salió del Prado con el resto del tesoro y acabó expuesto en Suiza.', rama: 'El viaje a Ginebra', vista: 'mapa' },
        siglodeoro: { q: '¿Qué pinta Velázquez en el Siglo de Oro de Cervantes y Quevedo?', por: 'Se cruza con tu tema del Siglo de Oro: es su último gran cuadro y el más literario.', rama: 'Velázquez y los suyos' }
      }
    },
    {
      id: 'cielo', obvia: 'Rayleigh', re: /cielo (es )?azul|color del cielo|\brayleigh\b|dispersion de la luz|atardecer(es)? (rojo|naranja)/, anclas: 'cielo azul luz atardecer dispersión Rayleigh color',
      espana: { q: '¿Por qué el cielo se puso naranja con la calima de marzo de 2022?', por: 'Porque vives en España: aquel día media península vio el cielo color mostaza, y es la misma física con otro polvo.', rama: 'La calima de 2022', lado: 'sostienen' },
      bach: { q: '¿Por qué el cielo es azul y no violeta, si el violeta se dispersa más?', por: 'Porque estudias 2.º de Bachillerato y, si das Física, esta es la pregunta que separa el siete del diez.', rama: 'Azul, no violeta', lado: 'depende' },
      derecho: { es: true, q: '¿De quién es el cielo que tienes encima de casa?', por: 'Porque estudias Derecho: el Código Civil te da el suelo y lo de debajo, y la Ley de Navegación Aérea se queda con el aire.', rama: 'El cielo tiene dueño', lado: 'depende', paises: { Argentina: { q: '¿De quién es el cielo que tienes encima de casa?', por: 'Porque estudias Derecho: el Código Civil y Comercial lleva tu dominio hasta el espacio aéreo, pero solo hasta donde lo puedas aprovechar.' } } },
      ciencias: { q: '¿Cómo se mide la dispersión de Rayleigh fuera del libro?', por: 'Porque estudias Ciencias, y la cuarta potencia de la longitud de onda se puede comprobar con una linterna y un vaso de leche.', rama: 'El experimento casero', lado: 'sostienen' },
      postura: { q: '¿De verdad el cielo es azul porque refleja el mar?', por: 'Te falta desmontar la explicación de toda la vida: es la más repetida y no aguanta un atardecer.', rama: 'El mito del mar', lado: 'posturas' },
      despues: { q: '¿Cómo lo resolvieron Tyndall y Rayleigh en el siglo XIX?', por: 'Te falta la historia: Tyndall lo vio en un tubo de cristal en 1859 y Rayleigh le puso fórmula en 1871.', rama: 'Tyndall y Rayleigh', lado: 'sostienen', vista: 'tiempo' },
      escapa: { q: '¿Por qué en Marte los atardeceres son azules?', por: 'Te falta la prueba del revés: allí el polvo cambia las reglas y el atardecer sale azul.', rama: 'El atardecer de Marte', lado: 'abierto' },
      puentes: {
        meninas: { q: '¿Cómo pintaba Velázquez el aire entre la luz y el fondo?', por: 'Se cruza con tu tema de Las Meninas: le llamaron el pintor del aire, y ese aire es esta misma física.', rama: 'El aire de Velázquez' }
      }
    },
    {
      id: 'alejandria', obvia: 'incendio', re: /alejandria|serapeo|hipatia/, anclas: 'Alejandría biblioteca rollos Serapeo Hipatia',
      espana: { q: '¿Qué tradujeron en Toledo de lo que los árabes salvaron de los griegos?', por: 'Porque vives en España: parte de lo que se leía en Alejandría volvió a Europa por Toledo, del árabe al latín.', rama: 'La vuelta por Toledo', lado: 'sostienen', vista: 'mapa' },
      bach: { es: true, q: '¿Qué se sabe de Hipatia que no salga en «Ágora»?', por: 'Porque estudias 2.º de Bachillerato, y la Alejandría que casi todo el mundo tiene en la cabeza es la de Amenábar.', rama: 'Hipatia, sin película', lado: 'sostienen' },
      postura: { q: '¿Por qué la versión del califa Omar se escribió seis siglos después?', por: 'Te falta mirar las fechas de las fuentes: la acusación más famosa es también la más tardía.', rama: 'La fuente tardía', lado: 'posturas' }
    }
  ];

  // ---------- frases con lo que hay ----------
  // ---------- los ejemplos grabados (docs/contenido/): lo que añade cada opción ya está comprobado; cómo se pregunta y por qué es para ti, lo decide el perfil ----------
  // Cada opción: el índice que tiene en el JSON (grabada), su tipo, dónde cae y, en orden, sus maneras de decirse. Gana la primera cuyo «si» casa con el perfil;
  // la última no pide nada. {E} es lo que estudias tal y como lo dijiste, {D} dónde vives, {TEMA} el tema tuyo que se cruza. «ancla» y «anio» son lo que trae la opción grabada.
  const EJEMPLOS = {
    'constantinopla-1453': { titulo: 'La caída de Constantinopla', anio: 1453, obvia: 'cañones', ops: [
      { tipo: 'acercar', lado: 'voces', rama: 'Los catalanes en la muralla', cuelga: ['cifras'], ancla: 'catalanes aragoneses Corona de Aragón Pere Julià Alfonso V murallas defensores ayuda Europa', anio: 1453, v: [
        ['aragon', '¿Había catalanes y aragoneses en las murallas? ¿Qué hizo la Corona de Aragón?', 'Porque vives en {D}, que en 1453 era Corona de Aragón, y los catalanes de la muralla fueron de los últimos en caer.'],
        ['espana', '¿Había catalanes y aragoneses en las murallas? ¿Qué hizo la Corona de Aragón?', 'Porque vives en {D}: Constantino XI pidió ayuda a Alfonso V de Aragón, y un tramo de la muralla lo defendían catalanes.'],
        ['', '¿Quién defendía las murallas, si la ayuda de Europa no llegó?', 'Te falta quién estaba dentro: unos pocos miles, genoveses y catalanes entre ellos, y una ayuda prometida que nunca llegó.', 'escapa']] },
      { tipo: 'despues', lado: 'viene', rama: 'Lo que llegó en 1492', cuelga: ['capital'], ancla: '1492 Colón América rutas Asia Portugal sefardíes Estambul expulsión', anio: 1492, v: [
        ['america', '¿Qué tiene que ver con 1492 y con que Colón llegara a América?', 'Porque vives en {D}: la lectura clásica dice que, cerrados los Estrechos, Europa buscó otro camino a Asia y acabó en América. Portugal, eso sí, ya navegaba antes.'],
        ['espana', '¿Qué tiene que ver con 1492?', 'Porque vives en {D}: el imperio que tomó la ciudad acogió en Estambul y Salónica a los sefardíes expulsados en 1492.'],
        ['', '¿Qué tiene que ver con 1492?', 'Te falta lo que vino después: la búsqueda de otras rutas hacia Asia y los sefardíes que acabaron en Estambul.']] },
      { tipo: 'postura', lado: 'explica', rama: 'Dónde acaba la Edad Media', cuelga: ['capital'], ancla: 'Edad Media frontera 1453 1492 convención Renacimiento sabios griegos Italia', anio: 1453, v: [
        ['bach|eso', 'En tu libro, ¿la Edad Media acaba en 1453 o en 1492?', 'Porque estudias {E}: hay dos fronteras de manual para cerrar la Edad Media, y conviene saber por qué tu libro elige la suya.'],
        ['historia', '¿La Edad Media acaba en 1453 o en 1492?', 'Porque estudias {E}: son dos convenciones para la misma frontera, y elegir una es decidir qué pesa más, Bizancio o Colón.'],
        ['', '¿La Edad Media acaba en 1453 o en 1492?', 'Te falta por qué esta fecha es una frontera: hay dos de manual, y cada una cuenta una historia distinta.']] },
      { tipo: 'despues', lado: 'viene', rama: 'Lepanto, 1571', cuelga: ['capital'], ancla: 'Lepanto 1571 Liga Santa Monarquía Hispánica otomanos Cervantes galera Marquesa', anio: 1571, v: [
        ['espana', '¿Y cuando la Monarquía Hispánica se enfrentó a los otomanos en Lepanto?', 'Porque vives en {D}: el imperio que se quedó con Constantinopla es el que la Liga Santa derrotó en 1571, con Cervantes en la galera Marquesa.'],
        ['', '¿Qué pasó cuando ese imperio chocó con la Liga Santa en Lepanto?', 'Te falta qué fue de los vencedores: un siglo después perdieron en Lepanto, y Cervantes salió de allí con la mano izquierda inutilizada.']] }
    ] },
    'roma-constantinopla': { titulo: 'Roma y Constantinopla', obvia: 'bárbaros', ops: [
      { tipo: 'acercar', lado: 'posturas', rama: 'De dónde era Teodosio', cuelga: ['division'], ancla: 'Teodosio emperador Coca Segovia Itálica Sevilla Hispania 395 partió imperio', anio: 395, v: [
        ['espana', '¿El emperador que partió el imperio era de Segovia?', 'Porque vives en {D}: Teodosio I nació en Hispania, en Coca (Segovia) o en Itálica (Sevilla), y todavía se discute en cuál.'],
        ['', '¿Quién partió el imperio en dos, y de dónde había salido?', 'Te falta el hombre de 395: Teodosio I, el último que gobernó el imperio entero, nacido en Hispania.', 'escapa']] },
      { tipo: 'acercar', lado: 'sostienen', rama: 'Bizantinos en Hispania', cuelga: ['riqueza'], ancla: 'Hispania bizantinos Cartagena Málaga Spania Justiniano Suintila recuperar Occidente', anio: 552, v: [
        ['espana', '¿Y en Hispania? ¿Llegó a haber bizantinos en Cartagena?', 'Porque vives en {D}: hacia 552 Justiniano se quedó con una franja del sur, con Málaga y Cartagena, y la tuvo unos setenta años.'],
        ['', '¿Llegó Constantinopla a recuperar algo de Occidente?', 'Te falta la vuelta: un siglo después de 476, Oriente aún tenía dinero para intentarlo, y llegó hasta el sur de Hispania.', 'despues']] },
      { tipo: 'postura', lado: 'depende', rama: '476, una convención', cuelga: ['fin-476'], ancla: '476 Edad Media romana convención Senado Nepote continuidad transformación', anio: 476, v: [
        ['bach|eso', 'Si 476 abre la Edad Media, ¿por qué la gente seguía sintiéndose romana?', 'Porque estudias {E}: 476 es la fecha que se aprende, y es una convención: el Senado de Roma duró al menos otro siglo.'],
        ['historia', 'Si 476 abre la Edad Media, ¿por qué la gente seguía sintiéndose romana?', 'Porque estudias {E}: es el debate entre caída y transformación, y 476 es donde mejor se ve.'],
        ['', '¿Por qué 476 abre la Edad Media si la gente seguía sintiéndose romana?', 'Te falta que 476 es una convención: el Senado de Roma duró al menos otro siglo.']] },
      { tipo: 'despues', lado: 'depende', rama: 'El saqueo de 1204', cuelga: ['parentesis'], ancla: '1204 cruzados saquearon Constantinopla Cuarta Cruzada reparto Venecia 1261', anio: 1204, v: [
        ['derecho', '¿Cómo se reparte un imperio por contrato, como en 1204?', 'Porque estudias {E}: tras el saqueo, el imperio se repartió en un tratado firmado, y tres octavos fueron para Venecia.'],
        ['', '¿Qué pasó en 1204, cuando unos cruzados saquearon Constantinopla?', 'Te falta el paréntesis de los mil años: entre 1204 y 1261 la ciudad fue de los cruzados.']] }
    ] },
    'guernica-1937': { titulo: 'El Guernica en París', anio: 1937, obvia: 'Picasso', ops: [
      { tipo: 'acercar', lado: 'viene', rama: 'Hasta el Reina Sofía', cuelga: ['condicion'], ancla: 'Reina Sofía Madrid Gernika Nueva York MoMA 1981 Casón Prado condición Picasso democracia', anio: 1981, v: [
        ['derecho', '¿De quién era el Guernica, y por qué tardó tanto en volver?', 'Porque estudias {E}: no está claro si la República le pagó a Picasso, y su vuelta dependió de cómo se leyera una condición.'],
        ['madrid', '¿Por qué está en el Reina Sofía y no en Gernika ni en Nueva York?', 'Porque vives en {D}: lo tienes en el Reina Sofía, y llegó en 1981 tras cristales a prueba de bombas y balas.'],
        ['espana', '¿Por qué está en el Reina Sofía y no en Gernika ni en Nueva York?', 'Porque vives en {D}: volvió en 1981, y antes hubo que discutir si una monarquía cumplía la condición de Picasso.'],
        ['', '¿Por qué está en Madrid y no en Gernika ni en Nueva York?', 'Te falta su viaje: Picasso puso una condición para que volviera a España, y se discutió si una monarquía la cumplía.', 'despues']] },
      { tipo: 'escapa', lado: 'explica', rama: 'Lo que había alrededor', cuelga: ['pabellon'], ancla: 'pabellón República Miró Calder González fuente mercurio Almadén segador Montserrat', anio: 1937, v: [
        ['arte', '¿Qué más se veía en el pabellón de la República: Miró, Calder, González?', 'Porque estudias {E}: el cuadro no colgaba solo; compartía pórtico con la fuente de mercurio de Calder.'],
        ['', '¿Qué más se veía en el pabellón: Miró, Calder, González?', 'Te falta la sala: el cuadro compartía pórtico con una fuente de mercurio de Calder, y Miró pintó un mural en la planta de arriba.']] },
      { tipo: 'postura', lado: 'voces', rama: 'Qué dice cada figura', cuelga: ['simbolos'], ancla: 'toro caballo bombilla quinqué figuras lecturas símbolos Picasso', v: [
        ['arte', '¿Qué se dice del toro, el caballo y la bombilla?', 'Porque estudias {E}: cada figura tiene varias lecturas documentadas, y del toro Picasso solo dijo «brutalidad y oscuridad».'],
        ['bach|eso', '¿Qué se dice del toro, el caballo y la bombilla?', 'Porque estudias {E}: comentar una obra pasa por sus figuras, y aquí Picasso no fijó casi ningún significado.'],
        ['', '¿Qué significan el toro, el caballo y la bombilla?', 'Te falta mirar el cuadro de cerca: cada figura tiene varias lecturas, y Picasso apenas explicó ninguna.']] },
      { tipo: 'acercar', lado: 'explica', rama: 'La campaña del Norte', cuelga: ['bombardeo'], ancla: 'Guerra Civil campaña Norte 1937 Durango Bilbao Vizcaya Cinturón de Hierro ofensiva', anio: 1937, v: [
        ['bach-es|historia', '¿Cómo encaja con la Guerra Civil que estudias: la campaña del Norte?', 'Porque estudias {E}: Gernika no fue el primer bombardeo de la ofensiva sobre Vizcaya; un mes antes fue Durango.'],
        ['', '¿Qué pasaba en la guerra mientras Picasso pintaba?', 'Te falta la guerra alrededor: Gernika no fue el primer bombardeo de la ofensiva sobre Vizcaya, y Bilbao cayó en junio.', 'despues']] }
    ] },
    'biblioteca-alejandria': { titulo: 'La Biblioteca de Alejandría', obvia: 'incendio', ops: [
      { tipo: 'escapa', lado: 'abierto', rama: 'Lo que cuenta «Ágora»', cuelga: ['serapeo'], ancla: 'Ágora película Amenábar Hipatia Cosmos Sagan Serapeo cristianos biblioteca quema', anio: 415, v: [
        ['espana', '¿Es verdad lo que cuenta «Ágora», la película de Amenábar?', 'Porque vives en {D}: «Ágora» es la Alejandría de Amenábar, y la biblioteca que se quema en ella ya no existía en tiempos de Hipatia.', 'acercar'],
        ['', '¿Es verdad lo que cuenta «Ágora», la película?', 'Te falta separar el cine de la historia: la biblioteca que se quema en «Ágora» ya no existía en tiempos de Hipatia.']] },
      { tipo: 'acercar', lado: 'sostienen', rama: 'La biblioteca de Córdoba', cuelga: ['rollos'], ancla: 'Córdoba Alhakén califa biblioteca volúmenes catálogo Almanzor purga', anio: 976, v: [
        ['espana', '¿Hubo algo parecido en Córdoba, con Alhakén II?', 'Porque vives en {D}: en el siglo X el califa reunió en Córdoba una biblioteca que, según las crónicas, pasaba de 400.000 volúmenes.'],
        ['derecho', '¿Quién decide que se purgue una biblioteca? En Córdoba pasó', 'Porque estudias {E}: tras morir el califa en 976, Almanzor mandó destruir los libros de «ciencias antiguas» de la biblioteca de Córdoba.', 'acercar'],
        ['', '¿Hubo otra gran biblioteca que se perdiera por decisiones de poder?', 'Te falta un caso con el que compararla: la de Córdoba, en el siglo X, que Almanzor purgó tras morir el califa.', 'cruzar']] },
      { tipo: 'despues', lado: 'abierto', rama: 'Lo que se salvó, por Toledo', cuelga: ['sin-final'], ancla: 'Toledo traducciones árabe latín Almagesto Ptolomeo Gerardo Cremona Alfonso X castellano salvó Europa', anio: 1150, v: [
        ['espana', '¿Cómo llegó a Europa lo que sí se salvó? Pasa por Toledo', 'Porque vives en {D}: en el Toledo del siglo XII se tradujo del árabe el Almagesto de Ptolomeo, astrónomo de Alejandría.', 'acercar'],
        ['', '¿Cómo llegó a Europa lo que sí se salvó?', 'Te falta lo que sobrevivió: en Toledo, en el siglo XII, se tradujo del árabe el Almagesto de Ptolomeo, astrónomo de Alejandría.']] },
      { tipo: 'acercar', lado: 'sostienen', rama: 'Eratóstenes mide la Tierra', cuelga: ['fundacion'], ancla: 'Eratóstenes bibliotecario Tierra medir sombra ángulo Siena estadio circunferencia', v: [
        ['ciencias|ingenieria', '¿Cómo midió Eratóstenes la Tierra desde la biblioteca?', 'Porque estudias {E}: con una sombra, un ángulo de unos siete grados y una distancia; cuánto acertó depende de cuánto medía su estadio.'],
        ['bach|eso', '¿Qué de lo que ves en clase salió de allí?', 'Porque estudias {E}: Eratóstenes, que llegó a bibliotecario jefe, midió la Tierra con una sombra y un ángulo de siete grados.'],
        ['', '¿Cómo midió alguien de esa biblioteca el tamaño de la Tierra?', 'Te falta quién trabajaba allí: Eratóstenes, que llegó a bibliotecario jefe, la midió con una sombra y un ángulo.', 'escapa']] }
    ] },
    'libre-albedrio': { titulo: 'El libre albedrío', obvia: 'determinismo', ops: [
      { tipo: 'postura', lado: 'posturas', rama: 'Hume frente a Kant', cuelga: ['compatibilismo'], ancla: 'Hume Kant libertad voluntad hacer querer compatibilista fenómenos', anio: 1748, v: [
        ['tema:kant|hume', '¿Cómo lo resolvieron Hume y Kant?', 'Se cruza con tu tema «{TEMA}»: Kant pone la libertad en la voluntad, y Hume, en poder hacer lo que quieres.', 'cruzar'],
        ['filosofia', '¿Cómo lo resolvieron Hume y Kant?', 'Porque estudias {E}: es el cruce de manual, libertad de hacer contra libertad de querer.'],
        ['bach-es', '¿Cómo lo resolvieron Hume y Kant?', 'Porque estudias {E}: los dos suelen salir en Historia de la Filosofía, y cada uno entiende «libre» a su manera.'],
        ['', '¿Cómo lo resolvieron Hume y Kant?', 'Te falta la diferencia de fondo: Hume habla de la libertad de hacer lo que quieres, y Kant, de la libertad de querer.']] },
      { tipo: 'acercar', lado: 'posturas', rama: 'Molina contra Báñez', cuelga: ['libertarismo'], ancla: 'Molina Báñez Concordia Valladolid jesuitas dominicos gracia Siglo de Oro papa 1607', anio: 1594, v: [
        ['espana', '¿Se peleó por esto en la España del Siglo de Oro? Molina contra Báñez', 'Porque vives en {D}: en 1594 la disputa estalló en público en Valladolid, y el papa acabó mandando callar a las dos partes.'],
        ['', '¿Se peleó alguien por esto hace cuatro siglos?', 'Te falta que no es nuevo: jesuitas y dominicos discutieron libertad y gracia durante años, hasta que el papa los mandó callar en 1607.', 'escapa']] },
      { tipo: 'postura', lado: 'posturas', rama: 'Yo y mi circunstancia', cuelga: ['compatibilismo'], ancla: 'Ortega circunstancia Meditaciones Quijote Sartre condenados libres', anio: 1914, v: [
        ['filosofia', 'Ortega dijo «yo soy yo y mi circunstancia»: ¿eso es ser libre o no?', 'Porque estudias {E}: Ortega pone la circunstancia en el centro y Sartre una libertad de la que no se escapa; enfrentarlos es el ejercicio.'],
        ['espana', 'Ortega dijo «yo soy yo y mi circunstancia»: ¿eso es ser libre o no?', 'Porque vives en {D}: la frase se cita sin su segunda mitad, «y si no la salvo a ella no me salvo yo», que es la que importa.', 'acercar'],
        ['', 'Si lo que te rodea te condiciona, ¿sigues siendo libre?', 'Te falta la versión de Ortega, «yo soy yo y mi circunstancia», frente a Sartre, para quien estamos condenados a ser libres.']] },
      { tipo: 'despues', lado: 'depende', rama: 'Castigar sin libertad', cuelga: ['incompatibilismo-duro'], ancla: 'castigar castigo delito cuarentena Pereboom Eagleman merecimiento responsabilidad', v: [
        ['derecho', 'Si no fuéramos libres, ¿tendría sentido castigar?', 'Porque estudias {E}: la culpa sostiene la responsabilidad penal, y hay filósofos que proponen apartar sin castigar, como en una cuarentena.', 'acercar'],
        ['', 'Si no fuéramos libres, ¿tendría sentido castigar?', 'Te falta la consecuencia práctica: hay quien propone tratar el delito como una cuarentena, apartar sin castigar.']] }
    ] },
    'ia-entender': { titulo: '¿Entiende una IA?', obvia: 'Turing', ops: [
      { tipo: 'postura', lado: 'posturas', rama: 'Descartes y las máquinas', cuelga: ['searle'], ancla: 'Descartes Discurso del método máquina palabras autómatas 1637 pensar', anio: 1637, v: [
        ['filosofia|bach', '¿Qué diría Descartes, que ya pensó en máquinas que hablan?', 'Porque estudias {E}: en 1637 Descartes escribió que una máquina podría pronunciar palabras, pero nunca contestar con sentido a todo.'],
        ['', '¿Qué diría Descartes, que ya pensó en máquinas que hablan?', 'Te falta el abuelo de la pregunta: en 1637 Descartes escribió que una máquina podría pronunciar palabras, pero nunca contestar con sentido a todo.']] },
      { tipo: 'escapa', lado: 'posturas', rama: 'La prueba de Turing', cuelga: ['sin-prueba'], ancla: 'Turing 1950 juego imitación prueba Mind pensar máquinas conducta', anio: 1950, v: [
        ['ingenieria|ciencias', '¿Qué propuso Turing en 1950 y por qué no lo zanja?', 'Porque estudias {E}: Turing cambió «¿pueden pensar las máquinas?» por un juego de imitación, que mide conducta y no comprensión.', 'acercar'],
        ['', '¿Qué propuso Turing en 1950 y por qué no lo zanja?', 'Te falta la prueba más famosa: mide si una máquina se comporta como alguien que piensa, no si entiende.']] },
      { tipo: 'escapa', lado: 'sostienen', rama: 'Cuando se inventa una cita', cuelga: ['loros'], ancla: 'alucinación confabulación cita inventada falsa IA hecho ficción', v: [
        ['derecho', 'Cuando una IA se inventa una cita, ¿es que no entiende?', 'Porque estudias {E}: una cita inventada en un escrito es justo el error que no te puedes permitir, y llamarlo alucinar ya da por hecho algo.', 'acercar'],
        ['estudia', 'Cuando una IA se inventa una cita, ¿es que no entiende?', 'Porque estudias {E}: si la usas para tus trabajos te la encontrarás, y llamarlo alucinar o confabular ya da por hecha una respuesta.', 'acercar'],
        ['', 'Cuando una IA se inventa una cita, ¿es que no entiende?', 'Te falta nombrar el error: llamarlo «alucinar» o «confabular» ya da por hecha una respuesta a la pregunta.']] },
      { tipo: 'postura', lado: 'depende', rama: 'Entender y ser consciente', cuelga: ['depende-entender'], ancla: 'consciente consciencia Chalmers Harnad anclaje entender representaciones', anio: 2023, v: [
        ['filosofia', '¿Entender es lo mismo que ser consciente?', 'Porque estudias {E}: Chalmers separa las dos cosas, y Harnad pide anclar el significado en los sentidos.'],
        ['', '¿Entender es lo mismo que ser consciente?', 'Te falta separar dos preguntas: Chalmers ve improbable que los modelos actuales sean conscientes, y eso no zanja si entienden.']] }
    ] }
  };
  const CONT_LADO = { hecho: { explica: 'explica', contexto: 'explica', voces: 'voces', provoco: 'provoca', despues: 'viene', 'no-se-sabe': 'falta' }, pregunta: { sostiene: 'sostienen', explica: 'sostienen', postura: 'posturas', depende: 'depende', 'no-se-sabe': 'abierto' } };
  // ¿casa el perfil con el «si» de una manera de decirlo? Devuelve el tema que se cruza, true o false
  function casa(si, P) {
    if (!si) return true;
    return si.split('|').reduce((r, k) => r || (k.startsWith('tema:') ? (P.temas.find(t => new RegExp(k.slice(5)).test(sinAcentos(t.titulo))) || false)
      : k === 'espana' ? P.espana : k === 'aragon' ? P.aragon : k === 'america' ? P.america : k === 'madrid' ? P.espana && /madrid/i.test(sinAcentos(P.ciudad))
      : k === 'bach-es' ? P.espana && (P.area === 'bach' || P.area === 'eso') : k === 'estudia' ? !!P.estudia : P.area === k), false);
  }
  // los hilos de un ejemplo grabado: las opciones que quedan, dichas para este perfil
  function deEjemplo(T, P, H) {
    const ej = T.ej; if (!ej) return [];
    const hechas = new Set(H.map(x => sinAcentos(limpia(typeof x === 'string' ? x : x && x.q))));
    return ej.ops.map((op, i) => {
      if (T.crecidas.has(i) || op.v.some(v => hechas.has(sinAcentos(v[1])))) return null;
      let tema = null;
      const v = op.v.find(x => { const c = casa(x[0], P); if (c && typeof c === 'object') tema = c; return !!c; });
      const porque = v[2].replace('{E}', P.dicho).replace('{D}', P.donde).replace('{TEMA}', tema ? tema.titulo : '');
      const para = /^Porque estudias/.test(porque) ? 'estudia' : /^Porque vives/.test(porque) ? 'pais' : /^Se cruza/.test(porque) ? 'tema:' + (tema ? tema.id : '') : 'esquema';
      return { tipo: v[3] || (para === 'esquema' && op.tipo === 'acercar' ? 'escapa' : op.tipo), pregunta: v[1], porque, para, peso: para === 'esquema' ? 3.6 : 5.5, gasta: 0, grabada: i, anade: { lado: op.lado, rama: op.rama, cuelga: op.cuelga } };
    }).filter(Boolean);
  }

  // verbos que delatan una oración donde tendría que ir un sintagma («El BCE mantiene los tipos», «Constantinopla cayó…»)
  const VERBOS = /\b(es|son|fue|fueron|era|eran|cayó|cae|caen|cierra|cierran|sube|suben|baja|bajan|afecta|afectan|divide|dice|dicen|va|van|tiene|tienen|mantiene|mantienen|gana|ganan|pierde|pierden|crece|crecen|llega|llegan|aprueba|anuncia|decide|declara|vuelve|abre|existo|pienso|existe|existen|coexiste|coexisten|depende|dependen|explica|explican|demuestra|niega|defiende|defienden|sostiene|sostienen|afirma|afirman|implica|requiere|permite|impide|actúa|actua|determina|elige|decide|puede|pueden|hay)(?![\wáéíóúñ])/;
  const ARTICULOS = /^(el|la|los|las|un|una|unos|unas)\s/i;
  const FINAL_VACIO = /\s+(de|del|el|la|los|las|y|o|en|a|al|con|por|que|su|sus|un|una|se|tras|sin|para)$/i;
  // «La caída de Constantinopla» → «la caída de Constantinopla»; un título de obra corto («Las Meninas») se queda como está
  const enMinuscula = (s, obra) => { s = limpia(s).replace(/^[¿¡]|[?.!]$/g, ''); const w = s.split(' '); return ARTICULOS.test(s) && !(obra && w.length <= 3) ? s.charAt(0).toLowerCase() + s.slice(1) : s; };
  const corto = (s, n) => { let w = limpia(s).replace(/[¿?¡!.]/g, '').replace(/,$/, '').split(' '); if (w.length <= (n || 8)) return w.join(' '); let t = w.slice(0, n || 8).join(' ').replace(/,$/, ''); while (FINAL_VACIO.test(t)) t = t.replace(FINAL_VACIO, ''); return t; };
  // el asunto, dicho dentro de una frase: «la caída de Constantinopla», «si tenemos libre albedrío», «por qué el cielo es azul»
  function asunto(T) {
    let t = limpia(T.titulo).replace(/»,\s+de\s/, '» de ');
    if (/^¿|\?$/.test(t)) { t = t.replace(/^¿|\?$/g, ''); const qe = /^qu[eé] (?:es|son|era|fue) ((?:el|la|los|las|un|una) .+)$/i.exec(t); if (qe) return qe[1]; return /^(qu[eé]|por qu[eé]|c[oó]mo|cu[aá]ndo|d[oó]nde|qui[eé]n|cu[aá]l|cu[aá]nt)/i.test(t) || !/^[A-ZÁÉÍÓÚÑ]{2}/.test(t) ? (/^(qu[eé]|por qu[eé]|c[oó]mo|cu[aá]ndo|d[oó]nde|qui[eé]n|cu[aá]l|cu[aá]nt)/i.test(t) ? '' : 'si ') + t.charAt(0).toLowerCase() + t.slice(1) : 'si ' + t; }
    return enMinuscula(corto(t, 7), T.clase === 'obra');
  }
  // el asunto solo vale si se lee bien dentro de una frase: un sintagma («la caída de Constantinopla»), un título («Las Meninas»,
  // «“Mediterráneo” de Serrat») o una pregunta indirecta corta. Una oración («Euríbor cierra noviembre en 3,314 %») no vale.
  function asuntoOK(T) {
    const t = limpia(T.titulo), a = asunto(T);
    // una pregunta con un título que no la dice («Roma y Constantinopla»): vale la pregunta, si es corta
    if (T.tipo === 'pregunta' && !/^¿/.test(t) && !ARTICULOS.test(t) && esPregunta(T.centro.n)) return asuntoOK(Object.assign({}, T, { titulo: T.centro.n }));
    if (!a || palabras(a) > 10 || /\d+[,.]\d|%/.test(a)) return '';
    if (/^¿|\?$/.test(t)) return /,/.test(a) ? '' : a;
    if (/^«[^»]+»( de [A-ZÁÉÍÓÚÑ][\wáéíóúñ]+( [A-ZÁÉÍÓÚÑ][\wáéíóúñ]+)?)?$/.test(a)) return a;
    if (/,/.test(a.replace(/«[^»]*»/g, ''))) return '';
    if (ARTICULOS.test(t) && palabras(t) <= 8 && !VERBOS.test(t)) return a;
    if (palabras(t) <= 3 && /^[A-ZÁÉÍÓÚÑ«]/.test(t) && !/\b[a-záéíóúñ]+(ó|aron|ieron|a|e)\b$/.test(t.split(' ').slice(1).join(' ')) ) return a;
    return '';
  }
  // la forma de una pregunta hilo: «¿…?», o con una entradilla corta («Sin decir «cañones»: ¿…?», «En tu libro, ¿…?»), o dos preguntas seguidas
  const formaPregunta = q => /^(?:[A-ZÁÉÍÓÚÑ][^¿?]{1,80}[,:]\s)?¿[^¿?]{3,}\?(?:\s¿[^¿?]{3,}\?)?(?:\s[A-ZÁÉÍÓÚÑ][^¿?]{2,40})?$/.test(limpia(q));
  // lo que delata una plantilla mal rellena: una oración pegada dentro, artículos sin contraer, comillas sueltas, palabras repetidas
  function malEscrita(q) {
    const t = limpia(q);
    if ((t.match(/«/g) || []).length !== (t.match(/»/g) || []).length) return 'comillas sin cerrar';
    if (/\s(de|a) el\s/.test(t)) return '«de el» o «a el» sin contraer';
    if (/\b(\w{3,})\s+\1\b/i.test(t)) return 'una palabra repetida';
    if (/\s[,.;:]|,,|\s{2}/.test(t)) return 'puntuación rota';
    if (/\b(la|una|esta|esa) [a-záéíóúñ]+(miento|ento)\b/i.test(t)) return 'un artículo femenino con un nombre masculino';
    // lo que va en el hueco de «contar X en diez líneas / sin decir / a quien…» tiene que ser un sintagma, no una oración
    const hueco = /\b(?:contar|explicar|contestar|contarías|explicarías|contestarías)\s+(.+?)(?:\s+en diez líneas|\s+a (?:quien|alguien)|,?\s+(?:y\s+)?sin (?:decir|mirar)|\?)/.exec(t.replace(/«[^»]*»/g, '«»'));
    if (hueco && (/,/.test(hueco[1]) || !/^(por qué|si|qué|cómo|cuándo|dónde|quién|cuál)(?=\s)/i.test(hueco[1]) && VERBOS.test(hueco[1]))) return 'una oración metida en el hueco de la plantilla';
    if (/[a-záéíóúñ]\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+\s+(cierra|cae|cayó|sube|baja|afecta|divide|dice|es|son|fue|va|tiene)(?![\wáéíóúñ])/.test(t)) return 'una oración metida dentro de la pregunta';
    if (/\b(llegó|llego)(?![\wáéíóúñ]).*\b(a|en) (la )?(Hispania romana|España visigoda|Hispania visigoda)\b/.test(t)) return 'una llegada a una época imposible';
    return '';
  }
  // las épocas que se nombran: si la pregunta cita una, el tema tiene que caer en ella (o hablar de ella)
  const EPOCAS = [[/hispania romana|\broma(no|na)s? en hispania/i, -218, 409], [/visigod/i, 409, 711], [/al-?[aá]ndalus|califato de c[oó]rdoba|omeyas/i, 711, 1031], [/taifas/i, 1031, 1212],
    [/reyes cat[oó]licos/i, 1469, 1516], [/austrias|siglo de oro/i, 1516, 1700], [/borbones ilustrados|ilustraci[oó]n espa/i, 1700, 1808], [/restauraci[oó]n/i, 1874, 1923],
    [/segunda rep[uú]blica/i, 1931, 1939], [/guerra civil/i, 1936, 1939], [/franquismo|dictadura de franco/i, 1939, 1975], [/transici[oó]n/i, 1975, 1982]];
  function fueraDeEpoca(q, T) {
    const e = EPOCAS.find(([re]) => re.test(q)); if (!e) return '';
    if (e[0].test(T.texto)) return '';
    return T.anio == null ? 'cita una época y el tema no tiene fecha' : T.anio < e[1] - 30 || T.anio > e[2] + 30 ? 'cita una época que no es la del tema' : '';
  }
  // la palabra que pone todo el mundo: la del dominio o, si no, un nombre propio de lo que lo explica, o el nombre común que más se repite
  function obvia(T, doms) {
    if (T.ej && T.ej.obvia) return T.ej.obvia;
    const d = doms.find(x => x.obvia && new RegExp('\\b' + sinAcentos(x.obvia).slice(0, 5)).test(sinAcentos(T.texto))); if (d) return d.obvia; // la del dominio, solo si sale en tu tema
    const tit = new Set(limpia(T.titulo).split(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/).map(sinAcentos));
    const expl = T.ideas.filter(i => ['explica', 'sostienen'].includes(i.lado));
    const veces = w => (sinAcentos(T.texto).match(new RegExp('\\b' + sinAcentos(w) + '\\b', 'g')) || []).length;
    for (const i of expl) { const w = limpia(i.n).split(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/).slice(1).find(x => /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]{3,}/.test(x) && new RegExp('[a-záéíóúñ,] ' + x + '\\b').test(limpia(i.n)) && !tit.has(sinAcentos(x)) && veces(x) >= 2); if (w) return w; }
    return '';
  }
  const cita = x => '«' + limpia(x).replace(/«/g, '“').replace(/»/g, '”') + '»';
  const esPregunta = s => /^¿.+\?$/.test(limpia(s));
  const conSignos = s => { s = limpia(s).replace(/^¿|\?$/g, ''); return '¿' + s.charAt(0).toUpperCase() + s.slice(1) + '?'; };
  const palabras = s => limpia(s).split(' ').filter(Boolean).length;

  // el «porque» que trae la reflexión, si se puede decir tal cual: una frase, corta, en castellano, sin comillas rectas
  function porqueDe(t) {
    let x = limpia(t).replace(/^porque\s+/i, ''); if (!x) return '';
    const f = x.split(/(?<=[.;])\s+/)[0].replace(/[.;]$/, '');
    if (palabras(f) < 5 || palabras(f) > 28 || /\b(the|were|was|among|and|with|which|prime|of|vs)\b/i.test(f) || /\b\w+itari[oó]\b/i.test(f) || /['"¿?]/.test(f) || malEscrita(f) || /\bgobierno|partido|ministr/i.test(f)) return ''; // inglés colado o un verbo inventado («hereditarió»)
    return (/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]/.test(f) ? f.charAt(0).toLowerCase() + f.slice(1) : f) + '.';
  }
  // una pregunta que trae la reflexión de articular, tal y como se puede ofrecer: entre ¿ y ?, corta, en castellano; si no, nada
  const INTERROGA = /^(qu[eé]|por qu[eé]|c[oó]mo|cu[aá]nt[oa]s?|cu[aá]l(es)?|qui[eé]n(es)?|d[oó]nde|cu[aá]ndo|hay|existe|existi[oó]|es|fue|era|tiene|puede)\s/i;
  function preguntaLimpia(q) {
    let t = limpia(q).replace(/\.$/, '').replace(/\s+vs\.?\s+/g, ' frente a ');
    if (!t) return '';
    if (/^¿/.test(t)) { const k = t.indexOf('?'); if (k < 0) return ''; t = t.slice(0, k + 1); }
    else if (/^[A-ZÁÉÍÓÚÑ][^¿?]{3,80},\s¿[^¿?]+\?$/.test(t)) { /* «Si la dispersión explica el azul, ¿por qué…?»: tal cual */ }
    else if (INTERROGA.test(t) && !/[?¿]/.test(t)) t = conSignos(t);
    else return '';
    if (/^¿Y\s/.test(t) || /\b(mi|mis|me)\b/i.test(t) || /\bgobierno|partido|ministr|presidente del/i.test(t)) return ''; // un fragmento suelto, o los motivos de un gobierno o un partido
    if (palabras(t) < 4 || palabras(t) > 17 || /\b(the|were|was|among|and|with|which)\b/i.test(t) || /'|"/.test(t) || malEscrita(t)) return '';
    if (/^¿Por qué \w+ar\b|^¿Por qué \w+er\b|^¿Por qué \w+ir\b/i.test(t)) return ''; // «¿Por qué funcionar en Barcelona…?»: infinitivo suelto
    return t;
  }

  // ---------- qué ha preguntado ya ----------
  const ANGULOS = [['causa', /\bpor que\b|\bcausa|\bprovoc|\bmotivo/, 'por qué'], ['despues', /\bdespues\b|\bluego\b|\bconsecuenc|\bque paso con\b|\bafecto\b|\bque vino\b/, 'qué vino después'], ['quien', /\bquien(es)?\b/, 'quién lo cuenta'], ['cuando', /\bcuando\b|\ben que ano\b/, 'cuándo'], ['como', /\bcomo\b/, 'cómo']];
  const anguloDe = q => { const s = sinAcentos(q); const a = ANGULOS.find(([, re]) => re.test(s)); return a ? a[0] : 'que'; };

  // los dominios del tema: los que nombra su título o su centro, o los que salen más de una vez (una mención de pasada, como
  // «la neurociencia, la física cuántica y la IA» en el libre albedrío, no convierte el tema en uno de IA)
  function domsDe(T) {
    const txt = sinAcentos(T.texto), cab = sinAcentos([T.titulo, T.centro && T.centro.n].join(' '));
    return DOMINIOS.filter(d => { if (d.re.test(cab)) return true; const g = new RegExp(d.re.source, 'g'); return (txt.match(g) || []).length >= 2; });
  }

  // ---------- las candidatas ----------
  function candidatas(T, P, H) {
    const out = [], txt = sinAcentos(T.texto), centro = T.centro, hecho = T.tipo === 'hecho';
    const doms = domsDe(T);
    const L = (pref, alt) => (hecho ? pref : alt);
    const pon = (tipo, para, peso, h) => out.push(Object.assign({ tipo, para, peso, de: 'reglas' }, h));
    const deKB = (d, h, tipo, para, peso, ladoPorDefecto) => { const v = h.paises && h.paises[P.pais]; if (h.es && !P.espana && !v) return null; const x = v ? Object.assign({}, h, v) : h; pon(tipo, para, peso, { pregunta: x.q, porque: x.por, anade: { lado: x.lado || ladoPorDefecto, rama: x.rama, vista: x.vista || '' }, dominio: d.id }); return out[out.length - 1]; };
    const puentesUsados = new Set();
    // 1. tus temas: los puentes escritos a mano y, si no hay, lo que comparten (palabras o años)
    P.temas.forEach(t => {
      const d = doms.find(x => x.puentes && x.puentes[t.conocido]);
      if (d) { const h = d.puentes[t.conocido]; const c = deKB(d, h, 'cruzar', 'tema:' + t.id, 5, 'lazo'); if (c) c.anade.con = t.id; if (h.quita) puentesUsados.add(d.id + ':' + h.quita); return; }
      if (doms.some(x => x.id === t.conocido)) return; // es el mismo asunto
      const mias = new Set((T.titulo + ' ' + centro.n + ' ' + T.ideas.map(i => i.n).join(' ')).split(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/).filter(w => w.length >= 5).map(w => sinAcentos(w).replace(/(es|s)$/, '')));
      const comun = [...t.palabras].filter(w => mias.has(w) && !HUECAS_CRUCE.has(w));
      const [a1, a2] = t.anios.length ? [Math.min(...t.anios), Math.max(...t.anios)] : [null, null];
      const dentro = !t.vivo && T.anio != null && a1 != null && T.anio >= a1 && T.anio <= a2 && a2 - a1 <= 400;
      const tituloCorto = asuntoOK(T);
      if (!tituloCorto) return;
      if (comun.length) {
        const w = T.texto.split(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/).find(x => sinAcentos(x).replace(/(es|s)$/, '') === comun[0]) || comun[0];
        pon('cruzar', 'tema:' + t.id, 3, { pregunta: `¿Dónde se tocan ${tituloCorto} y ${enMinuscula(t.titulo)}?`, porque: `Se cruza con ${t.de}: en los dos sale «${w.toLowerCase()}», y eso rara vez es casualidad.`, anade: { lado: 'lazo', rama: `Lazo con ${corto(t.titulo, 4)}`, vista: 'red', con: t.id } });
      } else if (dentro) {
        pon('cruzar', 'tema:' + t.id, 3, { pregunta: `¿En qué punto estaba ${enMinuscula(t.titulo)} en ${T.anio < 0 ? -T.anio + ' a. C.' : T.anio}?`, porque: `Se cruza con ${t.de}: ${T.anio < 0 ? -T.anio + ' a. C.' : T.anio} cae dentro de sus años, y nunca los has puesto juntos.`, anade: { lado: 'lazo', rama: `${T.anio} en ${corto(t.titulo, 4)}`, vista: 'tiempo', con: t.id } });
      }
    });
    // 2. dónde vives: lo escrito a mano o la España de ese año
    const enEspana = P.espana;
    doms.forEach(d => { if (enEspana && d.espana && !(d.espana.no || []).includes(P.area)) deKB(d, d.espana, 'acercar', 'pais', 4, L('provoca', 'depende')); });
    if (!out.some(c => c.para === 'pais')) {
      const e = enEspana ? espanaEn(T.anio) : null, cuando = T.anio == null ? '' : T.anio < 0 ? -T.anio + ' a. C.' : String(T.anio);
      const deAqui = /\bespan|madrid|barcelon|cataluñ|catalun|andaluc|castilla|valencia|galicia|prado|sevilla|bilbao|calella|toledo|zaragoza/.test(txt);
      const excluido = doms.some(d => d.espana && (d.espana.no || []).includes(P.area));
      if (excluido) { /* lo de España ya va en lo que estudias */ }
      else if (e && T.anio < 1982 && asuntoOK(T) && (T.tipo === 'hecho' || T.clase === 'obra')) pon('acercar', 'pais', 2.5, { pregunta: deAqui ? `¿Qué significaba ${asunto(T)} en ${e.de}?` : `¿Cómo llegó ${hecho ? 'la noticia de ' : ''}${asunto(T)} a ${e.de}?`, porque: deAqui ? `Porque vives en España, y en ${cuando} España era otro país: ${e.que}.` : `Porque vives en España, y en ${cuando} España era ${e.que}.`, anade: { lado: L('provoca', 'depende'), rama: e.de.charAt(0).toUpperCase() + e.de.slice(1), vista: deAqui ? 'tiempo' : 'mapa' } });
      else if (enEspana && T.clase === 'noticia' && asuntoOK(T)) pon('acercar', 'pais', 2, { pregunta: `¿A quién le ha tocado en España ${asunto(T)}?`, porque: `Porque vives en España, y lo que lees de esto casi nunca baja a lo que pasa aquí.`, anade: { lado: L('provoca', 'depende'), rama: 'Aquí, en España', vista: 'mapa' } });
      else if (!enEspana && P.pais && T.anio != null && asuntoOK(T) && T.tipo === 'hecho') pon('acercar', 'pais', 2, { pregunta: `¿Cómo llegó ${asunto(T)} a ${P.pais}?`, porque: `Porque vives en ${P.pais}${T.anio != null ? ', y en ' + siglo(T.anio) + ' aquello quedaba lejos o no tanto' : ''}.`, anade: { lado: L('provoca', 'depende'), rama: `En ${P.pais}`, vista: 'mapa' } });
    }
    // 3. lo que estudias: lo escrito a mano para tu área
    if (P.area) doms.forEach(d => { const h = d[P.area]; if (h && !puentesUsados.has(d.id + ':' + P.area)) deKB(d, h, 'acercar', 'estudia', 4.5, L('explica', 'depende')); });
    // 4. lo de cada asunto que no depende de quién eres (la otra postura, lo que vino después, lo que se escapa)
    doms.forEach(d => ['postura', 'despues', 'escapa'].forEach(k => { if (d[k]) deKB(d, d[k], k, 'esquema', P.nivel === 'curiosidad' && k === 'escapa' ? 2.7 : 2.2, k === 'postura' ? L('voces', 'posturas') : k === 'despues' ? L('viene', 'sostienen') : L('falta', 'abierto')); }));
    // 5. lo que acaba de devolver la respuesta: las preguntas que la IA dejó colgando de cada pieza
    T.tira.forEach(x => {
      if (!esPregunta(x.q) || palabras(x.q) > 16) return;
      const s = sinAcentos(x.q), idea = T.ideas.find(i => i.id === x.desde);
      const t = P.temas.find(t => [...raices(x.q)].some(w => t.claves.has(w)));
      if (enEspana && /\bespan|\bcastilla|\baragon|\btoledo|\bmadrid/.test(s)) pon('acercar', 'pais', 3, { pregunta: x.q, porque: `Porque vives en España, y la respuesta lo deja apuntado sin seguirlo.`, anade: { lado: L('provoca', 'depende'), rama: corto(x.q, 5), cuelga: idea ? [idea.id] : [] } });
      else if (t) pon('cruzar', 'tema:' + t.id, 3, { pregunta: x.q, porque: `Se cruza con ${t.de}, y la respuesta lo deja apuntado sin seguirlo.`, anade: { lado: 'lazo', rama: corto(x.q, 5), cuelga: idea ? [idea.id] : [], con: t.id } });
      else if (idea) pon(/\bdespues|\bluego|\bganó|\bgano\b/.test(s) || idea.lado === 'viene' ? 'despues' : 'escapa', 'esquema', 1.6, { pregunta: x.q, porque: `Te falta tirar de «${corto(idea.n, 6)}»: la respuesta lo dejó apuntado y nadie lo ha seguido.`, anade: { lado: idea.lado || L('explica', 'sostienen'), rama: corto(x.q.replace(/^¿|\?$/g, ''), 5), cuelga: [idea.id] } });
    });
    // 6. la estructura del tema
    const huecos = T.ideas.filter(i => ['falta', 'abierto'].includes(i.lado));
    huecos.slice().sort((a, b) => T.grado(a.id) - T.grado(b.id)).slice(0, 1).forEach(i => {
      const q = /^si\s/i.test(i.n) ? '' : esPregunta(i.n) ? i.n : INTERROGA.test(i.n) ? conSignos(i.n) : ARTICULOS.test(i.n) && !VERBOS.test(i.n) ? conSignos(`Qué se sabe de verdad de ${enMinuscula(i.n)}`) : `¿Qué se sabe de verdad de ${cita(i.n)}?`;
      if (q) pon('escapa', 'esquema', 1.8, { pregunta: q, porque: T.grado(i.id) ? `Te falta cerrar este hueco: está en tu esquema desde el principio y solo le cuelga ${num(T.grado(i.id))} flecha${T.grado(i.id) > 1 ? 's' : ''}.` : `Te falta cerrar este hueco: está en tu esquema y no le cuelga nada.`, anade: { lado: i.lado, rama: corto(q.replace(/^¿|\?$/g, ''), 5), cuelga: [i.id] } });
    });
    const sueltas = T.ideas.filter(i => !['falta', 'abierto', 'voces', 'posturas'].includes(i.lado) && !T.grado(i.id) && !esPregunta(i.n));
    const suelta = sueltas.filter(i => ARTICULOS.test(i.n) && palabras(i.n) <= 7).find(i => ['explica', 'sostienen'].includes(i.lado)) || sueltas.filter(i => ARTICULOS.test(i.n) && palabras(i.n) <= 7)[0];
    if (suelta) {
      const q = ['explica', 'sostienen'].includes(suelta.lado) || !suelta.lado ? (hecho ? `¿Qué habría pasado sin ${enMinuscula(suelta.n)}?` : `¿Qué postura se queda coja sin ${enMinuscula(suelta.n)}?`) : `¿A quién le tocó ${enMinuscula(suelta.n)}?`;
      if (palabras(q) <= 16) pon('escapa', 'esquema', 2, { pregunta: q, porque: `Te falta unir «${corto(suelta.n, 6)}»: está suelta en tu esquema, sin una sola flecha.`, anade: { lado: suelta.lado || L('explica', 'sostienen'), rama: `Sin ${corto(enMinuscula(suelta.n), 5)}`, cuelga: [suelta.id], vista: 'causa' } });
    }
    const posturas = T.ideas.filter(i => ['voces', 'posturas'].includes(i.lado));
    if (posturas.length >= 2) {
      const orden = posturas.slice().sort((a, b) => T.grado(a.id) - T.grado(b.id)), floja = orden[0], fuerte = orden[orden.length - 1];
      const q = esPregunta(floja.n) ? floja.n : INTERROGA.test(floja.n) ? '' : ARTICULOS.test(floja.n) && !VERBOS.test(floja.n) && palabras(floja.n) <= 6 ? conSignos(`Qué cuenta ${enMinuscula(floja.n)} que no cuenten los demás`) : palabras(floja.n) <= 6 ? `¿Qué cuenta ${cita(floja.n)} que no cuenten los demás?` : '';
      if (q && palabras(q) <= 16 && !/[«»]/.test(floja.n + fuerte.n) && T.grado(fuerte.id) > T.grado(floja.id)) pon('postura', 'esquema', 2, { pregunta: q, porque: `Te falta equilibrar: «${corto(fuerte.n, 8)}» tiene ${num(T.grado(fuerte.id))} flecha${T.grado(fuerte.id) > 1 ? 's' : ''} en tu esquema y «${corto(floja.n, 8)}», ${T.grado(floja.id) ? num(T.grado(floja.id)) : 'ninguna'}.`, anade: { lado: floja.lado, rama: corto(floja.n, 5), cuelga: [floja.id] } });
    }
    // el tramo sin nada: de la fecha del centro a lo primero que viene
    const viene = T.ideas.filter(i => i.lado === 'viene').map(i => ({ i, a: anioDe(i.a || i.n) })).filter(x => x.a != null && T.anio != null && x.a > T.anio).sort((a, b) => a.a - b.a)[0];
    if (viene && viene.a - T.anio >= 10) pon('despues', 'esquema', 1.9, { pregunta: `¿Qué pasó en los ${viene.a - T.anio} años que van de ${T.anio} a ${viene.a}?`, porque: `Te falta el tramo de en medio: tu esquema salta de ${T.anio} a «${corto(viene.i.n, 5)}» sin nada entre los dos.`, anade: { lado: 'viene', rama: `De ${T.anio} a ${viene.a}`, cuelga: [centro.id, viene.i.id], vista: 'tiempo' }, angulo: 'despues' });
    // 6b. lo que el propio tema deja abierto (vale para cualquier cosa, sin saber nada de ti): lo que no se sabe, lo que se escapa,
    // lo que se contradice, el antes y el después. Con «por curiosidad», además: lo que casi nadie sabe, el porqué humano y el hoy.
    const curioso = P.nivel === 'curiosidad';
    const cercana = q => { const r = raices(q); return T.ideas.filter(i => !INTERROGA.test(i.n) && !/^si\s/i.test(i.n) && !esPregunta(i.n)).map(i => ({ i, s: [...raices(i.n + ' ' + i.d)].filter(w => r.has(w)).length })).filter(x => x.s >= 2).sort((a, b) => b.s - a.s).map(x => x.i)[0] || null; };
    const politicoTema = /amnist|\bproces\b|elecci|investidura|mocion de censura/.test(txt); // asuntos de partido en caliente: aquí no se pide elegir ni se buscan motivos
    T.refl.escapa.concat(T.refl.nosabe.map(x => Object.assign({ nosabe: true }, x))).forEach((x, k) => {
      const q = preguntaLimpia(x && x.q); if (!q) return;
      const i = cercana(q), de = i && palabras(i.n) <= 8 && !/[«»]/.test(i.n) && !/\b(the|of|and|taiwanese|chinese|vs)\b/i.test(i.n) ? `de «${i.n}»` : '';
      const suyoPor = porqueDe(x && x.porque);
      const porque = suyoPor ? (x.nosabe ? (curioso ? 'Te falta lo que nadie ha cerrado todavía: ' : 'Te falta lo que no se sabe: ') : (curioso ? 'Te falta lo que casi nadie se pregunta: ' : 'Te falta lo que se escapa: ')) + suyoPor : x.nosabe ? (curioso ? `Te falta lo que nadie ha cerrado todavía${de ? ' ' + de : ''}: ni las fuentes de tu esquema lo saben.` : `Te falta lo que no se sabe${de ? ' ' + de : ''}: tu esquema lo deja abierto y sus fuentes no lo cierran.`)
        : (curioso ? `Te falta lo que casi nadie se pregunta${de ? ' ' + de : ''}: ${['la respuesta lo dejó apuntado y ahí se quedó.', 'asoma en tu esquema y aún no has tirado del hilo.', 'queda a un paso de lo que ya sabes y todavía no lo has mirado.'][k % 3]}` : `Te falta lo que se escapa${de ? ' ' + de : ''}: ${['la respuesta lo dejó apuntado y nadie lo ha seguido.', 'asoma en tu esquema y nadie ha tirado del hilo.', 'queda a un paso de lo que ya tienes y nadie lo ha mirado.'][k % 3]}`);
      pon('escapa', 'esquema', (x.nosabe ? 1.75 : 1.85) - k * .01 + (curioso ? .4 : 0), { curioso, pregunta: q, porque, anade: { lado: x.nosabe ? L('falta', 'abierto') : (i ? i.lado : L('explica', 'sostienen')), rama: corto(q.replace(/^¿|\?.*$/g, ''), 5), cuelga: i ? [i.id] : [] } });
    });
    // lo que se contradice: dos piezas de tu esquema que tiran en direcciones contrarias (nunca dos partidos frente a frente)
    const pares = T.refl.contradice.map(x => lista(x && x.entre)).filter(e => e.length >= 2).concat(T.rels.filter(r => /contradice/.test(r.tipo)).map(r => [r.de, r.a]));
    const corta = i => i && !esPregunta(i.n) && !/^si\s/i.test(i.n) && palabras(i.n) <= 7 && !/[«»]/.test(i.n);
    const par = pares.map(([a, b]) => [T.ideas.find(i => i.id === a), T.ideas.find(i => i.id === b)]).find(([a, b]) => corta(a) && corta(b) && a.id !== b.id && !(politicoTema && /\b(vox|psoe|pp|sumar|podemos|junts|erc|gobierno|partido)\b/i.test(sinAcentos([a.n, b.n, a.quien, b.quien].join(' ')))));
    if (par && !politicoTema) pon('postura', 'esquema', 1.95, { pregunta: `¿Qué pesa más: «${par[0].n}» o «${par[1].n}»?`, porque: curioso ? `Te falta el choque: las dos no pueden tener razón del todo a la vez, y tu esquema no elige.` : `Te falta decidir: en tu esquema, una contradice a la otra y no dice cuál gana.`, anade: { lado: L('voces', 'posturas'), rama: 'Cuál pesa más', cuelga: [par[0].id, par[1].id] } });
    // lo que te ha llegado, tal cual: ¿se sostiene? (nunca la frase de un partido)
    const llega = T.ideas.find(i => /^«[^«»]+»$/.test(i.n) && /te ha llegado|te lleg/i.test(i.quien || '') && palabras(i.n) <= 10 && !/\b(vox|psoe|pp|sumar|podemos|junts|erc|gobierno|partido|ministr)/i.test(sinAcentos(i.n)));
    if (llega && !politicoTema) { const f = llega.n.replace(/^«|»$/g, ''); pon('escapa', 'esquema', curioso ? 2.3 : 1.6, { curioso, pregunta: `¿Cuánto hay de verdad en «${f}»?`, porque: curioso ? `Te falta lo que casi nadie comprueba: la frase te llegó así, y tu esquema aún no dice si se sostiene.` : `Te falta comprobar lo que te ha llegado: tu esquema lo recoge tal cual y aún no dice si se sostiene.`, anade: { lado: L('voces', 'posturas'), rama: 'Si se sostiene', cuelga: [llega.id] } }); }
    // el antes y el después: de dónde venía y qué vino luego, si tu esquema no lo cuenta
    const anios = T.ideas.map(i => ({ i, a: anioDe(i.a || i.fecha) })).filter(x => x.a != null);
    const hoy = new Date().getFullYear(), cuandoT = T.anio == null ? '' : T.anio < 0 ? -T.anio + ' a. C.' : String(T.anio), suyo = asuntoOK(T);
    if (T.tipo === 'hecho' && T.anio != null && T.anio < hoy - 1 && anios.length) {
      if (!anios.some(x => x.a < T.anio)) pon('escapa', 'esquema', 1.7, { pregunta: suyo && T.tipo === 'hecho' ? conSignos(`Cómo se llegó a ${suyo}`) : `¿Qué pasaba antes de ${cuandoT} para llegar hasta aquí?`, porque: `Te falta el antes: tu esquema empieza en ${cuandoT} y no cuenta de dónde venía.`, anade: { lado: L('explica', 'sostienen'), rama: `Antes de ${cuandoT}`, cuelga: [centro.id], vista: 'tiempo' } });
      if (!anios.some(x => x.a > T.anio) && !T.ideas.some(i => i.lado === 'viene')) pon('despues', 'esquema', 1.7, { pregunta: `¿Qué pasó después de ${cuandoT}?`, porque: `Te falta el después: tu esquema se queda en ${cuandoT} y no dice qué vino luego.`, anade: { lado: L('viene', 'abierto'), rama: `Después de ${cuandoT}`, cuelga: [centro.id], vista: 'tiempo' } });
      const ultimo = Math.max(T.anio, ...anios.map(x => x.a));
      if (suyo && T.anio < hoy - 40 && ultimo < hoy - 40) pon('despues', 'esquema', curioso ? 2.4 : 1.5, { curioso, pregunta: conSignos(`Dónde se nota hoy ${suyo}`), porque: `Te falta la conexión con hoy: tu esquema se queda en ${ultimo < 0 ? -ultimo + ' a. C.' : ultimo} y nunca llega a ${hoy}.`, anade: { lado: L('viene', 'abierto'), rama: 'Lo que queda hoy', cuelga: [centro.id], vista: 'tiempo' } });
    }
    if (curioso) {
      // lo que casi nadie sabe: lo que todo el mundo cree y tu esquema dice que no es así
      const mito = T.ideas.find(i => i.mito && corta(i));
      if (mito) pon('escapa', 'esquema', 2.6, { curioso: true, pregunta: `¿Por qué se sigue creyendo «${mito.n}»?`, porque: `Te falta lo que casi nadie sabe: «${corto(mito.n, 6)}» es lo que repite todo el mundo, y tu esquema dice que no es así.`, anade: { lado: mito.lado, rama: 'Por qué se sigue creyendo', cuelga: [mito.id] } });
      // el porqué humano: quien más sale en tu esquema, y qué le movía (no en temas de partidos ni con instituciones)
      const clave = q => sinAcentos(/ [IVX]+$/.test(q) || q.split(' ').length === 1 ? q : q.split(' ').slice(-1)[0]); // «Mehmed II» entero; «Diego Velázquez», por el apellido
      const cuerpo = sinAcentos([centro.n, centro.d, T.titulo].concat(T.ideas.map(i => i.n + ' ' + (i.d || ''))).join(' ')), veces = q => cuerpo.split(clave(q)).length - 1; // sale en lo que cuenta tu esquema, no solo como fuente
      const quienes = {}; T.ideas.forEach(i => String(i.quien || '').split(/[;,(]| y /).map(limpia).forEach(q => { if (/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(?: (?:de |del |)[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+| [IVX]+){0,3}$/.test(q) && !/^(Tribunal|Gobierno|Historiadores|Wikipedia|Universidad|Museo|Real|Instituto|Banco|Comisi|Consejo|Grupo|Ministerio|Agencia|Estado|Fondo|Organizaci|Oficina|Fundaci|Asociaci|Comit|Naciones|Uni[oó]n|Federaci|Partido|Servicio|Centro|Observatorio|Parlamento|Congreso|Senado|Corte|Audiencia|Junta|Ayuntamiento|Diputaci|Escuela|Academia|Biblioteca|Archivo|Editorial|Diario|Revista|Peri[oó]dico|Foro|Sociedad|Organismo|Liga|Club|Equipo|Ej[eé]rcito|Armada|Iglesia|Empresa|Compa[nñ]ia)/.test(q) && !/\b(Mundial|Internacional|Nacional|Europe[oa]|Econ[oó]mic[oa]|Global|General|Federal|Central|Popular|Social|Unid[oa]s|Research|Institute|Group|Labs?|Consulting|Insights|Analytics|Partners|Capital|Foundation|Inc|Ltd|Bank|Fund|Council|Cent(er|re)|Agency|Association|Office|Report|Index|News|Times|Post|Watch|Monitor|Economics)\b/.test(q) && !/^(Reyes|Hermanos|Padres|Monjes|Hermanas)\b/.test(q) && !/s$/.test(q.split(' ')[0]) && veces(q) >= 2) quienes[q] = veces(q); }));
      const enCentro = q => sinAcentos([centro.n, centro.d, T.titulo].join(' ')).includes(clave(q));
      const prota = Object.entries(quienes).sort((a, b) => (enCentro(b[0]) - enCentro(a[0])) || b[1] - a[1])[0];
      if (prota && !politicoTema) { const i = T.ideas.find(x => (x.quien || '').includes(prota[0])); pon('escapa', 'esquema', 2.5, { curioso: true, pregunta: `¿Qué movía a ${prota[0]}?`, porque: `Te falta el porqué humano: tu esquema cuenta lo que hizo ${prota[0]}, no qué le movía.`, anade: { lado: L('voces', 'posturas'), rama: `Qué movía a ${corto(prota[0], 3)}`, cuelga: i ? [i.id] : [] } }); }
    }
    // 7. lo que ya has preguntado: el ángulo que nunca has tocado
    const hist = H.map(h => limpia(typeof h === 'string' ? h : h && h.q)).filter(Boolean);
    if (hist.length >= 2) {
      const cuenta = {}; hist.forEach(q => { const a = anguloDe(q); cuenta[a] = (cuenta[a] || 0) + 1; });
      const [dom, n] = Object.entries(cuenta).sort((a, b) => b[1] - a[1])[0];
      const dicho = (ANGULOS.find(a => a[0] === dom) || [0, 0, 'lo mismo'])[2];
      const falta = ['despues', 'quien', 'causa'].find(a => !cuenta[a] && a !== dom);
      if (n >= 2 && falta) {
        const porque = `Porque preguntaste ${num(n)} veces ${dicho} y ninguna ${(ANGULOS.find(a => a[0] === falta) || [])[2]}.`;
        const base = out.find(c => (falta === 'despues' ? c.tipo === 'despues' : falta === 'quien' ? c.tipo === 'postura' : c.tipo === 'escapa' && /habr[ií]a pasado|coja/.test(c.pregunta)));
        if (base) pon(base.tipo, 'historial', 3.2, Object.assign({}, base, { porque, para: 'historial', peso: 3.2, de: 'reglas', anade: Object.assign({}, base.anade) }));
      }
    }
    // 8. ponte a prueba, con lo que estudias o con lo que ya tienes
    const fechas = T.ideas.filter(i => anioDe(i.a || i.fecha) != null);
    const fuerte = T.ideas.filter(i => ['explica', 'sostienen'].includes(i.lado)).sort((a, b) => T.grado(b.id) - T.grado(a.id))[0];
    const clave = obvia(T, doms);
    const titulo = asuntoOK(T);
    const verbo = hecho ? 'contar' : /^(si|qu[eé]|por qu[eé]|c[oó]mo|cu[aá]ndo|d[oó]nde|qui[eé]n|cu[aá]l)\b/i.test(titulo) ? 'contestar' : 'explicar';
    const futuro = { contar: 'contarías', explicar: 'explicarías', contestar: 'contestarías' }[verbo];
    const giro = [...T.titulo].reduce((n, c) => n + c.charCodeAt(0), 0) % 3 % (verbo === 'contestar' ? 2 : 3); // la misma idea, dicha de tres maneras según el tema («contestar si… a quien no sabe nada» se lee mal: ahí, dos)
    const sinDecir = k => !titulo ? [`Sin decir «${k}»: ¿cómo lo ${futuro}?`, `¿Podrías ${verbo}lo en diez líneas sin decir «${k}»?`, `¿Cómo lo ${futuro} a quien no sabe nada, y sin decir «${k}»?`][giro]
      : [`¿Sabrías ${verbo} ${titulo} en diez líneas sin decir «${k}»?`, `Sin decir «${k}»: ¿cómo ${futuro} ${titulo}?`, `¿Cómo ${futuro} ${titulo} a quien no sabe nada, y sin decir «${k}»?`][giro];
    if (P.area === 'bach' || P.area === 'eso') {
      if (!clave && fechas.length) pon('prueba', 'estudia', 3.5, { pregunta: titulo ? `¿Sabrías ${verbo} ${titulo} en diez líneas, con su fecha y sin apuntes?` : `¿Podrías ${verbo}lo en diez líneas, con su fecha y sin apuntes?`, porque: `Porque estudias ${P.dicho}: sin una fecha, lo que cuentas flota, y en tu esquema ya tienes ${num(fechas.length)}.`, anade: { lado: 'repaso', rama: 'Diez líneas con fecha', cuelga: fechas.slice(0, 3).map(i => i.id) }, gasta: 0 });
      if (!clave && !fechas.length) pon('prueba', 'estudia', 3.4, { pregunta: titulo ? `¿Sabrías ${verbo} ${titulo} sin mirar el esquema?` : `¿Podrías ${verbo}lo sin mirar el esquema?`, porque: `Porque estudias ${P.dicho}: si lo cuentas sin mirar, es tuyo; si no, todavía es del esquema.`, anade: { lado: 'repaso', rama: 'Sin mirar', cuelga: fuerte ? [fuerte.id] : [] }, gasta: 0 });
      if (clave) pon('prueba', 'estudia', 3.5, { pregunta: sinDecir(clave), porque: `Porque estudias ${P.dicho}: «${clave}» es la palabra que pone todo el mundo, y contarlo sin ella es saber si lo entiendes.`, anade: { lado: 'repaso', rama: 'Sin la palabra fácil', cuelga: fuerte ? [fuerte.id] : [] }, gasta: 0 });
    } else if (P.area === 'derecho') {
      const juzgable = !['ciencia', 'obra', 'filosofia', 'arte'].includes(T.clase);
      const afirma = juzgable ? T.ideas.filter(i => ['explica', 'provoca', 'sostienen'].includes(i.lado) && palabras(i.n) <= 10 && !esPregunta(i.n)) : [];
      const cuantifica = i => /\b(mayor[ií]a|cientos|miles|millones|todos|todas|nunca|siempre|casi|m[aá]s|menos|\d)/i.test(i.n);
      const floja = afirma.find(i => /sin confirmar|a medias/.test(i.marca)) || afirma.filter(i => !i.fuente).sort((a, b) => (cuantifica(b) - cuantifica(a)) || (T.grado(a.id) - T.grado(b.id)))[0];
      const posts = T.ideas.filter(i => i.lado === 'posturas' && palabras(i.n) <= 6 && /^(el|la|los|las)\s/i.test(i.n)).sort((a, b) => T.grado(a.id) - T.grado(b.id));
      if (!hecho && posts.length >= 2) pon('prueba', 'estudia', 3.5, { pregunta: `¿Podrías defender «${posts[0].n}» cinco minutos sin creértelo?`, porque: 'Porque estudias Derecho, y te tocará defender la parte que no elegiste: esta es la que menos flechas tiene en tu esquema.', anade: { lado: 'repaso', rama: 'Defiende la otra', cuelga: [posts[0].id] }, gasta: 0 });
      else if (floja) pon('prueba', 'estudia', 3.5, { pregunta: `¿Aguanta «${floja.n}» un contrainterrogatorio?`, porque: /sin confirmar|a medias/.test(floja.marca) ? 'Porque estudias Derecho, y esto está sin confirmar: la otra parte empezaría por ahí.' : 'Porque estudias Derecho: si esto fuera un juicio, la otra parte empezaría por aquí, que no tiene fuente.', anade: { lado: 'repaso', rama: 'La prueba más débil', cuelga: [floja.id] }, gasta: 0 });
    } else if (P.area) {
      if (clave) pon('prueba', 'estudia', 3.2, { pregunta: sinDecir(clave), porque: `Porque estudias ${P.dicho}, y explicarlo sin la palabra fácil es la única forma de saber si lo entiendes.`, anade: { lado: 'repaso', rama: 'Sin la palabra fácil', cuelga: fuerte ? [fuerte.id] : [] }, gasta: 0 });
    }
    if (!P.area || !out.some(c => c.tipo === 'prueba')) {
      if (fechas.length >= 3) pon('prueba', hist.length >= 2 ? 'historial' : 'esquema', 1.7, { pregunta: `¿Ordenarías las ${fechas.length} fechas de tu esquema sin mirar?`, porque: hist.length >= 2 ? `Porque preguntaste ${num(hist.length)} cosas y ya tienes ${fechas.length} fechas: toca ver cuántas se han quedado.` : `Te falta comprobar que se te ha quedado: tienes ${fechas.length} fechas y ninguna repasada.`, anade: { lado: 'repaso', rama: 'Las fechas, sin mirar', cuelga: fechas.slice(0, 5).map(i => i.id), vista: 'tiempo' }, gasta: 0 });
      else if (!clave && titulo) pon('prueba', hist.length >= 2 ? 'historial' : 'esquema', 1.5, { pregunta: `¿Podrías ${verbo} ${titulo} sin mirar el esquema?`, porque: hist.length >= 2 ? `Porque preguntaste ${num(hist.length)} cosas, y ahora te toca contestar a ti.` : 'Te falta comprobar que se te ha quedado: si lo cuentas sin mirar, es tuyo; si no, todavía es del esquema.', anade: { lado: 'repaso', rama: 'Sin mirar', cuelga: fuerte ? [fuerte.id] : [] }, gasta: 0 });
      else if (!clave && fuerte && palabras(fuerte.n) <= 9 && !esPregunta(fuerte.n) && !/^(porque|que|si|cuando)\s/i.test(fuerte.n)) pon('prueba', hist.length >= 2 ? 'historial' : 'esquema', 1.5, { pregunta: `¿Podrías explicar ${asuntoOK({ titulo: fuerte.n, tipo: 'hecho', centro: fuerte }) && ARTICULOS.test(fuerte.n) ? enMinuscula(fuerte.n) : cita(fuerte.n)} a alguien que no ha leído nada?`, porque: hist.length >= 2 ? `Porque preguntaste ${num(hist.length)} cosas, y la idea que más sostiene tu esquema es esta.` : 'Te falta comprobar que lo entiendes: es la idea que más sostiene tu esquema, y explicarla es la prueba.', anade: { lado: 'repaso', rama: 'Explícalo tú', cuelga: [fuerte.id] }, gasta: 0 });
      else if (clave) pon('prueba', hist.length >= 2 ? 'historial' : 'esquema', 1.5, { pregunta: sinDecir(clave), porque: hist.length >= 2 ? `Porque preguntaste ${num(hist.length)} cosas y ya puedes contestar una tú.` : `Te falta comprobar que lo entiendes: explicarlo sin la palabra fácil es la prueba.`, anade: { lado: 'repaso', rama: 'Sin la palabra fácil', cuelga: fuerte ? [fuerte.id] : [] }, gasta: 0 });
    }
    // 9. lo que estudias, sin nada escrito a mano: una pregunta del oficio sobre este tema
    if (P.area && !out.some(c => c.para === 'estudia' && c.tipo === 'acercar') && ![...puentesUsados].some(k => k.endsWith(':' + P.area))) {
      const OFICIO = {
        derecho: () => !asuntoOK(T) ? null : T.clase === 'obra' ? ({ q: `¿De quién son hoy los derechos de ${titulo}, y hasta cuándo?`, por: 'Porque estudias Derecho: propiedad intelectual de manual, y la cuenta de los setenta años empieza cuando muere el autor.', rama: 'Los derechos de autor' }) : P.espana && (T.anio == null || T.anio >= 1978) && T.tipo === 'hecho' && ({ q: `¿Qué norma española se aplica hoy a ${titulo}?`, por: 'Porque estudias Derecho, y bajar un asunto a su norma es la mitad del examen.', rama: 'La norma de hoy' }),
        historia: () => asuntoOK(T) && T.anio != null && ({ q: `¿Qué fuentes de ${T.anio < 0 ? -T.anio + ' a. C.' : T.anio} cuentan ${titulo}?`, por: 'Porque estudias Historia: antes de explicarlo, mira quién lo dejó escrito y cuándo.', rama: 'Las fuentes de época' }),
        filosofia: () => asuntoOK(T) && ({ q: `¿Qué autor del temario tiene algo que decir de ${titulo}?`, por: 'Porque estudias Filosofía, y casi todo lo que se pregunta hoy ya lo discutió alguien con peor letra.', rama: 'Un autor del temario' }),
        economia: () => asuntoOK(T) && ({ q: `¿Quién paga y quién cobra en ${titulo}?`, por: 'Porque estudias Economía: seguir el dinero ordena casi cualquier tema.', rama: 'Quién paga' }),
        ciencias: () => asuntoOK(T) && ({ q: `¿Qué se puede medir de ${titulo}, y con qué?`, por: 'Porque estudias Ciencias: lo que no se mide se queda en opinión.', rama: 'Lo que se mide' }),
        ingenieria: () => asuntoOK(T) && ({ q: `¿Qué falla primero en ${titulo} si lo miras como un sistema?`, por: 'Porque estudias Ingeniería, y cualquier tema tiene su punto único de fallo.', rama: 'El punto de fallo' }),
        bach: () => P.espana && asuntoOK(T) && T.anio != null && T.anio >= 1808 && T.anio < 1982 && espanaEn(T.anio) && ({ q: `¿Qué pinta ${titulo} en tu temario sobre ${espanaEn(T.anio).corta}?`, por: `Porque estudias 2.º de Bachillerato, y en un comentario de Historia de España un ejemplo así vale más que un párrafo de manual.`, rama: `Para tu temario`, vista: 'tiempo' })
      };
      const f = OFICIO[P.area] && OFICIO[P.area]();
      if (f) pon('acercar', 'estudia', 3, { pregunta: f.q, porque: f.por, anade: { lado: L('explica', 'depende'), rama: f.rama, vista: f.vista || '' } });
    }
    // el «porque» de lo que estudias nombra tu carrera tal y como la dijiste («Porque estudias 3.º de Derecho»)
    out.forEach(c => { if (c.para === 'estudia' && P.dicho && P.area === 'bach') c.porque = c.porque.replace(/^Porque estudias 2\.º de Bachillerato/, 'Porque estudias ' + P.dicho); if (c.para === 'pais' && P.donde) c.porque = c.porque.replace(/^Porque vives en España/, 'Porque vives en ' + P.donde); if (c.para === 'estudia' && P.dicho && P.area !== 'bach' && !P.oposicion && !c.porque.startsWith('Porque estudias ' + P.dicho)) c.porque = c.porque.replace(/^Porque estudias [A-ZÁÉÍÓÚ][a-záéíóúñ]+( [A-ZÁÉÍÓÚ][a-záéíóúñ]+)?/, 'Porque estudias ' + P.dicho); if (c.para === 'estudia' && P.oposicion) c.porque = c.porque.replace(/^Porque estudias [^:,]+/, 'Porque estudias ' + P.dicho); });
    return out;
  }

  // ---------- las reglas de un hilo ----------
  function revisa(h, tema, perfil, historial) {
    const T = tema && tema.ideas && tema.texto ? tema : normaliza(tema), P = perfil && perfil.temas && 'area' in perfil ? perfil : perfilDe(perfil);
    const mal = [];
    if (!h || !TIPOS[h.tipo]) mal.push('tipo desconocido');
    const q = limpia(h && h.pregunta), por = limpia(h && h.porque);
    if (!formaPregunta(q)) mal.push('la pregunta no va entre ¿ y ?');
    const me = malEscrita(q); if (me) mal.push('mal escrita: ' + me);
    const op = h && h.grabada != null && T.ej ? T.ej.ops[h.grabada] : null; // una opción grabada trae su propia época y su propio ancla
    const TX = op ? Object.assign({}, T, { texto: T.texto + ' ' + op.ancla, anio: op.anio != null ? op.anio : T.anio }) : T;
    const fe = fueraDeEpoca(q, TX); if (fe) mal.push('fuera de época: ' + fe);
    const n = palabras(q); if (n < 4 || n > 17) mal.push(`la pregunta tiene ${n} palabras`);
    const g = generica(q) || generica(por); if (g) mal.push('genérica: ' + g);
    if (!ABRE.some(a => por.startsWith(a))) mal.push('el porque no empieza por una de las cinco aperturas');
    if (palabras(por) > 42) mal.push('el porque es largo');
    // el ancla: la pregunta y su porque comparten algo con el tema, sus dominios o el perfil
    const doms = domsDe(T);
    const base = raices([TX.texto, doms.map(d => d.anclas + ' ' + ['espana', 'postura', 'despues', 'escapa', 'bach', 'derecho', 'historia', 'filosofia', 'ciencias', 'arte', 'economia', 'ingenieria'].map(k => d[k] ? d[k].q : '').join(' ') + ' ' + Object.values(d.puentes || {}).map(x => x.q).join(' ')).join(' '), P.temas.map(t => t.titulo).join(' ')].join(' '));
    const anclas = [...raices(q)].filter(w => base.has(w));
    const deTuEsquema = h.tipo === 'prueba' && lista(h.anade && h.anade.cuelga).some(id => id !== T.centro.id && T.ideas.some(i => i.id === id)); // una prueba de repaso se ancla en tus piezas
    if (!anclas.length && !deTuEsquema) mal.push('sin ancla: la pregunta valdría para cualquier tema');
    // el porque nombra lo que dice: tu país, lo que estudias o tu tema
    if (/^Porque vives en/.test(por) && (!P.donde || !sinAcentos(por).startsWith('porque vives en ' + sinAcentos(P.donde)))) mal.push(P.donde ? 'dice «vives en» sin nombrar dónde vives' : 'dice «vives en» y no has dicho dónde vives');
    const dijo = sinAcentos(P.estudia);
    if (/2\.º de Bachillerato/.test(por + ' ' + q) && !/(2|segundo).*bach/.test(dijo)) mal.push('da por hecho un curso que no has dicho');
    if (/\b(PAU|EBAU|EvAU|PEvAU|selectividad)\b/i.test(por + ' ' + q) && !(P.espana && /(2|segundo).*bach|pau|ebau|evau|selectividad/.test(dijo))) mal.push('da por hecho un examen que no has dicho');
    if (/\b(tu examen|para el examen)\b/i.test(por + ' ' + q) && P.nivel !== 'bach' && P.nivel !== 'eso' && !P.oposicion) mal.push('da por hecho un examen que no has dicho');
    if (/^Porque estudias/.test(por) && P.dicho && !por.startsWith('Porque estudias ' + P.dicho)) mal.push('dice que estudias algo distinto de lo que dijiste');
    if (/^Porque estudias/.test(por) && !P.estudia) mal.push('dice «estudias» y no has dicho que estudies');
    if (/^Se cruza con tu tema/.test(por) && !P.temas.some(t => sinAcentos(por).includes(sinAcentos(t.titulo).replace(/^(el|la|los|las) /, '')) || sinAcentos(por).includes(sinAcentos(t.de).replace(/^tu tema (de |del )?(la |los |las |el )?/, '')))) mal.push('se cruza con un tema que no es tuyo');
    if (/^Porque preguntaste/.test(por) && !lista(historial).length) mal.push('habla de lo preguntado sin historial');
    const o = OP(); if (o && o.politico && (o.politico(q) || o.politico(por))) mal.push('tono político');
    lista(historial).forEach(x => { const t = limpia(typeof x === 'string' ? x : x && x.q); if (t && parecido(t, q) >= .7) mal.push('repite lo ya preguntado'); });
    if (!h.anade || !h.anade.lado || !limpia(h.anade.rama)) mal.push('no dice qué añade al esquema');
    return mal;
  }

  // ---------- de qué idea cuelga y cómo se dice lo que añade ----------
  function cierra(h, T, P) {
    const a = Object.assign({ lado: '', rama: '', cuelga: [], vista: '' }, h.anade || {});
    const ids = new Set([T.centro.id, ...T.ideas.map(i => i.id)]);
    a.cuelga = lista(a.cuelga).filter(id => ids.has(id));
    if (!a.cuelga.length) {
      const r = raices(h.pregunta + ' ' + a.rama);
      const mejor = T.ideas.map(i => ({ i, s: [...raices(i.n + ' ' + i.t + ' ' + i.d)].filter(w => r.has(w)).length, s1: [...raices(i.n)].filter(w => r.has(w)).length, k: raices(i.n).size })).filter(x => x.s >= 2 || (x.s1 >= 1 && x.k <= 2)).sort((x, y) => y.s - x.s)[0];
      a.cuelga = [mejor ? mejor.i.id : T.centro.id];
    }
    a.rama = limpia(a.rama).replace(/[.?]$/, '');
    a.vista = ['tiempo', 'mapa', 'red', 'causa'].includes(a.vista) ? a.vista : a.lado === 'lazo' ? 'red' : '';
    const ideaDe = T.ideas.find(i => i.id === a.cuelga[0]);
    const de = ideaDe ? ideaDe.n : (esPregunta(T.titulo) ? T.titulo.replace(/^¿|\?$/g, '') : T.titulo);
    const tema = a.con && P.temas.find(t => t.id === a.con);
    a.texto = a.lado === 'repaso' ? `Una tarjeta de repaso, ${cita(a.rama)}, con ${a.cuelga.length > 1 ? 'las ideas que ya tienes' : cita(corto(de, 8))} detrás.`
      : a.lado === 'lazo' ? `Un lazo con tu tema ${cita(tema ? tema.titulo : 'otro')}: ${cita(a.rama)}, atado a ${cita(corto(de, 8))}.`
      : ideaDe && parecido(a.rama, de) >= .6 ? `Llena el hueco ${cita(corto(de, 8))}, en «${LADOS[ideaDe.lado] || a.lado}».`
      : `Una rama en «${LADOS[a.lado] || a.lado}»: ${cita(a.rama)}, colgada de ${cita(corto(de, 8))}.`;
    const r = { tipo: h.tipo, nombre: TIPOS[h.tipo], pregunta: limpia(h.pregunta), porque: limpia(h.porque), para: h.para || 'esquema', anade: a, gasta: h.gasta === 0 || h.tipo === 'prueba' ? 0 : 'hilo', de: h.de || 'reglas' };
    if (h.grabada != null) { r.grabada = h.grabada; r.de = 'grabado'; } // ya comprobado en docs/contenido: crece sin IA y no gasta
    return r;
  }

  // ---------- elegir de 3 a 5 ----------
  function elige(cands, T, P, H, o) {
    const max = Math.min(5, Math.max(3, (o && o.max) || 4));
    const buenas = [];
    if (P.nivel === 'curiosidad' && cands.filter(c => c.tipo !== 'prueba' && !revisa(c, T, P, H).length).length >= 3) cands = cands.filter(c => c.tipo !== 'prueba'); // por curiosidad: menos examen
    cands.slice().sort((a, b) => b.peso - a.peso).forEach(c => {
      if (revisa(c, T, P, H).length) return;
      if (buenas.some(b => b.pregunta === c.pregunta || parecido(b.pregunta, c.pregunta) >= .6 || (b.anade.rama && b.anade.rama === c.anade.rama))) return;
      const misma = id => { const i = T.ideas.find(x => x.id === id); if (!i) return false; const k = [...raices(i.n)]; return k.some(w => raices(c.pregunta).has(w)) && buenas.some(b => b.tipo !== 'prueba' && b.anade.cuelga[0] === id && k.some(w => raices(b.pregunta).has(w))); };
      if (c.tipo !== 'prueba' && c.grabada == null && c.anade.cuelga[0] !== T.centro.id && misma(c.anade.cuelga[0])) return;
      buenas.push(c);
    });
    const yaVacio = b => !!(o && o.evita && o.evita.includes(b.pregunta));
    if (P.nivel === 'curiosidad' && o && o.evita) { const ya = yaVacio; buenas.splice(0, buenas.length, ...buenas.filter(b => !ya(b)), ...buenas.filter(ya)); } // por curiosidad: antes lo que el perfil vacío no te daría
    const fin = [], tipos = new Set(), paras = new Set();
    const toma = c => { fin.push(c); tipos.add(c.tipo); paras.add(c.para.replace(/:.*/, '')); };
    // primero, lo que sale de quién eres: lo que estudias, tus temas, tu historial, dónde vives (uno de cada)
    if (P.nivel === 'curiosidad') buenas.filter(b => b.curioso).sort((a, b) => (yaVacio(a) - yaVacio(b)) || b.peso - a.peso).forEach(c => { if (fin.length < 2 && !fin.some(f => parecido(f.pregunta, c.pregunta) >= .3 || (f.anade.cuelga[0] && f.anade.cuelga[0] === c.anade.cuelga[0]))) toma(c); }); // por curiosidad: primero el asombro (lo que casi nadie sabe, el porqué humano, el hoy, lo que te llegó), dos como mucho
    ['estudia', 'tema', 'historial', 'pais'].forEach(p => { const de = b => b.para.replace(/:.*/, '') === p && !tipos.has(b.tipo) && !fin.includes(b); const c = buenas.find(b => de(b) && b.tipo !== 'prueba') || buenas.find(de); if (c && fin.length < max) toma(c); });
    // quien estudia, se pone a prueba
    if (P.area && !tipos.has('prueba')) { const c = buenas.find(b => b.tipo === 'prueba'); if (c) { if (fin.length >= max) fin.splice(fin.findIndex(x => x.para === 'pais'), 1); toma(c); } }
    // luego, tipos que falten
    const examen = b => P.nivel === 'curiosidad' && b.tipo === 'prueba'; // por curiosidad, la prueba solo si no hay otra cosa
    buenas.forEach(b => { if (fin.length < max && !tipos.has(b.tipo) && !fin.includes(b) && !examen(b)) toma(b); });
    buenas.forEach(b => { if (fin.length < max && b.para !== 'esquema' && !fin.includes(b) && !examen(b)) toma(b); });
    buenas.forEach(b => { if (fin.length < 3 && !fin.includes(b) && !examen(b)) toma(b); });
    buenas.forEach(b => { if (fin.length < 3 && !fin.includes(b)) toma(b); });
    return fin.slice(0, 5);
  }

  function hilos(tema, perfil, historial, o) {
    const T = normaliza(tema), P = perfilDe(perfil), H = lista(historial);
    const reglas = candidatas(T, P, H).map(c => Object.assign(cierra(c, T, P), { peso: c.peso }, c.curioso ? { curioso: true } : {}));
    let cands = reglas;
    if (T.ej) { // un ejemplo grabado: mandan sus opciones, dichas para ti; de las reglas, solo «ponte a prueba» (tampoco gasta), salvo que queden menos de tres
      const gr = deEjemplo(T, P, H).map(c => Object.assign(cierra(c, T, P), { peso: c.peso }));
      const suyo = gr.some(c => c.para === 'estudia' && !revisa(c, T, P, H).length); // si ninguna opción grabada sale de lo que estudias, entra la de las reglas
      cands = gr.concat(reglas.filter(c => c.tipo === 'prueba' || (!suyo && c.para === 'estudia')));
      if (gr.filter(c => !revisa(c, T, P, H).length).length < 3) cands = cands.concat(reglas.filter(c => c.tipo !== 'prueba').map(c => Object.assign(c, { peso: c.peso - 3 })));
    }
    if (!T.ej && P.nivel === 'curiosidad') o = Object.assign({}, o, { evita: hilos(tema, Object.assign({}, perfil, { estudia: '' }), historial, Object.assign({}, o, { max: 3 })).map(h => h.pregunta) }); // que se note: «por curiosidad» no es el perfil vacío con otras palabras
    return (T.ej ? eligeEjemplo(cands, T, P, H, o) : elige(cands, T, P, H, o)).map((h, i) => { const r = Object.assign({ id: 'h' + (i + 1) }, h); delete r.peso; delete r.curioso; return r; });
  }
  // en un ejemplo grabado, el orden es: lo grabado que sale de ti (sin repetir de dónde sale), lo tuyo de las reglas, el resto de lo grabado y la prueba
  function eligeEjemplo(cands, T, P, H, o) {
    const max = Math.min(5, Math.max(3, (o && o.max) || 4)), vale = [];
    cands.slice().sort((a, b) => b.peso - a.peso).forEach(c => { if (!revisa(c, T, P, H).length && !vale.some(v => v.pregunta === c.pregunta || (c.grabada != null && v.grabada === c.grabada))) vale.push(c); });
    const tuyo = c => c.para !== 'esquema', gr = vale.filter(c => c.grabada != null);
    // lo grabado que sale de ti, de una en una por cada «para» (estudias, vives, tu tema) antes de repetir ninguna
    const grupos = {}; gr.filter(tuyo).forEach(c => (grupos[c.para.replace(/:.*/, '')] = grupos[c.para.replace(/:.*/, '')] || []).push(c));
    const mias = []; for (let i = 0; Object.values(grupos).some(g => g[i]); i++) Object.values(grupos).forEach(g => g[i] && mias.push(g[i]));
    const orden = [...mias, ...vale.filter(c => c.grabada == null && tuyo(c) && c.tipo !== 'prueba'), ...gr.filter(c => !tuyo(c)), ...vale.filter(c => c.tipo === 'prueba'), ...vale];
    return orden.filter((c, i) => orden.indexOf(c) === i).slice(0, max);
  }

  // ---------- la IA afina: el prompt y la lectura ----------
  function prompt(tema, perfil, historial, o) {
    o = o || {};
    const T = normaliza(tema), P = perfilDe(perfil), H = lista(historial).map(x => limpia(typeof x === 'string' ? x : x && x.q)).filter(Boolean);
    const base = o.base || hilos(tema, perfil, historial);
    const respuesta = o.respuesta ? normaliza(o.respuesta) : null;
    const lados = T.tipo === 'hecho' ? DE_HECHO : DE_PREGUNTA;
    const ideas = T.ideas.slice(0, 40).map(i => `- ${i.id} [${i.lado || '-'}${i.a ? ', ' + i.a : ''}] ${i.n}${T.grado(i.id) ? '' : ' (suelta)'}`).join('\n');
    const nuevas = respuesta ? respuesta.ideas.map(i => `- ${i.id} [${i.lado || '-'}] ${i.n}`).join('\n') : '';
    const sistema = [
      'Eres el editor de and also, una app donde la gente trae algo que le interesa (un hecho, una pregunta, una obra, una noticia, lo que sea) y lo convierte en un esquema que relaciona ideas. Tu trabajo: proponer los hilos para seguir tirando.',
      'Un hilo es una pregunta que hace crecer el esquema. Tiene que ser PERSONAL: sale de lo que la respuesta acaba de devolver y de quién es esta persona (dónde vive, qué estudia, qué temas tiene ya, qué ha preguntado). Si valdría para cualquiera, no sirve.',
      'Prohibido: «Saber más», «Contexto histórico», «Profundiza», «Curiosidades», «¿Qué opinas?», «Impacto de…», «Por qué es importante…» y cualquier pregunta que se pueda pegar en otro tema cambiando el nombre.',
      'Voz: castellano de España, tuteo, culta sin ser académica, humor seco como mucho en una línea. Nada de vender ni de exclamaciones. Neutralidad política: nunca qué hará o qué debería hacer un gobierno o un partido, ni juicios sobre ellos. Nunca nombres a personas privadas.',
      'No inventes datos. En el «porque» solo pon un dato si está en el tema o es de manual y comprobable; si dudas, quítalo.',
      'Tipos: acercar (a su país, su ciudad o lo que estudia), cruzar (con uno de sus temas), escapa (lo que se le escapa: un hueco, una idea suelta, una trampa), postura (la otra postura, con las dos orillas), despues (qué pasó después), prueba (ponte a prueba, con lo suyo; no gasta).',
      'El «porque» empieza EXACTAMENTE por una de estas aperturas: «Porque estudias…», «Porque vives en…», «Se cruza con tu tema…», «Te falta…», «Porque preguntaste…». Máximo 35 palabras. La pregunta, entre ¿ y ?, de 5 a 15 palabras.',
      `Cada hilo dice qué añade al esquema: el lado donde cae (${lados.join(', ')}, lazo para cruzar, repaso para la prueba), una rama de 2 a 5 palabras y de qué idea cuelga (ids que existen).`,
      'Devuelve SOLO JSON: {"hilos":[{"tipo":"…","pregunta":"¿…?","porque":"…","anade":{"lado":"…","rama":"…","cuelga":["id"],"vista":"tiempo|mapa|red|causa|"}}]} con 3 a 5 hilos, de tipos distintos, y al menos uno que salga de lo que estudia o de sus temas si los tiene.'
    ].join('\n');
    const usuario = [
      `TEMA (${T.tipo}): ${T.titulo}`, `CENTRO: ${T.centro.n}${T.anio != null ? ' (' + T.anio + ')' : ''}`, 'IDEAS DEL ESQUEMA:', ideas || '(ninguna todavía)',
      nuevas ? 'LO QUE ACABA DE DEVOLVER LA RESPUESTA:\n' + nuevas : '',
      `PERFIL: vive en ${P.pais}${P.ciudad ? ' (' + P.ciudad + ')' : ''}; ${P.estudia ? 'estudia ' + P.estudia : 'no ha dicho que estudie nada'}; sus temas: ${P.temas.map(t => '«' + t.titulo + '» (' + t.id + ')').join(', ') || 'ninguno más'}.`,
      `YA HA PREGUNTADO: ${H.map(q => '«' + q + '»').join(' · ') || 'nada todavía'}.`,
      'BORRADOR DE LAS REGLAS (mejóralo con lo que acaba de devolver la respuesta, quédate lo que ya sea bueno y no repitas lo ya preguntado):',
      base.map(h => `- [${h.tipo}] ${h.pregunta} — ${h.porque}`).join('\n')
    ].filter(Boolean).join('\n');
    return { sistema, usuario, max_tokens: 900 };
  }
  function deIA(texto, tema, perfil, historial) {
    const T = normaliza(tema), P = perfilDe(perfil), H = lista(historial);
    let j = null;
    if (typeof texto === 'object' && texto) j = texto;
    else { const s = String(texto || ''); const a = s.indexOf('{'), b = s.lastIndexOf('}'); try { j = JSON.parse(s.slice(a, b + 1)); } catch (e) { j = S && S.sacarJSON ? (() => { try { return S.sacarJSON(s); } catch (e2) { return null; } })() : null; } }
    const l = lista(j && (j.hilos || j));
    return l.map(x => {
      const porque = limpia(x && x.porque);
      const para = /^Porque estudias/.test(porque) ? 'estudia' : /^Porque vives/.test(porque) ? 'pais' : /^Se cruza/.test(porque) ? 'tema:' + ((P.temas.find(t => sinAcentos(porque).includes(sinAcentos(t.titulo).replace(/^(el|la|los|las) /, ''))) || {}).id || '') : /^Porque preguntaste/.test(porque) ? 'historial' : 'esquema';
      return Object.assign(cierra({ tipo: x && x.tipo, pregunta: conSignos(limpia(x && x.pregunta)), porque, para, anade: x && x.anade, de: 'ia', gasta: x && x.tipo === 'prueba' ? 0 : 'hilo' }, T, P), { de: 'ia' });
    }).filter(h => !revisa(h, T, P, H).length);
  }
  // la IA manda si pasa las reglas; lo personal de las reglas se queda si la IA no trae nada que salga de lo mismo
  function afina(base, ia, tema, perfil, historial, o) {
    const T = normaliza(tema), P = perfilDe(perfil), H = lista(historial);
    const iaOK = lista(ia).filter(h => !revisa(h, T, P, H).length).map(h => Object.assign({}, h, { peso: 6 }));
    const reg = lista(base).map(h => Object.assign({}, h, { peso: h.para === 'esquema' ? 2 : 4 }));
    return elige(iaOK.concat(reg), T, P, H, o).map((h, i) => { const r = Object.assign({}, h, { id: 'h' + (i + 1) }); delete r.peso; return r; });
  }

  // lo mismo, con la forma de las puertas de mesa/escenario (q, tipo, porque, grabada…)
  const puertas = (tema, perfil, historial, o) => hilos(tema, perfil, historial, o).map(h => Object.assign({ q: h.pregunta, tipo: h.tipo, porque: h.porque, anade: h.anade, gasta: h.gasta, hilo: true, de: h.de }, h.grabada != null ? { grabada: h.grabada } : {}));

  const api = { hilos, puertas, prompt, deIA, afina, revisa, generica, normaliza, perfilDe, espanaEn, TIPOS, ABRE, LADOS, DOMINIOS, CONOCIDOS, EJEMPLOS };
  if (nodo) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).hilos = api;
})(typeof window !== 'undefined' ? window : globalThis);
