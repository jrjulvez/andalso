// and also · MOTOR · opciones: de 3 a 5 caminos propios de ESTE proyecto, calculados en código, sin IA (contrato § 3.4)
//   opciones(proyecto, o) → [Opcion]        o: { hoy, otros: [{ id, titulo, huellas }], modelo }
//   deForma(tipo, comienzo) → [Opcion]      el primer tiempo: una plantilla por tipo de comienzo, con sus propias palabras
//   valida(proyecto, opciones, o) → { ok, problemas }   las reglas del contrato y la voz de editor, comprobadas
//   suenaAPlantilla(texto) → motivo | ''    la lista negra de fórmulas (11b); politico(texto), etiqueta(texto)
// Opcion { id, verbo, texto, hace, deja, vista, forma, gasta, usd, nombra, accion }
// Reglas (contrato § 3.4 y lo que ha rechazado el fundador: «preguntas metidas con calzador», «en una de vivienda me sale
// una pregunta de cómo colapsó la red»):
//   1. de 3 a 5;  2. al menos una deja una obra y al menos una no gasta;  3. «nombra» no está vacío y sus ids existen;
//   4. el texto no lleva cifras ni nombres propios que no estén en lo que nombra: las opciones no afirman nada;
//   5. vista, gasta y usd los pone el código;  6. dos proyectos distintos no reciben la misma lista.
//   Además: ninguna fuera de su asunto, ninguna pregunta genérica de chat y, desde la segunda vuelta (11b), voz de editor:
//   - nada de fórmulas que pegan dos nombres («De X a Y, en el tiempo», «Qué pasó entre «X» y «Y»», «N de mes: X»,
//     «Apunta lo tuyo sobre X», «Tu sala: X»…): el listón es 05-PRODUCTO § 2 («Apunta tu revisión», «Qué decide el BCE el
//     17 de diciembre», «Desde cuándo sube», «Manda la corrección», «Monta tu once del Madrid 2027-2028», «Repártelo en días»);
//   - una fecha solo da opción si es un pendiente de verdad (`vence`), y la frase la escribe la IA en la misma llamada (`pendiente`);
//   - las preguntas para seguir son de la IA; el código tira las que no comparten palabras con el proyecto, las que enseñan
//     etiquetas internas («partido A») y las de tono político (qué hará un gobierno o un partido, o juicios sobre ellos);
//   - construir se dice con el verbo de su forma: «Escribe tu noticia», «Haz tus apuntes del tema 7», «Repártelo en días».
//   Los huecos de las vistas se quedan dentro de las vistas; arriba, solo los que se dicen con naturalidad («Desde cuándo sube»).
// Funciona en el navegador (window.andalsoMotor.opciones) y en Node (require).
(function (raiz) {
  const nodo = typeof module !== 'undefined' && module.exports;
  const S = nodo ? require('./separar.js') : raiz.andalsoMotor.separar;
  const V = () => (nodo ? require('./vistas.js') : (raiz.andalsoMotor || {}).vistas);
  const SER = () => (nodo ? require('./series.js') : (raiz.andalsoMotor || {}).series);
  const { limpia, sinAcentos } = S;
  const lista = x => (Array.isArray(x) ? x : []);
  // lo que cuesta cada cosa (USD por uso): separar, medido en el banco; investigar, estimado (contrato § 3)
  const USD = { separacion: { 'claude-haiku-5-5': 0.02, 'claude-sonnet-5-5': 0.088 }, hilo: { 'claude-haiku-5-5': 0.02, 'claude-sonnet-5-5': 0.07 } };
  const OPS = ['investigar', 'redactar', 'lamina', 'vista', 'nota', 'compartir', 'repasar', 'unir'];
  const DEJA = ['vista', 'obra', 'fecha', 'hecho', 'nota'];
  const GENERICAS = /\b(quieres|quieras|te gustaria|deseas|desea|saber mas|mas informacion|profundiz|explora|curiosidad|conectar con tu vida|algo mas|otra pregunta|en que (mas )?puedo|cuentame|hablemos|dime mas|que opinas|que te parece|reacciones|reflexiona|tu vida|lo que te ha)\b/;
  // palabras que no dicen de qué va nada: no cuentan para el asunto
  const HUECAS = new Set('hecho hechos proyecto tiempo cosa cosas tema temas dato datos parte partes forma caso casos informacion pregunta preguntas manera modo fecha fechas paso pasos lado ahora antes despues durante todo nada mucho poco otro otra'.split(' '));
  // primeras palabras y palabras con mayúscula que no son nombres propios
  const COMUNES = new Set('apunta monta reparte repartelo llena ordena ordenalo ponte pon ponlo une unelo devuelve manda sigue junta escribe haz mira miralo compara busca investiga comprueba confirma guarda espera tu tus lo la el los las de del que qué quien quién cuando cuándo como cómo donde dónde por porque cual cuál cuanto cuánto cuanta cuánta cuantos cuántos cuantas cuántas desde hasta entre con sin en a y o un una se su sus es son fue al ese esa esto eso este esta qu gobierno tiempo conexiones causa efecto mapa sala días dias once noticia apuntes respuesta corrección correccion lo que'.split(' '));
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const VACIAS_FIN = /\s+(el|la|los|las|de|del|en|que|y|a|al|con|por|su|sus|un|una|se|es|lo)$/i;
  const corto = h => { if (limpia(h && h.corto)) return limpia(h.corto); let t = limpia(h && h.enunciado).split(/[,;:(]/)[0].split(' ').slice(0, 6).join(' ').replace(/[.]$/, ''); while (VACIAS_FIN.test(t)) t = t.replace(VACIAS_FIN, ''); return t; };
  const hoyDe = o => S.hoyISO(o && o.hoy);
  const vivo = h => h && h.estado !== 'superado';
  const sinSignos = t => limpia(t).replace(/^[¿¡]+|[?!.]+$/g, '').trim();

  // ---------- la voz: lo que nunca sale como opción ----------
  // las fórmulas que pegan dos nombres cortos, rechazadas en la primera vuelta (11b)
  const PLANTILLAS = [
    [/^de .+ a .+,\s*(en el tiempo|paso a paso)$/i, '«De X a Y, en el tiempo»'],
    [/^qu[eé] pas[oó] entre «.+» y «.+»/i, '«Qué pasó entre «X» y «Y»»'],
    [/^\d{1,2} de [a-záéíóú]+\s*:/i, '«N de mes: X»'],
    [/^apunta lo tuyo/i, '«Apunta lo tuyo sobre X»'],
    [/^(tu|tus) (noticia|sala|respuesta|mapa|resumen|apuntes|argumento|once)\s*:/i, '«Tu …: título»'],
    [/^(monta|pon) (tu once|los d[ií]as|la sala de)\s*:/i, '«Monta …: título»'],
    [/^d[oó]nde pasa\s*:/i, '«Dónde pasa: X y Y»'],
    [/^cu[aá]ndo fue «/i, '«Cuándo fue «X»»'],
    [/^(con )?qu[eé] tiene que ver «.+»/i, '«Qué tiene que ver «X»»'],
    [/^qu[eé] provoc[oó] «/i, '«Qué provocó «X»»'],
    [/^devuelve la correcci[oó]n\s*:/i, '«Devuelve la corrección: X»'],
    [/^qui[eé]n dice qu[eé]\s*:/i, '«Quién dice qué: X y Y»'],
    [/^ponte a prueba\s*:/i, '«Ponte a prueba: X, Y…»'],
    [/^une con «.+»\s*:/i, '«Une con «X»: Y»'],
    [/^llena «[^»]*(\s[^»\s]+){5,}»/i, 'un epígrafe demasiado largo para un botón']
  ];
  const suenaAPlantilla = t => { const x = limpia(t); const m = PLANTILLAS.find(([re]) => re.test(x)); return m ? m[1] : ''; };
  // etiquetas internas del texto o del banco: «el partido A», «la persona X»
  const etiqueta = t => /\b(partido|diputad[oa]|senador[a]?|candidat[oa]|persona|usuari[oa]|empresa|pa[ií]s|equipo)\s+[«"“]?[A-Z]\b[»"”]?/.test(limpia(t)) || /[«"“][A-Z][»"”]/.test(t) || /\b(el|la) usuari[oa]\b/i.test(t);
  // tono político: un gobierno o un partido y una predicción (futuro, condicional, «va a») o un juicio. Los hechos comprobables sí valen.
  const SUJETO_POLITICO = /\b(gobierno|ejecutivo|ministr[oa]s?|ministerio|partido|partidos|oposicion|congreso|senado|parlamento|diputad[oa]s?|president[ea]|psoe|pp|vox|sumar|podemos|junts|erc|pnv|bildu|izquierda|derecha|moncloa|coalicion)\b/;
  const FUTURO = /(?<![\p{L}])(\p{L}{2,}(ará|erá|irá|arán|erán|irán|aría|ería|iría|arían|erían|irían)|hará|harán|dirá|dirán|podrá|podrán|podría|podrían|tendrá|tendrán|saldrá|habrá|habrán|querrá|sabrá|pondrá|pondrán|vendrá|valdrá|será|serán|debería|deberían)(?![\p{L}])/u;
  const JUICIO = /\b(va a|van a|piensa|pretende|planea|culpa|culpable|responsable de|merito|fracaso|acierto|miente|mintio|engana|engano|manipul|chapuza|desastre|bien o mal|mejor o peor|deberia|deberian|tiene que|tienen que)\b/;
  const politico = t => { const s = sinAcentos(t); return SUJETO_POLITICO.test(s) && (FUTURO.test(limpia(t).toLowerCase()) || JUICIO.test(s)); };
  // una pregunta bien formada: corta, sin contradecirse («en qué mes… en enero»)
  const malFormada = t => { const s = sinAcentos(t), n = s.split(/\s+/).filter(Boolean).length; return n < 2 || n > 10 || (/\ben que mes\b/.test(s) && MESES.some(m => new RegExp('\\b' + m + '\\b').test(s))) || /\b(y|o|de|que|el|la)$/.test(s); };

  // ---------- de qué habla cada id ----------
  function indice(p) {
    const ix = new Map();
    lista(p.hechos).forEach(h => ix.set(h.id, { clase: 'hecho', x: h, txt: [h.enunciado, h.corto, h.pendiente, h.fecha, h.vence, h.lugar && h.lugar.nombre, h.cifra && [h.cifra.valor, h.cifra.hasta, h.cifra.unidad].join(' ')].filter(Boolean).join(' ') }));
    lista(p.piezas).forEach(z => ix.set(z.id, { clase: 'pieza', x: z, txt: [z.nombre, z.corto, z.lugar && z.lugar.nombre].filter(Boolean).join(' ') }));
    lista(p.hilos).forEach(l => ix.set(l.id, { clase: 'hilo', x: l, txt: l.pregunta }));
    lista(p.entradas).forEach(e => ix.set(e.id, { clase: 'entrada', x: e, txt: [e.original, e.titulo, e.de_que_va].filter(Boolean).join(' ') }));
    lista(p.obras).forEach(b => ix.set(b.id, { clase: 'obra', x: b, txt: [b.titular, p.titulo, lista(b.apartados).map(a => a.titulo).join(' '), b.fondo && [b.fondo.equipo, b.fondo.desde, b.fondo.hasta].join(' ')].filter(Boolean).join(' ') }));
    lista(p.voces).forEach(v => ix.set(v.id, { clase: 'voz', x: v, txt: [v.quien, v.dice].join(' ') }));
    lista(p.notas).forEach(n => ix.set(n.id, { clase: 'nota', x: n, txt: n.texto }));
    return ix;
  }
  const clave = w => sinAcentos(w).replace(/[^a-z0-9ñ]/g, '');
  const raizDe = w => { const k = clave(w); return k.length > 5 ? k.slice(0, 5) : k.replace(/(es|s)$/, ''); };
  // las palabras con contenido de un texto (incluidas siglas como BCE, IPC o INE)
  const contenido = s => new Set(String(s || '').split(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+/).filter(w => (w.length > 3 || /^[A-ZÁÉÍÓÚÑ]{2,5}$/.test(w)) && !HUECAS.has(clave(w)) && !COMUNES.has(clave(w)) && !/^\d+$/.test(w)).map(raizDe).filter(Boolean));
  // los nombres propios de un texto: palabras con mayúscula que no son de uso común, y lo que va entre comillas
  const propios = s => String(s || '').split(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+/).filter(w => /^[A-ZÁÉÍÓÚÑ]/.test(w) && w.length > 1 && !COMUNES.has(clave(w)) && !MESES.includes(clave(w)));
  // las frases fijas del código, con la voz del listón (05 § 2): actúan sobre el proyecto y no nombran nada de fuera
  const FIJAS = [/^Manda la corrección$/, /^Repártelo en días$/, /^Ordénalo en el tiempo$/, /^Quién dice qué$/, /^Junta lo que está cerca$/, /^Míralo en el mapa$/, /^Ponte a prueba$/, /^Confirma lo que falta$/, /^Escribe tu (noticia|respuesta|argumento)$/, /^Monta tu (sala|mapa|once)$/, /^Haz tus apuntes$/, /^De quién es de verdad$/, /^Qué da por hecho$/, /^Qué tendría que ser verdad$/, /^Apunta tu [a-záéíóúñ]+( [a-záéíóúñ]+)?$/];
  const fija = t => FIJAS.some(re => re.test(limpia(t)));

  // ---------- las reglas de una opción ----------
  function revisa(p, op, ix, permite) {
    const mal = [];
    if (!op.texto || limpia(op.texto).split(' ').length < 2) mal.push('texto vacío');
    if (!lista(op.nombra).length) mal.push('no nombra nada');
    lista(op.nombra).forEach(id => { if (!ix.has(id)) mal.push(`nombra ${id}, que no está en el proyecto`); });
    if (!op.accion || !OPS.includes(op.accion.op)) mal.push('acción desconocida');
    if (!DEJA.includes(op.deja)) mal.push('no dice qué deja');
    if (GENERICAS.test(sinAcentos(op.texto))) mal.push('pregunta genérica de chat');
    const pl = suenaAPlantilla(op.texto); if (pl) mal.push('suena a plantilla: ' + pl);
    if (etiqueta(op.texto)) mal.push('enseña una etiqueta interna');
    if (politico(op.texto)) mal.push('tono político: predice o juzga lo que hará un gobierno o un partido');
    // lo que vale como apoyo: lo que nombra, salvo los hilos (una pregunta no se apoya en sí misma) y las voces
    const base = lista(op.nombra).map(id => ix.has(id) && !['hilo', 'voz'].includes(ix.get(id).clase) ? ix.get(id).txt : '').concat(lista(permite)).join(' ');
    // regla 4: ni cifras ni nombres propios que no estén en lo que nombra
    const nums = S.numerosDe(base);
    S.numerosDe(op.texto).forEach(n => { if (!nums.some(x => Math.abs(x - n) < 1e-9)) mal.push(`la cifra ${n} no está en lo que nombra`); });
    const enBase = new Set(base.split(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+/).map(clave));
    propios(op.texto).forEach(w => { if (!enBase.has(clave(w))) mal.push(`«${w}» no está en lo que nombra`); });
    // su asunto: comparte palabras con lo que nombra, o es construir con el nombre de una pieza u obra, o una frase fija del código
    const comun = [...contenido(op.texto)].filter(w => contenido(base).has(w));
    const construye = op.deja === 'obra' && lista(op.nombra).some(id => ix.has(id) && ['pieza', 'obra', 'entrada'].includes(ix.get(id).clase));
    if (!comun.length && !construye && !fija(op.texto)) mal.push('fuera de su asunto');
    return mal;
  }
  // regla 5: vista, gasta y usd los pone el código
  function cierra(op, modelo) {
    const m = USD.hilo[modelo] != null ? modelo : 'claude-haiku-5-5';
    op.gasta = op.gasta === 'hilo' || op.gasta === 'separacion' ? op.gasta : 0;
    op.usd = op.gasta ? USD[op.gasta === 'hilo' ? 'hilo' : 'separacion'][m] : 0;
    op.vista = ['tiempo', 'red', 'causa', 'mapa'].includes(op.vista) ? op.vista : '';
    op.forma = op.forma || '';
    op.texto = sinSignos(op.texto).replace(/^./, c => c.toUpperCase());
    return op;
  }
  const vistaDe = q => { const t = sinAcentos(q); return /\b(cuando|desde cuando|en que ano|historia|evolucion|antes|despues)\b/.test(t) ? 'tiempo' : /\b(por que|causa|provoc|culpa|consecuencia)\b/.test(t) ? 'causa' : /\b(donde|lugar|mapa|ruta|por donde)\b/.test(t) ? 'mapa' : /\b(que tiene que ver|relacion|une|quien dice)\b/.test(t) ? 'red' : ''; };
  const cercanos = (p, texto, n) => lista(p.hechos).filter(vivo).map(h => ({ h, s: [...contenido(texto)].filter(w => contenido(h.enunciado + ' ' + (h.corto || '')).has(w)).length })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, n || 2).map(x => x.h.id);

  // ---------- los huecos de las vistas (motor/vistas.js): se quedan en las vistas; aquí solo se buscan para enlazarlos ----------
  function huecosDe(p, o) {
    const v = V();
    if (v && typeof v.huecos === 'function') { try { return lista(v.huecos(p, { hoy: hoyDe(o) })); } catch (e) { } }
    return [];
  }

  // ---------- frases con voz de editor ----------
  // «del tema 7», «de la Revolución francesa», «del Título VIII de la Constitución»: el asunto con su preposición
  function deAsunto(t) {
    let x = limpia(t).replace(/[«»"“”¿?¡!]/g, '');
    const tema = /\btema\s+(\d+)\b/i.exec(x); if (tema) return 'del tema ' + tema[1];
    // «Tengo selectividad de Química en junio» → «de Química»
    x = x.replace(/^(tengo|me examino de|estudio|preparo|repaso)\s+/i, '');
    const ex = /^(?:la\s+|el\s+|un\s+)?(?:selectividad|ebau|evau|pau|examen|oposiciones?|parcial|final|recuperaci[oó]n)\s+de\s+(.+?)(?:\s+(?:en|el|para|este|esta|del|la semana|ma[nñ]ana)\b.*)?$/i.exec(x);
    if (ex) x = ex[1];
    x = x.replace(/^(oposiciones|examen|selectividad|ebau|evau|apuntes|repaso)[^:]*:\s*/i, '').replace(/\s+para el examen.*$/i, '').split(/[:.;]/)[0].trim();
    if (!x || x.split(' ').length > 7) return '';
    if (/^el\s/i.test(x)) return 'del ' + x.slice(3);
    if (/^(la|los|las)\s/i.test(x)) return 'de ' + x.charAt(0).toLowerCase() + x.slice(1);
    return 'de ' + x;
  }
  const equipoDe = (b, p) => { const f = (b && b.fondo) || {}; const uno = t => limpia(t).replace(/^(el|del)\s+/i, '').split(/\s+(?:vs\.?|contra|frente a|-|–|—)\s+/i)[0].trim(); const e = uno(f.equipo); if (e) return e; const z = lista(p.piezas).find(x => x.tipo === 'equipo'); return z ? uno(z.corto || z.nombre) : ''; };
  // la tendencia de una serie oficial: dos puntos de la misma serie en fechas distintas → «Desde cuándo sube el euríbor»
  function tendencia(p, vivos) {
    const ser = SER(); if (!ser) return null;
    const grupos = new Map();
    vivos.filter(h => h.cifra && typeof h.cifra.valor === 'number' && /^\d{4}/.test(h.fecha || '')).forEach(h => { const s = ser.POR_ID.get(h.serie) || ser.deHecho(h); if (!s || !ser.unidadOK(s, h.cifra)) return; if (!grupos.has(s.id)) grupos.set(s.id, { s, hs: [] }); grupos.get(s.id).hs.push(h); });
    for (const { s, hs } of grupos.values()) {
      const l = hs.slice().sort((a, b) => a.fecha.localeCompare(b.fecha) || (a.cifra.valor - b.cifra.valor));
      const a = l[0], b = l[l.length - 1];
      if (!a || !b || a.fecha.slice(0, 7) === b.fecha.slice(0, 7) || a.cifra.unidad !== b.cifra.unidad && sinAcentos(a.cifra.unidad).replace(/\s/g, '') !== sinAcentos(b.cifra.unidad).replace(/\s/g, '')) continue;
      const verbo = b.cifra.valor > a.cifra.valor ? 'sube' : b.cifra.valor < a.cifra.valor ? 'baja' : '';
      const plural = /^(los|las)\s/i.test(s.sujeto), v = verbo && (plural ? verbo + 'n' : verbo);
      return { s, a, b, texto: verbo && s[verbo] ? s[verbo] : v ? `Desde cuándo ${v} ${s.sujeto}` : `Cómo ${plural ? 'han' : 'ha'} ido ${s.sujeto}` };
    }
    return null;
  }

  // ---------- las candidatas, por fuente y en el orden del contrato ----------
  function candidatas(p, o) {
    const hoy = hoyDe(o), out = [], vivos = lista(p.hechos).filter(vivo), H = new Map(lista(p.hechos).map(h => [h.id, h]));
    const pon = (fuente, op) => out.push(Object.assign({ fuente }, op));
    const entrada = lista(p.entradas).slice(-1)[0];
    const galerada = entrada && entrada.puerta !== 'desgranar';
    const abiertos = lista(p.hilos).filter(l => l.estado === 'abierto');
    // 1. lo que vence pronto: solo un pendiente de verdad, con la frase que escribió la IA (o, si no la escribió, el hilo que pregunta por ese día)
    vivos.filter(h => h.vence && h.vence >= hoy).sort((a, b) => a.vence.localeCompare(b.vence)).slice(0, 2).forEach(h => {
      const dia = `${+h.vence.slice(8, 10)} de ${MESES[+h.vence.slice(5, 7) - 1]}`;
      let texto = sinSignos(h.pendiente), hilo = null;
      if (!texto) { hilo = abiertos.find(l => sinAcentos(l.pregunta).includes(sinAcentos(dia)) && [...contenido(l.pregunta)].some(w => contenido(h.enunciado + ' ' + (h.corto || '')).has(w))); texto = hilo ? sinSignos(hilo.pregunta) : ''; }
      if (!texto) return;
      // la frase de la IA es el suceso; si no dice el día, se le pone: «Cierre de la exposición, el 4 de enero»
      // (no a una pregunta, «Cuándo es oficial», ni a la que ya nombra un mes, «Sigue la ventana de julio»)
      const MES_RE = new RegExp('\\b(' + MESES.join('|') + ')\\b', 'i');
      if (!/^(qu[eé]|cu[aá]ndo|c[oó]mo|qui[eé]n|d[oó]nde|por qu[eé]|cu[aá]nt)/i.test(texto) && !MES_RE.test(texto) && !/\b(hoy|mañana)\b/i.test(texto)) texto += ', el ' + dia;
      // si la frase dice un día, tiene que ser el suyo
      const otro = (sinAcentos(texto).match(/\b\d{1,2} de [a-z]+/g) || []).some(d => d !== sinAcentos(dia));
      if (otro) return;
      pon('vence', { verbo: 'Espera', texto, hace: `Guarda el ${dia} en tu diario. Ese día se mira solo este hecho.`, deja: 'fecha', vista: 'tiempo', gasta: 0, nombra: [h.id], hilo: hilo && hilo.id, accion: { op: 'vista', vista: 'tiempo', id: h.id, vence: h.vence } });
    });
    // 2. lo que comparte con otros proyectos
    const mias = new Map(vivos.filter(h => h.huella).map(h => [h.huella, h]));
    lista(o.otros).filter(x => x && x.id !== p.id).forEach(x => { const h = lista(x.huellas).map(k => mias.get(k)).find(Boolean); if (h) pon('otros', { verbo: 'Une', texto: `Únelo con «${limpia(x.titulo)}»`, hace: `«${corto(h)}» está en los dos proyectos. Se dibuja en Conexiones, sin IA.`, deja: 'vista', vista: 'red', gasta: 0, nombra: [h.id], permite: [x.titulo], accion: { op: 'unir', proyecto: x.id, hecho: h.id } }); });
    // 3. construir, con el verbo de su forma
    const tipo = entrada && entrada.tipo;
    lista(p.obras).forEach(b => {
      if (b.tipo === 'relato') {
        if (!vivos.length) return;
        const de = deAsunto((entrada && entrada.original) || p.titulo);
        const texto = b.forma === 'apuntes' ? `Haz tus apuntes${de ? ' ' + de : ''}` : b.forma === 'sala' ? 'Monta tu sala' : ['pregunta', 'duda'].includes(tipo) ? 'Escribe tu respuesta' : 'Escribe tu noticia';
        pon('construir', { verbo: b.forma === 'apuntes' ? 'Haz' : b.forma === 'sala' ? 'Monta' : 'Escribe', texto, hace: 'Escribes tú con tus hechos; la guarda comprueba cada cifra. El borrador con IA, solo si lo pides.', deja: 'obra', forma: b.forma, vista: '', gasta: 0, nombra: [b.id].concat(entrada ? [entrada.id] : []), accion: { op: 'redactar', obra: b.id, forma: b.forma, seleccion: vivos.map(h => h.id) } });
      } else if (b.tipo === 'lamina') {
        const eq = equipoDe(b, p);
        const texto = b.forma === 'campo' ? `Monta tu once${eq ? ' del ' + eq : ''}` : b.forma === 'dias' ? 'Repártelo en días' : 'Monta tu mapa';
        pon('construir', { verbo: b.forma === 'dias' ? 'Reparte' : 'Monta', texto, hace: b.forma === 'campo' ? 'Pones tú los jugadores; and also te dice lo que sabe de cada uno, con fecha y fuente.' : b.forma === 'dias' ? 'Llevas cada plan a su día; and also avisa si algo choca.' : 'Pones tú los sitios; and also avisa si algo choca.', deja: 'obra', forma: b.forma, vista: b.forma === 'mapa' ? 'mapa' : '', gasta: 0, nombra: [b.id].concat(lista(p.piezas).slice(0, 3).map(z => z.id)), accion: { op: 'lamina', obra: b.id, forma: b.forma } });
      }
    });
    if (!lista(p.obras).length && vivos.length) {
      const conLugar = vivos.filter(h => h.lugar && h.lugar.nombre), lugares = [...new Set(conLugar.map(h => h.lugar.nombre))];
      const forma = p.forma && p.forma !== 'noticia' ? p.forma : ['fichaje', 'partido'].includes(tipo) ? 'campo' : p.modo === 'estudiar' ? 'apuntes' : ['cita', 'obra'].includes(tipo) ? 'sala' : !galerada && lugares.length >= 3 && conLugar.length * 2 >= vivos.length ? 'mapa' : 'noticia';
      const nombra = [(vivos.find(h => lista(h.vistas).some(v => v.corrige)) || vivos[0]).id].concat(entrada ? [entrada.id] : []);
      if (forma === 'campo') { const z = lista(p.piezas).find(x => x.tipo === 'equipo'), eq = z ? limpia(z.corto || z.nombre) : ''; pon('construir', { verbo: 'Monta', texto: `Monta tu once${eq ? ' del ' + eq : ''}`, hace: 'Un campo vacío: pones tú los jugadores y and also te dice lo que sabe de cada uno.', deja: 'obra', forma: 'campo', vista: '', gasta: 0, nombra: nombra.concat(z ? [z.id] : []), accion: { op: 'lamina', forma: 'campo' } }); }
      else if (forma === 'mapa' || forma === 'dias') pon('construir', { verbo: 'Monta', texto: forma === 'dias' ? 'Repártelo en días' : 'Monta tu mapa', hace: 'Pones tú los sitios; and also avisa si algo choca.', deja: 'obra', forma, vista: forma === 'mapa' ? 'mapa' : '', gasta: 0, nombra, accion: { op: 'lamina', forma } });
      else { const f = ['apuntes', 'sala'].includes(forma) ? forma : 'noticia'; const de = deAsunto((entrada && entrada.original) || p.titulo); pon('construir', { verbo: f === 'sala' ? 'Monta' : f === 'apuntes' ? 'Haz' : 'Escribe', texto: f === 'apuntes' ? `Haz tus apuntes${de ? ' ' + de : ''}` : f === 'sala' ? 'Monta tu sala' : 'Escribe tu noticia', hace: 'Eliges los hechos y escribes; la guarda comprueba cada cifra. El borrador con IA, solo si lo pides.', deja: 'obra', forma: f, vista: '', gasta: 0, nombra, accion: { op: 'redactar', forma: f, seleccion: vivos.map(h => h.id) } }); }
    }
    // 4. una serie oficial con dos puntos: «Desde cuándo sube el euríbor» (mirarlo es gratis; llenar el hueco es investigar)
    const t = tendencia(p, vivos);
    if (t) { const hueco = huecosDe(p, o).find(a => a.tipo === 'hueco' && [a.desde, a.hasta].every(id => [t.a.id, t.b.id].includes(id) || H.has(id))) || null; pon('serie', { verbo: 'Mira', texto: t.texto, hace: `Abre Tiempo con ${t.s.sujeto} (${t.s.organismo}) y el hueco entre medias. Mirarlo es gratis; llenar el hueco es investigar.`, deja: 'vista', vista: 'tiempo', gasta: 0, nombra: [t.a.id, t.b.id], accion: Object.assign({ op: 'vista', vista: 'tiempo', serie: t.s.id }, hueco ? { hueco } : { hueco: { tipo: 'hueco', desde: t.a.id, hasta: t.b.id, pregunta: '¿' + t.texto + '?' } }) }); }
    // 5. lo tuyo: lo que la IA vio que te sirve apuntar («Apunta tu revisión»), en verde y sin IA
    const apunta = lista(p.entradas).map(e => limpia(e.apunta)).filter(Boolean).slice(-1)[0];
    if (apunta && entrada) pon('nota', { verbo: 'Apunta', texto: apunta, hace: 'Una nota tuya, en verde, y el diario te espera con el dato. Sin IA.', deja: 'nota', vista: '', gasta: 0, nombra: [entrada.id], accion: { op: 'nota', sobre: entrada.id } });
    // 6. seguir con lo que ya hay (gratis), dicho como lo diría una persona
    // lo corregido: lo que llegó y «no es así» o es «a medias»
    const malas = new Set(lista(p.entradas).flatMap(e => lista(e.afirmaciones).concat(e.premisa ? [e.premisa] : [])).filter(a => a && ['no es así', 'a medias'].includes(a.veredicto) && a.hecho).map(a => a.hecho));
    const corregidos = vivos.filter(h => malas.has(h.id) || lista(h.vistas).some(x => x.corrige));
    if (galerada && corregidos.length) pon('seguir', { verbo: 'Manda', texto: 'Manda la corrección', hace: 'Lo que te llegó, con las marcas del corrector y el dato bueno encima, listo para devolverlo.', deja: 'vista', vista: '', gasta: 0, nombra: [entrada.id, corregidos[0].id], accion: { op: 'compartir', entrada: entrada.id } });
    const conFecha = vivos.filter(h => /^\d{4}/.test(h.fecha || ''));
    if (p.modo === 'estudiar' && conFecha.length >= 3) pon('seguir', { verbo: 'Ordena', texto: 'Ordénalo en el tiempo', hace: 'Tiempo con tus hechos, y los huecos a la vista. Sin IA.', deja: 'vista', vista: 'tiempo', gasta: 0, nombra: conFecha.slice(0, 3).map(h => h.id), accion: { op: 'vista', vista: 'tiempo' } });
    const conLugar = vivos.filter(h => h.lugar && h.lugar.nombre), lugares = [...new Set(conLugar.map(h => h.lugar.nombre))];
    if (lugares.length >= 3 && !galerada) pon('seguir', { verbo: 'Mira', texto: p.forma === 'dias' || tipo === 'plan' ? 'Junta lo que está cerca' : 'Míralo en el mapa', hace: p.forma === 'dias' || tipo === 'plan' ? 'Agrupa lo que se puede hacer andando en una tarde. Sin IA: son distancias.' : 'El Mapa con los sitios que ya tienes.', deja: 'vista', vista: 'mapa', gasta: 0, nombra: conLugar.slice(0, 3).map(h => h.id), accion: { op: 'vista', vista: 'mapa' } });
    const voces = lista(p.voces).filter(x => S.quienDe ? S.quienDe(x.quien) : x.quien); // solo las que tienen nombre (fase 4: separar.quienDe)
    if (voces.length >= 2) pon('seguir', { verbo: 'Mira', texto: 'Quién dice qué', hace: 'Las voces con nombre, apartadas de los hechos.', deja: 'vista', vista: 'red', gasta: 0, nombra: voces.slice(0, 2).map(x => x.id).concat(vivos.slice(0, 1).map(h => h.id)), accion: { op: 'vista', vista: 'red', voces: voces.map(x => x.id) } });
    // 7. las preguntas para seguir: las escribe la IA; el código tira las de fuera, las de etiqueta, las políticas y las mal formadas
    abiertos.forEach(l => {
      if (malFormada(sinSignos(l.pregunta))) return;
      const desde = ix => (ix && (H.has(ix) || lista(p.entradas).some(e => e.id === ix)) ? [ix] : []);
      pon('hilo', { verbo: 'Investiga', texto: l.pregunta, hace: 'Busca en fuentes fiables y trae hechos nuevos, enganchados a lo que ya tienes.', deja: 'hecho', vista: vistaDe(l.pregunta), gasta: 'hilo', nombra: [l.id].concat(desde(l.desde), cercanos(p, l.pregunta, 2)), accion: { op: 'investigar', hilo: l.id } });
    });
    // 8. el hueco de la obra empezada: el primer epígrafe vacío, si cabe en un botón
    lista(p.obras).filter(b => b.tipo === 'relato').forEach(b => {
      const i = lista(b.apartados).findIndex(a => !lista(a.parrafos).length); if (i < 0) return;
      const tit = limpia(b.apartados[i].titulo).replace(/^(\d+|[IVXL]+)[.)]\s*/, '');
      pon('obra', { verbo: 'Llena', texto: `Llena «${tit}»`, hace: 'Busca hechos con fuente para ese apartado.', deja: 'hecho', vista: '', gasta: 'hilo', nombra: [b.id], accion: { op: 'investigar', hueco: { tipo: 'apartado', obra: b.id, apartado: i, pregunta: tit } } });
    });
    // 9. repasar (estudio) y confirmar lo que falta (lo que cambia y solo tiene una fuente)
    if (p.modo === 'estudiar' && vivos.length >= 3) pon('repasar', { verbo: 'Repasa', texto: 'Ponte a prueba', hace: 'Preguntas sacadas de tus hechos, sin IA. Las que falles vuelven en el repaso.', deja: 'vista', vista: '', gasta: 0, nombra: vivos.slice(0, 6).map(h => h.id), accion: { op: 'repasar', hechos: vivos.map(h => h.id) } });
    const flojos = vivos.filter(h => h.cambia && h.estado !== 'confirmado');
    if (!galerada && flojos.length >= 2) pon('confirma', { verbo: 'Confirma', texto: 'Confirma lo que falta', hace: 'Busca la fuente oficial de lo que aún no está confirmado.', deja: 'hecho', vista: '', gasta: 'hilo', nombra: flojos.slice(0, 4).map(h => h.id), accion: { op: 'investigar', hueco: { tipo: 'comprobar', ids: flojos.map(h => h.id) } } });
    return out;
  }

  function opciones(p, o) {
    o = o || {}; p = p || {};
    const ix = indice(p), modelo = o.modelo || 'claude-haiku-5-5';
    const buenas = [], vistas = new Set();
    for (const c of candidatas(p, o)) {
      cierra(c, modelo);
      if (revisa(p, c, ix, c.permite).length) continue;
      const k = c.accion.op + ':' + JSON.stringify(c.accion.hilo || (c.accion.hueco && (c.accion.hueco.pregunta || c.accion.hueco.tipo)) || c.accion.obra || c.accion.id || c.accion.vista || c.accion.proyecto || c.accion.sobre || '');
      if (vistas.has(k) || buenas.some(b => S.parecido(b.texto, c.texto) >= .7)) continue;
      if (c.fuente === 'hilo' && buenas.some(b => (b.fuente === 'vence' && (b.hilo === c.accion.hilo || c.nombra.includes(b.nombra[0]))) || (b.fuente === 'serie' && /desde cuando|cuando empez/.test(sinAcentos(c.texto))))) continue; // ya está esa fecha o esa serie
      vistas.add(k); buenas.push(c);
    }
    // de 3 a 5: una de cada fuente primero (en el orden del contrato), sin más de dos hilos; luego, lo que quede
    const cupo = { vence: 1, otros: 1, hilo: 2, construir: 1, serie: 1, nota: 1, obra: 1, repasar: 1, seguir: 2, confirma: 1 };
    const elegidas = [], usa = {};
    const toma = c => { elegidas.push(c); usa[c.fuente] = (usa[c.fuente] || 0) + 1; };
    const orden = ['vence', 'otros', 'construir', 'serie', 'nota', 'seguir', 'hilo', 'obra', 'repasar', 'hilo', 'confirma', 'seguir'];
    for (const f of orden) { if (elegidas.length >= 5) break; const c = buenas.find(b => b.fuente === f && !elegidas.includes(b) && (usa[f] || 0) < cupo[f]); if (c) toma(c); }
    for (const c of buenas) { if (elegidas.length >= 3) break; if (!elegidas.includes(c)) toma(c); }
    // al menos una construye y al menos una no gasta
    if (!elegidas.some(c => c.deja === 'obra')) { const c = buenas.find(b => b.deja === 'obra'); if (c) { if (elegidas.length >= 5) elegidas.pop(); elegidas.push(c); } }
    if (!elegidas.some(c => !c.gasta)) { const c = buenas.find(b => !b.gasta && !elegidas.includes(b)); if (c) { if (elegidas.length >= 5) elegidas.splice(elegidas.findIndex(x => x.deja !== 'obra'), 1); elegidas.push(c); } }
    const fin = elegidas.slice(0, 5);
    // sin bastantes (un desgranado sin hechos todavía): las de forma, que nombran la entrada
    if (fin.length < 3) { const e = lista(p.entradas).slice(-1)[0]; if (e) deForma(e.tipo, { texto: e.original, id: e.id }).forEach(c => { if (fin.length < 3 && !fin.some(x => x.texto === c.texto || (c.accion.op === x.accion.op && ['redactar', 'lamina'].includes(c.accion.op))) && !revisa(p, c, ix).length) fin.push(c); }); }
    return fin.map((c, i) => { const r = Object.assign({ id: 'o' + (i + 1) }, c); delete r.fuente; delete r.permite; delete r.hilo; return r; });
  }

  // ---------- el primer tiempo: plantilla por tipo, sin IA, con la voz del listón ----------
  function deForma(tipo, comienzo) {
    comienzo = typeof comienzo === 'string' ? { texto: comienzo } : (comienzo || {});
    const t = limpia(comienzo.texto), id = comienzo.id || 'entrada';
    const equipo = (/^([A-ZÁÉÍÓÚÑ][\wÁÉÍÓÚáéíóúñ. ]+?)\s+(\d+\s*[-–]\s*\d+|[-–]|vs\.?|contra)\s/.exec(t) || [])[1];
    const de = deAsunto(t);
    const O = (verbo, texto, deja, extra) => cierra(Object.assign({ verbo, texto, hace: '', deja, vista: '', forma: '', gasta: 0, nombra: [id], accion: { op: 'vista', vista: '' } }, extra), 'claude-haiku-5-5');
    const L = {
      plan: [O('Reparte', 'Repártelo en días', 'obra', { forma: 'dias', accion: { op: 'lamina', forma: 'dias' } }), O('Mira', 'Míralo en el mapa', 'vista', { vista: 'mapa', accion: { op: 'vista', vista: 'mapa' } }), O('Confirma', 'Confirma lo que falta', 'hecho', { gasta: 'hilo', accion: { op: 'investigar', pregunta: t } })],
      partido: [O('Monta', `Pon tu once${equipo ? ' del ' + equipo : ''}`, 'obra', { forma: 'campo', accion: { op: 'lamina', forma: 'campo' } }), O('Ordena', 'Ordénalo en el tiempo', 'vista', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } }), O('Investiga', `Cómo llega${equipo ? ' el ' + equipo : 'n los dos'} al partido`, 'hecho', { gasta: 'hilo', accion: { op: 'investigar', pregunta: t } })],
      fichaje: [O('Monta', 'Monta tu once', 'obra', { forma: 'campo', accion: { op: 'lamina', forma: 'campo' } }), O('Espera', 'Sigue la fecha que lo decide', 'fecha', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } }), O('Ordena', 'Ordénalo en el tiempo', 'vista', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } })],
      cita: [O('Comprueba', 'De quién es de verdad', 'hecho', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } }), O('Monta', 'Monta tu sala', 'obra', { forma: 'sala', accion: { op: 'redactar', forma: 'sala' } }), O('Manda', 'Manda la corrección', 'vista', { accion: { op: 'compartir', entrada: id } })],
      obra: [O('Monta', 'Monta tu sala', 'obra', { forma: 'sala', accion: { op: 'redactar', forma: 'sala' } }), O('Investiga', 'Qué idea hay debajo', 'hecho', { vista: 'red', gasta: 'hilo', accion: { op: 'investigar', pregunta: t } }), O('Ordena', 'Ordénalo en el tiempo', 'vista', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } })],
      tema: [O('Haz', `Haz tus apuntes${de ? ' ' + de : ''}`, 'obra', { forma: 'apuntes', accion: { op: 'redactar', forma: 'apuntes' } }), O('Ordena', 'Ordénalo en el tiempo', 'vista', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } }), O('Mira', 'Míralo en el mapa', 'vista', { vista: 'mapa', accion: { op: 'vista', vista: 'mapa' } })],
      pregunta: [O('Escribe', 'Escribe tu respuesta', 'obra', { forma: 'noticia', accion: { op: 'redactar', forma: 'noticia' } }), O('Comprueba', 'Qué da por hecho', 'hecho', { accion: { op: 'vista', vista: '' } }), O('Ordena', 'Ordénalo en el tiempo', 'vista', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } })],
      idea: [O('Escribe', 'Escribe tu argumento', 'obra', { forma: 'noticia', accion: { op: 'redactar', forma: 'noticia' } }), O('Investiga', 'Qué tendría que ser verdad', 'hecho', { gasta: 'hilo', accion: { op: 'investigar', pregunta: t } }), O('Ordena', 'Ordénalo en el tiempo', 'vista', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } })],
      separar: [O('Manda', 'Manda la corrección', 'vista', { accion: { op: 'compartir', entrada: id } }), O('Escribe', 'Escribe tu noticia', 'obra', { forma: 'noticia', accion: { op: 'redactar', forma: 'noticia' } }), O('Ordena', 'Ordénalo en el tiempo', 'vista', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } })]
    };
    const k = L[tipo] ? tipo : tipo === 'duda' ? 'pregunta' : ['articulo', 'titular', 'mensaje', 'captura', 'comentario'].includes(tipo) ? 'separar' : 'tema';
    return L[k].map((c, i) => Object.assign({ id: 'f' + (i + 1) }, c));
  }

  // ---------- las reglas, para las pruebas y para quien quiera comprobar una lista ----------
  function valida(p, ops, o) {
    o = o || {}; const ix = indice(p || {}), problemas = [];
    const l = lista(ops);
    if (l.length < 3 || l.length > 5) problemas.push(`regla 1: ${l.length} opciones`);
    if (!l.some(x => x.deja === 'obra')) problemas.push('regla 2: ninguna deja una obra');
    if (!l.some(x => !x.gasta)) problemas.push('regla 2: todas gastan');
    l.forEach(x => revisa(p, x, ix, lista(o.otros).map(y => y.titulo)).forEach(m => problemas.push(`«${x.texto}»: ${m}`)));
    l.forEach(x => { const c = cierra(Object.assign({}, x), o.modelo); if (c.usd !== x.usd || c.vista !== x.vista) problemas.push(`regla 5: «${x.texto}» trae vista o coste que no son del código`); });
    // una fecha solo si es un pendiente de verdad: la opción que deja una fecha nombra un hecho con «vence» futuro
    l.filter(x => x.deja === 'fecha' && x.accion && x.accion.vence).forEach(x => { const h = lista(p && p.hechos).find(y => y.id === x.nombra[0]); if (!h || h.vence !== x.accion.vence) problemas.push(`«${x.texto}»: deja una fecha que no es un pendiente del proyecto`); });
    return { ok: !problemas.length, problemas };
  }

  const api = { opciones, deForma, valida, suenaAPlantilla, politico, etiqueta, malFormada, deAsunto, USD, GENERICAS, PLANTILLAS };
  if (nodo) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).opciones = api;
})(typeof window !== 'undefined' ? window : globalThis);
