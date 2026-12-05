// and also · MOTOR · vistas: lo que se dibuja sale del tema, no de otra llamada a la IA (contrato del núcleo, docs/equipo/CONTRATO-borrador.md)
// Funciones puras, sin IA ni red: reciben el tema y devuelven los datos que pinta cada vista.
//   tiempo(tema)  → hechos con fecha, en orden, con los huecos entre ellos y lo que está por llegar
//   red(tema)     → hechos y relaciones (Conexiones)
//   causa(tema)   → cadenas causa → efecto con las relaciones «explica» y «consecuencia»
//   mapa(tema)    → hechos con lugar, agrupados por sitio
// Sentido de las relaciones causales: { de, a, tipo: 'explica' } = «de» explica «a»; { de, a, tipo: 'consecuencia' } = «a» es consecuencia de «de».
// En las dos, la flecha va de la causa (de) al efecto (a).
// Funciona en el navegador (window.andalsoMotor.vistas) y en Node (require).
(function (raiz) {
  const CAUSALES = ['explica', 'consecuencia'];
  const DIA = 864e5;
  const lista = x => (Array.isArray(x) ? x : []);
  const vivo = h => h && h.estado !== 'superado';

  // ---- fechas: 'AAAA', 'AAAA-MM' o 'AAAA-MM-DD' (también ISO completas) ----
  function leeFecha(f) {
    const m = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?/.exec(String(f || '').trim());
    if (!m) return null;
    const a = +m[1], me = m[2] ? +m[2] : null, d = m[3] ? +m[3] : null;
    if (me !== null && (me < 1 || me > 12)) return null;
    const precision = d ? 'dia' : me ? 'mes' : 'año';
    // el instante de referencia de un periodo es su mitad, para que un «2026-11» no quede antes que un «2026-11-27»
    const ini = Date.UTC(a, (me || 1) - 1, d || 1);
    const fin = d ? ini + DIA : me ? Date.UTC(a, me, 1) : Date.UTC(a + 1, 0, 1);
    return { precision, ini, fin, medio: ini + (fin - ini) / 2, texto: m[0] };
  }

  function tiempo(tema, o) {
    o = o || {};
    const hoy = o.hoy ? new Date(o.hoy).getTime() : Date.now();
    const huecoMin = (o.huecoDias || 45) * DIA;
    const items = [], sinFecha = [];
    for (const h of lista(tema && tema.hechos)) {
      const f = leeFecha(h.fecha);
      if (!f) { if (vivo(h)) sinFecha.push(h.id); continue; }
      items.push({ id: h.id, fecha: f.texto, precision: f.precision, t: f.medio, ini: f.ini, fin: f.fin, enunciado: h.enunciado || '', estado: h.estado || '', cifra: h.cifra || null, lugar: h.lugar ? h.lugar.nombre || '' : '', superado: h.estado === 'superado', futuro: f.ini > hoy, origen: h.origen || '' });
    }
    const fino = { dia: 0, mes: 1, 'año': 2 };
    items.sort((a, b) => a.t - b.t || fino[a.precision] - fino[b.precision] || String(a.id).localeCompare(String(b.id)));
    const huecos = [];
    for (let i = 1; i < items.length; i++) {
      const dias = Math.round((items[i].ini - items[i - 1].fin) / DIA);
      if (dias * DIA >= huecoMin) huecos.push({ desde: items[i - 1].id, hasta: items[i].id, dias });
    }
    const rango = items.length ? { ini: new Date(items[0].ini).toISOString().slice(0, 10), fin: new Date(items[items.length - 1].fin - DIA).toISOString().slice(0, 10) } : null;
    return { items, sinFecha, huecos, rango, hoy: new Date(hoy).toISOString().slice(0, 10) };
  }

  // relaciones válidas: los dos extremos existen, no se apunta a sí misma y no se repite el mismo par y tipo
  function relacionesValidas(tema) {
    const ids = new Set(lista(tema && tema.hechos).map(h => h.id)), vistas = new Set(), out = [];
    for (const r of lista(tema && tema.relaciones)) {
      if (!r || !ids.has(r.de) || !ids.has(r.a) || r.de === r.a) continue;
      const k = r.de + '>' + r.a + ':' + r.tipo;
      if (vistas.has(k)) continue;
      vistas.add(k);
      out.push(r);
    }
    return out;
  }

  function red(tema) {
    const hechos = lista(tema && tema.hechos), rels = relacionesValidas(tema);
    const grado = {}, vecinos = {};
    hechos.forEach(h => { grado[h.id] = 0; vecinos[h.id] = new Set(); });
    rels.forEach(r => { grado[r.de]++; grado[r.a]++; vecinos[r.de].add(r.a); vecinos[r.a].add(r.de); });
    // componentes conexas: cuántas «islas» de hechos hay sin relación entre sí
    const comp = {}; let n = 0;
    hechos.forEach(h => {
      if (comp[h.id] !== undefined) return;
      const pila = [h.id]; comp[h.id] = n;
      while (pila.length) { const x = pila.pop(); vecinos[x].forEach(y => { if (comp[y] === undefined) { comp[y] = n; pila.push(y); } }); }
      n++;
    });
    return {
      nodos: hechos.map(h => ({ id: h.id, enunciado: h.enunciado || '', estado: h.estado || '', fecha: h.fecha || '', cifra: h.cifra || null, origen: h.origen || '', grado: grado[h.id], grupo: comp[h.id], superado: h.estado === 'superado' })),
      aristas: rels.map(r => ({ id: r.id || r.de + '-' + r.a, de: r.de, a: r.a, tipo: r.tipo, porque: r.porque || '', sostiene: r.sostiene || '', fuentes: lista(r.fuentes) })),
      sueltos: hechos.filter(h => !grado[h.id]).map(h => h.id),
      grupos: n
    };
  }

  function causa(tema, o) {
    o = o || {};
    const max = o.max || 12;
    const rels = relacionesValidas(tema).filter(r => CAUSALES.includes(r.tipo));
    const sal = {}, ent = {};
    rels.forEach(r => { (sal[r.de] = sal[r.de] || []).push(r.a); (ent[r.a] = ent[r.a] || []).push(r.de); });
    const ids = [...new Set(rels.flatMap(r => [r.de, r.a]))];
    let raices = ids.filter(x => !ent[x]);
    if (!raices.length && ids.length) raices = [ids[0]]; // todo es un ciclo: se empieza por cualquiera
    const efectos = ids.filter(x => !sal[x]);
    // todos los caminos simples de una raíz a un efecto final (sin repetir hechos: un ciclo no cuelga la vista)
    const caminos = [];
    const anda = (x, camino) => {
      if (caminos.length > 200) return;
      const sig = (sal[x] || []).filter(y => !camino.includes(y));
      if (!sig.length) { caminos.push(camino); return; }
      sig.forEach(y => anda(y, camino.concat(y)));
    };
    raices.forEach(r => anda(r, [r]));
    // fuera los caminos que ya están dentro de otro más largo; los más largos, primero
    const dentro = (c, d) => c !== d && d.length > c.length && d.join('>').includes(c.join('>'));
    const cadenas = caminos.filter(c => c.length > 1 && !caminos.some(d => dentro(c, d))).sort((a, b) => b.length - a.length).slice(0, max);
    const porque = {};
    rels.forEach(r => { porque[r.de + '>' + r.a] = { tipo: r.tipo, porque: r.porque || '', sostiene: r.sostiene || '' }; });
    return {
      cadenas: cadenas.map(c => ({ hechos: c, pasos: c.slice(1).map((a, i) => Object.assign({ de: c[i], a }, porque[c[i] + '>' + a])) })),
      raices, efectos,
      fuera: lista(tema && tema.hechos).filter(h => vivo(h) && !ids.includes(h.id)).map(h => h.id)
    };
  }

  function mapa(tema) {
    const sitios = new Map(), sinLugar = [];
    for (const h of lista(tema && tema.hechos)) {
      const l = h.lugar;
      const ok = l && isFinite(+l.lat) && isFinite(+l.lon) && Math.abs(+l.lat) <= 90 && Math.abs(+l.lon) <= 180;
      if (!ok) { if (vivo(h)) sinLugar.push(h.id); continue; }
      const k = (+l.lat).toFixed(3) + ',' + (+l.lon).toFixed(3); // ~100 m: mismo edificio, mismo punto
      if (!sitios.has(k)) sitios.set(k, { nombre: l.nombre || '', lat: +l.lat, lon: +l.lon, hechos: [] });
      sitios.get(k).hechos.push(h.id);
    }
    const lugares = [...sitios.values()].sort((a, b) => b.hechos.length - a.hechos.length || a.nombre.localeCompare(b.nombre));
    const caja = lugares.length ? lugares.reduce((c, p) => ({ latMin: Math.min(c.latMin, p.lat), latMax: Math.max(c.latMax, p.lat), lonMin: Math.min(c.lonMin, p.lon), lonMax: Math.max(c.lonMax, p.lon) }), { latMin: 90, latMax: -90, lonMin: 180, lonMax: -180 }) : null;
    return { lugares, sinLugar, caja };
  }

  const api = { tiempo, red, causa, mapa, leeFecha, relacionesValidas, CAUSALES };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).vistas = api;
})(typeof window !== 'undefined' ? window : globalThis);
