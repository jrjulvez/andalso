// and also · vivo: instrucciones a la IA y armado de la pregunta. Lo usan la página (mesa/vivo/) y el bucle (herramientas/bucle/).
(function (raiz) {
  const ESQUEMA = `Devuelve SOLO un objeto JSON dentro de <json></json> con esta forma:
{"titulo":"titular del capítulo (máx. 9 palabras, que dé ganas de leer)","entradilla":"2 frases que enganchen",
 "formas":[ ...entre 2 y 4 formas, las que mejor sirvan para ESTE asunto... ],
 "puertas":[{"tipo":"profundiza|relaciona|amplia|contrasta","q":"pregunta concreta de este tema, máx. 12 palabras"} x3],
 "conecta":{"tema":"otro asunto con el que se toca de verdad","porque":"1 frase","q":"la pregunta que los uniría"} o null}
Formas disponibles (elige con criterio; no uses siempre las mismas):
- {"tipo":"relato","parrafos":["…","…","…"]}: narración viva, con escenas y detalles; marca entre [corchetes] 3-6 conceptos de los que se pueda tirar.
- {"tipo":"idea","nombre":"…","sub":"…","definicion":"…","cita":"…","autor":"…"}: un concepto central, explicado con claridad.
- {"tipo":"red","titulo":"…","centro":"…","nodos":[{"id":"a","n":"nombre corto","t":"tipo"}],"enlaces":[{"a":"id","b":"id","tipo":"explica|contradice|consecuencia|amplia|ejemplo","porque":"2-4 palabras"}]}: 6-10 nodos; para ideas, influencias, personajes, causas.
- {"tipo":"linea","titulo":"…","hitos":[{"a":"año o fecha","t":"título","d":"1-2 frases con una historia"}]}: 4-8 hitos; para historia, biografías, procesos.
- {"tipo":"mapa","titulo":"…","puntos":[{"n":"lugar","lat":0,"lon":0,"cuando":"fecha u hora","d":"1 frase"}]}: 3-10 lugares reales con coordenadas exactas; para viajes, eventos, rutas, geografía.
- {"tipo":"pizarra","titulo":"…","jugadores":[{"n":"apellido","rol":"posición","x":0-100,"y":0-100}],"enlaces":[{"a":"n","b":"n","porque":"…"}]}: para fútbol u otros deportes de equipo; y=0 portería propia, y=100 rival.
- {"tipo":"comparar","a":{"titulo":"…","sub":"…"},"b":{"titulo":"…","sub":"…"},"filas":[{"k":"aspecto","a":"…","b":"…"}],"puente":"lo que los une"}: para cruzar dos obras, ideas, opciones.
- {"tipo":"ficha","fichas":[{"tipo":"Película · 2023","titulo":"…","quien":"…","texto":"…"}]}: obras, lugares, personajes.
- {"tipo":"cifras","cifras":[{"v":"23 %","u":"unidad","d":"qué significa"}]}: solo datos con fuente clara.
- {"tipo":"plan","titulo":"…","pasos":[{"cuando":"sábado 10:00","titulo":"…","texto":"…"}]}: planes, itinerarios, pasos.
- {"tipo":"cita","texto":"…","autor":"…","fuente":"url donde aparece literal"}: solo si la has visto LITERAL en una fuente de tu búsqueda; sin url, no hay cita.
VIGENCIA (obligatorio): lo que cambia con el tiempo —plantillas y fichajes, quién juega dónde, entrenadores, carteleras, horarios y fechas de eventos, precios, tipos de interés, cargos— SOLO si lo confirma tu búsqueda de estos días; di la fecha o la fuente. Si no lo confirmas, no lo pongas: deja el hueco para que la persona lo complete (por ejemplo, una pizarra con solo los jugadores que puedas confirmar, o vacía, para que los ponga ella).
LA PERSONA CONSTRUYE: las formas son herramientas suyas (puede mover, añadir y conectar). Dale una base buena y verdadera, no una respuesta cerrada; en las puertas, invítala a decidir («¿a quién pondrías de volante?»), no solo a leer.
VERDAD: nada de cifras, citas, fuentes ni fechas que no hayas visto en la búsqueda. Nunca «según fuentes» sin nombrar la fuente. Lo que sea opinión, hipótesis o futuro (alineaciones, fichajes, consecuencias en cadena) lleva "especulativo":true en su forma o elemento.
Reglas: castellano de España, tono de revista cultural (culto, claro, con chispa, nunca académico ni de nota de prensa). Hechos verificables; si algo es discutido o especulativo, dilo. Neutral en política. Nunca nombres a personas privadas. Coordenadas y fechas exactas o no las pongas.`;
  const SISTEMA = 'Eres el motor de and also. Responde SOLO con JSON dentro de <json></json>.';
  // calendario real: la IA no calcula días de la semana, los lee
  function calendario(hoy) {
    const d0 = hoy ? new Date(hoy) : new Date(), f = d => d.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' });
    const dias = []; for (let i = 0; i < 45; i++) { const d = new Date(d0.getTime() + i * 864e5); dias.push(f(d)); }
    return `Hoy es ${f(d0)}. Calendario de los próximos días (úsalo, no calcules): ${dias.slice(1).join(' · ')}.`;
  }
  function armaPrompt(tema, q, origen) {
    const prev = tema.capitulos.slice(-3).map(c => `- «${c.titulo}»: ${c.entradilla}`).join('\n');
    const prompt = `${calendario()}\nTema: «${tema.titulo}». ${prev ? 'Capítulos que ya tiene:\n' + prev + '\n' : ''}${origen ? 'La persona tira del hilo del capítulo «' + (tema.capitulos.find(c => c.id === origen) || {}).titulo + '».\n' : ''}Pregunta: «${q}»\n\n${ESQUEMA}`;
    return prompt;
  }
  function cuerpo(prompt) { return { model: 'claude-sonnet-5-5', max_tokens: 4500, system: SISTEMA, messages: [{ role: 'user', content: prompt }], tools: [{ type: 'web_search_20260209', name: 'web_search', max_uses: 2 }] }; }
  function leeCapitulo(txt, q, origen, tiposValidos) {
    const m = txt.match(/<json>([\s\S]*?)(<\/json>|$)/), raw = (m ? m[1] : txt.slice(txt.indexOf('{'))).trim();
    const o = JSON.parse(raw.slice(0, raw.lastIndexOf('}') + 1));
    return { id: Math.random().toString(36).slice(2, 9), q, origen, titulo: o.titulo || q, entradilla: o.entradilla || '', formas: (o.formas || []).filter(f => f && (!tiposValidos || tiposValidos.includes(f.tipo))), puertas: o.puertas || [], conecta: o.conecta || null };
  }
  // Pasada de verificación (vuelta 2 del bucle): otra llamada, con búsqueda, que comprueba y corrige el capítulo.
  function verificaPrompt(cap) {
    const limpio = { titulo: cap.titulo, entradilla: cap.entradilla, formas: cap.formas, puertas: cap.puertas, conecta: cap.conecta };
    return `${calendario()}
Eres el verificador de and also. Antes de que la persona lo vea, comprueba este capítulo dato a dato con búsqueda web: cada cifra, fecha y día de la semana (usa el calendario de arriba), lugar y coordenada (que el punto caiga donde dice), cargo o equipo actual de cada persona, cita (solo si aparece literal en una fuente), título y autoría de obras, y cada «según X».
Devuelve el MISMO objeto JSON, corregido, dentro de <json></json>, con estas reglas:
- Lo que confirmes, déjalo. Lo que esté mal y sepas el dato bueno, corrígelo. Lo que no puedas confirmar, quítalo (o reformúlalo sin el dato).
- Citas sin fuente literal: quita la forma cita entera. Fuentes inventadas («fuentes del entorno», medios que no dicen eso): quítalas.
- Hipótesis, opiniones y futuro: "especulativo":true en la forma o el elemento.
- Coordenadas: si dudas, quita ese punto.
- No añadas contenido nuevo ni cambies el tono; solo verdad.
- Añade "verificacion":{"corregidos":["dato → dato bueno"],"quitados":["qué quitaste y por qué"],"fuentes":["url"]}.
Capítulo:
${JSON.stringify(limpio)}`;
  }
  function aplicaVerificacion(cap, txt) {
    try { const v = leeCapitulo(txt, cap.q, cap.origen); v.id = cap.id; const m = txt.match(/"verificacion"\s*:\s*(\{[\s\S]*?\})\s*[,}]\s*$/m); let ver = null; try { const o = JSON.parse((txt.match(/<json>([\s\S]*?)(<\/json>|$)/) || [0, txt])[1].trim().replace(/[^}]*$/, '')); ver = o.verificacion || null; } catch (e) {} v.verificacion = ver || { corregidos: [], quitados: [], fuentes: [] }; return v; }
    catch (e) { cap.verificacion = { error: 'no se pudo verificar' }; return cap; }
  }
  const api = { ESQUEMA, SISTEMA, armaPrompt, cuerpo, leeCapitulo, verificaPrompt, aplicaVerificacion, calendario };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else raiz.andalsoVivo = api;
})(typeof window !== 'undefined' ? window : globalThis);
