// and also · MOTOR · investigar: trae hechos nuevos con fuente, enganchados a lo que ya hay (contrato § 3.5)
//   investigar(proyecto, pedido, o) → { proyecto, informe, hechos: [ids], relaciones: [ids], usd }
//   pedido: { hilo } | { hecho } | { hueco: accion } | { pregunta } | { vence: idHecho }
//   o: { llama, hoy, modelo, busquedas, cache?: { get, put } }
// Primero mira si el proyecto ya lo sabe: si sí, devuelve esos hechos y NO llama (coste 0).
// Si no, una llamada con búsqueda en dominios fiables: hechos atómicos con fuente (con corto, cifra, fecha, lugar, cambia y vence),
// relaciones con el hecho de partida (tipo, porqué y fuente), voces e hilos. Lo incorpora con la memoria y marca el hilo como investigado.
// Con { vence } comprueba un pendiente: pone «comprobado» y, si el dato ha cambiado, el nuevo lo actualiza y el viejo queda superado.
// Funciona en el navegador (window.andalsoMotor.investigar) y en Node (require).
(function (raiz) {
  const nodo = typeof module !== 'undefined' && module.exports;
  const M = () => raiz.andalsoMotor || {};
  const S = nodo ? require('./separar.js') : M().separar;
  const E = () => (nodo ? require('./empezar.js') : M().empezar);
  const D = () => (nodo ? require('./desgranar.js') : M().desgranar);
  const { limpia, sinAcentos } = S;
  const lista = x => (Array.isArray(x) ? x : []);
  const DIA = 864e5;
  const corto = h => limpia(h && h.corto) || limpia(h && h.enunciado).split(' ').slice(0, 6).join(' ');
  const CAUSALES = ['explica', 'consecuencia'];

  // ---------- ¿lo sabe ya el proyecto? ----------
  function yaLoSabe(p, pedido, pregunta, desde) {
    const vivos = lista(p.hechos).filter(h => h.estado !== 'superado');
    const H = id => vivos.find(h => h.id === id);
    const a = pedido.hueco;
    if (a && a.tipo === 'hueco') { const A = H(a.desde), B = H(a.hasta); if (A && B) return vivos.filter(h => h.fecha && h.fecha > A.fecha && h.fecha < B.fecha && h.id !== A.id && h.id !== B.id).map(h => h.id); }
    if (a && a.tipo === 'sin-fecha') { const h = H(a.id); return h && h.fecha ? [h.id] : []; }
    if (a && a.tipo === 'sin-lugar') { const h = H(a.id); return h && h.lugar ? [h.id] : []; }
    // una pregunta: los hechos que dicen casi todo lo que pregunta (sin contar el de partida)
    const Q = S.palabras(pregunta); if (Q.size < 2) return [];
    const umbral = Math.max(2, Math.ceil(Q.size * 0.6));
    return vivos.filter(h => h.id !== desde && ![a && a.id, a && a.de, a && a.a].includes(h.id)).map(h => { const P = S.palabras(h.enunciado + ' ' + (h.corto || '')); let c = 0; Q.forEach(w => { if (P.has(w)) c++; }); return { h, c }; }).filter(x => x.c >= umbral).sort((x, y) => y.c - x.c).slice(0, 5).map(x => x.h.id);
  }

  const SISTEMA = hoy => { const r = S.REGLAS(hoy); return `Eres el motor de «and also». Investigas una pregunta dentro del proyecto de una persona: traes hechos NUEVOS, comprobados en tu búsqueda, y dices cómo se relacionan con los que ya tiene. No contestas como un chat ni opinas.

${r.slice(r.indexOf('Hoy es'), r.indexOf('Responde SOLO'))}12. Lo que cambia con el tiempo (plantillas, cargos, horarios, precios, carteleras) solo vale con una fuente reciente y con fecha.
13. Una relación entre dos hechos solo existe si una fuente la establece: coincidir no es causar. Sin fuente, no la pongas.
14. No repitas lo que el proyecto ya tiene.

Responde SOLO con JSON válido entre <json> y </json>.`; };
  const PIDE = (vence) => `${vence ? `Comprueba a hoy el hecho pendiente ${vence.id}. Si el dato ha cambiado o lo pendiente ya ha pasado, da el dato nuevo como hecho y una relación {"de":"n1","a":"${vence.id}","tipo":"actualiza"}. Si sigue igual, repite el hecho con la fuente de hoy y sin relaciones.\n` : ''}Responde con:
1. «hechos»: de 1 a 5 hechos nuevos, cada uno con UN solo dato: {"enunciado","corto" (2 a 6 palabras),"pregunta" (la que contesta su dato, sin decir la respuesta),"cifra" ({"valor","hasta","unidad"} tal como sale en el enunciado, o null),"fecha" (AAAA, AAAA-MM o AAAA-MM-DD),"lugar" ({"nombre","lat","lon"} o null),"cambia","vence" (AAAA-MM-DD si depende de algo que aún no ha pasado),"fuentes" (OBLIGATORIAS: medio, url de tu búsqueda, fecha),"piezas" (nombres de lo que habla)}. Se llaman n1, n2… por orden.
2. «relaciones»: cómo se relacionan con el hecho de partida o con los del proyecto (usa sus ids: H3, n1…): {"de","a","tipo":"explica|consecuencia|contradice|amplia|ejemplo|actualiza","porque" (una frase),"fuentes" (la página que lo establece)}. En «explica» y «consecuencia», «de» es la causa y «a» el efecto.
3. «voces»: lo dicho con nombre, si hace falta: {"quien","dice","fuente"}.
4. «hilos»: hasta 3 preguntas concretas para seguir, de 10 palabras como mucho.

<json>{"hechos":[{"enunciado":"","corto":"","pregunta":"","cifra":null,"fecha":"","lugar":null,"cambia":false,"vence":"","fuentes":[{"medio":"","url":"","fecha":""}],"piezas":[]}],"relaciones":[{"de":"","a":"","tipo":"","porque":"","fuentes":[{"medio":"","url":"","fecha":""}]}],"voces":[],"hilos":[]}</json>`;

  async function investigar(proyecto, pedido, o) {
    o = o || {}; pedido = pedido || {};
    const X = E(), { asegura, sello, maxId, moverRelaciones, clona } = X._;
    const p = asegura(clona(proyecto || X.nuevoProyecto()));
    const hoy = S.hoyISO(o.hoy), t0 = Date.now();
    const H = id => lista(p.hechos).find(h => h.id === id);
    let pregunta = '', desde = '', hilo = null, vence = null;
    if (pedido.hilo) { hilo = lista(p.hilos).find(l => l.id === pedido.hilo); if (!hilo) return { error: 'Ese hilo no está en el proyecto.' }; pregunta = hilo.pregunta; desde = H(hilo.desde) ? hilo.desde : ''; }
    else if (pedido.hecho) { const h = H(pedido.hecho); if (!h) return { error: 'Ese hecho no está en el proyecto.' }; pregunta = `¿Qué más hay detrás de «${corto(h)}»: contexto, causas y consecuencias?`; desde = h.id; }
    else if (pedido.hueco && pedido.hueco.tipo === 'comprobar') { const ids = lista(pedido.hueco.ids).filter(H); if (!ids.length) return { error: 'Nada que comprobar.' }; pregunta = `¿Siguen siendo ciertos a ${hoy}: ${ids.map(id => `${id} «${corto(H(id))}»`).join(', ')}?`; desde = ids[0]; }
    else if (pedido.hueco) { const a = pedido.hueco; pregunta = limpia(a.pregunta) || '¿Qué falta aquí?'; desde = [a.id, a.de, a.desde].find(x => H(x)) || ''; }
    else if (pedido.vence) { vence = H(pedido.vence); if (!vence) return { error: 'Ese hecho no está en el proyecto.' }; pregunta = `¿Sigue siendo cierto, a ${hoy}, que «${vence.enunciado}»?`; desde = vence.id; }
    else if (limpia(pedido.pregunta)) pregunta = limpia(pedido.pregunta);
    else return { error: 'Falta qué investigar.' };
    // el hilo que queda registrado (el que llega o uno nuevo)
    const fijaHilo = (resultado) => {
      if (!hilo) { hilo = { id: 'L' + (maxId(p.hilos, 'L') + 1), pregunta, desde: desde || '', estado: 'abierto', resultado: null }; p.hilos.push(hilo); }
      else hilo = p.hilos.find(l => l.id === hilo.id);
      hilo.estado = 'investigado'; hilo.resultado = resultado;
    };
    // el atajo: si el proyecto ya lo sabe, no se llama
    if (!vence && !(pedido.hueco && pedido.hueco.tipo === 'comprobar')) {
      const ya = yaLoSabe(p, pedido, pregunta, desde);
      if (ya.length) { fijaHilo({ hechos: ya, relaciones: [] }); return { proyecto: sello(p), informe: { yaLoSabia: true, hilo: hilo.id, nuevos: [], unidos: [], llamadas: 0 }, hechos: ya, relaciones: [], usd: 0 }; }
    }
    if (!o.llama) return { error: 'sin IA' };
    // la caché: un pendiente se comprueba una vez por huella y día, y vale para todos los proyectos que lo tienen
    // la clave lleva el modelo, para que Sonnet no reciba lo de Haiku
    const clave = (vence ? `vence:${vence.huella || S.huellaHecho(vence.enunciado, vence.cifra, vence.fecha)}@${hoy}` : 'inv:' + S.firma(sinAcentos(pregunta) + '|' + (desde ? sinAcentos(H(desde).enunciado) : ''))) + '|' + (o.modelo || X.MODELO);
    let j = o.cache && o.cache.get ? await o.cache.get(clave) : null, r = null, usd = 0, n = 0;
    const modelo = o.modelo || X.MODELO;
    // todas las llamadas cuentan, también los arbitrajes de la memoria
    const llama = async c => { n++; const x = await o.llama(c); usd += S.usdDe(x, c.model || modelo); return x; };
    if (!j) {
      const ya = lista(p.hechos).filter(h => h.estado !== 'superado').slice(0, 30).map(h => `- ${h.id}: ${h.enunciado}${h.fecha ? ' (' + h.fecha + ')' : ''}`).join('\n');
      const partida = desde ? `\nEl hecho de partida es ${desde}: «${H(desde).enunciado}».` : '';
      const cuerpo = { model: modelo, max_tokens: o.maxTokens || 3000, system: SISTEMA(o.hoy), messages: [{ role: 'user', content: [{ type: 'text', text: `Proyecto: «${p.titulo || 'sin título'}».${partida}\nLo que ya tiene:\n${ya || '(nada aún)'}\n\nLa pregunta: «${pregunta}»` }, { type: 'text', text: PIDE(vence) }] }], tools: [Object.assign({ type: 'web_search_20260209', name: 'web_search', max_uses: o.busquedas || X.BUSQUEDAS }, o.fiables === false ? {} : { allowed_domains: S.FIABLES() })] };
      r = await llama(cuerpo);
      j = S.sacarJSON(S.textoDe(r));
      if (o.cache && o.cache.put) await o.cache.put(clave, j);
    }
    // los hechos: con fuente, y lo que cambia, con fuente reciente
    const lim = new Date(hoy).getTime() - D().RECIENTE * DIA, reciente = h => lista(h.fuentes).some(f => Date.parse(f.fecha) >= lim) || (String(h.fecha || '').length >= 7 && Date.parse(h.fecha.length === 7 ? h.fecha + '-01' : h.fecha) >= lim);
    const descartados = [], grano = [];
    lista(j.hechos).forEach((x, i) => {
      const d = S.datosHecho(x, o); if (!d.enunciado) return;
      const fuentes = S.tipaFuentes(S.fuentesOK(x.fuentes), d.enunciado);
      if (!fuentes.length) return descartados.push({ enunciado: d.enunciado, por: 'sin fuente' });
      if (d.cambia && !reciente(Object.assign({}, d, { fuentes }))) return descartados.push({ enunciado: d.enunciado, por: 'es de lo que cambia y no trae fuente reciente' });
      grano.push(Object.assign(d, { id: 'n' + (i + 1), fuentes, piezas: lista(x.piezas).map(limpia).filter(Boolean), de: [], corrige: '', also: false, origen: 'investigar', comprobado: new Date().toISOString(), estado: S.estadoFuentes(fuentes, d.enunciado) }));
    });
    // otra entidad que se llama parecido (11c): el contexto es el proyecto (su título y lo que entró)
    const EN = nodo ? require('./entidades.js') : M().entidades;
    const ctx = EN ? EN.contexto([p.titulo].concat(lista(p.entradas).map(e => e.original || e.texto || '')).join('. '), '', hoy) : null;
    if (ctx && ctx.ents.length) for (let i = grano.length - 1; i >= 0; i--) { const x = EN.comprueba(grano[i], ctx); if (!x.ok) { descartados.push({ enunciado: grano[i].enunciado, por: 'otra entidad: ' + x.por }); grano.splice(i, 1); } }
    // las cifras de una serie oficial salen de su consulta fija, la misma para todos ese día (11c); las lecturas se comparten con la verificación
    const oo = Object.assign({}, o, { llama: c => llama(c) });
    const FJ = nodo ? require('./fijas.js') : M().fijas;
    if (FJ && grano.length) { const sx = { grano, afirmaciones: [] }; await FJ.fija(sx, pregunta, oo); }
    // cada cifra nueva que saldría confirmada se comprueba en su fuente (contrato § 2.2), con la serie oficial si la tiene
    const VER = nodo ? require('./verifica.js') : M().verifica;
    if (VER && grano.length) await VER.verificaHechos(grano, oo);
    // lo deportivo que cambia con una sola fuente y sin verificar no puede ser el dato bueno
    if (ctx && ctx.deporte) grano.forEach(h => { if (EN.provisional(h, ctx)) { h.provisional = true; if (ctx.partido) { h.vence = ''; h.pendiente = ''; } } });
    const sep = { tipo: 'investigar', puerta: 'investigar', original: pregunta, afirmaciones: [], grano, dicho: lista(j.voces).filter(v => v && limpia(v.quien) && limpia(v.dice)).slice(0, 4).map(v => ({ texto: limpia(v.dice), quien: limpia(v.quien), fuente: (v.fuente && S.fuentesOK([v.fuente])[0]) || null })), paja: [], hilos: lista(j.hilos).map(limpia).filter(q => q && q.length <= 120).slice(0, 3), piezas: [], entrada: { id: '' } };
    fijaHilo(null);
    const inc = await X.incorporaEnProyecto(p, sep, { llama, hilo: hilo.id, desde, origen: 'investigar' });
    const q = inc.proyecto, aHecho = inc.informe.aHecho || {};
    const nuevos = [...new Set(lista(inc.informe.mapa).map(m => m.hecho))];
    // las relaciones: entre hechos que existen, de un tipo válido, con fuente; una causal, solo con su propia fuente
    const idDe = x => (aHecho[x] || (q.hechos.some(h => h.id === x) ? x : ''));
    let nr = maxId(q.relaciones, 'R'); const rels = [];
    lista(j.relaciones).forEach(x => {
      const de = idDe(limpia(x && x.de)), a = idDe(limpia(x && x.a)), tipo = sinAcentos(x && x.tipo);
      if (!de || !a || de === a || !X.RELACIONES.includes(tipo)) return;
      if (!nuevos.includes(de) && !nuevos.includes(a)) return; // solo relaciones de lo que se acaba de traer
      let fuentes = S.fuentesOK(x.fuentes);
      if (!fuentes.length && !CAUSALES.includes(tipo)) fuentes = lista((q.hechos.find(h => h.id === (nuevos.includes(de) ? de : a)) || {}).fuentes).slice(0, 1);
      if (!fuentes.length) return; // coincidir no es causar
      if (q.relaciones.some(r => r.de === de && r.a === a && r.tipo === tipo)) return;
      const rel = { id: 'R' + (++nr), de, a, tipo, porque: limpia(x.porque).slice(0, 280), sostiene: 'fuente', fuentes };
      q.relaciones.push(rel); rels.push(rel.id);
      if (tipo === 'actualiza') { const viejo = q.hechos.find(h => h.id === a); if (viejo && viejo.estado !== 'superado') viejo.estado = 'superado'; }
    });
    moverRelaciones(q);
    // el pendiente: comprobado hoy; si sigue vivo y su fecha ha pasado, deja de esperar
    if (vence) { const v = q.hechos.find(h => h.id === vence.id); v.comprobado = new Date().toISOString(); if (v.estado !== 'superado' && v.vence && v.vence <= hoy) v.vence = ''; }
    const lh = q.hilos.find(l => l.id === hilo.id); lh.estado = 'investigado'; lh.resultado = { hechos: nuevos, relaciones: rels };
    return { proyecto: q, informe: Object.assign({}, inc.informe, { hilo: hilo.id, descartados, segundos: Math.round((Date.now() - t0) / 100) / 10, llamadas: n, cache: !r, vence: vence ? { hecho: vence.id, superado: q.hechos.find(h => h.id === vence.id).estado === 'superado' } : null }), hechos: nuevos, relaciones: rels, usd: Math.round(usd * 1e4) / 1e4 };
  }

  const api = { investigar, yaLoSabe, SISTEMA, PIDE };
  if (nodo) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).investigar = api;
})(typeof window !== 'undefined' ? window : globalThis);
