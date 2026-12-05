// and also · motor de ESCENARIOS: la IA no escribe capítulos, añade CAPAS a un escenario.
// Escenarios: mapa, plan, campo, constelacion, museo (docs/REPLANTEAMIENTO.md). Lo usan la página (mesa/escenario/) y el bucle (herramientas/bucle/).
(function (raiz) {
  const SISTEMA = 'Eres el motor de and also. Responde SOLO con JSON dentro de <json></json>.';
  const TIPOS = ['mapa', 'plan', 'campo', 'constelacion', 'museo', 'hecho', 'pregunta'];
  // los dos casos base (corrección del fundador, 05-12): un HECHO y una PREGUNTA se articulan alrededor de su centro
  const LADOS = {
    hecho: [['explica', 'De dónde viene'], ['provoca', 'Qué provoca'], ['voces', 'Quién dice qué'], ['falta', 'Lo que falta'], ['viene', 'Lo que viene']],
    pregunta: [['sostienen', 'Lo que la sostiene'], ['posturas', 'Las posturas'], ['depende', 'De qué depende'], ['abierto', 'Lo que sigue abierto']]
  };
  const MARCAS = ['comprobado', 'sin confirmar', 'no es así', 'a medias', 'opinión', 'previsto'];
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
  const ARTICULA = {
    hecho: `ESCENARIO "hecho": la persona ha traído algo que afirma un hecho (de historia, de cultura, de ciencia o de actualidad; puede ser un mensaje, un titular, un enlace o una cita) porque le interesa y quiere entenderlo. Se ARTICULA alrededor de su centro:
- UN elemento con "lado":"centro": el hecho principal tal como llega, en limpio ("n", máx. 12 palabras), y su comprobación: "marca" (comprobado | no es así | a medias | sin confirmar), "es" (si no es así o a medias: el dato bueno, corto, p. ej. «3,314 % en noviembre»), "quien" (quién lo publica o lo dice de verdad), "fuente" (url real), "fecha" (AAAA-MM-DD del dato o de su publicación), "d" (2-3 frases: qué es exactamente y qué no).
- Alrededor, 2 o 3 elementos por lado ("lado"):
  · "explica": de dónde viene (causas, antecedentes, cómo se calcula);
  · "provoca": lo que provocó o provoca y a quién le tocó o le toca (con cifras concretas si las hay);
  · "voces": quién dice qué (instituciones, partes, expertos con nombre; también lo que dice el propio mensaje, con su comprobación). Con neutralidad: si hay partes enfrentadas, todas. "quien" obligatorio y "marca":"opinión" si es una valoración;
  · "falta": lo que no se sabe (lo que discuten los historiadores o los expertos, lo que falta por saber; "n" en forma de pregunta corta);
  · "viene": lo que vino después (si el hecho es pasado) o lo que viene (si es actual), cada uno con "fecha" (AAAA-MM-DD, o AAAA si es antiguo); "marca":"previsto" solo para lo que aún no ha pasado y tiene fecha confirmada.
- Cada elemento de hecho o cifra lleva su "marca" (comprobado | sin confirmar | no es así | a medias) y su "fuente".`,
    pregunta: `ESCENARIO "pregunta": la persona trae una pregunta porque quiere saber más. Se ARTICULA alrededor de su centro:
- UN elemento con "lado":"centro": "n" = la pregunta en limpio (máx. 12 palabras), "sabe" = lo que se sabe (1-2 frases con datos), "nosabe" = lo que no se sabe (1 frase), "fecha" (AAAA-MM-DD en que se sabrá, si la hay), "d" (2-3 frases de contexto).
- Alrededor, 2 o 3 elementos por lado ("lado"):
  · "sostienen": los hechos que la sostienen (datos comprobados, con "marca" y "fuente");
  · "posturas": las posturas (quién espera o defiende qué, con "quien" y "marca":"opinión"); con neutralidad: todas las partes;
  · "depende": de qué depende (factores, datos que se esperan);
  · "abierto": lo que sigue abierto (lo que aún se discute o se investiga; "n" en forma de pregunta corta; si hay fecha en que se sabrá, "fecha" AAAA-MM-DD y "marca":"previsto").`
  };
  const formaArt = (esc, nuevo) => `Devuelve SOLO esto dentro de <json></json>:
{${nuevo ? '"titulo_tema":"1-4 palabras","subtitulo":"una frase que enganche, sin opinar",' : ''}
 "capa":{"titulo":"nombre corto de esta capa (2-5 palabras)","resumen":"1-2 frases",
   "elementos":[{"id":"id corto único","lado":"${['centro'].concat(LADOS[esc].map(l => l[0])).join('|')}","n":"nombre visible (máx. 6 palabras; el centro, 12)","a":"etiqueta corta: la cifra, la fecha o quién",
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
      const nuevo = !(tema.capas || []).length;
      const traido = o.leido ? `\nLo que hay en el enlace (${o.leido.sitio || ''}): «${String(o.leido.titulo || '')}» ${String(o.leido.desc || '').slice(0, 300)}\n${String(o.leido.texto || '').slice(0, 2500)}` : '';
      return `${calendario()}
Tema: «${tema.titulo || 'sin título aún'}». Escenario: ${esc} (fijo).
${lineaTema(tema)}${nuevo ? `Lo que ha traído la persona${o.tipo ? ' (' + o.tipo + ')' : ''}: «${q}»${traido}` : `Pregunta de la persona: «${q}»\nResponde añadiendo UNA capa nueva que conteste a esa pregunta, con piezas que caen en sus lados.`}
${ARTICULA[esc]}
${perfilTxt(o.perfil)}
${REGLAS}
${formaArt(esc, nuevo)}`;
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
  function leeCapa(txt, q, escenario) {
    const o = json(txt), c = o.capa || o, esc = TIPOS.includes(escenario) ? escenario : TIPOS.includes(o.escenario) ? o.escenario : 'mapa';
    let els = (c.elementos || []).filter(e => e && e.n && e.id).map(e => Object.assign({}, e, { id: String(e.id).replace(/[^\w-]/g, '').slice(0, 40) || Math.random().toString(36).slice(2, 7), y: num(e.y) ? +e.y : null, paso: num(e.paso) ? +e.paso : null, orden: num(e.orden) ? +e.orden : null }));
    if (esc === 'mapa' || esc === 'plan') els = els.filter(e => num(e.lat) && num(e.lon) && Math.abs(+e.lat) <= 90 && Math.abs(+e.lon) <= 180).map(e => Object.assign(e, { lat: +e.lat, lon: +e.lon }));
    // en el campo, x/y son posiciones (0-100) y se guardan como px/py para no confundirlas con el año
    if (esc === 'campo') els = (c.elementos || []).filter(e => e && e.n && e.id).map((e, i) => ({ ...e, id: String(e.id).replace(/[^\w-]/g, '').slice(0, 40) || 'j' + i, tipo: 'jugador', px: num(e.x) ? lim(e.x) : null, py: num(e.y) ? lim(e.y) : null, x: undefined, y: null, rol: ['titular', 'suplente', 'propuesta', 'baja'].includes(e.rol) ? e.rol : 'titular' }));
    if (esc === 'campo') { const cuenta = {}; els.forEach(e => { if (e.dorsal != null && e.dorsal !== '') cuenta[e.dorsal] = (cuenta[e.dorsal] || 0) + 1; }); els.forEach(e => { if (cuenta[e.dorsal] > 1) e.dorsal = ''; }); } // dorsal repetido = uno está mal: mejor ninguno
    if (LADOS[esc]) { const ok = new Set(['centro'].concat(LADOS[esc].map(l => l[0]))); els = els.filter(e => ok.has(e.lado)).map(e => Object.assign(e, { marca: MARCAS.includes(e.marca) ? e.marca : '' })); let c = 0; els = els.filter(e => e.lado !== 'centro' || !c++); }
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
- Leyendas e hipótesis, marcadas ("leyenda":true / "especulativo":true).
- No añadas elementos ni cambies el tono. Conserva "lado" de cada elemento; ajusta "marca" a lo que compruebes (comprobado, sin confirmar, no es así con "es", a medias, opinión, previsto).
Capa:
${JSON.stringify(limpio)}`;
  }
  function aplicaVerificacion(capa, txt) {
    try { const o = json(txt), v = leeCapa(JSON.stringify(o.capa ? { capa: o.capa } : o), capa.q, capa.escenario); v.id = capa.id; v.titulo_tema = capa.titulo_tema; v.subtitulo = capa.subtitulo; v.ambiente = capa.ambiente; v.verificacion = o.verificacion || { corregidos: [], quitados: [], fuentes: [] }; if (!v.puertas.length) v.puertas = capa.puertas; return v; }
    catch (e) { capa.verificacion = { error: 'sin comprobar' }; return capa; }
  }
  const api = { SISTEMA, TIPOS, LADOS, MARCAS, MODELO, perfilTxt, calendario, armaPrompt, cuerpo, leeCapa, verificaPrompt, aplicaVerificacion };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else raiz.andalsoEscenario = api;
})(typeof window !== 'undefined' ? window : globalThis);
