// and also · MOTOR · relacionar: las relaciones entre hechos de un tema (contrato del núcleo, § 3.6 del núcleo 2)
//   tuya(tema, de, a, tipo, porque) → { tema, relacion } | { error }   (sin IA: la relación la pones tú)
//   quita(tema, idRelacion) → tema
//   propone(proyecto, o) → { proyecto, relaciones: [ids], descartadas, usd }   (Haiku sin búsqueda; o.llama)
//   entre(proyectos) → [{ huella, corto, en: [{ proyecto, hecho }] }]           (sin IA)
//   une(origen, destino, huella) → { proyecto, hechos: [ids], relaciones: [ids] } (sin IA: «Une los dos proyectos»)
// No muta el tema que recibe: devuelve uno nuevo, listo para guardar.
// Una relación propuesta solo queda si se apoya en una fuente de uno de sus dos hechos: coincidir no es causar (regla 4 de ERA).
(function (raiz) {
  const nodo = typeof module !== 'undefined' && module.exports;
  const S = () => (nodo ? require('./separar.js') : (raiz.andalsoMotor || {}).separar);
  const TIPOS = ['explica', 'consecuencia', 'contradice', 'amplia', 'ejemplo', 'actualiza'];
  const lista = x => (Array.isArray(x) ? x : []);
  const maxId = (l, letra) => lista(l).reduce((m, x) => Math.max(m, +(String(x && x.id || '').match(new RegExp('^' + letra + '(\\d+)$')) || [0, 0])[1]), 0);
  const sello = t => { const ahora = Math.max(Date.now(), ((t && t.mod) || 0) + 1); return { actualizado: new Date(ahora).toISOString(), mod: ahora }; };
  const vivo = h => h && h.estado !== 'superado' && !h.borrado;

  function tuya(tema, de, a, tipo, porque) {
    const ids = new Set(lista(tema && tema.hechos).map(h => h.id));
    if (!ids.has(de) || !ids.has(a)) return { error: 'Los dos hechos tienen que estar en el tema.' };
    if (de === a) return { error: 'Un hecho no se relaciona consigo mismo.' };
    if (!TIPOS.includes(tipo)) return { error: 'Ese tipo de relación no existe.' };
    const rels = lista(tema.relaciones);
    if (rels.some(r => r.de === de && r.a === a && r.tipo === tipo)) return { error: 'Esa relación ya está.' };
    const n = rels.reduce((m, r) => Math.max(m, +(String(r.id || '').match(/^R(\d+)$/) || [0, 0])[1]), 0) + 1;
    const relacion = { id: 'R' + n, de, a, tipo, porque: String(porque || '').trim().slice(0, 280), sostiene: 'tuya', fuentes: [] };
    const ahora = Date.now();
    return { relacion, tema: Object.assign({}, tema, { relaciones: rels.concat(relacion), actualizado: new Date(ahora).toISOString(), mod: ahora }) };
  }
  function quita(tema, id) {
    const ahora = Date.now();
    return Object.assign({}, tema, { relaciones: lista(tema && tema.relaciones).filter(r => r.id !== id), actualizado: new Date(ahora).toISOString(), mod: ahora });
  }

  // ---------- propone: la IA lee los hechos y dice cuáles se relacionan, con la fuente que lo dice ----------
  const MODELO = 'claude-haiku-5-5', MAX_HECHOS = 40;
  const PIDE = hechos => `Estos son los hechos de un proyecto. Cada uno trae sus fuentes (url).

${hechos}

Di qué pares se relacionan y cómo. Tipos: «explica» y «consecuencia» (de es la causa, a el efecto), «contradice», «amplia», «ejemplo», «actualiza» (de es el dato nuevo que deja viejo a a).
Reglas: coincidir en el tiempo no es causar; una relación solo vale si UNA de las fuentes de los dos hechos la dice o la deja clara, y das esa url tal cual. Sin esa fuente, no la pongas. No opines. Como mucho 10. Si no hay ninguna clara, la lista va vacía.

Responde SOLO con JSON entre <json> y </json>:
<json>{"relaciones":[{"de":"H1","a":"H2","tipo":"","porque":"una frase","fuente":"url"}]}</json>`;
  const urlNorm = u => String(u || '').trim().replace(/^https?:\/\/(www\.)?/i, '').replace(/[#?].*$/, '').replace(/\/+$/, '').toLowerCase();

  async function propone(proyecto, o) {
    o = o || {};
    if (!o.llama) return { error: 'sin IA' };
    const p = JSON.parse(JSON.stringify(proyecto || {}));
    p.relaciones = lista(p.relaciones);
    const vivos = lista(p.hechos).filter(vivo).slice(-MAX_HECHOS);
    if (vivos.length < 2) return { proyecto: p, relaciones: [], descartadas: [], usd: 0 };
    const texto = vivos.map(h => `- ${h.id} · ${h.corto || ''} · ${h.enunciado}${h.fecha ? ' (' + h.fecha + ')' : ''}\n  fuentes: ${lista(h.fuentes).map(f => f.url).filter(Boolean).join(' ') || 'ninguna'}`).join('\n');
    const modelo = o.modelo || MODELO;
    const r = await o.llama({ model: modelo, max_tokens: o.maxTokens || 1500, messages: [{ role: 'user', content: PIDE(texto) }] });
    const j = S().sacarJSON(S().textoDe(r)) || {};
    const H = id => vivos.find(h => h.id === id);
    let n = maxId(p.relaciones, 'R'); const nuevas = [], descartadas = [];
    lista(j.relaciones).forEach(x => {
      const de = String(x && x.de || '').trim(), a = String(x && x.a || '').trim(), tipo = S().sinAcentos(x && x.tipo), porque = S().limpia(x && x.porque).slice(0, 280);
      const fuera = por => descartadas.push({ de, a, tipo, por });
      if (!H(de) || !H(a) || de === a) return fuera('no son dos hechos vivos del proyecto');
      if (!TIPOS.includes(tipo)) return fuera('tipo que no existe');
      if (!porque) return fuera('sin porqué');
      // la fuente tiene que ser de uno de los dos hechos: la IA no puede traer una nueva
      const u = urlNorm(x.fuente && (x.fuente.url || x.fuente));
      const fuente = u && lista(H(de).fuentes).concat(lista(H(a).fuentes)).find(f => urlNorm(f.url) === u);
      if (!fuente) return fuera('no se apoya en una fuente de los dos hechos');
      if (p.relaciones.some(r => (r.de === de && r.a === a) || (r.de === a && r.a === de && r.tipo === tipo))) return fuera('ya está');
      const rel = { id: 'R' + (++n), de, a, tipo, porque, sostiene: 'fuente', fuentes: [fuente], origen: 'propone' };
      p.relaciones.push(rel); nuevas.push(rel.id);
    });
    if (nuevas.length) Object.assign(p, sello(p));
    return { proyecto: p, relaciones: nuevas, descartadas, usd: S().usdDe(r, modelo) };
  }

  // ---------- entre: el mismo dato en dos o más proyectos (por su huella) ----------
  const huellaDe = h => h.huella || S().huellaHecho(h.enunciado, h.cifra, h.fecha);
  function entre(proyectos) {
    const ps = (Array.isArray(proyectos) ? proyectos : lista(proyectos && proyectos.temas)).filter(p => p && p.id && !p.borrado);
    const por = new Map();
    ps.forEach(p => lista(p.hechos).filter(vivo).forEach(h => {
      const k = huellaDe(h); if (!k) return;
      const x = por.get(k) || { huella: k, corto: '', en: [] };
      if (!x.en.some(e => e.proyecto === p.id)) x.en.push({ proyecto: p.id, hecho: h.id });
      x.corto = x.corto || h.corto || String(h.enunciado || '').split(' ').slice(0, 6).join(' ');
      por.set(k, x);
    }));
    return [...por.values()].filter(x => x.en.length >= 2).sort((a, b) => b.en.length - a.en.length);
  }

  // ---------- une: copia al destino los hechos del origen que explican el compartido ----------
  function une(origen, destino, huella) {
    const enO = lista(origen && origen.hechos).find(h => vivo(h) && huellaDe(h) === huella);
    const enD = lista(destino && destino.hechos).find(h => vivo(h) && huellaDe(h) === huella);
    if (!enO || !enD) return { error: 'Ese dato no está en los dos proyectos.' };
    const q = JSON.parse(JSON.stringify(destino));
    q.hechos = lista(q.hechos); q.relaciones = lista(q.relaciones);
    const causas = lista(origen.relaciones).filter(r => r.a === enO.id && (r.tipo === 'explica' || r.tipo === 'consecuencia'));
    let nh = Math.max(+q.n || 0, maxId(q.hechos, 'H')), nr = maxId(q.relaciones, 'R');
    const hechos = [], relaciones = [];
    causas.forEach(r => {
      const h = lista(origen.hechos).find(x => x.id === r.de); if (!vivo(h)) return;
      const k = huellaDe(h);
      let id = (q.hechos.find(x => vivo(x) && huellaDe(x) === k) || {}).id;
      if (!id) { id = 'H' + (++nh); q.hechos.push(Object.assign(JSON.parse(JSON.stringify(h)), { id, huella: k, vistas: [], desde: { proyecto: origen.id, hecho: h.id } })); hechos.push(id); }
      if (!q.relaciones.some(x => x.de === id && x.a === enD.id && x.tipo === r.tipo)) { const rel = Object.assign({}, r, { id: 'R' + (++nr), de: id, a: enD.id }); q.relaciones.push(rel); relaciones.push(rel.id); }
    });
    q.n = nh;
    if (hechos.length || relaciones.length) Object.assign(q, sello(q));
    return { proyecto: q, hechos, relaciones };
  }

  const api = { TIPOS, tuya, quita, propone, entre, une, PIDE, MODELO };
  if (nodo) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).relacionar = api;
})(typeof window !== 'undefined' ? window : globalThis);
