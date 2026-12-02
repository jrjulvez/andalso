// and also · MOTOR · M1: la memoria de los hechos (docs/MOTOR.md)
// El grano de cada cosa que te llega se guarda aquí como HECHOS, uno solo aunque lo digan diez medios.
// Al llegar uno nuevo: si es claramente el mismo, se juntan las fuentes; si se parece pero choca una cifra,
// decide la IA (rápida, sin buscar) si es el mismo, una actualización (el viejo queda «superado») o una contradicción (los dos «en disputa»).
// Estados de un hecho: confirmado (un organismo oficial o dos medios de referencia), una fuente, fuentes menores, en disputa, superado.
(function (raiz) {
  const S = typeof module !== 'undefined' && module.exports ? require('./separar.js') : raiz.andalsoMotor.separar;
  const vacia = () => ({ version: 1, hechos: [], entradas: [], n: 0 });
  const estadoDe = h => h.estado === 'superado' || h.estado === 'en disputa' ? h.estado : S.estadoFuentes(h.fuentes);

  const PIDE_ARBITRAJE = (a, b) => `Dos hechos de la memoria de and also. Sin buscar nada, di qué relación tienen:
- «mismo»: afirman EXACTAMENTE el mismo dato, aunque con otras palabras o con la cifra redondeada («unos 100 €» y «89,6 €» para el mismo cálculo). Si uno añade un dato que el otro no tiene (una variación, una comparación, otra fecha, otro grupo de personas), NO son el mismo: son «distintos».
- «actualiza»: es el mismo dato o la misma situación en otro momento, y B es el más reciente (por ejemplo, el valor de un índice en otra fecha).
- «contradice»: hablan de lo mismo en el mismo momento y no pueden ser verdad a la vez.
- «distintos»: hablan de cosas diferentes.
A (guardado el ${a.creado ? a.creado.slice(0, 10) : '¿?'}): «${a.enunciado}»
B (nuevo, ${b.cuando ? b.cuando.slice(0, 10) : 'hoy'}): «${b.enunciado}»
<json>{"relacion":"mismo|actualiza|contradice|distintos","porque":"una frase"}</json>`;
  const cuerpoArbitraje = (a, b) => ({ model: 'claude-haiku-5-5', max_tokens: 200, messages: [{ role: 'user', content: PIDE_ARBITRAJE(a, b) }] });

  function une(m, h, entradaId, afirmaciones) {
    h.fuentes.forEach(f => { if (!m.fuentes.some(x => x.url === f.url)) m.fuentes.push(f); });
    m.vistas.push({ entrada: entradaId, afirmaciones: h.de || [], corrige: !!h.corrige });
    if (h.corrige) m.desmiente = (m.desmiente || 0) + 1; // cuántas veces lo que llegó decía otra cosa
    m.actualizado = new Date().toISOString(); m.estado = estadoDe(m);
  }
  // incorpora el resultado de separar() a la memoria; devuelve qué ha pasado con cada hecho
  async function incorpora(mem, sep, o) {
    o = o || {}; const informe = { nuevos: [], unidos: [], actualiza: [], disputa: [], arbitrajes: 0 };
    const ahora = new Date().toISOString(), eid = sep.entrada && sep.entrada.id;
    mem.entradas.push({ id: eid, cuando: (sep.entrada && sep.entrada.cuando) || ahora, de: sep.entrada && sep.entrada.de, tipo: sep.tipo, de_que_va: sep.de_que_va, url: sep.entrada && sep.entrada.url, resumen: { grano: sep.grano.length, dicho: sep.dicho.length, paja: sep.paja.length } });
    for (const h of sep.grano) {
      const vivos = mem.hechos.filter(m => m.estado !== 'superado' && !m.vistas.some(v => v.entrada === eid)); // solo contra lo que llegó antes: los hechos de una misma entrada ya salen distintos
      let mejor = null;
      for (const m of vivos) { const c = S.compara(m.enunciado, h.enunciado), nota = c.jacc + (c.numComun ? .25 : 0) - (c.numChoca ? .25 : 0); if (!mejor || nota > mejor.nota) mejor = { m, c, nota }; }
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
      if (rel === 'mismo') { une(mejor.m, h, eid); informe.unidos.push({ hecho: mejor.m.id, enunciado: mejor.m.enunciado }); continue; }
      const nuevo = { id: 'H' + (++mem.n), enunciado: h.enunciado, fuentes: h.fuentes.slice(), vistas: [{ entrada: eid, afirmaciones: h.de || [], corrige: !!h.corrige }], desmiente: h.corrige ? 1 : 0, also: !!h.also, creado: ahora, actualizado: ahora, relaciones: [] };
      nuevo.estado = estadoDe(nuevo);
      if (rel === 'actualiza') { mejor.m.estado = 'superado'; mejor.m.relaciones.push({ tipo: 'superado por', con: nuevo.id }); nuevo.relaciones.push({ tipo: 'actualiza', con: mejor.m.id }); informe.actualiza.push({ viejo: mejor.m.id, nuevo: nuevo.id }); }
      if (rel === 'contradice') { mejor.m.estado = nuevo.estado = 'en disputa'; mejor.m.relaciones.push({ tipo: 'contradice', con: nuevo.id }); nuevo.relaciones.push({ tipo: 'contradice', con: mejor.m.id }); informe.disputa.push({ a: mejor.m.id, b: nuevo.id }); }
      mem.hechos.push(nuevo); informe.nuevos.push({ hecho: nuevo.id, enunciado: nuevo.enunciado });
    }
    return informe;
  }
  const api = { vacia, incorpora, PIDE_ARBITRAJE, estadoDe };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).memoria = api;
})(typeof window !== 'undefined' ? window : globalThis);
