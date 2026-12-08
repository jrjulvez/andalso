// and also · motor de ESCENARIOS: la IA no escribe capítulos, añade CAPAS a un escenario.
// Escenarios: mapa, plan, campo, constelacion, museo (docs/REPLANTEAMIENTO.md). Lo usan la página (mesa/v2/) y el bucle (herramientas/bucle/).
(function (raiz) {
  const SISTEMA = 'Eres el motor de and also. Responde SOLO con JSON dentro de <json></json>.';
  const TIPOS = ['mapa', 'plan', 'campo', 'constelacion', 'museo', 'hecho', 'pregunta'];
  // los casos base (CONCEPTO.md): lo que se trae se ARTICULA alrededor de su centro, y cada tipo con su forma propia.
  // escenario 'hecho' (el centro es un hecho con su comprobación) o 'pregunta' (el centro es lo que se sabe y lo que no).
  // lados: [clave, rótulo, sitio en la pantalla ancha (izq, der, arr, aba; «dos» = a los dos lados, como un debate), qué va ahí]
  const FORMAS = {
    noticia: { esc: 'hecho', amb: 'archivo', nombre: 'Una noticia', lados: [
      ['explica', 'De dónde viene', 'izq', 'causas y antecedentes, cómo se calcula o cómo se llegó aquí'],
      ['voces', 'Quién dice qué', 'arr', 'quién dice qué, con nombre (instituciones, partes, expertos); también lo que dice lo que ha llegado, con su comprobación; todas las partes si hay enfrentadas; "marca":"opinión" si valora'],
      ['provoca', 'A quién le toca', 'der', 'qué provoca ahora y a quién le toca, con cifras concretas'],
      ['viene', 'Lo que viene', 'der', 'las próximas fechas que lo deciden, con "fecha" AAAA-MM-DD y "marca":"previsto"'],
      ['falta', 'Lo que no se sabe', 'aba', 'lo que falta por saber ("n" en forma de pregunta corta)']] },
    historia: { esc: 'hecho', amb: 'galeria', nombre: 'Un hecho histórico', lados: [
      ['explica', 'De dónde viene', 'izq', 'las causas y lo que pasó antes'],
      ['voces', 'Quién lo cuenta', 'arr', 'las fuentes de la época y los historiadores que lo cuentan o lo discuten, con nombre; "marca":"opinión" en las interpretaciones'],
      ['provoca', 'Lo que provocó', 'der', 'lo que provocó y a quién le tocó'],
      ['viene', 'Lo que vino después', 'der', 'lo que vino después, cada uno con su año en "fecha" (AAAA)'],
      ['falta', 'Lo que no se sabe', 'aba', 'lo que los historiadores discuten o no saben ("n" en forma de pregunta corta)']] },
    decision: { esc: 'hecho', amb: 'archivo', nombre: 'Una decisión', lados: [
      ['dice', 'Lo que dice', 'izq', 'lo que dice, punto por punto, en palabras claras (sin jerga)'],
      ['voces', 'Quién opina qué', 'arr', 'quién la defiende y quién la critica, con nombre y sus palabras; todas las partes; "marca":"opinión"'],
      ['cambia', 'Lo que cambia', 'der', 'lo que cambia desde ahora respecto a lo de antes'],
      ['afecta', 'A quién afecta', 'der', 'a quién afecta y cómo, con cifras si las hay'],
      ['viene', 'Lo que viene', 'aba', 'recursos, plazos y fechas que vienen, con "fecha" y "marca":"previsto"']] },
    filosofia: { esc: 'pregunta', amb: 'cielo', nombre: 'Una pregunta filosófica', sabe: 'En qué hay acuerdo', nosabe: 'Lo que se discute', lados: [
      ['posturas', 'Las posturas', 'dos', 'las grandes respuestas, enfrentadas (2 a 4), cada una con quién la defiende en "quien" y "marca":"opinión"'],
      ['autores', 'Quién lo pensó', 'arr', 'los autores y las obras clave, con su año en "fecha" (AAAA)'],
      ['argumentos', 'Los argumentos', 'aba', 'los argumentos y experimentos mentales más fuertes de cada lado'],
      ['abierto', 'Lo que no se sabe', 'aba', 'lo que sigue abierto, también lo que dice la ciencia hoy ("n" en forma de pregunta corta)']] },
    geopolitica: { esc: 'pregunta', amb: 'archivo', nombre: 'Una duda geopolítica', lados: [
      ['historia', 'De dónde viene', 'izq', 'la historia que lo explica, con años'],
      ['actores', 'Quién está en juego', 'arr', 'los países, bloques y organismos implicados (en "quien" su posición); neutralidad: todos'],
      ['intereses', 'Qué se juega cada uno', 'der', 'qué se juega cada actor: territorio, comercio, seguridad, con cifras'],
      ['sostienen', 'Los datos', 'izq', 'los datos que lo sostienen, comprobados y con fuente'],
      ['abierto', 'Qué puede pasar', 'aba', 'escenarios posibles y fechas que lo decidirán; nada de predicciones como hechos ("especulativo":true)']] },
    ia: { esc: 'pregunta', amb: 'ciencia', nombre: 'Una pregunta sobre la IA', lados: [
      ['sostienen', 'Lo que ya se sabe', 'izq', 'lo que ya pasa hoy, con datos y fuente'],
      ['posturas', 'Quién espera qué', 'arr', 'quién espera qué (empresas, investigadores, reguladores), con nombre y "marca":"opinión"; todas las posturas'],
      ['depende', 'De qué depende', 'der', 'de qué depende (técnica, dinero, energía, leyes)'],
      ['viene', 'Lo que viene', 'der', 'fechas y anuncios confirmados, con "fecha" y "marca":"previsto"'],
      ['abierto', 'Lo que nadie sabe aún', 'aba', 'lo que nadie sabe aún ("n" en forma de pregunta corta)']] },
    pregunta: { esc: 'pregunta', amb: 'cielo', nombre: 'Una pregunta', lados: [
      ['sostienen', 'Lo que la sostiene', 'izq', 'los hechos que la sostienen, con "marca" y "fuente"'],
      ['posturas', 'Las posturas', 'arr', 'quién responde qué, con "quien" y "marca":"opinión"; todas las partes'],
      ['depende', 'De qué depende', 'der', 'de qué depende la respuesta'],
      ['abierto', 'Lo que sigue abierto', 'aba', 'lo que sigue abierto ("n" en forma de pregunta corta); si hay fecha en que se sabrá, "fecha" y "marca":"previsto"']] }
  };
  const formaDe = (forma, esc) => FORMAS[forma] || (esc === 'pregunta' ? FORMAS.pregunta : FORMAS.noticia);
  const LADOS = { hecho: FORMAS.noticia.lados, pregunta: FORMAS.pregunta.lados };
  // el tipo de lo que se trae, sin IA (por sus palabras); la IA no lo cambia
  const sinAc = x => String(x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function reconoceForma(texto, esc) {
    const t = ' ' + sinAc(texto) + ' ', preg = /\?|^\s*¿/.test(texto) || esc === 'pregunta';
    if (/\b(sentencia|tribunal|supremo|constitucional|audiencia nacional|fallo|condena|condenad|absuelv|absolucion|juez|jueza|recurso|real decreto|decreto|boe|ley de|nueva ley|aprueba|aprobad|deroga|ha decidido|decision de|que significa que|regulacion|reglamento)\b/.test(t)) return 'decision';
    if (/\b(ia|i\.a\.|inteligencia artificial|chatgpt|claude|gemini|openai|anthropic|agi|superinteligencia|robots?|algoritmos?|modelos de lenguaje|automatizacion)\b/.test(t)) return 'ia';
    if (/\b(taiwan|china|rusia|ucrania|otan|israel|gaza|palestin|iran|siria|estados unidos|eeuu|trump|geopolit|aranceles?|sahara|marruecos|venezuela|corea|india|pakistan|onu|union europea|groenlandia|artico|petroleo|mar de|estrecho de|fronteras?|sanciones)\b/.test(t)) return preg ? 'geopolitica' : 'noticia';
    if (preg && /\b(libre albedrio|sentido de la vida|conciencia|moral|etica|existe dios|dios|alma|felicidad|filosof|la verdad|justicia|belleza|libertad|identidad|la muerte|el bien|el mal|destino|tiempo existe|realidad|el yo)\b/.test(t)) return 'filosofia';
    const anos = (t.match(/\b(1[0-9]{3}|[1-9][0-9]{0,2})\b(?! ?%| ?euros| ?€)/g) || []).map(Number).filter(a => a < 2000);
    if (!preg && (anos.length || /\b(siglo|imperio|edad media|romanos?|griegos?|reconquista|guerra civil|revolucion|batalla|rey |reina |faraon|dinastia|a\. ?c\.|d\. ?c\.)\b/.test(t))) return 'historia';
    if (preg) return /\b(siglo|imperio|historia|antigu|edad media|romanos?|batalla|por que cayo|por que se perdio)\b/.test(t) ? 'pregunta' : 'pregunta';
    return 'noticia';
  }
  const MARCAS = ['comprobado', 'sin confirmar', 'no es así', 'a medias', 'opinión', 'previsto', 'discutido', 'especulativo', 'leyenda'];
  const MODELO = 'claude-haiku-5-5'; // las capas van con Haiku (encargo 16: Sonnet era 17,48 de los 19 USD de diciembre)
  function calendario(hoy) {
    const d0 = hoy ? new Date(hoy) : new Date(), f = d => d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' });
    const dias = []; for (let i = 1; i < 60; i++) dias.push(f(new Date(d0.getTime() + i * 864e5)));
    return `Hoy es ${f(d0)}. Calendario de los próximos días (léelo, no lo calcules): ${dias.join(' · ')}.`;
  }
  const REGLAS = `REGLAS
- VERDAD: solo lo que confirmes en tu búsqueda o sea conocimiento asentado. Nada de cifras, citas ni fuentes inventadas. Citas, solo literales y con autor.
- VIGENCIA: lo que cambia (plantillas, entrenadores, cargos, programación, horarios, precios) solo si tu búsqueda de estos días lo confirma; pon la fuente. Si no lo confirmas, no lo pongas.
- LEYENDA y ESPECULACIÓN: lo legendario lleva "leyenda":true; lo hipotético, futuro o propuesto, "especulativo":true.
- Nunca personas privadas. Neutralidad política.
- Tono de revista cultural: concreto, con chispa, nada de nota de prensa. Castellano de España.`;
  const ESCENARIOS = `ESCENARIOS (el tema se VE como uno de estos):
- "mapa": lugares, rutas y épocas (la historia de algo por el mundo, qué hay en una ciudad, geopolítica). Cada elemento con "lat" y "lon" exactos (4 decimales); si no sabes el sitio exacto, no lo pongas.
- "plan": algo que la persona va a hacer (viaje, fin de semana, agenda, ruta). Elementos con "lat","lon" y "paso" (1, 2, 3… = día del plan) u "dia" (AAAA-MM-DD) si la persona dio fechas; "hora" (HH:MM) si tiene sentido; "orden" dentro del día. Nunca inventes fechas.
- "campo": un equipo (fútbol u otro deporte de equipo): alineaciones, fichajes, tácticas. Elementos "tipo":"jugador" con "x" (0-100, banda izquierda→derecha), "y" (0-100, propia portería→ataque), "dorsal", "pos" (POR, LD, DFC, LI, MCD, MC, MP, ED, EI, DC) y "rol" (titular, suplente, propuesta, baja). Solo jugadores de la plantilla ACTUAL comprobada hoy.
- "constelacion": ideas, obras, autores, conceptos, películas o causas (filosofía, cine, literatura, ciencia, por qué pasa algo). Elementos con "tipo" (idea, obra, autor, concepto, escena, hecho) y "y" (año) si lo tienen. Lo importante son los enlaces.
- "museo": la historia de una época, una ciudad, un imperio, un objeto o una figura pública contada en salas. Elementos "tipo":"sala" (con "y" = año de inicio y "a" = «1453–1461») y "tipo":"pieza" (con "sala" = id de su sala, "y" si tiene año). 3-5 salas con 2-4 piezas cada una.`;
  function articulaTxt(F) {
    const centro = F.esc === 'hecho'
      ? `- UN elemento con "lado":"centro": el hecho principal tal como llega, en limpio ("n", máx. 12 palabras), y su comprobación: "marca" (comprobado | no es así | a medias | sin confirmar), "es" (si no es así o a medias: el dato bueno, corto), "quien" (quién lo publica, lo decide o lo cuenta de verdad), "fuente" (url real), "fecha" (AAAA-MM-DD, o AAAA si es antiguo), "d" (2-3 frases: qué es exactamente y qué no).`
      : `- UN elemento con "lado":"centro": "n" = la pregunta en limpio (máx. 12 palabras), "sabe" = ${F.sabe ? 'en qué hay acuerdo' : 'lo que se sabe'} (1-2 frases con datos), "nosabe" = ${F.nosabe ? 'lo que se discute' : 'lo que no se sabe'} (1 frase), "d" (2-3 frases de contexto), "fecha" si hay una fecha en que se sabrá.`;
    return `ESCENARIO: ${F.nombre.toLowerCase()} que la persona ha traído porque le interesa y quiere entenderlo (alguien curioso o que estudia). Se ARTICULA alrededor de su centro, como el esquema que te haces al estudiar:
${centro}
- Alrededor, 2 o 3 elementos por lado ("lado"):
${F.lados.map(l => `  · "${l[0]}" (${l[1]}): ${l[3]};`).join('\n')}
- Cada elemento que sea un hecho o una cifra lleva su "marca" (comprobado | sin confirmar | no es así | a medias) y su "fuente".`;
  }
  const formaArt = (F, nuevo) => `Devuelve SOLO esto dentro de <json></json>:
{${nuevo ? '"titulo_tema":"1-4 palabras","subtitulo":"una frase que enganche, sin opinar",' : ''}
 "capa":{"titulo":"nombre corto de esta capa (2-5 palabras)","resumen":"1-2 frases",
   "elementos":[{"id":"id corto único","lado":"${['centro'].concat(F.lados.map(l => l[0])).join('|')}","n":"nombre visible (máx. 6 palabras; el centro, 12)","a":"etiqueta corta: la cifra, la fecha o quién",
      "t":"titular de su ficha (máx. 8 palabras)","d":"2-3 frases","fuente":"url real o vacío","quien":"","fecha":"","marca":"${MARCAS.join('|')}","es":"","tira":["pregunta concreta para seguir"]}],
   "enlaces":[{"de":"id","a":"id","tipo":"explica|contradice|consecuencia|amplia|ejemplo","porque":"2-5 palabras"}],
   "puertas":[{"q":"pregunta concreta de este tema (máx. 12 palabras)","tipo":"amplia|profundiza|relaciona|decide","lado":"el lado donde caería"}]}}
- ${nuevo ? 'Entre 9 y 14 elementos, con el centro.' : 'Entre 4 y 8 elementos nuevos, cada uno en su lado; NO repitas el centro (ya existe; puedes enlazar con su id o con los que ya hay).'}
- Nada de relleno: cada elemento dice algo concreto (una cifra, un nombre, una fecha) y comprobable.
- Es un ESQUEMA que relaciona ideas, como el de quien estudia: en "enlaces", une las piezas entre sí (causa → consecuencia, quién dice qué → sobre qué)${nuevo ? '' : ' y cada pieza nueva con al menos una de las que ya había (usa sus ids)'}.
- 4 puertas, distintas entre sí y propias de ESTE asunto (nada genérico); al menos una invita a la persona a decidir o a poner algo suyo.`;
  const forma = esc => `Devuelve SOLO esto dentro de <json></json>:
{${esc ? '' : '"escenario":"mapa|plan|campo|constelacion|museo","ambiente":"mundo|ciudad|estadio|cielo|cine|galeria|archivo|ciencia","titulo_tema":"1-4 palabras","subtitulo":"una frase que enganche",'}
 "capa":{"titulo":"nombre corto de esta capa (2-5 palabras)","resumen":"1-2 frases",
   "tiempo":"anos|dias|pasos|ninguno",
   "elementos":[{"id":"id corto único","tipo":"…","n":"nombre visible (máx. 4 palabras)","a":"etiqueta corta (año, fecha, posición…)",
      "t":"titular de su ficha (máx. 8 palabras)","d":"2-3 frases con una historia o lo que hay que saber","fuente":"url real o vacío",
      "leyenda":false,"especulativo":false,"tira":["pregunta concreta para seguir"], …campos del escenario…}],
   "enlaces":[{"de":"id","a":"id","tipo":"ruta|explica|contradice|consecuencia|amplia|ejemplo|juega-con","porque":"2-5 palabras"}],
   "puertas":[{"q":"pregunta concreta de este tema (máx. 12 palabras)","tipo":"amplia|profundiza|relaciona|decide"}]}}
- 4 a 12 elementos que cuenten algo juntos. En "enlaces" puedes usar ids que ya existen.
- Tiempo de cada elemento, solo uno: "y" (año), "dia" (+ "hora"), "desde"/"hasta" (periodos), "paso" (planes sin fechas). "tiempo" dice la escala de la capa.
- 3 puertas; al menos una invita a la persona a decidir o a poner algo suyo.${esc ? '' : '\n- "ambiente" es el fondo que acompaña al tema: estadio (deporte), cielo (filosofía, ideas, literatura), cine (cine y series), galeria (historia, arte), archivo (sucesos, tribunales, actualidad), ciencia (ciencia y tecnología), ciudad (planes y lugares cercanos), mundo (lugares y rutas por el mundo).'}`;
  function lineaTema(tema) {
    const ya = (tema.capas || []).map(c => `- Capa «${c.titulo}»: ${c.elementos.map(e => `${e.id}=${e.n}`).join(', ')}`).join('\n');
    const mios = (tema.mios || []).map(m => m.lat != null ? `${m.n} (${(+m.lat).toFixed(3)}, ${(+m.lon).toFixed(3)})` : m.x != null ? `${m.n} (x ${Math.round(m.x)}, y ${Math.round(m.y)})` : m.n).join('; ');
    const pos = Object.entries(tema.pos || {}).map(([id, p]) => `${id}→(x ${Math.round(p.x)}, y ${Math.round(p.y)})`).join(', ');
    const lazos = (tema.lazos || []).map(l => `${l.de} ${l.tipo || '—'} ${l.a}`).join('; ');
    return (ya ? 'Capas que ya tiene (no las repitas; puedes enlazar con sus ids):\n' + ya + '\n' : '') + (mios ? 'Lo que ha puesto la persona: ' + mios + '\n' : '') + (tema.escenario === 'campo' && pos ? 'Dónde ha colocado la persona a cada jugador: ' + pos + '\n' : '') + (lazos ? 'Relaciones que ha hecho la persona: ' + lazos + '\n' : '');
  }
  // quién es la persona: las puertas salen de lo que acaba de salir Y de ella (CONCEPTO.md, «Las tres claves»)
  function perfilTxt(p) {
    p = p || {}; const l = [`Vive en ${p.donde || 'España'}.`];
    if (p.estudia) l.push(`Estudia: ${p.estudia}.`);
    if ((p.otros || []).length) l.push(`Sus otros temas: ${p.otros.map(x => '«' + x + '»').join(', ')}.`);
    if ((p.antes || []).length) l.push(`Ya ha preguntado en este tema: ${p.antes.map(x => '«' + x + '»').join(', ')}.`);
    return `QUIÉN ES LA PERSONA (para las puertas): ${l.join(' ')}
PUERTAS PERSONALES, nunca genéricas («saber más», «contexto histórico», «profundiza» no valen): salen de lo que acabas de poner y de esta persona. Una la lleva a donde vive (p. ej. «¿Cómo afectó esto a ${p.donde || 'España'} en ese siglo?»); si tiene otros temas, una cruza este con uno de ellos por algo concreto que compartan; una va a lo que aún no ha entendido o a lo que no se sabe; y una le invita a decidir o a poner algo suyo.`;
  }
  function armaPrompt(tema, q, o) {
    o = o || {};
    const esc = TIPOS.includes(tema.escenario) ? tema.escenario : (LADOS[o.escenario] ? o.escenario : '');
    if (LADOS[esc]) {
      const F = formaDe(tema.forma, esc);
      const nuevo = !(tema.capas || []).length;
      const traido = o.leido ? `\nLo que hay en el enlace (${o.leido.sitio || ''}): «${String(o.leido.titulo || '')}» ${String(o.leido.desc || '').slice(0, 300)}\n${String(o.leido.texto || '').slice(0, 2500)}` : '';
      return `${calendario()}
Tema: «${tema.titulo || 'sin título aún'}». Escenario: ${esc}, forma «${F.nombre.toLowerCase()}» (fijos).
${lineaTema(tema)}${nuevo ? `Lo que ha traído la persona${o.tipo ? ' (' + o.tipo + ')' : ''}: «${q}»${traido}` : `Pregunta de la persona: «${q}»\nResponde añadiendo UNA capa nueva que conteste a esa pregunta, con piezas que caen en sus lados.`}
${articulaTxt(F)}
${perfilTxt(o.perfil)}
${REGLAS}
${formaArt(F, nuevo)}`;
    }
    return `${calendario()}
Tema: «${tema.titulo || 'sin título aún'}». ${esc ? 'Escenario: ' + esc + ' (fijo; responde con elementos de este escenario).' : 'Es la primera pregunta: elige el escenario que mejor deja VER el tema.'}
${lineaTema(tema)}Pregunta de la persona: «${q}»
Responde añadiendo UNA capa nueva que conteste a esa pregunta.
${ESCENARIOS}
${REGLAS}
${forma(esc)}`;
  }
  function cuerpo(prompt, busquedas, modelo) { return { model: modelo || MODELO, max_tokens: 6000, system: SISTEMA, messages: [{ role: 'user', content: prompt }], tools: [{ type: 'web_search_20260209', name: 'web_search', max_uses: busquedas || 3 }] }; }
  function json(txt) { const m = txt.match(/<json>([\s\S]*?)(<\/json>|$)/), raw = (m ? m[1] : txt.slice(txt.indexOf('{'))).trim(); return JSON.parse(raw.slice(0, raw.lastIndexOf('}') + 1)); }
  const num = v => v !== null && v !== '' && v !== undefined && isFinite(+v);
  const lim = v => Math.max(0, Math.min(100, +v));
  function leeCapa(txt, q, escenario, lados) {
    const o = json(txt), c = o.capa || o, esc = TIPOS.includes(escenario) ? escenario : TIPOS.includes(o.escenario) ? o.escenario : 'mapa';
    let els = (c.elementos || []).filter(e => e && e.n && e.id).map(e => Object.assign({}, e, { id: String(e.id).replace(/[^\w-]/g, '').slice(0, 40) || Math.random().toString(36).slice(2, 7), y: num(e.y) ? +e.y : null, paso: num(e.paso) ? +e.paso : null, orden: num(e.orden) ? +e.orden : null }));
    if (esc === 'mapa' || esc === 'plan') els = els.filter(e => num(e.lat) && num(e.lon) && Math.abs(+e.lat) <= 90 && Math.abs(+e.lon) <= 180).map(e => Object.assign(e, { lat: +e.lat, lon: +e.lon }));
    // en el campo, x/y son posiciones (0-100) y se guardan como px/py para no confundirlas con el año
    if (esc === 'campo') els = (c.elementos || []).filter(e => e && e.n && e.id).map((e, i) => ({ ...e, id: String(e.id).replace(/[^\w-]/g, '').slice(0, 40) || 'j' + i, tipo: 'jugador', px: num(e.x) ? lim(e.x) : null, py: num(e.y) ? lim(e.y) : null, x: undefined, y: null, rol: ['titular', 'suplente', 'propuesta', 'baja'].includes(e.rol) ? e.rol : 'titular' }));
    if (esc === 'campo') { const cuenta = {}; els.forEach(e => { if (e.dorsal != null && e.dorsal !== '') cuenta[e.dorsal] = (cuenta[e.dorsal] || 0) + 1; }); els.forEach(e => { if (cuenta[e.dorsal] > 1) e.dorsal = ''; }); } // dorsal repetido = uno está mal: mejor ninguno
    if (LADOS[esc]) { const ok = new Set(['centro'].concat(...Object.values(FORMAS).filter(F => F.esc === esc).map(F => F.lados.map(l => l[0])), lados || [])); els = els.filter(e => ok.has(e.lado)).map(e => Object.assign(e, { marca: MARCAS.includes(e.marca) ? e.marca : '' })); let c = 0; els = els.filter(e => e.lado !== 'centro' || !c++); }
    if (esc === 'museo') { const salas = new Set(els.filter(e => e.tipo === 'sala').map(e => e.id)); els = els.filter(e => e.tipo === 'sala' || (e.tipo === 'pieza' && (salas.has(e.sala) || e.sala))); }
    const enl = (c.enlaces || c.rutas || []).filter(r => r && r.de && r.a).map(r => ({ de: String(r.de), a: String(r.a), tipo: r.tipo || '', porque: r.porque || '' }));
    return { id: Math.random().toString(36).slice(2, 8), q, escenario: esc, titulo: c.titulo || q, resumen: c.resumen || '', tiempo: c.tiempo || 'ninguno', elementos: els, rutas: enl, puertas: (c.puertas || []).filter(p => p && p.q).slice(0, 4), titulo_tema: o.titulo_tema || '', subtitulo: o.subtitulo || '', ambiente: ['mundo', 'ciudad', 'estadio', 'cielo', 'cine', 'galeria', 'archivo', 'ciencia'].includes(o.ambiente) ? o.ambiente : '' };
  }
  function verificaPrompt(capa) {
    const limpio = { titulo: capa.titulo, resumen: capa.resumen, tiempo: capa.tiempo, elementos: capa.elementos.map(e => { const x = Object.assign({}, e); if (capa.escenario === 'campo') { x.x = e.px; x.y = e.py; delete x.px; delete x.py; } return x; }), enlaces: capa.rutas, puertas: capa.puertas };
    const extra = { mapa: 'que cada lugar exista y sus coordenadas caigan en él (a más de 500 m, corrige o quita)', plan: 'que cada lugar exista, sus coordenadas, y que horarios y días de apertura encajen con el plan', campo: 'que CADA jugador pertenezca HOY a la plantilla del equipo (fuente de estos días); si se ha ido, quítalo; el dorsal de ESTA temporada (si no lo confirmas, déjalo vacío; nunca dos iguales) y su posición', constelacion: 'autorías, fechas de obras, que cada relación entre elementos sea defendible y las citas literales', museo: 'fechas de cada sala y pieza, nombres, autorías y que cada pieza esté en la sala que le toca', hecho: 'el centro primero: si lo que llega es así o no (pon "marca" y, si no es así, "es" con el dato bueno y su fuente oficial); cada cifra y fecha en su fuente; que cada voz sea de quien se dice y con sus palabras; que las fechas de lo que viene estén confirmadas; neutralidad entre partes. Lo de «falta» son preguntas abiertas: no se quitan por no estar confirmadas', pregunta: 'lo que se sabe y lo que no; cada hecho que la sostiene en su fuente; que cada postura sea de quien se dice; que las fechas estén confirmadas; neutralidad entre partes. «nosabe» y las posturas no se quitan por no estar confirmadas: son lo que no se sabe y lo que opina cada parte' }[capa.escenario] || '';
    return `${calendario()}
Eres el verificador de and also. Antes de que la persona lo vea, comprueba esta capa (escenario ${capa.escenario}) elemento a elemento con búsqueda web: ${extra}; además fechas y días de la semana (usa el calendario), cifras, cargos, citas y fuentes.
Devuelve el MISMO objeto dentro de <json></json> como {"capa":{...corregida...},"verificacion":{"corregidos":["…"],"quitados":["…"],"fuentes":["url"]}}:
- Lo confirmado se queda; lo erróneo con dato bueno conocido, se corrige; lo que no puedas confirmar, se quita del todo.
- Fuentes: Wikipedia, blogs y webs de turismo o de apuntes no prueban nada; sustitúyelas por la fuente académica, oficial o de un autor reconocido que lo respalde, y si no la hay, "sin confirmar".
- Leyendas e hipótesis, marcadas ("leyenda":true / "especulativo":true).
- No añadas elementos ni cambies el tono. Conserva "lado" de cada elemento; ajusta "marca" a lo que compruebes (comprobado, sin confirmar, no es así con "es", a medias, opinión, previsto).
Capa:
${JSON.stringify(limpio)}`;
  }
  function aplicaVerificacion(capa, txt) {
    try { const o = json(txt), v = leeCapa(JSON.stringify(o.capa ? { capa: o.capa } : o), capa.q, capa.escenario, capa.elementos.map(e => e.lado)); v.id = capa.id; v.titulo_tema = capa.titulo_tema; v.subtitulo = capa.subtitulo; v.ambiente = capa.ambiente; v.verificacion = o.verificacion || { corregidos: [], quitados: [], fuentes: [] }; if (!v.puertas.length) v.puertas = capa.puertas; return v; }
    catch (e) { capa.verificacion = { error: 'sin comprobar' }; return capa; }
  }
  const api = { SISTEMA, TIPOS, LADOS, FORMAS, formaDe, reconoceForma, MARCAS, MODELO, perfilTxt, calendario, armaPrompt, cuerpo, leeCapa, verificaPrompt, aplicaVerificacion };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else raiz.andalsoEscenario = api;
})(typeof window !== 'undefined' ? window : globalThis);
