// and also · MOTOR · el tema (docs/MOTOR.md, «Los cimientos»)
// Un tema no guarda piezas: guarda lo que se sabe. Cuatro alturas:
//   hecho     → uno solo aunque lo digan diez, con sus fuentes, su origen real y su historia
//   pregunta  → lo que el tema intenta resolver; los hechos cuelgan de ella a favor, en contra o matizando
//   respuesta → lo que se sostiene hoy, en qué hechos se apoya, qué la tumbaría y qué se pensaba antes
//   síntesis  → lo que se sabe del tema entero, apoyada en respuestas
// Traer algo es DIGERIRLO: una lista de operaciones. La IA propone las operaciones; el código las comprueba y calcula
// la seguridad y lo que ha quedado viejo. La IA no puede decir cuánta seguridad hay ni citar un hecho que no existe.
(function (raiz) {
  const SENTIDOS = ['si', 'no', 'matiza'], TIPOS = { dato: 1, prevision: .5, opinion: .25, sinfuente: .25 };
  const nuevo = (id, titulo) => ({ version: 1, id, titulo, entradas: [], hechos: {}, preguntas: {}, choques: [], sintesis: null, sintesisAntes: [], diario: [] });
  const falla = m => { throw new Error(m); };
  const vivo = h => h && !h.caduca;

  // ---------- lo que arrastra un cambio ----------
  function toca(t, hid, n, por) { // un hecho ha cambiado: lo que se apoya en él hay que volver a mirarlo
    for (const p of Object.values(t.preguntas)) if (p.cuelgan.some(c => c.hecho === hid) || (p.respuesta && p.respuesta.apoyos.includes(hid))) revisa(t, p.id, n, por);
  }
  function revisa(t, pid, n, por) {
    const p = t.preguntas[pid]; if (p.respuesta && !p.revisar) p.revisar = { n, por };
    if (t.sintesis && t.sintesis.apoyos.includes(pid) && !t.sintesis.revisar) t.sintesis.revisar = { n, por };
    for (const q of Object.values(t.preguntas)) if ((q.depende || []).some(d => d.de === pid) && q.respuesta && !q.revisar) q.revisar = { n, por: `cambia «${p.texto}»` };
    if (p.padre && t.preguntas[p.padre].respuesta && !t.preguntas[p.padre].revisar) revisa(t, p.padre, n, por);
  }

  // ---------- las operaciones ----------
  const OPS = {
    hecho(t, o, e) { if (t.hechos[o.id]) falla(`el hecho ${o.id} ya existe`); if (!o.texto || !TIPOS[o.tipo || 'dato']) falla(`hecho ${o.id} mal formado`); t.hechos[o.id] = { id: o.id, texto: o.texto, tipo: o.tipo || 'dato', valor: o.valor || '', de: e.fecha || '', origen: o.origen || e.origen || e.medio, fuentes: [fuente(e, o)], historia: [], n: e.n }; return `nuevo: ${o.texto}`; },
    repite(t, o, e) { const h = t.hechos[o.hecho] || falla(`repite ${o.hecho}: no existe`); h.fuentes.push(Object.assign(fuente(e, o), o.origen && o.origen !== h.origen ? { origen: o.origen } : {})); if (o.origen && o.origen !== h.origen) toca(t, h.id, e.n, 'otra fuente independiente'); return o.origen && o.origen !== h.origen ? `lo confirma otra fuente: ${h.texto}` : `ya lo sabías, y viene del mismo sitio (${h.origen})`; },
    actualiza(t, o, e) { const h = t.hechos[o.hecho] || falla(`actualiza ${o.hecho}: no existe`); h.historia.push({ texto: h.texto, valor: h.valor, de: h.de, n: h.n }); h.texto = o.texto; h.valor = o.valor || ''; h.de = e.fecha || ''; h.n = e.n; h.fuentes.push(fuente(e, o)); toca(t, h.id, e.n, `se mueve: ${o.texto}`); return `se mueve: ${h.historia[h.historia.length - 1].valor || 'antes'} → ${h.valor || h.texto}`; },
    caduca(t, o, e) { const h = t.hechos[o.hecho] || falla(`caduca ${o.hecho}: no existe`); h.caduca = { n: e.n, porque: o.porque }; h.fuentes.push(fuente(e, o)); toca(t, h.id, e.n, `ya no vale: ${h.texto}`); return `deja de valer: ${h.texto} (${o.porque})`; },
    pregunta(t, o, e) { if (t.preguntas[o.id]) falla(`la pregunta ${o.id} ya existe`); if (o.padre && !t.preguntas[o.padre]) falla(`padre ${o.padre} no existe`); t.preguntas[o.id] = { id: o.id, texto: o.texto, corto: o.corto || o.texto.replace(/[¿?]/g, '').split(' ').slice(0, 3).join(' '), grupo: (o.padre && t.preguntas[o.padre].grupo) || o.grupo || 'Lo demás', padre: o.padre || null, abrio: o.porque || '', cuelgan: [], depende: [], respuesta: null, antes: [], revisar: null, postura: null, n: e.n }; return `se abre una pregunta: ${o.texto}`; },
    cuelga(t, o, e) { const p = t.preguntas[o.de] || falla(`cuelga: no existe la pregunta ${o.de}`); if (!t.hechos[o.hecho]) falla(`cuelga: no existe el hecho ${o.hecho}`); if (!SENTIDOS.includes(o.sentido)) falla(`sentido ${o.sentido}`); p.cuelgan = p.cuelgan.filter(c => c.hecho !== o.hecho); p.cuelgan.push({ hecho: o.hecho, sentido: o.sentido, peso: o.peso || 1, porque: o.porque || '' }); revisa(t, p.id, e.n, t.hechos[o.hecho].texto); return null; },
    choca(t, o, e) { [o.a, o.b].forEach(h => t.hechos[h] || falla(`choca: no existe ${h}`)); t.choques.push({ id: o.id, a: o.a, b: o.b, en: o.en, porque: o.porque, vivo: true, n: e.n }); revisa(t, o.en, e.n, 'dos cosas no cuadran'); return `no cuadra con lo que tenías: ${o.porque}`; },
    aclara(t, o, e) { const c = t.choques.find(x => x.id === o.choque) || falla(`aclara: no existe ${o.choque}`); (c.pistas = c.pistas || []).push({ n: e.n, texto: o.texto }); if (o.cierra) c.vivo = false; revisa(t, c.en, e.n, o.texto); return `${o.cierra ? 'aclara' : 'da una pista sobre'} algo que no cuadraba: ${o.texto}`; },
    depende(t, o) { const p = t.preguntas[o.pregunta] || falla(`depende: ${o.pregunta}`); t.preguntas[o.de] || falla(`depende: ${o.de}`); p.depende.push({ de: o.de, porque: o.porque }); return `se tocan dos preguntas: ${o.porque}`; },
    paja(t, o) { return `se queda fuera: ${o.porque}`; },
    respuesta(t, o, e) { const p = t.preguntas[o.de] || falla(`respuesta: ${o.de}`); if (!o.apoyos || !o.apoyos.length) falla(`respuesta a ${o.de} sin apoyos`); o.apoyos.forEach(h => vivo(t.hechos[h]) || falla(`la respuesta a ${o.de} se apoya en ${h}, que no existe o ya no vale`)); if (!o.tumbaria) falla(`la respuesta a ${o.de} no dice qué la tumbaría`); const igual = p.respuesta && p.respuesta.texto === o.texto; if (p.respuesta && !igual) p.antes.push(p.respuesta); const s = seguridad(t, p.id); p.respuesta = { texto: o.texto, apoyos: o.apoyos.slice(), tumbaria: o.tumbaria, seguridad: s.grado, n: e.n }; p.revisar = null; if (igual) return null; if (t.sintesis && t.sintesis.apoyos.includes(p.id) && !t.sintesis.revisar) t.sintesis.revisar = { n: e.n, por: `cambia la respuesta a «${p.texto}»` }; return p.antes.length ? `cambia tu respuesta a «${p.texto}»` : `primera respuesta a «${p.texto}»`; },
    postura(t, o, e) { const p = t.preguntas[o.de] || falla(`postura: ${o.de}`); if (!['si', 'no', 'nose'].includes(o.lado)) falla(`postura ${o.lado}`); if (p.postura) (p.posturasAntes = p.posturasAntes || []).push(p.postura); p.postura = { lado: o.lado, texto: o.texto || '', n: e.n }; return null; },
    sintesis(t, o, e) { const fr = o.frases || [{ texto: o.texto, apoyos: o.apoyos }]; o = { texto: fr.map(f => f.texto).join(' '), apoyos: [...new Set(fr.flatMap(f => f.apoyos))], frases: fr }; if (!fr.length || fr.some(f => !f.texto || !f.apoyos.length)) falla('síntesis con frases sin apoyo'); o.apoyos.forEach(p => (t.preguntas[p] && t.preguntas[p].respuesta) || falla(`síntesis apoyada en ${p}, sin respuesta`)); if (t.sintesis) t.sintesisAntes.push(t.sintesis); t.sintesis = { texto: o.texto, apoyos: o.apoyos, frases: fr, n: e.n, revisar: null }; return null; },
  };
  const fuente = (e, o) => { const f = Object.assign({}, e, (o && o.fuente) || {}); return { medio: f.medio, url: f.url || '', fecha: f.fecha || '', n: e.n, leida: f.leida || 'resumen' }; };

  // Digerir: o entra todo o no entra nada
  const copia = t => JSON.parse(JSON.stringify(t));
  function aplica(c, e) { const n = c.entradas.length + 1, ent = Object.assign({}, e, { n }); delete ent.ops; const notas = [];
    (e.ops || []).forEach(o => { if (!OPS[o.op]) falla(`operación desconocida: ${o.op}`); let r; try { r = OPS[o.op](c, o, ent); } catch (x) { falla(`entrada ${n} (${e.que}): ${x.message}`); } if (r) notas.push(r); });
    c.entradas.push(ent); c.diario.push({ n, que: e.que, notas }); return c; }
  const INTERNAS = ['respuesta', 'sintesis', 'postura'];
  // Repasar u opinar: rehace respuestas y síntesis, o apunta lo que piensa la persona. No es una entrada.
  function repasaEn(c, ops) { const e = { n: c.entradas.length, medio: 'repaso' }; ops.forEach(o => { if (!INTERNAS.concat('depende').includes(o.op)) falla(`en un repaso no cabe ${o.op}`); const r = OPS[o.op](c, o, e); if (r) c.diario.push({ n: e.n, que: 'repaso', notas: [r] }); }); return c; }
  const digiere = (t, e) => aplica(copia(t), e), repasa = (t, ops) => repasaEn(copia(t), ops);
  // Un tema es la suma de lo que le ha pasado: se puede rehacer hasta cualquier momento
  function rehace(id, titulo, sucesos, hasta) { const c = nuevo(id, titulo); for (const x of sucesos) { if (x.k === 'cosa') { if (hasta != null && c.entradas.length >= hasta) break; aplica(c, x.e); } else repasaEn(c, x.ops); } return c; }

  // ---------- lo que se calcula (nadie lo escribe) ----------
  function seguridad(t, pid) { // cuenta orígenes independientes, no artículos; tres opiniones no valen como tres datos
    const p = t.preguntas[pid], suma = { si: 0, no: 0 }, orig = { si: new Set(), no: new Set() };
    p.cuelgan.forEach(c => { const h = t.hechos[c.hecho]; if (!vivo(h) || c.sentido === 'matiza') return; const os = new Set([h.origen].concat(h.fuentes.map(f => f.origen).filter(Boolean))); os.forEach(o => { if (!orig[c.sentido].has(o)) { orig[c.sentido].add(o); suma[c.sentido] += TIPOS[h.tipo] * c.peso; } }); });
    const tot = suma.si + suma.no, lado = suma.si >= suma.no ? 'si' : 'no', parte = tot ? suma[lado] / tot : 0, k = orig[lado].size, choque = t.choques.some(c => c.vivo && c.en === pid);
    let grado = !tot ? 'sin datos' : parte < .7 ? 'en discusión' : k >= 3 && suma[lado] >= 2 ? 'se sostiene' : k >= 2 ? 'apunta a eso' : 'lo dice uno solo';
    if (choque && grado === 'se sostiene') grado = 'apunta a eso';
    return { grado, lado, si: suma.si, no: suma.no, origenes: { si: orig.si.size, no: orig.no.size }, choque };
  }
  // Qué pasaría si un hecho no fuera verdad
  function sinEl(t, hid) { const d = copia(t); Object.values(d.preguntas).forEach(p => { p.revisar = null; }); if (d.sintesis) d.sintesis.revisar = null; const q = digiere(d, { que: '¿y si no?', medio: '', ops: [{ op: 'caduca', hecho: hid, porque: '¿y si no?' }] }); return { cae: Object.values(q.preguntas).filter(p => p.revisar).map(p => ({ id: p.id, antes: seguridad(t, p.id).grado, ahora: seguridad(q, p.id).grado })), sintesis: !!(q.sintesis && q.sintesis.revisar) }; }
  // Lo que piensa la persona frente a lo que hay
  function contraste(t, pid) { const p = t.preguntas[pid], y = p.postura; if (!y) return null; const s = seguridad(t, pid), hs = c => p.cuelgan.filter(x => x.sentido === c && vivo(t.hechos[x.hecho])).sort((a, b) => TIPOS[t.hechos[b.hecho].tipo] * b.peso - TIPOS[t.hechos[a.hecho].tipo] * a.peso).map(x => t.hechos[x.hecho]); const contra = y.lado === 'si' ? hs('no') : y.lado === 'no' ? hs('si') : []; return { lado: y.lado, seguridad: s, contigo: y.lado === 'nose' ? null : s.grado === 'sin datos' ? null : s.grado === 'en discusión' ? 'discute' : s.lado === y.lado, contra: contra[0] || null, movido: p.cuelgan.map(c => t.hechos[c.hecho]).filter(h => h.n > y.n || (h.caduca && h.caduca.n > y.n)) }; }
  const raices = t => Object.values(t.preguntas).filter(p => !p.padre), hijas = (t, id) => Object.values(t.preguntas).filter(p => p.padre === id);
  function salud(t) {
    const hs = Object.values(t.hechos), ps = Object.values(t.preguntas), f = hs.reduce((s, h) => s + h.fuentes.length, 0);
    return { entradas: t.entradas.length, hechos: hs.filter(vivo).length, caducos: hs.filter(h => h.caduca).length, movidos: hs.filter(h => h.historia.length).length, fuentes: f, preguntas: ps.length, raices: raices(t).length, conRespuesta: ps.filter(p => p.respuesta).length, sinRespuesta: ps.filter(p => !p.respuesta).map(p => p.texto), porRevisar: ps.filter(p => p.revisar).map(p => p.id), cambiadas: ps.reduce((s, p) => s + p.antes.length, 0), firmes: ps.filter(p => ['se sostiene', 'apunta a eso'].includes(seguridad(t, p.id).grado)).length, choques: t.choques.filter(c => c.vivo).length, enlazadas: ps.reduce((s, p) => s + p.depende.length, 0), sintesisVieja: !!(t.sintesis && t.sintesis.revisar) };
  }

  // ---------- contarlo ----------
  function pagina(t) { // lo que se lee arriba: cabe en una página tenga 5 cosas o 500
    const l = [`# ${t.titulo}`, '', t.sintesis ? t.sintesis.texto + (t.sintesis.revisar ? ' *(por revisar)*' : '') : '*(sin síntesis)*', ''];
    raices(t).forEach(p => { const s = seguridad(t, p.id), k = hijas(t, p.id).length; l.push(`**${p.texto}** ${p.respuesta ? p.respuesta.texto : 'Aún sin respuesta.'} *(${s.grado}${p.revisar ? '; por revisar' : ''}${k ? `; ${k === 1 ? 'una pregunta' : k + ' preguntas'} debajo` : ''})*`, ''); });
    return l.join('\n');
  }
  function detalle(t) { // hasta la fuente
    const l = [], una = (p, h) => {
      const s = seguridad(t, p.id); l.push(`${'#'.repeat(h)} ${p.texto}`, '', `**${p.respuesta ? p.respuesta.texto : 'Aún sin respuesta.'}**`, '', `Seguridad: ${s.grado} (a favor ${s.origenes.si}, en contra ${s.origenes.no}; orígenes independientes).${p.respuesta ? ' La tumbaría: ' + p.respuesta.tumbaria : ''}`, '');
      p.antes.forEach(a => l.push(`- Antes (hasta la entrada ${a.n}): ~~${a.texto}~~`)); if (p.antes.length) l.push('');
      p.cuelgan.forEach(c => { const x = t.hechos[c.hecho]; l.push(`- ${{ si: 'A favor', no: 'En contra', matiza: 'Matiza' }[c.sentido]}: ${x.caduca ? `~~${x.texto}~~ (${x.caduca.porque})` : x.texto}${x.tipo !== 'dato' ? ` [${x.tipo === 'prevision' ? 'previsión' : 'opinión'}]` : ''}${x.historia.length ? ` Antes: ${x.historia.map(y => y.valor || y.texto).join(' → ')}.` : ''} ${x.fuentes.map(f => f.url ? `[${f.medio}](${f.url})` : f.medio).join(', ')}`); });
      t.choques.filter(c => c.en === p.id).forEach(c => l.push(`- **${c.vivo ? 'No cuadra' : 'No cuadraba'}:** ${c.porque}${(c.pistas || []).map(y => ` Pista: ${y.texto}`).join('')}`)); p.depende.forEach(d => l.push(`- Se toca con «${t.preguntas[d.de].texto}»: ${d.porque}`)); l.push(''); hijas(t, p.id).forEach(q => una(q, h + 1)); };
    raices(t).forEach(p => una(p, 2)); return l.join('\n');
  }
  const api = { nuevo, digiere, repasa, rehace, sinEl, contraste, TIPOS, seguridad, salud, pagina, detalle, raices, hijas, OPS: Object.keys(OPS) };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).tema = api;
})(typeof self !== 'undefined' ? self : this);
