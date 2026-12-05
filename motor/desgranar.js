// and also · MOTOR · desgranar: una semilla (una pregunta, una idea, un tema, un partido, un plan…) se abre en sus piezas (contrato § 3.3)
// La misma llamada que separar (mismas herramientas: búsqueda en dominios fiables), con otras instrucciones, y la misma forma (Separacion),
// más la premisa (si es una pregunta que da algo por hecho), las piezas y la obra empezada con sus huecos vacíos:
//   desgranar(entrada, o) → Separacion { tipo, original, de_que_va, estado, afirmaciones: [], premisa, grano, dicho, paja, also, hilos,
//                                        piezas, obra, titulo, descartados, entrada, coste }
//   entrada: { texto, tipo?, de?, id?, cuando?, fechas?: { desde, hasta } }   o: { llama, hoy, modelo, busquedas, modo: 'informarme'|'estudiar', forma? }
// Reglas en código: un hecho sin fuente no es un hecho; lo que cambia (plantillas, fichajes, horarios, precios) solo con fuente reciente y fecha;
// en estudio, lo dicho es contenido (voces) y nunca paja. Funciona en el navegador (window.andalsoMotor.desgranar) y en Node (require).
(function (raiz) {
  const S = typeof module !== 'undefined' && module.exports ? require('./separar.js') : raiz.andalsoMotor.separar;
  const { limpia, sinAcentos } = S;
  const ENT = () => (typeof module !== 'undefined' && module.exports ? require('./entidades.js') : (raiz.andalsoMotor || {}).entidades);
  const FORMAS = ['apuntes', 'sala', 'campo', 'dias', 'mapa', 'noticia'];
  const TIPOS_PIEZA = ['persona publica', 'lugar', 'obra', 'evento', 'concepto', 'organismo', 'equipo'];
  const RECIENTE = 120; // días: lo que cambia necesita una fuente así de reciente
  const lista = x => (Array.isArray(x) ? x : []);
  // los sujetos de un texto: sus palabras con contenido (raíz de 5 letras) y sus siglas, sin las que no dicen de qué va nada
  const GENERICO = new Set('jornada partido partida temporada equipo equipos liga puntos punto goles victoria derrota resultado clasificacion historia tema temas datos dato fecha fechas parte parte anos meses semana semanas hecho hechos sobre segun desde hasta entre durante tiene tienen plan planes'.split(' '));
  const sujetos = t => { const out = new Set(); S.palabras(t).forEach(w => { if (!GENERICO.has(w) && !GENERICO.has(w + 's') && !/^\d+$/.test(w)) out.add(w.slice(0, 5)); }); (String(t || '').match(/\b[A-ZÁÉÍÓÚÑ]{2,5}\b/g) || []).forEach(x => out.add(sinAcentos(x))); return out; };
  const DIA = 864e5;
  // la forma de la obra la pone el código según el comienzo; la IA solo propone cuando el tipo no lo dice
  const FORMA_DE = { plan: 'dias', partido: 'campo', fichaje: 'campo', obra: 'sala', pregunta: 'noticia', duda: 'noticia' };
  // los once puestos de un 4-3-3, en un campo de 0 a 100 (x a lo ancho, y desde la portería propia)
  const ONCE = [['Portero', 50, 6], ['Lateral derecho', 85, 26], ['Central derecho', 62, 20], ['Central izquierdo', 38, 20], ['Lateral izquierdo', 15, 26], ['Mediocentro', 50, 42], ['Interior derecho', 72, 52], ['Interior izquierdo', 28, 52], ['Extremo derecho', 84, 76], ['Delantero centro', 50, 84], ['Extremo izquierdo', 16, 76]];

  const SISTEMA = (hoy, estudio) => {
    const reglas = S.REGLAS(hoy);
    return `Eres el motor de «and also». Alguien empieza un proyecto con una semilla: una pregunta, una idea, un tema, una película, un partido, un fichaje, un plan o una duda de estudio. No la contestas como un chat ni opinas: la DESGRANAS en sus piezas para que la persona construya con ellas (su once, su plan por días, sus apuntes, su sala, su mapa): hechos de partida con fuente, voces con nombre, las piezas de las que se habla y los huecos que quedan por llenar.

${reglas.slice(reglas.indexOf('Hoy es'), reglas.indexOf('Responde SOLO'))}12. Lo que cambia con el tiempo (plantillas, fichajes, cargos, horarios, precios, carteleras, el tiempo que hará) solo vale con una fuente reciente y con fecha de tu búsqueda. Si no la encuentras, no lo pongas como hecho: deja la pieza sin hechos.
13. Un hecho sin url de tu búsqueda no es un hecho. Lo que sabes de memoria y no has comprobado no va en «hechos».
14. Las preguntas no se juzgan; lo que dan por supuesto, sí (la premisa).${estudio ? `
15. Es para ESTUDIAR: los datos asentados, con fuente de referencia (manuales, fuentes primarias, BOE, Cervantes Virtual, universidades). Las fechas, exactas. Lo dicho (discursos, manifiestos, artículos de una ley, autores) es contenido y va en «voces» con su nombre, no se descarta.` : ''}

Responde SOLO con JSON válido entre <json> y </json>.`;
  };
  const HECHO = '{"enunciado":"","corto":"","pregunta":"","cifra":null,"fecha":"","lugar":null,"cambia":false,"vence":"","pendiente":"","serie":"","fuentes":[{"medio":"","url":"","fecha":""}],"piezas":[""],"epigrafe":""}';
  const PIDE = (tipo, estudio, forma, epigrafes) => `Desgrana esta semilla (es ${tipo === 'tema' ? 'un tema' : tipo === 'idea' ? 'una idea' : tipo === 'obra' ? 'una obra: película, libro o serie' : tipo === 'partido' ? 'un partido' : tipo === 'plan' ? 'un plan' : tipo === 'duda' ? 'una duda' : tipo === 'fichaje' ? 'un fichaje' : 'una pregunta'}${estudio ? ', para estudiar' : ''}). En este orden:
1. «titulo»: el título del proyecto, de 3 a 7 palabras, con las palabras de la persona.
2. «de_que_va»: en dos frases, de qué va y qué se puede construir con ello.
3. «premisa»: SOLO si es una pregunta que da algo por hecho (una cifra, un suceso): {"texto": el trozo copiado EXACTAMENTE de la pregunta, "veredicto": uno de los cinco, "porque": la prueba en 20 palabras, "fuentes": [...], "hecho": ${HECHO.replace(',"piezas":[""],"epigrafe":""', '')} con la versión correcta}. Si no da nada por hecho, null.
4. «hechos»: de 4 a 8 hechos de partida, comprobados en tu búsqueda, de los que más sirven para construir. Cada uno: «enunciado» (UNA frase que se entienda sola, con UN solo dato), «corto» (su nombre en 2 a 6 palabras), «pregunta» (la que contesta su dato, sin decir la respuesta: «¿En qué año se promulgó la Constitución de Cádiz?»), «cifra» ({"valor","hasta" si es horquilla,"unidad"} tal como sale en el enunciado, o null), «fecha» (AAAA, AAAA-MM o AAAA-MM-DD a la que se refiere), «lugar» ({"nombre","lat","lon"} si pasa en un sitio concreto, o null), «cambia» (true si es de lo que cambia), «vence» (AAAA-MM-DD si hay que volver a mirarlo porque depende de algo que aún no ha pasado y tiene día fijado; un año suelto no es un día), «pendiente» (solo si tiene «vence»: el suceso que se espera, como lo diría un editor, de 4 a 9 palabras: «Cuándo sale el IPC definitivo», «Sigue la ventana de julio»), «serie» (el id de la serie oficial, si lo es), «fuentes» (OBLIGATORIAS: medio, url de tu búsqueda, fecha), «piezas» (los nombres de las piezas de las que habla) y «epigrafe» (el apartado${forma === 'dias' ? ' o el día (AAAA-MM-DD)' : ''} al que pertenece, si lo hay).
5. «voces»: lo dicho con nombre (autores, organismos, figuras públicas; nunca personas privadas): {"quien","dice","fuente":{"medio","url","fecha"} o null}. De 0 a 4.
6. «piezas»: de 3 a 11 cosas sobre las que se construye (${forma === 'campo' ? 'los jugadores de la plantilla ACTUAL con fuente de estos días, el equipo, el estadio' : forma === 'dias' ? 'los planes y sitios, con su lugar' : forma === 'sala' ? 'las obras, autores e ideas' : 'lugares, obras, organismos, conceptos, eventos, figuras públicas'}): {"nombre","corto","tipo":"${TIPOS_PIEZA.join('|')}","lugar":{"nombre","lat","lon"} o null}. Una pieza puede quedarse sin hechos: se verá como «sin comprobar».
7. «obra»: ${epigrafes && epigrafes.length ? 'los epígrafes ya los ha dado la persona: no los cambies; pon {"forma":"' + forma + '"}' : forma === 'apuntes' || forma === 'sala' ? `{"forma":"${forma}","epigrafes":[de 3 a 6 ${forma === 'sala' ? 'paredes de la sala' : 'epígrafes del tema'}]}` : forma === 'campo' ? '{"forma":"campo","equipo":"el equipo del once"}' : forma === 'dias' ? '{"forma":"dias","desde":"AAAA-MM-DD","hasta":"AAAA-MM-DD"} si la semilla trae fechas' : `{"forma": una de ${FORMAS.filter(f => f !== 'campo' && f !== 'dias').join(', ')} (la que mejor deja construir con esto: un mapa si lo que importa son los sitios, una sala si es una historia que se recorre, unos apuntes si es para estudiar, una noticia si es una respuesta corta), "epigrafes": [de 3 a 5 apartados o paredes], "zona": {"lat","lon","zoom"} solo si es un mapa}`}.
8. «also»: lo que también es verdad y amplía la semilla, con los campos de un hecho y sus fuentes, o null.
9. «hilos»: 5 preguntas para seguir construyendo con ESTE asunto, como las escribiría un editor: cortas (de 3 a 9 palabras), bien formadas y que se puedan contestar con hechos comprobables («Cómo llega el Atlético al derbi», «Por qué cae la Constitución en 1814»). Nunca qué hará o debería hacer un gobierno o un partido, ni juicios sobre ellos; nunca las etiquetas del texto.
10. «apunta»: si a la persona le sirve apuntar algo suyo para seguirlo (su pensión de hoy, su fecha de examen), la opción en 2 a 4 palabras que empiezan por «Apunta» («Apunta tu pensión»); si no, vacío.
Sé breve en todo: la respuesta tiene que caber entera.

<json>{"titulo":"","de_que_va":"","premisa":null,"hechos":[${HECHO}],"voces":[{"quien":"","dice":"","fuente":null}],"piezas":[{"nombre":"","corto":"","tipo":"","lugar":null}],"obra":{"forma":"","epigrafes":[""]},"also":null,"hilos":["","","","",""],"apunta":""}</json>`;

  // ---------- lo que se saca en código, sin IA ----------
  // los epígrafes que pega la persona (un índice: «1. Antecedentes», «- Las Cortes»…) son suyos: mandan sobre los de la IA
  function epigrafesDe(texto) {
    const lineas = String(texto || '').split(/\n|;\s*(?=\d+[.)]\s)/).map(l => l.trim()).filter(Boolean);
    const ep = lineas.filter(l => /^(\d+[.)]|[-•·*]|[a-z][.)])\s+\S/i.test(l)).map(l => limpia(l.replace(/^(\d+[.)]|[-•·*]|[a-z][.)])\s+/i, '')).replace(/[.;:]$/, '')).filter(l => l.length > 2 && l.length < 120);
    if (ep.length >= 2) return ep.slice(0, 12);
    // «Índice: a, b, c y d» en una línea
    const m = /(?:índice|indice|epígrafes|epigrafes|apartados)\s*:\s*(.+)$/im.exec(String(texto || ''));
    if (m) { const p = m[1].split(/;|,|\sy\s/).map(x => limpia(x).replace(/[.]$/, '')).filter(x => x.length > 2); if (p.length >= 2) return p.slice(0, 12); }
    return [];
  }
  const reciente = (h, hoy) => { const lim = new Date(S.hoyISO(hoy)).getTime() - RECIENTE * DIA; const ok = f => { const t = Date.parse(String(f || '').length === 7 ? f + '-01' : f); return isFinite(t) && t >= lim; }; return (h.fuentes || []).some(f => ok(f.fecha)) || (String(h.fecha || '').length >= 7 && ok(h.fecha)); };
  function obraEmpezada(forma, j, ep, entrada, titulo, o) {
    const ahora = new Date().toISOString(), base = { id: '', creado: ahora, actualizado: ahora, comprobacion: null, publicada: null };
    const epi = (ep.length ? ep : (Array.isArray(j.epigrafes) ? j.epigrafes : []).map(limpia).filter(Boolean)).slice(0, 8);
    if (forma === 'apuntes' || forma === 'sala' || forma === 'noticia') return Object.assign(base, { tipo: 'relato', forma, titular: titulo, entradilla: '', seleccion: [], apartados: epi.map(t => ({ titulo: t, parrafos: [] })), nosabe: [], fuentes: [] });
    if (forma === 'dias') {
      const f = entrada.fechas || {}, d = S.fechaOK(f.desde || j.desde), h = S.fechaOK(f.hasta || j.hasta);
      return Object.assign(base, { tipo: 'lamina', forma, titular: titulo, fondo: { tipo: 'dias', desde: d.length === 10 ? d : '', hasta: h.length === 10 && h >= d ? h : '' }, sitios: [] });
    }
    if (forma === 'campo') return Object.assign(base, { tipo: 'lamina', forma, titular: titulo, fondo: { tipo: 'campo', equipo: limpia(j.equipo) || limpia((entrada.equipo || '')) }, sitios: ONCE.map(([texto, x, y], i) => ({ id: 'S' + (i + 1), pieza: '', hecho: '', texto, x, y, tuyo: false })) });
    if (forma === 'mapa') { const z = j.zona || {}, lat = S.numero(z.lat), lon = S.numero(z.lon); return Object.assign(base, { tipo: 'lamina', forma, titular: titulo, fondo: { tipo: 'mapa', zona: lat !== null && lon !== null && Math.abs(lat) <= 90 && Math.abs(lon) <= 180 ? { lat, lon, zoom: Math.max(1, Math.min(18, S.numero(z.zoom) || 5)) } : null }, sitios: [] }); }
    return null;
  }
  const hechoDe = (x, o) => {
    const d = S.datosHecho(x, o), fuentes = S.tipaFuentes(S.fuentesOK(x && x.fuentes), d.enunciado);
    return Object.assign(d, { fuentes, piezas: (Array.isArray(x && x.piezas) ? x.piezas : []).map(limpia).filter(Boolean).slice(0, 6), epigrafe: limpia(x && x.epigrafe) });
  };

  function normaliza(j, entrada, o) {
    o = o || {}; const estudio = o.modo === 'estudiar', original = limpia(entrada.texto), tipo = entrada.tipo || 'tema';
    const forma = FORMA_DE[tipo] && !(estudio && (tipo === 'duda' || tipo === 'pregunta')) ? FORMA_DE[tipo] : estudio ? 'apuntes' : (FORMAS.includes(o.forma) ? o.forma : FORMAS.includes(limpia(j.obra && j.obra.forma)) && !['campo', 'dias'].includes(limpia(j.obra.forma)) ? limpia(j.obra.forma) : 'noticia');
    const grano = [], descartados = [];
    // la premisa: lo que la pregunta da por hecho, con el mismo trato que una afirmación de separar
    let premisa = null; const p = j.premisa;
    if (p && limpia(p.texto)) {
      let veredicto = S.VEREDICTOS.includes(limpia(p.veredicto).toLowerCase()) ? limpia(p.veredicto).toLowerCase() : 'sin fuente', nota = '';
      const fuentes = S.fuentesOK(p.fuentes);
      if (['es así', 'a medias', 'no es así'].includes(veredicto) && !fuentes.length) { veredicto = 'sin fuente'; nota = 'Ha llegado sin fuente que lo respalde: pasa a «sin fuente».'; }
      const pos = S.localizar(original, limpia(p.texto), 0);
      const dh = ['es así', 'a medias', 'no es así'].includes(veredicto) ? hechoDe(Object.assign({}, typeof p.hecho === 'object' && p.hecho ? p.hecho : { enunciado: p.hecho }, { fuentes: p.fuentes }), o) : null;
      premisa = { id: 'p1', texto: limpia(p.texto), pos, literal: !!pos, clase: 'hecho', veredicto, porque: limpia(p.porque), quien: '', fuentes, hecho: dh && dh.enunciado ? dh.enunciado : '', nota };
      if (dh && dh.enunciado && dh.fuentes.length) grano.push(Object.assign(dh, { de: ['p1'], corrige: veredicto === 'no es así' ? 'p1' : '', also: false }));
    }
    (Array.isArray(j.hechos) ? j.hechos : []).forEach(x => {
      const h = hechoDe(x, o);
      if (!h.enunciado) return;
      if (!h.fuentes.length) return descartados.push({ enunciado: h.enunciado, por: 'sin fuente: no es un hecho' });
      if (h.cambia && !reciente(h, o.hoy)) return descartados.push({ enunciado: h.enunciado, por: `es de lo que cambia y no trae una fuente de los últimos ${RECIENTE} días` });
      if (grano.some(g => S.parecido(g.enunciado, h.enunciado) >= .8)) return;
      grano.push(Object.assign(h, { de: [], corrige: '', also: false }));
    });
    // fuera del asunto (11b): un hecho que no comparte sujeto con la semilla, su «de qué va», su título o sus piezas no entra como grano.
    // El also es aparte: puede ser vecino. La premisa tampoco se mira: sale de la propia pregunta.
    const asunto = sujetos([original, j.de_que_va, j.titulo].concat((Array.isArray(j.piezas) ? j.piezas : []).map(x => [x && x.nombre, x && x.corto, x && x.lugar && x.lugar.nombre].join(' '))).join(' '));
    for (let i = grano.length - 1; i >= 0; i--) {
      const h = grano[i]; if (lista(h.de).length) continue;
      const suyo = sujetos([h.enunciado, h.corto, h.lugar && h.lugar.nombre].concat(h.piezas || []).join(' '));
      if (asunto.size && ![...suyo].some(w => asunto.has(w))) { descartados.push({ enunciado: h.enunciado, por: 'fuera del asunto: no comparte sujeto con lo que llegó' }); grano.splice(i, 1); }
    }
    // otra entidad que se llama parecido (11c): el Athletic no es el Atlético; y un partido tiene que ser ESTE partido
    const EN = ENT(), ctx = EN ? EN.contexto(original, tipo, o.hoy) : null;
    if (ctx && ctx.ents.length) for (let i = grano.length - 1; i >= 0; i--) {
      const h = grano[i]; if (lista(h.de).length) continue;
      const r = EN.comprueba(h, ctx); if (!r.ok) { descartados.push({ enunciado: h.enunciado, por: 'otra entidad: ' + r.por }); grano.splice(i, 1); }
    }
    const al = j.also && typeof j.also === 'object' ? hechoDe(j.also.hecho && typeof j.also.hecho === 'object' ? Object.assign({}, j.also.hecho, { fuentes: j.also.fuentes || j.also.hecho.fuentes }) : j.also.enunciado ? j.also : { enunciado: j.also.hecho, fuentes: j.also.fuentes }, o) : null;
    const alOK = al && al.enunciado && al.fuentes.length && !(al.cambia && !reciente(al, o.hoy)) && (!ctx || !ctx.ents.length || EN.comprueba(al, ctx).ok);
    if (alOK) grano.push(Object.assign(al, { de: [], corrige: '', also: true }));
    grano.forEach((h, i) => { h.id = 'h' + (i + 1); h.estado = S.estadoFuentes(h.fuentes, h.enunciado); });
    // las piezas: nunca con datos propios; lo que se sabe de ellas son sus hechos
    const vistas = new Set();
    const piezas = (Array.isArray(j.piezas) ? j.piezas : []).map(x => {
      const nombre = limpia(x && x.nombre); if (!nombre || vistas.has(sinAcentos(nombre))) return null; vistas.add(sinAcentos(nombre));
      const l = x.lugar, lat = l && S.numero(l.lat), lon = l && S.numero(l.lon);
      return { nombre, corto: limpia(x.corto) || nombre, tipo: TIPOS_PIEZA.includes(sinAcentos(x.tipo)) ? sinAcentos(x.tipo) : 'concepto', lugar: l && lat !== null && lon !== null && Math.abs(lat) <= 90 && Math.abs(lon) <= 180 && !(lat === 0 && lon === 0) ? { nombre: limpia(l.nombre) || nombre, lat, lon } : null, ahora: null, horario: null, origen: 'motor' };
    }).filter(Boolean).filter(z => !ctx || !ctx.ents.length || EN.comprueba({ enunciado: z.nombre, lugar: z.lugar }, ctx).ok).slice(0, 16);
    // las piezas que nombran los hechos y no estaban en la lista, también
    grano.forEach(h => h.piezas.forEach(n => { if (!vistas.has(sinAcentos(n))) { vistas.add(sinAcentos(n)); piezas.push({ nombre: n, corto: n, tipo: 'concepto', lugar: null, ahora: null, horario: null, origen: 'motor' }); } }));
    const dicho = (Array.isArray(j.voces) ? j.voces : []).filter(v => v && limpia(v.quien) && limpia(v.dice)).slice(0, 6).map((v, i) => {
      const f = v.fuente && S.fuentesOK([v.fuente])[0];
      return { id: 'v' + (i + 1), texto: limpia(v.dice), quien: limpia(v.quien), porque: '', fuente: f || null };
    });
    // la paja: solo una premisa que no se sostiene. En estudio, lo dicho es contenido y nunca va aquí
    const paja = premisa && ['no es así', 'a medias', 'sin fuente'].includes(premisa.veredicto) ? [{ id: 'p1', texto: premisa.texto, veredicto: premisa.veredicto, por: premisa.porque || premisa.nota }] : [];
    const titulo = limpia(j.titulo).slice(0, 80) || original.slice(0, 60);
    const ep = epigrafesDe(entrada.texto);
    return {
      tipo, original, titulo, de_que_va: limpia(j.de_que_va), estado: null, lectura: '',
      afirmaciones: [], premisa, grano, dicho, paja,
      also: alOK ? { hecho: al.enunciado, fuentes: al.fuentes } : null,
      hilos: (Array.isArray(j.hilos) ? j.hilos : []).map(limpia).filter(q => q && q.length <= 120).slice(0, 5),
      apunta: S.apuntaDe ? S.apuntaDe(j.apunta) : '',
      piezas, obra: obraEmpezada(forma, j.obra || {}, forma === 'apuntes' || forma === 'sala' ? ep : [], entrada, titulo, o), descartados
    };
  }

  async function desgranar(entrada, o) {
    o = o || {}; const t0 = Date.now();
    if (!o.llama) return { error: 'sin IA' };
    entrada = Object.assign({ id: 'e' + Math.random().toString(36).slice(2, 9), cuando: new Date().toISOString() }, entrada);
    const estudio = o.modo === 'estudiar', tipo = entrada.tipo || 'tema';
    const forma = FORMA_DE[tipo] && !(estudio && (tipo === 'duda' || tipo === 'pregunta')) ? FORMA_DE[tipo] : estudio ? 'apuntes' : (FORMAS.includes(o.forma) ? o.forma : '');
    const ep = epigrafesDe(entrada.texto);
    const de = entrada.de ? `\nLe llega por: ${limpia(entrada.de)}.` : '';
    const fechas = entrada.fechas && entrada.fechas.desde ? `\nFechas del plan: del ${entrada.fechas.desde} al ${entrada.fechas.hasta}.` : '';
    const ents = ENT() ? ENT().instrucciones(entrada.texto, tipo) : '';
    const cuerpo = { model: o.modelo || S.MODELO, max_tokens: o.maxTokens || 5000, system: SISTEMA(o.hoy, estudio), messages: [{ role: 'user', content: [{ type: 'text', text: 'La semilla, tal como la ha escrito la persona:\n«' + entrada.texto + '»' + de + fechas + (ep.length ? '\nSus epígrafes: ' + ep.join(' · ') : '') + (ents ? '\n' + ents : '') }, { type: 'text', text: PIDE(tipo, estudio, forma, ep) }] }], tools: [Object.assign({ type: 'web_search_20260209', name: 'web_search', max_uses: o.busquedas || 3 }, o.fiables === false ? {} : { allowed_domains: S.FIABLES() })] };
    const r = await o.llama(cuerpo);
    const sep = normaliza(S.sacarJSON(S.textoDe(r)), entrada, o);
    sep.entrada = { id: entrada.id, cuando: entrada.cuando, de: limpia(entrada.de), url: '', titulo: '', medio: '', huella: entrada.huella || S.huellaEntrada({ texto: entrada.texto }) };
    sep.coste = { segundos: Math.round((Date.now() - t0) / 100) / 10, llamadas: 1, busquedas: S.busquedasDe(r), modelo: (r && r.model) || cuerpo.model, modelo_real: S.modeloReal(r, cuerpo.model), usd: S.usdDe(r, cuerpo.model), cache: false };
    return sep;
  }

  const api = { desgranar, normaliza, epigrafesDe, obraEmpezada, sujetos, SISTEMA, PIDE, FORMAS, FORMA_DE, ONCE, TIPOS_PIEZA, RECIENTE };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).desgranar = api;
})(typeof window !== 'undefined' ? window : globalThis);
