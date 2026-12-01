// and also · motor de ESCENARIOS: la IA no escribe capítulos, añade CAPAS a un escenario (fase 1: mapa).
// Lo usan la página (mesa/escenario/) y el bucle (herramientas/bucle/). Ver docs/REPLANTEAMIENTO.md.
(function (raiz) {
  const SISTEMA = 'Eres el motor de and also. Responde SOLO con JSON dentro de <json></json>.';
  function calendario(hoy) {
    const d0 = hoy ? new Date(hoy) : new Date(), f = d => d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' });
    const dias = []; for (let i = 1; i < 60; i++) dias.push(f(new Date(d0.getTime() + i * 864e5)));
    return `Hoy es ${f(d0)}. Calendario de los próximos días (léelo, no lo calcules): ${dias.join(' · ')}.`;
  }
  const REGLAS = `REGLAS
- VERDAD: solo lo que confirmes en tu búsqueda o sea conocimiento histórico asentado. Nada de cifras, citas ni fuentes inventadas; nunca «según fuentes» sin decir cuáles.
- VIGENCIA: lo que cambia (programación de eventos, horarios, precios, plantillas, cargos) solo si tu búsqueda de estos días lo confirma; pon la fuente. Si no lo confirmas, no lo pongas.
- COORDENADAS exactas del lugar (lat, lon con 4 decimales). Si no estás seguro del sitio exacto, no pongas ese elemento.
- LEYENDA y ESPECULACIÓN: lo legendario lleva "leyenda":true; lo hipotético o futuro, "especulativo":true.
- Nunca personas privadas. Neutralidad política.
- Tono de revista cultural: concreto, con chispa, nada de nota de prensa. Castellano de España.`;
  const FORMA = `Devuelve SOLO esto dentro de <json></json>:
{"titulo_tema":"(solo si el tema aún no tiene título) 1-4 palabras","subtitulo":"(solo la primera vez) una frase que enganche",
 "capa":{"titulo":"nombre corto de esta capa (2-5 palabras)","resumen":"1-2 frases: lo que enseña esta capa",
   "tiempo":"anos|dias|pasos|ninguno",
   "elementos":[{"id":"id corto único","tipo":"lugar|evento|hecho|ruta-punto","n":"nombre en el mapa (máx. 4 palabras)","lat":0.0000,"lon":0.0000,
      "y":1554,"dia":"AAAA-MM-DD","desde":"AAAA-MM-DD","hasta":"AAAA-MM-DD","paso":1,"hora":"HH:MM","a":"etiqueta corta bajo el nombre (año, fecha u hora)",
      "t":"titular de su ficha (máx. 8 palabras)","d":"2-3 frases con una historia o lo que hay que saber","fuente":"url real o vacío",
      "leyenda":false,"especulativo":false,"tira":["pregunta concreta para seguir"]}],
   "rutas":[{"de":"id","a":"id","porque":"2-4 palabras"}],
   "puertas":[{"q":"pregunta concreta de este tema (máx. 12 palabras)","tipo":"amplia|profundiza|relaciona|decide"}]}}
- 4 a 12 elementos, repartidos, que cuenten algo juntos en el mapa. Puedes usar ids de elementos que ya existen en las rutas.
- Tiempo de cada elemento, solo uno: "y" (año) si es historia; "dia" (y "hora") si pasa un día concreto; "desde" y "hasta" si dura un periodo (una pista de hielo, una exposición); "paso" (1, 2, 3…) si es un plan o itinerario y la persona no ha dado fechas: NUNCA inventes fechas para un plan. Nada si no tiene tiempo.
- "tiempo" dice qué escala usa la capa: anos, dias (con dia o desde/hasta), pasos o ninguno.
- "rutas" solo si hay un recorrido o un viaje real entre elementos.
- 3 puertas; al menos una que invite a la persona a decidir o a poner algo suyo.`;
  function armaPrompt(tema, q) {
    const ya = (tema.capas || []).map(c => `- Capa «${c.titulo}»: ${c.elementos.map(e => `${e.id}=${e.n}`).join(', ')}`).join('\n');
    const mios = (tema.mios || []).map(m => `${m.n} (${m.lat.toFixed(3)}, ${m.lon.toFixed(3)})`).join('; ');
    return `${calendario()}
Tema: «${tema.titulo || 'sin título aún'}». Escenario: mapa.
${ya ? 'Capas que ya tiene el mapa (no las repitas; puedes enlazar con sus ids):\n' + ya + '\n' : ''}${mios ? 'Puntos que ha puesto la persona: ' + mios + '\n' : ''}Pregunta de la persona: «${q}»
Responde añadiendo UNA capa nueva al mapa que conteste a esa pregunta.
${REGLAS}
${FORMA}`;
  }
  function cuerpo(prompt) { return { model: 'claude-sonnet-5-5', max_tokens: 5000, system: SISTEMA, messages: [{ role: 'user', content: prompt }], tools: [{ type: 'web_search_20260209', name: 'web_search', max_uses: 3 }] }; }
  function json(txt) { const m = txt.match(/<json>([\s\S]*?)(<\/json>|$)/), raw = (m ? m[1] : txt.slice(txt.indexOf('{'))).trim(); return JSON.parse(raw.slice(0, raw.lastIndexOf('}') + 1)); }
  const num = v => typeof v === 'number' && isFinite(v);
  function leeCapa(txt, q) {
    const o = json(txt), c = o.capa || o;
    const els = (c.elementos || []).filter(e => e && e.n && num(+e.lat) && num(+e.lon) && Math.abs(+e.lat) <= 90 && Math.abs(+e.lon) <= 180).map(e => Object.assign({}, e, { lat: +e.lat, lon: +e.lon, y: num(+e.y) && e.y !== null && e.y !== '' ? +e.y : null, paso: num(+e.paso) && e.paso !== null && e.paso !== '' ? +e.paso : null }));
    return { id: Math.random().toString(36).slice(2, 8), q, titulo: c.titulo || q, resumen: c.resumen || '', tiempo: c.tiempo || 'ninguno', elementos: els, rutas: (c.rutas || []).filter(r => r && r.de && r.a), puertas: (c.puertas || []).filter(p => p && p.q).slice(0, 4), titulo_tema: o.titulo_tema || '', subtitulo: o.subtitulo || '' };
  }
  function verificaPrompt(capa) {
    const limpio = { titulo: capa.titulo, resumen: capa.resumen, tiempo: capa.tiempo, elementos: capa.elementos, rutas: capa.rutas, puertas: capa.puertas };
    return `${calendario()}
Eres el verificador de and also. Antes de que la persona lo vea, comprueba esta capa de un mapa elemento a elemento con búsqueda web: que cada lugar exista y sus coordenadas caigan en él (si el punto está a más de 500 m del sitio, corrígelo o quítalo), fechas y días de la semana (usa el calendario), horarios y programación (solo si una fuente de estos días lo confirma), cifras, cargos, citas y autorías.
Devuelve el MISMO objeto dentro de <json></json> como {"capa":{...corregida...},"verificacion":{"corregidos":["…"],"quitados":["…"],"fuentes":["url"]}}:
- Lo confirmado se queda; lo erróneo con dato bueno conocido, se corrige; lo que no puedas confirmar, se quita.
- Leyendas e hipótesis, marcadas ("leyenda":true / "especulativo":true).
- No añadas elementos ni cambies el tono.
Capa:
${JSON.stringify(limpio)}`;
  }
  function aplicaVerificacion(capa, txt) {
    try { const o = json(txt), v = leeCapa(JSON.stringify(o.capa ? { capa: o.capa } : o), capa.q); v.id = capa.id; v.titulo_tema = capa.titulo_tema; v.subtitulo = capa.subtitulo; v.verificacion = o.verificacion || { corregidos: [], quitados: [], fuentes: [] }; return v; }
    catch (e) { capa.verificacion = { error: 'sin comprobar' }; return capa; }
  }
  const api = { SISTEMA, calendario, armaPrompt, cuerpo, leeCapa, verificaPrompt, aplicaVerificacion };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else raiz.andalsoEscenario = api;
})(typeof window !== 'undefined' ? window : globalThis);
