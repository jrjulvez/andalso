// and also · MOTOR · entidades: equipos, instituciones y lugares que se parecen (tercera vuelta, encargo 11c)
// En el banco, Haiku confundió el Atlético de Madrid con el Athletic Club y trajo otro partido como si fuera el del derbi. Aquí hay una
// tabla corta de pares confundibles y una comprobación sin IA:
//   - si un hecho nombra una entidad de la tabla distinta de las de la entrada (o una de su par confundible) y no nombra la de la entrada,
//     se descarta;
//   - en deportes, un hecho de un partido tiene que ser de ESE partido: los dos equipos de la entrada y, si la entrada la dice, la competición;
//   - un lugar con nombre repetido (Córdoba, Mérida, Santiago…) se distingue por sus coordenadas;
//   - lo deportivo que cambia (resultados, plantillas, horarios) con una sola fuente y sin verificar no puede ser el dato bueno: queda
//     «provisional», sin fecha de pendiente.
// La búsqueda usa el nombre completo: instrucciones(texto) da el bloque que se añade a lo que se le pide a la IA.
//   detecta(texto, lugar?) → [id]          las entidades que nombra un texto (las más concretas primero; un trozo no cuenta dos veces)
//   contexto(texto, tipo?, hoy?) → { ents, equipos, competicion, deporte, partido, hoy }
//   comprueba(hecho, ctx) → { ok, por }    por qué un hecho no vale para esta entrada
//   filtra(hechos, ctx) → { quedan, fuera: [{ enunciado, por }] }
//   provisional(hecho, ctx) → bool;  instrucciones(texto, tipo?) → texto
// Sin dependencias. Funciona en el navegador (window.andalsoMotor.entidades) y en Node (require).
(function (raiz) {
  // c: los ids con los que se confunde (la relación se completa sola en los dos sentidos). lat/lon: los lugares.
  // El orden importa: las formas más concretas van antes («Athletic de Bilbao» antes que «Atlético»; «Inter Miami» antes que «Inter»).
  const ENTIDADES = [
    // ---- equipos ----
    { id: 'athletic', nombre: 'Athletic Club', tipo: 'equipo', re: /\bathletic( club| de bilbao)?\b|\batletico de bilbao\b/, c: ['atletico-madrid'] },
    { id: 'atletico-madrid', nombre: 'Atlético de Madrid', tipo: 'equipo', re: /\batletico( de madrid| madrid)?\b(?! (nacional|mineiro|de san luis|baleares|sanluqueno|tucuman|ottawa|junior))|\batleti\b/, c: ['athletic'] },
    { id: 'real-madrid', nombre: 'Real Madrid', tipo: 'equipo', re: /\breal madrid\b/, c: ['real-sociedad'] },
    { id: 'real-sociedad', nombre: 'Real Sociedad', tipo: 'equipo', re: /\breal sociedad\b/, c: ['real-madrid'] },
    // otros «Real»: no se confunden con el Madrid por el nombre, pero cuentan como otro equipo
    { id: 'real-betis', nombre: 'Real Betis', tipo: 'equipo', re: /\b(real )?betis\b/, c: [] },
    { id: 'real-valladolid', nombre: 'Real Valladolid', tipo: 'equipo', re: /\breal valladolid\b/, c: [] },
    { id: 'real-oviedo', nombre: 'Real Oviedo', tipo: 'equipo', re: /\breal oviedo\b/, c: [] },
    { id: 'real-zaragoza', nombre: 'Real Zaragoza', tipo: 'equipo', re: /\breal zaragoza\b/, c: [] },
    { id: 'real-mallorca', nombre: 'RCD Mallorca', tipo: 'equipo', re: /\b(rcd|real) mallorca\b/, c: [] },
    { id: 'alaves', nombre: 'Deportivo Alavés', tipo: 'equipo', re: /\b(deportivo )?alaves\b/, c: ['deportivo'] },
    { id: 'deportivo', nombre: 'Deportivo de La Coruña', tipo: 'equipo', re: /\bdeportivo( de la coruna)?\b|\bdepor\b/, c: ['alaves'] },
    { id: 'rayo-majadahonda', nombre: 'Rayo Majadahonda', tipo: 'equipo', re: /\brayo majadahonda\b/, c: ['rayo-vallecano'] },
    { id: 'rayo-vallecano', nombre: 'Rayo Vallecano', tipo: 'equipo', re: /\brayo vallecano\b/, c: ['rayo-majadahonda'] },
    { id: 'racing-ferrol', nombre: 'Racing de Ferrol', tipo: 'equipo', re: /\bracing (de )?ferrol\b/, c: ['racing-santander'] },
    { id: 'racing-santander', nombre: 'Racing de Santander', tipo: 'equipo', re: /\bracing( de santander| santander)?\b/, c: ['racing-ferrol'] },
    { id: 'sporting-cp', nombre: 'Sporting de Portugal', tipo: 'equipo', re: /\bsporting (de portugal|de lisboa|cp|clube de portugal)\b/, c: ['sporting-gijon'] },
    { id: 'sporting-gijon', nombre: 'Real Sporting de Gijón', tipo: 'equipo', re: /\b(real )?sporting( de gijon)?\b/, c: ['sporting-cp'] },
    { id: 'manchester-city', nombre: 'Manchester City', tipo: 'equipo', re: /\bmanchester city\b|\bman\.? city\b/, c: ['manchester-united'] },
    { id: 'manchester-united', nombre: 'Manchester United', tipo: 'equipo', re: /\bmanchester united\b|\bman\.? united\b/, c: ['manchester-city'] },
    { id: 'inter-miami', nombre: 'Inter Miami', tipo: 'equipo', re: /\binter miami\b/, c: ['inter-milan'] },
    { id: 'inter-milan', nombre: 'Inter de Milán', tipo: 'equipo', re: /\binter( de milan)?\b/, c: ['inter-miami', 'ac-milan'] },
    { id: 'ac-milan', nombre: 'AC Milan', tipo: 'equipo', re: /\bac milan\b|\bel milan\b/, c: ['inter-milan'] },
    // ---- instituciones ----
    { id: 'tribunal-supremo', nombre: 'Tribunal Supremo', tipo: 'institucion', re: /\btribunal supremo\b|\bel supremo\b/, c: ['tribunal-constitucional'] },
    { id: 'tribunal-constitucional', nombre: 'Tribunal Constitucional', tipo: 'institucion', re: /\btribunal constitucional\b|\bel constitucional\b/, c: ['tribunal-supremo'] },
    { id: 'consejo-de-europa', nombre: 'Consejo de Europa', tipo: 'institucion', re: /\bconsejo de europa\b/, c: ['consejo-europeo', 'consejo-ue'] },
    { id: 'consejo-ue', nombre: 'Consejo de la UE', tipo: 'institucion', re: /\bconsejo de la (ue|union europea)\b/, c: ['consejo-europeo', 'consejo-de-europa'] },
    { id: 'consejo-europeo', nombre: 'Consejo Europeo', tipo: 'institucion', re: /\bconsejo europeo\b/, c: ['consejo-de-europa', 'consejo-ue'] },
    { id: 'comunidad-madrid', nombre: 'Comunidad de Madrid', tipo: 'institucion', re: /\bcomunidad de madrid\b/, c: ['ayuntamiento-madrid'] },
    { id: 'ayuntamiento-madrid', nombre: 'Ayuntamiento de Madrid', tipo: 'institucion', re: /\bayuntamiento de madrid\b/, c: ['comunidad-madrid'] },
    { id: 'generalitat-valenciana', nombre: 'Generalitat Valenciana', tipo: 'institucion', re: /\bgeneralitat valenciana\b/, c: ['generalitat-catalunya'] },
    { id: 'generalitat-catalunya', nombre: 'Generalitat de Cataluña', tipo: 'institucion', re: /\bgeneralitat( de catalunya| de cataluna)?\b/, c: ['generalitat-valenciana'] },
    { id: 'audiencia-nacional', nombre: 'Audiencia Nacional', tipo: 'institucion', re: /\baudiencia nacional\b/, c: ['audiencia-provincial'] },
    { id: 'audiencia-provincial', nombre: 'Audiencia Provincial', tipo: 'institucion', re: /\baudiencia provincial\b/, c: ['audiencia-nacional'] },
    // ---- lugares con nombre repetido ----
    { id: 'santiago-chile', nombre: 'Santiago de Chile', tipo: 'lugar', re: /\bsantiago de chile\b|\bsantiago\b(?=[^.]{0,40}\bchile)/, c: ['santiago-compostela'], lat: -33.45, lon: -70.67 },
    { id: 'santiago-compostela', nombre: 'Santiago de Compostela', tipo: 'lugar', re: /\bsantiago de compostela\b|\bsantiago\b(?! bernabeu| de chile| segura| abascal)/, c: ['santiago-chile'], lat: 42.88, lon: -8.54 },
    { id: 'cordoba-ar', nombre: 'Córdoba (Argentina)', tipo: 'lugar', re: /\bcordoba\b(?=[^.]{0,40}argentin)|argentin[^.]{0,40}\bcordoba\b/, c: ['cordoba'], lat: -31.42, lon: -64.18 },
    { id: 'cordoba', nombre: 'Córdoba', tipo: 'lugar', re: /\bcordoba\b/, c: ['cordoba-ar'], lat: 37.88, lon: -4.78 },
    { id: 'merida-mx', nombre: 'Mérida (México)', tipo: 'lugar', re: /\bmerida\b(?=[^.]{0,40}(mexico|yucatan))|(mexico|yucatan)[^.]{0,40}\bmerida\b/, c: ['merida'], lat: 20.97, lon: -89.62 },
    { id: 'merida', nombre: 'Mérida', tipo: 'lugar', re: /\bmerida\b/, c: ['merida-mx'], lat: 38.92, lon: -6.34 },
    { id: 'guadalajara-mx', nombre: 'Guadalajara (México)', tipo: 'lugar', re: /\bguadalajara\b(?=[^.]{0,40}(mexico|jalisco))|(mexico|jalisco)[^.]{0,40}\bguadalajara\b/, c: ['guadalajara'], lat: 20.67, lon: -103.35 },
    { id: 'guadalajara', nombre: 'Guadalajara', tipo: 'lugar', re: /\bguadalajara\b/, c: ['guadalajara-mx'], lat: 40.63, lon: -3.17 },
    { id: 'valencia-ve', nombre: 'Valencia (Venezuela)', tipo: 'lugar', re: /\bvalencia\b(?=[^.]{0,40}(venezuela|carabobo))|(venezuela|carabobo)[^.]{0,40}\bvalencia\b/, c: ['valencia'], lat: 10.16, lon: -68.0 },
    { id: 'valencia', nombre: 'Valencia', tipo: 'lugar', re: /\bvalencia\b(?! cf| basket)/, c: ['valencia-ve'], lat: 39.47, lon: -0.38 },
    { id: 'granada-ni', nombre: 'Granada (Nicaragua)', tipo: 'lugar', re: /\bgranada\b(?=[^.]{0,40}nicaragua)|nicaragua[^.]{0,40}\bgranada\b/, c: ['granada'], lat: 11.93, lon: -85.96 },
    { id: 'granada', nombre: 'Granada', tipo: 'lugar', re: /\bgranada\b/, c: ['granada-ni'], lat: 37.18, lon: -3.6 },
    { id: 'sanse', nombre: 'San Sebastián de los Reyes', tipo: 'lugar', re: /\bsan sebastian de los reyes\b|\bsanse\b/, c: ['san-sebastian'], lat: 40.55, lon: -3.63 },
    { id: 'san-sebastian', nombre: 'San Sebastián', tipo: 'lugar', re: /\bsan sebastian\b|\bdonostia\b/, c: ['sanse'], lat: 43.32, lon: -1.98 },
    { id: 'alcala-guadaira', nombre: 'Alcalá de Guadaíra', tipo: 'lugar', re: /\balcala de guadaira\b/, c: ['alcala-henares'], lat: 37.34, lon: -5.84 },
    { id: 'alcala-henares', nombre: 'Alcalá de Henares', tipo: 'lugar', re: /\balcala de henares\b/, c: ['alcala-guadaira'], lat: 40.48, lon: -3.36 }
  ];
  const POR_ID = new Map(ENTIDADES.map(e => [e.id, e]));
  ENTIDADES.forEach(e => e.c.forEach(id => { const o = POR_ID.get(id); if (o && !o.c.includes(e.id)) o.c.push(e.id); }));
  const plano = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  // ---------- qué entidades nombra un texto ----------
  function detecta(texto, lugar) {
    let t = ' ' + plano(texto).replace(/[«»"“”'’]/g, ' ') + ' ';
    const out = [];
    ENTIDADES.forEach(e => {
      const re = new RegExp(e.re.source, 'g');
      if (!re.test(t)) return;
      out.push(e.id);
      t = t.replace(new RegExp(e.re.source, 'g'), m => ' '.repeat(m.length)); // un trozo no cuenta dos veces
    });
    // un lugar con coordenadas: el homónimo más cercano (a menos de 400 km) manda sobre el nombre
    const lat = lugar && Number(lugar.lat), lon = lugar && Number(lugar.lon);
    if (isFinite(lat) && isFinite(lon) && lugar && (lat || lon)) {
      const cerca = ENTIDADES.filter(e => e.lat != null && out.some(id => id === e.id || POR_ID.get(id).c.includes(e.id))).map(e => ({ e, d: km(lat, lon, e.lat, e.lon) })).sort((a, b) => a.d - b.d)[0];
      if (cerca && cerca.d < 400) { const quita = new Set(cerca.e.c); for (let i = out.length - 1; i >= 0; i--) if (quita.has(out[i])) out.splice(i, 1); if (!out.includes(cerca.e.id)) out.push(cerca.e.id); }
    }
    return out;
  }
  function km(a1, o1, a2, o2) { const r = Math.PI / 180, d1 = (a2 - a1) * r, d2 = (o2 - o1) * r; const x = Math.sin(d1 / 2) ** 2 + Math.cos(a1 * r) * Math.cos(a2 * r) * Math.sin(d2 / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); }

  // ---------- la competición y si un hecho es de un partido ----------
  const COMPETICIONES = [['champions', /\bchampions( league)?\b|\bliga de campeones\b/], ['europa-league', /\beuropa league\b|\bliga europa\b/], ['conference', /\bconference league\b/], ['copa', /\bcopa del rey\b/], ['supercopa', /\bsupercopa\b/], ['mundial-clubes', /\bmundial de clubes\b/], ['liga', /\blaliga\b|\bla liga\b|\bliga (ea sports|hypermotion|espanola)\b|\bprimera division\b|\bjornada \d+\b|\bde liga\b|\ben liga\b/]];
  const competicion = t => { const p = plano(t); const c = COMPETICIONES.find(([, re]) => re.test(p)); return c ? c[0] : ''; };
  // un partido concreto: dos equipos, o uno con señal de partido (contra, recibe a, derbi, un marcador, «a las 21:00», «jornada 16»)
  const PARTIDO = /\b(contra|frente al?|ante (el|la)|vs\.?|recibe al?|recibira al?|visita al?|visitara al?|se enfrenta\w*|derbi|derby|clasico|vencio al?|gano al?|empato con|perdio (con|ante)|golea|goleo|a las \d{1,2}|jornada \d+)\b|\b\d{1,2}\s*[-–]\s*\d{1,2}\b/;
  const esPartido = (t, ids) => ids.filter(id => POR_ID.get(id).tipo === 'equipo').length >= 2 || (ids.some(id => POR_ID.get(id).tipo === 'equipo') && PARTIDO.test(plano(t)));
  // un partido que aún se va a jugar (o se juega hoy): se presenta como «el partido», así que tiene que ser este
  const FUTURO = /\b(jugara|recibira|visitara|se enfrentara|disputara|se disputara|se jugara|juega|recibe|visita|se enfrenta|se disputa|se juega)\b/;
  const programado = (h, t, hoy) => !!(h && h.vence) || (!!(h && h.fecha) && String(h.fecha).length === 10 && !!hoy && h.fecha >= String(hoy).slice(0, 10)) || FUTURO.test(plano(t));
  // lo deportivo que cambia: resultados, plantillas, fichajes, lesiones, horarios
  const CAMBIA = /\b(resultado|marcador|gana|gano|vence|vencio|empata|empato|pierde|perdio|golea|goleo|alineacion\w*|convocad\w*|once|plantilla|fichaje|ficha|lesion\w*|lesionad\w*|recuperacion|entrenamiento|baja|bajas|horario|a las \d|\d{1,2}[:.]\d{2}\s*h|clasificacion|puntos)\b/;

  // ---------- el contexto de una entrada ----------
  function contexto(texto, tipo, hoy) {
    const ents = detecta(texto), equipos = ents.filter(id => POR_ID.get(id).tipo === 'equipo');
    return { ents, equipos, competicion: competicion(texto), deporte: equipos.length > 0 || tipo === 'partido' || tipo === 'fichaje', partido: equipos.length >= 2 || tipo === 'partido', hoy: hoy ? String(hoy).slice(0, 10) : '' };
  }
  const textoDe = h => [h && h.enunciado, h && h.corto, h && h.lugar && h.lugar.nombre].filter(Boolean).join('. ');
  // por qué un hecho no vale para esta entrada ('' si vale)
  function comprueba(h, ctx) {
    if (!ctx || !ctx.ents || !ctx.ents.length) return { ok: true, por: '' };
    const t = textoDe(h), suyas = detecta(t, h && h.lugar), mias = new Set(ctx.ents);
    const nombre = id => POR_ID.get(id).nombre;
    // 1. una del par confundible de una de la entrada, sin nombrar la de la entrada: la ha confundido
    for (const id of suyas) {
      if (mias.has(id)) continue;
      const suya = ctx.ents.find(m => POR_ID.get(m).c.includes(id));
      if (suya && !suyas.includes(suya)) return { ok: false, por: `confunde ${nombre(suya)} con ${nombre(id)}` };
    }
    // 2. otra entidad del mismo tipo que las de la entrada, sin nombrar ninguna de ellas: habla de otra cosa
    for (const tipo of ['equipo', 'institucion', 'lugar']) {
      const mismas = ctx.ents.filter(m => POR_ID.get(m).tipo === tipo), otras = suyas.filter(id => POR_ID.get(id).tipo === tipo && !mias.has(id));
      if (mismas.length && otras.length && !suyas.some(id => mias.has(id))) return { ok: false, por: `habla de ${nombre(otras[0])}, no de ${nombre(mismas[0])}` };
    }
    // 3. en deportes, el partido tiene que ser ESTE: los dos equipos y la competición. Un partido por jugar de uno solo de los dos
    //    se hace pasar por «el partido» y no vale; un resultado de antes («el Atlético ganó 2-0 al Betis») es cómo llega, y se queda.
    if (ctx.equipos.length >= 2 && esPartido(t, suyas)) {
      const falta = ctx.equipos.filter(id => !suyas.includes(id));
      const otros = suyas.filter(id => POR_ID.get(id).tipo === 'equipo' && !mias.has(id));
      if (falta.length && programado(h, t, ctx.hoy)) return { ok: false, por: `es otro partido: no es el ${ctx.equipos.map(nombre).join('–')}${otros.length ? ' (habla del ' + otros.map(nombre).join(', ') + ')' : ''}` };
      const comp = competicion(t);
      if (!falta.length && ctx.competicion && comp && comp !== ctx.competicion) return { ok: false, por: `es el mismo cruce, pero de otra competición (${comp}, no ${ctx.competicion})` };
    }
    return { ok: true, por: '' };
  }
  function filtra(hechos, ctx) {
    const quedan = [], fuera = [];
    (Array.isArray(hechos) ? hechos : []).forEach(h => { const r = comprueba(h, ctx); if (r.ok) quedan.push(h); else fuera.push({ enunciado: h.enunciado, por: r.por }); });
    return { quedan, fuera };
  }
  // lo deportivo que cambia con una sola fuente y sin verificar no puede ser el dato bueno
  function provisional(h, ctx) {
    if (!h || !ctx || !ctx.deporte) return false;
    // en una entrada de deportes, todo lo que cambia cuenta: el horario, el resultado, la plantilla, quién está lesionado
    return (h.cambia === true || CAMBIA.test(plano(textoDe(h)))) && h.estado !== 'confirmado' && h.verificada !== true;
  }
  // el bloque que se añade a lo que se le pide a la IA: el nombre completo y con qué no confundirlo
  function instrucciones(texto, tipo) {
    const ctx = contexto(texto, tipo); if (!ctx.ents.length) return '';
    const lineas = ctx.ents.map(id => { const e = POR_ID.get(id); return `«${e.nombre}»${e.c.length ? ` (no es ${e.c.map(x => '«' + POR_ID.get(x).nombre + '»').join(' ni ')})` : ''}`; });
    return `ENTIDADES. Lo que llega habla de ${lineas.join('; ')}. En las búsquedas usa siempre el nombre completo («${POR_ID.get(ctx.ents[0]).nombre}»), nunca la palabra suelta. Un hecho de otra entidad que se llama parecido no vale.${ctx.equipos.length >= 2 ? ` Un hecho de un partido tiene que ser de ESTE partido: ${ctx.equipos.map(id => POR_ID.get(id).nombre).join(' contra ')}${ctx.competicion ? ', en esta competición' : ''}; otros partidos no valen.` : ''}${ctx.deporte ? ' Resultados, plantillas y horarios, solo con fuente de estos días; con una sola fuente, dilo.' : ''}`;
  }

  const api = { ENTIDADES, POR_ID, detecta, contexto, comprueba, filtra, provisional, instrucciones, competicion, esPartido };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).entidades = api;
})(typeof window !== 'undefined' ? window : globalThis);
