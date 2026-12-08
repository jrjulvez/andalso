// and also · visor de ESQUEMAS (05-12-2026)
// Un mismo esquema de ideas (un centro, ideas con papel, fecha y lugar, y relaciones con tipo y porqué) pintado en el
// escenario que le va al tema: mapa de ideas, tiempo (o museo por épocas), causa y efecto, mapa con rutas y días,
// constelación de posturas, actores e intereses y campo. Las mismas ideas viajan de un escenario a otro.
// Además: «ponte a prueba» (huecos que rellenas), ideas que nacen al llegar un hilo, ficha, mover, unir dibujando, tu nota en verde.
// Sin dependencias. API al final (Esquema.crea). Ver docs/presentacion/16g-ESQUEMA.md
(function (raiz) {
  'use strict';
  const PALETA = ['#F2B544', '#F07A5A', '#6FC3E8', '#B79CF2', '#E8D3A0'];
  const LUZ = '#8FD1A0', HUESO = '#F2EEE6';
  const BASE = (document.currentScript && document.currentScript.src) || location.href;
  // papel: [rótulo, color preferido (índice de PALETA; -1 = verde de lo tuyo), rol, lado en el mapa de ideas]
  const PAPELES = {
    explica: ['De dónde viene', 0, 'antes', 'izq'], historia: ['De dónde viene', 0, 'antes', 'izq'], sostienen: ['En qué se apoya', 4, 'antes', 'izq'], depende: ['De qué depende', 4, 'antes', 'izq'],
    dice: ['Lo que dice', 0, 'antes', 'izq'], causas: ['Las causas', 0, 'antes', 'izq'],
    voces: ['Quién lo cuenta', 2, 'voz', 'izq'], autores: ['Quién lo pensó', 4, 'voz', 'izq'],
    posturas: ['Las posturas', 2, 'postura', 'izq'], argumentos: ['Los argumentos', 0, 'argumento', 'der'],
    actores: ['Quién está en juego', 2, 'actor', 'izq'], intereses: ['Qué se juega cada uno', 1, 'interes', 'der'],
    provoca: ['Lo que provocó', 1, 'despues', 'der'], afecta: ['A quién afecta', 1, 'despues', 'der'], cambia: ['Lo que cambia', 0, 'despues', 'der'], efectos: ['Lo que provoca', 1, 'despues', 'der'],
    viene: ['Lo que vino después', 4, 'luego', 'der'], falta: ['Lo que no se sabe', 3, 'abierto', 'der'], abierto: ['Lo que sigue abierto', 3, 'abierto', 'der'],
    jugadores: ['En el campo', 2, 'jugador', 'izq'], parada: ['Paradas', 0, 'parada', 'der'],
    conceptos: ['Los conceptos', 0, 'otro', 'izq'], obras: ['Las obras', 2, 'otro', 'izq'], ideas: ['Las ideas', 1, 'otro', 'der'], escenas: ['Las escenas', 4, 'otro', 'der'],
    comprobacion: ['La comprobación', 4, 'antes', 'izq'], contexto: ['El contexto', 4, 'antes', 'izq'], medido: ['Lo medido', 4, 'antes', 'izq'],
    contraargumento: ['Lo que se le objeta', 1, 'argumento', 'der'], contradice: ['Lo que lo contradice', 1, 'argumento', 'der'], opina: ['Quién opina qué', 2, 'voz', 'izq'],
    escenario: ['Lo que puede pasar', 3, 'luego', 'der'], especula: ['Lo que se especula', 3, 'abierto', 'der'],
    mia: ['Lo tuyo', -1, 'mia', 'der'], pregunta: ['Tu pregunta', -1, 'pregunta', 'der']
  };
  const TIPO_PAPEL = { parada: 'parada', lugar: 'parada', jugador: 'jugadores', concepto: 'conceptos', obra: 'obras', idea: 'ideas', escena: 'escenas', autor: 'autores', postura: 'posturas', argumento: 'argumentos', actor: 'actores', interes: 'intereses' };
  const TIPOS = { explica: ['explica', 'lo explica'], provoca: ['provocó', 'lo provocó'], despues: ['después', 'antes'], sostiene: ['sostiene', 'lo sostiene'], responde: ['responde a', 'le responde'], depende: ['depende de', 'de ella depende'], contradice: ['contradice', 'lo contradice'], amplia: ['amplía', 'lo amplía'], ejemplo: ['ejemplo', 'es su ejemplo'], ruta: ['ruta', 'ruta'], tuya: ['tuya', 'tuya'], trae: ['trajo', 'llegó con'], pregunta: ['te llevó a preguntar', 'sale de'] };
  const CAUSAL = new Set(['explica', 'provoca', 'despues']);
  const FORMAS = { ideas: 'Mapa de ideas', esquema: 'Esquema', tiempo: 'Línea del tiempo', causa: 'Causa y efecto', mapa: 'Mapa', constelacion: 'Constelación', actores: 'Actores', campo: 'Campo' };
  const FORMA_DE = { mapa: 'mapa', plan: 'mapa', viaje: 'mapa', lugar: 'mapa', ciudad: 'mapa', campo: 'campo', futbol: 'campo', deporte: 'campo', constelacion: 'constelacion', filosofia: 'constelacion', pregunta: 'constelacion', ideas_: 'constelacion', museo: 'tiempo', historia: 'tiempo', tiempo: 'tiempo', linea: 'tiempo', geopolitica: 'actores', actores: 'actores', ciencia: 'causa', ia: 'causa', causa: 'causa', hecho: 'ideas', noticia: 'ideas', decision: 'ideas', ideas: 'ideas', esquema: 'esquema', sinoptico: 'esquema', apuntes: 'esquema' };
  const FORMACION = [[50, 6], [85, 26], [62, 20], [38, 20], [15, 26], [50, 44], [30, 56], [70, 56], [18, 80], [50, 88], [82, 80]]; // 4-3-3, la de app.js
  const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const NS = 'http://www.w3.org/2000/svg';

  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const urlSegura = u => (/^https?:\/\/[^\s"'<>]+$/i.test(u || '') ? u : '');
  const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
  const ease = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const lim = (v, a, b) => Math.max(a, Math.min(b, v));
  const sinAc = x => String(x || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const fmtNum = n => (Math.round(n * 10) / 10).toLocaleString('es-ES');
  // cortar sin «…»: frases enteras hasta max; si la primera no cabe, hasta el último «;» o «,» (y se cierra con punto)
  function corta(t, max) {
    t = String(t || '').replace(/\s+/g, ' ').trim(); if (t.length <= max) return t;
    const fr = t.match(/[^.!?]+[.!?]+(\s|$)/g) || [t]; let out = '';
    for (const f of fr) { if ((out + f).trim().length > max) break; out += f; }
    if (out.trim()) return out.trim();
    const cab = t.slice(0, max - 10), ix = Math.max(cab.lastIndexOf(';'), cab.lastIndexOf(','));
    return (ix > max * .4 ? cab.slice(0, ix) : cab.slice(0, cab.lastIndexOf(' '))).replace(/[\s,;:]+$/, '') + '.';
  }

  // ---------- fechas ----------
  const ROM = { I: 1, V: 5, X: 10, L: 50, C: 100 };
  const romano = s => { let n = 0; for (let i = 0; i < s.length; i++) { const v = ROM[s[i]], w = ROM[s[i + 1]] || 0; n += v < w ? -v : v; } return n; };
  function tiempoDe(f) {
    if (f == null || f === '') return null;
    if (typeof f === 'number') return isFinite(f) ? f : null;
    const s = String(f).trim();
    let m = s.match(/^(\d{1,2})-(\d{1,2})-(-?\d{1,4})$/); if (m) return +m[3] + (m[2] - 1) / 12 + (m[1] - 1) / 365; // 17-01-395
    m = s.match(/^(\d{1,2})-(\d{3,4})$/); if (m && +m[1] <= 12) return +m[2] + (m[1] - 1) / 12; // 10-1950
    m = s.match(/^(-?\d{1,6})-(\d{1,2})(?:-(\d{1,2}))?$/); if (m) return +m[1] + (m[2] - 1) / 12 + ((m[3] || 1) - 1) / 365;
    if (/^-?\d+(\.\d+)?$/.test(s)) return +s;
    m = s.match(/^(?:hacia |c\. |antes de |después de )?(\d{1,4})\s*a\.?\s*c\.?$/i); if (m) return -m[1];
    m = s.match(/(\d+(?:[.,]\d+)?)\s*(millones|mil)\s+de\s+años/i); if (m) return -parseFloat(m[1].replace(',', '.')) * (m[2].toLowerCase() === 'mil' ? 1e3 : 1e6);
    m = s.match(/s(?:iglo|\.)\s*([IVXLC]+)/i); if (m) { const n = romano(m[1].toUpperCase()); return /a\.?\s*c/i.test(s) ? -(n - 1) * 100 - 50 : (n - 1) * 100 + 50; }
    m = s.match(/(-?\d{3,4})/); if (m) return +m[1];
    return null;
  }
  // el tramo que cubre una fecha, [desde, hasta): «1836» es todo el año, «07-1837» todo julio, «1855-1895» los cuarenta años,
  // «siglo XIX» de 1800 a 1900. Sirve para decir si una idea es de verdad anterior o posterior al centro (sin solaparse)
  function intervalo(f) {
    const t = tiempoDe(f); if (t == null) return null;
    if (typeof f === 'number') return [t, t + 1];
    const s = String(f).trim();
    let m = s.match(/^(-?\d{3,4})\s*[-–]\s*(\d{3,4})$/); if (m && +m[2] > +m[1]) return [+m[1], +m[2] + 1];
    if (/^\d{1,2}-\d{1,2}-\d{1,4}$/.test(s) || /^-?\d{1,6}-\d{1,2}-\d{1,2}$/.test(s)) return [t, t + 1 / 365];
    if (/^\d{1,2}-\d{3,4}$/.test(s) || /^-?\d{1,6}-\d{1,2}$/.test(s)) return [t, t + 1 / 12];
    m = s.match(/s(?:iglo|\.)\s*([IVXLC]+)$/i); if (m && !/a\.?\s*c/i.test(s)) { const n = romano(m[1].toUpperCase()); return [(n - 1) * 100, n * 100]; }
    return [t, t + 1];
  }
  const antesDe = (a, b) => !!(a && b && a[1] <= b[0] + 1e-9); // a acaba antes de que empiece b
  const anoTxt = y => (y <= -1e6 ? 'hace ' + fmtNum(-y / 1e6) + ' millones de años' : y <= -1e4 ? 'hace ' + fmtNum(-y / 1e3) + ' mil años' : y < 0 ? Math.round(-y) + ' a. C.' : String(Math.floor(y)));
  function fechaTxt(i) {
    if (i.fechaTxt) return i.fechaTxt;
    const f = i.fecha; if (f == null || f === '') return '';
    if (typeof f === 'number') return anoTxt(f);
    const m = String(f).match(/^(-?\d{1,6})-(\d{1,2})(?:-(\d{1,2}))?$/);
    if (m) return (m[3] ? +m[3] + ' ' : '') + MESES[m[2] - 1] + ' ' + anoTxt(+m[1]);
    const d = String(f).match(/^(\d{1,2})-(\d{1,2})-(\d{1,4})$/); if (d && +d[2] <= 12) return +d[1] + ' ' + MESES[d[2] - 1] + ' ' + d[3];
    const n = String(f).match(/^(\d{1,2})-(\d{3,4})$/); if (n && +n[1] <= 12) return MESES[n[1] - 1] + ' ' + n[2];
    return String(f);
  }
  // el año o, si es un tramo de años («1835-1837»), el tramo: lo que dice un hueco o la columna de años cuando hace falta
  const anoTramo = i => { const v = intervalo(i.fecha), s = String(i.fecha || '').trim(); if (v && /^-?\d{3,4}\s*[-–]\s*\d{3,4}$/.test(s)) { const a = anoTxt(v[0]), b = anoTxt(v[1] - 1); return a === b ? a : a + '–' + b; } return anoCorto(i); };
  const anoCorto = i => { const t = tiempoDe(i.fecha); if (t == null) return ''; if (t <= -1e4) return anoTxt(t).replace('hace ', '−').replace(' millones de años', ' Ma').replace(' mil años', ' ka'); return anoTxt(t); };

  // ---------- normalizar: acepta el esquema propio o un tema de escenario (capas, elementos, rutas, mios, lazos) ----------
  function estadoDe(x, papel) {
    const s = sinAc(x);
    if (/comprob|verific|^ok$|confirmad|^si$/.test(s)) return 'comprobado';
    if (/no es asi|falso/.test(s)) return 'falso';
    if (/no se sabe|nosesabe|abierto|sin respuesta/.test(s)) return 'nosesabe';
    if (/medias|discut|opinion|sin confirmar|disputa|leyenda|interpreta/.test(s) && !/especula/.test(s)) return 'discutido';
    if (/matiz/.test(s)) return 'matizado';
    if (/previsto|especula/.test(s)) return 'previsto';
    if (!s && (papel === 'falta' || papel === 'abierto')) return 'nosesabe';
    return s ? 'otro' : '';
  }
  const MESL = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  function fechaEnTexto(t) {
    const s = sinAc(t); if (!s) return null;
    let m = s.match(/(\d{1,2}) de (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre) de (\d{3,4})/); if (m) return `${m[3]}-${String(MESL.indexOf(m[2]) + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
    m = s.match(/\b(1\d{3}|20\d{2})\b/); return m ? +m[1] : null;
  }
  // lugares sin coordenadas: un nomenclátor pequeño (se amplía con Esquema.LUGARES[nombre sin tildes] = [lat, lon])
  const LUGARES = {
    'serapeo': [31.18, 29.9], 'alejandria': [31.2, 29.92], 'siena': [24.09, 32.9], 'asuan': [24.09, 32.9], 'cordoba': [37.88, -4.78], 'toledo': [39.86, -4.03],
    'rumeli hisari': [41.085, 29.056], 'cuerno de oro': [41.03, 28.96], 'galata': [41.026, 28.974], 'pera': [41.03, 28.975], 'constantinopla': [41.01, 28.98], 'estambul': [41.01, 28.98], 'bizancio': [41.01, 28.98],
    'edirne': [41.68, 26.56], 'adrianopolis': [41.68, 26.56], 'mistra': [37.07, 22.37], 'morea': [37.4, 22.3], 'trebisonda': [41.0, 39.72], 'salonica': [40.64, 22.94], 'lepanto': [38.3, 21.3], 'mesina': [38.19, 15.55],
    'belgrado': [44.82, 20.46], 'moscu': [55.76, 37.62], 'florencia': [43.77, 11.25], 'venecia': [45.44, 12.33], 'genova': [44.41, 8.93], 'roma': [41.9, 12.5], 'milan': [45.46, 9.19], 'napoles': [40.85, 14.27],
    'gernika': [43.317, -2.678], 'durango': [43.17, -2.63], 'bilbao': [43.263, -2.935], 'paris': [48.857, 2.352], 'escandinavia': [59.91, 10.75], 'oslo': [59.91, 10.75], 'londres': [51.507, -0.128],
    'nueva york': [40.71, -74.01], 'madrid': [40.417, -3.704], 'lisboa': [38.72, -9.14], 'coca': [41.22, -4.52], 'italica': [37.44, -6.05], 'sevilla': [37.39, -5.98], 'segovia': [40.95, -4.12], 'cartagena': [37.6, -0.98],
    'barcelona': [41.39, 2.17], 'valencia': [39.47, -0.38], 'granada': [37.18, -3.6], 'zaragoza': [41.65, -0.88], 'oporto': [41.15, -8.61], 'atenas': [37.98, 23.73], 'jerusalen': [31.78, 35.23], 'el cairo': [30.04, 31.24],
    'berlin': [52.52, 13.4], 'viena': [48.21, 16.37], 'praga': [50.08, 14.44], 'washington': [38.9, -77.04], 'pekin': [39.9, 116.4], 'taipei': [25.03, 121.57], 'tokio': [35.68, 139.69], 'johannesburgo': [-26.2, 28.05]
  };
  function lugarDe(txt, extra, solo) {
    const s = sinAc(txt); let mejor = null;
    for (const [k, v] of Object.entries(Object.assign({}, LUGARES, extra || {}))) { const ix = s.search(new RegExp('(^|[^a-z])' + k + '([^a-z]|$)')); if (ix >= 0 && (!mejor || ix < mejor[0] || (ix === mejor[0] && k.length > mejor[1].length))) mejor = [ix, k, v]; }
    if (!mejor) return null;
    const ix = mejor[0] + (/[a-z]/.test(s[mejor[0]] || "") ? 0 : 1), palabra = String(txt).normalize("NFC").substr(ix, mejor[1].length);
    return { n: solo ? palabra : String(txt), lat: mejor[2][0], lon: mejor[2][1], aprox: true };
  }
  function fuenteDe(f, fs) {
    const x = f || (Array.isArray(fs) && fs[0]) || null; if (!x) return null;
    if (typeof x === 'string') { const u = urlSegura(x); return u ? { url: u, n: u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0] } : { n: x, url: '' }; }
    const u = urlSegura(x.url || x.href || ''); return { url: u, n: x.n || x.nombre || x.medio || (u ? u.replace(/^https?:\/\/(www\.)?/, '').split('/')[0] : '') };
  }
  function fuentesDe(f, fs) { const xs = [].concat(f ? [f] : [], Array.isArray(fs) ? fs : []); const v = new Set(); return xs.map(x => fuenteDe(x)).filter(x => x && (x.n || x.url) && !v.has(x.url + x.n) && v.add(x.url + x.n)); }
  const ALIAS = { provoco: 'provoca', 'no-se-sabe': 'falta', nosesabe: 'falta', nosabe: 'falta', despues: 'viene', postura: 'posturas', sostiene: 'sostienen', voz: 'voces', causa: 'causas', efecto: 'efectos', actor: 'actores', interes: 'intereses', argumento: 'argumentos' };
  const diaDe = s => { const m = String(s || '').match(/d[ií]a\s*(\d+)/i); return m ? +m[1] : null; };
  function normIdea(e, extra) {
    let papel = sinAc(e.papel || e.lado || TIPO_PAPEL[e.tipo] || (e.mia ? 'mia' : 'ideas')); papel = ALIAS[papel] || papel;
    let lugar = null;
    if (e.lugar && typeof e.lugar === 'object' && isFinite(e.lugar.lat)) lugar = { n: e.lugar.n || e.lugar.nombre || '', lat: +e.lugar.lat, lon: +(e.lugar.lon ?? e.lugar.lng) };
    else if (e.lat != null && isFinite(e.lat)) lugar = { n: typeof e.lugar === 'string' ? e.lugar : (e.donde || ''), lat: +e.lat, lon: +(e.lon ?? e.lng) };
    else if (typeof e.lugar === 'string' && e.lugar.trim()) lugar = lugarDe(e.lugar, extra && extra.lugares);
    const i = {
      id: String(e.id), titulo: e.titulo || e.n || e.nombre || '', sub: e.sub || (e.a && e.a !== e.fecha && e.a !== e.quien ? e.a : '') || '', lema: (e.lema || e.t || '') === (e.titulo || e.n) ? '' : e.lema || e.t || '', texto: e.texto || e.d || '',
      papel, fecha: e.fecha != null && e.fecha !== '' ? e.fecha : (e.y != null ? e.y : null), fechaTxt: e.fechaTxt || '', lugar,
      dia: e.dia != null && isFinite(e.dia) ? +e.dia : typeof e.paso === 'number' ? e.paso : diaDe(e.a || e.sub), orden: e.orden, hora: e.hora || '',
      px: e.px != null ? e.px : e.campo && e.campo.x, py: e.py != null ? e.py : e.campo && e.campo.y, cita: e.cita && e.cita.texto ? { texto: String(e.cita.texto), autor: e.cita.autor || '' } : null, dorsal: e.dorsal || '', demarcacion: e.pos || e.demarcacion || '',
      fuente: fuenteDe(e.fuente, e.fuentes), fuentes: fuentesDe(e.fuente, e.fuentes), quien: e.quien || '', estado: estadoDe(e.estado || e.marca, papel), estadoTxt: String(e.estado || e.marca || ''), leyenda: !!e.leyenda || /leyenda/i.test(e.estado || e.marca || ''), matiz: e.nota && !e.mia ? String(e.nota) : '', nota: e.mia ? e.nota || '' : '', mia: !!e.mia || papel === 'mia',
      hilo: extra && extra.hilo, centro: !!(e.centro || e.lado === 'centro'),
      eje: Array.isArray(e.eje) && e.eje.length === 2 && e.eje.every(v => isFinite(v)) ? [+e.eje[0], +e.eje[1]] : null
    };
    if (i.lugar && !i.lugar.n && typeof e.lugar === 'string') i.lugar.n = e.lugar;
    if (i.centro) i.papel = 'centro';
    return i;
  }
  const normTipo = t => { const s = sinAc(t); if (/consecuen|provoc|causa de|lleva a/.test(s)) return 'provoca'; if (/despues|luego|sigue|precede/.test(s)) return 'despues'; if (/explica/.test(s)) return 'explica'; if (/contradi|choca|opone|tension/.test(s)) return 'contradice'; if (/ampli/.test(s)) return 'amplia'; if (/ejemplo/.test(s)) return 'ejemplo'; if (/ruta|camino/.test(s)) return 'ruta'; return s || 'amplia'; };
  function normRel(r) {
    const a = r.de != null ? r.de : r.a, b = r.de != null ? r.a : (r.b != null ? r.b : r.hasta);
    return { a: String(a), b: String(b), tipo: normTipo(r.tipo), tipoTxt: r.tipo || '', porque: r.porque || '', mia: !!r.mia };
  }
  // gráficos animados: las series con fuente que trae el motor (capa.datos), sin repetir
  function graficosDe(d) {
    const out = [], vistos = new Set();
    [].concat(d.graficos || [], ...(Array.isArray(d.capas) ? d.capas : []).map(c => (c && c.datos) || [])).forEach(g => { if (!g || !g.t || !Array.isArray(g.serie) || vistos.has(g.t)) return; const serie = g.serie.filter(x => Array.isArray(x) && x[0] != null && Number.isFinite(+x[1])).map(x => [String(x[0]).slice(0, 40), +x[1]]); if (serie.length < 2) return; vistos.add(g.t); out.push({ t: String(g.t).slice(0, 80), u: String(g.u || '').slice(0, 24), serie: serie.slice(0, 12), fuente: /^https?:\/\//.test(g.fuente || '') ? String(g.fuente) : '' }); });
    return out.slice(0, 6);
  }
  // un gráfico animado en SVG: línea si las etiquetas son años (3 o más), barras si no. Las barras crecen y la línea se traza al aparecer
  function grafico(g, W, H) {
    const vs = g.serie.map(x => x[1]), n = vs.length, max = Math.max(...vs, 0), min = Math.min(0, ...vs), rango = (max - min) || 1;
    const fmt = v => { const a = Math.abs(v); return a >= 1e9 ? (v / 1e9).toLocaleString('es-ES', { maximumFractionDigits: 1 }) + ' mil mill.' : a >= 1e6 ? (v / 1e6).toLocaleString('es-ES', { maximumFractionDigits: 1 }) + ' mill.' : v.toLocaleString('es-ES', { maximumFractionDigits: 1 }); };
    const tiempo = n >= 3 && g.serie.every(x => /^\s*-?\d{3,4}\s*$/.test(x[0])), T = 20, B = 24, ah = H - T - B, y = v => T + ah - (v - min) / rango * ah;
    let svg = '';
    if (tiempo) {
      const ts = g.serie.map(x => +x[0]), t0 = Math.min(...ts), t1 = Math.max(...ts), X = t => 14 + ((t - t0) / ((t1 - t0) || 1)) * (W - 28);
      const pts = g.serie.map(x => [X(+x[0]), y(x[1])]), d = pts.map((p, k) => (k ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('');
      svg += `<path class="area" d="${d}L${pts[n - 1][0].toFixed(1)},${T + ah}L${pts[0][0].toFixed(1)},${T + ah}Z"/><path class="linea" pathLength="1" d="${d}"/>`;
      svg += pts.map((p, k) => `<circle class="pt" style="--i:${k}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2"/>`).join('');
      [0, n - 1].concat(n > 4 ? [vs.indexOf(max)] : []).filter((k, j, a) => a.indexOf(k) === j).forEach(k => { const p = pts[k]; svg += `<text class="v" style="--i:${k}" x="${p[0].toFixed(1)}" y="${(p[1] - 8).toFixed(1)}" text-anchor="${k === 0 ? 'start' : k === n - 1 ? 'end' : 'middle'}">${esc(fmt(vs[k]))}</text><text class="e" x="${p[0].toFixed(1)}" y="${H - 6}" text-anchor="${k === 0 ? 'start' : k === n - 1 ? 'end' : 'middle'}">${esc(g.serie[k][0])}</text>`; });
    } else {
      const bw = (W - 8) / n, w = Math.min(46, bw * .62);
      g.serie.forEach((x, k) => { const cx = 4 + bw * (k + .5), y0 = y(Math.max(0, x[1])), h = Math.max(1.5, Math.abs(y(x[1]) - y(0)));
        svg += `<rect class="gbar" style="--i:${k}" x="${(cx - w / 2).toFixed(1)}" y="${y0.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="1.5"/><text class="v" style="--i:${k}" x="${cx.toFixed(1)}" y="${(y0 - 6).toFixed(1)}" text-anchor="middle">${esc(fmt(x[1]))}</text><text class="e" x="${cx.toFixed(1)}" y="${H - 6}" text-anchor="middle">${esc(x[0].length > 12 ? x[0].slice(0, 11) + '.' : x[0])}</text>`; });
    }
    let host = ''; try { host = g.fuente ? new URL(g.fuente).hostname.replace(/^www\./, '') : ''; } catch (e) { }
    return `<div class="graf" style="width:${W}px"><b>${esc(g.t)}</b>${g.u ? `<small>${esc(g.u)}</small>` : ''}<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${svg}</svg>${host ? `<a class="ff" href="${esc(g.fuente)}" target="_blank" rel="noopener noreferrer">Fuente: ${esc(host)}</a>` : ''}</div>`;
  }
  function normaliza(d) {
    if (!d || typeof d !== 'object') throw new Error('Esquema vacío');
    d = JSON.parse(JSON.stringify(d));
    const esTema = sinAc(d.tipo) === 'tema' || /^tema( de estudio)?$/.test(sinAc(d.clase || ''));
    const E = { id: d.id || 'esquema', tipo: esTema ? 'tema' : d.tipo || '', titulo: d.titulo || d.titulo_tema || d.entrada || '', sub: d.sub || d.subtitulo || '', estudiar: d.para_estudiar || null, forma: d.forma || '', visualizacion: d.visualizacion || d.escenario || '', ideas: [], relaciones: [], epocas: d.epocas || [], hilos: [], rotulos: d.papeles || {}, centro: null, graficos: graficosDe(d) };
    if (Array.isArray(d.papeles)) { E.rotulos = {}; d.papeles.forEach(p => { if (p && p.id && p.nombre) E.rotulos[ALIAS[sinAc(p.id)] || sinAc(p.id)] = p.nombre; }); }
    if (d.escenario && typeof d.escenario === 'object') { E.visualizacion = d.escenario.principal || ''; E.otras = d.escenario.otras || []; if (Array.isArray(d.escenario.salas) && !E.epocas.length) E.epocas = d.escenario.salas; }
    if (Array.isArray(d.salas) && !E.epocas.length) E.epocas = d.salas;
    E.epocas = E.epocas.map(e => ({ n: e.n || e.nombre, desde: e.desde, hasta: e.hasta, txt: e.txt || '' }));
    // la constelación de posturas: dos ejes con sus polos ({x:[izquierda, derecha], y:[abajo, arriba]})
    const ej = d.ejes || (d.escenario && d.escenario.ejes);
    if (ej && Array.isArray(ej.x) && Array.isArray(ej.y)) E.ejes = { x: ej.x.slice(0, 2).map(String), y: ej.y.slice(0, 2).map(String) };
    E.sigue = (d.sigue || d.puertas || []).map(x => (typeof x === 'string' ? x : x && x.q)).filter(Boolean);
    if (Array.isArray(d.capas)) { // tema del escenario: cada capa es un hilo que ya está dentro
      d.capas.forEach((c, k) => { (c.elementos || []).forEach(e => { if (e.lado === 'centro' && !e.n && !e.t && !e.titulo) e = Object.assign({}, e, { n: d.titulo || c.titulo_tema || c.titulo || c.q || '' }); E.ideas.push(normIdea(e, { hilo: k })); }); /* un centro sin título conserva su sitio (y su texto, su fecha y su fuente) */ (c.rutas || c.relaciones || []).forEach(r => E.relaciones.push(normRel(r))); if (!E.titulo) E.titulo = c.titulo_tema || c.titulo || ''; if (!E.sub) E.sub = c.subtitulo || c.resumen || ''; });
      (d.mios || []).forEach(e => E.ideas.push(normIdea(Object.assign({}, e, { mia: true, papel: 'mia' }))));
      (d.lazos || []).forEach(r => E.relaciones.push(Object.assign(normRel(r), { mia: true })));
    } else {
      if (d.centro) { // el centro puede venir como «entrada» (contenido verificado): la frase corta es el título, el texto va en la ficha
        const c = Object.assign({ id: 'centro' }, d.centro, { centro: true });
        if (!c.texto && (c.sabe || c.nosabe)) c.texto = [c.sabe, c.nosabe && 'Lo que no se sabe: ' + c.nosabe].filter(Boolean).join(' ');
        if (!c.titulo && d.entrada) c.titulo = d.entrada;
        if (!c.titulo && c.texto) { c.titulo = c.texto; c.texto = ''; }
        if (!/\?\s*$/.test(c.titulo)) { // un hecho: su fecha y su lugar salen de la propia frase si no vienen
          if (c.fecha == null || c.fecha === '') c.fecha = fechaEnTexto(c.titulo) || fechaEnTexto(c.texto);
          if (!c.lugar && c.lat == null) { const l = lugarDe(c.titulo, null, true) || lugarDe(c.texto || '', null, true); if (l) c.lugar = l; }
        }
        E.ideas.push(normIdea(c));
      }
      (d.ideas || d.piezas || d.elementos || d.nodos || []).forEach(e => E.ideas.push(normIdea(e)));
      (d.relaciones || d.rutas || d.rel || d.lazos || []).forEach(r => E.relaciones.push(normRel(r)));
      (d.hilos || d.opciones || []).forEach(h => E.hilos.push({ q: h.q || h.pregunta || h.texto || '', ideas: h.ideas || h.anade || h.elementos || [], relaciones: h.relaciones || h.rutas || [] }));
      if (!E.sub && d.entrada && d.centro) { const c = E.ideas.find(i => i.centro); const n = E.ideas.length - 1, est = c && c.estado; E.sub = (esTema ? 'Un tema' : d.tipo === 'pregunta' ? (est === 'nosesabe' || est === 'discutido' ? 'Una pregunta abierta' : 'Una pregunta con respuesta') : (est === 'comprobado' ? 'Un hecho comprobado' : 'Un hecho, con matices')) + ` · ${n} ideas con su fuente`; }
    }
    // ids únicos y un solo centro
    const vistos = new Set(); E.ideas = E.ideas.filter(i => i.id && i.titulo && !vistos.has(i.id) && vistos.add(i.id));
    let c = E.ideas.find(i => i.centro);
    E.ideas.forEach(i => { if (i !== c && i.centro) { i.centro = false; i.papel = 'ideas'; } });
    if (!c) { c = { id: '_centro', titulo: E.titulo || 'Tu tema', sub: '', texto: E.sub, papel: 'centro', centro: true, sintetico: true, estado: '', fuente: null }; E.ideas.unshift(c); }
    else { E.ideas.splice(E.ideas.indexOf(c), 1); E.ideas.unshift(c); }
    E.centro = c;
    const ids = new Set(E.ideas.map(i => i.id));
    E.relaciones = E.relaciones.filter(r => ids.has(r.a) && ids.has(r.b) && r.a !== r.b);
    ladoPorFecha(E, E.ideas);
    return E;
  }
  // la regla de las fechas: lo que es posterior al centro no es «de dónde viene», y lo anterior no es «lo que provocó».
  // Cambia de lado (y de rótulo, en todas las vistas, la ficha y la pista del hueco): lo posterior pasa a «Lo que vino después»
  // y lo anterior a «De dónde viene». El papel de los datos queda en papelDato. Si solapa con el centro, no se toca.
  const GIRA_ANTES = new Set(['explica', 'historia', 'causas', 'contexto']), GIRA_DESP = new Set(['provoca', 'afecta', 'cambia', 'efectos', 'viene']);
  function ladoPorFecha(E, ideas) {
    const c = E.centro, cI = c && intervalo(c.fecha); if (!cI) return;
    ideas.forEach(i => {
      if (i.centro || i.mia || i.pregunta) return; const iv = intervalo(i.fecha); if (!iv) return;
      if (GIRA_ANTES.has(i.papel) && antesDe(cI, iv)) { i.papelDato = i.papelDato || i.papel; i.papel = 'viene'; i.giro = 'despues'; }
      else if (GIRA_DESP.has(i.papel) && antesDe(iv, cI)) { i.papelDato = i.papelDato || i.papel; i.papel = 'explica'; i.giro = 'antes'; }
    });
  }

  // escenarios posibles con los datos que hay, y el que pide el tema
  function formasDe(E) {
    const I = E.ideas.filter(i => !i.centro), f = ['ideas', 'esquema']; // el esquema de estudio (cuadro sinóptico), siempre
    if (E.ideas.filter(i => tiempoDe(i.fecha) != null).length >= 3) f.push('tiempo');
    const roles = new Set(I.map(i => (PAPELES[i.papel] || [])[2]));
    // causa y efecto, solo si al menos un tercio de las ideas entra en la cadena (si casi todo quedaría «al margen», no es su forma)
    const enCadena = I.filter(i => ['antes', 'postura', 'despues', 'luego'].includes((PAPELES[i.papel] || [])[2])).length;
    if ((E.relaciones.filter(r => CAUSAL.has(r.tipo)).length >= 2 || (roles.has('antes') && (roles.has('despues') || roles.has('luego')))) && enCadena * 3 >= I.length) f.push('causa');
    // el mapa, solo con tres sitios distintos o más (los que caen en el mismo punto, a menos de 300 m, cuentan como uno)
    const sitios = []; E.ideas.forEach(i => { const l = i.lugar; if (l && isFinite(l.lat) && !sitios.some(s => Math.abs(s.lat - l.lat) < .003 && Math.abs(s.lon - l.lon) < .003)) sitios.push(l); });
    // y si al menos un tercio de las ideas tiene sitio: con menos, el mapa sería una lista «Sin lugar» encima del mar
    const conLugar = I.filter(i => i.lugar && isFinite(i.lugar.lat)).length;
    if (sitios.length >= 3 && conLugar * 3 >= I.length) f.push('mapa');
    // la constelación, solo donde hay posturas que se enfrentan (en lo demás representaba sin ayudar: el fundador, 08-12-2026)
    if (E.ejes || roles.has('postura') || I.some(i => i.eje)) f.push('constelacion');
    if (roles.has('actor')) f.push('actores');
    if (roles.has('jugador') || I.some(i => i.px != null) || /campo|futbol/.test(sinAc(E.visualizacion + ' ' + E.forma))) f.push('campo');
    return f;
  }
  function formaDe(E) {
    const ok = formasDe(E);
    // la línea del tiempo no es la de entrada si más de la mitad de las ideas no tiene fecha: lo sin fecha le robaría la línea
    const I = E.ideas.filter(i => !i.centro), sinF = I.filter(i => tiempoDe(i.fecha) == null).length;
    if (sinF * 2 > I.length) { const j = ok.indexOf('tiempo'); if (j >= 0) ok.splice(j, 1); }
    // ni causa y efecto si menos de la mitad de las ideas entran en la cadena: al abrir, mejor otra vista
    const enCad = I.filter(i => ['antes', 'postura', 'despues', 'luego'].includes((PAPELES[i.papel] || [])[2])).length;
    if (enCad * 2 < I.length) { const j = ok.indexOf('causa'); if (j >= 0) ok.splice(j, 1); }
    for (const k of [E.visualizacion, E.forma]) { const f = FORMA_DE[sinAc(k).replace(/[^a-z]/g, '')]; if (f && ok.includes(f)) return f; }
    // texto libre («Línea del tiempo con un mapa del viaje…»): la primera forma que nombra y que estos datos pueden pintar
    const t = sinAc(E.visualizacion + ' ' + E.forma), PAL = [['mapa', 'mapa'], ['viaje', 'mapa'], ['ruta', 'mapa'], ['linea del tiempo', 'tiempo'], ['cronolog', 'tiempo'], ['epoca', 'tiempo'], ['museo', 'tiempo'], ['causa', 'causa'], ['constelacion', 'constelacion'], ['posturas', 'constelacion'], ['actores', 'actores'], ['campo', 'campo'], ['alineacion', 'campo']];
    const hall = PAL.map(([w, f]) => [t.indexOf(w), f]).filter(([ix, f]) => ix >= 0 && ok.includes(f)).sort((a, b) => a[0] - b[0]);
    if (hall.length) return hall[0][1];
    if (E.tipo === 'pregunta' && ok.includes('constelacion')) return 'constelacion';
    return 'ideas';
  }

  // ---------- el contorno del mundo (topojson propio del repo, sin teselas) ----------
  let MUNDO = null, mundoPide = null;
  function cargaMundo(url) {
    if (MUNDO || mundoPide) return mundoPide || Promise.resolve(MUNDO);
    mundoPide = fetch(url || new URL('../../../vendor/d3/countries-110m.json', BASE)).then(r => r.json()).then(topo => {
      const { scale: [sx, sy], translate: [tx, ty] } = topo.transform;
      const arcs = topo.arcs.map(a => { let x = 0, y = 0; return a.map(([dx, dy]) => { x += dx; y += dy; return [x * sx + tx, y * sy + ty]; }); });
      const anillo = idxs => { const pts = []; idxs.forEach(i => { const a = i >= 0 ? arcs[i] : arcs[~i].slice().reverse(); a.forEach((p, j) => { if (j > 0 || !pts.length) pts.push(p); }); }); return pts; };
      const pol = []; topo.objects.countries.geometries.forEach(g => { if (g.type === 'Polygon') pol.push(g.arcs.map(anillo)); else if (g.type === 'MultiPolygon') g.arcs.forEach(p => pol.push(p.map(anillo))); });
      return (MUNDO = pol);
    }).catch(() => (MUNDO = []));
    return mundoPide;
  }

  // ---------- un motor de fuerzas pequeño y determinista (constelación y actores) ----------
  function fuerzas(nodos, lazos, iter) {
    const ix = new Map(nodos.map((n, i) => [n.id, i])), L = lazos.map(l => [ix.get(l.a), ix.get(l.b), l.len || 170]).filter(([a, b]) => a != null && b != null);
    nodos.forEach(n => { if (n.x == null) { n.x = n.ax + (hash(n.id) - .5) * 80; n.y = n.ay + (hash(n.id + 'y') - .5) * 80; } });
    for (let it = 0; it < (iter || 300); it++) {
      const al = 1 - it / (iter || 300);
      for (let i = 0; i < nodos.length; i++) for (let j = i + 1; j < nodos.length; j++) {
        const a = nodos[i], b = nodos[j]; let dx = b.x - a.x, dy = b.y - a.y; const d2 = Math.max(dx * dx + dy * dy, 400), d = Math.sqrt(d2), f = 26000 * al / d2;
        dx /= d; dy /= d; if (!a.fijo) { a.x -= dx * f; a.y -= dy * f; } if (!b.fijo) { b.x += dx * f; b.y += dy * f; }
      }
      L.forEach(([i, j, len]) => { const a = nodos[i], b = nodos[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, f = (d - len) * .035 * al; if (!a.fijo) { a.x += dx / d * f; a.y += dy / d * f; } if (!b.fijo) { b.x -= dx / d * f; b.y -= dy / d * f; } });
      nodos.forEach(n => { if (!n.fijo) { n.x += (n.ax - n.x) * (n.ka || .01) * (.4 + al); n.y += (n.ay - n.y) * (n.ka || .01) * (.4 + al); } });
    }
    separa(nodos, 160);
  }
  // separa cajas (punto y rótulo) que se pisan
  // lim: [x0, x1] opcional; las cajas no salen de esa franja (en el móvil, el ancho de la pantalla) y los choques se resuelven en vertical
  function separa(nodos, iter, lim_) {
    // lim_: [x0, x1] o [x0, x1, y0, y1]: nada sale de ahí (el área útil)
    const encaja = n => { if (!lim_ || n.fijo) return; if (n.x + n.caja[0] < lim_[0]) n.x = lim_[0] - n.caja[0]; if (n.x + n.caja[2] > lim_[1]) n.x = lim_[1] - n.caja[2]; if (lim_.length > 2) { if (n.y + n.caja[1] < lim_[2]) n.y = lim_[2] - n.caja[1]; if (n.y + n.caja[3] > lim_[3]) n.y = lim_[3] - n.caja[3]; } };
    nodos.forEach(encaja);
    for (let it = 0; it < iter; it++) {
      let mov = false;
      for (let i = 0; i < nodos.length; i++) for (let j = i + 1; j < nodos.length; j++) {
        const a = nodos[i], b = nodos[j]; if (a.fijo && b.fijo) continue;
        const A = [a.x + a.caja[0], a.y + a.caja[1], a.x + a.caja[2], a.y + a.caja[3]], B = [b.x + b.caja[0], b.y + b.caja[1], b.x + b.caja[2], b.y + b.caja[3]];
        const ox = Math.min(A[2], B[2]) - Math.max(A[0], B[0]), oy = Math.min(A[3], B[3]) - Math.max(A[1], B[1]);
        if (ox <= 0 || oy <= 0) continue; mov = true;
        const wa = a.fijo ? 0 : b.fijo ? 1 : .5, wb = 1 - wa;
        const sgx = (A[0] + A[2]) < (B[0] + B[2]) ? -1 : 1, cabeX = !lim_ || ((a.fijo || (A[0] + sgx * ox * wa >= lim_[0] && A[2] + sgx * ox * wa <= lim_[1])) && (b.fijo || (B[0] - sgx * ox * wb >= lim_[0] && B[2] - sgx * ox * wb <= lim_[1])));
        const sg = (A[1] + A[3]) < (B[1] + B[3]) ? -1 : 1, cabeY = !lim_ || lim_.length < 3 || ((a.fijo || (A[1] + sg * oy * wa >= lim_[2] && A[3] + sg * oy * wa <= lim_[3])) && (b.fijo || (B[1] - sg * oy * wb >= lim_[2] && B[3] - sg * oy * wb <= lim_[3])));
        if ((ox < oy || !cabeY) && cabeX) { a.x += sgx * ox * wa; b.x -= sgx * ox * wb; }
        else { a.y += sg * oy * wa; b.y -= sg * oy * wb; }
      }
      nodos.forEach(encaja);
      if (!mov) break;
    }
  }

  // después de separa: lo que aún se pisa se coloca en el hueco libre más cercano a donde quería ir (sin mover lo que ya está bien)
  function coloca(nodos, lim_) {
    const cj = (n, x, y) => [x + n.caja[0], y + n.caja[1], x + n.caja[2], y + n.caja[3]];
    const pisa = (B, q) => { const Q = cj(q, q.x, q.y); return !(B[2] <= Q[0] || B[0] >= Q[2] || B[3] <= Q[1] || B[1] >= Q[3]); };
    const dentro = B => !lim_ || (B[0] >= lim_[0] && B[2] <= lim_[1] && (lim_.length < 3 || (B[1] >= lim_[2] && B[3] <= lim_[3])));
    const DX = lim_ ? Math.min(900, Math.ceil((lim_[1] - lim_[0]) / 10) * 10) : 260;
    const puestos = nodos.filter(n => n.fijo), resto = nodos.filter(n => !n.fijo).sort((a, b) => Math.hypot(a.x, a.y) - Math.hypot(b.x, b.y));
    resto.forEach(n => {
      const B0 = cj(n, n.x, n.y);
      if (dentro(B0) && !puestos.some(q => pisa(B0, q))) { puestos.push(n); return; }
      let mejor = null;
      for (let dy = -720; dy <= 720; dy += 8) for (let dx = -DX; dx <= DX; dx += 10) {
        const c = dx * dx + dy * dy * 1.15; if (mejor && c >= mejor.c) continue;
        const B = cj(n, n.x + dx, n.y + dy); if (!dentro(B) || puestos.some(q => pisa(B, q))) continue; mejor = { c, dx, dy };
      }
      if (mejor) { n.x += mejor.dx; n.y += mejor.dy; }
      puestos.push(n);
    });
  }

  // =====================================================================
  // EL VISOR
  // =====================================================================
  let cuenta = 0;
  function crea(cont, datos, op) {
    op = op || {};
    const uid = 'esq' + (++cuenta);
    const E = normaliza(datos);
    const S = { forma: null, cam: { x: 0, y: 0, k: 1 }, nodos: new Map(), lazos: new Map(), foco: null, hover: null, prueba: null, apagados: new Set(), anim: null, L: null, uniendo: null, repaso: {}, rondas: 0, est: { pos: {}, notas: {}, mias: [], lazos: [] } };
    const quieto = () => (op.quieto != null ? op.quieto : !!(raiz.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches));
    // lo tuyo, si viene guardado
    const est0 = op.estado || {};
    (est0.mias || []).forEach(m => { if (!E.ideas.some(i => i.id === m.id)) E.ideas.push(normIdea({ id: m.id, titulo: m.titulo, mia: true, papel: 'mia', nota: m.nota || '' })); });
    (est0.lazos || []).forEach(r => { const n = Object.assign(normRel(r), { mia: true, tipo: r.tipo || 'tuya' }); if (E.ideas.some(i => i.id === n.a) && E.ideas.some(i => i.id === n.b)) E.relaciones.push(n); });
    Object.entries(est0.notas || {}).forEach(([id, t]) => { const i = E.ideas.find(x => x.id === id); if (i) i.nota = t; });
    S.est = { pos: JSON.parse(JSON.stringify(est0.pos || {})), notas: Object.assign({}, est0.notas || {}), mias: (est0.mias || []).slice(), lazos: (est0.lazos || []).slice() };

    // colores por papel (cada papel su luz; lo tuyo, verde)
    const COLOR = {};
    function colores() {
      const usados = new Set(Object.values(COLOR));
      [...new Set(E.ideas.map(i => i.papel))].forEach(p => {
        if (COLOR[p]) return; if (p === 'centro') return (COLOR[p] = HUESO); if (p === 'mia' || p === 'pregunta') return (COLOR[p] = LUZ);
        const pref = (PAPELES[p] || [])[1]; let c = pref != null && pref >= 0 ? PALETA[pref] : null;
        if (!c || usados.has(c)) c = PALETA.find(x => !usados.has(x)) || PALETA[Object.keys(COLOR).length % PALETA.length];
        COLOR[p] = c; usados.add(c);
      });
    }
    colores();
    const rotulo = p => E.rotulos[p] || (PAPELES[p] || [])[0] || (p.charAt(0).toUpperCase() + p.slice(1));
    const rol = i => (i.centro ? 'centro' : (PAPELES[i.papel] || [])[2] || 'otro');
    const porId = id => E.ideas.find(i => i.id === id);

    // ---------- DOM ----------
    cont.classList.add('esq'); cont.classList.toggle('con-barra', op.barra !== false); // con su fila de mando al pie, el banco de la prueba va encima de ella
    cont.innerHTML = `<div class="esq-lienzo"><svg class="esq-fondo"><g class="cam"></g></svg><div class="esq-capa esq-rotulos"></div><svg class="esq-lazos"><defs></defs><g class="ls"></g><path class="trazo" d=""/></svg><div class="esq-capa esq-porques"></div><div class="esq-capa esq-ideas"></div></div>
      <nav class="esq-formas" aria-label="Ver el esquema como"></nav><div class="esq-leyenda"></div>
      <div class="esq-escala" hidden><i></i><span></span></div>
      <div class="esq-zoom"><button data-z="-1" aria-label="Alejar">−</button><span>100%</span><button data-z="1" aria-label="Acercar">+</button><button class="enc" data-z="0" title="Todo el esquema de un vistazo (tecla 0)">Ver todo</button><button class="enc" data-z="r" hidden>Reordenar</button></div>
      <aside class="esq-ficha" aria-live="polite"></aside><div class="esq-aviso"></div><div class="esq-banco"></div>`;
    const $ = s => cont.querySelector(s);
    const lienzo = $('.esq-lienzo'), gCam = $('.esq-fondo .cam'), capaRot = $('.esq-rotulos'), gLazos = $('.esq-lazos .ls'), defs = $('.esq-lazos defs'), trazo = $('.esq-lazos .trazo'), capaPq = $('.esq-porques'), capaIdeas = $('.esq-ideas'), ficha = $('.esq-ficha'), aviso = $('.esq-aviso'), banco = $('.esq-banco');
    // el «clic fantasma»: en táctil, el clic que sigue al toque cae sobre la ficha que ese toque acaba de abrir (a pantalla completa en el móvil)
    // y abría otra idea de «Se une con». Lo que llegue a la ficha en los 450 ms después de abrirla no cuenta.
    let tFicha = 0; ficha.addEventListener('click', e => { if (performance.now() - tFicha < 450) { e.stopPropagation(); e.preventDefault(); } }, true);
    const marcadores = new Set();
    const flecha = c => { const id = uid + 'f' + c.slice(1); if (!marcadores.has(id)) { marcadores.add(id); defs.insertAdjacentHTML('beforeend', `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M1,1.5 L8.5,5 L1,8.5" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker>`); } return `url(#${id})`; };
    const grads = new Map();
    function degradado(clave, c) { // un tallo que se apaga hacia el centro (articula-a)
      let g = grads.get(clave); if (!g) { g = document.createElementNS(NS, 'linearGradient'); g.id = uid + 'g' + grads.size; g.setAttribute('gradientUnits', 'userSpaceOnUse'); g.innerHTML = '<stop offset="0"/><stop offset="1"/>'; defs.appendChild(g); grads.set(clave, g); }
      const [a, b] = g.children; a.setAttribute('stop-color', c); a.setAttribute('stop-opacity', '.62'); b.setAttribute('stop-color', c); b.setAttribute('stop-opacity', '0'); return g;
    }
    const tam = () => ({ W: lienzo.clientWidth || cont.clientWidth || 800, H: lienzo.clientHeight || cont.clientHeight || 600 });
    const esMovil = () => tam().W <= 760;
    // en el móvil, la constelación sin ejes y los actores no estructuran nada (390 px no dan para un cielo: las ideas caen en columna, sin grupos);
    // allí no se ofrecen y ningún tema abre en ellas: entra en el mapa de ideas (08-12-2026, a petición del fundador). «Posturas» con ejes sí se queda.
    const sinCielo = f => esMovil() && (f === 'actores' || (f === 'constelacion' && !(E.ejes || E.ideas.some(i => i.eje))));
    const formasAqui = () => formasDe(E).filter(f => !sinCielo(f));
    const formaAqui = () => { const f = formaDe(E); return formasAqui().includes(f) && !(esMovil() && f === 'constelacion') ? f : 'ideas'; }; // en el móvil, las «Posturas» se eligen, no se abren solas

    // ---------- nodos ----------
    function creaNodo(i) {
      const el = document.createElement('div'); el.className = 'esq-idea'; el.dataset.id = i.id;
      el.innerHTML = `<span class="tallo"></span><span class="p"><i></i><i></i><span></span></span><span class="asa" title="Arrastra hasta otra idea para unirlas"></span><div class="et"><span class="mini"></span><b></b><small></small><span class="res"></span><em></em></div><span class="ano"></span>${i.centro ? '<div class="bloque"></div>' : ''}`;
      capaIdeas.appendChild(el);
      const N = { id: i.id, i, el, et: el.querySelector('.et'), x: 0, y: 0, tx: 0, ty: 0, ox: 0, oy: 0, vis: true, lado: 'der', desp: 0, w: 0, h: 0, r: 6 };
      S.nodos.set(i.id, N); pintaNodo(N); return N;
    }
    function pintaNodo(N) {
      const i = N.i, el = N.el, c = COLOR[i.papel] || HUESO;
      el.style.setProperty('--c', c);
      el.classList.toggle('centro', !!i.centro); el.classList.toggle('mia', !!i.mia); el.classList.toggle('con-nota', !!i.nota && !i.mia);
      ['nosesabe', 'discutido'].forEach(k => el.classList.toggle(k, i.estado === k));
      el.classList.toggle('jugador', !!(rol(i) === 'jugador' || (S.forma === 'campo' && N.jug)));
      el.classList.toggle('postura', rol(i) === 'postura'); el.classList.toggle('actor', rol(i) === 'actor');
      const fT = i.centro && anoDe(i) && String(i.titulo).includes(anoDe(i)) ? '' : fechaTxt(i); // «Mendizábal (1836)» no lleva otra vez «1836» debajo
      N.meta = i.pregunta ? 'Tu pregunta' : i.centro ? [fT, i.lugar && i.lugar.n, i.estado === 'comprobado' ? 'comprobado' : ''].filter(Boolean).join(' · ') : (i.sub || [fechaTxt(i), i.lugar && i.lugar.n].filter(Boolean).join(' · '));
      N.metaIdeas = i.pregunta ? 'Tu pregunta' : i.centro ? N.meta : fechaTxt(i) || (i.sub && i.sub.length < 40 ? i.sub : '');
      el.classList.toggle('preg', !!i.pregunta);
      el.querySelector('b').textContent = i.titulo; el.querySelector('b').dataset.pista = rotulo(i.papel);
      ponMeta(N);
      el.querySelector('em').textContent = i.nota || '';
      el.querySelector('.p span').textContent = i.dorsal || (i.mia ? '+' : '');
      el.querySelector('.ano').textContent = anoCorto(i);
      const bq = el.querySelector('.bloque');
      if (bq) { // el centro, grande: qué es, la frase y su comprobación
        const pre = /\?\s*$/.test(i.titulo) ? (E.tipo === 'pregunta' || !E.tipo ? 'Una pregunta' : 'La pregunta') : E.tipo === 'noticia' ? 'Una noticia' : E.tipo === 'tema' ? 'Un tema' : 'Un hecho';
        const V = E.tipo === 'tema' ? null : { comprobado: ['ok', 'Es así'], discutido: ['duda', /disputa/i.test(i.estadoTxt) ? 'En disputa' : 'Se discute'], matizado: ['duda', 'Con matices'], nosesabe: ['no', 'No se sabe'], falso: ['no', 'No es así'], previsto: ['duda', 'Previsto'] }[i.estado];
        const f = (i.fuentes && i.fuentes[0]) || i.fuente, frase = (i.texto || '').replace(/^(Es así|No se sabe|Lo que se sabe)\s*[:.,]\s*/i, '');
        let corta_ = corta(frase, 220); corta_ = corta_.charAt(0).toUpperCase() + corta_.slice(1);
        bq.innerHTML = `<div class="k">${esc(pre)}${fechaTxt(i) || (i.lugar && i.lugar.n) ? `<span class="d">${fechaTxt(i) ? ' · ' + esc(fechaTxt(i)) : ''}${i.lugar && i.lugar.n ? ' · ' + esc(i.lugar.n) : ''}</span>` : ''}</div><h2>${esc(i.titulo)}</h2>${V || corta_ ? `<div class="ver ${V ? V[0] : ''}">${V ? `<svg class="sello" viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="17.5"/><circle class="in" cx="19" cy="19" r="13"/>${V[0] === 'ok' ? '<path d="M12.5 19.5l4.4 4.3 8.6-9"/>' : V[0] === 'no' ? '<path d="M14 19h10"/>' : '<path d="M19 12.5v8M19 24.6v.4"/>'}</svg>` : ''}<div><div class="v">${V ? esc(V[1]) : ''}</div>${corta_ ? `<p>${esc(corta_)}</p>` : ''}${f ? `<span class="fu">${esc(f.n || 'fuente')}</span>` : ''}</div></div>` : ''}`;
      }
      N.r = i.centro ? 9 : 6;
    }
    // si más de la mitad de las ideas llevan el mismo año (Descartes: casi todo «1641»), no se repite en cada una: queda en la ficha
    const anoDe = i => (String(i.fecha || '').match(/-?\d{3,4}/) || [])[0];
    function anoRepetido() { const I = E.ideas.filter(i => !i.centro), n = {}; I.forEach(i => { const a = anoDe(i); if (a) n[a] = (n[a] || 0) + 1; }); const [a, c] = Object.entries(n).sort((x, y) => y[1] - x[1])[0] || []; return c * 2 > I.length ? a : null; }
    // en el esquema de estudio cada idea lleva su frase: lo justo para repasar sin abrir la ficha
    const resumen = i => { if (i.centro || i.pregunta || i.mia) return ''; let t = String(i.lema || i.texto || '').replace(/\s+/g, ' ').trim(); if (!t) return ''; const p = t.search(/[.;:](\s|$)/); if (p > 30) t = t.slice(0, p); if (t.length > 220) t = t.slice(0, 220).replace(/[\s,;:]+\S*$/, ''); return t; }; // sin «…» en el texto: lo largo lo corta la letra (tres líneas)
    function ponMeta(N) { const i = N.i, rep = S.forma !== 'tiempo' && !i.centro && !i.pregunta && anoDe(i) && anoDe(i) === anoRepetido(); const m = rep ? (S.forma === 'ideas' ? (i.sub && i.sub.length < 40 && !i.sub.includes(anoDe(i)) ? i.sub : '') : (i.lugar && i.lugar.n) || '') : S.forma === 'ideas' ? N.metaIdeas : N.meta, sm = N.el.querySelector('small'), rs = N.el.querySelector('.res'), rt = S.forma === 'esquema' ? resumen(i) : ''; if (rs && rs.textContent !== rt) rs.textContent = rt; if (sm.textContent !== m) sm.textContent = m || ''; sm.style.display = m ? '' : 'none'; }
    function mide(N) {
      let w0 = 0, h0 = 0; if (N.el.classList.contains('hueco')) { N.el.classList.remove('hueco'); w0 = N.et.offsetWidth; h0 = N.et.offsetHeight; N.el.classList.add('hueco'); }
      N.w = Math.max(w0, N.et.offsetWidth || 120); N.h = Math.max(h0, N.et.offsetHeight || 34); const bq = N.el.querySelector('.bloque'); if (bq) { N.bw = bq.offsetWidth || 520; N.bh = bq.offsetHeight || 220; } }
    // en el mapa de ideas la ficha del centro crece y mengua con el zoom (como el anillo que la rodea)
    const escBloque = () => 1; // el bloque del centro escala con su idea, como todo lo demás
    E.ideas.forEach(creaNodo);
    // la letra de leer se pide ya (la usa el esquema de estudio): si llega tarde, las ideas crecen después de colocarlas
    try { if (document.fonts && document.fonts.load) ['400 14px Newsreader', 'italic 400 14px Newsreader'].forEach(f => document.fonts.load(f).catch(() => { })); } catch (e) { }

    // ---------- cámara ----------
    const aPant = (x, y) => [x * S.cam.k + S.cam.x, y * S.cam.k + S.cam.y];
    const aMundo = (sx, sy) => [(sx - S.cam.x) / S.cam.k, (sy - S.cam.y) / S.cam.k];
    const pantN = N => [(N.x + N.ox + (N.dox || 0)) * S.cam.k + S.cam.x, (N.y + N.oy + (N.doy || 0)) * S.cam.k + S.cam.y];
    const mundoN = N => [N.x + N.ox + (N.dox || 0), N.y + N.oy + (N.doy || 0)]; // el punto en el mundo (rótulos incluidos: todo escala con la cámara)
    function margenes() {
      const m = esMovil(), cs = getComputedStyle(cont), arr = parseFloat(cs.getPropertyValue('--arriba')) || 16, ab = parseFloat(cs.getPropertyValue('--abajo')) || 16;
      const M = Object.assign(m ? { t: arr + 56, b: ab + 24, l: 14, r: 14 } : { t: arr + 24, b: ab + 54, l: 36, r: 36 }, op.margen || {});
      // la fila de mando (vistas y zoom) va al pie: el esquema no se mete debajo; la leyenda, encima de ella
      if (!m && op.barra !== false) M.b = Math.max(M.b, ab + 56 + (S.forma && S.forma !== 'ideas' ? 30 : 0));
      if (S.prueba && banco.offsetHeight) M.b = Math.max(M.b, (m ? 8 : ab + (op.barra !== false ? 48 : 0)) + banco.offsetHeight + 16); // el banco de piezas no tapa los huecos
      return (S.M = M);
    }
    // caja del rótulo respecto al punto, en píxeles de pantalla
    function cajaEt(N, lado) { // solo el rótulo, respecto al punto
      const r = N.r, w = N.w, h = N.h, d = N.desp || 0;
      if (lado === 'medio') { const s = escBloque(), bw = (N.bw || 520) * s / 2, bh = (N.bh || 220) * s / 2; return [-bw, -bh, bw, bh]; }
      const t0 = N.i && N.i.centro ? -13 : -9; // el titular del centro sube un poco más (esquema.css)
      if (lado === 'izq') return [-r - 7 - w, t0, -r - 7, t0 + h];
      const e = N.edx || 0;
      if (lado === 'arr') return [e - w / 2, -r - 6 - d - h, e + w / 2, -r - 6 - d];
      if (lado === 'aba') return [e - w / 2, r + 5 + d, e + w / 2, r + 5 + d + h];
      return [r + 7, t0, r + 7 + w, t0 + h];
    }
    const cajaTodo = (N, lado) => { const c = cajaEt(N, lado), r = N.r; return [Math.min(c[0], -r), Math.min(c[1], -r), Math.max(c[2], r), Math.max(c[3], r)]; };
    // caja aproximada de un rótulo del fondo (nombres de anillo, cabeceras de columna, baldas, polos), en pantalla
    const ANCHO_C = { anillo: 8.9, cabeza: 8.3, balda: 8.3, polo: 7.6 };
    function cajaRot(z, k) {
      const cl = ' ' + (z.cl || '') + ' ', t = String(z.html || '').replace(/<[^>]+>/g, ''), tipo = Object.keys(ANCHO_C).find(c => cl.includes(' ' + c + ' ')); if (!tipo) return null;
      const tiene = c => cl.includes(' ' + c + ' '), mx = tipo === 'polo' ? (tiene('ini') || tiene('fin') ? 130 : 200) : 400;
      const dos = tipo === 'cabeza' && /<small>/.test(z.html || ''), t1 = dos ? String(z.html).split('<small>')[0].replace(/<[^>]+>/g, '') : t, t2 = dos ? String(z.html).split('<small>')[1].replace(/<[^>]+>/g, '') : '';
      const w = Math.min(mx, Math.max(t1.length * ANCHO_C[tipo], t2.length * 7) + 4) * k, h = (tipo === 'polo' ? Math.ceil(t.length * 7.6 / mx) * 19 : dos ? 29 : 14) * k, X = (z.x + (z.dx || 0)) * k, Y = (z.y + (z.dy || 0)) * k;
      const x0 = tipo === 'cabeza' ? (tiene('izq') ? X : X - w / 2) : tipo === 'balda' ? X : tiene('ini') ? X : tiene('fin') ? X - w : tiene('izq') ? X - w : (tiene('med') || tiene('arr') || tiene('aba')) ? X - w / 2 : X;
      const y0 = tipo === 'anillo' ? Y - h / 2 : tipo === 'polo' ? (tiene('arr') ? Y - h : tiene('aba') ? Y : Y - h / 2) : Y;
      return [x0, y0, x0 + w, y0 + h];
    }
    function encuadre(pos, kmin, kmax, enfoque, rot, arriba, medioY, extra, soloAncho) {
      const { W, H } = tam(), m = margenes(), aw = W - m.l - m.r, ah = H - m.t - m.b;
      const ns = [...S.nodos.values()].filter(N => pos[N.id] && !pos[N.id].fuera);
      if (!ns.length) return { x: W / 2, y: H / 2, k: 1 };
      const caja = (k) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; const suma = b => { x0 = Math.min(x0, b[0]); y0 = Math.min(y0, b[1]); x1 = Math.max(x1, b[2]); y1 = Math.max(y1, b[3]); };
        ns.forEach(N => { const p = pos[N.id], c = cajaTodo(Object.assign({}, N, { desp: p.desp || 0 }), p.lado), X = (p.x + (p.ox || 0)) * k, Y = (p.y + (p.oy || 0)) * k; suma([X + c[0] * k, Y + c[1] * k, X + c[2] * k, Y + c[3] * k]); });
        (rot || []).forEach(z => { const b = cajaRot(z, k); if (b) suma(b); }); if (extra) suma(extra.map(v => v * k)); return [x0, y0, x1, y1]; };
      let lo = .05, hi = kmax || 1.25;
      const cabe = k => { const b = caja(k); return b[2] - b[0] <= aw && (soloAncho || b[3] - b[1] <= ah); }; // soloAncho: de alto se recorre (el mapa en el móvil)
      let k;
      if (cabe(hi)) k = hi; else { for (let n = 0; n < 32; n++) { const mid = (lo + hi) / 2; if (cabe(mid)) lo = mid; else hi = mid; } k = lo; }
      const kk = Math.max(k, kmin || .3), b = caja(kk);
      let x = m.l + (aw - (b[2] - b[0])) / 2 - b[0], y = m.t + (ah - (b[3] - b[1])) / 2 - b[1];
      // un eje (la línea del tiempo) va en el medio de la banda útil, siempre que todo siga cabiendo
      if (medioY != null && b[3] - b[1] <= ah) y = lim(m.t + ah / 2 - medioY * kk, m.t - b[1], m.t + ah - b[3]);
      if (soloAncho && b[3] - b[1] > ah) y = m.t + 12 - b[1]; // más alto que la pantalla: empieza arriba y se recorre
      if (kk > k + 1e-6) { // no cabe entero: se centra en lo importante y se recorre arrastrando
        const f = enfoque || pos[E.centro.id] || { x: 0, y: 0 };
        if (b[2] - b[0] > aw) x = lim(m.l + aw / 2 - f.x * kk, m.l + aw - b[2], m.l - b[0]);
        if (b[3] - b[1] > ah) y = arriba ? m.t + 26 - b[1] : lim(m.t + ah / 2 - f.y * kk, m.t + ah - b[3], m.t - b[1]);
      }
      // en el móvil, el centro siempre a la vista al entrar: si empezar arriba lo deja fuera, la cámara baja hasta él
      // (queda algo por encima de la mitad, con lo que lleva a él encima y lo que provocó debajo; lo de antes se recorre hacia arriba)
      if (esMovil() && !soloAncho) {
        const cp = pos[E.centro.id];
        if (cp && !cp.fuera) { const cy = cp.y * kk + (cp.oy || 0) + y; if (cy < m.t + 10 || cy > m.t + ah - 36) y = lim(m.t + ah * .5 - cp.y * kk - (cp.oy || 0), Math.min(m.t + ah - b[3], m.t + 26 - b[1]), m.t + 26 - b[1]); }
      }
      return { x, y, k: kk };
    }

    // ---------- pintar un fotograma ----------
    // un trazo en codos: tramos rectos con giros de 90° redondeados (radio 8), como un esquema dibujado, no curvas de editor
    const codo = (pts, r = 8) => {
      pts = pts.filter(p => isFinite(p[0]) && isFinite(p[1])); if (pts.length < 2) return '';
      const f = v => (+v).toFixed(1); let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
      for (let k = 1; k < pts.length - 1; k++) {
        const [x0, y0] = pts[k - 1], [x1, y1] = pts[k], [x2, y2] = pts[k + 1], l1 = Math.hypot(x1 - x0, y1 - y0), l2 = Math.hypot(x2 - x1, y2 - y1), rr = Math.min(r, l1 / 2, l2 / 2);
        if (rr < .5) { d += `L${f(x1)},${f(y1)}`; continue; }
        d += `L${f(x1 - (x1 - x0) / l1 * rr)},${f(y1 - (y1 - y0) / l1 * rr)}Q${f(x1)},${f(y1)} ${f(x1 + (x2 - x1) / l2 * rr)},${f(y1 + (y2 - y1) / l2 * rr)}`;
      }
      const z = pts[pts.length - 1]; return d + `L${f(z[0])},${f(z[1])}`;
    };
    const camino = (f, a, b, ra, rb, mx_) => {
      const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
      if (f === 'rama') { const mx = (a[0] + b[0]) / 2; return `M${a[0]},${a[1]}C${mx},${a[1]} ${mx},${b[1]} ${b[0]},${b[1]}`; }
      if (f === 'flujo') { const sg = dx >= 0 ? 1 : -1, sx = a[0] + (ra + 3) * sg, ex = b[0] - (rb + 6) * sg, mx = mx_ != null && (mx_ - sx) * sg > 6 && (ex - mx_) * sg > 10 ? mx_ : (sx + ex) / 2; return Math.abs(dy) < 1 ? `M${sx},${a[1]}L${ex},${b[1]}` : codo([[sx, a[1]], [mx, a[1]], [mx, b[1]], [ex, b[1]]]); }
      if (f === 'flujoV') { const sg = dy >= 0 ? 1 : -1, sy = a[1] + (ra + 3) * sg, ey = b[1] - (rb + 6) * sg, my = (sy + ey) / 2; return `M${a[0]},${sy}C${a[0]},${my} ${b[0]},${my} ${b[0]},${ey}`; }
      if (f === 'flujoL') { const sx = a[0] - ra - 3, ex = b[0] - rb - 5, bx = Math.min(sx, ex) - 12 - Math.min(10, Math.abs(dy) * .02); return codo([[sx, a[1]], [bx, a[1]], [bx, b[1]], [ex, b[1]]]); }
      if (f === 'arco') { const k = .22, cx = (a[0] + b[0]) / 2 - dy * k, cy = (a[1] + b[1]) / 2 + dx * k; return `M${a[0]},${a[1]}Q${cx},${cy} ${b[0]},${b[1]}`; }
      const ux = dx / d, uy = dy / d; return `M${a[0] + ux * ra},${a[1] + uy * ra}L${b[0] - ux * rb},${b[1] - uy * rb}`;
    };
    function extremo(l, cual) {
      const id = l[cual], N = id && S.nodos.get(id);
      if (N) return { p: pantN(N), r: N.r * S.cam.k };
      const w = l[cual === 'a' ? 'pa' : 'pb']; return { p: aPant(w.x, w.y), r: 3 };
    }
    let porques = [];
    function pinta() {
      if (S.muerto) return;
      const k = S.cam.k;
      gCam.setAttribute('transform', `translate(${S.cam.x},${S.cam.y}) scale(${k})`);
      S.nodos.forEach(N => { const [x, y] = pantN(N); N.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${k.toFixed(4)})`; });
      const NC = S.nodos.get(E.centro.id), enBloque = NC && NC.lado === 'medio' && S.forma === 'ideas';
      if (NC) NC.el.style.setProperty('--s', escBloque().toFixed(3));
      // el texto del bloque central (titular y comprobación): ahí acaban las líneas enteras al centro
      let rt = null; const rTexto = () => { if (rt) return rt; const bq = NC && NC.el.querySelector('.bloque'), cr = lienzo.getBoundingClientRect(); let b = null; if (bq) bq.querySelectorAll('h2,.ver').forEach(e => { const r = e.getBoundingClientRect(); b = b ? [Math.min(b[0], r.left), Math.min(b[1], r.top), Math.max(b[2], r.right), Math.max(b[3], r.bottom)] : [r.left, r.top, r.right, r.bottom]; }); const [cx, cy] = pantN(NC); return (rt = b ? [b[0] - cr.left - 14, b[1] - cr.top - 14, b[2] - cr.left + 14, b[3] - cr.top + 14] : [cx - 200, cy - 90, cx + 200, cy + 90]); };
      const sale = (C, B, R) => { const dx = B[0] - C[0], dy = B[1] - C[1]; const tx = dx > 0 ? (R[2] - C[0]) / dx : dx < 0 ? (R[0] - C[0]) / dx : 1e9, ty = dy > 0 ? (R[3] - C[1]) / dy : dy < 0 ? (R[1] - C[1]) / dy : 1e9, t = lim(Math.min(tx, ty), 0, 1); return [C[0] + dx * t, C[1] + dy * t]; };
      S.lazos.forEach(l => {
        let A = extremo(l, 'a'), B = extremo(l, 'b'), d;
        if (l.forma === 'radio' && enBloque) { // en reposo, un tallo que se apaga hacia el centro; al tocar, la línea entera hasta el texto
          const P = B.p, C = A.p, dx = C[0] - P[0], dy = C[1] - P[1], D = Math.hypot(dx, dy) || 1, ux = dx / D, uy = dy / D, p0 = [P[0] + ux * (B.r + 3), P[1] + uy * (B.r + 3)];
          const p1 = l.el.classList.contains('luce') ? sale(C, P, rTexto()) : [P[0] + ux * Math.min(84, D * .5), P[1] + uy * Math.min(84, D * .5)];
          d = `M${p0[0].toFixed(1)},${p0[1].toFixed(1)}L${p1[0].toFixed(1)},${p1[1].toFixed(1)}`;
          if (l.grad) { l.grad.setAttribute('x1', p0[0]); l.grad.setAttribute('y1', p0[1]); l.grad.setAttribute('x2', p1[0]); l.grad.setAttribute('y2', p1[1]); }
        } else if (l.forma === 'idea' && NC) { // entre ideas del mapa: del mismo lado, por dentro; de un lado a otro, rodeando el bloque por arriba o por abajo
          const C = pantN(NC), a = A.p, b = B.p, sa = Math.sign(a[0] - C[0]), sb = Math.sign(b[0] - C[0]);
          if (sa === sb || !enBloque) { const sg = -sa || 1, cx = (a[0] + b[0]) / 2 + sg * (26 + Math.abs(a[1] - b[1]) * .16), cy = (a[1] + b[1]) / 2; d = `M${a[0]},${a[1]}Q${cx},${cy} ${b[0]},${b[1]}`; }
          else { const hb = (NC.bh || 220) * S.cam.k / 2, sg = (a[1] + b[1]) / 2 < C[1] ? -1 : 1, Y = C[1] + sg * (hb + 86 * S.cam.k); d = `M${a[0]},${a[1]}C${a[0] * .3 + C[0] * .7},${Y} ${b[0] * .3 + C[0] * .7},${Y} ${b[0]},${b[1]}`; }
        } else {
          if (l.trasEt) { const NA = S.nodos.get(l.a); if (NA && !NA.el.classList.contains('sin') && B.p[0] > A.p[0] + (NA.r + NA.w + 40) * S.cam.k) A = { p: [A.p[0] + (NA.r + 7 + NA.w + 6) * S.cam.k, A.p[1]], r: 0 }; }
          if (enBloque && l.a === NC.id) A = { p: sale(A.p, B.p, rTexto()), r: 0 }; else if (enBloque && l.b === NC.id) B = { p: sale(B.p, A.p, rTexto()), r: 0 };
          // un salto de varias columnas va por el carril de arriba (sobre las cabeceras), en codos
          if (l.rodea != null && l.forma === 'flujo') { const Y = l.rodea * S.cam.k + S.cam.y, a = [A.p[0] + A.r + 3, A.p[1]], b = [B.p[0] - (B.r + 6), B.p[1]], xa = l.cxA != null ? l.cxA * S.cam.k + S.cam.x : a[0] + 18, xb = l.cxB != null ? l.cxB * S.cam.k + S.cam.x : b[0] - 18; d = codo([a, [Math.max(xa, a[0] + 6), a[1]], [Math.max(xa, a[0] + 6), Y], [Math.min(xb, b[0] - 10), Y], [Math.min(xb, b[0] - 10), b[1]], b]); }
          else d = camino(l.forma, A.p, B.p, A.r, B.r, l.cx != null ? l.cx * S.cam.k + S.cam.x : null);
        }
        l.el.setAttribute('d', d);
      });
      const { W, H } = tam(), M = S.M || { t: 0, b: 0 }, pegaCab = false; // las cabeceras viajan con el lienzo (pegadas arriba montaban el texto al acercar)
      capaRot.querySelectorAll('.r').forEach(r => { const [x, y] = aPant(+r.dataset.x, +r.dataset.y); let top = y + (+r.dataset.py || 0) * k; if (pegaCab && r.classList.contains('cabeza')) top = Math.max(top, M.t); r.style.left = (x + (+r.dataset.px || 0) * k) + 'px'; r.style.top = top + 'px'; r.style.scale = k.toFixed(4); });
      const puestosPq = []; // dos porqués no se pisan: el que chocaría con uno ya puesto no se enseña
      porques.forEach(q => { try { const L = q.l.el.getTotalLength(), p = q.l.el.getPointAtLength(L / 2), w = q.el.offsetWidth || 200, h = q.el.offsetHeight || 24, x = lim(p.x, 8 + w / 2, W - 8 - w / 2), y = lim(p.y, 30, H - 30); q.el.style.left = x + 'px'; q.el.style.top = y + 'px'; const R = [x - w / 2, y - h / 2 - 14, x + w / 2, y + h / 2 - 14], pisa = puestosPq.some(B => R[0] < B[2] + 4 && R[2] > B[0] - 4 && R[1] < B[3] + 4 && R[3] > B[1] - 4); q.el.classList.toggle('on', !pisa); if (!pisa) puestosPq.push(R); } catch (e) { } });
      const z = $('.esq-zoom span'); if (z) z.textContent = Math.round(k * 100) + '%';
      const es = $('.esq-escala'); if (es) { const mU = S.L && S.L.escala; es.hidden = !mU; if (mU) { const obj = 110 * mU / k, pot = Math.pow(10, Math.floor(Math.log10(obj))), largo = [1, 2, 5, 10].map(f => f * pot).filter(v => v <= obj).pop() || pot; es.firstChild.style.width = (largo * k / mU).toFixed(1) + 'px'; es.lastChild.textContent = largo >= 1000 ? fmtNum(largo / 1000) + ' km' : Math.round(largo) + ' m'; } }
    }

    // ---------- escenarios (layouts). Coordenadas de mundo: 1 unidad = 1 px a zoom 1 ----------
    const L = {};
    // tus preguntas (los hilos) son nodos en el mapa de ideas y en las constelaciones; en el tiempo, la causa o el mapa no tienen sitio
    const visibles = () => E.ideas.filter(i => !i.pregunta || ['ideas', 'constelacion', 'actores'].includes(S.forma));
    const hDe = id => (S.nodos.get(id) || {}).h || 34, wDe = id => (S.nodos.get(id) || {}).w || 120;
    const grado = id => E.relaciones.filter(r => r.a === id || r.b === id).length;
    const ordenRol = { antes: 0, voz: 1, postura: 1, actor: 1, otro: 2, argumento: 3, interes: 3, despues: 4, luego: 5, abierto: 6, jugador: 2, parada: 2, mia: 9 };
    function grupos(ideas) {
      const g = new Map(); ideas.forEach(i => { if (!g.has(i.papel)) g.set(i.papel, []); g.get(i.papel).push(i); });
      return [...g.entries()].map(([p, xs]) => ({ p, xs, rol: (PAPELES[p] || [])[2] || 'otro', lado: (PAPELES[p] || [])[3] || '' })).sort((a, b) => (ordenRol[a.rol] ?? 2) - (ordenRol[b.rol] ?? 2));
    }
    const ordenT = xs => { if (xs.every(i => tiempoDe(i.fecha) != null)) xs.sort((a, b) => tiempoDe(a.fecha) - tiempoDe(b.fecha)); return xs; };
    // las relaciones que no son ramas: tenues, se encienden al tocar
    const relLazos = (pos, cl, forma, filtro) => E.relaciones.filter(r => pos[r.a] && pos[r.b] && !pos[r.a].fuera && !pos[r.b].fuera && (!filtro || filtro(r))).map(r => ({ clave: r.a + '>' + r.b, a: r.a, b: r.b, forma: forma || 'arco', cl: (r.mia ? 'mia' : cl || 'tenue') + (r.tipo === 'contradice' ? ' contradice' : ''), c: COLOR[(porId(r.a) || {}).papel] || HUESO, rel: r }));

    // 1. MAPA DE IDEAS: la constelación de articula-a. El centro, grande, con su comprobación; a izquierda y derecha, los
    // anillos con nombre (de dónde viene, quién lo cuenta, lo que no se sabe | lo que provocó, lo que vino después), apilados
    // por altura en dos arcos laterales: arriba y abajo quedan libres (ahí van la cabecera y la franja de la app). Cada rótulo
    // mira hacia fuera y las líneas del centro no cruzan etiquetas. Lo que trae un hilo cuelga de tu pregunta; lo tuyo, en verde.
    // En el móvil, el mismo esquema en vertical: el bloque arriba y una espina con las ideas a los dos lados.
    const ANILLO = p => { const r = rol(porId(p) || { papel: p }); if (['voz', 'argumento', 'interes'].includes(r) || ['depende', 'opina'].includes(p)) return 'r3'; if (['despues', 'postura', 'actor'].includes(r)) return 'r2'; if (r === 'luego') return 'r5'; if (r === 'abierto') return 'r4'; return 'r1'; };
    const ANILLO_N = { r1: 'De dónde viene', r3: 'Quién lo cuenta', r2: 'Lo que provocó', r5: 'Lo que vino después', r4: 'Lo que no se sabe' };
    const ANILLO_C = { r1: PALETA[0], r3: PALETA[2], r2: PALETA[1], r5: PALETA[4], r4: PALETA[3] };
    const nombreAnillo = (k, xs) => {
      const m = {}; xs.forEach(i => { m[i.papel] = (m[i.papel] || 0) + 1; }); const t = rotulo(Object.entries(m).sort((a, b) => b[1] - a[1])[0][0]);
      if (t.length <= 26) return t; const r = rol(xs[0]); return r === 'postura' ? 'Las posturas' : r === 'actor' ? 'Quién está en juego' : r === 'argumento' ? 'Los argumentos' : r === 'interes' ? 'Qué se juega cada uno' : ANILLO_N[k];
    };
    function gruposIdeas() {
      const vs = visibles(), base = vs.filter(i => !i.centro && !i.mia && !i.tirado && !i.pregunta), sect = {};
      base.forEach(i => { (sect[ANILLO(i.papel)] = sect[ANILLO(i.papel)] || []).push(i); });
      const gs = Object.keys(ANILLO_N).filter(k => sect[k]).map(k => ({ k, nombre: nombreAnillo(k, sect[k]), c: ANILLO_C[k], xs: ordenT(sect[k]) }));
      // cada hilo: tu pregunta encabeza lo que trajo
      const hilos = new Map(); vs.filter(i => i.tirado && !i.mia && !i.pregunta).forEach(i => { const q = i.hiloId && porId(i.hiloId) ? i.hiloId : '_'; if (!hilos.has(q)) hilos.set(q, []); hilos.get(q).push(i); });
      vs.filter(i => i.pregunta && !hilos.has(i.id)).forEach(P => hilos.set(P.id, []));
      hilos.forEach((xs, q) => { const P = q !== '_' ? porId(q) : null; gs.push({ k: 'h:' + q, nombre: P ? '' : 'Lo que has traído', c: HUESO, xs: P ? [P].concat(xs) : xs, hilo: true }); });
      const mias = vs.filter(i => i.mia); if (mias.length) gs.push({ k: 'mia', nombre: 'Lo tuyo', c: LUZ, xs: mias, mia: true });
      return gs;
    }
    L.ideas = () => {
      const movil = esMovil(), base = visibles().filter(i => !i.centro && !i.mia && !i.tirado && !i.pregunta);
      // como un lienzo de Prezi: cada idea a su tamaño, con aire; lo que no cabe en la pantalla se recorre (nada se encoge para caber)
      S.nodos.forEach(N => { if (N.i.centro) return; N.el.classList.remove('breve', 'breve2'); mide(N); });
      return ideasCon(1, 212);
    };
    function ideasCon(kA, wl) {
      const c = E.centro, pos = {}, lazos = [], rot = [], svg = [], movil = esMovil();
      const gs = gruposIdeas(), N0 = S.nodos.get(c.id), bw = (N0 && N0.bw) || 520, bh = (N0 && N0.bh) || 220, sb = escBloque(kA);
      const { W, H } = tam(), M = margenes(), aw = W - M.l - M.r, ah = H - M.t - M.b;
      const hI = i => hDe(i.id), w = v => v / kA; // de píxeles de pantalla a mundo
      const pista = (g, i) => g.nombre || (i.pregunta ? 'Tu pregunta' : 'Lo que has traído');
      const colorDe = (g, i) => (i.pregunta || i.mia ? LUZ : g.c);
      pos[c.id] = { x: 0, y: 0, lado: 'medio' };
      if (!movil) {
        let izq = [], der = [];
        ['r3', 'r1', 'r4'].forEach(k => { const g = gs.find(x => x.k === k); if (g) izq.push(g); });
        ['r2', 'r5'].forEach(k => { const g = gs.find(x => x.k === k); if (g) der.push(g); });
        const altoG = g => (g.nombre ? 34 : 0) + g.xs.reduce((t, i) => t + hI(i) + 20, 0);
        const altoL = l => l.reduce((t, g) => t + altoG(g), 0) + Math.max(0, l.length - 1) * 18;
        // un lado vacío: el único grupo se parte en dos; uno muy cargado: «lo que no se sabe» (o su último grupo) pasa al otro
        if (izq.length + der.length === 1) { const g = izq[0] || der[0], m = Math.ceil(g.xs.length / 2); if (g.xs.length >= 4) { izq = [Object.assign({}, g, { xs: g.xs.slice(0, m) })]; der = [Object.assign({}, g, { xs: g.xs.slice(m), k: g.k + 'b' })]; } }
        const r4 = izq.find(g => g.k === 'r4'); if (r4 && altoL(izq) > 1.4 * altoL(der)) { izq.splice(izq.indexOf(r4), 1); der.push(r4); }
        for (let n = 0; n < 4; n++) { const [A, B] = altoL(izq) >= altoL(der) ? [izq, der] : [der, izq]; if (A.length > 1 && altoL(A) - altoG(A[A.length - 1]) >= altoL(B)) B.push(A.pop()); else break; }
        gs.filter(g => g.hilo || g.mia).forEach(g => (altoL(izq) <= altoL(der) ? izq : der).push(g));
        const hb = bw * sb / 2, lados = [[izq, -1], [der, 1]].filter(([l]) => l.length).map(([l, sg]) => { const dos = altoL(l) > Math.max(ah - 40, 760); return { l, sg, dos, ancho: hb + (dos ? 96 : 120) + (dos ? wl + 44 : 0) + 13 + wl }; });
        // el arco se reparte lo que sobra entre los dos lados (si un lado va en dos columnas, el otro cede sitio)
        const anchoT = lados.reduce((t, x) => t + x.ancho, 0) + (lados.length < 2 ? lados.reduce((t, x) => t + x.ancho, 0) : 0);
        S.excesoIdeas = anchoT + 16 - aw;
        lados.forEach(({ l, sg, dos }) => {
          const minX = hb + (dos ? 96 : 120), colOff = wl + 44, items = [];
          let cur = 0;
          l.forEach((g, gi) => {
            if (gi) cur += 18;
            if (g.nombre) { g.nombreY = cur + 7; cur += 34; } else g.nombreY = null;
            let c0 = cur, c1 = cur, prev = -1e9; g.ini = items.length;
            g.xs.forEach((i, k) => {
              const col = dos ? k % 2 : 0, top = Math.max(col ? c1 : c0, prev + (dos ? 22 : 0)), h = hI(i);
              items.push({ i, g, col, y: top + 9 }); prev = top;
              if (col) c1 = top + h + 20; else c0 = top + h + 20; if (!dos) c1 = c0;
            });
            cur = Math.max(c0, c1);
          });
          const T = cur - 20, off = -T / 2, Ry = T / 2 + 40, arcA = 110;
          items.forEach(o => { const y = o.y + off, x = sg * (minX + arcA * Math.sqrt(Math.max(0, 1 - (y / Ry) ** 2)) + o.col * colOff); o.x = x; o.yy = y; pos[o.i.id] = { x: w(x), y: w(y), lado: sg < 0 ? 'izq' : 'der', c: colorDe(o.g, o.i), pista: pista(o.g, o.i), ang: Math.atan2(y, x) }; });
          l.forEach(g => { if (g.nombreY == null || !items[g.ini]) return; const o = items[g.ini]; rot.push({ x: w(o.x), y: w(o.yy), dx: sg * 13, dy: -36, html: esc(g.nombre), cl: 'anillo' + (sg < 0 ? ' izq' : ''), c: g.c }); });
        });
        // del centro salen los tallos a cada idea (y a cada pregunta tuya); lo que trajo un hilo cuelga de su pregunta
        gs.forEach(g => g.xs.forEach(i => { if (!pos[i.id] || i.mia || (g.hilo && !i.pregunta)) return; lazos.push({ clave: 'c:' + i.id, a: c.id, b: i.id, forma: 'radio', cl: 'radio' + (i.estado === 'nosesabe' ? ' punteo' : ''), c: pos[i.id].c || HUESO }); }));
      } else {
        const top = bh * sb / 2 + 40, ticks = []; let cur = top;
        gs.forEach(g => {
          if (g.nombre) { rot.push({ x: 0, y: w(cur + 7), html: esc(g.nombre), cl: 'anillo med placa', c: g.c }); cur += 32; }
          let c0 = cur, c1 = cur, prev = -1e9;
          g.xs.forEach((i, k) => {
            const col = k % 2, t = Math.max(col ? c1 : c0, prev + 22), h = hI(i), y = t + 9;
            pos[i.id] = { x: w(col ? 18 : -18), y: w(y), lado: col ? 'der' : 'izq', c: colorDe(g, i), pista: pista(g, i) };
            ticks.push(`<path class="rama-e" d="M0,${w(y)}H${w(col ? 12 : -12)}" style="stroke:${colorDe(g, i)}"/>`);
            prev = t; if (col) c1 = t + h + 18; else c0 = t + h + 18;
          });
          cur = Math.max(c0, c1) + 24;
        });
        svg.push(`<path class="espina" d="M0,${w(top - 30)}V${w(cur - 34)}"/>`, ...ticks);
      }
      const rels = relLazos(pos, movil ? 'tenue' : 'tenue idrel', movil ? 'arco' : 'idea', r => r.a !== c.id && r.b !== c.id).map(l => (l.rel.tipo === 'trae' ? Object.assign(l, { cl: 'hilo', c: LUZ }) : l));
      return { pos, lazos: lazos.concat(rels), fondo: { svg: svg.join(''), rot }, kmin: movil ? 1 : .8, kmax: 1, fijos: true, arriba: movil };
    }

    // 1b. ESQUEMA DE ESTUDIO: el cuadro sinóptico de toda la vida. El tema, una llave a sus apartados y otra a sus ideas, cada una con su fecha
    // y su imagen (si la hay). Se lee de izquierda a derecha como unos apuntes; cada idea se amplía desde su ficha («Ampliar»: se hace tema propio)
    L.esquema = () => {
      const movil = esMovil(), c = E.centro, pos = {}, rot = [], svg = [], gs = gruposIdeas().filter(g => g.xs.length);
      S.nodos.forEach(N => { if (!N.i.centro && N.el.classList.contains('breve')) { N.el.classList.remove('breve', 'breve2'); mide(N); } });
      const hI = i => hDe(i.id), llave = (x, y0, y1, w, col, ym_) => { const ym = ym_ != null ? lim(ym_, y0 + 12, y1 - 12) : (y0 + y1) / 2, r = Math.min(10, (y1 - y0) / 4, ym - y0, y1 - ym); return `<path class="llave" style="stroke:${col}" d="M${x + w},${y0} Q${x + w / 2},${y0} ${x + w / 2},${y0 + r} V${ym - r} Q${x + w / 2},${ym} ${x},${ym} Q${x + w / 2},${ym} ${x + w / 2},${ym + r} V${y1 - r} Q${x + w / 2},${y1} ${x + w},${y1}"/>`; };
      if (!movil) {
        const xG = 64, wG = 232, xI = xG + wG + 52; let cur = 0; const filas = [];
        gs.forEach(g => {
          const P = g.hilo && g.xs[0] && g.xs[0].pregunta ? g.xs[0] : null, hojas = P ? g.xs.slice(1) : g.xs, y0 = cur;
          hojas.forEach(i => { pos[i.id] = { x: xI, y: cur + 9, lado: 'der', c: (i.pregunta || i.mia) ? LUZ : g.c, pista: g.nombre || 'Lo que has traído' }; cur += hI(i) + 16; });
          if (!hojas.length) cur += 34;
          const y1 = cur - 16, ym = (y0 + y1) / 2; filas.push({ g, P, y0, y1, ym }); cur += 30;
        });
        // las cifras: cada serie con fuente, en un gráfico que se anima al aparecer
        const grs = E.graficos || [], GW = 340, GH = 150, gPos = [];
        if (grs.length) { const y0 = cur; grs.forEach(g => { gPos.push({ g, y: cur }); cur += GH + 78; }); const y1 = cur - 40; filas.push({ g: { nombre: 'Las cifras', c: LUZ, xs: grs }, P: null, y0: y0 + 9, y1, ym: (y0 + 9 + y1) / 2 }); cur += 30; }
        const off = -(cur - 30) / 2;
        gPos.forEach(p => rot.push({ x: xI - 6, y: p.y + off, html: grafico(p.g, GW, GH), cl: 'grafico' }));
        Object.values(pos).forEach(p => { p.y += off; });
        filas.forEach(f => { f.y0 += off; f.y1 += off; f.ym += off;
          if (f.P) pos[f.P.id] = { x: xG + 6, y: f.ym - 8, lado: 'der', c: LUZ, pista: 'Tu pregunta' };
          else rot.push({ x: xG + 8, y: f.ym, html: esc(f.g.nombre || 'Lo que has traído') + `<i>${f.g.xs.length}</i>`, cl: 'grupo', c: f.g.c });
          if (f.y1 - f.y0 > 30) svg.push(llave(xI - 30, f.y0 - 9, f.y1 - 9 + 18, 16, f.g.c));
          else svg.push(`<path class="llave" style="stroke:${f.g.c}" d="M${xI - 30},${f.ym} H${xI - 14}"/>`);
        });
        // el tema, a la izquierda y arriba (no en medio de una columna larga, donde quedaba fuera de la vista al entrar)
        const yC = filas.length ? Math.min(0, filas[0].ym + 150) : 0;
        if (filas.length) svg.push(llave(20, Math.min(filas[0].ym, yC) - 12, Math.max(filas[filas.length - 1].ym, yC) + 12, 22, HUESO, yC));
        pos[c.id] = { x: 0, y: yC, lado: 'izq' };
        return { pos, lazos: relLazos(pos, 'solo-foco', 'arco'), fondo: { svg: svg.join(''), rot }, kmin: .8, kmax: 1, fijos: true, arriba: true };
      }
      // en el móvil, de arriba abajo: el tema, y cada apartado con su llave a la izquierda
      pos[c.id] = { x: 0, y: 0, lado: 'der' }; let cur = hDe(c.id) + 34;
      gs.forEach(g => {
        const P = g.hilo && g.xs[0] && g.xs[0].pregunta ? g.xs[0] : null, hojas = P ? g.xs.slice(1) : g.xs;
        if (P) { pos[P.id] = { x: 0, y: cur + 9, lado: 'der', c: LUZ, pista: 'Tu pregunta' }; cur += hI(P) + 14; }
        else { rot.push({ x: 0, y: cur + 6, html: esc(g.nombre || 'Lo que has traído') + `<i>${g.xs.length}</i>`, cl: 'grupo', c: g.c }); cur += 26; }
        const y0 = cur; hojas.forEach(i => { pos[i.id] = { x: 24, y: cur + 9, lado: 'der', c: (i.pregunta || i.mia) ? LUZ : g.c, pista: g.nombre || '' }; cur += hI(i) + 14; });
        if (hojas.length) svg.push(`<path class="llave" style="stroke:${g.c}" d="M14,${y0} H6 V${cur - 14} H14"/>`);
        cur += 22;
      });
      const grs = E.graficos || [], GWm = Math.min(330, tam().W - 70);
      if (grs.length) { rot.push({ x: 0, y: cur + 6, html: 'Las cifras' + `<i>${grs.length}</i>`, cl: 'grupo', c: LUZ }); cur += 30; grs.forEach(g => { rot.push({ x: 24, y: cur, html: grafico(g, GWm, 136), cl: 'grafico' }); cur += 136 + 80; }); }
      return { pos, lazos: relLazos(pos, 'solo-foco', 'flujoL'), fondo: { svg: svg.join(''), rot }, kmin: 1, kmax: 1, fijos: true, arriba: true };
    };

    // 2. TIEMPO: lo que tiene fecha sobre un eje (comprimido donde no pasa nada); épocas como salas de un museo
    L.tiempo = () => {
      const movil = esMovil(), pos = {}, rot = [], svg = [], lazos = [];
      // lo que solapa con el centro va del lado que dice su papel: «lo que provocó» que empezó antes (1835-1837 frente a 1836), justo después del centro,
      // y lo que lo explica, justo antes; su año dice entonces el tramo entero
      const cI = E.centro && !E.centro.sintetico ? intervalo(E.centro.fecha) : null;
      const tDe = i => { const t = tiempoDe(i.fecha), v = intervalo(i.fecha), r_ = rol(i); if (!cI || !v || i.centro) return [t, false]; if ((r_ === 'despues' || r_ === 'luego') && v[0] < cI[0] && v[1] > cI[0]) return [cI[0] + 1e-4, true]; if (r_ === 'antes' && v[0] >= cI[0] && v[0] < cI[1]) return [cI[0] - 1e-4, false]; return [t, false]; };
      const con = visibles().filter(i => tiempoDe(i.fecha) != null && !(i.centro && i.sintetico)).map((i, k) => { const [t, tramo] = tDe(i), N = S.nodos.get(i.id); if (N) N.el.querySelector('.ano').textContent = tramo ? anoTramo(i) : anoCorto(i); return { i, t, k, ano: tramo ? anoTramo(i) : anoCorto(i) }; }).sort((a, b) => a.t - b.t || a.k - b.k);
      const sin = visibles().filter(i => tiempoDe(i.fecha) == null && !i.centro), cSin = E.centro && !E.centro.sintetico && tiempoDe(E.centro.fecha) == null;
      const hueco = d => (d <= 0 ? 0 : 28 + 42 * Math.log10(1 + 12 * d));
      const ep = (E.epocas || []).map(e => ({ n: e.n || e.nombre, t0: tiempoDe(e.desde), t1: tiempoDe(e.hasta), txt: e.txt || '' })).filter(e => e.n && e.t0 != null && e.t1 != null);
      let s = 0;
      if (!movil) {
        // los niveles de rótulos usan el alto que hay: más aire entre niveles cuanto más alta es la banda útil
        const { W: Wt, H: Ht } = tam(), Mt = margenes(), ahT = Ht - Mt.t - Mt.b, awT = Wt - Mt.l - Mt.r;
        // reparte los rótulos en carriles (La niveles arriba y Lb abajo, LH de alto cada uno) y devuelve dónde acaba el eje
        let ocupa0 = { arr: [], aba: [] };
        const empaqueta = (La, Lb, LH, fh = 1) => {
          let s = 0; ocupa0 = { arr: [], aba: [] }; const tope = { arr: La, aba: Lb }, carriles = { arr: [], aba: [] }, tallos = { arr: [], aba: [] }; // fin ocupado de cada carril y último tallo que lo cruza
          con.forEach((o, n) => {
            if (n) s += Math.max(hueco(o.t - con[n - 1].t) * fh, 30);
            const w = wDe(o.i.id) + 18, alto0 = Math.ceil((hDe(o.i.id) + 8) / LH);
            let mejor = null;
            // un tallo no atraviesa rótulos: los carriles de debajo deben quedar libres en su x, y nadie se pone encima de un tallo anterior
            ['arr', 'aba'].forEach(lado => { const MAXL = tope[lado], alto = lim(alto0, 1, MAXL); for (let l = 0; l + alto <= MAXL; l++) { let req = s; for (let q = l; q < l + alto; q++) req = Math.max(req, (carriles[lado][q] ?? -1e9) + w / 2, (tallos[lado][q] ?? -1e9) + w / 2 + 8); for (let q = 0; q < l; q++) req = Math.max(req, (carriles[lado][q] ?? -1e9) + 8); const coste = (req - s) * 10 + l * 30 + (lado === 'aba' ? 4 : 0) + (o.i.centro && lado === 'aba' ? 500 : 0); if (!mejor || coste < mejor.coste) mejor = { lado, l, req, coste, alto }; } });
            s = mejor.req; for (let q = mejor.l; q < mejor.l + mejor.alto; q++) carriles[mejor.lado][q] = s + w / 2; for (let q = 0; q < mejor.l; q++) tallos[mejor.lado][q] = s;
            if (mejor.l === 0) ocupa0[mejor.lado].push([s - w / 2, s + w / 2]);
            pos[o.i.id] = { x: s, y: 0, lado: mejor.lado, desp: 18 + mejor.l * LH, tallo: true };
            o.x = s;
          });
          return s;
        };
        // «Sin fecha»: una balda bajo el eje, en filas de hasta 5 (no una columna que le robe el ancho a la línea)
        const bal = sin.length ? (() => { const colW = Math.max(...sin.map(i => wDe(i.id))) + 44, cols = lim(Math.floor((awT - 40) / colW), 1, 5), rows = Math.ceil(sin.length / cols), rowH = Math.max(...sin.map(i => hDe(i.id))) + 14; return { colW, cols, rows, rowH, h: 30 + rows * rowH }; })() : null;
        // lo que ocupan de verdad los rótulos de la línea (cada uno centrado en su punto), más el centro sin fecha a la entrada
        const ancho = () => { let a = 1e9, b = -1e9; con.forEach(o => { const w = wDe(o.i.id) / 2 + 6; a = Math.min(a, o.x - w); b = Math.max(b, o.x + w); }); if (!con.length) a = b = 0; return Math.max(b - a + 24 + (cSin ? wDe(E.centro.id) + 70 : 0), bal ? bal.cols * bal.colW : 0); };
        const alto = (La, Lb, LH) => (18 + La * LH + 10) + (18 + Lb * LH + 10) + (bal ? 26 + bal.h : 0);
        // de lo más holgado a lo más apretado: el primero que cabe a lo ancho y a lo alto
        const cands = [];
        [80, 66, 56, 48, 44].forEach(LH => [[3, 3], [3, 2], [4, 3], [4, 4], [3, 1], [4, 2], [5, 3], [5, 4], [2, 2], [2, 1], [5, 5]].forEach(([La, Lb]) => { if (bal && Lb > 3) return; cands.push({ La, Lb, LH, h: alto(La, Lb, LH) }); }));
        // si ni así cabe, el tiempo vacío entre fechas se encoge (las fechas siguen en orden y el corte «//» avisa del salto)
        let elegido = null, mejorW = null;
        for (const fh of [1, .75, .55, .4, .28, .18, .1]) {
          for (const c of cands) { if (c.h > ahT) continue; empaqueta(c.La, c.Lb, c.LH, fh); const w_ = ancho(); if (w_ <= awT) { elegido = Object.assign({ fh }, c); break; } if (!mejorW || w_ < mejorW.w) mejorW = Object.assign({ w: w_, fh }, c); }
          if (elegido) break;
        }
        if (!elegido) elegido = mejorW || Object.assign({ fh: .1 }, cands.reduce((a, c) => (c.h < a.h ? c : a), cands[0]));
        const { La, Lb, LH } = elegido; s = empaqueta(La, Lb, LH, elegido.fh);
        const MAXL = Math.max(La, Lb);
        const x0 = (con[0] ? con[0].x : 0) - 60, x1 = s + 60, altoE = 18 + MAXL * LH + 30;
        // salas por épocas
        const xDe = t => { if (!con.length) return 0; if (t <= con[0].t) return con[0].x - 40; for (let n = 1; n < con.length; n++) if (t <= con[n].t) { const a = con[n - 1], b = con[n]; return b.t === a.t ? a.x : a.x + (b.x - a.x) * (t - a.t) / (b.t - a.t); } return con[con.length - 1].x + 40; };
        ep.forEach((e, n) => { const a = xDe(e.t0), b = xDe(e.t1); if (n % 2 === 0) svg.push(`<rect class="sala" x="${a}" y="-3000" width="${Math.max(0, b - a)}" height="6000"/>`); svg.push(`<line class="muro" x1="${a}" y1="-3000" x2="${a}" y2="3000"/>`); rot.push({ x: a, y: 0, dy: -altoE - 26, html: `${esc(e.n)}<small>${esc(e.txt || (anoTxt(e.t0) + '–' + anoTxt(e.t1)))}</small>`, cl: 'epoca' }); });
        svg.push(`<line class="eje" x1="${x0}" y1="0" x2="${x1}" y2="0"/>`);
        // cortes donde se salta mucho tiempo
        con.forEach((o, n) => { if (!n) return; const d = o.t - con[n - 1].t; if (d >= 60) { const mx = (o.x + con[n - 1].x) / 2; svg.push(`<line class="corte" x1="${mx - 7}" y1="7" x2="${mx - 1}" y2="-7"/><line class="corte" x1="${mx + 1}" y1="7" x2="${mx + 7}" y2="-7"/><rect x="${mx - 4}" y="-1.5" width="4" height="3" fill="#0B0D12"/>`); const libre = l => !ocupa0[l].some(([a, b]) => mx > a - 36 && mx < b + 36); const html = d >= 1e6 ? fmtNum(d / 1e6) + ' Ma' : Math.round(d) + ' años'; if (libre('aba')) rot.push({ x: mx, y: 8, html, cl: 'ano' }); else if (libre('arr')) rot.push({ x: mx, y: -30, html, cl: 'ano' }); } });
        if (cSin) pos[E.centro.id] = { x: x0 - 30, y: 0, lado: 'izq' }; // la pregunta, a la entrada de la línea
        if (bal) {
          const anchoB = Math.min(bal.cols, sin.length) * bal.colW, cL = cSin ? x0 - 50 - wDe(E.centro.id) : x0 + 20, cR = Math.max(x1, cL + anchoB), bx0 = Math.max(cL, Math.min((x0 + x1) / 2 - anchoB / 2, cR - anchoB)), yb = Math.max(18 + Lb * LH + 10 + 26 + 18, ...con.filter(o => pos[o.i.id] && pos[o.i.id].lado === 'aba').map(o => pos[o.i.id].desp + 14 + hDe(o.i.id) + 48)); // la balda, por debajo del rótulo más bajo (el del centro es más grande que su carril)
          sin.forEach((i, k) => { const c = k % bal.cols, r = Math.floor(k / bal.cols); pos[i.id] = { x: bx0 + c * bal.colW, y: yb + r * bal.rowH, lado: 'der', balda: true }; });
          svg.push(`<line class="eje sinfecha" x1="${bx0 - 10}" y1="${yb - 20}" x2="${bx0 + anchoB - 30}" y2="${yb - 20}"/>`);
          rot.push({ x: bx0 - 10, y: yb - 20, dy: -18, html: 'Sin fecha', cl: 'balda' });
        }
      } else { // vertical: el tiempo baja
        let y = 0, prevT = null, prevH = 0, epA = -1;
        con.forEach((o, n) => {
          const e = ep.findIndex(z => o.t >= z.t0 && o.t <= z.t1);
          if (n) y += Math.max(hueco(o.t - prevT) * .6, prevH + 16);
          if (e !== epA && e >= 0) { if (n) y += 34; rot.push({ x: -4, y: y - 38, html: `${esc(ep[e].n)}<small>${esc(ep[e].txt || (anoTxt(ep[e].t0) + '–' + anoTxt(ep[e].t1)))}</small>`, cl: 'epoca' }); svg.push(`<line class="muro" x1="-60" y1="${y - 46}" x2="320" y2="${y - 46}"/>`); epA = e; }
          if (n && o.t - prevT >= 60) svg.push(`<line class="corte" x1="-7" y1="${y - 22}" x2="7" y2="${y - 28}"/><line class="corte" x1="-7" y1="${y - 18}" x2="7" y2="${y - 24}"/>`);
          pos[o.i.id] = { x: 0, y, lado: 'der' }; prevT = o.t; prevH = hDe(o.i.id); o.x = 0;
        });
        svg.push(`<line class="eje" x1="0" y1="-30" x2="0" y2="${y + 40}"/>`);
        if (cSin) pos[E.centro.id] = { x: 0, y: -60 - hDe(E.centro.id), lado: 'der' };
        if (sin.length) { y += 100; rot.push({ x: 0, y: y - 30, html: 'Sin fecha', cl: 'balda' }); sin.forEach(i => { pos[i.id] = { x: 0, y, lado: 'der', balda: true }; y += hDe(i.id) + 16; }); }
      }
      // en el móvil, los años van a la izquierda del eje: el encuadre los cuenta (no se pegan al borde)
      const anoW = movil ? Math.max(0, ...con.filter(o => !o.i.centro && pos[o.i.id] && !pos[o.i.id].balda).map(o => o.ano.length)) * 7.4 + 22 : 0;
      return { pos, lazos: lazos.concat(relLazos(pos, 'solo-foco', 'arco')), fondo: { svg: svg.join(''), rot }, kmin: movil ? .9 : 1, kmax: 1, fijos: true, enfoque: pos[E.centro.id], medioY: movil ? null : 0, arriba: movil, caja: movil && anoW > 22 ? [-anoW, 0, 0, 1] : null };
    };

    // 3. CAUSA Y EFECTO: columnas de lo que explica → el hecho → lo que provocó → lo que vino después
    L.causa = tope => {
      const movil = esMovil(), c = E.centro, pos = {}, rot = [], svg = [], lazos = [];
      // Se lee como una cadena: lo que lo explica → lo que pasó → el centro → lo que provocó → lo que sigue abierto.
      const capa = {}, base = { antes: -1, postura: -1, despues: 1, luego: 2 };
      const vis = visibles().filter(i => !(i.centro && i.sintetico)), enVis = new Set(vis.map(i => i.id));
      const causales = E.relaciones.filter(r => CAUSAL.has(r.tipo) && enVis.has(r.a) && enVis.has(r.b));
      const tieneCausal = id => causales.some(r => r.a === id || r.b === id);
      // los matices («de qué depende») y lo abierto que toca una idea de la cadena cuelgan de ella, en su columna
      const cuelga = {}, colgados = {};
      const matiz = i => !i.centro && !tieneCausal(i.id) && (i.papel === 'depende' || rol(i) === 'abierto');
      vis.forEach(i => {
        if (!matiz(i)) return;
        const r = E.relaciones.find(r => (r.a === i.id || r.b === i.id) && enVis.has(r.a === i.id ? r.b : r.a)), o = r && porId(r.a === i.id ? r.b : r.a);
        if (o && !o.centro && !matiz(o) && base[rol(o)] != null) { cuelga[i.id] = o.id; (colgados[o.id] = colgados[o.id] || []).push(i); }
      });
      // lo que cambió de lado por su fecha y no se une con nada, al margen (no se inventa una flecha)
      const suelta = i => i.giro && !E.relaciones.some(r => (r.a === i.id && enVis.has(r.b)) || (r.b === i.id && enVis.has(r.a)));
      const cadenaIds = new Set(vis.filter(i => !cuelga[i.id] && !suelta(i) && (i.centro || base[rol(i)] != null)).map(i => i.id));
      // aristas para ordenar: las causales y, entre dos hechos con fecha unidos de otro modo, de lo anterior a lo posterior
      const orden = causales.map(r => ({ a: r.a, b: r.b }));
      E.relaciones.forEach(r => {
        if (CAUSAL.has(r.tipo) || !cadenaIds.has(r.a) || !cadenaIds.has(r.b)) return; const A = porId(r.a), B = porId(r.b);
        if (A.centro || B.centro || rol(A) !== 'antes' || rol(B) !== 'antes') return; const ta = tiempoDe(A.fecha), tb = tiempoDe(B.fecha);
        if (ta != null && tb != null && ta !== tb) orden.push(ta < tb ? { a: r.a, b: r.b } : { a: r.b, b: r.a });
      });
      // lo de antes que no lleva a nada, lleva al centro; lo de después que no viene de nada, viene del centro (flechas implícitas)
      const implicitas = [];
      vis.forEach(i => {
        if (!cadenaIds.has(i.id) || i.centro) return; const r_ = rol(i);
        if (r_ === 'antes' && !orden.some(e => e.a === i.id && cadenaIds.has(e.b))) implicitas.push({ a: i.id, b: c.id });
        if ((r_ === 'despues' || r_ === 'luego') && !orden.some(e => e.b === i.id && cadenaIds.has(e.a))) implicitas.push({ a: c.id, b: i.id });
      });
      const aristas = orden.concat(implicitas).filter(e => cadenaIds.has(e.a) && cadenaIds.has(e.b));
      capa[c.id] = 0;
      for (let it = 0; it < 14; it++) aristas.forEach(r => {
        const a = capa[r.a], b = capa[r.b], ra = rol(porId(r.a)), rb = rol(porId(r.b));
        if (b != null && b <= 0 && r.a !== c.id && ra !== 'postura' && (a == null || a > b - 1) && !(base[ra] > 0)) capa[r.a] = Math.max(-5, b - 1);
        if (a != null && a >= 0 && r.b !== c.id && (b == null || b < a + 1) && !(base[rb] < 0)) capa[r.b] = Math.min(5, a + 1);
      });
      vis.forEach(i => { if (!cadenaIds.has(i.id) || i.centro) return; const d = base[rol(i)]; if (capa[i.id] == null) capa[i.id] = d; else if (d > 0) capa[i.id] = Math.max(capa[i.id], d); });
      // mandan las fechas: nada posterior al centro en el lado de «de dónde viene» ni anterior en «lo que provocó»; y dentro de un lado,
      // una columna más alejada del centro nunca tiene algo más cercano en el tiempo que la siguiente (si la cadena y las fechas chocan, mandan las fechas)
      const cI = intervalo(c.fecha), ivDe = {}; vis.forEach(i => { ivDe[i.id] = rol(i) !== 'postura' && rol(i) !== 'abierto' ? intervalo(i.fecha) : null; });
      if (cI) vis.forEach(i => { if (i.centro || capa[i.id] == null || !ivDe[i.id]) return; if (capa[i.id] < 0 && antesDe(cI, ivDe[i.id])) capa[i.id] = 1; else if (capa[i.id] > 0 && antesDe(ivDe[i.id], cI)) capa[i.id] = -1; });
      [-1, 1].forEach(s => {
        const lado = vis.filter(i => !i.centro && capa[i.id] != null && Math.sign(capa[i.id]) === s && rol(i) !== 'postura' && rol(i) !== 'abierto'), fe = lado.filter(i => ivDe[i.id]);
        // a va antes que b si acaba antes de que empiece b, o si empezó un año anterior (Weyler, 1896-1898, antes que el Maine, 1898); los tramos de más de 30 años solo por lo primero
        const previo = (A, B) => antesDe(A, B) || (A[1] - A[0] <= 30 && B[1] - B[0] <= 30 && Math.floor(A[0]) < Math.floor(B[0]));
        const pares = []; fe.forEach(a => fe.forEach(b => { if (a !== b && previo(ivDe[a.id], ivDe[b.id])) pares.push([a.id, b.id]); }));
        const D = {}; lado.forEach(i => { D[i.id] = Math.abs(capa[i.id]); });
        if (pares.some(([a, b]) => capa[a] > capa[b])) {
        const enLado = new Set(lado.map(i => i.id)); lado.forEach(i => { D[i.id] = s > 0 ? Math.max(1, base[rol(i)] || 1) : 1; });
        const ar = aristas.filter(e => enLado.has(e.a) && enLado.has(e.b) && !(ivDe[e.a] && ivDe[e.b] && previo(ivDe[e.b], ivDe[e.a]))); // las causales que no van contra las fechas
        const sube = (id, v) => { v = Math.min(v, 12); if (D[id] < v) { D[id] = v; return true; } return false; };
        for (let it = 0; it < lado.length * 2 + 4; it++) { let mueve = false; ar.forEach(e => { mueve = (s < 0 ? sube(e.a, D[e.b] + 1) : sube(e.b, D[e.a] + 1)) || mueve; }); pares.forEach(([a, b]) => { mueve = (s < 0 ? sube(a, D[b]) : sube(b, D[a])) || mueve; }); if (!mueve) break; }
        for (let it = 0; it < 80; it++) { let mueve = false; pares.forEach(([a, b]) => { mueve = (s < 0 ? sube(a, D[b]) : sube(b, D[a])) || mueve; }); if (!mueve) break; } // al final, solo las fechas
        }
        // si no caben de ancho, se juntan columnas vecinas (sin romper el orden): en el escritorio se prueba con menos hasta que caben
        const vs = [...new Set(Object.values(D))].sort((a, b) => a - b), K = Math.min((tope && tope[s]) || (movil ? 5 : 4), s < 0 ? 4 : 5); // antes, como mucho cuatro: cada una con su nombre
        if (vs.length > K) lado.forEach(i => { capa[i.id] = s * Math.ceil((vs.indexOf(D[i.id]) + 1) * K / vs.length); });
        else lado.forEach(i => { capa[i.id] = s * (vs.indexOf(D[i.id]) + 1); });
      });
      // las posturas (las explicaciones) van delante de lo que pasó: explican los hechos que llevan al centro
      const hechosAntes = vis.filter(i => cadenaIds.has(i.id) && !i.centro && rol(i) === 'antes').map(i => capa[i.id]);
      const minH = hechosAntes.length ? Math.min(...hechosAntes) : 0;
      vis.forEach(i => { if (cadenaIds.has(i.id) && rol(i) === 'postura') { const sale = orden.filter(e => e.a === i.id && capa[e.b] != null).map(e => capa[e.b] - 1); capa[i.id] = Math.min(minH - 1, ...sale, -1); } });
      // lo que sigue abierto (sin idea de la que colgar), al final: el centro lo deja abierto
      const maxC = Math.max(0, ...vis.filter(i => capa[i.id] != null).map(i => capa[i.id]));
      const abiertos = vis.filter(i => !cuelga[i.id] && !i.centro && capa[i.id] == null && rol(i) === 'abierto' && !tieneCausal(i.id));
      abiertos.forEach(i => { capa[i.id] = tope && tope.ab && maxC > 0 ? maxC : maxC + 1; implicitas.push({ a: c.id, b: i.id, abierto: true }); });
      const cadena = vis.filter(i => capa[i.id] != null), margen = vis.filter(i => capa[i.id] == null && !cuelga[i.id]);
      let niveles = [...new Set(cadena.map(i => capa[i.id]))].sort((a, b) => a - b), cols = niveles.map(v => cadena.filter(i => capa[i.id] === v));
      // una columna con demasiadas ideas se parte por papel
      for (let n = 0; n < cols.length; n++) {
        const cs = cols[n], v = niveles[n]; if (cs.length <= 7 || !v) continue;
        const g = {}; cs.forEach(i => { (g[i.papel] = g[i.papel] || []).push(i); });
        const ks = Object.keys(g); if (ks.length < 2) continue;
        const k = ks.find(x => rol(porId(g[x][0].id)) === 'postura') || ks.sort((a, b) => g[b].length - g[a].length)[0];
        let cerca = g[k], lejos = cs.filter(i => !cerca.includes(i));
        // si partir por papel deja fuera algo más cercano en el tiempo que lo de dentro, se parte por fechas
        if (lejos.some(a => cerca.some(b => (v < 0 ? antesDe(ivDe[b.id], ivDe[a.id]) : antesDe(ivDe[a.id], ivDe[b.id]))))) {
          const fe = cs.filter(i => ivDe[i.id]).sort((a, b) => ivDe[a.id][0] - ivDe[b.id][0]), sin = cs.filter(i => !ivDe[i.id]), m = Math.ceil(fe.length / 2);
          if (v < 0) { lejos = fe.slice(0, m); cerca = fe.slice(m).concat(sin); } else { cerca = fe.slice(0, m).concat(sin); lejos = fe.slice(m); }
          if (!lejos.length || !cerca.length) continue;
        }
        if (v < 0) { cols.splice(n, 1, lejos, cerca); niveles.splice(n, 1, v - .5, v); } else { cols.splice(n, 1, cerca, lejos); niveles.splice(n, 1, v, v + .5); }
        n++;
      }
      const n0 = Math.max(0, niveles.indexOf(0));
      // orden dentro de cada columna: hechos por fecha; después, baricentro de sus vecinos (menos cruces)
      const vecinos = aristas.concat(implicitas);
      const yi = {}; cols.forEach(cs => { cs.sort((a, b) => (tiempoDe(a.fecha) ?? 1e12) - (tiempoDe(b.fecha) ?? 1e12)); cs.forEach((i, n) => { yi[i.id] = n - cs.length / 2; }); });
      for (let pase = 0; pase < 4; pase++) cols.forEach(cs => { cs.forEach(i => { const v = vecinos.filter(r => (r.a === i.id || r.b === i.id) && r.a !== c.id && r.b !== c.id).map(r => yi[r.a === i.id ? r.b : r.a]).filter(x => x != null); i._b = v.length ? v.reduce((a, b) => a + b, 0) / v.length : yi[i.id]; }); cs.sort((a, b) => a._b - b._b); cs.forEach((i, n) => { yi[i.id] = n - cs.length / 2; }); });
      // y lo que tiene fecha, de arriba abajo en orden (los huecos que deja el baricentro se rellenan por fecha; lo que no tiene fecha se queda donde cae);
      // un tramo de años cuenta por su mitad («Siete ponentes», 1977-1978, no va antes que Atocha, enero de 1977)
      cols.forEach(cs => { const k = cs.map((i, n) => (ivDe[i.id] ? n : -1)).filter(n => n >= 0), cl = i => { const [x, y] = ivDe[i.id]; return y - x > 1.01 ? (x + y) / 2 : x; }, fe = k.map(n => cs[n]).sort((a, b) => cl(a) - cl(b) || ivDe[a.id][1] - ivDe[b.id][1]); k.forEach((n, j) => { cs[n] = fe[j]; }); });
      cols.forEach(cs => { const ab = cs.filter(i => rol(i) === 'abierto'); if (ab.length && ab.length < cs.length) { const resto = cs.filter(i => rol(i) !== 'abierto'); cs.length = 0; cs.push(...resto, ...ab); } }); // lo abierto, al pie de su columna
      const pregunta = /\?\s*$/.test(c.titulo);
      // cabeceras por nivel, nunca repetidas (se eligen del centro hacia fuera): el nombre dice a qué distancia del hecho está la columna
      // las de antes dicen el orden sin dudas (causa directa, causa de la causa… y el origen, lo más lejano) y llevan los años que cubren
      const DESP_N = ['Lo que provocó', 'Lo que vino después', 'Y más tarde', 'A la larga', 'Lo último'];
      // de lo más cercano a lo más lejano: causa directa, causa de la causa… y la última, el origen. Entre el origen y la causa de la causa,
      // nombres que se leen bien en los dos sentidos (en el móvil se leen de arriba abajo, desde el origen): primeros pasos, el camino
      const antesN = (k, G) => (G === 1 ? 'De dónde viene' : k === 0 ? 'Causa directa' : k === 1 ? 'Causa de la causa' : k === G - 1 ? 'El origen' : k === G - 2 ? 'Primeros pasos' : 'El camino');
      const todas = (cs, r_) => cs.every(i => rol(i) === r_), hayPost = cols.some(cs => todas(cs, 'postura'));
      const cabezas = cols.map(() => ''), usadas = new Set(), especial = {};
      cols.forEach((cs, n) => { const d = n - n0; especial[n] = !d ? (pregunta ? 'La pregunta' : 'El hecho') : todas(cs, 'postura') ? 'Las explicaciones' : d > 0 && todas(cs, 'abierto') ? 'Lo que sigue abierto' : d === -1 && pregunta && hayPost && todas(cs, 'antes') ? 'Lo que pasó' : ''; });
      const genericas = s => cols.map((_, n) => n).filter(n => Math.sign(n - n0) === s && !especial[n]), gA = genericas(-1).reverse(), gD = genericas(1);
      cols.map((_, n) => n).sort((x, y) => Math.abs(x - n0) - Math.abs(y - n0) || x - y).forEach(n => {
        const d = n - n0, k = d < 0 ? gA.indexOf(n) : gD.indexOf(n);
        const cand = especial[n] ? [especial[n]] : d < 0 ? [antesN(k, gA.length)] : (todas(cols[n], 'luego') ? ['Lo que vino después'] : []).concat(DESP_N.slice(Math.min(k, DESP_N.length - 1)), DESP_N);
        cabezas[n] = cand.find(h => h && !usadas.has(h)) || (d < 0 ? 'Antes' : 'Después') + ' (' + Math.abs(d) + ')';
        usadas.add(cabezas[n]);
      });
      // los años que cubre cada columna de la cadena (sin las explicaciones ni lo abierto): el orden se lee aunque las ideas no lleven fecha
      const anosCol = cols.map((cs, n) => { if (n === n0 || especial[n] === 'Las explicaciones' || especial[n] === 'Lo que sigue abierto') return ''; let xs = cs.map(i => ivDe[i.id]).filter(Boolean); if (!xs.length) return ''; if (xs.some(x => x[1] - x[0] <= 30)) xs = xs.filter(x => x[1] - x[0] <= 30); const a = Math.min(...xs.map(x => x[0])), b = Math.max(...xs.map(x => x[1])) - 1e-6; const A = anoTxt(a), B = anoTxt(b); return A === B ? A : A + '–' + B; });
      const cabezaHtml = n => esc(cabezas[n]) + (anosCol[n] ? `<small>${esc(anosCol[n])}</small>` : '');
      const colDe = {}; cols.forEach((cs, n) => cs.forEach(i => { colDe[i.id] = n; }));
      const salto = (a_, b_) => colDe[a_] != null && colDe[b_] != null && Math.abs(colDe[b_] - colDe[a_]) >= 2;
      const hayLargos = aristas.concat(implicitas).some(e => salto(e.a, e.b));
      // con muchas ideas, modo breve: sin fechas bajo el nombre y rótulos más estrechos (todo cabe en la pantalla)
      S.nodos.forEach(N => { if (N.i.centro) return; if (N.el.classList.contains('breve')) { N.el.classList.remove('breve'); mide(N); } });
      const altoI = i => hDe(i.id) + (colgados[i.id] || []).reduce((t, s) => t + hDe(s.id) + 12, 0);
      const ponColgados = (i, x, y) => { let yy = y + hDe(i.id) + 12; (colgados[i.id] || []).forEach(s => { pos[s.id] = { x: x + 22, y: yy, lado: 'der', cuelga: true }; svg.push(`<path class="cuelga" d="M${x},${y + 8}V${yy}H${x + 16}" style="stroke:${COLOR[s.papel] || HUESO}"/>`); yy += hDe(s.id) + 12; }); };
      let carril = null, caja = null, xCol = () => 0, codoX = () => null;
      if (!movil) {
        // área útil estricta: las columnas se reparten el ancho (y nunca menos de lo que mide su rótulo más ancho y un hueco para la flecha);
        // el hueco entre ideas se estrecha hasta que cabeceras, cadena y lo que queda al margen caben de alto
        const { W, H } = tam(), M = margenes(), aw = W - M.l - M.r - 12, ah = H - M.t - M.b - 8;
        const wMax = cs => Math.max(90, ...cs.map(i => Math.max(wDe(i.id), ...(colgados[i.id] || []).map(s => wDe(s.id) + 22))));
        const anchos = cols.map((cs, n) => Math.max(13 + wMax(cs), cajaRot({ x: 0, y: 0, dx: -8, html: cabezaHtml(n), cl: 'cabeza izq' }, 1)[2] + 4)), suma = anchos.reduce((t, w) => t + w, 0);
        if (false) { // ya no se juntan columnas para caber: el lienzo se recorre
          const nA = new Set(cadena.filter(i => capa[i.id] < 0 && rol(i) !== 'postura').map(i => capa[i.id])).size, nD = new Set(cadena.filter(i => capa[i.id] > 0 && rol(i) !== 'abierto').map(i => capa[i.id])).size;
          const t = { '-1': (tope && tope[-1]) || nA, 1: (tope && tope[1]) || nD, ab: !!(tope && tope.ab) };
          // primero, lo que sigue abierto deja de tener columna propia (va al pie de la última); luego, una columna menos donde haya más
          if (!t.ab && abiertos.length && maxC > 0) { t.ab = true; return L.causa(t); }
          if (nA > 1 && nA >= nD) { t[-1] = nA - 1; return L.causa(t); } if (nD > 1) { t[1] = nD - 1; return L.causa(t); }
        }
        const gapX = cols.length > 1 ? 96 : 0, X = [0];
        for (let n = 1; n < cols.length; n++) X.push(X[n - 1] + anchos[n - 1] + gapX);
        xCol = n => X[n] - X[n0]; codoX = n => (n != null && n >= 0 && n < cols.length - 1 ? xCol(n) + anchos[n] + gapX / 2 : null);
        const anchoM = Math.max(aw, (X.length ? X[X.length - 1] + anchos[anchos.length - 1] - X[0] : aw)); const filasM = []; { let x = 0, fila = []; margen.forEach(i => { const w = wDe(i.id) + 48; if (x + w > anchoM && fila.length) { filasM.push(fila); fila = []; x = 0; } fila.push([i, x, w]); x += w; }); if (fila.length) filasM.push(fila); }
        const altoFila = f => Math.max(...f.map(([i]) => hDe(i.id))) + 6 + 5 + 22;
        const altoM = margen.length ? 56 + filasM.reduce((t, f) => t + altoFila(f), 0) - 16 : 0;
        const altoC = (cs, g) => cs.reduce((t, i) => t + altoI(i) + g, 0) - g;
        const conAnos = anosCol.some(Boolean), cabeH = 40 + (conAnos ? 15 : 0) + (hayLargos ? 24 : 0);
        const g = 30;
        const maxA = Math.max(...cols.map(cs => altoC(cs, g)), 40);
        cols.forEach((cs, n) => { const x = xCol(n); let y = -altoC(cs, g) / 2 + 9; cs.forEach(i => { pos[i.id] = { x, y, lado: 'der', pista: n === n0 ? '' : cabezas[n] }; ponColgados(i, x, y); y += altoI(i) + g; }); });
        const top = -maxA / 2 - 12, yCab = top - 26 - (conAnos ? 15 : 0);
        cols.forEach((cs, n) => { const x = xCol(n), v = niveles[n]; rot.push({ x, dx: -8, y: yCab, html: cabezaHtml(n), cl: 'cabeza izq', c: v === 0 ? HUESO : COLOR[cs[0].papel] }); if (n) { const xm = xCol(n) - gapX / 2; svg.push(`<line class="columna" x1="${xm}" y1="${top - 10}" x2="${xm}" y2="${maxA / 2 + 10}"/>`); } });
        if (hayLargos) carril = yCab - 24;
        const fin = xCol(cols.length - 1) + anchos[cols.length - 1];
        caja = [xCol(0) - 12, carril != null ? carril - 6 : yCab, fin, maxA / 2];
        // lo que queda al margen, en filas bajo el pie real de la cadena (el rótulo más bajo), nunca encima de ella
        if (margen.length) {
          const pie = Math.max(...cadena.map(i => pos[i.id].y - 9 + altoI(i))), xa = xCol(0) - 6; let y = pie + 56;
          rot.push({ x: xa, y: y - 34, html: 'Al margen · ' + esc([...new Set(margen.map(i => rotulo(i.papel)))].join(' · ')), cl: 'balda' });
          filasM.forEach(f => { f.forEach(([i, x, w]) => { pos[i.id] = { x: xa + x + (w - 48) / 2, y, lado: 'aba', balda: true }; }); y += altoFila(f); });
        }
      } else {
        // en el móvil, de arriba abajo: cada columna es un tramo; las flechas van por la izquierda, los rótulos a la derecha
        let y = 0;
        cols.forEach((cs, n) => {
          const v = niveles[n]; rot.push({ x: 0, dx: -6, y, html: cabezaHtml(n), cl: 'cabeza izq', c: v === 0 ? HUESO : COLOR[cs[0].papel] }); y += 34 + (anosCol[n] ? 15 : 0);
          cs.forEach(i => { pos[i.id] = { x: 0, y: y + 9, lado: 'der', pista: n === n0 ? '' : cabezas[n] }; ponColgados(i, 0, y + 9); y += altoI(i) + 24; });
          y += 22;
        });
        if (margen.length) { y += 20; rot.push({ x: 0, dx: -6, y, html: 'Al margen', cl: 'balda' }); y += 34; margen.forEach(i => { pos[i.id] = { x: 0, y: y + 9, lado: 'der', balda: true }; y += hDe(i.id) + 24; }); }
      }
      // un salto de más de una columna: en el escritorio, por un carril sobre las cabeceras, tenue y encendido con el foco; en el móvil, solo con el foco
      const flujo = (a, b, cl, rel, col_) => { const sl = salto(a, b); lazos.push({ clave: a + '>' + b, a, b, forma: movil ? 'flujoL' : 'flujo', cl: cl + (sl ? (movil ? ' solo-foco' : ' salto') : ''), c: col_, flecha: true, rel, trasEt: !movil, rodea: sl && !movil ? carril : null, cx: movil ? null : codoX(colDe[a]), cxA: movil || !sl ? null : codoX(colDe[a]), cxB: movil || !sl || colDe[b] == null ? null : codoX(colDe[b] - 1) }); };
      // una causa que va hacia atrás (de una columna a otra más lejana del centro) no se dibuja como flecha de la cadena: cruzaría su propio rótulo
      // («Hasta la última peseta» → «Perder antes que caer» tachaba la explicación); sale al tocar la idea, como las demás relaciones
      causales.forEach(r => { if (pos[r.a] && pos[r.b] && !pos[r.a].balda && !pos[r.b].balda && !pos[r.a].cuelga && !pos[r.b].cuelga && (movil || !(colDe[r.a] > colDe[r.b]))) flujo(r.a, r.b, 'flujo' + (r.mia ? ' mia' : ''), r, COLOR[(porId(r.a) || {}).papel] || HUESO); });
      // las implícitas: más tenues; en el escritorio, las de una columna lejana las recoge la llave
      implicitas.forEach(e => {
        if (!pos[e.a] || !pos[e.b] || lazos.some(l => l.a === e.a && l.b === e.b)) return; const A = porId(e.a);
        const col_ = e.a === c.id ? (COLOR[(porId(e.b) || {}).papel] || HUESO) : (COLOR[A.papel] || HUESO);
        flujo(e.a, e.b, 'flujo implicito' + (e.abierto ? ' abre' : ''), { a: e.a, b: e.b, tipo: e.a === c.id ? (e.abierto ? 'despues' : 'provoca') : 'explica', tipoTxt: '', porque: '' }, col_);
      });
      // los hechos ordenados por fecha que no se unen por una causa: un trazo fino de lo anterior a lo posterior
      orden.forEach(e => { if (causales.some(r => r.a === e.a && r.b === e.b) || !pos[e.a] || !pos[e.b] || lazos.some(l => l.a === e.a && l.b === e.b)) return; const r = E.relaciones.find(r => (r.a === e.a && r.b === e.b) || (r.a === e.b && r.b === e.a)); flujo(e.a, e.b, 'flujo implicito', r, COLOR[(porId(e.a) || {}).papel] || HUESO); });
      vis.forEach(i => { delete i._b; });
      return { pos, lazos: lazos.concat(relLazos(pos, 'solo-foco', movil ? 'flujoL' : 'arco', r => !lazos.some(l => (l.a === r.a && l.b === r.b) || (l.a === r.b && l.b === r.a)) && !(cuelga[r.a] === r.b || cuelga[r.b] === r.a))), fondo: { svg: svg.join(''), rot }, kmin: movil ? .9 : .8, kmax: 1, fijos: true, arriba: movil, caja };
    };
    function N_R(i) { return i.centro ? 9 : 6; }

    // 4. MAPA: lo que tiene lugar, sobre un contorno propio; los días de un viaje, como rutas
    L.mapa = () => {
      const movil = esMovil(), pos = {}, rot = [], svg = [], lazos = [];
      const con = visibles().filter(i => i.lugar && isFinite(i.lugar.lat) && isFinite(i.lugar.lon)), sin = visibles().filter(i => !con.includes(i) && !(i.centro && i.sintetico));
      if (!con.length) return L.ideas();
      const rad = Math.PI / 180, merc = (lat, lon) => [lon * rad, -Math.log(Math.tan(Math.PI / 4 + lim(lat, -85, 85) * rad / 2))];
      const ps = con.map(i => merc(i.lugar.lat, i.lugar.lon)), xs = ps.map(p => p[0]), ys = ps.map(p => p[1]);
      let x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
      const span = Math.max(x1 - x0, y1 - y0, .004); const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
      const Wn = movil ? 300 : 960, Hn = movil ? 520 : 540, R = Math.min(Wn / Math.max(x1 - x0, span * .5), Hn / Math.max(y1 - y0, span * .5));
      const P = (lat, lon) => { const m = merc(lat, lon); return [(m[0] - cx) * R, (m[1] - cy) * R]; };
      // lugares que caen en el mismo sitio: un corro alrededor del punto, en píxeles de pantalla
      const sitios = [];
      con.forEach(i => { const [x, y] = P(i.lugar.lat, i.lugar.lon); let s = sitios.find(z => Math.hypot(z.x - x, z.y - y) < 14); if (!s) { s = { x, y, xs: [], n: i.lugar.n }; sitios.push(s); } s.xs.push(i); });
      // en el móvil no caben corros: de un sitio con muchas ideas queda un punto en el mapa y las demás van a una lista con su nombre, debajo
      const racimos = [];
      if (movil) sitios.forEach(s => { if (s.xs.length < 3) return; s.xs.sort((a, b) => (b.centro ? 1 : 0) - (a.centro ? 1 : 0) || grado(b.id) - grado(a.id)); racimos.push({ n: (s.n || 'Aquí').split(',')[0], xs: s.xs.splice(1) }); });
      sitios.forEach(s => {
        const n = s.xs.length; s.xs.sort((a, b) => (b.centro ? 1 : 0) - (a.centro ? 1 : 0));
        // en corro: ninguna idea arriba del todo y cada rótulo hacia fuera (el sitio ya va en la línea de datos de cada idea) (a la izquierda las de la izquierda)
        const rr = movil ? 15 + n * 3.2 : n <= 2 ? 22 : 12 * n;
        s.xs.forEach((i, k) => { const p = { x: s.x, y: s.y, lado: 'der' }; if (n > 1) { const a = -Math.PI / 2 + (k + (movil ? 0 : .5)) * 2 * Math.PI / n; p.ox = Math.cos(a) * rr; p.oy = Math.sin(a) * rr; if (!movil && Math.cos(a) < -.1) p.lado = 'izq'; } pos[i.id] = p; });
      });
      // el contorno: solo lo que cae cerca
      const vx0 = (x0 - cx - span * 1.5) * R, vx1 = (x1 - cx + span * 1.5) * R, vy0 = (y0 - cy - span * 1.5) * R, vy1 = (y1 - cy + span * 1.5) * R;
      if (MUNDO && MUNDO.length) {
        let d = '';
        MUNDO.forEach(pol => { const ring = pol[0]; let bx0 = 1e9, bx1 = -1e9, by0 = 1e9, by1 = -1e9; const pts = ring.map(([lo, la]) => { const p = P(la, lo); bx0 = Math.min(bx0, p[0]); bx1 = Math.max(bx1, p[0]); by0 = Math.min(by0, p[1]); by1 = Math.max(by1, p[1]); return p; }); if (bx1 < vx0 || bx0 > vx1 || by1 < vy0 || by0 > vy1) return; pol.forEach(r => { let prev = null; r.forEach(([lo, la], k) => { const p = P(la, lo); d += (k === 0 || (prev != null && Math.abs(lo - prev) > 180) ? 'M' : 'L') + p[0].toFixed(1) + ',' + p[1].toFixed(1); prev = lo; }); d += 'Z'; }); });
        svg.push(`<path class="tierra" d="${d}"/>`);
      } else cargaMundo(op.mundo).then(() => { if (S.forma === 'mapa') aplica('mapa', { sinCamara: true, rapido: true }); });
      // retícula
      const grados = span / rad, paso = grados > 60 ? 20 : grados > 25 ? 10 : grados > 8 ? 5 : grados > 2 ? 1 : grados > .3 ? .1 : .02;
      const lat0 = -Math.atan(Math.sinh(-cy)) / rad, lon0 = cx / rad, rango = grados * 1.6 + paso;
      let dr = '';
      for (let lo = Math.floor((lon0 - rango) / paso) * paso; lo <= lon0 + rango; lo += paso) { const a = P(lat0 - rango, lo), b = P(lat0 + rango, lo); dr += `M${a[0].toFixed(1)},${a[1].toFixed(1)}L${b[0].toFixed(1)},${b[1].toFixed(1)}`; }
      for (let la = Math.floor((lat0 - rango) / paso) * paso; la <= lat0 + rango; la += paso) { const a = P(la, lon0 - rango), b = P(la, lon0 + rango); dr += `M${a[0].toFixed(1)},${a[1].toFixed(1)}L${b[0].toFixed(1)},${b[1].toFixed(1)}`; }
      svg.unshift(`<path class="reticula" d="${dr}"/>`);
      // escala: metros por unidad del mundo (la barra se pinta en pantalla y sigue al zoom)
      const mU = 6371000 * Math.cos(lat0 * rad) / R;
      // los días: rutas de colores, en orden
      const dias = [...new Set(con.filter(i => i.dia != null).map(i => i.dia))].sort((a, b) => a - b);
      dias.forEach((d, n) => {
        const xs_ = con.filter(i => i.dia === d && pos[i.id]), col = PALETA[[0, 2, 1, 3, 4][n % 5]];
        for (let k = 1; k < xs_.length; k++) lazos.push({ clave: 'd' + d + ':' + xs_[k - 1].id + '>' + xs_[k].id, a: xs_[k - 1].id, b: xs_[k].id, forma: 'recta', cl: 'ruta', c: col });
        if (!xs_.length) return; const p0 = pos[xs_[0].id]; rot.push({ x: p0.x, y: p0.y, html: 'Día ' + d, cl: 'dia', c: col, dy: -22 });
        xs_.forEach(i => { pos[i.id].c = col; });
      });
      const sinDias = !dias.length;
      lazos.push(...relLazos(pos, 'tenue', 'arco', r => !(dias.length && r.tipo === 'ruta')).map(l => (sinDias && l.rel.tipo === 'ruta' ? Object.assign(l, { forma: 'recta', cl: 'ruta' }) : l)));
      if (sin.length || racimos.length) { // a un lado del mapa (abajo en el móvil), a distancia fija en pantalla: no se mete en el mapa al alejar
        const vs = Object.values(pos), ax = movil ? Math.min(...vs.map(p => p.x)) : Math.max(...vs.map(p => p.x)), ay = movil ? Math.max(...vs.map(p => p.y)) : Math.min(...vs.map(p => p.y));
        const hBajo = Math.max(34, ...con.filter(i => pos[i.id] && Math.abs(pos[i.id].y - ay) < 30).map(i => hDe(i.id) + (pos[i.id].oy || 0)));
        let ox = movil ? 0 : 190, oy = movil ? hBajo + 56 : 0;
        racimos.forEach(r => { rot.push({ x: ax, y: ay, dx: ox, dy: oy - 30, html: 'En ' + esc(r.n), cl: 'balda' }); r.xs.forEach(i => { pos[i.id] = { x: ax, y: ay, ox, oy, lado: 'der', balda: true, c: pos[i.id] && pos[i.id].c }; oy += hDe(i.id) + 16; }); oy += 44; });
        const c = sin.find(i => i.centro); if (c) { pos[c.id] = { x: ax, y: ay, ox, oy, lado: 'der' }; oy += hDe(c.id) + 60; } // la pregunta no tiene lugar: encabeza la balda
        if (sin.length > (c ? 1 : 0)) rot.push({ x: ax, y: ay, dx: ox, dy: oy - 30, html: 'Sin lugar', cl: 'balda' });
        // en el escritorio, en columnas que no pasan del alto útil (nunca por debajo de la fila de mando)
        const { H } = tam(), M = margenes(), tope = H - M.t - M.b - 40, oy0 = oy; let wCol = 0;
        sin.forEach(i => { if (i === c) return; if (!movil && oy > oy0 && oy + hDe(i.id) > tope) { ox += wCol + 40; oy = oy0; wCol = 0; } pos[i.id] = { x: ax, y: ay, ox, oy, lado: 'der', balda: true }; oy += hDe(i.id) + 16; wCol = Math.max(wCol, wDe(i.id) + 20); });
      }
      E.ideas.forEach(i => { if (i.centro && i.sintetico) pos[i.id] = { fuera: true, x: 0, y: 0 }; });
      return { pos, lazos, fondo: { svg: svg.join(''), rot }, kmin: movil ? .5 : .3, kmax: 1.6, fijos: false, escala: mU, arriba: movil, soloAncho: movil };
    };

    // 5. CONSTELACIÓN: con posturas, un plano con dos ejes y sus polos: cada postura, argumento o experimento donde cae.
    // Las coordenadas pueden venir dadas (idea.eje = [x, y] entre -1 y 1, y hacia arriba; esquema.ejes = {x:[izq, der], y:[abajo, arriba]});
    // si no vienen, se calculan: las dos posturas que se contradicen van a los polos del eje horizontal, las demás arriba y abajo,
    // y cada idea cae cerca de lo que sostiene y lejos de lo que contradice. Sin posturas, el cielo de siempre.
    L.constelacion = () => (E.ejes || visibles().some(i => i.eje || (!i.centro && rol(i) === 'postura')) ? planoEjes() : celeste('constelacion'));
    function planoEjes() {
      const movil = esMovil(), c = E.centro, pos = {}, rot = [], svg = [];
      const { W, H } = tam(), M = margenes();
      // en el móvil, el plano usa el alto que hay (los rótulos miden lo mismo a cualquier zoom: si no cabe, se aleja un poco)
      const Rx = movil ? lim(W / 2 - 70, 100, 150) : lim((W - M.l - M.r) / 2 - 190, 240, 500), Ry = movil ? lim((H - M.t - M.b) / 2 - 46, 150, 250) : lim((H - M.t - M.b) / 2 - 70, 160, 300);
      const xs = visibles().filter(i => !i.centro), co = { [c.id]: [0, 0] };
      xs.forEach(i => { if (i.eje) co[i.id] = [lim(i.eje[0], -1, 1), lim(i.eje[1], -1, 1)]; });
      const libres = xs.filter(i => !co[i.id] && rol(i) === 'postura'); let polos = null;
      if (libres.length) {
        const contra = (a, b) => E.relaciones.some(r => r.tipo === 'contradice' && ((r.a === a.id && r.b === b.id) || (r.a === b.id && r.b === a.id)));
        let par = null; libres.forEach(a => libres.forEach(b => { if (!par && a !== b && contra(a, b)) par = [a, b]; }));
        const orden = par ? par.concat(libres.filter(i => !par.includes(i))) : libres;
        // sin coordenadas: la pareja que choca, en esquinas opuestas; las demás, en las otras dos (la distancia dice el desacuerdo)
        const sitios = orden.length <= 4 ? [[-.82, .64], [.82, -.64], [.82, .64], [-.82, -.64]] : orden.map((_, k) => [Math.cos(Math.PI * .8 + k * 2 * Math.PI / orden.length) * .86, Math.sin(Math.PI * .8 + k * 2 * Math.PI / orden.length) * .8]);
        orden.forEach((i, k) => { co[i.id] = sitios[k]; });
        if (orden.length <= 4) polos = [[orden[0], orden[1]], [orden[2], orden[3]]].filter(x => x[0] && x[1]);
      }
      const resto = xs.filter(i => !co[i.id]), enResto = new Set(resto.map(i => i.id));
      const unida = i => E.relaciones.some(r => (r.a === i.id || r.b === i.id) && r.a !== c.id && r.b !== c.id);
      const vuelta = i => { const a = hash(i.id + 'a') * Math.PI * 2; return [Math.cos(a), Math.sin(a)]; };
      resto.forEach(i => { const v = vuelta(i); co[i.id] = unida(i) ? [0, 0] : rol(i) === 'abierto' ? [(hash(i.id) - .5) * 1.1, -.88] : [v[0] * .42, v[1] * .36]; });
      for (let it = 0; it < 40; it++) resto.forEach(i => {
        if (!unida(i)) return; let sx = 0, sy = 0, sw = 0;
        E.relaciones.forEach(r => { const o = r.a === i.id ? r.b : r.b === i.id ? r.a : null; if (!o || !co[o]) return; const wt = (r.tipo === 'contradice' ? -.55 : 1) * (enResto.has(o) ? .5 : o === c.id ? .3 : 1); sx += co[o][0] * wt; sy += co[o][1] * wt; sw += Math.abs(wt); });
        if (sw) co[i.id] = [lim(sx / sw * .72, -.95, .95), lim(sy / sw * .72, -.95, .95)];
      });
      resto.forEach(i => { if (!unida(i)) return; const v = vuelta(i); co[i.id] = [lim(co[i.id][0] + v[0] * .2, -.95, .95), lim(co[i.id][1] + v[1] * .2, -.95, .95)]; }); // las que caen en el mismo sitio se abren un poco
      // sin pisarse: se separan las cajas de punto y rótulo, con holgura
      const ns = [c].concat(xs).map(i => { const N = S.nodos.get(i.id), b = cajaTodo(Object.assign({}, N, { desp: 0, r: i.centro ? 9 : rol(i) === 'postura' ? 9 : 6 }), 'aba'); const px = movil ? 6 : 12, py = movil ? 4 : 8; return { id: i.id, x: co[i.id][0] * Rx, y: -co[i.id][1] * Ry, caja: [b[0] - px, b[1] - py, b[2] + px, b[3] + py + 2], fijo: !!i.centro }; }); // el área útil ya impide que nada se salga
      // área útil estricta: el plano entero (ideas, polos y flechas) cabe en ella a zoom 1; en el móvil, de ancho (de alto se recorre)
      const aw = W - M.l - M.r, ah = H - M.t - M.b, hx = aw / 2 - 4, hy = movil ? 1e6 : ah / 2 - 4;
      const anchoPolo = t => { const b = cajaRot({ x: 0, y: 0, html: esc(t), cl: 'polo' }, 1); return b[2] - b[0]; }, altoPolo = t => { const b = cajaRot({ x: 0, y: 0, html: esc(t), cl: 'polo arr' }, 1); return b[3] - b[1]; };
      const ex = movil ? Math.min(Rx + 24, hx) : Math.min(Rx + 60, hx - (E.ejes ? Math.max(...E.ejes.x.map(anchoPolo)) + 14 : 8));
      const eyMaxA = hy - (E.ejes ? altoPolo(E.ejes.y[1]) + 12 : 4), eyMaxB = hy - (E.ejes ? altoPolo(E.ejes.y[0]) + 12 : 4);
      const area = [-hx, hx, -eyMaxA, eyMaxB];
      // los rótulos de los polos horizontales (si los hay) son obstáculos fijos: ninguna idea se pone encima;
      // los verticales se ponen después, más allá de la idea más alta y de la más baja
      if (E.ejes) {
        const [xi, xd] = E.ejes.x;
        if (movil) rot.push({ x: -ex, y: 0, dy: -8, html: esc(xi), cl: 'polo arr ini' }, { x: ex, y: 0, dy: -8, html: esc(xd), cl: 'polo arr fin' });
        else rot.push({ x: -ex, y: 0, dx: -12, html: esc(xi), cl: 'polo izq' }, { x: ex, y: 0, dx: 12, html: esc(xd), cl: 'polo' });
        rot.forEach((z, k) => { const b = cajaRot(z, 1); if (b) ns.push({ id: '_polo' + k, x: 0, y: 0, caja: [b[0] - 10, b[1] - 8, b[2] + 10, b[3] + 8], fijo: true }); });
      }
      separa(ns, 800, area);
      coloca(ns, area);
      const reales = ns.filter(n => !n.id.startsWith('_polo'));
      reales.forEach(n => { pos[n.id] = { x: n.x, y: n.y, lado: 'aba' }; });
      const eyA = Math.min(eyMaxA, Math.max(Ry + 40, -Math.min(...reales.map(n => n.y + n.caja[1])) + 14)), eyB = Math.min(eyMaxB, Math.max(Ry + 40, Math.max(...reales.map(n => n.y + n.caja[3])) + 14));
      // las flechas de los ejes solo si tienen nombre (unos ejes sin nombre no dicen nada)
      if (E.ejes) {
        svg.push(`<path class="ejec" d="M${-ex},0H${ex}M0,${-eyA}V${eyB}"/>`, `<path class="ejec punta" d="M${-ex + 7},-5L${-ex},0L${-ex + 7},5M${ex - 7},-5L${ex},0L${ex - 7},5M-5,${-eyA + 7}L0,${-eyA}L5,${-eyA + 7}M-5,${eyB - 7}L0,${eyB}L5,${eyB - 7}"/>`);
        const [ya, yr] = E.ejes.y; rot.push({ x: 0, y: -eyA, dy: -10, html: esc(yr), cl: 'polo arr' }, { x: 0, y: eyB, dy: 10, html: esc(ya), cl: 'polo aba' });
      }
      const caja = E.ejes ? [-ex, -eyA, ex, eyB] : null;
      if (!E.ejes && polos && polos.length) {
        polos.forEach(([a, b]) => { const A = pos[a.id], B = pos[b.id], d = Math.hypot(B.x - A.x, B.y - A.y) || 1, ux = (B.x - A.x) / d, uy = (B.y - A.y) / d; svg.push(`<path class="ejec" d="M${A.x + ux * 16},${A.y + uy * 16}L${B.x - ux * 16},${B.y - uy * 16}"/>`); });
        return { pos, lazos: lazosEjes(c), fondo: { svg: svg.join(''), rot }, kmin: 1, kmax: 1, fijos: false, ejes: true, arriba: movil };
      }
      return { pos, lazos: lazosEjes(c, pos), fondo: { svg: svg.join(''), rot }, kmin: 1, kmax: 1, fijos: false, ejes: true, caja, arriba: movil };
      function lazosEjes() { return E.relaciones.filter(r => pos[r.a] && pos[r.b]).map(r => ({ clave: r.a + '>' + r.b, a: r.a, b: r.b, forma: 'recta', cl: (r.mia ? 'mia' : r.tipo === 'trae' ? 'hilo' : (r.a === c.id || r.b === c.id) ? 'tenue' : '') + (r.tipo === 'contradice' ? ' contradice' : ''), c: r.tipo === 'contradice' ? PALETA[1] : r.tipo === 'trae' ? LUZ : (COLOR[(porId(r.a) || {}).papel] || HUESO), rel: r })); }
    }
    // 6. ACTORES E INTERESES: los actores en corro; lo que se juega cada uno, entre ellos
    L.actores = () => celeste('actores');
    function celeste(forma) {
      const movil = esMovil(), c = E.centro, pos = {}, rot = [], svg = [];
      const Rx = movil ? 112 : (forma === 'actores' ? 400 : 360), Ry = movil ? 270 : (forma === 'actores' ? 230 : 200);
      const xs = visibles().filter(i => !(i.centro && i.sintetico && forma === 'actores'));
      const anillo = xs.filter(i => rol(i) === (forma === 'actores' ? 'actor' : 'postura'));
      const ang = n => (n === 2 ? [Math.PI, 0] : n === 3 ? [-Math.PI / 2 - 2.1, -Math.PI / 2 + 2.1, -Math.PI / 2] : null);
      const pa = {};
      anillo.forEach((i, k) => { const a = (ang(anillo.length) || [])[k] ?? (-Math.PI / 2 + k * 2 * Math.PI / anillo.length + (anillo.length % 2 ? 0 : Math.PI / anillo.length)); pa[i.id] = [Math.cos(a) * Rx, Math.sin(a) * Ry]; });
      const vec = id => E.relaciones.filter(r => r.a === id || r.b === id).map(r => (r.a === id ? r.b : r.a));
      // sin posturas ni actores: cada papel es una constelación en su sector del cielo
      const sector = {};
      if (!anillo.length) {
        const gs = grupos(xs.filter(i => !i.centro)), tot = gs.reduce((t, g) => t + g.xs.length + 1.5, 0); let a0 = -Math.PI;
        gs.forEach(g => { const arco = 2 * Math.PI * (g.xs.length + 1.5) / tot, paso = arco / (g.xs.length + 1.5); g.xs.forEach((i, k) => { const a = a0 + paso * (k + 1.25), rr = 1 + (k % 2 ? .38 : 0); sector[i.id] = [Math.cos(a) * Rx * rr, Math.sin(a) * Ry * rr]; }); a0 += arco; });
      }
      let ka = 0, kb = 0, ko = 0;
      const ns = xs.map(i => {
        const N = S.nodos.get(i.id), lado = 'aba', n = { id: i.id, caja: null, ka: .015, ax: 0, ay: 0 };
        n.caja = (() => { const b = cajaTodo(Object.assign({}, N, { desp: 0 }), lado); return [b[0] - 10, b[1] - 6, b[2] + 10, b[3] + 8]; })();
        const ro = rol(i), unidos = vec(i.id).filter(v => pa[v]);
        if (i.centro) { n.fijo = true; n.x = n.ax = 0; n.y = n.ay = 0; }
        else if (pa[i.id]) { [n.ax, n.ay] = pa[i.id]; n.ka = .35; }
        else if (unidos.length) { const mx = unidos.reduce((s, v) => s + pa[v][0], 0) / unidos.length, my = unidos.reduce((s, v) => s + pa[v][1], 0) / unidos.length; const f = forma === 'actores' && ro === 'interes' ? (unidos.length > 1 ? .45 : .7) : 1.35; n.ax = mx * f; n.ay = my * f; n.ka = .07; }
        else if (ro === 'voz') { n.ax = (ka++ - 1) * 230; n.ay = -Ry - 150; n.ka = .12; }
        else if (ro === 'abierto') { n.ax = (kb++ - 1) * 240; n.ay = Ry + 160; n.ka = .12; }
        else if (ro === 'antes' && forma === 'actores') { n.ax = -Rx - 240; n.ay = (ko++ - 1) * 90; n.ka = .12; }
        else if (sector[i.id]) { [n.ax, n.ay] = sector[i.id]; n.ka = .2; }
        else { n.ax = (hash(i.id) - .5) * Rx; n.ay = (hash(i.id + 'b') - .5) * Ry; n.ka = .02; }
        if (movil && !i.centro) { if (ro === 'voz') { n.ax = (hash(i.id) - .5) * 160; n.ay = -Ry - 140; } if (ro === 'abierto') { n.ax = (hash(i.id) - .5) * 160; n.ay = Ry + 150; } }
        return n;
      });
      fuerzas(ns, E.relaciones.map(r => ({ a: r.a, b: r.b, len: r.tipo === 'contradice' ? 260 : 170 })), 260);
      // área útil estricta (a zoom 1): nada se sale por arriba ni por los lados; en el móvil, de alto se recorre
      { const { W, H } = tam(), M = margenes(), hx = (W - M.l - M.r) / 2 - 4, hy = movil ? 1e6 : (H - M.t - M.b) / 2 - 4, area = [-hx, hx, -hy, hy]; separa(ns, 400, area); coloca(ns, area); }
      ns.forEach(n => { pos[n.id] = { x: n.x, y: n.y, lado: 'aba' }; });
      // sin estrellas ni órbitas de fondo: el cielo es el propio esquema
      const lazos = E.relaciones.filter(r => pos[r.a] && pos[r.b]).map(r => ({ clave: r.a + '>' + r.b, a: r.a, b: r.b, forma: 'recta', cl: (r.mia ? 'mia' : (r.a === c.id || r.b === c.id) && !anillo.length ? 'tenue' : '') + (r.tipo === 'contradice' ? ' contradice' : ''), c: r.tipo === 'contradice' ? PALETA[1] : (COLOR[(porId(r.a) || {}).papel] || HUESO), rel: r }));
      if (forma === 'actores' && c.sintetico) pos[c.id] = { fuera: true, x: 0, y: 0 };
      return { pos, lazos, fondo: { svg: svg.join(''), rot }, kmin: 1, kmax: 1, fijos: false, arriba: movil };
    }

    // 7. CAMPO: el once sobre el césped (las medidas y la 4-3-3 de app.js)
    L.campo = () => {
      const movil = esMovil(), pos = {}, rot = [], svg = [], K = 6, apa = !movil;
      const LW = apa ? 105 * K : 68 * K, LH = apa ? 68 * K : 105 * K, x0 = -LW / 2, y0 = -LH / 2;
      const aP = (px, py) => (apa ? [x0 + py / 100 * 105 * K, y0 + px / 100 * 68 * K] : [x0 + px / 100 * 68 * K, y0 + (100 - py) / 100 * 105 * K]);
      const ideas = visibles().filter(i => !i.centro);
      let jug = ideas.filter(i => rol(i) === 'jugador' || i.px != null);
      if (!jug.length) jug = ideas.slice(0, 11);
      const once = jug.filter(i => i.px != null).concat(jug.filter(i => i.px == null)).slice(0, 11), banquillo = jug.filter(i => !once.includes(i)), fuera = ideas.filter(i => !jug.includes(i));
      const libres = FORMACION.filter(([x, y]) => !once.some(i => i.px != null && Math.hypot(i.px - x, (i.py - y) * 1.3) < 9));
      once.forEach(i => { const p = i.px != null ? [i.px, i.py] : (libres.shift() || [50, 50]); const [X, Y] = aP(p[0], p[1]); pos[i.id] = { x: X, y: Y, lado: 'aba', jug: true }; });
      banquillo.forEach((i, k) => { pos[i.id] = apa ? { x: x0 + 40 + k * 96, y: -y0 + 70, lado: 'aba', jug: true, balda: true } : { x: x0 + 34 + (k % 4) * 102, y: -y0 + 64 + Math.floor(k / 4) * 70, lado: 'aba', jug: true, balda: true }; });
      if (banquillo.length) rot.push({ x: x0, y: -y0 + (apa ? 34 : 28), html: 'Banquillo', cl: 'balda' });
      const c = E.centro; pos[c.id] = c.sintetico ? { fuera: true, x: 0, y: 0 } : (apa ? { x: -x0 + 170, y: -80, lado: 'aba' } : { x: 0, y: y0 - 110, lado: 'aba' });
      if (fuera.length) { if (apa) { let yy = y0 + 10; rot.push({ x: x0 - 230, y: yy - 28, html: 'Fuera del campo', cl: 'balda' }); fuera.forEach(i => { pos[i.id] = { x: x0 - 230, y: yy, lado: 'der', balda: true }; yy += hDe(i.id) + 16; }); } else { let yy = -y0 + (banquillo.length ? 64 + Math.ceil(banquillo.length / 4) * 70 + 40 : 60); rot.push({ x: x0, y: yy - 28, html: 'Fuera del campo', cl: 'balda' }); fuera.forEach(i => { pos[i.id] = { x: x0 + 10, y: yy, lado: 'der', balda: true }; yy += hDe(i.id) + 16; }); } }
      // el césped
      svg.push(`<rect class="cesped" x="${x0}" y="${y0}" width="${LW}" height="${LH}"/>`);
      for (let k = 1; k < 10; k += 2) svg.push(apa ? `<rect class="franja" x="${x0 + k * 10.5 * K}" y="${y0}" width="${10.5 * K}" height="${LH}"/>` : `<rect class="franja" x="${x0}" y="${y0 + k * 10.5 * K}" width="${LW}" height="${10.5 * K}"/>`);
      const ra = (x, y, w, h) => `<rect class="raya" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
      if (apa) svg.push(ra(x0, y0, LW, LH), `<line class="raya" x1="0" y1="${y0}" x2="0" y2="${-y0}"/>`, `<circle class="raya" cx="0" cy="0" r="${9.15 * K}"/>`, ra(x0, -20.16 * K, 16.5 * K, 40.32 * K), ra(-x0 - 16.5 * K, -20.16 * K, 16.5 * K, 40.32 * K), ra(x0, -9.16 * K, 5.5 * K, 18.32 * K), ra(-x0 - 5.5 * K, -9.16 * K, 5.5 * K, 18.32 * K));
      else svg.push(ra(x0, y0, LW, LH), `<line class="raya" x1="${x0}" y1="0" x2="${-x0}" y2="0"/>`, `<circle class="raya" cx="0" cy="0" r="${9.15 * K}"/>`, ra(-20.16 * K, y0, 40.32 * K, 16.5 * K), ra(-20.16 * K, -y0 - 16.5 * K, 40.32 * K, 16.5 * K), ra(-9.16 * K, y0, 18.32 * K, 5.5 * K), ra(-9.16 * K, -y0 - 5.5 * K, 18.32 * K, 5.5 * K));
      const lazos = relLazos(pos, '', 'recta', r => pos[r.a].jug && pos[r.b].jug && !pos[r.a].balda && !pos[r.b].balda).concat(relLazos(pos, 'solo-foco', 'arco', r => !(pos[r.a].jug && pos[r.b].jug)));
      return { pos, lazos, fondo: { svg: svg.join(''), rot }, kmin: movil ? .62 : .55, fijos: true };
    };

    // ---------- aplicar un escenario: las mismas ideas viajan a su sitio nuevo ----------
    const fondos = {};
    function aplica(forma, o) {
      if (S.muerto) return;
      o = o || {};
      if (!L[forma]) forma = 'ideas';
      const cambia = forma !== S.forma; S.forma = forma; cont.dataset.forma = forma;
      S.nodos.forEach(N => { N.el.classList.remove('izq', 'arr', 'aba', 'der', 'sin', 'medio', 'breve1'); N.el.classList.add('der'); N.el.style.setProperty('--desp', '0px'); N.dox = N.doy = 0; if (forma !== 'ideas') N.el.classList.remove('breve', 'breve2'); ponMeta(N); });
      if (S.prueba) marcaHuecos();
      S.nodos.forEach(mide);
      const R = L[forma](); S.L = R;
      // lo que tú has movido manda
      if (!esMovil()) Object.entries(S.est.pos[forma] || {}).forEach(([id, p]) => { if (R.pos[id] && !R.pos[id].fuera) { R.pos[id].x = p[0]; R.pos[id].y = p[1]; R.pos[id].ox = 0; R.pos[id].oy = 0; } });
      // nodos
      const nacen = new Set(o.nacen || []);
      let k = 0;
      S.nodos.forEach(N => {
        const p = R.pos[N.id];
        const fuera = !p || !!p.fuera;
        N.vis = !fuera; N.el.classList.toggle('fuera', fuera); N.el.classList.toggle('apaga', !fuera && S.apagados.has(N.i.papel));
        if (fuera) return;
        N.tx = p.x; N.ty = p.y; N.tox = p.ox || 0; N.toy = p.oy || 0; N.lado = p.lado || 'der'; N.desp = p.desp || 0; N.jug = !!p.jug;
        N.el.classList.remove('der', 'izq', 'arr', 'aba', 'medio'); N.el.classList.add(N.lado);
        N.el.style.setProperty('--desp', N.desp + 'px');
        N.el.classList.toggle('con-tallo', !!p.tallo); N.el.classList.toggle('baldas', !!p.balda); N.el.classList.toggle('colgada', !!p.cuelga);
        N.el.classList.toggle('jugador', !!p.jug); N.el.style.setProperty('--c', p.c || COLOR[N.i.papel] || HUESO); N.c = p.c || COLOR[N.i.papel] || HUESO;
        N.el.querySelector('b').dataset.pista = p.pista || rotulo(N.i.papel);
        N.el.style.setProperty('--ancho', N.i.centro ? '' : (forma === 'campo' && p.jug ? '120px' : ''));
        N.r = N.el.classList.contains('jugador') && forma === 'campo' ? 12 : N.i.centro ? 9 : ((forma === 'constelacion' && rol(N.i) === 'postura') || (forma === 'actores' && rol(N.i) === 'actor')) ? 9 : 6;
        if (nacen.has(N.id)) { N.el.classList.remove('nace'); void N.el.offsetWidth; N.el.style.setProperty('--d', (k++ * .14) + 's'); N.el.classList.add('nace'); setTimeout(() => N.el.classList.remove('nace'), 3200); }
      });
      S.nodos.forEach(N => { if (N.vis) mide(N); });
      // fondo y rótulos
      Object.entries(fondos).forEach(([f, x]) => { if (f !== forma) { x.g.classList.remove('on'); x.r.classList.add('off'); } });
      if (fondos[forma]) { fondos[forma].g.remove(); fondos[forma].r.remove(); }
      const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'f'); g.dataset.f = forma; g.innerHTML = R.fondo.svg; gCam.appendChild(g);
      const r = document.createElement('div'); r.className = 'esq-rotulos-f'; r.dataset.f = forma;
      r.innerHTML = R.fondo.rot.map(z => `<div class="r ${z.cl}" data-x="${z.x}" data-y="${z.y}" data-px="${z.dx || 0}" data-py="${z.dy || 0}" style="--c:${z.c || '#8A8F99'}">${z.html}</div>`).join('');
      capaRot.appendChild(r); fondos[forma] = { g, r };
      requestAnimationFrame(() => g.classList.add('on'));
      // relaciones
      const quiero = new Map(R.lazos.map(l => [l.clave, l]));
      S.lazos.forEach((l, cl) => { if (!quiero.has(cl)) { l.el.classList.add('fuera'); const el = l.el; setTimeout(() => { if (el.classList.contains('fuera')) { el.remove(); if (S.lazos.get(cl) && S.lazos.get(cl).el === el) S.lazos.delete(cl); } }, 700); } });
      quiero.forEach((l, cl) => {
        let x = S.lazos.get(cl);
        if (!x) { const el = document.createElementNS(NS, 'path'); gLazos.appendChild(el); x = { el }; S.lazos.set(cl, x); if (!o.nacen || !(nacen.has(l.a) || nacen.has(l.b))) { el.classList.add('fuera'); requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('fuera'))); } }
        Object.assign(x, l); x.el.setAttribute('class', l.cl || ''); x.el.style.setProperty('--c', l.c); x.el.dataset.a = l.a || ''; x.el.dataset.b = l.b || '';
        if (l.flecha) x.el.setAttribute('marker-end', flecha(l.c)); else x.el.removeAttribute('marker-end');
        if (l.forma === 'radio') { x.grad = degradado(cl, l.c); x.el.style.stroke = `url(#${x.grad.id})`; } else { x.grad = null; x.el.style.stroke = ''; }
        if (nacen.has(l.a) || nacen.has(l.b)) { x.el.classList.add('fuera'); x.nuevo = true; }
      });
      // cámara y viaje
      let destino = o.sinCamara ? Object.assign({}, S.cam) : encuadre(R.pos, R.kmin, R.kmax, R.enfoque, R.fondo.rot, R.arriba, R.medioY, R.caja, R.soloAncho);
      if (o.enfoca && o.enfoca.length) destino = S.prueba ? camaraPrueba(o.enfoca, destino, R.pos) : camaraA(o.enfoca, destino, R.pos);
      viaja(destino, (quieto() || o.rapido) ? 0 : (cambia ? 1050 : 800), () => {
        S.lazos.forEach(l => { if (l.nuevo) { l.nuevo = false; dibuja(l); } });
        despeja(); resalta();
      });
      pintaFormas(); pintaLeyenda(); zoomBoton();
      if (S.prueba) marcaHuecos();
      if (forma === 'esquema') { imagenes(); vigilaAltos(); }
    }
    // el texto de leer (Newsreader) llega después de medir: si una idea crece al cargar la letra, se recoloca (si no, se pisaban)
    let tAltos = 0;
    function vigilaAltos() {
      clearTimeout(tAltos); const f = S.forma, mira = n => { tAltos = setTimeout(() => {
        if (S.muerto || S.forma !== f || S.prueba) return; if (S.anim) return mira(n);
        let cambia = false; S.nodos.forEach(N => { if (!N.vis) return; const h = N.et.offsetHeight, w = N.et.offsetWidth; if (Math.abs(h - N.h) > 2 || Math.abs(w - N.w) > 2) cambia = true; });
        if (cambia) aplica(f, { sinCamara: true }); else if (n < 3) mira(n + 1);
      }, n ? 700 : 250); };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => mira(0)); else mira(0);
    }
    // ---------- imágenes del esquema (solo lugares y cosas: nunca personas; las da la app con su licencia y su crédito) ----------
    const SIN_IMG = new Set(['voz', 'actor', 'jugador', 'postura', 'argumento', 'interes', 'abierto']);
    const conImagen = i => !i.mia && !i.pregunta && !SIN_IMG.has(rol(i)) && !/^(voces|autores|actores|jugadores|opina|posturas|intereses|falta|abierto)$/.test(i.papel);
    let tImg = 0;
    function imagenes() {
      if (typeof op.imagen !== 'function') return;
      const cand = E.ideas.filter(i => { const N = S.nodos.get(i.id); return N && N.vis && !N.pideImg && (i.centro || conImagen(i)); }).slice(0, 14);
      cand.forEach(i => {
        const N = S.nodos.get(i.id); N.pideImg = true;
        let pr; try { pr = op.imagen({ idea: i, q: i.centro ? (E.centro.titulo || i.titulo) : ((i.lugar && i.lugar.n) || i.titulo), tema: E.centro && E.centro.titulo, lugar: !!(i.lugar && i.lugar.n) }); } catch (e) { pr = null; }
        Promise.resolve(pr).then(r => {
          if (!r || !r.url || S.muerto) return; N.img = r;
          const m = N.el.querySelector('.mini'); if (!m) return;
          m.style.backgroundImage = `url("${String(r.url).replace(/["\\\n]/g, '')}")`; m.classList.add('on'); m.title = (r.autor ? r.autor + ' · ' : '') + (r.lic || 'Wikimedia Commons');
          clearTimeout(tImg); const re = () => { if (S.muerto || S.forma !== 'esquema' || S.prueba) return; if (S.anim) { tImg = setTimeout(re, 300); return; } aplica('esquema', { sinCamara: true }); }; tImg = setTimeout(re, 450); // con la imagen, la idea crece: se recoloca (cuando acabe el viaje, si lo hay)
        }, () => { });
      });
    }
    function dibuja(l) {
      const el = l.el; el.classList.remove('fuera');
      if (quieto()) return;
      let L0 = 0; try { L0 = el.getTotalLength(); } catch (e) { }
      if (!L0) return;
      const dash = el.style.strokeDasharray; el.style.strokeDasharray = L0; el.style.strokeDashoffset = L0; el.getBoundingClientRect();
      el.classList.add('dibuja'); el.style.strokeDashoffset = 0;
      setTimeout(() => { el.classList.remove('dibuja'); el.style.strokeDasharray = dash; el.style.strokeDashoffset = ''; }, 1500);
    }
    function viaja(cam, D, fin) {
      if (S.anim) cancelAnimationFrame(S.anim.raf);
      const t0 = performance.now(), c0 = Object.assign({}, S.cam), ns = [...S.nodos.values()].filter(N => N.vis);
      const { W, H } = tam();
      ns.forEach(N => { N.fx = N.x; N.fy = N.y; N.fox = N.ox; N.foy = N.oy; const [sx, sy] = pantN(N); N.retraso = D ? lim((Math.hypot(sx - W / 2, sy - H / 2) / Math.max(W, H)) * 260, 0, 260) : 0; N.curva = (hash(N.id + 'c') - .5) * 2; });
      const paso = now => {
        const tc = D ? lim((now - t0) / D, 0, 1) : 1, ec = ease(tc);
        S.cam.x = c0.x + (cam.x - c0.x) * ec; S.cam.y = c0.y + (cam.y - c0.y) * ec; S.cam.k = c0.k * Math.pow(cam.k / c0.k, ec);
        let vivo = tc < 1;
        ns.forEach(N => {
          const t = D ? lim((now - t0 - N.retraso) / (D - 120), 0, 1) : 1, e = ease(t); if (t < 1) vivo = true;
          const dx = N.tx - N.fx, dy = N.ty - N.fy, d = Math.hypot(dx, dy), arco = Math.sin(Math.PI * e) * Math.min(90, d * .16) * N.curva;
          N.x = N.fx + dx * e + (d ? -dy / d * arco : 0); N.y = N.fy + dy * e + (d ? dx / d * arco : 0);
          N.ox = N.fox + (N.tox - N.fox) * e; N.oy = N.foy + (N.toy - N.foy) * e;
        });
        pinta();
        if (vivo) S.anim.raf = requestAnimationFrame(paso); else { S.anim = null; fin && fin(); }
      };
      S.anim = { raf: requestAnimationFrame(paso) };
      if (!D) { cancelAnimationFrame(S.anim.raf); paso(t0 + 1); }
    }

    // rótulos que no se pisan: ningún punto se queda sin nombre. Si el suyo choca, se prueba el otro lado (o arriba y abajo),
    // luego el punto se aparta 16 px hacia fuera (hasta tres veces), luego solo el título; sin nombre solo si estás muy lejos.
    const OPUESTO = { izq: 'der', der: 'izq', arr: 'aba', aba: 'arr' }, HACIA = { izq: [-16, 0], der: [16, 0], arr: [0, -16], aba: [0, 16] };
    function despeja() {
      if (!S.L || S.muerto) return;
      const fijos = S.L.fijos, ns = [...S.nodos.values()].filter(N => N.vis);
      ns.forEach(N => { N.dox = N.doy = 0; if (N.edx) { N.edx = 0; N.el.style.setProperty('--edx', '0px'); } if (N.el.classList.contains('breve1')) { N.el.classList.remove('breve1'); mide(N); } });
      const hueco = N => S.prueba && S.prueba.huecos.includes(N.id) && !S.prueba.hechos.has(N.id);
      const prio = N => (N.id === S.foco ? 1e4 : 0) + (N.i.centro ? 5000 : 0) + (N.i.mia || N.i.pregunta ? 900 : 0) + (N.i.nota ? 700 : 0) + (hueco(N) ? 3000 : 0) + (N.el.classList.contains('nuevo') ? 800 : 0) + (N.el.classList.contains('baldas') ? -200 : 0) + grado(N.id) * 10 - (N.el.classList.contains('apaga') ? 3000 : 0);
      ns.sort((a, b) => prio(b) - prio(a));
      // en el mundo (todo escala con la cámara): lo que no se pisa a un zoom no se pisa a ninguno, y recorrer o acercar no lo cambia
      const ocup = ns.map(N => { const [x, y] = mundoN(N); return [x - N.r - 1, y - N.r - 1, x + N.r + 1, y + N.r + 1, N]; });
      const W = 1e9, choca = (B, N) => ocup.some(q => q[4] !== N && !(B[2] < q[0] || B[0] > q[2] || B[3] < q[1] || B[1] > q[3]));
      const ponLado = (N, l) => { if (l !== N.lado) { N.el.classList.remove(N.lado); N.el.classList.add(l); N.lado = l; } };
      const caja = (N, l, d) => { const [x, y] = mundoN(N), c = cajaEt(N, l); return [x + d[0] + c[0], y + d[1] + c[1], x + d[0] + c[2], y + d[1] + c[3]]; };
      ns.forEach(N => {
        const [x, y] = mundoN(N), dentro = true, fueraV = () => false; // el lienzo no tiene bordes: se recorre
        const lados = N.lado === 'medio' ? ['medio'] : S.forma === 'ideas' ? [N.lado] : (fijos ? [N.lado, OPUESTO[N.lado], 'arr', 'aba'] : [N.lado, 'der', 'izq', 'arr', 'aba']).filter((v, k, a) => v && a.indexOf(v) === k);
        const intenta = () => {
          for (const l of lados) {
            N.edx = 0; let B = caja(N, l, [0, 0]);
            // arriba o abajo, pegado al borde: el rótulo se corre hacia dentro (el punto sigue bajo su texto)
            if ((l === 'arr' || l === 'aba') && dentro && fueraV(B)) { const e = B[0] < 4 ? 4 - B[0] : W - 4 - B[2]; if (Math.abs(e) < N.w / 2 - 6) { N.edx = e; B = caja(N, l, [0, 0]); } }
            // a otro lado solo si allí se lee: un rótulo dado la vuelta que se sale de la pantalla es peor que el de siempre
            if (l !== lados[0] && dentro && (B[0] < 4 || B[2] > W - 4)) { N.edx = 0; continue; }
            if (!choca(B, N) && !(dentro && !fijos && lados.length > 1 && fueraV(B))) { ponLado(N, l); N.el.style.setProperty('--edx', (N.edx || 0) + 'px'); ocup.push([...B, N]); return true; }
            N.edx = 0;
          }
          return false;
        };
        let ok = intenta();
        for (let n = 1; !ok && n <= 3 && dentro && N.lado !== 'medio' && !N.i.centro; n++) { const f = HACIA[N.lado] || [16, 0], d = [f[0] * n, f[1] * n], B = caja(N, N.lado, d); if (!choca(B, N) && !fueraV(B)) { N.dox = d[0]; N.doy = d[1]; ocup.push([...B, N]); ok = true; } }
        // en la constelación sin ejes (donde el sitio exacto no significa nada; en el mapa sí), si ningún lado cabe, la idea entera se corre un poco hacia donde haya sitio, antes de acortar el rótulo
        if (!ok && dentro && !fijos && !S.L.ejes && (S.forma === 'constelacion' || S.forma === 'actores') && N.lado !== 'medio' && !N.i.centro) {
          busca: for (let n = 1; n <= 4; n++) for (const [ux, uy] of [[0, 1], [0, -1], [1, 0], [-1, 0], [1, 1], [-1, 1], [1, -1], [-1, -1]]) for (const l of lados) {
            const d = [ux * 14 * n, uy * 14 * n], B = caja(N, l, d), P = [x + d[0] - N.r - 1, y + d[1] - N.r - 1, x + d[0] + N.r + 1, y + d[1] + N.r + 1];
            if (!choca(B, N) && !choca(P, N) && !fueraV(B)) { N.dox = d[0]; N.doy = d[1]; N.edx = 0; N.el.style.setProperty('--edx', '0px'); ponLado(N, l); ocup.push([...B, N], [...P, N]); ok = true; break busca; }
          }
        }
        if (!ok && dentro && N.el.querySelector('small').style.display !== 'none' && !N.el.classList.contains('breve')) { N.el.classList.add('breve1'); mide(N); ok = intenta(); }
        // si aun así choca, se lee igual (encima de lo menos importante): solo se queda sin nombre muy de lejos
        if (!ok && (true || N.i.centro || N.i.nota || N.i.mia || N.id === S.foco || hueco(N))) { ocup.push([...caja(N, N.lado, [0, 0]), N]); ok = true; }
        N.el.classList.toggle('sin', !ok);
      });
      pinta();
      // ninguna línea secundaria por encima de un rótulo: la que cruza uno se esconde (vuelve al tocar su idea)
      const etq = ocup.slice(ns.length).filter(q => !q[4].el.classList.contains('sin'));
      S.lazos.forEach(l => {
        const cls = l.el.classList;
        if (cls.contains('mia') || ['flujo', 'rama', 'tronco', 'ruta', 'radio', 'hilo'].some(c => cls.contains(c))) return cls.remove('cruza');
        let hit = false;
        try { const Lg = l.el.getTotalLength(); for (let t = 1; t < 14 && !hit; t++) { const p0 = l.el.getPointAtLength(Lg * t / 14), p = { x: (p0.x - S.cam.x) / S.cam.k, y: (p0.y - S.cam.y) / S.cam.k }; hit = etq.some(q => q[4].id !== l.a && q[4].id !== l.b && p.x > q[0] - 3 && p.x < q[2] + 3 && p.y > q[1] - 3 && p.y < q[3] + 3); } } catch (e) { }
        cls.toggle('cruza', hit);
      });
    }
    let tDespeja = 0; const despejaLuego = () => { clearTimeout(tDespeja); tDespeja = setTimeout(despeja, 120); };

    // ---------- foco y realce ----------
    function resalta() {
      const id = S.foco || S.hover;
      porques.forEach(q => q.el.remove()); porques = [];
      const ves = new Set(id ? [id] : []);
      S.lazos.forEach(l => { const toca = id && (l.a === id || l.b === id); l.el.classList.toggle('luce', !!toca); if (toca) { ves.add(l.a); ves.add(l.b); } });
      const muchos = [...S.nodos.values()].filter(N => N.vis).length > 7;
      S.nodos.forEach(N => N.el.classList.toggle('apaga', (!!id && muchos && !ves.has(N.id) && !N.i.centro) || S.apagados.has(N.i.papel)));
      S.lazos.forEach(l => l.el.classList.toggle('apaga', !!id && muchos && !(l.a === id || l.b === id)));
      // los porqués, solo al pasar por encima (con la ficha abierta, la ficha ya los cuenta y no se tapa el esquema)
      const pq = S.foco ? null : S.hover;
      if (pq) S.lazos.forEach(l => { if ((l.a === pq || l.b === pq) && l.rel && l.rel.porque && !l.el.classList.contains('fuera')) { const r = l.rel, t = TIPOS[r.tipo] || [r.tipoTxt || r.tipo]; const el = document.createElement('div'); el.className = 'esq-porque on'; el.style.setProperty('--c', l.c); el.innerHTML = `<b>${esc(t[0])}</b>${esc(corta(r.porque, 150))}`; capaPq.appendChild(el); porques.push({ el, l }); } });
      S.nodos.forEach(N => N.el.classList.toggle('foco', N.id === S.foco));
      pinta();
    }

    // ---------- ficha ----------
    function abre(id, o) {
      const N = S.nodos.get(id); if (!N) return;
      S.foco = id; const i = N.i, c = N.c || COLOR[i.papel] || HUESO; N.el.classList.remove('nuevo');
      const rels = E.relaciones.filter(r => r.a === id || r.b === id);
      const estado = { comprobado: ['ok', 'comprobado'], discutido: ['duda', /disputa/i.test(i.estadoTxt) ? 'en disputa' : 'se discute'], matizado: ['duda', 'con matices'], nosesabe: ['no', 'no se sabe'], falso: ['no', 'no es así'], previsto: ['duda', /especula/i.test(i.estadoTxt) ? 'especulativo' : 'previsto'], otro: ['', i.estadoTxt] }[i.estado];
      if (estado && i.estado === 'discutido' && /medias|opini|sin confirmar/i.test(i.estadoTxt)) estado[1] = sinAc(i.estadoTxt) === 'opinion' ? 'opinión' : i.estadoTxt;
      const fs = (i.fuentes && i.fuentes.length ? i.fuentes : i.fuente ? [i.fuente] : []).slice(0, 4), fl = f => f.url ? `<a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.n || 'enlace')}</a>` : `<b>${esc(f.n)}</b>`;
      ficha.style.setProperty('--c', c); if (!ficha.classList.contains('on')) tFicha = performance.now();
      // en el escritorio, la ficha empieza donde empieza el área útil (no tapa la cabecera de la página) y acaba sobre la fila de mando
      if (!esMovil()) { const M = margenes(), { H } = tam(); ficha.style.top = M.t + 'px'; ficha.style.maxHeight = Math.max(240, H - M.t - M.b + 30) + 'px'; } else { ficha.style.top = ''; ficha.style.maxHeight = ''; }
      ficha.innerHTML = `<button class="cierra" aria-label="Cerrar">×</button>
        <div class="k">${esc(i.centro ? (/\?\s*$/.test(i.titulo) ? 'La pregunta' : E.tipo === 'tema' ? 'Un tema' : 'El centro') : rotulo(i.papel))}</div><h2>${esc(i.titulo)}</h2>
        ${[fechaTxt(i), i.lugar && i.lugar.n, i.sub && i.sub !== fechaTxt(i) ? i.sub : ''].filter(Boolean).length ? `<p class="dato">${esc([fechaTxt(i), i.lugar && i.lugar.n, i.sub && i.sub !== fechaTxt(i) ? i.sub : ''].filter(Boolean).join(' · '))}</p>` : ''}
        ${i.lema ? `<p class="t"><b>${esc(i.lema)}.</b> ${esc(i.texto)}</p>` : i.texto ? `<p class="t">${esc(i.texto)}</p>` : ''}
        ${i.cita ? `<blockquote>«${esc(i.cita.texto)}»${i.cita.autor ? `<cite>${esc(i.cita.autor)}</cite>` : ''}</blockquote>` : ''}
        ${i.matiz ? `<p class="matiz">${esc(i.matiz)}</p>` : ''}
        ${estado || fs.length || i.quien || i.leyenda ? `<div class="estado">${estado ? `<span>Estado <b class="${estado[0]}">${esc(estado[1])}</b></span>` : ''}${i.leyenda ? `<span><b class="duda">Es una leyenda</b></span>` : ''}${fs.length ? `<span>${fs.length > 1 ? 'Fuentes' : 'Fuente'} ${fs.map(fl).join(' · ')}</span>` : ''}</div>${i.quien ? `<p class="dato">Lo dice: ${esc(i.quien)}</p>` : ''}` : ''}
        ${rels.length ? `<h3>Se une con</h3><ul>${rels.map((r, k) => { const otro = porId(r.a === id ? r.b : r.a), t = TIPOS[r.tipo] || [r.tipoTxt || r.tipo, r.tipoTxt || r.tipo]; return `<li><button data-ir="${esc(otro.id)}" data-k="${k}" style="--c:${COLOR[otro.papel] || HUESO}"><i>${r.a === id ? '→ ' + esc(t[0]) : '← ' + esc(t[1])}</i>${esc(otro.titulo)}${r.porque ? `<small>${esc(r.porque)}</small>` : ''}</button></li>`; }).join('')}</ul>` : ''}
        ${i.centro && (E.graficos || []).length ? `<h3>Las cifras</h3><div class="grafs">${E.graficos.map(g => grafico(g, 318, 118)).join('')}</div>` : ''}
        <h3>${i.mia ? 'Tu idea' : 'Tu nota'}</h3><textarea rows="2" placeholder="${i.mia ? 'Cuéntate algo más de esta idea' : 'Lo que tú piensas, o lo que te quieres llevar'}">${esc(i.nota || '')}</textarea>
        <div class="acc"><button data-unir>Unir con otra idea</button>${i.mia ? '<button class="gris" data-quita>Quitar tu idea</button>' : ''}</div>`;
      // ampliar: la idea se hace tema propio (se desgrana para estudiarla); si ya lo es, se abre
      if (typeof op.ampliar === 'function' && !i.centro && !i.mia && !i.pregunta) {
        let ya = false; try { ya = !!(op.ampliado && op.ampliado(i)); } catch (e) { }
        const z = document.createElement('div'); z.className = 'ampliar';
        z.innerHTML = ya ? `<button data-ampliar>Abrir su tema →</button><small>Ya la has desgranado aparte</small>` : `<button data-ampliar>Ampliar: hazla tema</button><small>Se desgrana aparte: contexto, causas, lo que pasó, consecuencias, fechas y conceptos, con su esquema</small>`;
        ficha.querySelector('h2').insertAdjacentElement('afterend', z);
        z.querySelector('[data-ampliar]').onclick = () => { try { op.ampliar(i); } catch (e) { setTimeout(() => { throw e; }); } };
      }
      // ilustración generada (prueba): solo si la pides; siempre dice que lo es, nunca pasa por foto del hecho
      let ilu = ''; try { ilu = typeof op.ilustrada === 'function' ? op.ilustrada(i) || '' : ''; } catch (e) { }
      const pintaIlu = url => { const f = document.createElement('figure'); f.className = 'img ilu'; f.innerHTML = `<div><i style="background-image:url(&quot;${esc(String(url).replace(/["\\\n]/g, ''))}&quot;)"></i></div><figcaption><b>Ilustración generada con IA</b> · no es una foto del hecho</figcaption>`; const k = ficha.querySelector('.k'); (ficha.querySelector('figure.img') || k).insertAdjacentElement('afterend', f); return f; };
      if (ilu) pintaIlu(ilu);
      else if (typeof op.ilustrar === 'function' && !i.mia && !i.pregunta && (i.centro || conImagen(i))) {
        const acc = ficha.querySelector('.acc'), bI = document.createElement('button'); bI.className = 'gris'; bI.dataset.ilustra = ''; bI.textContent = 'Ilustrar esta idea';
        acc.appendChild(bI);
        bI.onclick = () => { bI.disabled = true; bI.textContent = 'Ilustrando… (unos segundos)';
          Promise.resolve(op.ilustrar(i)).then(url => { if (!url) throw 0; if (S.foco === id) { bI.remove(); pintaIlu(url); } }).catch(e => { bI.disabled = false; bI.textContent = (e && e.mensaje) || 'No ha salido: prueba otra vez'; }); };
      }
      // su imagen, si la tiene (con su crédito)
      if (N.img && N.img.url) {
        const f = document.createElement('figure'); f.className = 'img';
        f.innerHTML = `<div><i style="background-image:url(&quot;${esc(String(N.img.url).replace(/["\\\n]/g, ''))}&quot;)"></i></div><figcaption>${esc(N.img.autor || 'Wikimedia Commons')}${N.img.lic ? ' · ' + esc(N.img.lic) : ''}${N.img.pag ? ` · <a href="${esc(N.img.pag)}" target="_blank" rel="noopener noreferrer">Commons</a>` : ''}</figcaption>`;
        ficha.querySelector('.k').insertAdjacentElement('afterend', f);
      }
      ficha.classList.add('on'); if (!cont.classList.contains('con-ficha')) { cont.classList.add('con-ficha'); emite('ficha', true); }
      ficha.querySelector('.cierra').onclick = cierra;
      ficha.querySelectorAll('[data-ir]').forEach(b => b.onclick = () => { vuelaA(b.dataset.ir); abre(b.dataset.ir); });
      const ta = ficha.querySelector('textarea'); let tN = 0;
      ta.oninput = () => { clearTimeout(tN); tN = setTimeout(() => { i.nota = ta.value.trim(); if (i.nota) S.est.notas[i.id] = i.nota; else delete S.est.notas[i.id]; const m = S.est.mias.find(x => x.id === i.id); if (m) m.nota = i.nota; pintaNodo(N); mide(N); despeja(); S.recoloca = true; emite('nota', { id: i.id, texto: i.nota, idea: i }); cambio(); }, 250); };
      ficha.querySelector('[data-unir]').onclick = () => { S.uniendo = id; avisa('Unir', 'Toca la idea con la que quieres unirla', ''); };
      const q = ficha.querySelector('[data-quita]'); if (q) q.onclick = () => quitaMia(id);
      resalta();
      if (o && o.vuela) vuelaA(id);
      else if (!esMovil() && !S.prueba) apartaDeFicha(N);
      if (op.onIdea) try { op.onIdea(i); } catch (e) { }
      emite('tocar', i);
    }
    function cierra() { if (S.recoloca) { S.recoloca = false; if (ficha.classList.contains('on')) setTimeout(() => { if (!S.muerto) aplica(S.forma, { sinCamara: true }); }, 0); } ficha.classList.remove('on'); if (cont.classList.contains('con-ficha')) { cont.classList.remove('con-ficha'); emite('ficha', false); } S.foco = null; S.uniendo = null; resalta(); }
    // en el escritorio, si la ficha tapa el centro (la pregunta del 98 en causa y efecto), el esquema se corre a la izquierda lo justo,
    // sin sacar de la pantalla la idea que has tocado
    function apartaDeFicha(N) {
      const C = S.nodos.get(E.centro.id); if (!C || !C.vis) return;
      const { W } = tam(), m = margenes(), [cx] = pantN(C), [nx] = pantN(N), fl = W - (ficha.offsetWidth || 370) - 30;
      const der = C.lado === 'izq' ? cx + 14 : cx + C.w + 24;
      if (der <= fl || cx > W + 40 || cx < 0) return;
      const d = Math.min(der - fl, nx - m.l - 12 - (N.lado === 'izq' ? N.w : 0));
      if (d > 24) viaja({ k: S.cam.k, x: S.cam.x - d, y: S.cam.y }, quieto() ? 0 : 450, despeja);
    }
    function vuelaA(id) {
      const N = S.nodos.get(id); if (!N || !N.vis) return;
      const { W, H } = tam(), m = margenes(), k = Math.max(S.cam.k, .9), movil = esMovil();
      const cx = movil ? W / 2 : (m.l + (W - m.r - 380)) / 2, cy = movil ? m.t + (H * .42 - m.t) / 2 + 40 : (m.t + H - m.b) / 2;
      viaja({ k, x: cx - N.x * k - N.ox, y: cy - N.y * k - N.oy }, quieto() ? 0 : 650, despeja);
    }
    function fichaLazo(r) {
      const A = porId(r.a), B = porId(r.b);
      S.foco = null; ficha.style.setProperty('--c', LUZ); if (!ficha.classList.contains('on')) tFicha = performance.now();
      ficha.innerHTML = `<button class="cierra" aria-label="Cerrar">×</button><div class="k">Lo has unido tú</div><h2>${esc(A.titulo)} → ${esc(B.titulo)}</h2>
        <h3>¿Qué relación es?</h3><div class="tipos">${['explica', 'provoca', 'contradice', 'amplia', 'ejemplo', 'tuya'].map(t => `<button data-t="${t}" class="${r.tipo === t ? 'on' : ''}">${t === 'tuya' ? 'otra' : TIPOS[t][0]}</button>`).join('')}</div>
        <h3>¿Por qué?</h3><input maxlength="90" placeholder="En pocas palabras" value="${esc(r.porque)}">
        <div class="acc"><button data-ok>Hecho</button><button class="gris" data-quita>Deshacer</button></div>`;
      ficha.classList.add('on'); if (!cont.classList.contains('con-ficha')) { cont.classList.add('con-ficha'); emite('ficha', true); }
      const guarda = () => { const x = S.est.lazos.find(z => z.a === r.a && z.b === r.b); if (x) { x.tipo = r.tipo; x.porque = r.porque; } emite('relacion', { a: r.a, b: r.b, tipo: r.tipo, porque: r.porque }); cambio(); };
      ficha.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { r.tipo = b.dataset.t; ficha.querySelectorAll('[data-t]').forEach(z => z.classList.toggle('on', z === b)); guarda(); aplica(S.forma, { sinCamara: true }); });
      const inp = ficha.querySelector('input'); inp.oninput = () => { r.porque = inp.value.trim(); guarda(); };
      ficha.querySelector('[data-ok]').onclick = () => abre(r.a);
      ficha.querySelector('.cierra').onclick = cierra;
      ficha.querySelector('[data-quita]').onclick = () => { E.relaciones.splice(E.relaciones.indexOf(r), 1); S.est.lazos = S.est.lazos.filter(z => !(z.a === r.a && z.b === r.b)); cierra(); aplica(S.forma, { sinCamara: true }); cambio(); };
    }
    function une(a, b) {
      if (a === b || E.relaciones.some(r => (r.a === a && r.b === b) || (r.a === b && r.b === a))) { S.uniendo = null; return avisa('Unir', 'Esas dos ya están unidas', ''); }
      const r = { a, b, tipo: 'tuya', tipoTxt: 'tuya', porque: '', mia: true }; E.relaciones.push(r); S.est.lazos.push({ a, b, tipo: 'tuya', porque: '' });
      S.uniendo = null; aplica(S.forma, { sinCamara: true, nacenLazo: true }); const l = S.lazos.get(a + '>' + b); if (l) dibuja(l); fichaLazo(r); emite('unir', { a, b, tipo: r.tipo, porque: r.porque }); cambio();
    }
    function nuevaMia(wx, wy, sx, sy) {
      const caja = document.createElement('div'); caja.className = 'esq-nueva'; caja.style.left = sx + 'px'; caja.style.top = sy + 'px';
      caja.innerHTML = '<i></i><input maxlength="60" placeholder="Tu idea, en pocas palabras" enterkeyhint="done">'; cont.appendChild(caja);
      const inp = caja.querySelector('input'); setTimeout(() => inp.focus(), 30);
      let hecho = false;
      const fin = ok => { if (hecho) return; hecho = true; const t = inp.value.trim(); caja.remove(); if (!ok || !t) return;
        const id = 'm-' + Date.now().toString(36), i = normIdea({ id, titulo: t, mia: true, papel: 'mia' }); E.ideas.push(i); S.est.mias.push({ id, titulo: t });
        (S.est.pos[S.forma] = S.est.pos[S.forma] || {})[id] = [Math.round(wx), Math.round(wy)];
        colores(); const N = creaNodo(i); N.x = wx; N.y = wy; aplica(S.forma, { sinCamara: true, nacen: [id] }); emite('nueva', { id, titulo: t }); cambio(); };
      inp.onkeydown = e => { if (e.key === 'Enter') fin(true); if (e.key === 'Escape') fin(false); e.stopPropagation(); };
      inp.onblur = () => fin(true);
    }
    function quitaMia(id) {
      const N = S.nodos.get(id); if (!N) return; N.el.remove(); S.nodos.delete(id);
      E.ideas = E.ideas.filter(i => i.id !== id); E.relaciones = E.relaciones.filter(r => r.a !== id && r.b !== id);
      S.est.mias = S.est.mias.filter(m => m.id !== id); S.est.lazos = S.est.lazos.filter(r => r.a !== id && r.b !== id); Object.values(S.est.pos).forEach(p => delete p[id]);
      cierra(); aplica(S.forma, { sinCamara: true }); cambio();
    }
    // eventos: op.onTocar, op.onMover… o visor.on('tocar', fn)
    const oyentes = {};
    function emite(n, x) {
      const f = op['on' + n.charAt(0).toUpperCase() + n.slice(1)];
      [f].concat(oyentes[n] || []).forEach(fn => { if (typeof fn === 'function') try { fn(x); } catch (e) { setTimeout(() => { throw e; }); } });
    }
    const cambio = () => emite('cambio', estado());
    const estado = () => JSON.parse(JSON.stringify(S.est));

    // ---------- avisos ----------
    let tAviso = 0;
    function avisa(k, q, peq, largo) { aviso.style.top = ((S.M || margenes()).t + 4) + 'px'; aviso.innerHTML = `<div class="k">${esc(k)}</div><div class="q">${esc(q)}${peq ? `<small>${esc(peq)}</small>` : ''}</div>`; aviso.classList.add('on'); clearTimeout(tAviso); tAviso = setTimeout(() => aviso.classList.remove('on'), largo || 3400); }

    // ---------- barra de escenarios, leyenda, zoom ----------
    function pintaFormas() {
      const nav = $('.esq-formas'); if (op.barra === false) { nav.style.display = 'none'; return; }
      const fs = formasAqui(), suya = formaAqui();
      nav.innerHTML = `<span class="k">Ver como</span><div class="fs">` + fs.map(f => `<button data-f="${f}" class="${f === S.forma && !S.prueba ? 'on' : ''}" title="${f === suya ? 'La forma que le va a este tema' : ''}">${esc(f === 'tiempo' && (E.epocas || []).length ? 'Épocas' : f === 'constelacion' && (E.ejes || E.ideas.some(i => i.eje)) ? 'Posturas' : FORMAS[f])}</button>`).join('') + `</div><span class="sep"></span><button class="prueba ${S.prueba ? 'on' : ''}" data-prueba>Ponte a prueba</button>`;
      nav.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { if (S.prueba) salPrueba(); forma(b.dataset.f); });
      nav.querySelector('[data-prueba]').onclick = () => { if (S.prueba) return salPrueba(); if (S.forma !== 'esquema' && fs.includes('esquema')) forma('esquema'); prueba(); }; // ponerse a prueba es rehacer el esquema de estudio
      const act = nav.querySelector('.fs .on'), fsEl = nav.querySelector('.fs'); if (act && fsEl.scrollWidth > fsEl.clientWidth) fsEl.scrollLeft = Math.max(0, act.offsetLeft - fsEl.clientWidth / 2 + act.offsetWidth / 2);
    }
    function pintaLeyenda() {
      const z = $('.esq-leyenda'), ps = [...new Set(E.ideas.filter(i => !i.centro && S.nodos.get(i.id) && S.nodos.get(i.id).vis).map(i => i.papel))];
      z.innerHTML = ps.map(p => `<button data-p="${esc(p)}" class="${S.apagados.has(p) ? 'off' : ''}" style="--c:${COLOR[p]}"><i></i>${esc(rotulo(p))}</button>`).join('');
      z.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const p = b.dataset.p; if (S.apagados.has(p)) S.apagados.delete(p); else S.apagados.add(p); b.classList.toggle('off'); resalta(); despeja(); });
    }
    const zoomBoton = () => { const b = $('[data-z="r"]'); if (b) b.hidden = esMovil() || !Object.keys(S.est.pos[S.forma] || {}).length; };
    $('.esq-zoom').addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (!b) return; const z = b.dataset.z; if (z === '0') return encuadra(true); if (z === 'r') { delete S.est.pos[S.forma]; cambio(); return aplica(S.forma); } const { W, H } = tam(); zoomEn(W / 2, H / 2, z === '1' ? 1.3 : 1 / 1.3, true); });
    function zoomEn(sx, sy, f, suave) {
      const k = lim(S.cam.k * f, .12, 3.2), ff = k / S.cam.k, cam = { k, x: sx - (sx - S.cam.x) * ff, y: sy - (sy - S.cam.y) * ff };
      if (suave && !quieto()) viaja(cam, 300); else { Object.assign(S.cam, cam); pinta(); }
    }
    function encuadra(aviso_) {
      // «Ver todo», como en Prezi: la cámara se aleja hasta que se ve el esquema entero (todo escala, nada se recoloca)
      if (!S.L) return; const cam = encuadre(S.L.pos, aviso_ ? .12 : S.L.kmin, S.L.kmax, S.L.enfoque, S.L.fondo.rot, aviso_ ? false : S.L.arriba, S.L.medioY, S.L.caja, aviso_ ? false : S.L.soloAncho);
      viaja(cam, quieto() ? 0 : 700); if (aviso_) return;
      if (aviso_) { const { W, H } = tam(), m = margenes(), n = [...S.nodos.values()].filter(N => N.vis && S.L.pos[N.id]).filter(N => { const p = S.L.pos[N.id], x = (p.x + (p.ox || 0)) * cam.k + cam.x, y = (p.y + (p.oy || 0)) * cam.k + cam.y; return x < m.l - 4 || x > W - m.r + 4 || y < m.t - 4 || y > H - m.b + 4; }).length; if (n) avisa('Encuadrar', n === 1 ? 'Una idea queda fuera de la vista' : n + ' ideas quedan fuera de la vista', 'Arrastra para verlas', 2400); }
    }
    // la cámara hacia unas ideas (lo nuevo), sin alejarse por debajo de un zoom legible
    // kf: con ese zoom, sin acercar (en «Ponte a prueba» la cámara no se acerca: se correría y dejaría fuera el centro)
    function camaraA(ids, cam, pos, kf) {
      const { W, H } = tam(), m = margenes(), aw = W - m.l - m.r, ah = H - m.t - m.b, k = kf != null ? kf : Math.max(cam.k, S.forma === 'ideas' ? cam.k : Math.min(.85, (S.L && S.L.kmax) || 1));
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      ids.forEach(id => { const N = S.nodos.get(id), p = (pos || {})[id] || (N && { x: N.tx, y: N.ty, ox: N.tox, oy: N.toy, lado: N.lado }); if (!N || !p || p.fuera) return; const c = cajaTodo(N, p.lado || N.lado).map(v => v * k), X = (p.x + (p.ox || 0)) * k, Y = (p.y + (p.oy || 0)) * k; x0 = Math.min(x0, X + c[0]); x1 = Math.max(x1, X + c[2]); y0 = Math.min(y0, Y + c[1]); y1 = Math.max(y1, Y + c[3]); });
      if (x0 > x1) return cam;
      let x = k === cam.k ? cam.x : m.l + aw / 2 - (x0 + x1) / 2, y = k === cam.k ? cam.y : m.t + ah / 2 - (y0 + y1) / 2;
      // si ya se ve todo, no se mueve; si no, lo justo para que entre (y si no cabe, desde su principio)
      if (x + x0 < m.l) x = m.l - x0; if (x + x1 > W - m.r) x = x1 - x0 > aw ? m.l - x0 : W - m.r - x1;
      if (y + y0 < m.t) y = m.t - y0; if (y + y1 > H - m.b) y = y1 - y0 > ah ? m.t - y0 : H - m.b - y1;
      return { x, y, k, cabe: x1 - x0 <= aw + 1 && y1 - y0 <= ah + 1 };
    }
    // «Ponte a prueba»: los huecos y el centro, todos dentro del área útil (sobre el banco y bajo la cabecera). Si no caben con el zoom que hay,
    // se aleja (hasta el mínimo de la forma; en las formas de columnas, como mucho a 0,8, porque los rótulos no encogen)
    function camaraPrueba(ids, base, pos) {
      const C = E.centro && S.nodos.get(E.centro.id), P = pos || (S.L && S.L.pos) || {};
      if (C && P[C.id] && !P[C.id].fuera && !ids.includes(C.id)) ids = ids.concat(C.id);
      const fijos = S.L && S.L.fijos && S.forma !== 'mapa', kmin = Math.min(base.k, Math.max((S.L && S.L.kmin) || .5, fijos ? .8 : .45));
      let cam = camaraA(ids, base, pos, base.k);
      for (let k = base.k * .92; !cam.cabe && k >= kmin - 1e-6; k *= .92) cam = camaraA(ids, base, pos, Math.max(k, kmin));
      return cam;
    }
    function enfoca(ids, o) {
      o = o || {}; ids = [].concat(ids || []).filter(id => S.nodos.get(id) && S.nodos.get(id).vis); if (!ids.length) return false;
      viaja(camaraA(ids, Object.assign({}, S.cam)), quieto() ? 0 : 750, despeja);
      if (o.halo !== false) halo(ids, o.dura);
      return true;
    }
    // «nuevo»: un halo verde que dura unos segundos (o hasta que la tocas)
    function halo(ids, dura) { ids.forEach(id => { const N = S.nodos.get(id); if (!N) return; N.el.classList.add('nuevo'); clearTimeout(N.tHalo); N.tHalo = setTimeout(() => N.el.classList.remove('nuevo'), dura || 9000); }); }

    // ---------- ponte a prueba ----------
    // o.ids (o o.solo): solo esas piezas se vuelven huecos (la app lo usa para «Repásalas»)
    function prueba(o) {
      o = o || {}; cierra(); S.nodos.forEach(N => N.el.classList.remove('pieza'));
      const vale = i => i && !i.centro && !i.pregunta && S.nodos.get(i.id) && S.nodos.get(i.id).vis;
      const pedidas = [].concat(o.ids || o.solo || []).map(String).filter((id, k, xs) => xs.indexOf(id) === k).map(porId).filter(vale);
      const cand = pedidas.length ? pedidas : E.ideas.filter(i => vale(i) && !i.mia && !S.nodos.get(i.id).el.classList.contains('baldas'));
      if (!pedidas.length && cand.length < 3) return avisa('Ponte a prueba', 'Aún hay pocas ideas para ponerte a prueba', 'Tira de algún hilo y vuelve');
      S.rondas++;
      // se avisa antes de elegir los huecos: la app esconde su franja y el visor cambia de alto; los huecos se eligen ya con el alto final
      if (!S.prueba) emite('prueba', true);
      const pesa = i => (S.repaso[i.id] || 0) * 100 + grado(i.id) * 3 + hash(i.id + S.rondas) * 8 - (S.acertadas && S.acertadas.has(i.id) ? 40 : 0);
      const n = pedidas.length ? Math.min(pedidas.length, 8) : lim(Math.round(cand.length * .35), 3, 6);
      // primero se monta el banco (vacío) para saber cuánto alto queda; los huecos se eligen entre lo que se ve sin desplazarse
      S.prueba = { huecos: cand.slice(0, n).map(i => i.id), hechos: new Set(), fallos: 0, sel: null, pista: true, repaso: !!pedidas.length }; cont.classList.add('prueba'); pintaBanco();
      let pool = cand;
      if (S.L && !pedidas.length) {
        // la cámara de la prueba enseña el centro: los huecos se eligen entre lo que se ve con él
        const cam0 = encuadre(S.L.pos, S.L.kmin, S.L.kmax, S.L.enfoque, S.L.fondo.rot, S.L.arriba, S.L.medioY, S.L.caja, S.L.soloAncho), cam = camaraPrueba([], cam0), { W, H } = tam(), m = margenes();
        const vistos = cam => cand.filter(i => { const p = S.L.pos[i.id], N = S.nodos.get(i.id); if (!p || p.fuera) return false; const x = p.x * cam.k + cam.x + (p.ox || 0), y = p.y * cam.k + cam.y + (p.oy || 0), c = N ? cajaEt(N, p.lado || N.lado) : [0, -10, 0, 10]; return x > m.l && x < W - m.r && y + Math.min(-8, c[1]) > m.t && y + Math.max(8, c[3]) < H - m.b; });
        let ve = vistos(cam);
        // si con el centro se ven pocas, se prueba con el centro más arriba o más abajo (en el móvil, el esquema es más alto que la pantalla)
        const Cp = S.L.pos[E.centro.id];
        if (ve.length < 3 && Cp && !Cp.fuera) { const NC = S.nodos.get(E.centro.id), cc = NC ? cajaEt(NC, Cp.lado || NC.lado) : [0, -10, 0, 10], cy = Cp.y * cam.k + (Cp.oy || 0); [.08, .25, .45, .65, .85].forEach(f => { const yy = m.t + (H - m.t - m.b) * f - cy, c2 = { k: cam.k, x: cam.x, y: lim(yy, H - m.b - cy - Math.max(10, cc[3]), m.t - cy - Math.min(-10, cc[1])) }, v2 = vistos(c2); if (v2.length > ve.length) ve = v2; }); }
        if (ve.length) pool = ve; // lo de fuera de la vista solo entra si cabe con el centro (más abajo)
      }
      // huecos que se distingan: como mucho uno por rótulo (cinco «Las posturas» iguales eran una lotería); en la línea del tiempo,
      // dos del mismo rótulo valen si su año es distinto (el sitio en el eje lo dice). En «Repásalas» van las que se piden.
      const pistaDe = i => { const N = S.nodos.get(i.id); return (N && N.el.querySelector('b').dataset.pista) || rotulo(i.papel); };
      let huecos;
      if (pedidas.length) huecos = pool.slice(0, Math.min(n, pool.length)).map(i => i.id);
      else {
        const orden = pool.slice().sort((a, b) => pesa(b) - pesa(a)), vistas = new Map(); huecos = [];
        orden.forEach(i => { if (huecos.length >= n) return; const k = pistaDe(i), ya = vistas.get(k) || []; if (!ya.length || (S.forma === 'tiempo' && ya.length < 2 && anoTramo(i) && !ya.some(j => anoTramo(j) === anoTramo(i)))) { ya.push(i); vistas.set(k, ya); huecos.push(i.id); } });
        // con muy pocos rótulos a la vista: se repite un rótulo si el año distingue los huecos, luego como mucho dos iguales (valen las dos),
        // luego otro rótulo aunque haya que desplazarse
        const falta = () => huecos.length < Math.min(3, n), cuenta = k => huecos.filter(id => pistaDe(porId(id)) === k).length;
        const llave = i => pistaDe(i) + '|' + (anoTramo(i) || ''), iguales = i => huecos.filter(id => llave(porId(id)) === llave(i)).length;
        if (falta()) orden.forEach(i => { if (falta() && !huecos.includes(i.id) && anoTramo(i) && !iguales(i)) huecos.push(i.id); }); // el año las distingue
        if (falta()) orden.forEach(i => { if (falta() && !huecos.includes(i.id) && iguales(i) < 2) huecos.push(i.id); }); // como mucho dos iguales (intercambiables)
        // otro rótulo fuera de la vista, solo si cabe en la cámara con el centro y los demás huecos (nada queda fuera ni bajo el banco)
        const cabenCon = ids => !S.L || camaraPrueba(ids, encuadre(S.L.pos, S.L.kmin, S.L.kmax, S.L.enfoque, S.L.fondo.rot, S.L.arriba, S.L.medioY, S.L.caja, S.L.soloAncho)).cabe;
        if (falta()) cand.slice().sort((a, b) => pesa(b) - pesa(a)).forEach(i => { if (falta() && !huecos.includes(i.id) && !cuenta(pistaDe(i)) && cabenCon(huecos.concat(i.id))) huecos.push(i.id); });
        // si no, un tercero igual a la vista (todos los iguales son intercambiables); y si ni eso, cualquiera a la vista
        if (falta()) orden.forEach(i => { if (falta() && !huecos.includes(i.id) && iguales(i) < 3) huecos.push(i.id); });
        if (falta()) orden.forEach(i => { if (falta() && !huecos.includes(i.id)) huecos.push(i.id); });
        if (huecos.length < 2) cand.slice().sort((a, b) => pesa(b) - pesa(a)).forEach(i => { if (huecos.length < Math.min(3, n) && !huecos.includes(i.id) && !cuenta(pistaDe(i))) huecos.push(i.id); }); // último recurso
      }
      // sin cartel flotante (tapaba el primer hueco): cómo se juega va en la cabecera del banco hasta la primera pieza
      // si aún quedan dos huecos con el mismo rótulo, el año los distingue (y el hueco lo dice);
      // si ni eso, son intercambiables (comprueba acepta cualquiera de las dos)
      const sufijo = {}, grupos_ = {}; huecos.forEach(id => { const k = pistaDe(porId(id)); (grupos_[k] = grupos_[k] || []).push(id); });
      Object.values(grupos_).forEach(xs => { if (xs.length < 2) return; const as = xs.map(id => anoTramo(porId(id))); xs.forEach((id, j) => { if (as[j] && as.filter(a => a === as[j]).length === 1) sufijo[id] = as[j]; }); });
      S.prueba = { huecos, hechos: new Set(), fallos: 0, sel: null, aLaPrimera: new Set(huecos), pista: true, repaso: !!pedidas.length, sufijo };
      aviso.classList.remove('on'); cont.classList.add('prueba'); marcaHuecos(); pintaBanco(); pintaFormas();
      // se recoloca con lo que miden los huecos (un hueco con año ocupa dos líneas) y la cámara los enseña
      aplica(S.forma, { enfoca: huecos });
    }
    function marcaHuecos() { S.nodos.forEach(N => { const h = !!S.prueba && S.prueba.huecos.includes(N.id) && !S.prueba.hechos.has(N.id); N.el.classList.toggle('hueco', h); N.el.classList.toggle('listo', h && !!S.prueba.sel); N.el.querySelector('b').dataset.sufijo = (h && S.prueba.sufijo && S.prueba.sufijo[N.id]) || ''; }); }
    function salPrueba() { S.prueba = null; S.nodos.forEach(N => N.el.classList.remove('pieza')); resalta(); cont.classList.remove('prueba'); aviso.classList.remove('on'); marcaHuecos(); banco.innerHTML = ''; pintaFormas(); if (S.recoloca) { S.recoloca = false; aplica(S.forma); } else encuadra(); emite('prueba', false); }
    function pintaBanco() {
      const P = S.prueba; if (!P) return;
      const hechos = P.hechos.size, total = P.huecos.length;
      if (hechos === total) {
        const primera = [...P.aLaPrimera].filter(id => P.hechos.has(id)).length;
        S.acertadas = new Set(P.huecos.filter(id => P.aLaPrimera.has(id)));
        const txt = P.vistas ? (primera ? `Acertaste ${primera} de ${total}; las demás te las he enseñado y vuelven en la próxima ronda. ` : 'Te las he enseñado: vuelven en la próxima ronda. ') : primera === total ? 'Te lo sabes. ' : 'Las que fallaste vuelven en la próxima ronda. ';
        const A = P.abierta || (P.abierta = preguntaAbierta()), C = P.comparada;
        banco.innerHTML = `<div class="bcab"><b>Esquema completo</b><span>${P.vistas && !primera ? '' : `<b>${primera} de ${total}</b> a la primera`}</span></div>` +
          (A ? `<div class="abierta"><div class="k">Ahora con tus palabras</div><p class="q">${esc(A.q)}</p><textarea rows="3" placeholder="Escribe aquí, sin mirar">${esc(P.texto || '')}</textarea>` +
            (C ? listaPiezas(C) : '') +
            `<p class="acc"><button data-compara class="${C ? '' : 'pri'}">${C ? 'Compara otra vez' : 'Compara con el esquema'}</button>${C && P.texto ? `<button data-nota>${P.guardada ? 'Guardado en tu nota' : 'Guárdalo en tu nota'}</button>` : ''}</p></div>` : '') +
          `<p class="fin">${txt}<button data-otra>Otra ronda</button><button data-sal>Volver al esquema</button></p>`;
        banco.querySelector('[data-otra]').onclick = () => prueba(); banco.querySelector('[data-sal]').onclick = salPrueba;
        if (A) {
          const ta = banco.querySelector('textarea'); ta.oninput = () => { P.texto = ta.value; P.guardada = false; };
          banco.querySelector('[data-compara]').onclick = () => { P.texto = ta.value; P.comparada = compara(P.texto, A); muestraPiezas(A.piezas); pintaBanco(); }; // la cámara no se mueve: el esquema sigue donde lo dejaste
          const bn = banco.querySelector('[data-nota]'); if (bn) bn.onclick = () => guardaRespuesta(A, P);
          banco.querySelectorAll('[data-ir]').forEach(li => li.onclick = () => enfoca([li.dataset.ir]));
        }
        return;
      }
      const orden = P.huecos.slice().sort((a, b) => hash(a + S.rondas) - hash(b + S.rondas));
      banco.innerHTML = `<div class="bcab"><b>${P.repaso ? 'Repasa: ¿qué va en cada hueco?' : '¿Qué va en cada hueco?'}${P.pista && !P.hechos.size && !P.fallos ? '<small class="pista">Toca una pieza y luego su hueco, o arrástrala</small>' : ''}</b><span><b>${hechos} de ${total}</b>${P.fallos ? ` · ${P.fallos} ${P.fallos === 1 ? 'fallo' : 'fallos'}` : ''} · <button data-ver style="color:var(--gris);font:inherit;border-bottom:1px solid var(--borde)">Enséñamelas</button></span></div><div class="fichas">${orden.map(id => `<button data-o="${esc(id)}" class="${P.hechos.has(id) ? 'usada' : ''}${P.sel === id ? ' sel' : ''}">${esc(porId(id).titulo)}</button>`).join('')}</div>`;
      banco.querySelector('[data-ver]').onclick = () => { P.huecos.forEach(id => { if (!P.hechos.has(id)) { P.hechos.add(id); P.aLaPrimera.delete(id); P.vistas = true; } }); marcaHuecos(); pintaBanco(); };
      banco.querySelectorAll('[data-o]').forEach(b => {
        b.onpointerdown = e => {
          e.preventDefault(); const x0 = e.clientX, y0 = e.clientY; let fant = null;
          const mueve = ev => { if (!fant && Math.hypot(ev.clientX - x0, ev.clientY - y0) > 6) { fant = document.createElement('div'); fant.className = 'esq-fantasma'; fant.textContent = b.textContent; document.body.appendChild(fant); P.sel = b.dataset.o; marcaHuecos(); } if (fant) { fant.style.left = ev.clientX + 'px'; fant.style.top = ev.clientY + 'px'; const t = document.elementFromPoint(ev.clientX, ev.clientY), n = t && t.closest && t.closest('.esq-idea'); S.nodos.forEach(N => N.el.classList.toggle('destino', !!n && N.el === n)); } };
          const suelta = ev => { removeEventListener('pointermove', mueve); removeEventListener('pointerup', suelta); removeEventListener('pointercancel', suelta);
            if (fant) { fant.remove(); S.nodos.forEach(N => N.el.classList.remove('destino')); const t = document.elementFromPoint(ev.clientX, ev.clientY), n = t && t.closest && t.closest('.esq-idea'); if (n) comprueba(b.dataset.o, n.dataset.id); else { P.sel = null; marcaHuecos(); pintaBanco(); } }
            else { P.sel = P.sel === b.dataset.o ? null : b.dataset.o; marcaHuecos(); pintaBanco(); } };
          addEventListener('pointermove', mueve); addEventListener('pointerup', suelta); addEventListener('pointercancel', suelta);
        };
      });
    }
    // la pregunta abierta del final, tipo examen, hecha con las piezas del esquema (sin IA): qué pide y qué piezas debería usar
    function preguntaAbierta() {
      const c = E.ideas.find(i => i.centro); if (!c) return null;
      const esPreg = /\?\s*$/.test(c.titulo), T = esPreg ? `la pregunta «${c.titulo.trim()}»` : `«${c.titulo.replace(/[.]+$/, '')}»`;
      const deC = new Set(E.relaciones.filter(r => r.a === c.id || r.b === c.id).map(r => (r.a === c.id ? r.b : r.a)));
      const vale = i => !i.centro && !i.mia && !i.pregunta && S.nodos.get(i.id) && S.nodos.get(i.id).vis !== false;
      const peso = i => (deC.has(i.id) ? 10 : 0) + grado(i.id) * 2 + (S.prueba && S.prueba.huecos.includes(i.id) ? 4 : 0) + (i.estado === 'comprobado' ? 1 : 0);
      const de = (f, n) => E.ideas.filter(i => vale(i) && f(rol(i))).sort((a, b) => peso(b) - peso(a)).slice(0, n);
      const post = de(r => r === 'postura', 3), antes = de(r => r === 'antes', 2), desp = de(r => r === 'despues' || r === 'luego', 1), voz = de(r => r === 'voz', 2);
      if (post.length >= 2) return { q: `Explica en tres líneas qué responden dos posturas a ${T} y en qué se separan.`, piezas: post, min: 2 };
      if (E.tipo === 'tema' && antes.length && desp.length) return { q: `Desarrolla en tres líneas ${T}: sus causas y sus consecuencias.`, piezas: antes.concat(desp), min: Math.min(3, antes.length + desp.length) };
      if (antes.length >= 2 && desp.length) return { q: esPreg ? `Responde en tres líneas a ${T}: dos razones y lo que se sigue de ellas.` : `Explica en tres líneas por qué pasó ${T}: dos causas y una consecuencia.`, piezas: antes.concat(desp), min: 3 };
      if (antes.length + desp.length >= 2) return { q: esPreg ? `Responde en tres líneas a ${T}, apoyándote en lo que pasó antes y después.` : `Explica en tres líneas cómo se llegó a ${T} y qué vino después.`, piezas: antes.concat(desp), min: 2 };
      if (voz.length >= 2) return { q: `Explica en tres líneas qué dicen sobre ${T} dos fuentes distintas y en qué no coinciden.`, piezas: voz, min: 2 };
      const xs = de(() => true, 3); return xs.length >= 2 ? { q: esPreg ? `Responde en tres líneas a ${T} con tres ideas del esquema.` : `Explica ${T} en tres líneas con tres ideas del esquema.`, piezas: xs, min: Math.min(3, xs.length) } : null;
    }
    const VACIAS = new Set('sobre entre desde hasta donde cuando porque pero para segun quien tiene tenia todos todas esta este estos estas otra otro otros otras mucho mucha muchos nada cada tambien siglo siglos años antes despues luego aunque mientras habia hacia fueron puede sigue nunca siempre'.split(' '));
    const raices = t => sinAc(t).replace(/[^a-z0-9ñ ]+/g, ' ').split(/\s+/).filter(w => (w.length >= 5 && !VACIAS.has(w)) || /^\d{3,4}$/.test(w)).map(w => (/^\d/.test(w) ? w : w.slice(0, 5)));
    function compara(texto, A) {
      const mias = new Set(raices(texto));
      return A.piezas.map(i => {
        const propios = (i.texto || '').match(/(?:^|[^.!?]\s)([A-ZÁÉÍÓÚÑ][a-záéíóúñ]{3,})/g) || [];
        const ks = new Set(raices(i.titulo).concat(raices(propios.join(' ')), raices(anoCorto(i)), raices(i.lema || '').slice(0, 3)));
        return { id: i.id, titulo: i.titulo, lema: (i.lema || i.texto || '').trim(), usada: [...ks].some(k => mias.has(k)) };
      });
    }
    // sin IA no se puede juzgar una respuesta: solo se dice qué piezas del esquema nombras y cuáles no, con su texto entero
    function listaPiezas(C) {
      const li = x => `<li class="${x.usada ? 'si' : 'no'}" data-ir="${esc(x.id)}"><b>${esc(x.titulo)}</b>${x.lema ? `<small>${esc(x.lema)}</small>` : ''}</li>`, si = C.filter(x => x.usada), no = C.filter(x => !x.usada);
      return `<div class="compara">${si.length ? `<p class="k">Piezas que nombras</p><ul>${si.map(li).join('')}</ul>` : ''}${no.length ? `<p class="k">Piezas que no</p><ul>${no.map(li).join('')}</ul>` : ''}<p class="honesto">Esto mira qué piezas usas, no si tu respuesta es correcta.</p></div>`;
    }
    // las piezas que debería haber usado se encienden en el esquema; lo demás se apaga
    function muestraPiezas(xs) {
      const ids = new Set(xs.map(i => i.id)); S.nodos.forEach(N => N.el.classList.toggle('apaga', !ids.has(N.id) && !N.i.centro)); S.lazos.forEach(l => l.el.classList.toggle('apaga', !(ids.has(l.a) || ids.has(l.b))));
      S.nodos.forEach(N => N.el.classList.toggle('pieza', ids.has(N.id)));
    }
    function guardaRespuesta(A, P) {
      const c = E.ideas.find(i => i.centro), N = c && S.nodos.get(c.id); if (!N) return;
      const txt = P.texto.trim(); if (!txt) return;
      c.nota = (c.nota && !c.nota.includes(txt) ? c.nota + '\n\n' : '') + (c.nota && c.nota.includes(txt) ? c.nota : A.q + '\n' + txt);
      S.est.notas[c.id] = c.nota; pintaNodo(N); mide(N); despeja(); S.recoloca = true; emite('nota', { id: c.id, texto: c.nota, idea: c }); cambio();
      P.guardada = true; pintaBanco();
    }
    function comprueba(opc, id) {
      const P = S.prueba; if (!P || !P.huecos.includes(id) || P.hechos.has(id)) return;
      let N = S.nodos.get(id);
      // dos huecos que no se distinguen (mismo rótulo y, en la línea del tiempo, mismo año): vale cualquiera de las dos piezas;
      // se cambian de sitio para que en el hueco quede la que pusiste
      const O = S.nodos.get(opc), pistaN = X => X && (X.el.querySelector('b').dataset.pista + (X.el.querySelector('b').dataset.sufijo || ''));
      if (opc !== id && O && P.huecos.includes(opc) && !P.hechos.has(opc) && pistaN(O) === pistaN(N) && (S.forma !== 'tiempo' || anoDe(O.i) === anoDe(N.i))) {
        ['x', 'y', 'tx', 'ty', 'ox', 'oy', 'tox', 'toy'].forEach(k => { const t = O[k]; O[k] = N[k]; N[k] = t; });
        if (O.lado !== N.lado) { const lo = O.lado, ln = N.lado; O.el.classList.replace(lo, ln); N.el.classList.replace(ln, lo); O.lado = ln; N.lado = lo; }
        if (S.L && S.L.pos[opc] && S.L.pos[id]) { const t = S.L.pos[opc]; S.L.pos[opc] = S.L.pos[id]; S.L.pos[id] = t; }
        id = opc; N = O; pinta(); despejaLuego();
      }
      if (opc === id) { P.hechos.add(id); P.sel = null; N.el.classList.remove('acierta'); void N.el.offsetWidth; N.el.classList.add('acierta'); setTimeout(() => N.el.classList.remove('acierta'), 1300); }
      // «a la primera» cuenta piezas: falla la pieza que pusiste mal, no el hueco donde cayó (ese aún puede acertarse con su pieza a la primera)
      else { P.fallos++; P.aLaPrimera.delete(opc); S.repaso[opc] = (S.repaso[opc] || 0) + 1; S.repaso[id] = (S.repaso[id] || 0) + .5; P.sel = null; N.el.classList.remove('falla'); void N.el.offsetWidth; N.el.classList.add('falla'); }
      marcaHuecos(); pintaBanco();
    }

    // ---------- gestos: ratón, trackpad y táctil ----------
    const dedoMovil = e => e.pointerType !== 'mouse' && esMovil();
    const inercia = { raf: 0, v: null };
    // el esquema no se escapa: en el móvil, lo que se ve siempre toca el esquema (al menos un 30 % de la pantalla con ideas a cada lado)
    function limitaCam() {
      const { W, H } = tam(); let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      S.nodos.forEach(N => { if (N.vis === false || !N.el || N.el.classList.contains('fuera')) return; const [sx, sy] = pantN(N); x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy); });
      if (!isFinite(x0)) return false; let dx = 0, dy = 0;
      if (x1 - x0 > W * .9) { if (x0 > W * .3) dx = W * .3 - x0; if (x1 < W * .7) dx = W * .7 - x1; } // solo si es más ancho que la pantalla
      if (y0 > H * .35) dy = H * .35 - y0; if (y1 < H * .65) dy = H * .65 - y1;
      S.cam.x += dx; S.cam.y += dy; return Math.abs(dy) > .5;
    }
    const anchoEsq = () => { let a = Infinity, z = -Infinity; S.nodos.forEach(N => { if (N.vis === false || !N.el || N.el.classList.contains('fuera')) return; const [sx] = pantN(N); a = Math.min(a, sx); z = Math.max(z, sx); }); return isFinite(a) ? z - a : 0; };
    const punteros = new Map(); let gesto = null, ultimoToque = { t: 0, x: 0, y: 0 }, tLargo = 0;
    const local = e => { const r = lienzo.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const nodoEn = (cx, cy) => { const t = document.elementFromPoint(cx, cy); const n = t && t.closest && t.closest('.esq-idea'); return n && cont.contains(n) ? S.nodos.get(n.dataset.id) : null; };
    lienzo.addEventListener('pointerdown', e => {
      if (e.button > 0) return;
      try { lienzo.setPointerCapture(e.pointerId); } catch (err) { } punteros.set(e.pointerId, local(e));
      cancelAnimationFrame(inercia.raf); inercia.v = null;
      if (punteros.size === 2 && dedoMovil(e)) { clearTimeout(tLargo); return; } // móvil (08-12-2026): sin pellizco; el tamaño se cambia con «Ver todo» y los botones
      if (punteros.size === 2) { clearTimeout(tLargo); const [a, b] = [...punteros.values()]; gesto = { tipo: 'pellizco', d0: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, m0: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], cam0: Object.assign({}, S.cam) }; trazo.setAttribute('d', ''); return; }
      if (S.anim) { cancelAnimationFrame(S.anim.raf); S.anim = null; }
      const [x, y] = local(e), asa = e.target.closest('.asa'), nod = e.target.closest('.esq-idea');
      const N = nod && S.nodos.get(nod.dataset.id);
      if (asa && N && !S.prueba) gesto = { tipo: 'une', N, x0: x, y0: y };
      else if (N) { gesto = { tipo: 'nodo', N, x0: x, y0: y, movido: false, wx0: N.x, wy0: N.y, cam0: Object.assign({}, S.cam), dedo: e.pointerType !== 'mouse' && esMovil() }; if (e.pointerType !== 'mouse' && !S.prueba) tLargo = setTimeout(() => { if (gesto && gesto.tipo === 'nodo' && !gesto.movido) { gesto = { tipo: 'une', N, x0: x, y0: y }; N.el.classList.add('foco'); if (navigator.vibrate) try { navigator.vibrate(12); } catch (err) { } } }, 520); }
      else { gesto = { tipo: 'pan', x0: x, y0: y, cam0: Object.assign({}, S.cam), movido: false }; lienzo.classList.add('arrastra'); if (e.pointerType !== 'mouse') tLargo = setTimeout(() => { if (gesto && gesto.tipo === 'pan' && !gesto.movido) { const [wx, wy] = aMundo(x, y); gesto = null; nuevaMia(wx, wy, x, y); } }, 600); }
    });
    lienzo.addEventListener('pointermove', e => {
      if (!punteros.has(e.pointerId)) { // ratón sin pulsar: realce al pasar
        if (e.pointerType === 'mouse' && !gesto) { const n = e.target.closest && e.target.closest('.esq-idea'), id = n ? n.dataset.id : null; if (id !== S.hover) { S.hover = id; if (!S.foco) resalta(); } }
        return;
      }
      punteros.set(e.pointerId, local(e));
      if (!gesto) return;
      const [x, y] = local(e);
      if (gesto.tipo === 'pellizco' && punteros.size >= 2) {
        const [a, b] = [...punteros.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], c0 = gesto.cam0;
        const k = lim(c0.k * d / gesto.d0, .12, 3.2), f = k / c0.k;
        S.cam.k = k; S.cam.x = m[0] - (gesto.m0[0] - c0.x) * f; S.cam.y = m[1] - (gesto.m0[1] - c0.y) * f; pinta(); return;
      }
      if (gesto.tipo === 'pan') { if (Math.hypot(x - gesto.x0, y - gesto.y0) > 4) { gesto.movido = true; clearTimeout(tLargo); }
        if (dedoMovil(e)) { // móvil: el dedo recorre en un solo sentido (el que empieza), sin salirse del esquema, y al soltar sigue un poco
          if (!gesto.eje && gesto.movido) gesto.eje = Math.abs(y - gesto.y0) >= Math.abs(x - gesto.x0) * .8 || anchoEsq() <= tam().W * .9 ? 'y' : 'x'; // de lado solo si el esquema es más ancho que la pantalla
          const px = gesto.cam0.x + (gesto.eje === 'x' ? x - gesto.x0 : 0), py = gesto.cam0.y + (gesto.eje === 'x' ? 0 : y - gesto.y0);
          const t = performance.now(), u = gesto.u || { t, x: S.cam.x, y: S.cam.y }; gesto.vel = { x: (px - u.x) / Math.max(8, t - u.t), y: (py - u.y) / Math.max(8, t - u.t) }; gesto.u = { t, x: px, y: py };
          S.cam.x = px; S.cam.y = py; limitaCam(); pinta(); return;
        }
        S.cam.x = gesto.cam0.x + x - gesto.x0; S.cam.y = gesto.cam0.y + y - gesto.y0; pinta(); }
      else if (gesto.tipo === 'nodo') {
        if (!gesto.movido && Math.hypot(x - gesto.x0, y - gesto.y0) > 5) { gesto.movido = true; clearTimeout(tLargo); }
        // en el móvil, deslizar el dedo sobre una idea recorre el esquema (no la arrastra: así se montaba una idea encima de otra sin querer)
        if (gesto.movido && gesto.dedo) { const eje = Math.abs(y - gesto.y0) >= Math.abs(x - gesto.x0) * .8 || anchoEsq() <= tam().W * .9 ? 'y' : 'x'; gesto = { tipo: 'pan', x0: gesto.x0, y0: gesto.y0, cam0: gesto.cam0, movido: true, eje }; lienzo.classList.add('arrastra'); if (eje === 'x') S.cam.x = gesto.cam0.x + x - gesto.x0; else S.cam.y = gesto.cam0.y + y - gesto.y0; limitaCam(); pinta(); return; }
        if (gesto.movido) { const N = gesto.N; N.x = gesto.wx0 + (x - gesto.x0) / S.cam.k; N.y = gesto.wy0 + (y - gesto.y0) / S.cam.k; N.tx = N.x; N.ty = N.y; pinta(); }
      } else if (gesto.tipo === 'une') {
        const [sx, sy] = pantN(gesto.N); trazo.setAttribute('d', `M${sx},${sy}L${x},${y}`);
        const o = nodoEn(e.clientX, e.clientY); S.nodos.forEach(N => N.el.classList.toggle('destino', !!o && N === o && o !== gesto.N));
      }
    });
    const fin = e => {
      if (!punteros.has(e.pointerId)) return;
      punteros.delete(e.pointerId); clearTimeout(tLargo); lienzo.classList.remove('arrastra');
      if (!gesto) return;
      if (gesto.tipo === 'pellizco') { if (punteros.size === 0) { gesto = null; } else { const [p] = [...punteros.values()]; gesto = { tipo: 'pan', x0: p[0], y0: p[1], cam0: Object.assign({}, S.cam), movido: true }; } return; }
      const g = gesto; gesto = null; const [x, y] = local(e);
      if (g.tipo === 'une') { trazo.setAttribute('d', ''); S.nodos.forEach(N => N.el.classList.remove('destino')); const o = nodoEn(e.clientX, e.clientY); if (o && o !== g.N) une(g.N.id, o.id); else if (!S.foco) g.N.el.classList.remove('foco'); return; }
      if (g.tipo === 'nodo') {
        if (g.movido) { const N = g.N; (S.est.pos[S.forma] = S.est.pos[S.forma] || {})[N.id] = [Math.round(N.x + N.ox), Math.round(N.y + N.oy)]; N.x += N.ox; N.y += N.oy; N.ox = N.oy = N.tox = N.toy = 0; pinta(); despeja(); zoomBoton(); emite('mover', { id: N.id, forma: S.forma, x: Math.round(N.x), y: Math.round(N.y) }); cambio(); return; }
        const id = g.N.id;
        if (S.prueba && S.prueba.sel && S.prueba.huecos.includes(id)) return comprueba(S.prueba.sel, id);
        if (S.uniendo && S.uniendo !== id) return une(S.uniendo, id);
        if (S.foco === id) return cierra();
        return abre(id);
      }
      if (g.tipo === 'pan' && g.movido && g.vel && dedoMovil(e)) { const v = { x: g.eje === 'x' ? g.vel.x : 0, y: g.eje === 'x' ? 0 : g.vel.y }; if (Math.hypot(v.x, v.y) > .15) { inercia.v = v; let t0 = performance.now(); const paso = t => { if (!inercia.v) return; const dt = Math.min(32, t - t0); t0 = t; S.cam.x += inercia.v.x * dt; S.cam.y += inercia.v.y * dt; const tope = limitaCam(); inercia.v.x *= Math.pow(.94, dt / 16); inercia.v.y *= Math.pow(.94, dt / 16); pinta(); if (tope || Math.hypot(inercia.v.x, inercia.v.y) < .02) { inercia.v = null; return; } inercia.raf = requestAnimationFrame(paso); }; inercia.raf = requestAnimationFrame(paso); } return; }
      if (g.tipo === 'pan' && !g.movido) {
        const ahora = performance.now();
        if (ahora - ultimoToque.t < 320 && Math.hypot(x - ultimoToque.x, y - ultimoToque.y) < 24) { ultimoToque.t = 0; const [wx, wy] = aMundo(x, y); return nuevaMia(wx, wy, x, y); }
        ultimoToque = { t: ahora, x, y };
        if (S.foco || S.uniendo) cierra();
      }
    };
    lienzo.addEventListener('pointerup', fin); lienzo.addEventListener('pointercancel', fin);
    lienzo.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && S.hover && !gesto) { S.hover = null; if (!S.foco) resalta(); } });
    lienzo.addEventListener('wheel', e => {
      e.preventDefault(); const [x, y] = local(e);
      const rueda = e.deltaMode !== 0 || (e.deltaX === 0 && Math.abs(e.deltaY) >= 50 && Number.isInteger(e.deltaY));
      if (e.ctrlKey || e.metaKey || rueda) zoomEn(x, y, Math.exp(-e.deltaY * (e.ctrlKey ? .012 : .0022) * (e.deltaMode === 1 ? 30 : 1)));
      else { S.cam.x -= e.deltaX; S.cam.y -= e.deltaY; pinta(); }
    }, { passive: false });
    let gk0 = 1; // Safari: pellizco del trackpad
    lienzo.addEventListener('gesturestart', e => { e.preventDefault(); gk0 = S.cam.k; });
    lienzo.addEventListener('gesturechange', e => { e.preventDefault(); if (esMovil()) return; const [x, y] = local(e); zoomEn(x, y, gk0 * e.scale / S.cam.k); });
    lienzo.addEventListener('dblclick', e => e.preventDefault());
    const teclas = e => {
      if (/input|textarea/i.test((e.target || {}).tagName || '') || !cont.isConnected) return;
      if (!cont.contains(document.activeElement) && document.activeElement !== document.body) return;
      const fs = formasAqui();
      if (/^[1-7]$/.test(e.key) && fs[+e.key - 1]) { if (S.prueba) salPrueba(); forma(fs[+e.key - 1]); }
      else if (e.key === 'p') (S.prueba ? salPrueba() : prueba());
      else if (e.key === 'Escape') { if (S.prueba) salPrueba(); else cierra(); }
      else if (e.key === '0') encuadra(true);
      else if (e.key === '+' || e.key === '=') { const { W, H } = tam(); zoomEn(W / 2, H / 2, 1.3, true); }
      else if (e.key === '-') { const { W, H } = tam(); zoomEn(W / 2, H / 2, 1 / 1.3, true); }
    };
    document.addEventListener('keydown', teclas);
    let anchoPrevio = tam().W, tRs = 0;
    const ro = raiz.ResizeObserver ? new ResizeObserver(() => { clearTimeout(tRs); tRs = setTimeout(() => { const w = tam().W; const salto = (w <= 760) !== (anchoPrevio <= 760); anchoPrevio = w; aplica(S.forma, { rapido: true, sinCamara: false, enfoca: S.prueba ? S.prueba.huecos.filter(id => !S.prueba.hechos.has(id)) : null }); if (salto && S.prueba) marcaHuecos(); }, 120); }) : null;
    if (ro) ro.observe(cont);

    // ---------- un hilo nuevo: lo nuevo nace y se une a lo que ya había ----------
    // o: { pregunta: false (sin nodo de la pregunta), enfoca: false (sin mover la cámara), halo: false, forma: 'tiempo' (verlo en esa forma), aviso: false }
    function anade(hilo, o) {
      o = o || {};
      const nuevas = (hilo.ideas || []).map(e => normIdea(e)).filter(i => i.id && i.titulo && !i.centro && !E.ideas.some(x => x.id === i.id));
      const rels = (hilo.relaciones || hilo.rutas || []).map(normRel);
      // tu pregunta se convierte en un nodo del esquema, y de ella cuelga lo que trae
      let P = null;
      const q = String(hilo.q || '').trim();
      if (q && o.pregunta !== false && nuevas.length) { const id = 'q-' + Math.floor(hash(q) * 2176782336).toString(36); P = porId(id); if (!P) { P = normIdea({ id, titulo: q, papel: 'pregunta' }); P.pregunta = true; P.nueva = true; } }
      nuevas.forEach(i => { i.tirado = true; i.hiloQ = q; i.hiloId = P ? P.id : ''; });
      const yaEstaba = P && E.ideas.includes(P);
      E.ideas.push(...nuevas); if (P && !yaEstaba) E.ideas.push(P);
      const ids = new Set(E.ideas.map(i => i.id));
      rels.forEach(r => { if (ids.has(r.a) && ids.has(r.b)) E.relaciones.push(r); });
      ladoPorFecha(E, nuevas);
      if (P) {
        nuevas.forEach(i => E.relaciones.push({ a: P.id, b: i.id, tipo: 'trae', tipoTxt: 'trae', porque: '', mia: false }));
        if (!yaEstaba) { // la pregunta sale de la idea que más toca lo nuevo (o del centro)
          const cuenta_ = {}; rels.forEach(r => [r.a, r.b].forEach(x => { if (!nuevas.some(n => n.id === x) && x !== P.id) cuenta_[x] = (cuenta_[x] || 0) + 1; }));
          const ancla = Object.entries(cuenta_).sort((a, b) => b[1] - a[1]).map(x => x[0]).find(x => x !== E.centro.id && porId(x)) || E.centro.id;
          E.relaciones.push({ a: ancla, b: P.id, tipo: 'pregunta', tipoTxt: 'pregunta', porque: '', mia: false });
        }
      }
      colores();
      const nacen = nuevas.slice(); if (P && !yaEstaba) nacen.unshift(P);
      nacen.forEach(i => { const N = creaNodo(i), r = E.relaciones.find(z => (z.a === i.id && S.nodos.get(z.b) && !nacen.some(n => n.id === z.b)) || (z.b === i.id && S.nodos.get(z.a) && !nacen.some(n => n.id === z.a))), o_ = S.nodos.get(r ? (r.a === i.id ? r.b : r.a) : E.centro.id); N.x = o_.x; N.y = o_.y; N.ox = o_.ox; N.oy = o_.oy; });
      const nIds = nacen.map(i => i.id);
      if (q && o.aviso !== false && !P) avisa('Hilo nuevo', q, nuevas.length === 1 ? 'Una idea nueva se une a tu esquema' : nuevas.length + ' ideas nuevas se unen a tu esquema', 2400);
      const fo = o.forma ? FORMA_DE[sinAc(o.forma).replace(/[^a-z]/g, '')] || o.forma : S.forma, f = formasAqui().includes(fo) ? fo : formasAqui().includes(S.forma) ? S.forma : 'ideas';
      if (f !== S.forma) emite('forma', f);
      aplica(f, { nacen: nIds, enfoca: o.enfoca === false ? null : nIds });
      if (o.halo !== false) halo(nIds, o.dura);
      emite('cambio', estado());
      return nuevas.map(i => i.id);
    }
    let tDesde = 0;
    const formaValida = f => { if (!f) return null; if (f === 'suya') return formaAqui(); f = FORMA_DE[sinAc(f).replace(/[^a-z]/g, '')] || f; return formasAqui().includes(f) ? f : null; };
    function forma(f, o) {
      o = o || {}; clearTimeout(tDesde); f = formaValida(f); if (!f) return false;
      const d = formaValida(o.desde);
      if (d && d !== f) { if (d !== S.forma) { cierra(); aplica(d); } tDesde = setTimeout(() => forma(f), o.espera != null ? o.espera : 1500); return true; } // se ve el esquema y luego se transforma
      if (f === S.forma) return true; cierra(); aplica(f); emite('forma', f); return true;
    }
    // poner: ideas nuevas que nacen con animación. Acepta una lista de ideas, un hilo {q, ideas, relaciones},
    // una opción de docs/contenido ({texto, anade, relaciones}) o la salida de motor/articular.js con previo ({ideas, relaciones}).
    // El segundo argumento puede ser la lista de relaciones (forma antigua) o las opciones de anade.
    function poner(x, o) {
      if (!x) return [];
      const rels = Array.isArray(o) ? o : null; o = Array.isArray(o) ? {} : o || {};
      if (Array.isArray(x)) return anade({ ideas: x, relaciones: rels || o.relaciones || [] }, o);
      return anade({ q: x.q || x.pregunta || x.texto || x.entrada || '', ideas: x.ideas || x.anade || x.elementos || x.piezas || [], relaciones: x.relaciones || x.rutas || rels || [] }, o);
    }

    // al abrir: en su forma; con «desde», nace en esa (el mapa de ideas) y se transforma a la suya; con «nace», las ideas nacen una a una
    const f0 = formaValida(op.forma) || formaAqui(), d0 = formaValida(op.desde);
    const nacen0 = op.nace ? E.ideas.filter(i => !i.pregunta).map(i => i.id) : null;
    if (d0 && d0 !== f0) { aplica(d0, { rapido: true, nacen: nacen0 }); tDesde = setTimeout(() => forma(f0), op.espera != null ? op.espera : (op.nace ? 2200 : 1500)); }
    else aplica(f0, { rapido: true, nacen: nacen0 });
    if (formasDe(E).includes('mapa')) cargaMundo(op.mundo);

    const api = {
      forma: (f, o) => (f ? forma(f, o) : S.forma),
      formas: () => formasAqui(),
      suya: () => formaAqui(),
      prueba: (on, o) => (on === false ? salPrueba() : prueba(o)),
      anade, poner, enfoca, verComo: (f, o) => (f ? forma(f, o) : S.forma), on: (n, fn) => { (oyentes[n] = oyentes[n] || []).push(fn); return () => { oyentes[n] = oyentes[n].filter(g => g !== fn); }; },
      abre: id => abre(id, { vuela: true }), cierra, encuadra,
      estado, esquema: () => E, hilos: () => E.hilos.slice(),
      area: () => { const m = margenes(), { W, H } = tam(); return { t: m.t, b: H - m.b, l: m.l, r: W - m.r, W, H }; }, // el área útil, en px del contenedor
      destruye: () => {
        S.muerto = true; // lo que llegue tarde (el contorno del mundo, un temporizador) ya no pinta
        [tDesde, tRs, tDespeja, tAviso, tLargo].forEach(clearTimeout); S.nodos.forEach(N => clearTimeout(N.tHalo));
        if (ro) ro.disconnect(); document.removeEventListener('keydown', teclas); if (S.anim) cancelAnimationFrame(S.anim.raf);
        Object.keys(oyentes).forEach(k => delete oyentes[k]); cont.innerHTML = ''; cont.classList.remove('esq', 'prueba', 'con-ficha', 'con-barra'); delete cont.esquema;
      }
    };
    cont.esquema = api; // para las pruebas y para quien solo tenga el elemento
    return api;
  }

  raiz.Esquema = { LUGARES, crea, montar: (el, esquema, op) => crea(el, esquema, op), normaliza, formasDe: d => formasDe(d.ideas && d.centro ? d : normaliza(d)), formaDe: d => formaDe(d.ideas && d.centro ? d : normaliza(d)), FORMAS };
})(typeof window !== 'undefined' ? window : globalThis);
