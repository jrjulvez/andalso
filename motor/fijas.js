// and also · MOTOR · fijas: la cifra de una serie oficial sale de una consulta fija, la misma para todos (tercera vuelta, encargo 11c)
// Cuando un hecho cae en una serie de motor/series.js, su cifra no la decide la IA a partir del texto de la persona: sale de una
// CONSULTA FIJA de la serie, con la misma búsqueda, los mismos dominios del organismo y el último periodo publicado, escrita igual
// diga lo que diga la entrada. El resultado se guarda en la caché inyectada con la clave «serie:<id>:<día>» (y «serie:<id>:<periodo>:<día>»
// para un periodo citado), así que dos entradas del mismo día comparten exactamente la misma cifra. Es la neutralidad de los gemelos:
// «el paro juvenil ha bajado a la mitad» y «el paro juvenil está igual» acaban con el mismo dato, del mismo periodo y de la misma fuente.
// Si la frase cita otro periodo («en el primer trimestre», «desde 2020»), se da el dato de ese periodo y además el último, cada uno con
// su papel (fija: 'citado' | 'ultimo'), y la nota dice cuál es cuál.
//   fija(sep, texto, o) → [{ serie, ultimo, citado }]   cambia sep.grano (es una copia de trabajo) y pone sep.fijas
//   consulta(serie, periodo|'', o) → { ok, serie, periodo, valor, hasta?, unidad, fecha, url, medio, verificada, en, frase, consultado, motivo?, cache? }
//   cuerpo(serie, periodo, hoy, pagina?) → la petición a la IA, que solo depende de la serie, el periodo y el día
//   o: { llama, lee, hoy, cache?: { get(k), put(k, v) }, fijas?: false, lecturas, maxLecturas }
// Funciona en el navegador (window.andalsoMotor.fijas) y en Node (require).
(function (raiz) {
  const nodo = typeof module !== 'undefined' && module.exports;
  const M = () => raiz.andalsoMotor || {};
  const S = () => (nodo ? require('./separar.js') : M().separar);
  const SER = () => (nodo ? require('./series.js') : M().series);
  const VER = () => (nodo ? require('./verifica.js') : M().verifica);
  const lista = x => (Array.isArray(x) ? x : []);
  const clona = x => JSON.parse(JSON.stringify(x));
  // siempre el mismo modelo, también con «Míralo a fondo»: la cifra de una serie no depende de quién la pida
  const MODELO = 'claude-haiku-5-5';
  const MAX_SERIES = 2;     // series por operación
  const MAX_CONSULTAS = 3;  // consultas a la IA por operación (las que salen de la caché no cuentan)
  const PAGINA = 6000;      // letras de la página oficial que se le pasan a la IA

  const SISTEMA = 'Eres el motor de «and also». Das UN dato oficial de una serie estadística tal como lo publica su organismo: la cifra, el periodo al que se refiere y la página del organismo donde sale. No opinas ni comentas. Nunca inventas: si no ves el dato en una página del organismo, «valor» es null. Responde SOLO con JSON válido entre <json> y </json>.';
  const FORMATO = { mes: 'AAAA-MM', trimestre: 'AAAA-Tn (n de 1 a 4)', año: 'AAAA', dia: 'AAAA-MM-DD' };
  const fechaLarga = hoy => new Date(hoy + 'T12:00:00Z').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Madrid' });
  // la petición: depende solo de la serie, del periodo pedido, del día y de la página oficial leída ese día; nunca de la entrada
  function cuerpo(s, periodo, hoy, pagina) {
    const X = SER(), esp = X.esperado(s, hoy), per = k => X.textoPeriodo(s, k);
    const quiere = periodo ? `el dato de ${per(periodo)}` : `el ÚLTIMO dato publicado a día de hoy${esp ? ` (según su calendario, el de ${per(esp)}; si ya ha salido uno posterior, ese; si aún no ha salido, el anterior)` : ''}`;
    const busca = [s.consulta, periodo ? per(periodo) : esp ? per(esp) : ''].filter(Boolean).join(' ');
    const texto = `Hoy es ${fechaLarga(hoy)}.
Serie: ${s.nombre} (${s.id}). Qué mide: ${s.definicion}.
Organismo: ${s.organismo} (${s.dominios.join(', ')}). Se publica ${s.sale}.
Quiero ${quiere}.
Busca exactamente: «${busca}», solo en la web del organismo.${pagina ? `\nTexto de su página oficial (${pagina.url}), leído hoy. Si el dato está aquí, sácalo de aquí; si no, búscalo:\n«${pagina.texto.slice(0, PAGINA)}»` : ''}
Devuelve la cifra tal como la publica el organismo, sin redondear.
<json>{"valor":null,"hasta":null,"unidad":"${s.unidad}","periodo":"${FORMATO[s.periodo] || 'AAAA-MM'}","publicado":"AAAA-MM-DD","url":"la página del organismo donde sale","frase":"la frase de esa página con la cifra, copiada"}</json>`;
    return { model: MODELO, max_tokens: 700, temperature: 0, system: SISTEMA, messages: [{ role: 'user', content: [{ type: 'text', text: texto }] }], tools: [{ type: 'web_search_20260209', name: 'web_search', max_uses: 2, allowed_domains: s.dominios.slice() }] };
  }

  // ---------- una consulta: de la caché del día o, si no, una llamada (y su comprobación en la página del organismo) ----------
  async function consulta(s, periodo, o, fuerza) {
    o = o || {}; const X = SER(), Sx = S(), V = VER(), hoy = Sx.hoyISO(o.hoy);
    const clave = periodo ? `serie:${s.id}:${periodo}:${hoy}` : `serie:${s.id}:${hoy}`;
    if (!fuerza && o.cache && o.cache.get) { try { const v = await o.cache.get(clave); if (v && v.serie === s.id) return Object.assign(clona(v), { cache: true, clave }); } catch (e) { } }
    if (!o.llama) return { ok: false, serie: s.id, periodo: periodo || '', motivo: 'sin IA', clave };
    o._fijas = o._fijas || { n: 0, usd: 0 };
    if (o._fijas.n >= MAX_CONSULTAS) return { ok: false, serie: s.id, periodo: periodo || '', motivo: 'tope de consultas', clave };
    o._fijas.n++;
    // la página oficial del último dato, si se deja leer: la IA saca el dato de ahí y la cifra se comprueba en ella
    let pagina = null;
    if (!periodo && s.lee && V && o.lee) { const t = await V.leeTexto(s.pagina, o); if (t) pagina = { url: s.pagina, texto: Sx.limpia(t) }; }
    const c = cuerpo(s, periodo, hoy, pagina);
    let r;
    try { r = await o.llama(c); } catch (e) { return { ok: false, serie: s.id, periodo: periodo || '', motivo: 'error: ' + String(e && e.message || e).slice(0, 80), error: true, clave }; }
    o._fijas.usd += Sx.usdDe(r, c.model);
    let j = {}; try { j = Sx.sacarJSON(Sx.textoDe(r)) || {}; } catch (e) { j = {}; }
    const res = await valida(s, periodo, j, hoy, pagina, o);
    res.clave = clave;
    if (o.cache && o.cache.put) { try { const g = Object.assign({}, res); delete g.clave; await o.cache.put(clave, g); } catch (e) { } }
    return res;
  }
  async function valida(s, periodo, j, hoy, pagina, o) {
    const X = SER(), Sx = S(), V = VER();
    const base = { ok: false, serie: s.id, periodo: periodo || '', consultado: hoy };
    const valor = Sx.numero(j && j.valor);
    if (valor === null) return Object.assign(base, { motivo: 'sin dato' });
    let per = X.clave(s, String((j && j.periodo) || ''));
    if (!per) return Object.assign(base, { motivo: 'sin periodo' });
    if (periodo) { if (per !== periodo && !per.startsWith(periodo + '-')) return Object.assign(base, { motivo: `pedí ${periodo} y da ${per}` }); }
    else {
      const esp = X.esperado(s, hoy), hoyK = X.ahora(s, hoy);
      if (X.compara(per, hoyK) > 0 && s.periodo !== 'año') return Object.assign(base, { motivo: `da un periodo que aún no ha pasado (${per})` });
      if (esp && X.compara(per, X.anterior(s, esp)) < 0) return Object.assign(base, { motivo: `no es el último publicado (${per}; debería ser ${esp})` });
      if (s.periodo === 'año' && esp && X.compara(per, esp) > 0) return Object.assign(base, { motivo: `da un año que aún no se sabe (${per})` });
    }
    const hasta = Sx.numero(j.hasta), cifra = { valor, unidad: s.unidad };
    if (hasta !== null && hasta > valor) cifra.hasta = hasta;
    // la fuente tiene que ser del organismo; si la IA no da una, vale su página oficial (si se leyó)
    let url = ((Sx.fuentesOK([{ medio: s.organismo, url: j.url }])[0]) || {}).url || '';
    if (url && V && !V.deDominio(url, s.dominios)) return Object.assign(base, { motivo: 'la fuente no es del organismo: ' + Sx.medioDe(url) });
    if (!url && pagina) url = pagina.url;
    if (!url) return Object.assign(base, { motivo: 'sin página del organismo' });
    const frase = Sx.limpia(j.frase).slice(0, 300);
    if (frase && V && !V.cifraEn(cifra, frase)) return Object.assign(base, { motivo: 'la frase que copia no tiene la cifra' });
    // comprobarla en su fuente: la página oficial leída o la que da la IA
    let verificada = null, en = '';
    if (V) {
      const t = pagina && url === pagina.url ? pagina.texto : await V.leeTexto(url, o);
      if (t) { verificada = V.cifraEn(cifra, t); if (verificada) en = url; }
      if (!verificada && pagina && url !== pagina.url && V.cifraEn(cifra, pagina.texto)) { verificada = true; en = pagina.url; }
    }
    if (verificada === false) return Object.assign(base, { motivo: 'la cifra no aparece en la página del organismo', valor, url });
    return { ok: true, serie: s.id, periodo: per, valor, hasta: cifra.hasta, unidad: s.unidad, fecha: X.fechaDe(s, per), publicado: Sx.fechaOK(j.publicado).length === 10 ? j.publicado : '', url, medio: s.organismo, verificada, en, frase, consultado: hoy };
  }

  // ---------- el hecho de la consulta, escrito siempre igual ----------
  function hechoFijo(s, res, papel, hoy) {
    const X = SER(), Sx = S();
    const cifra = { valor: res.valor, unidad: s.unidad }; if (res.hasta != null) cifra.hasta = res.hasta;
    const enunciado = X.enunciado(s, cifra, res.periodo), fecha = X.fechaDe(s, res.periodo);
    const h = { enunciado, corto: X.cortoDe(s, res.periodo), cifra, fecha, lugar: null, cambia: false, vence: '', pendiente: '', serie: s.id, huella: Sx.huellaHecho(enunciado, cifra, fecha), fuentes: Sx.tipaFuentes([{ medio: s.organismo, url: res.url, fecha: res.publicado || res.consultado || hoy }], enunciado), verificada: res.verificada == null ? null : res.verificada, fija: papel };
    if (res.en) h.verificada_en = res.en;
    // la pregunta del repaso (fase 4), escrita siempre igual: «¿Cuánto fue el paro juvenil en el tercer trimestre de 2026?»
    const per = X.periodoDe(s, fecha); if (s.sujeto && per) h.pregunta = `¿Cuánto ${fecha > hoy ? 'es' : 'fue'} ${s.sujeto} en ${/trimestre/.test(per) ? 'el ' : ''}${per}?`;
    return h;
  }

  // ---------- aplicarlo a lo separado o desgranado ----------
  async function fija(sep, texto, o) {
    o = o || {};
    const X = SER(), Sx = S();
    if (!X || !sep || !Array.isArray(sep.grano) || o.fijas === false) return [];
    const hoy = Sx.hoyISO(o.hoy);
    const serieDe = h => { const x = X.POR_ID.get(h.serie) || X.deHecho(h); return x ? x.id : ''; };
    // el IPC definitivo y el adelantado: un dato de un mes que el definitivo aún no tiene es del adelantado
    sep.grano.forEach(h => { const s = X.POR_ID.get(serieDe(h)); if (h.cifra && s && s.hermana && X.compara(X.clave(s, h.fecha), X.esperado(s, hoy)) > 0) h.serie = s.hermana; });
    // las series: las que nombra lo que llega, luego las de los hechos que comprueban una afirmación, luego las demás
    const ids = [], pon = id => { if (id && !ids.includes(id)) ids.push(id); };
    X.de(texto).forEach(s => { const h2 = s.hermana && X.POR_ID.get(s.hermana); pon(h2 && X.citados(s, texto, hoy, true).some(k => X.compara(k, X.esperado(s, hoy)) > 0 && X.compara(k, X.esperado(h2, hoy)) <= 0) ? h2.id : s.id); });
    sep.grano.filter(h => h.cifra && (lista(h.de).length || h.corrige)).forEach(h => pon(serieDe(h)));
    sep.grano.filter(h => h.cifra).forEach(h => pon(serieDe(h)));
    const informe = [];
    for (const id of ids.slice(0, MAX_SERIES)) {
      const s = X.POR_ID.get(id); if (!s) continue;
      const deEsta = h => h.cifra && serieDe(h) === s.id;
      let ult = await consulta(s, '', o);
      // lo guardado hoy puede ser de antes de que saliera el dato nuevo: si un hecho trae un periodo más nuevo, se vuelve a mirar una vez
      if (ult.ok && ult.cache && sep.grano.some(h => deEsta(h) && X.compara(X.clave(s, h.fecha), ult.periodo) > 0 && X.compara(X.clave(s, h.fecha), X.ahora(s, hoy)) <= 0)) {
        const otra = await consulta(s, '', o, true); if (otra.ok) ult = otra;
      }
      const cit = X.citados(s, texto, hoy).filter(k => !ult.ok || X.compara(k, ult.periodo) < 0)[0] || '';
      const cv = cit ? await consulta(s, cit, o) : null;
      reescribe(sep, s, ult, cit, cv, hoy);
      const corto = x => x ? { ok: !!x.ok, periodo: x.periodo || '', valor: x.ok ? x.valor : null, verificada: x.ok ? x.verificada : null, cache: !!x.cache, motivo: x.motivo || '' } : null;
      informe.push({ serie: s.id, ultimo: corto(ult), citado: cit ? Object.assign({ pedido: cit }, corto(cv)) : null });
    }
    sep.fijas = informe;
    if (o._fijas) sep.fijas_coste = { llamadas: o._fijas.n, usd: Math.round(o._fijas.usd * 1e4) / 1e4 };
    return informe;
  }
  // el papel de cada hecho de la serie: el del periodo citado, uno viejo de contexto (sin afirmación detrás) o «el de ahora»
  function reescribe(sep, s, ult, cit, cv, hoy) {
    const X = SER(), Sx = S();
    const serieDe = h => { const x = X.POR_ID.get(h.serie) || X.deHecho(h); return x ? x.id : ''; };
    const hs = sep.grano.filter(h => h.cifra && serieDe(h) === s.id);
    const k = h => X.clave(s, h.fecha);
    const ligado = h => lista(h.de).length > 0 || !!h.corrige;
    const citado = h => !!cit && !!k(h) && (k(h) === cit || k(h).startsWith(cit + '-') || (!!cv && cv.ok && k(h) === cv.periodo));
    const grupos = { citado: [], ultimo: [] };
    hs.forEach(h => {
      if (citado(h)) return grupos.citado.push(h);
      if (ult.ok && k(h) && X.compara(k(h), ult.periodo) < 0 && !ligado(h)) return; // contexto de otro periodo: se queda como está
      grupos.ultimo.push(h);
    });
    if (ult.ok) pon(sep, s, grupos.ultimo, hechoFijo(s, ult, 'ultimo', hoy));
    if (cv && cv.ok) pon(sep, s, grupos.citado, hechoFijo(s, cv, 'citado', hoy));
    // lo que decía la afirmación con la cifra de la IA ahora lo dice con la de la serie
    const fijos = sep.grano.filter(h => h.fija && h.serie === s.id);
    const malas = new Set(fijos.flatMap(h => lista(h.ia).map(x => x.valor)).filter(v => !fijos.some(h => h.cifra.valor === v)));
    if (!malas.size) return;
    const dato = h => `${X.enunciado(s, h.cifra, X.clave(s, h.fecha)).replace(/\.$/, '')}`;
    const porque = fijos.sort((a, b) => X.compara(X.clave(s, b.fecha), X.clave(s, a.fecha))).map(dato).join('. ') + '.';
    lista(sep.afirmaciones).concat(sep.premisa ? [sep.premisa] : []).forEach(a => {
      if (!a || !Sx.numerosDe(a.porque).some(n => malas.has(n))) return;
      a.porque = porque; a.nota = 'La cifra sale de la consulta fija de la serie: la misma para todos.';
    });
  }
  // junta los hechos de un papel en uno solo con el dato de la consulta (conserva el primero: su id, sus afirmaciones y sus piezas)
  function pon(sep, s, grupo, fijo) {
    if (!grupo.length) {
      const n = sep.grano.reduce((m, h) => Math.max(m, +(String(h.id).match(/^h(\d+)$/) || [0, 0])[1]), 0);
      const h = Object.assign({ id: 'h' + (n + 1), de: [], corrige: '', also: false, piezas: [] }, fijo, { ia: [] });
      h.estado = S().estadoHecho(h); sep.grano.push(h); return h;
    }
    const [h0, ...resto] = grupo;
    const antes = grupo.map(h => ({ valor: h.cifra.valor, fecha: h.fecha || '', enunciado: h.enunciado }));
    const de = [...new Set(grupo.flatMap(h => lista(h.de)))], corrige = (grupo.find(h => h.corrige) || {}).corrige || '', also = grupo.every(h => h.also);
    const piezas = [...new Set(grupo.flatMap(h => lista(h.piezas)))];
    resto.forEach(h => { const i = sep.grano.indexOf(h); if (i >= 0) sep.grano.splice(i, 1); });
    const viejos = new Set(grupo.map(h => h.enunciado));
    Object.assign(h0, fijo, { de, corrige, also, piezas, ia: antes });
    if (!fijo.verificada_en) delete h0.verificada_en;
    h0.estado = S().estadoHecho(h0);
    // la afirmación, la premisa y el also apuntan al enunciado nuevo
    lista(sep.afirmaciones).concat(sep.premisa ? [sep.premisa] : []).forEach(a => { if (a && viejos.has(a.hecho)) a.hecho = h0.enunciado; });
    if (sep.also && viejos.has(sep.also.hecho)) sep.also = { hecho: h0.enunciado, fuentes: h0.fuentes };
    return h0;
  }

  const api = { fija, consulta, cuerpo, valida, hechoFijo, SISTEMA, MODELO, MAX_SERIES, MAX_CONSULTAS };
  if (nodo) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).fijas = api;
})(typeof window !== 'undefined' ? window : globalThis);
