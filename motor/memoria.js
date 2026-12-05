// and also · MOTOR · M1: la memoria de los hechos (docs/MOTOR.md)
// El grano de cada cosa que te llega se guarda aquí como HECHOS, uno solo aunque lo digan diez medios.
// Al llegar uno nuevo: si es claramente el mismo, se juntan las fuentes; si se parece pero choca una cifra,
// decide la IA (rápida, sin buscar) si es el mismo, una actualización (el viejo queda «superado») o una contradicción (los dos «en disputa»).
// Estados de un hecho: confirmado (un organismo oficial o dos medios de referencia), sin confirmar (antes «una fuente»), fuentes menores (más de una), en disputa, superado.
(function (raiz) {
  const S = typeof module !== 'undefined' && module.exports ? require('./separar.js') : raiz.andalsoMotor.separar;
  const vacia = () => ({ version: 1, hechos: [], entradas: [], n: 0 });
  // el estado sale de las fuentes; una cifra que no se ve en su fuente (verificada === false) no deja «confirmado» (contrato § 2.2)
  const estadoDe = h => h.estado === 'superado' || h.estado === 'en disputa' ? h.estado : S.estadoHecho(h);
  // los campos del grano que pasan al hecho (contrato § 5): sin ellos, la memoria se comporta como antes
  const CAMPOS = ['corto', 'pregunta', 'cifra', 'fecha', 'lugar', 'cambia', 'vence', 'pendiente', 'serie', 'huella', 'piezas', 'origen', 'comprobado', 'fija', 'provisional'];
  // la comprobación de la cifra se junta aparte: lo visto en una fuente (true) manda sobre lo no visto (false), y esto sobre lo no leído (null)
  const PESO = v => (v === true ? 3 : v === false ? 2 : v === null ? 1 : 0);
  const verifica = (h, de) => { if (PESO(de.verificada) > PESO(h.verificada)) { h.verificada = de.verificada; if (de.verificada_en) h.verificada_en = de.verificada_en; } };
  const vacio = v => v == null || v === '' || (Array.isArray(v) && !v.length);
  const copia = (h, de, soloHuecos) => { verifica(h, de); CAMPOS.forEach(k => { if (vacio(de[k])) return; if (soloHuecos && !vacio(h[k]) && k !== 'comprobado') return; h[k] = Array.isArray(de[k]) ? de[k].slice() : de[k] && typeof de[k] === 'object' ? Object.assign({}, de[k]) : de[k]; }); };
  // dónde apareció: una entrada (lo normal) o un hilo (al investigar)
  const sitio = (o, eid) => o.hilo ? { hilo: o.hilo } : { entrada: eid };
  const vioEn = (m, eid, o) => (m.vistas || []).some(v => o.hilo ? v.hilo === o.hilo : v.entrada === eid);

  const PIDE_ARBITRAJE = (a, b) => `Dos hechos de la memoria de and also. Sin buscar nada, di qué relación tienen:
- «mismo»: afirman EXACTAMENTE el mismo dato, aunque con otras palabras o con la cifra redondeada («unos 100 €» y «89,6 €» para el mismo cálculo). Si uno añade un dato que el otro no tiene (una variación, una comparación, otra fecha, otro grupo de personas), NO son el mismo: son «distintos».
- «actualiza»: es el mismo dato o la misma situación en otro momento, y B es el más reciente (por ejemplo, el valor de un índice en otra fecha).
- «contradice»: hablan de lo mismo en el mismo momento y no pueden ser verdad a la vez.
- «distintos»: hablan de cosas diferentes.
A (guardado el ${a.creado ? a.creado.slice(0, 10) : '¿?'}): «${a.enunciado}»
B (nuevo, ${b.cuando ? b.cuando.slice(0, 10) : 'hoy'}): «${b.enunciado}»
<json>{"relacion":"mismo|actualiza|contradice|distintos","porque":"una frase"}</json>`;
  const cuerpoArbitraje = (a, b) => ({ model: 'claude-haiku-5-5', max_tokens: 200, messages: [{ role: 'user', content: PIDE_ARBITRAJE(a, b) }] });

  function une(m, h, entradaId, o) {
    o = o || {}; m.fuentes = m.fuentes || []; m.vistas = m.vistas || [];
    h.fuentes.forEach(f => { if (!m.fuentes.some(x => x.url === f.url)) m.fuentes.push(f); });
    m.vistas.push(Object.assign(sitio(o, entradaId), { afirmaciones: h.de || [], corrige: !!h.corrige }));
    copia(m, h, true); // rellena lo que le faltaba (corto, fecha…) y pone al día cuándo se comprobó
    if (h.corrige) m.desmiente = (m.desmiente || 0) + 1; // cuántas veces lo que llegó decía otra cosa
    m.actualizado = new Date().toISOString(); m.estado = estadoDe(m);
  }
  // incorpora el resultado de separar() a la memoria; devuelve qué ha pasado con cada hecho
  async function incorpora(mem, sep, o) {
    o = o || {}; const informe = { nuevos: [], unidos: [], actualiza: [], disputa: [], arbitrajes: 0 };
    const ahora = new Date().toISOString(), eid = sep.entrada && sep.entrada.id;
    informe.mapa = [];
    mem.hechos = mem.hechos || []; mem.entradas = mem.entradas || []; mem.n = mem.hechos.reduce((x, h) => Math.max(x, +(String(h.id).match(/^H(\d+)$/) || [0, 0])[1]), mem.n >= 0 ? mem.n : 0); // nunca repite un id, aunque falte «n»
    // con o.completa se guarda la entrada entera (con sus afirmaciones); si no, un resumen, como antes. Al investigar (o.hilo) no hay entrada
    if (!o.hilo) mem.entradas.push(o.completa
      ? Object.assign({ cuando: ahora }, sep.entrada, { id: eid, tipo: (sep.entrada && sep.entrada.tipo) || sep.tipo, puerta: sep.puerta || (sep.entrada && sep.entrada.puerta) || 'separar', original: sep.original || '', lectura: sep.lectura || '', de_que_va: sep.de_que_va || '', estado: sep.estado || null, afirmaciones: (sep.afirmaciones || []).map(a => Object.assign({}, a)), premisa: sep.premisa || null, coste: sep.coste || null })
      : { id: eid, cuando: (sep.entrada && sep.entrada.cuando) || ahora, de: sep.entrada && sep.entrada.de, tipo: sep.tipo, de_que_va: sep.de_que_va, url: sep.entrada && sep.entrada.url, resumen: { grano: sep.grano.length, dicho: (sep.dicho || []).length, paja: (sep.paja || []).length } });
    for (const h of sep.grano) {
      const vivos = mem.hechos.filter(m => m.estado !== 'superado' && !vioEn(m, eid, o)); // solo contra lo que llegó antes: los hechos de una misma entrada ya salen distintos
      let mejor = null;
      for (const m of vivos) { const c = S.compara(m.enunciado || '', h.enunciado), nota = c.jacc + (c.numComun ? .25 : 0) - (c.numChoca ? .25 : 0); if (!mejor || nota > mejor.nota) mejor = { m, c, nota }; }
      // claro: dicen lo mismo y ninguna cifra difiere (compartir una cifra precisa con el mismo asunto basta)
      const c = mejor && mejor.c, claro = c && !c.numChoca && !c.numDifiere && (c.jacc >= .5 || (c.numComun && c.over >= .5) || (c.numPreciso && c.over >= .3));
      // dudoso: se parecen, pero alguna cifra cambia (¿redondeo, dato más nuevo o contradicción?): lo decide la IA rápida
      const dudoso = c && !claro && (c.over >= .45 || (c.numComun && c.over >= .25));
      let rel = claro ? 'mismo' : 'distintos';
      if (dudoso && o.llama && informe.arbitrajes < (o.maxArbitrajes == null ? 2 : o.maxArbitrajes)) {
        informe.arbitrajes++;
        try { const j = S.sacarJSON(S.textoDe(await o.llama(cuerpoArbitraje(mejor.m, { enunciado: h.enunciado, cuando: ahora })))); rel = ['mismo', 'actualiza', 'contradice', 'distintos'].includes(j.relacion) ? j.relacion : 'distintos'; }
        catch (e) { rel = 'distintos'; }
      }
      if (rel === 'mismo') { une(mejor.m, h, eid, o); informe.unidos.push({ hecho: mejor.m.id, enunciado: mejor.m.enunciado }); informe.mapa.push({ grano: h.id, hecho: mejor.m.id }); continue; }
      const nuevo = { id: 'H' + (++mem.n), enunciado: h.enunciado, fuentes: h.fuentes.slice(), vistas: [Object.assign(sitio(o, eid), { afirmaciones: h.de || [], corrige: !!h.corrige })], desmiente: h.corrige ? 1 : 0, also: !!h.also, creado: ahora, actualizado: ahora, relaciones: [] };
      copia(nuevo, h);
      nuevo.estado = estadoDe(nuevo);
      const rels = m => (m.relaciones = m.relaciones || []);
      if (rel === 'actualiza') { mejor.m.estado = 'superado'; rels(mejor.m).push({ tipo: 'superado por', con: nuevo.id }); nuevo.relaciones.push({ tipo: 'actualiza', con: mejor.m.id }); informe.actualiza.push({ viejo: mejor.m.id, nuevo: nuevo.id }); }
      if (rel === 'contradice') { mejor.m.estado = nuevo.estado = 'en disputa'; rels(mejor.m).push({ tipo: 'contradice', con: nuevo.id }); nuevo.relaciones.push({ tipo: 'contradice', con: mejor.m.id }); informe.disputa.push({ a: mejor.m.id, b: nuevo.id }); }
      mem.hechos.push(nuevo); informe.nuevos.push({ hecho: nuevo.id, enunciado: nuevo.enunciado }); informe.mapa.push({ grano: h.id, hecho: nuevo.id });
    }
    return informe;
  }
  const api = { vacia, incorpora, PIDE_ARBITRAJE, estadoDe, CAMPOS, PESO };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).memoria = api;
})(typeof window !== 'undefined' ? window : globalThis);
