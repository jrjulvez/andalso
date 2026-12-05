// and also · MOTOR · verifica: una cifra solo se da por confirmada si se ve en su fuente (contrato § 2.2, añadido del 05-12)
// Después de separar, desgranar o investigar, cada hecho con cifra que vaya a salir como confirmado, y siempre el dato bueno
// de una galerada, se comprueba: se leen con o.lee(url) hasta dos de las fuentes que cita (primero las del organismo de su serie,
// luego las oficiales y las de referencia). Si es de una serie fija (motor/series.js), solo cuenta su organismo: las fuentes de su web
// y la página oficial de la serie; lo que repite un comparador no verifica nada.
//   - la cifra aparece (3,314 = 3.314; vale el redondeo de componer: 3,31 de un 3,314) → verificada: true
//   - se leyó algo y no aparece → verificada: false, y el hecho no puede estar confirmado: baja a «una fuente» o a «fuentes menores»
//   - no se pudo leer nada (o no hay o.lee) → verificada: null, y el estado no cambia; la nota dice que está por comprobar
// Un dato bueno sin cifra se comprueba igual, por sus fechas y sus palabras.
//   verificaSeparacion(sep, o) → { leidas, comprobados: [{ id, verificada, en }] }   cambia sep.grano (es una copia de trabajo)
//   verificaHechos(hechos, o, buenos?) → lo mismo, sobre una lista de hechos
//   cifraEn(cifra, texto) → bool;  numerosTexto(texto) → [número]
//   o: { lee, lecturas?: Map(url → texto|null), maxLecturas? (4 por operación, como el intermediario), hoy }
// Funciona en el navegador (window.andalsoMotor.verifica) y en Node (require).
(function (raiz) {
  const nodo = typeof module !== 'undefined' && module.exports;
  const S = () => (nodo ? require('./separar.js') : raiz.andalsoMotor.separar);
  const SER = () => (nodo ? require('./series.js') : (raiz.andalsoMotor || {}).series);
  const lista = x => (Array.isArray(x) ? x : []);
  const MAX_LECTURAS = 4; // el intermediario deja 4 lecturas por operación (12-INTERMEDIARIO § 9)

  // ---------- el texto de una página, sin entidades HTML ----------
  const ENT = { aacute: 'á', eacute: 'é', iacute: 'í', oacute: 'ó', uacute: 'ú', Aacute: 'Á', Eacute: 'É', Iacute: 'Í', Oacute: 'Ó', Uacute: 'Ú', ntilde: 'ñ', Ntilde: 'Ñ', uuml: 'ü', Uuml: 'Ü', nbsp: ' ', amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', euro: '€', laquo: '«', raquo: '»', ordm: 'º', ordf: 'ª', deg: '°', ndash: '–', mdash: '—', hellip: '…', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', iexcl: '¡', iquest: '¿', middot: '·', thinsp: ' ', ccedil: 'ç' };
  const desentidades = t => String(t || '').replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&#(\d+);/g, (m, n) => String.fromCodePoint(+n)).replace(/&([a-z]+);/gi, (m, n) => (ENT[n] != null ? ENT[n] : m));

  // ---------- los números de un texto, en español y en inglés: «3,314» y «3.314» son el mismo 3,314 ----------
  function numerosTexto(texto) {
    const out = [];
    (desentidades(texto).replace(/(\d)[\u00a0\u202f](?=\d{3}\b)/g, '$1.').match(/\d+(?:[.,]\d+)*/g) || []).forEach(x => {
      const pon = v => { const n = Number(v); if (isFinite(n)) out.push(n); };
      if (/^\d+$/.test(x)) return pon(x);
      const coma = x.includes(','), punto = x.includes('.');
      if (coma && punto) { const dec = x.lastIndexOf(',') > x.lastIndexOf('.') ? ',' : '.'; return pon(x.split(dec === ',' ? '.' : ',').join('').replace(',', '.')); }
      const sep = coma ? ',' : '.', partes = x.split(sep);
      if (partes.length === 2) { pon(partes.join('.')); if (/^\d{1,3}$/.test(partes[0]) && partes[1].length === 3) pon(partes.join('')); return; } // 3,314 / 3.314 → 3.314; y si puede ser de miles, 3314 también
      if (partes.slice(1).every(p => p.length === 3)) return pon(partes.join('')); // 1.234.567
      partes.forEach(pon);
    });
    return out;
  }
  const decimales = n => { const t = String(n).split('.')[1]; return t ? t.length : 0; };
  // la cifra del hecho está en el texto: igual, o es la del texto redondeada (como admite componer), si la del hecho lleva decimales
  const casa = (v, x) => Math.abs(v - x) < 1e-9 || (decimales(v) >= 1 && decimales(x) > decimales(v) && Math.abs(Number(x.toFixed(decimales(v))) - v) < 1e-9);
  function cifraEn(cifra, texto) {
    if (!cifra || typeof cifra.valor !== 'number') return false;
    const nums = numerosTexto(texto), esta = v => nums.some(x => casa(v, x));
    return esta(cifra.valor) && (cifra.hasta == null || esta(cifra.hasta));
  }
  // un hecho sin cifra (el dato bueno de una cita, de una norma): sus fechas y la mitad de sus palabras, en el texto
  function dichoEn(h, texto) {
    const s = S(), t = desentidades(texto);
    const nums = s.numerosDe(h.enunciado), enT = numerosTexto(t);
    if (!nums.every(n => enT.some(x => Math.abs(x - n) < 1e-9))) return false;
    const P = s.palabras(h.enunciado), T = s.palabras(t); let c = 0; P.forEach(w => { if (T.has(w)) c++; });
    return P.size > 0 && c >= Math.max(2, Math.ceil(P.size * 0.5));
  }

  // ---------- leer, con caché y con tope ----------
  async function leeTexto(url, o) {
    if (!o.lee) return null;
    o.lecturas = o.lecturas || new Map();
    if (o.lecturas.has(url)) return o.lecturas.get(url);
    o._leidas = o._leidas || { n: 0, parar: false };
    if (o._leidas.parar || o._leidas.n >= (o.maxLecturas == null ? MAX_LECTURAS : o.maxLecturas)) return undefined; // sin presupuesto: ni sí ni no
    o._leidas.n++;
    let t = null;
    try {
      const r = await o.lee(url);
      const x = [r && r.titulo, r && r.desc, r && r.texto].filter(Boolean).join('\n');
      t = desentidades(x).replace(/\s+/g, ' ').trim().length >= 20 ? desentidades(x) : null;
    } catch (e) { if (/429|cupo/i.test(String(e && e.message))) o._leidas.parar = true; t = null; }
    o.lecturas.set(url, t);
    return t;
  }
  const host = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
  const deDominio = (u, ds) => { const h = host(u); return ds.some(d => h === d || h.endsWith('.' + d)); };

  // ---------- un hecho ----------
  async function verificaHecho(h, o) {
    const s = S(), serie = SER() ? SER().deHecho(h) : null;
    const rango = f => (serie && deDominio(f.url, serie.dominios) ? 0 : f.tipo === 'oficial' ? 1 : f.tipo === 'referencia' ? 2 : 3);
    const citadas = lista(h.fuentes).filter(f => f && f.url).map(f => Object.assign({ tipo: s.tipoFuente(f.url, h.enunciado) }, f)).sort((a, b) => rango(a) - rango(b)).slice(0, 2).map(f => f.url);
    let urls = citadas.slice();
    // un indicador oficial se verifica en su organismo: las fuentes que cita de su web y su página oficial.
    // Un comparador que repite la cifra no la verifica (el 3,347 % de la primera vuelta solo lo daba uno, provisional).
    if (serie) { urls = lista(h.fuentes).filter(f => f && f.url && deDominio(f.url, serie.dominios)).slice(0, serie.lee ? 1 : 2).map(f => f.url); if (serie.lee && !urls.includes(serie.pagina)) urls.push(serie.pagina); }
    urls = urls.slice(0, 2); // como mucho dos lecturas por cifra
    let leidas = 0, en = '';
    for (const u of urls) {
      const t = await leeTexto(u, o);
      if (t == null) continue; leidas++;
      if (h.cifra ? cifraEn(h.cifra, t) : dichoEn(h, t)) { en = u; break; }
    }
    return { verificada: en ? true : leidas ? false : null, en, serie };
  }
  // aplica el resultado: la fuente oficial de la serie entra si la cifra se vio allí; si no se vio, el hecho no puede estar confirmado
  function aplica(h, r, o) {
    const s = S();
    h.verificada = r.verificada;
    if (r.en) h.verificada_en = r.en; else delete h.verificada_en;
    if (r.serie) h.serie = r.serie.id;
    if (r.en && r.serie && r.en === r.serie.pagina && !lista(h.fuentes).some(f => f.url === r.en)) h.fuentes = lista(h.fuentes).concat([{ medio: r.serie.organismo, url: r.en, fecha: s.hoyISO(o.hoy), tipo: 'oficial' }]);
    h.estado = s.estadoHecho(h);
  }
  // los hechos que se comprueban: los datos buenos (siempre) y los que tienen cifra y saldrían confirmados
  async function verificaHechos(hechos, o, buenos) {
    o = o || {}; buenos = buenos || new Set();
    const s = S(), comprobados = [];
    // lo que sale de la consulta fija de una serie (motor/fijas.js) ya viene comprobado: no se vuelve a leer
    const toca = h => !h.fija && (buenos.has(h.id) || (h.cifra && s.estadoFuentes(h.fuentes, h.enunciado) === 'confirmado'));
    const orden = lista(hechos).filter(toca).sort((a, b) => (buenos.has(b.id) ? 1 : 0) - (buenos.has(a.id) ? 1 : 0));
    for (const h of orden) {
      const r = await verificaHecho(h, o);
      aplica(h, r, o);
      comprobados.push({ id: h.id, verificada: r.verificada, en: r.en, serie: r.serie ? r.serie.id : '' });
    }
    return { leidas: (o._leidas && o._leidas.n) || 0, comprobados };
  }
  // una separación entera: los datos buenos son los hechos de lo que «no es así» o es «a medias» (y la premisa)
  async function verificaSeparacion(sep, o) {
    o = o || {};
    if (!sep || !Array.isArray(sep.grano)) return { leidas: 0, comprobados: [] };
    const malas = new Set(lista(sep.afirmaciones).concat(sep.premisa ? [sep.premisa] : []).filter(a => a && (a.veredicto === 'no es así' || a.veredicto === 'a medias')).map(a => a.id));
    const buenos = new Set(sep.grano.filter(h => h.corrige || lista(h.de).some(id => malas.has(id))).map(h => h.id));
    // la serie de cada hecho se apunta aunque no toque leerlo
    const ser = SER(); if (ser) sep.grano.forEach(h => { if (h.fija) return; const x = ser.deHecho(h); h.serie = x ? x.id : ''; });
    return verificaHechos(sep.grano, o, buenos);
  }

  const api = { verificaSeparacion, verificaHechos, verificaHecho, cifraEn, dichoEn, numerosTexto, desentidades, leeTexto, deDominio, MAX_LECTURAS };
  if (nodo) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).verifica = api;
})(typeof window !== 'undefined' ? window : globalThis);
