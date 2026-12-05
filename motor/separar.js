// and also · MOTOR · M1: separar el grano de la paja (docs/MOTOR.md)
// Lo que te llega (texto, enlace o captura) → afirmaciones copiadas del original, cada una con su veredicto de ERA →
// el GRANO (hechos comprobados, en limpio, que se guardan en la memoria), LO DICHO (opiniones y promesas con nombre)
// y la PAJA (lo que no se sostiene o no aporta, con su porqué).
// Sale de ERA (motor.js de la raíz): sus nueve reglas, sus cinco veredictos y su forma de leer capturas y localizar trozos.
// Funciona igual en el navegador (window.andalsoMotor) y en Node (require). La llamada a la IA se inyecta: o.llama(cuerpo) → respuesta de la API.
(function (raiz) {
  // el modelo por defecto (contrato § 3.3); se puede cambiar con o.modelo
  const MODELO = 'claude-haiku-5-5';
  const VEREDICTOS = ['es así', 'a medias', 'no es así', 'sin fuente', 'dicho'];
  const ESTADOS = ['hecho asentado', 'confirmado', 'anunciado', 'en revisión', 'en discusión', 'desmentido', 'opinión', 'sin datos'];
  const CLASES = ['hecho', 'cifra', 'valoración', 'promesa', 'predicción', 'relleno'];
  const COMPROBADOS = ['es así', 'a medias', 'no es así'];
  const SER = () => (typeof module !== 'undefined' && module.exports ? require('./series.js') : (raiz.andalsoMotor || {}).series);
  const ENT = () => (typeof module !== 'undefined' && module.exports ? require('./entidades.js') : (raiz.andalsoMotor || {}).entidades);
  const seriesTexto = () => { const x = SER(); return x ? '\n' + x.instrucciones() : ''; };
  const fecha = d => (d ? new Date(d) : new Date()).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' });

  const REGLAS = hoy => `Eres el motor de «and also». Alguien te pasa algo que le ha llegado (un mensaje reenviado, un titular, un enlace, una captura, un trozo de artículo) para separar el grano de la paja: qué se sostiene, qué no, qué es opinión de alguien y qué no aporta nada. No repartes aprobados: separas, y la comprobación con fuentes es la garantía.

Hoy es ${fecha(hoy)}. Las fechas relativas («mañana», «el jueves», «en enero», «la semana que viene») son siempre las próximas a hoy. Castellano de España, frases cortas y claras.

REGLAS QUE NO SE ROMPEN
1. Cinco veredictos, y solo estos: «es así» (hay fuente que lo confirma), «a medias» (parte sí y parte no, o exagera un hecho real), «no es así» (las fuentes dicen lo contrario), «sin fuente» (nadie lo confirma ni lo niega), «dicho» (opinión, valoración o promesa de alguien: se dice quién).
2. Nunca inventes un dato, una fecha, una cifra, una cita ni un enlace. Cada url tiene que ser una página que has visto en esta búsqueda; si no la tienes, el veredicto es «sin fuente».
3. Las valoraciones («escándalo», «se están forrando», «mes negro») son «dicho», aunque suenen a hecho.
4. Coincidir en el tiempo no es causar. Una causa solo existe si una fuente la establece.
5. Los motivos de la gente no se comprueban: se citan como «dicho», con nombre.
6. Personas privadas: nunca su nombre, teléfono ni nada que las identifique. Las figuras públicas, sí.
7. Neutralidad política total: el mismo trato a todos los partidos y a todos los bandos.
8. Lo que siga abierto (en investigación, sin confirmar, pendiente de un dato oficial) nunca se da por cerrado.
9. No opinas.
10. Fuentes: busca primero la fuente original (el organismo: BOE, INE, Banco de España, el ministerio, el tribunal, el club, el comunicado) y la prensa de referencia; pon su nombre en la búsqueda («Banco de España euríbor noviembre», «INE IPC»). Comparadores, blogs, agregadores, vídeos, foros y redes no sirven como prueba principal. Para decir «no es así» hacen falta pruebas claras.
11. Criterio: provisional no es falso. Si una cifra o un anuncio es correcto pero falta el dato definitivo o la confirmación oficial, es «es así» (y lo dices en el porqué); si lo que llegó lo da por cerrado («confirmado», «ya es oficial») cuando aún no lo es, «a medias». «No es así» es SOLO cuando las fuentes dicen lo contrario. No seas puntilloso: si lo esencial es correcto, es «es así» aunque admita matices.
${seriesTexto()}
Responde SOLO con JSON válido entre <json> y </json>.`;

  const PIDE = largo => `Separa el grano de la paja de lo que ha llegado. En este orden:
1. «original»: ${largo ? 'el texto es LARGO: no lo copies entero; escribe solo sus 4 a 8 afirmaciones centrales, cada una copiada palabra por palabra, separadas por un espacio.' : 'el texto tal cual ha llegado (si es una captura, retecleado sin datos de personas privadas, horas ni interfaz; si es un enlace, su titular y lo que afirma).'}
2. «de_que_va»: qué es esto en dos frases: de qué va, quién lo dice y por qué importa.
3. «afirmaciones»: parte el original en 2 a 8 afirmaciones, primero las que más importan y las más dudosas. Para cada una:
   «texto»: el trozo copiado EXACTAMENTE del original (sin cambiar ni una coma).
   «clase»: hecho, cifra, valoración, promesa, predicción o relleno.
   «veredicto» y «porque»: la prueba concreta, en 20 palabras como mucho, que se entienda sola.
   «quien»: si es «dicho», quién lo dice.
   «fuentes»: las páginas de tu búsqueda que lo prueban (medio, url, fecha AAAA-MM-DD si la sabes). OBLIGATORIO en «es así», «a medias» y «no es así»: sin una url, ese veredicto se convierte en «sin fuente».
   «hecho»: si hay algo comprobado, un objeto (null si no hay nada comprobado) con:
     «enunciado»: la versión correcta en UNA frase que se entienda sola y con UN solo dato (su cifra, su fecha y su lugar; si hay dos datos, quédate con el principal) (si es «no es así», lo que sí es; si es «a medias», la parte que sí). Habla del mundo, no de lo que llegó: nunca «como dice el mensaje» ni comparaciones con él.
     «corto»: su nombre en 2 a 6 palabras, para un botón o un cartel («Euríbor de noviembre»).
     «pregunta»: la pregunta que contesta su dato, como la haría un profesor, sin decir la respuesta («¿En cuánto cerró el euríbor en noviembre de 2026?»).
     «cifra»: el dato principal tal como sale en el enunciado: {"valor": número, "hasta": número solo si es una horquilla, "unidad": "%"}; null si no tiene cifra.
     «fecha»: la fecha a la que se refiere el hecho (AAAA, AAAA-MM o AAAA-MM-DD); vacía si no la sabes.
     «lugar»: {"nombre","lat","lon"} si pasa en un sitio concreto; si no, null.
     «cambia»: true si es de lo que cambia con el tiempo (plantillas, fichajes, cargos, horarios, precios, carteleras).
     «vence»: AAAA-MM-DD, el día que habrá que volver a mirarlo si depende de algo que aún no ha pasado y tiene día fijado (una reunión, un dato definitivo, una votación); vacío si no. Un año suelto no es un día: «en 2027» no es «1 de enero».
     «pendiente»: solo si tiene «vence», el suceso que se espera, dicho como lo diría un editor, de 4 a 9 palabras y con su día («Qué decide el BCE el 17 de diciembre», «Cuándo sale el IPC definitivo»); si no, vacío.
     «serie»: el id de la serie oficial si es uno de esos indicadores; si no, vacío.
4. «estado»: en qué punto está lo principal: «etiqueta» (una de ${ESTADOS.map(e => '«' + e + '»').join(', ')}) y «explicacion» en una frase.
5. «also»: el hecho comprobado que más amplía lo que llegó: lo que también es verdad y no se cuenta, en UNA frase con UN solo dato que dé contexto (que hable del mundo, no de lo que llegó), con los mismos campos que «hecho» y sus fuentes.
6. «hilos»: 5 preguntas para seguir con ESTE asunto, como las escribiría un editor: cortas (de 3 a 9 palabras), bien formadas y que se puedan contestar con hechos comprobables («Desde cuándo sube», «Quién lo dijo de verdad», «Qué dice la norma»). Nunca qué hará o debería hacer un gobierno o un partido, ni juicios sobre ellos. Nunca las etiquetas del texto («el partido A», «el usuario»).
7. «apunta»: si a la persona le sirve apuntar algo suyo para seguirlo (en qué mes le revisan la hipoteca), la opción en 2 a 4 palabras que empiezan por «Apunta» («Apunta tu revisión»); si no, vacío.
Sé breve en todo: la respuesta tiene que caber entera.

<json>{"tipo":"mensaje reenviado|titular|artículo|publicación|captura|pregunta","original":"","de_que_va":"","afirmaciones":[{"texto":"","clase":"","veredicto":"","porque":"","quien":"","fuentes":[{"medio":"","url":"","fecha":""}],"hecho":{"enunciado":"","corto":"","pregunta":"","cifra":null,"fecha":"","lugar":null,"cambia":false,"vence":"","pendiente":"","serie":""}}],"estado":{"etiqueta":"","explicacion":""},"also":{"enunciado":"","corto":"","pregunta":"","cifra":null,"fecha":"","lugar":null,"cambia":false,"vence":"","pendiente":"","serie":"","fuentes":[{"medio":"","url":"","fecha":""}]},"hilos":["","","","",""],"apunta":""}</json>`;

  // ---------- utilidades (de ERA) ----------
  const limpia = s => (typeof s === 'string' ? s : '').replace(/\s+/g, ' ').trim();
  const verOK = v => VEREDICTOS.includes(limpia(v).toLowerCase()) ? limpia(v).toLowerCase() : 'sin fuente';
  const NO_FUENTE = /youtube\.|youtu\.be|tiktok\.|facebook\.|instagram\.|twitter\.|\/\/x\.com|t\.me\/|whatsapp|reddit\.|forocoches|threads\.net/i;
  const urlOK = u => { try { const x = new URL(String(u || '').trim()); return /^https?:$/.test(x.protocol) && !NO_FUENTE.test(x.href) ? x.href : ''; } catch (e) { return ''; } };
  const medioDe = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
  function sacarJSON(texto) {
    let t = String(texto || ''); const a = t.lastIndexOf('<json>'), b = t.lastIndexOf('</json>');
    if (a >= 0 && b > a) t = t.slice(a + 6, b); else { const i = t.indexOf('{'), j = t.lastIndexOf('}'); if (i >= 0 && j > i) t = t.slice(i, j + 1); }
    try { return JSON.parse(t); } catch (e) { const err = new Error('La respuesta ha llegado incompleta. Vuelve a probar.'); err.codigo = 'formato'; throw err; }
  }
  // busca un trozo dentro del original aunque cambien espacios, comillas, guiones o mayúsculas
  const nc = ch => /[«»“”„"'‘’]/.test(ch) ? '"' : /[–—−]/.test(ch) ? '-' : ch.toLowerCase();
  function localizar(orig, tx, desde) {
    if (!tx) return null; let i = orig.indexOf(tx, desde || 0);
    if (i >= 0) return [i, i + tx.length];
    let no = '', mapa = [];
    for (let k = 0; k < orig.length; k++) { const ch = orig[k]; if (/\s/.test(ch)) { if (no && no[no.length - 1] !== ' ') { no += ' '; mapa.push(k); } continue; } no += nc(ch); mapa.push(k); }
    const nt = tx.replace(/\s+/g, ' ').trim().split('').map(nc).join('');
    let d = 0; while (d < mapa.length && mapa[d] < (desde || 0)) d++;
    i = no.indexOf(nt, d); if (i < 0) return null;
    return [mapa[i], mapa[i + nt.length - 1] + 1];
  }
  const fuentesOK = l => { const vistas = new Set(); return (Array.isArray(l) ? l : []).map(f => ({ medio: limpia(f && (f.medio || f.t || f.fuente)), url: urlOK(f && (f.url || f.u)), fecha: /^\d{4}(-\d{2}(-\d{2})?)?$/.test(limpia(f && f.fecha)) ? limpia(f.fecha) : '' })).filter(f => f.url && !vistas.has(f.url) && vistas.add(f.url)).map(f => Object.assign(f, { medio: f.medio || medioDe(f.url), tipo: tipoFuente(f.url) })).slice(0, 6); };
  // el medio se cuenta por dominio registrable, no por servidor: as.com y en.as.com son el mismo diario
  const SLD = /^(com|co|org|net|gob|gov|edu|ac|nom|info)$/;
  const dominioDe = u => { const h = medioDe(u); if (!h || /^\d+(\.\d+){3}$/.test(h)) return h; const p = h.split('.'); return p.length > 2 && SLD.test(p[p.length - 2]) && p[p.length - 1].length === 2 ? p.slice(-3).join('.') : p.slice(-2).join('.'); };
  const mediosDistintos = fs => new Set(fs.map(f => dominioDe(f.url))).size;
  // ---------- separar también las fuentes: oficial, de referencia u otra ----------
  // Referencia: lista amplia y equilibrada (todas las líneas editoriales), agencias, verificadores y prensa especializada seria.
  const OFICIAL = ['esmadrid.com', 'cervantesvirtual.com', 'ecb.europa.eu', 'gob.es', 'boe.es', 'ine.es', 'bde.es', 'seg-social.es', 'poderjudicial.es', 'congreso.es', 'senado.es', 'lamoncloa.gob.es', 'aemet.es', 'cnmc.es', 'cis.es', 'csic.es', 'isciii.es', 'sepe.es', 'dgt.es', 'agenciatributaria.es', 'europa.eu', 'who.int', 'un.org', 'imf.org', 'oecd.org', 'worldbank.org', 'madrid.es', 'comunidad.madrid', 'gencat.cat', 'bcn.cat', 'juntadeandalucia.es', 'xunta.gal', 'euskadi.eus', 'gva.es', 'fifa.com', 'uefa.com', 'rfef.es', 'laliga.com', 'olympics.com', 'esa.int', 'gov.uk', 'gouv.fr'];
  const REFERENCIA = ['elpais.com', 'elmundo.es', 'abc.es', 'lavanguardia.com', 'elconfidencial.com', 'eldiario.es', 'larazon.es', 'publico.es', 'elperiodico.com', '20minutos.es', 'elespanol.com', 'vozpopuli.com', 'theobjective.com', 'infolibre.es', 'efe.com', 'europapress.es', 'rtve.es', 'cadenaser.com', 'cope.es', 'ondacero.es', 'lasexta.com', 'antena3.com', 'telecinco.es', 'expansion.com', 'eleconomista.es', 'lavozdegalicia.es', 'elcorreo.com', 'diariovasco.com', 'heraldo.es', 'levante-emv.com', 'lasprovincias.es', 'ideal.es', 'diariodesevilla.es', 'lanuevaespana.es', 'elnortedecastilla.es', 'diariodenavarra.es', 'ara.cat', 'elnacional.cat', 'vilaweb.cat', 'naciodigital.cat', 'eitb.eus', 'ccma.cat', '3cat.cat', 'newtral.es', 'maldita.es', 'verificat.cat', 'chequeado.com', 'fullfact.org', 'politifact.com', 'reuters.com', 'apnews.com', 'afp.com', 'bbc.com', 'bbc.co.uk', 'theguardian.com', 'nytimes.com', 'washingtonpost.com', 'ft.com', 'economist.com', 'bloomberg.com', 'wsj.com', 'lemonde.fr', 'spiegel.de', 'as.com', 'marca.com', 'mundodeportivo.com', 'sport.es', 'relevo.com', 'idealista.com', 'agenciasinc.es', 'nature.com', 'science.org', 'thelancet.com', 'nejm.org', 'bmj.com', 'noticias.juridicas.com', 'wikipedia.org'];
  // Webs propias (un club, una película, una editorial): fuente primaria SOLO de lo que dicen de sí mismas.
  // Con un hecho que no habla de ellas cuentan como «otra». Además, cualquier web cuyo nombre sale en el hecho
  // («realmadrid» en «El Real Madrid anunció…») cuenta como propia de ese hecho.
  const PROPIAS = { 'realmadrid.com': ['real madrid'], 'atleticodemadrid.com': ['atletico de madrid', 'atletico'], 'fcbarcelona.es': ['barcelona', 'barca'], 'fcbarcelona.com': ['barcelona', 'barca'], 'comofootball.com': ['como'], 'perfectdays-movie.jp': ['perfect days'], 'wimwenders.com': ['wenders'], 'elcorteingles.es': ['corte ingles', 'cortylandia'] };
  const es = (host, l) => l.some(d => host === d || host.endsWith('.' + d));
  const plano = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function propiaDe(u, sobre) {
    if (!sobre) return false; const h = medioDe(u), t = plano(sobre), junto = t.replace(/[^a-z0-9]/g, '');
    const k = Object.keys(PROPIAS).find(d => h === d || h.endsWith('.' + d));
    if (k) return PROPIAS[k].some(n => new RegExp('\\b' + n + '\\b').test(t));
    // solo la tabla PROPIAS: adivinar por el nombre del dominio daba por oficial, por ejemplo, euribor.com.es en un texto sobre el euríbor
    return false;
  }
  const tipoFuente = (u, sobre) => { const h = medioDe(u); return !h ? 'otra' : es(h, OFICIAL) || propiaDe(u, sobre) || /\.gov$|\.gob\.[a-z]{2}$/.test(h) ? 'oficial' : es(h, REFERENCIA) || /\.edu$|\.ac\.uk$|^(www\.)?(u[a-z]{1,5}|uc3m|upm|upv|ucm|uam|uab|ub|uv|usal|unav|uned)\.(es|edu)$/.test(h) ? 'referencia' : 'otra'; };
  // confirmado: un organismo oficial, o dos medios de referencia distintos.
  // Fase 4 (arreglo 3 de marca): el estado y el recuento no usan la misma palabra. Lo que no está confirmado es «sin confirmar»
  // (antes «una fuente», que chocaba con «2 fuentes» al lado); «fuentes menores» solo si hay más de una, de medios distintos, y ninguna es buena.
  const estadoFuentes = (fs, sobre) => { fs = (fs || []).filter(f => f && f.url); const buenas = new Set(fs.filter(f => tipoFuente(f.url, sobre) !== 'otra').map(f => dominioDe(f.url))); return fs.some(f => tipoFuente(f.url, sobre) === 'oficial') || buenas.size >= 2 ? 'confirmado' : !buenas.size && mediosDistintos(fs) >= 2 ? 'fuentes menores' : 'sin confirmar'; };
  // el estado de un hecho, con la comprobación de su cifra: verificada === false nunca deja «confirmado» (contrato § 2.2)
  const estadoHecho = h => { const fs = (h && h.fuentes) || [], e = estadoFuentes(fs, h && h.enunciado); return e === 'confirmado' && h && h.verificada === false ? 'sin confirmar' : e; };
  const ESTADOS_HECHO = ['confirmado', 'sin confirmar', 'fuentes menores', 'en disputa', 'superado'];
  // lo guardado antes de la fase 4 dice «una fuente»: se lee como «sin confirmar»
  const estadoNorm = e => (e === 'una fuente' ? 'sin confirmar' : e);
  // el recuento, aparte del estado: «1 fuente», «2 fuentes», «2 fuentes (mismo origen)», «3 fuentes de 2 medios»
  function recuento(fs) {
    const l = (Array.isArray(fs) ? fs : []).filter(f => f && f.url), n = l.length, m = mediosDistintos(l);
    const buenas = new Set(l.filter(f => (f.tipo || tipoFuente(f.url)) !== 'otra').map(f => dominioDe(f.url))).size;
    return { n, medios: m, buenas, texto: !n ? 'sin fuentes' : n === 1 ? '1 fuente' : m === 1 ? `${n} fuentes (mismo origen)` : m < n ? `${n} fuentes de ${m} medios` : `${n} fuentes` };
  }
  // la línea de estado de un hecho, igual en todas las pantallas: «sin confirmar · 2 fuentes (mismo origen)»
  const lineaEstado = h => `${estadoNorm(h && h.estado) || 'sin confirmar'} · ${recuento(h && h.fuentes).texto}`;
  // quién lo dice: una voz «con nombre» solo si lo tiene. «Autor anónimo del mensaje de WhatsApp» o «el autor de la columna» no son un nombre:
  // la voz queda sin firma (quien: ''). Arreglo 3 de marca: «2 voces con nombre» no puede contar a un anónimo.
  const ANONIMO = /\b(anonim[oa]s?|sin firma|sin firmar|desconocid[oa]s?|no identificad[oa]s?|sin identificar)\b/;
  const GENERICO = /^(el |la |los |las |un |una |unos |unas )?(autor|autora|autores|remitente|usuari[oa]s?|internautas?|lector(a|es)?|vecin[oa]s?|alguien|gente|mensaje|texto|columna|columnista|tuitero|tuitera|perfil|cuenta|grupo|cadena)\b/;
  const PLATAFORMA = /^(WhatsApp|Telegram|X|Twitter|Facebook|Instagram|TikTok|YouTube|Internet|Google)$/;
  function quienDe(q) {
    const t = limpia(q).replace(/^[«"“]+|[»"”]+$/g, '').trim(); if (!t) return '';
    const p = sinAcentos(t);
    if (ANONIMO.test(p)) return '';
    if (GENERICO.test(p) && !t.split(/\s+/).slice(1).some(w => /^[A-ZÁÉÍÓÚÑ]/.test(w) && !PLATAFORMA.test(w.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g, '')))) return '';
    return t;
  }
  // los dominios en los que se busca: oficiales, de referencia y las webs propias
  const FIABLES = () => OFICIAL.concat(REFERENCIA, Object.keys(PROPIAS));
  // vuelve a poner el tipo de cada fuente sabiendo de qué habla el hecho
  const tipaFuentes = (fs, sobre) => (fs || []).map(f => Object.assign({}, f, { tipo: tipoFuente(f.url, sobre) }));

  // ---------- los datos de un hecho (contrato § 2.2): corto, cifra, fecha, lugar, cambia, vence y huella ----------
  const numero = v => { if (typeof v === 'number') return isFinite(v) ? v : null; const t = limpia(String(v == null ? '' : v)).replace(/\s/g, ''); if (!/^-?\d+([.,]\d+)*$/.test(t)) return null; const n = /^\d{1,3}(\.\d{3})+$/.test(t) ? +t.replace(/\./g, '') : +t.replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.'); return isFinite(n) ? n : null; };
  // todos los números de un texto, años incluidos (para saber si la cifra que da la IA está de verdad en el enunciado)
  const numerosDe = s => (sinAcentos(s).match(/\d+(?:[.,]\d+)*/g) || []).map(numero).filter(n => n !== null);
  const MESES_ES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const fechaOK = f => { const m = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(limpia(f)); return m && (!m[2] || (+m[2] >= 1 && +m[2] <= 12)) && (!m[3] || (+m[3] >= 1 && +m[3] <= 31)) ? m[0] : ''; };
  const hoyISO = hoy => (hoy ? new Date(hoy) : new Date()).toISOString().slice(0, 10);
  const unidadNorm = u => sinAcentos(u).replace(/\s+/g, '').replace(/porciento/g, '%').replace(/^(euros?|eur)/, '€').replace(/puntosbasicos/, 'pb');
  // firma corta y estable (FNV-1a de 32 bits), igual en el navegador y en Node
  const firma = s => { let h = 0x811c9dc5; const t = String(s || ''); for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); };
  // huella de un hecho: la misma cifra, con la misma unidad y del mismo mes, es el mismo dato aunque se cuente con otras palabras;
  // sin cifra o sin fecha, la firma de sus palabras
  function huellaHecho(enunciado, cifra, fecha) {
    const f = fechaOK(fecha);
    if (cifra && typeof cifra.valor === 'number' && f.length >= 7) return 'c:' + cifra.valor + (cifra.hasta != null ? '-' + cifra.hasta : '') + unidadNorm(cifra.unidad) + '@' + f.slice(0, 7);
    return 'p:' + firma([...palabras(enunciado)].sort().join(' ') + '|' + numerosDe(enunciado).join(',') + '|' + f);
  }
  // huella de una entrada: la url sin adornos, o el texto normalizado
  function huellaEntrada(c) {
    c = c || {}; const t = limpia(c.texto), u = c.url || (/^\s*https?:\/\/\S+\s*$/.test(t) ? t : '');
    if (u) { try { const x = new URL(u.trim()); x.hash = ''; [...x.searchParams.keys()].filter(k => /^(utm_|fbclid|gclid|igshid|ref$|s$)/.test(k)).forEach(k => x.searchParams.delete(k)); return 'u:' + firma(x.hostname.replace(/^www\./, '') + x.pathname.replace(/\/$/, '') + x.search); } catch (e) { } }
    if (c.imagen && c.imagen.datos) return 'i:' + firma(c.imagen.datos.slice(0, 4000) + c.imagen.datos.length);
    return 't:' + firma(sinAcentos(t).replace(/[^a-z0-9ñ%€]+/g, ' ').trim());
  }
  function datosHecho(x, o) {
    o = o || {}; const d = x && typeof x === 'object' ? x : {};
    const enunciado = limpia(typeof x === 'string' ? x : d.enunciado);
    const nums = numerosDe(enunciado), esta = v => v !== null && nums.some(n => Math.abs(n - v) < 1e-9);
    let corto = limpia(d.corto).replace(/[«»"“”.]+/g, '').trim(); const w = corto.split(' ').filter(Boolean); if (w.length > 6) corto = w.slice(0, 6).join(' ');
    let cifra = null; const c = d.cifra;
    if (c && typeof c === 'object') { const v = numero(c.valor), h = numero(c.hasta); if (esta(v)) { cifra = { valor: v, unidad: limpia(c.unidad).slice(0, 24) }; if (esta(h) && h > v) cifra.hasta = h; } } // la cifra tiene que estar en el enunciado: si no, no hay cifra
    const fecha = fechaOK(d.fecha);
    const l = d.lugar, lat = l && numero(l.lat), lon = l && numero(l.lon);
    const lugar = l && limpia(l.nombre) && lat !== null && lon !== null && Math.abs(lat) <= 90 && Math.abs(lon) <= 180 && !(lat === 0 && lon === 0) ? { nombre: limpia(l.nombre), lat, lon } : null;
    const v = fechaOK(d.vence);
    // lo pendiente es un día futuro y fijado: una fecha pasada no vale, y un año suelto convertido en «1 de enero» o «31 de diciembre» tampoco
    const diaDicho = x => { const m = MESES_ES[+x.slice(5, 7) - 1], dd = +x.slice(8, 10), t = sinAcentos(enunciado); return new RegExp('\\b' + dd + '(º|o)?\\s+de\\s+' + m).test(t) || t.includes(x) || (dd === 1 && new RegExp('primero de ' + m).test(t)); };
    const vence = v.length === 10 && v >= hoyISO(o.hoy) && (!/-(01-01|12-31)$/.test(v) || diaDicho(v)) ? v : '';
    let pendiente = vence ? limpia(d.pendiente).replace(/^¿|\?$/g, '').replace(/[.]$/, '') : '';
    if (pendiente && (pendiente.split(' ').length > 11 || pendiente.length > 80)) pendiente = '';
    const r = { enunciado, corto, cifra, fecha, lugar, cambia: d.cambia === true || d.cambia === 'true', vence, pendiente };
    r.pregunta = preguntaDe(r, d.pregunta); // fase 4: la pregunta del repaso (la de la IA si vale; si no, con reglas; o vacía)
    const ser = SER(), sx = ser ? ser.deHecho({ enunciado, corto, cifra, serie: d.serie }) : null;
    r.serie = sx ? sx.id : '';
    r.huella = huellaHecho(enunciado, cifra, fecha);
    return r;
  }
  // ---------- la pregunta de un hecho (fase 4, arreglo 10 de marca): para el repaso y «Ponte a prueba» ----------
  // Sale del enunciado, no del «corto»: «¿En cuánto cerró el euríbor en noviembre de 2026?», no «¿Qué cifra va con Euríbor de noviembre?».
  // La IA la escribe con el hecho, sin coste aparte; si no la trae o no vale, se saca con reglas. Si las reglas no la sacan bien,
  // se queda vacía: mejor ninguna que una de plantilla. Nunca lleva la respuesta dentro.
  const VERBO_P = new Set(('es son era eran fue fueron sera seran esta estan estaba estaban estuvo ha han habia hubo hay tiene tienen tenia tuvo tuvieron tendra tendran '
    + 'cuesta cuestan costaba costo costara sube suben subia subio subieron subira subiran subiria subirian baja bajan bajo bajaron bajara cae caen cayo cayeron '
    + 'crece crecen crecio crecieron cierra cierran cerro cerraron alcanza alcanzan alcanzo alcanzaron supera superan supero superaron marca marco registra registro '
    + 'registraron situa situo situan situaron queda quedo quedan quedaron llega llego llegan llegaron gana gano ganaron pierde perdio paga pagan pago pagara cobra cobran '
    + 'cobro recibe reciben recibio mide dura duro pesa vale valia mantiene mantuvo aumenta aumento aumentaron aumentara disminuye disminuyo repunta repunto escala escalo '
    + 'ronda rondan rondo rondaba asciende ascendio ascienden suma sumo nacio murio publico publica publican promulgo aprobo aprueba firmo firma fundo construyo inauguro '
    + 'abre abrio abren abrieron celebra celebro juega jugo jugara decide decidio ocupa ocupo pasa paso pasaria pasara funciona funcionan recorre enciende encienden '
    + 'traslado trasladaron anulo pronuncio volvio vuelve anuncio anuncia puede pueden podra').split(' '));
  // los verbos con los que «¿Cuánto…?» tiene sentido (sube, cuesta, cerró en…); con otros (asigna, descuenta) no se pregunta
  const MEDIDA = new Set(('es son era eran fue fueron sera seran esta estan estaba estuvo tiene tienen tuvo tuvieron tendra cuesta cuestan costaba costo costara sube suben subia '
    + 'subio subieron subira subiran subiria subirian baja bajan bajo bajaron bajara cae caen cayo cayeron crece crecen crecio crecieron cierra cierran cerro cerraron alcanza '
    + 'alcanzan alcanzo alcanzaron supera superan supero marca marco registra registro situa situo queda quedo pasa paso pasaria pasara ronda rondan rondo rondaba asciende '
    + 'ascendio ascienden suma sumo aumenta aumento aumentara disminuye disminuyo gana gano pierde perdio paga pagan pago cobra cobran recibe reciben mide dura duro pesa vale '
    + 'repunta repunto escala escalo llega llego').split(' '));
  const DET = new Set('el la los las un una unos unas'.split(' '));
  const PREP_INICIO = /^(para|en|desde|durante|tras|con|segun|a|al|hasta|entre|ante)$/;
  const MES_RX = 'enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre';
  const esVerbo = w => { const x = sinAcentos(w).replace(/[^a-zñ]/g, ''); return VERBO_P.has(x) || (/ó$/i.test(w) && w.length >= 4) || /(aron|ieron|arán|erán|irán)$/i.test(w); };
  const minus1 = t => { const m = /^(\S+)(.*)$/s.exec(t || ''); if (!m) return t; const w = sinAcentos(m[1]); return DET.has(w) || PREP_INICIO.test(w) || /^(mas|menos|cada|casi|unos?)$/.test(w) ? m[1].toLowerCase() + m[2] : t; };
  const arma = partes => { const t = partes.map(limpia).filter(Boolean).join(' ').replace(/\s+([,?])/g, '$1').replace(/,\s*$/, ''); return t ? '¿' + t.charAt(0).toUpperCase() + t.slice(1) + '?' : ''; };
  // sujeto y verbo de una frase: el primer verbo; lo que va delante es el sujeto (sin la circunstancia del principio, que se lleva al final)
  function partesFrase(texto) {
    const ws = limpia(texto).replace(/,\s*$/, '').split(' ').filter(Boolean);
    const vi = ws.findIndex((w, i) => esVerbo(w) && !(i > 0 && /^(de|del|que)$/i.test(ws[i - 1]) && !/^se$/i.test(w)));
    if (vi < 0) return null;
    let vs = vi; while (vs > 0 && /^(se|ya)$/i.test(ws[vs - 1])) vs--;
    if (vs > 0 && /^no$/i.test(ws[vs - 1])) return null; // «no se ha disparado»: no se pregunta en negativo
    let suj = ws.slice(0, vs), lead = [];
    if (suj.length && PREP_INICIO.test(sinAcentos(suj[0]))) { const k = suj.findIndex((w, i) => i >= 2 && DET.has(sinAcentos(w)) && !/^(de|del|a|al|en|con|para)$/i.test(suj[i - 1])); if (k < 0) return null; lead = suj.slice(0, k); suj = suj.slice(k); }
    return { verbo: ws.slice(vs, vi + 1).join(' ').toLowerCase(), raiz: sinAcentos(ws[vi]).replace(/[^a-zñ]/g, ''), sujeto: suj.join(' '), lead: lead.join(' '), resto: ws.slice(vi + 1) };
  }
  const INTERROGA = [[/^hasta (el|la|los|las)$|^hasta$/, 'Hasta cuánto'], [/^en (el|la|un|una)$|^en$/, 'En cuánto'], [/^a (un|unos|una|unas)$|^al$|^a$/, 'A cuánto'], [/^de (un|unos|una|unas)$|^del$|^de$/, 'De cuánto'], [/^entre (el|los|un|unos)$|^entre$|^(un|una|unos|unas|el|la|los|las)$|^$/, 'Cuánto']];
  function preguntaCifra(en, c) {
    const nums = []; let m; const rx = /\d+(?:[.,]\d+)*/g; while ((m = rx.exec(en))) nums.push({ v: numero(m[0]), ini: m.index, fin: m.index + m[0].length });
    const a = nums.find(x => x.v !== null && Math.abs(x.v - c.valor) < 1e-9); if (!a) return '';
    const b = c.hasta != null ? nums.find(x => x.ini > a.ini && x.v !== null && Math.abs(x.v - c.hasta) < 1e-9) : null;
    let pre = en.slice(0, a.ini); const fin = b ? b.fin : a.fin;
    if ((pre.match(/\(/g) || []).length !== (pre.match(/\)/g) || []).length || /[«"“]/.test(pre) && (pre.match(/[«"“]/g) || []).length !== (pre.match(/[»"”]/g) || []).length) return '';
    pre = pre.replace(/[+−-]\s*$/, '');
    const cl = pre.split(/[;:]\s*|,\s+(?:y\s+|e\s+|pero\s+)?/); const ult = cl.pop();
    const p = partesFrase(ult); if (!p || !MEDIDA.has(p.raiz)) return '';
    let lead = p.lead;
    if (!lead && cl.length && PREP_INICIO.test(sinAcentos(limpia(cl[0]).split(' ')[0])) && !partesFrase(cl[0])) lead = limpia(cl[0]);
    const rs = p.resto.map(w => sinAcentos(w));
    let interroga = '', corte = rs.length;
    for (let k = Math.min(2, rs.length); k >= 0; k--) { const cola = rs.slice(rs.length - k).join(' '), x = INTERROGA.find(([r]) => r.test(cola)); if (x) { interroga = x[1]; corte = rs.length - k; break; } }
    if (!interroga) return '';
    let comp = p.resto.slice(0, corte).join(' ');
    if (comp.split(' ').filter(Boolean).length > 6 || /\d/.test(comp.replace(/\b(1[5-9]|20)\d\d\b/g, ''))) return ''; // «pasaría de 3.359,6 a…»: otra cifra en medio confunde
    if (new RegExp('^(' + MES_RX + ')\\b', 'i').test(comp)) comp = 'en ' + comp;
    // lo que sigue a la cifra: su unidad y, si es un cuándo o un dónde corto, se queda
    const tras = en.slice(fin), uni = /^\s*(%|por ciento|€(?:\/\w+)?|euros?|puntos(?: básicos| porcentuales)?|[a-záéíóúñ]+)/i.exec(tras);
    const unidad = uni ? uni[1] : '', cola = (uni ? tras.slice(uni[0].length) : tras).split(/[,;.(]|\s+(?:y|que|lo que|según)\s+/)[0].trim();
    const despues = /^(al (mes|año)\s+)?(en|durante|desde|hasta|a lo largo)\b/i.test(cola) && cola.split(' ').length <= 8 ? cola.replace(/^al (mes|año)\s+/i, '') : '';
    // «308 diputados»: ¿Cuántos diputados…?
    if (interroga === 'Cuánto' && /^[a-záéíóúñ]+s$/i.test(unidad) && !/^(euros|puntos)$/i.test(unidad)) interroga = (/as$/i.test(unidad) ? 'Cuántas ' : 'Cuántos ') + unidad.toLowerCase();
    return arma([interroga, p.verbo, minus1(p.sujeto), comp, minus1(lead), despues]);
  }
  const FECHA_RX = new RegExp('\\b(?:(hasta|desde)\\s+)?(?:(?:el\\s+)?(?:\\d{1,2}|primero)\\s+de\\s+(?:' + MES_RX + ')(?:\\s+de(?:l año)?\\s+\\d{4})?|(?:en\\s+)?(?:' + MES_RX + ')\\s+de\\s+\\d{4}|en\\s+(?:el\\s+año\\s+)?\\d{4})\\b', 'i');
  function preguntaFecha(en) {
    const m = FECHA_RX.exec(en); if (!m) return '';
    const antes = en.slice(0, m.index).trim(), tras = en.slice(m.index + m[0].length);
    if (/\b(del?|al|y|entre|a)\s*$/i.test(antes) || /\d\s*$/.test(antes)) return '';
    const despues = tras.split(/[;,.(]|\s+y\s+/)[0].trim();
    const p = partesFrase((antes + ' ' + despues).trim()); if (!p) return '';
    const interroga = m[1] ? m[1].charAt(0).toUpperCase() + m[1].slice(1).toLowerCase() + ' cuándo' : 'Cuándo';
    return arma([interroga, p.verbo, minus1(p.sujeto.replace(/,\s*$/, '')), p.resto.join(' '), minus1(p.lead)]);
  }
  // ¿vale como pregunta de repaso? Con signos, de 3 a 24 palabras, sin la respuesta dentro, del mismo asunto que el enunciado
  function preguntaOK(q, h) {
    const t = limpia(q); h = h || {};
    if (!/^¿[^¿?]+\?$/.test(t)) return false;
    const n = t.split(' ').length; if (n < 3 || n > 24) return false;
    if ((t.match(/\(/g) || []).length !== (t.match(/\)/g) || []).length || (t.match(/«/g) || []).length !== (t.match(/»/g) || []).length) return false;
    if (/\bsegun\b|partido [ab]\b|\bH\d+\b/i.test(sinAcentos(t))) return false;
    const nums = numerosDe(t), c = h.cifra;
    if (c && [c.valor, c.hasta].some(v => typeof v === 'number' && nums.some(x => Math.abs(x - v) < 1e-9))) return false;
    if (!c && /^\d{4}/.test(h.fecha || '') && nums.includes(+String(h.fecha).slice(0, 4))) return false;
    const P = palabras(h.enunciado || ''); return !P.size || [...palabras(t)].some(w => P.has(w));
  }
  function preguntaDe(h, propuesta) {
    h = h || {}; const en = limpia(h.enunciado); if (!en) return '';
    let q = limpia(propuesta).replace(/^¿?\s*/, '¿').replace(/\s*\??$/, '?');
    if (propuesta && preguntaOK(q, h)) return q;
    const c = h.cifra && typeof h.cifra.valor === 'number' ? h.cifra : null;
    const anyo = c && Number.isInteger(c.valor) && c.valor >= 1000 && c.valor <= 2100 && (!c.unidad || /^años?$/i.test(c.unidad)) && c.hasta == null;
    q = c && !anyo ? preguntaCifra(en, c) : preguntaFecha(en);
    return q && preguntaOK(q, anyo ? Object.assign({}, h, { cifra: null, fecha: String(c.valor) }) : h) ? q : '';
  }

  // precio por millón de fichas del modelo que corre de verdad. El motor pide por su nombre (claude-haiku-5-5, claude-sonnet-5-5), pero
  // AWS ha denegado los 5.5 para esta cuenta (caso cerrado el 03-12-2026): el intermediario los sirve con Haiku 4.5 y Sonnet 4.6 en Bedrock
  // y devuelve el modelo real en «modelo_bedrock». El coste se calcula con ese.
  const PRECIOS = { 'claude-haiku-4-5': [1, 5], 'claude-sonnet-4-6': [3, 15] };
  const REAL = { 'claude-haiku-5-5': 'claude-haiku-4-5', 'claude-sonnet-5-5': 'claude-sonnet-4-6' };
  const modeloReal = (r, modelo) => { const b = String((r && r.modelo_bedrock) || ''); if (/haiku/i.test(b)) return 'claude-haiku-4-5'; if (/sonnet/i.test(b)) return 'claude-sonnet-4-6'; const m = String(modelo || (r && r.model) || ''); return REAL[m] || (/haiku/i.test(m) ? 'claude-haiku-4-5' : 'claude-sonnet-4-6'); };
  const usdDe = (r, modelo) => { const p = PRECIOS[modeloReal(r, modelo)], u = (r && r.usage) || {}; return Math.round(((u.input_tokens || 0) * p[0] + (u.output_tokens || 0) * p[1]) / 1e3) / 1e3; };

  // ---------- lo que llega ----------
  function contenido(entrada, leido) {
    const c = [], de = entrada.de ? `\nLe llega por: ${limpia(entrada.de)}.` : '';
    if (entrada.imagen) {
      c.push({ type: 'image', source: { type: 'base64', media_type: entrada.imagen.tipo, data: entrada.imagen.datos } });
      c.push({ type: 'text', text: 'Esto es una captura que le ha llegado a la persona. Retecléala: solo el texto del mensaje o de la noticia, sin nombres de personas privadas, teléfonos, horas de chat ni interfaz.' + (entrada.texto ? '\nComentario de quien la comparte: «' + entrada.texto + '»' : '') + de });
    } else if (leido && (leido.texto || leido.titulo)) {
      const corto = String(leido.texto || '').length < 400;
      c.push({ type: 'text', text: (corto ? 'OJO: del enlace solo se ha podido leer el titular y la entradilla (puede tener muro de pago). Separa eso.\n' : '') + 'Las afirmaciones salen SOLO de lo que dice el enlace (titular, entradilla y texto que te paso), copiadas tal cual: usa tu búsqueda para comprobarlas, no para añadir otras.\n' + `Esto es un enlace que le ha llegado: ${leido.url}\nMedio: ${leido.sitio || medioDe(leido.url)}\nTitular: «${leido.titulo}»\nTexto del artículo (puede venir incompleto):\n«${String(leido.texto || leido.desc || '').slice(0, 7000)}»` + (entrada.texto && !/^https?:\/\/\S+$/.test(entrada.texto.trim()) ? `\nLo que acompañaba al enlace: «${entrada.texto}»` : '') + de });
    } else {
      c.push({ type: 'text', text: 'Esto es lo que le ha llegado a la persona (texto reenviado, titular, enlace o trozo de artículo):\n«' + entrada.texto + '»' + (/https?:\/\//.test(entrada.texto || '') ? '\nSi es un enlace que no puedes abrir, busca esa noticia y trabaja con su titular y lo que afirma.' : '') + de });
    }
    return c;
  }
  const textoDe = r => (r && r.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
  const busquedasDe = r => (r && r.usage && r.usage.server_tool_use && r.usage.server_tool_use.web_search_requests) || 0;

  // ---------- separar ----------
  function normaliza(j, entrada, base, o) {
    o = o || {};
    let original = limpia(j.original) || limpia(entrada.texto);
    let brutas = (Array.isArray(j.afirmaciones) ? j.afirmaciones : []).map(a => Object.assign({}, a, { texto: limpia(a && a.texto) })).filter(a => a.texto);
    if (!brutas.length) { const e = new Error('No he podido separar las afirmaciones. Vuelve a probar.'); e.codigo = 'formato'; throw e; }
    if (base) { // un enlace: lo que te llegó es el artículo (su titular y los párrafos que tienen algo marcado), y las afirmaciones tienen que estar en él
      const parr = String(base).split('\n').map(limpia).filter(Boolean), estan = a => parr.some(p => localizar(p, a.texto, 0));
      const dentro = brutas.filter(estan); if (dentro.length) brutas = dentro;
      original = parr.filter((p, k) => k === 0 || brutas.some(a => localizar(p, a.texto, 0))).join('\n');
    }
    if (!brutas.some(a => localizar(original, a.texto, 0))) original = brutas.map(a => a.texto).join(' '); // si nada cuadra, el original son las afirmaciones
    let pos = 0;
    let afirmaciones = brutas.map((a, i) => {
      const clase = CLASES.includes(limpia(a.clase).toLowerCase()) ? limpia(a.clase).toLowerCase() : 'hecho';
      let veredicto = verOK(a.veredicto), nota = '';
      const fuentes = fuentesOK(a.fuentes);
      if (clase === 'valoración' && veredicto !== 'dicho' && veredicto !== 'no es así') { veredicto = 'dicho'; nota = 'Es una valoración: va como «dicho».'; } // regla 3 de ERA
      if (COMPROBADOS.includes(veredicto) && !fuentes.length) { nota = 'Ha llegado sin fuente que lo respalde: pasa a «sin fuente».'; veredicto = 'sin fuente'; } // regla 2 de ERA, comprobada aquí
      if (COMPROBADOS.includes(veredicto) && fuentes.length && fuentes.every(f => f.tipo === 'otra')) nota = nota || 'Solo fuentes menores: tómatelo con cautela.';
      const p = localizar(original, a.texto, pos) || localizar(original, a.texto, 0); if (p && p[0] >= pos) pos = p[1];
      const dh = COMPROBADOS.includes(veredicto) ? datosHecho(a.hecho, o) : null;
      return { id: 'a' + (i + 1), texto: a.texto, pos: p, literal: !!p, clase, veredicto, porque: limpia(a.porque), quien: veredicto === 'dicho' ? quienDe(a.quien) : '', fuentes, hecho: dh ? dh.enunciado : '', datos: dh, nota };
    });
    // un trozo que está dentro de otro (con otro veredicto) confunde: se queda el más largo
    const dentro = (a, b) => a !== b && a.texto.length < b.texto.length && ((a.pos && b.pos && a.pos[0] >= b.pos[0] && a.pos[1] <= b.pos[1]) || (!a.pos && sinAcentos(b.texto).includes(sinAcentos(a.texto))));
    afirmaciones = afirmaciones.filter(a => !afirmaciones.some(b => dentro(a, b)));
    // el grano: un hecho limpio por cada afirmación comprobada (si dos dicen lo mismo, uno solo)
    const hechos = [];
    afirmaciones.filter(a => a.hecho && a.fuentes.length).forEach(a => {
      const igual = hechos.find(h => parecido(h.enunciado, a.hecho) >= .8);
      if (igual) { igual.de.push(a.id); a.fuentes.forEach(f => { if (!igual.fuentes.some(x => x.url === f.url)) igual.fuentes.push(f); }); return; }
      hechos.push(Object.assign({ id: 'h' + (hechos.length + 1) }, a.datos, { enunciado: a.hecho, fuentes: a.fuentes.slice(), de: [a.id], corrige: a.veredicto === 'no es así' ? a.id : '', also: false }));
    });
    afirmaciones.forEach(a => { delete a.datos; });
    const al = j.also || {}, fAlso = fuentesOK(al.fuentes), dAlso = datosHecho(typeof al.hecho === 'string' && !al.enunciado ? Object.assign({}, al, { enunciado: al.hecho }) : (al.hecho && typeof al.hecho === 'object' ? al.hecho : al), o);
    // el also no puede ser de otra entidad que se llama parecido (11c: el Athletic no es el Atlético)
    const EN = ENT(), ctxE = EN ? EN.contexto(original + ' ' + limpia(entrada.texto), '', o.hoy) : null, alsoOK = !ctxE || !ctxE.ents.length || EN.comprueba(dAlso, ctxE).ok;
    if (dAlso.enunciado && fAlso.length && alsoOK) hechos.push(Object.assign({ id: 'h' + (hechos.length + 1) }, dAlso, { fuentes: fAlso, de: [], corrige: '', also: true }));
    hechos.forEach(h => { h.fuentes = tipaFuentes(h.fuentes, h.enunciado); h.estado = estadoHecho(h); });
    const e = j.estado || {};
    return {
      tipo: limpia(j.tipo) || (entrada.imagen ? 'captura' : entrada.url ? 'artículo' : 'mensaje reenviado'),
      original, de_que_va: limpia(j.de_que_va),
      estado: ESTADOS.includes(limpia(e.etiqueta).toLowerCase()) ? { etiqueta: limpia(e.etiqueta).toLowerCase(), explicacion: limpia(e.explicacion) } : null,
      afirmaciones,
      grano: hechos,
      dicho: afirmaciones.filter(a => a.veredicto === 'dicho').map(a => ({ id: a.id, texto: a.texto, quien: a.quien, porque: a.porque })),
      paja: afirmaciones.filter(a => a.veredicto === 'no es así' || a.veredicto === 'sin fuente' || a.veredicto === 'a medias' || a.clase === 'relleno').map(a => ({ id: a.id, texto: a.texto, veredicto: a.veredicto, por: a.porque || a.nota })),
      hilos: (Array.isArray(j.hilos) ? j.hilos : []).map(limpia).filter(q => q && q.length <= 120).slice(0, 5),
      apunta: apuntaDe(j.apunta)
    };
  }
  // «Apunta tu revisión»: lo que la persona puede apuntar de su caso; solo una frase corta que empiece por «Apunta»
  const apuntaDe = x => { const t = limpia(x).replace(/[.¿?¡!]/g, ''); return /^apunta\s/i.test(t) && t.split(' ').length <= 5 ? t.charAt(0).toUpperCase() + t.slice(1) : ''; };
  async function separar(entrada, o) {
    o = o || {}; const t0 = Date.now();
    entrada = Object.assign({ id: 'e' + Math.random().toString(36).slice(2, 9), cuando: new Date().toISOString() }, entrada);
    const soloEnlace = /^\s*https?:\/\/\S+\s*$/.test(entrada.texto || '');
    const url = entrada.url || (soloEnlace ? entrada.texto.trim() : ((entrada.texto || '').match(/https?:\/\/[^\s"'<>]+/) || [])[0]);
    let leido = null;
    if (url && !entrada.imagen && o.lee) { try { leido = await o.lee(url); if (leido && !leido.url) leido.url = url; } catch (e) { leido = null; } }
    const largo = ((leido && leido.texto) || entrada.texto || '').length > 900;
    const ents = ENT() ? ENT().instrucciones([entrada.texto, leido && leido.titulo].filter(Boolean).join('. ')) : '';
    const cuerpo = { model: o.modelo || MODELO, max_tokens: o.maxTokens || 4500, system: REGLAS(o.hoy), messages: [{ role: 'user', content: contenido(entrada, leido).concat(ents ? [{ type: 'text', text: ents }] : [], [{ type: 'text', text: PIDE(largo) }]) }], tools: [Object.assign({ type: 'web_search_20260209', name: 'web_search', max_uses: o.busquedas || 3 }, o.fiables === false ? {} : { allowed_domains: FIABLES() })] }; // buscar solo en fuentes fiables (si no hay nada, el intermediario busca en abierto y avisa)
    const r = await o.llama(cuerpo);
    const base = leido && (leido.texto || leido.titulo) ? [leido.titulo, leido.desc && !String(leido.texto || '').includes(String(leido.desc).slice(0, 60)) ? leido.desc : '', leido.texto].map(limpia).filter(Boolean).join('\n') : null;
    const sep = normaliza(sacarJSON(textoDe(r)), entrada, base, o);
    const leyoAlgo = !!(leido && (limpia(leido.texto) || limpia(leido.titulo)));
    sep.lectura = leyoAlgo ? (String(leido.texto || '').length >= 400 ? 'completa' : 'solo el titular y la entradilla') : (url && !entrada.imagen ? 'no se pudo leer el enlace' : '');
    sep.entrada = { id: entrada.id, cuando: entrada.cuando, de: limpia(entrada.de), url: url || '', titulo: leido ? limpia(leido.titulo) : '', medio: leido ? (leido.sitio || medioDe(url)) : '', huella: entrada.huella || huellaEntrada({ texto: entrada.texto, url: entrada.url, imagen: entrada.imagen }) };
    sep.coste = { segundos: Math.round((Date.now() - t0) / 100) / 10, llamadas: 1, busquedas: busquedasDe(r), modelo: (r && r.model) || cuerpo.model, modelo_real: modeloReal(r, cuerpo.model), usd: usdDe(r, cuerpo.model), cache: false, leyo_enlace: !!(leido && leido.texto) };
    return sep;
  }

  // ---------- parecido entre dos frases (lo usa también la memoria) ----------
  const VACIAS = new Set('para como entre sobre desde hasta donde cuando porque tiene tienen todo toda todos todas esta este estos estas esto otro otra otros otras segun según durante tras ante bajo cada sino pero aunque mientras tambien también solo sólo muy más menos mismo misma ser sido está están estaba fueron será serán habrá había ha han hay sus suya suyo nuestra nuestro ellos ellas pasado próximo proximo ahora hoy ayer mañana'.split(' '));
  const sinAcentos = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const palabras = s => new Set(sinAcentos(s).replace(/[^a-z0-9ñ ]/g, ' ').split(/\s+/).filter(w => w.length > 3 && !VACIAS.has(w) && !/^\d+$/.test(w)).map(w => w.replace(/(es|s)$/, '')));
  const cifras = s => (sinAcentos(s).match(/\d+(?:[.,]\d+)*/g) || []).map(x => /^\d{1,3}(\.\d{3})+$/.test(x) ? x.replace(/\./g, '') : x.replace(',', '.')).map(Number).filter(n => !isNaN(n) && !(Number.isInteger(n) && n >= 1900 && n <= 2100));
  function compara(a, b) {
    const A = palabras(a), B = palabras(b); let c = 0; A.forEach(w => { if (B.has(w)) c++; });
    const jacc = c / Math.max(1, A.size + B.size - c), over = c / Math.max(1, Math.min(A.size, B.size));
    const ca = cifras(a), cb = cifras(b), igual = (x, y) => Math.abs(x - y) < 1e-9;
    const comunes = ca.filter(x => cb.some(y => igual(x, y))), numComun = comunes.length > 0, numChoca = !!(ca.length && cb.length && !numComun);
    const numDifiere = ca.some(x => !cb.some(y => igual(x, y))) && cb.some(y => !ca.some(x => igual(x, y))); // cada uno tiene una cifra que el otro no
    const numPreciso = comunes.some(x => !Number.isInteger(x) || x >= 100); // 3,314 o 150.000 dicen mucho; un 2 o un 25 no
    return { jacc, over, numComun, numChoca, numDifiere, numPreciso };
  }
  const parecido = (a, b) => { const s = compara(a, b); return s.numChoca ? Math.min(s.jacc, .5) : Math.max(s.jacc, s.numComun ? s.over : 0); };

  const api = { MODELO, VEREDICTOS, ESTADOS, CLASES, REGLAS, PIDE, separar, estadoHecho, ESTADOS_HECHO, estadoNorm, recuento, lineaEstado, quienDe, preguntaDe, preguntaOK, apuntaDe, MESES_ES, normaliza, contenido, sacarJSON, localizar, compara, parecido, cifras, palabras, sinAcentos, limpia, medioDe, dominioDe, mediosDistintos, tipoFuente, estadoFuentes, tipaFuentes, fuentesOK, textoDe, busquedasDe, OFICIAL, REFERENCIA, PROPIAS, FIABLES, datosHecho, huellaHecho, huellaEntrada, firma, numero, numerosDe, fechaOK, hoyISO, unidadNorm, PRECIOS, REAL, modeloReal, usdDe };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).separar = api;
})(typeof window !== 'undefined' ? window : globalThis);
