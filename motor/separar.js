// and also · MOTOR · M1: separar el grano de la paja (docs/MOTOR.md)
// Lo que te llega (texto, enlace o captura) → afirmaciones copiadas del original, cada una con su veredicto de ERA →
// el GRANO (hechos comprobados, en limpio, que se guardan en la memoria), LO DICHO (opiniones y promesas con nombre)
// y la PAJA (lo que no se sostiene o no aporta, con su porqué).
// Sale de ERA (motor.js de la raíz): sus nueve reglas, sus cinco veredictos y su forma de leer capturas y localizar trozos.
// Funciona igual en el navegador (window.andalsoMotor) y en Node (require). La llamada a la IA se inyecta: o.llama(cuerpo) → respuesta de la API.
(function (raiz) {
  const VEREDICTOS = ['es así', 'a medias', 'no es así', 'sin fuente', 'dicho'];
  const ESTADOS = ['hecho asentado', 'confirmado', 'anunciado', 'en revisión', 'en discusión', 'desmentido', 'opinión', 'sin datos'];
  const CLASES = ['hecho', 'cifra', 'valoración', 'promesa', 'predicción', 'relleno'];
  const COMPROBADOS = ['es así', 'a medias', 'no es así'];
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
   «hecho»: si hay algo comprobado, la versión correcta en UNA frase que se entienda sola y con UN solo dato (su cifra, su fecha y su lugar; si hay dos datos, quédate con el principal) (si es «no es así», lo que sí es; si es «a medias», la parte que sí). El hecho habla del mundo, no de lo que llegó: nunca «como dice el mensaje» ni comparaciones con él. Vacío si no hay nada comprobado.
4. «estado»: en qué punto está lo principal: «etiqueta» (una de ${ESTADOS.map(e => '«' + e + '»').join(', ')}) y «explicacion» en una frase.
5. «also»: el hecho comprobado que más amplía lo que llegó: lo que también es verdad y no se cuenta, en UNA frase con UN solo dato que dé contexto (que hable del mundo, no de lo que llegó), y sus fuentes.
6. «hilos»: 5 preguntas concretas para seguir investigando este caso (contexto, causas, comparación, a quién afecta, qué falta por saber), de 10 palabras como mucho.
Sé breve en todo: la respuesta tiene que caber entera.

<json>{"tipo":"mensaje reenviado|titular|artículo|publicación|captura|pregunta","original":"","de_que_va":"","afirmaciones":[{"texto":"","clase":"","veredicto":"","porque":"","quien":"","fuentes":[{"medio":"","url":"","fecha":""}],"hecho":""}],"estado":{"etiqueta":"","explicacion":""},"also":{"hecho":"","fuentes":[{"medio":"","url":"","fecha":""}]},"hilos":["","","","",""]}</json>`;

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
  const OFICIAL = ['gob.es', 'boe.es', 'ine.es', 'bde.es', 'seg-social.es', 'poderjudicial.es', 'congreso.es', 'senado.es', 'lamoncloa.gob.es', 'aemet.es', 'cnmc.es', 'cis.es', 'csic.es', 'isciii.es', 'sepe.es', 'dgt.es', 'agenciatributaria.es', 'europa.eu', 'who.int', 'un.org', 'imf.org', 'oecd.org', 'worldbank.org', 'madrid.es', 'comunidad.madrid', 'gencat.cat', 'bcn.cat', 'juntadeandalucia.es', 'xunta.gal', 'euskadi.eus', 'gva.es', 'fifa.com', 'uefa.com', 'rfef.es', 'laliga.com', 'olympics.com', 'esa.int', 'gov.uk', 'gouv.fr'];
  const REFERENCIA = ['elpais.com', 'elmundo.es', 'abc.es', 'lavanguardia.com', 'elconfidencial.com', 'eldiario.es', 'larazon.es', 'publico.es', 'elperiodico.com', '20minutos.es', 'elespanol.com', 'vozpopuli.com', 'theobjective.com', 'infolibre.es', 'efe.com', 'europapress.es', 'rtve.es', 'cadenaser.com', 'cope.es', 'ondacero.es', 'lasexta.com', 'antena3.com', 'telecinco.es', 'expansion.com', 'eleconomista.es', 'lavozdegalicia.es', 'elcorreo.com', 'diariovasco.com', 'heraldo.es', 'levante-emv.com', 'lasprovincias.es', 'ideal.es', 'diariodesevilla.es', 'lanuevaespana.es', 'elnortedecastilla.es', 'diariodenavarra.es', 'ara.cat', 'elnacional.cat', 'vilaweb.cat', 'naciodigital.cat', 'eitb.eus', 'ccma.cat', '3cat.cat', 'newtral.es', 'maldita.es', 'verificat.cat', 'chequeado.com', 'fullfact.org', 'politifact.com', 'reuters.com', 'apnews.com', 'afp.com', 'bbc.com', 'bbc.co.uk', 'theguardian.com', 'nytimes.com', 'washingtonpost.com', 'ft.com', 'economist.com', 'bloomberg.com', 'wsj.com', 'lemonde.fr', 'spiegel.de', 'as.com', 'marca.com', 'mundodeportivo.com', 'sport.es', 'relevo.com', 'idealista.com', 'agenciasinc.es', 'nature.com', 'science.org', 'thelancet.com', 'nejm.org', 'bmj.com', 'noticias.juridicas.com', 'wikipedia.org'];
  const es = (host, l) => l.some(d => host === d || host.endsWith('.' + d));
  const tipoFuente = u => { const h = medioDe(u); return !h ? 'otra' : es(h, OFICIAL) || /\.gov$|\.gob\.[a-z]{2}$/.test(h) ? 'oficial' : es(h, REFERENCIA) || /\.edu$|\.ac\.uk$|^(www\.)?(u[a-z]{1,5}|uc3m|upm|upv|ucm|uam|uab|ub|uv|usal|unav|uned)\.(es|edu)$/.test(h) ? 'referencia' : 'otra'; };
  // confirmado: un organismo oficial, o dos medios de referencia distintos; si solo hay webs menores, «fuentes menores»
  const estadoFuentes = fs => { const buenas = new Set(fs.filter(f => tipoFuente(f.url) !== 'otra').map(f => dominioDe(f.url))); return fs.some(f => tipoFuente(f.url) === 'oficial') || buenas.size >= 2 ? 'confirmado' : buenas.size === 1 ? 'una fuente' : 'fuentes menores'; };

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
  function normaliza(j, entrada, base) {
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
      return { id: 'a' + (i + 1), texto: a.texto, pos: p, literal: !!p, clase, veredicto, porque: limpia(a.porque), quien: veredicto === 'dicho' ? limpia(a.quien) : '', fuentes, hecho: COMPROBADOS.includes(veredicto) ? limpia(a.hecho) : '', nota };
    });
    // un trozo que está dentro de otro (con otro veredicto) confunde: se queda el más largo
    const dentro = (a, b) => a !== b && a.texto.length < b.texto.length && ((a.pos && b.pos && a.pos[0] >= b.pos[0] && a.pos[1] <= b.pos[1]) || (!a.pos && sinAcentos(b.texto).includes(sinAcentos(a.texto))));
    afirmaciones = afirmaciones.filter(a => !afirmaciones.some(b => dentro(a, b)));
    // el grano: un hecho limpio por cada afirmación comprobada (si dos dicen lo mismo, uno solo)
    const hechos = [];
    afirmaciones.filter(a => a.hecho && a.fuentes.length).forEach(a => {
      const igual = hechos.find(h => parecido(h.enunciado, a.hecho) >= .8);
      if (igual) { igual.de.push(a.id); a.fuentes.forEach(f => { if (!igual.fuentes.some(x => x.url === f.url)) igual.fuentes.push(f); }); return; }
      hechos.push({ id: 'h' + (hechos.length + 1), enunciado: a.hecho, fuentes: a.fuentes.slice(), de: [a.id], corrige: a.veredicto === 'no es así' ? a.id : '', also: false });
    });
    const al = j.also || {}, fAlso = fuentesOK(al.fuentes);
    if (limpia(al.hecho) && fAlso.length) hechos.push({ id: 'h' + (hechos.length + 1), enunciado: limpia(al.hecho), fuentes: fAlso, de: [], corrige: '', also: true });
    hechos.forEach(h => { h.estado = estadoFuentes(h.fuentes); });
    const e = j.estado || {};
    return {
      tipo: limpia(j.tipo) || (entrada.imagen ? 'captura' : entrada.url ? 'artículo' : 'mensaje reenviado'),
      original, de_que_va: limpia(j.de_que_va),
      estado: ESTADOS.includes(limpia(e.etiqueta).toLowerCase()) ? { etiqueta: limpia(e.etiqueta).toLowerCase(), explicacion: limpia(e.explicacion) } : null,
      afirmaciones,
      grano: hechos,
      dicho: afirmaciones.filter(a => a.veredicto === 'dicho').map(a => ({ id: a.id, texto: a.texto, quien: a.quien, porque: a.porque })),
      paja: afirmaciones.filter(a => a.veredicto === 'no es así' || a.veredicto === 'sin fuente' || a.veredicto === 'a medias' || a.clase === 'relleno').map(a => ({ id: a.id, texto: a.texto, veredicto: a.veredicto, por: a.porque || a.nota })),
      hilos: (Array.isArray(j.hilos) ? j.hilos : []).map(limpia).filter(q => q && q.length <= 120).slice(0, 5)
    };
  }
  async function separar(entrada, o) {
    o = o || {}; const t0 = Date.now();
    entrada = Object.assign({ id: 'e' + Math.random().toString(36).slice(2, 9), cuando: new Date().toISOString() }, entrada);
    const soloEnlace = /^\s*https?:\/\/\S+\s*$/.test(entrada.texto || '');
    const url = entrada.url || (soloEnlace ? entrada.texto.trim() : ((entrada.texto || '').match(/https?:\/\/[^\s"'<>]+/) || [])[0]);
    let leido = null;
    if (url && !entrada.imagen && o.lee) { try { leido = await o.lee(url); if (leido && !leido.url) leido.url = url; } catch (e) { leido = null; } }
    const largo = ((leido && leido.texto) || entrada.texto || '').length > 900;
    const cuerpo = { model: o.modelo || 'claude-sonnet-5-5', max_tokens: o.maxTokens || 4500, system: REGLAS(o.hoy), messages: [{ role: 'user', content: contenido(entrada, leido).concat([{ type: 'text', text: PIDE(largo) }]) }], tools: [Object.assign({ type: 'web_search_20260209', name: 'web_search', max_uses: o.busquedas || 3 }, o.fiables === false ? {} : { allowed_domains: OFICIAL.concat(REFERENCIA) })] }; // buscar solo en fuentes fiables (si no hay nada, el intermediario busca en abierto y avisa)
    const r = await o.llama(cuerpo);
    const base = leido && (leido.texto || leido.titulo) ? [leido.titulo, leido.desc && !String(leido.texto || '').includes(String(leido.desc).slice(0, 60)) ? leido.desc : '', leido.texto].map(limpia).filter(Boolean).join('\n') : null;
    const sep = normaliza(sacarJSON(textoDe(r)), entrada, base);
    const leyoAlgo = !!(leido && (limpia(leido.texto) || limpia(leido.titulo)));
    sep.lectura = leyoAlgo ? (String(leido.texto || '').length >= 400 ? 'completa' : 'solo el titular y la entradilla') : (url && !entrada.imagen ? 'no se pudo leer el enlace' : '');
    sep.entrada = { id: entrada.id, cuando: entrada.cuando, de: limpia(entrada.de), url: url || '', titulo: leido ? limpia(leido.titulo) : '', medio: leido ? (leido.sitio || medioDe(url)) : '' };
    sep.coste = { segundos: Math.round((Date.now() - t0) / 100) / 10, llamadas: 1, busquedas: busquedasDe(r), modelo: (r && r.model) || cuerpo.model, leyo_enlace: !!(leido && leido.texto) };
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

  const api = { VEREDICTOS, ESTADOS, CLASES, REGLAS, PIDE, separar, normaliza, contenido, sacarJSON, localizar, compara, parecido, cifras, palabras, medioDe, dominioDe, mediosDistintos, tipoFuente, estadoFuentes, textoDe };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).separar = api;
})(typeof window !== 'undefined' ? window : globalThis);
