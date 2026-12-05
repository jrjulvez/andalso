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
    mia: ['Lo tuyo', -1, 'mia', 'der']
  };
  const TIPO_PAPEL = { parada: 'parada', lugar: 'parada', jugador: 'jugadores', concepto: 'conceptos', obra: 'obras', idea: 'ideas', escena: 'escenas', autor: 'autores', postura: 'posturas', argumento: 'argumentos', actor: 'actores', interes: 'intereses' };
  const TIPOS = { explica: ['explica', 'lo explica'], provoca: ['provocó', 'lo provocó'], despues: ['después', 'antes'], sostiene: ['sostiene', 'lo sostiene'], responde: ['responde a', 'le responde'], depende: ['depende de', 'de ella depende'], contradice: ['contradice', 'lo contradice'], amplia: ['amplía', 'lo amplía'], ejemplo: ['ejemplo', 'es su ejemplo'], ruta: ['ruta', 'ruta'], tuya: ['tuya', 'tuya'] };
  const CAUSAL = new Set(['explica', 'provoca', 'despues']);
  const FORMAS = { ideas: 'Mapa de ideas', tiempo: 'Línea del tiempo', causa: 'Causa y efecto', mapa: 'Mapa', constelacion: 'Constelación', actores: 'Actores', campo: 'Campo' };
  const FORMA_DE = { mapa: 'mapa', plan: 'mapa', viaje: 'mapa', lugar: 'mapa', ciudad: 'mapa', campo: 'campo', futbol: 'campo', deporte: 'campo', constelacion: 'constelacion', filosofia: 'constelacion', pregunta: 'constelacion', ideas_: 'constelacion', museo: 'tiempo', historia: 'tiempo', tiempo: 'tiempo', linea: 'tiempo', geopolitica: 'actores', actores: 'actores', ciencia: 'causa', ia: 'causa', causa: 'causa', hecho: 'ideas', noticia: 'ideas', decision: 'ideas', ideas: 'ideas', esquema: 'ideas' };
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
      hilo: extra && extra.hilo, centro: !!(e.centro || e.lado === 'centro')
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
  function normaliza(d) {
    if (!d || typeof d !== 'object') throw new Error('Esquema vacío');
    d = JSON.parse(JSON.stringify(d));
    const E = { id: d.id || 'esquema', tipo: d.tipo || '', titulo: d.titulo || d.titulo_tema || d.entrada || '', sub: d.sub || d.subtitulo || '', estudiar: d.para_estudiar || null, forma: d.forma || '', visualizacion: d.visualizacion || d.escenario || '', ideas: [], relaciones: [], epocas: d.epocas || [], hilos: [], rotulos: d.papeles || {}, centro: null };
    if (Array.isArray(d.papeles)) { E.rotulos = {}; d.papeles.forEach(p => { if (p && p.id && p.nombre) E.rotulos[ALIAS[sinAc(p.id)] || sinAc(p.id)] = p.nombre; }); }
    if (d.escenario && typeof d.escenario === 'object') { E.visualizacion = d.escenario.principal || ''; E.otras = d.escenario.otras || []; if (Array.isArray(d.escenario.salas) && !E.epocas.length) E.epocas = d.escenario.salas; }
    if (Array.isArray(d.salas) && !E.epocas.length) E.epocas = d.salas;
    E.epocas = E.epocas.map(e => ({ n: e.n || e.nombre, desde: e.desde, hasta: e.hasta, txt: e.txt || '' }));
    E.sigue = (d.sigue || d.puertas || []).map(x => (typeof x === 'string' ? x : x && x.q)).filter(Boolean);
    if (Array.isArray(d.capas)) { // tema del escenario: cada capa es un hilo que ya está dentro
      d.capas.forEach((c, k) => { (c.elementos || []).forEach(e => E.ideas.push(normIdea(e, { hilo: k }))); (c.rutas || c.relaciones || []).forEach(r => E.relaciones.push(normRel(r))); if (!E.titulo) E.titulo = c.titulo_tema || c.titulo || ''; if (!E.sub) E.sub = c.subtitulo || c.resumen || ''; });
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
      if (!E.sub && d.entrada && d.centro) { const c = E.ideas.find(i => i.centro); const n = E.ideas.length - 1, est = c && c.estado; E.sub = (d.tipo === 'pregunta' ? (est === 'nosesabe' || est === 'discutido' ? 'Una pregunta abierta' : 'Una pregunta con respuesta') : (est === 'comprobado' ? 'Un hecho comprobado' : 'Un hecho, con matices')) + ` · ${n} ideas con su fuente`; }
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
    return E;
  }

  // escenarios posibles con los datos que hay, y el que pide el tema
  function formasDe(E) {
    const I = E.ideas.filter(i => !i.centro), f = ['ideas'];
    if (E.ideas.filter(i => tiempoDe(i.fecha) != null).length >= 3) f.push('tiempo');
    const roles = new Set(I.map(i => (PAPELES[i.papel] || [])[2]));
    if (E.relaciones.filter(r => CAUSAL.has(r.tipo)).length >= 2 || (roles.has('antes') && (roles.has('despues') || roles.has('luego')))) f.push('causa');
    if (E.ideas.filter(i => i.lugar).length >= 2) f.push('mapa');
    f.push('constelacion');
    if (roles.has('actor')) f.push('actores');
    if (roles.has('jugador') || I.some(i => i.px != null) || /campo|futbol/.test(sinAc(E.visualizacion + ' ' + E.forma))) f.push('campo');
    return f;
  }
  function formaDe(E) {
    const ok = formasDe(E);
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
  function separa(nodos, iter) {
    for (let it = 0; it < iter; it++) {
      let mov = false;
      for (let i = 0; i < nodos.length; i++) for (let j = i + 1; j < nodos.length; j++) {
        const a = nodos[i], b = nodos[j]; if (a.fijo && b.fijo) continue;
        const A = [a.x + a.caja[0], a.y + a.caja[1], a.x + a.caja[2], a.y + a.caja[3]], B = [b.x + b.caja[0], b.y + b.caja[1], b.x + b.caja[2], b.y + b.caja[3]];
        const ox = Math.min(A[2], B[2]) - Math.max(A[0], B[0]), oy = Math.min(A[3], B[3]) - Math.max(A[1], B[1]);
        if (ox <= 0 || oy <= 0) continue; mov = true;
        const wa = a.fijo ? 0 : b.fijo ? 1 : .5, wb = 1 - wa;
        if (ox < oy) { const sg = (A[0] + A[2]) < (B[0] + B[2]) ? -1 : 1; a.x += sg * ox * wa; b.x -= sg * ox * wb; }
        else { const sg = (A[1] + A[3]) < (B[1] + B[3]) ? -1 : 1; a.y += sg * oy * wa; b.y -= sg * oy * wb; }
      }
      if (!mov) break;
    }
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
        if (COLOR[p]) return; if (p === 'centro') return (COLOR[p] = HUESO); if (p === 'mia') return (COLOR[p] = LUZ);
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
    cont.classList.add('esq');
    cont.innerHTML = `<div class="esq-lienzo"><svg class="esq-fondo"><g class="cam"></g></svg><div class="esq-capa esq-rotulos"></div><svg class="esq-lazos"><defs></defs><g class="ls"></g><path class="trazo" d=""/></svg><div class="esq-capa esq-porques"></div><div class="esq-capa esq-ideas"></div></div>
      <nav class="esq-formas" aria-label="Ver el esquema como"></nav><div class="esq-leyenda"></div>
      <div class="esq-escala" hidden><i></i><span></span></div>
      <div class="esq-zoom"><button data-z="-1" aria-label="Alejar">−</button><span>100%</span><button data-z="1" aria-label="Acercar">+</button><button class="enc" data-z="0">Encuadrar</button><button class="enc" data-z="r" hidden>Reordenar</button></div>
      <aside class="esq-ficha" aria-live="polite"></aside><div class="esq-aviso"></div><div class="esq-banco"></div>`;
    const $ = s => cont.querySelector(s);
    const lienzo = $('.esq-lienzo'), gCam = $('.esq-fondo .cam'), capaRot = $('.esq-rotulos'), gLazos = $('.esq-lazos .ls'), defs = $('.esq-lazos defs'), trazo = $('.esq-lazos .trazo'), capaPq = $('.esq-porques'), capaIdeas = $('.esq-ideas'), ficha = $('.esq-ficha'), aviso = $('.esq-aviso'), banco = $('.esq-banco');
    const marcadores = new Set();
    const flecha = c => { const id = uid + 'f' + c.slice(1); if (!marcadores.has(id)) { marcadores.add(id); defs.insertAdjacentHTML('beforeend', `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto"><path d="M1,1.5 L8.5,5 L1,8.5" fill="none" stroke="${c}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></marker>`); } return `url(#${id})`; };
    const tam = () => ({ W: lienzo.clientWidth || cont.clientWidth || 800, H: lienzo.clientHeight || cont.clientHeight || 600 });
    const esMovil = () => tam().W <= 760;

    // ---------- nodos ----------
    function creaNodo(i) {
      const el = document.createElement('div'); el.className = 'esq-idea'; el.dataset.id = i.id;
      el.innerHTML = `<span class="tallo"></span><span class="p"><i></i><i></i><span></span></span><span class="asa" title="Arrastra hasta otra idea para unirlas"></span><div class="et"><b></b><small></small><em></em></div><span class="ano"></span>${i.centro ? '<div class="bloque"></div>' : ''}`;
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
      const meta = i.centro ? [fechaTxt(i), i.lugar && i.lugar.n, i.estado === 'comprobado' ? 'comprobado' : ''].filter(Boolean).join(' · ') : (i.sub || [fechaTxt(i), i.lugar && i.lugar.n].filter(Boolean).join(' · '));
      el.querySelector('b').textContent = i.titulo; el.querySelector('b').dataset.pista = rotulo(i.papel);
      el.querySelector('small').textContent = meta; el.querySelector('small').style.display = meta ? '' : 'none';
      el.querySelector('em').textContent = i.nota || '';
      el.querySelector('.p span').textContent = i.dorsal || (i.mia ? '+' : '');
      el.querySelector('.ano').textContent = anoCorto(i);
      const bq = el.querySelector('.bloque');
      if (bq) { // el centro, grande: qué es, la frase y su comprobación
        const pre = /\?\s*$/.test(i.titulo) ? (E.tipo === 'pregunta' || !E.tipo ? 'Una pregunta' : 'La pregunta') : E.tipo === 'noticia' ? 'Una noticia' : 'Un hecho';
        const V = { comprobado: ['ok', 'Es así'], discutido: ['duda', /disputa/i.test(i.estadoTxt) ? 'En disputa' : 'Se discute'], matizado: ['duda', 'Con matices'], nosesabe: ['no', 'No se sabe'], falso: ['no', 'No es así'], previsto: ['duda', 'Previsto'] }[i.estado];
        const f = (i.fuentes && i.fuentes[0]) || i.fuente, frase = (i.texto || '').replace(/^(Es así|No se sabe|Lo que se sabe)\s*[:.,]\s*/i, '');
        let corta = frase.length > 190 ? frase.slice(0, frase.lastIndexOf(' ', 186)) + '…' : frase; corta = corta.charAt(0).toUpperCase() + corta.slice(1);
        bq.innerHTML = `<div class="k">${esc(pre)}${fechaTxt(i) ? ' · ' + esc(fechaTxt(i)) : ''}${i.lugar && i.lugar.n ? ' · ' + esc(i.lugar.n) : ''}</div><h2>${esc(i.titulo)}</h2>${V || corta ? `<div class="ver ${V ? V[0] : ''}">${V ? `<svg class="sello" viewBox="0 0 38 38" aria-hidden="true"><circle cx="19" cy="19" r="17.5"/><circle class="in" cx="19" cy="19" r="13"/>${V[0] === 'ok' ? '<path d="M12.5 19.5l4.4 4.3 8.6-9"/>' : V[0] === 'no' ? '<path d="M14 19h10"/>' : '<path d="M19 12.5v8M19 24.6v.4"/>'}</svg>` : ''}<div><div class="v">${V ? esc(V[1]) : ''}</div>${corta ? `<p>${esc(corta)}</p>` : ''}${f ? `<span class="fu">${esc(f.n || 'fuente')}</span>` : ''}</div></div>` : ''}`;
      }
      N.r = i.centro ? 9 : 6;
    }
    function mide(N) { N.w = N.et.offsetWidth || 120; N.h = N.et.offsetHeight || 34; const bq = N.el.querySelector('.bloque'); if (bq) { N.bw = bq.offsetWidth || 520; N.bh = bq.offsetHeight || 220; } }
    // en el mapa de ideas la ficha del centro crece y mengua con el zoom (como el anillo que la rodea)
    const escBloque = k => lim(k != null ? k : S.kPrueba != null ? S.kPrueba : S.cam.k, .88, 1.1);
    E.ideas.forEach(creaNodo);

    // ---------- cámara ----------
    const aPant = (x, y) => [x * S.cam.k + S.cam.x, y * S.cam.k + S.cam.y];
    const aMundo = (sx, sy) => [(sx - S.cam.x) / S.cam.k, (sy - S.cam.y) / S.cam.k];
    const pantN = N => [N.x * S.cam.k + S.cam.x + N.ox, N.y * S.cam.k + S.cam.y + N.oy];
    function margenes() {
      const m = esMovil(), cs = getComputedStyle(cont), arr = parseFloat(cs.getPropertyValue('--arriba')) || 16, ab = parseFloat(cs.getPropertyValue('--abajo')) || 16;
      const M = Object.assign(m ? { t: arr + 56, b: ab + 24, l: 14, r: 14 } : { t: arr + 64, b: ab + 54, l: 36, r: 36 }, op.margen || {});
      if (S.prueba && banco.offsetHeight) M.b = Math.max(M.b, banco.offsetHeight + 24); // el banco de piezas no tapa los huecos
      return M;
    }
    // caja del rótulo respecto al punto, en píxeles de pantalla
    function cajaEt(N, lado) { // solo el rótulo, respecto al punto
      const r = N.r, w = N.w, h = N.h, d = N.desp || 0;
      if (lado === 'medio') { const s = escBloque(), bw = (N.bw || 520) * s / 2, bh = (N.bh || 220) * s / 2; return [-bw, -bh, bw, bh]; }
      if (lado === 'izq') return [-r - 7 - w, -9, -r - 7, -9 + h];
      if (lado === 'arr') return [-w / 2, -r - 6 - d - h, w / 2, -r - 6 - d];
      if (lado === 'aba') return [-w / 2, r + 5 + d, w / 2, r + 5 + d + h];
      return [r + 7, -9, r + 7 + w, -9 + h];
    }
    const cajaTodo = (N, lado) => { const c = cajaEt(N, lado), r = N.r; return [Math.min(c[0], -r), Math.min(c[1], -r), Math.max(c[2], r), Math.max(c[3], r)]; };
    function encuadre(pos, kmin, kmax, enfoque) {
      const { W, H } = tam(), m = margenes(), aw = W - m.l - m.r, ah = H - m.t - m.b;
      const ns = [...S.nodos.values()].filter(N => pos[N.id] && !pos[N.id].fuera);
      if (!ns.length) return { x: W / 2, y: H / 2, k: 1 };
      const caja = (k) => { let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; ns.forEach(N => { const p = pos[N.id], c = cajaTodo(Object.assign({}, N, { desp: p.desp || 0 }), p.lado), X = p.x * k + (p.ox || 0), Y = p.y * k + (p.oy || 0); x0 = Math.min(x0, X + c[0]); x1 = Math.max(x1, X + c[2]); y0 = Math.min(y0, Y + c[1]); y1 = Math.max(y1, Y + c[3]); }); return [x0, y0, x1, y1]; };
      let lo = .05, hi = kmax || 1.25;
      const cabe = k => { const b = caja(k); return b[2] - b[0] <= aw && b[3] - b[1] <= ah; };
      let k;
      if (cabe(hi)) k = hi; else { for (let n = 0; n < 32; n++) { const mid = (lo + hi) / 2; if (cabe(mid)) lo = mid; else hi = mid; } k = lo; }
      const kk = Math.max(k, kmin || .3), b = caja(kk);
      let x = m.l + (aw - (b[2] - b[0])) / 2 - b[0], y = m.t + (ah - (b[3] - b[1])) / 2 - b[1];
      if (kk > k + 1e-6) { // no cabe entero: se centra en lo importante y se recorre arrastrando
        const f = enfoque || pos[E.centro.id] || { x: 0, y: 0 };
        if (b[2] - b[0] > aw) x = lim(m.l + aw / 2 - f.x * kk, m.l + aw - b[2], m.l - b[0]);
        if (b[3] - b[1] > ah) y = lim(m.t + ah / 2 - f.y * kk, m.t + ah - b[3], m.t - b[1]);
      }
      return { x, y, k: kk };
    }

    // ---------- pintar un fotograma ----------
    const camino = (f, a, b, ra, rb) => {
      const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1;
      if (f === 'rama') { const mx = (a[0] + b[0]) / 2; return `M${a[0]},${a[1]}C${mx},${a[1]} ${mx},${b[1]} ${b[0]},${b[1]}`; }
      if (f === 'flujo') { const sg = dx >= 0 ? 1 : -1, sx = a[0] + (ra + 3) * sg, ex = b[0] - (rb + 6) * sg, mx = (sx + ex) / 2; return `M${sx},${a[1]}C${mx},${a[1]} ${mx},${b[1]} ${ex},${b[1]}`; }
      if (f === 'flujoV') { const sg = dy >= 0 ? 1 : -1, sy = a[1] + (ra + 3) * sg, ey = b[1] - (rb + 6) * sg, my = (sy + ey) / 2; return `M${a[0]},${sy}C${a[0]},${my} ${b[0]},${my} ${b[0]},${ey}`; }
      if (f === 'arco') { const k = .22, cx = (a[0] + b[0]) / 2 - dy * k, cy = (a[1] + b[1]) / 2 + dx * k; return `M${a[0]},${a[1]}Q${cx},${cy} ${b[0]},${b[1]}`; }
      const ux = dx / d, uy = dy / d; return `M${a[0] + ux * ra},${a[1] + uy * ra}L${b[0] - ux * rb},${b[1] - uy * rb}`;
    };
    function extremo(l, cual) {
      const id = l[cual], N = id && S.nodos.get(id);
      if (N) return { p: pantN(N), r: N.r };
      const w = l[cual === 'a' ? 'pa' : 'pb']; return { p: aPant(w.x, w.y), r: 3 };
    }
    let porques = [];
    function pinta() {
      const k = S.cam.k;
      gCam.setAttribute('transform', `translate(${S.cam.x},${S.cam.y}) scale(${k})`);
      S.nodos.forEach(N => { const [x, y] = pantN(N); N.el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; });
      const NC = S.nodos.get(E.centro.id), enBloque = NC && NC.lado === 'medio' && S.forma === 'ideas';
      if (NC) NC.el.style.setProperty('--s', escBloque().toFixed(3));
      const recorta = (A, B) => { const s = escBloque(), hw = (NC.bw || 520) * s / 2 + 10, hh = (NC.bh || 220) * s / 2 + 10, dx = B.p[0] - A.p[0], dy = B.p[1] - A.p[1], t = Math.min(hw / (Math.abs(dx) || 1e-6), hh / (Math.abs(dy) || 1e-6)); return t < 1 ? { p: [A.p[0] + dx * t, A.p[1] + dy * t], r: 0 } : { p: B.p, r: 0 }; };
      S.lazos.forEach(l => { let A = extremo(l, 'a'), B = extremo(l, 'b'); if (enBloque) { if (l.a === NC.id) A = recorta(A, B); else if (l.b === NC.id) B = recorta(B, A); } l.el.setAttribute('d', camino(l.forma, A.p, B.p, A.r, B.r)); });
      capaRot.querySelectorAll('.r').forEach(r => { const [x, y] = aPant(+r.dataset.x, +r.dataset.y); r.style.left = (x + (+r.dataset.px || 0)) + "px"; r.style.top = (y + (+r.dataset.py || 0)) + 'px'; });
      porques.forEach(q => { try { const L = q.l.el.getTotalLength(), p = q.l.el.getPointAtLength(L / 2); q.el.style.left = p.x + 'px'; q.el.style.top = p.y + 'px'; } catch (e) { } });
      const z = $('.esq-zoom span'); if (z) z.textContent = Math.round(k * 100) + '%';
      const es = $('.esq-escala'); if (es) { const mU = S.L && S.L.escala; es.hidden = !mU; if (mU) { const obj = 110 * mU / k, pot = Math.pow(10, Math.floor(Math.log10(obj))), largo = [1, 2, 5, 10].map(f => f * pot).filter(v => v <= obj).pop() || pot; es.firstChild.style.width = (largo * k / mU).toFixed(1) + 'px'; es.lastChild.textContent = largo >= 1000 ? fmtNum(largo / 1000) + ' km' : Math.round(largo) + ' m'; } }
    }

    // ---------- escenarios (layouts). Coordenadas de mundo: 1 unidad = 1 px a zoom 1 ----------
    const L = {};
    const visibles = () => E.ideas;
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

    // 1. MAPA DE IDEAS: el centro y sus ideas, agrupadas por papel en ramas (izquierda: de dónde viene; derecha: lo que vino)
    // 1. MAPA DE IDEAS: la constelación de articula-a. El centro, grande, con su comprobación («Es así»); alrededor,
    // cinco anillos con nombre (lo que lo explica, quién dice qué, lo que provocó, lo que vino después, lo que no se sabe).
    // Cada rótulo mira hacia fuera, así las líneas que llegan del centro no cruzan las etiquetas. Lo que traes tú, por fuera.
    const ANILLO = p => { const r = rol(porId(p) || { papel: p }); if (['voz', 'argumento', 'interes'].includes(r) || ['depende', 'opina'].includes(p)) return 'r3'; if (['despues', 'postura', 'actor'].includes(r)) return 'r2'; if (r === 'luego') return 'r5'; if (r === 'abierto') return 'r4'; return 'r1'; };
    const SECTOR = { r3: -90, r2: -6, r5: 56, r4: 124, r1: 186 };
    L.ideas = () => { // los rótulos miden lo mismo en pantalla a cualquier zoom: se rehace con el zoom al que va a quedar
      let kA = 1, R = null;
      // muchas ideas: en el anillo, solo el título (la fecha y el lugar siguen en la ficha y en las otras vistas)
      const breve = !esMovil() && E.ideas.filter(i => !i.centro && !(i.mia || i.tirado)).length > 16;
      S.nodos.forEach(N => { if (N.i.centro || N.el.classList.contains('breve') === breve) return; N.el.classList.toggle('breve', breve); mide(N); });
      // si no cabe ni así, no se encoge más: se queda legible y se recorre arrastrando
      for (let n = 0; n < 3; n++) { S.kPrueba = kA; R = ideasCon(kA); if (esMovil()) break; const k = Math.max(encuadre(R.pos, R.kmin, R.kmax).k, R.kmin); if (Math.abs(k - kA) < .015) break; kA = k; }
      delete S.kPrueba; return R;
    };
    function ideasCon(kA) {
      const c = E.centro, pos = {}, lazos = [], rot = [], svg = [], movil = esMovil();
      const fueraDe = i => i.mia || i.tirado, base = visibles().filter(i => !i.centro && !fueraDe(i)), nuevos = visibles().filter(i => !i.centro && fueraDe(i));
      const sect = {}; base.forEach(i => { (sect[ANILLO(i.papel)] = sect[ANILLO(i.papel)] || []).push(i); });
      const nombre = xs => { const m = {}; xs.forEach(i => { m[i.papel] = (m[i.papel] || 0) + 1; }); const p = Object.entries(m).sort((a, b) => b[1] - a[1])[0][0]; return [rotulo(p), COLOR[p] || HUESO]; };
      const N0 = S.nodos.get(c.id), bw = (N0 && N0.bw) || 520, bh = (N0 && N0.bh) || 220;
      pos[c.id] = { x: 0, y: 0, lado: 'medio' };
      if (!movil) {
        const sb = escBloque(kA), Rx0 = Math.max(455, (bw * sb / 2 + 190) / kA), Ry0 = Math.max(290, (bh * sb / 2 + 150) / kA);
        let Rx = Rx0, Ry = Ry0;
        const lado = a => { const co = Math.cos(a), si = Math.sin(a); return co > .42 ? 'der' : co < -.42 ? 'izq' : si < 0 ? 'arr' : 'aba'; };
        // el paso entre ideas: lo que mide un rótulo a lo largo del anillo en ese punto (alto en los lados, ancho arriba y abajo)
        const hM = (base.length ? base.reduce((t, i) => t + hDe(i.id), 0) / base.length : 36) / kA, wM = (base.length ? base.reduce((t, i) => t + Math.min(wDe(i.id), 200), 0) / base.length : 150) / kA;
        const paso = a => { const co = Math.abs(Math.cos(a)), si = Math.abs(Math.sin(a)); return co > .42 ? (hM + 22 / kA) / (Ry * co + 1) : (wM + 18 / kA) / (Rx * si + 1); };
        // si no caben en la vuelta, el anillo crece (el paso mengua en la misma proporción)
        const total = base.reduce((t, i) => t + paso(SECTOR[ANILLO(i.papel)] * Math.PI / 180), 0) + Object.keys(sect).length * .14;
        const f = Math.max(1, total / (Math.PI * 2 * .86)); Rx = Rx0 * f; Ry = Ry0 * f;
        // sectores: cada uno abre lo que necesitan sus ideas; si se pisan, se apartan
        const pasoG = (xs, a) => { const co = Math.abs(Math.cos(a)), si = Math.abs(Math.sin(a)), h = Math.max(...xs.map(i => hDe(i.id))) / kA, w = Math.max(...xs.map(i => Math.min(wDe(i.id), 220))) / kA; return co > .42 ? (h + 20 / kA) / (Ry * co + 1) : (w + 22 / kA) / (Rx * si + 1); };
        const ss = Object.keys(SECTOR).filter(k => sect[k]).map(k => { const a = SECTOR[k] * Math.PI / 180; return { k, a, xs: ordenT(sect[k]), w: sect[k].length * pasoG(sect[k], a) }; });
        for (let it = 0; it < 80 && ss.length > 1; it++) {
          let mov = false; ss.sort((p, q) => p.a - q.a);
          for (let j = 0; j < ss.length; j++) { const p = ss[j], q = ss[(j + 1) % ss.length]; let d = q.a - p.a; if (j === ss.length - 1) d += Math.PI * 2; const min = (p.w + q.w) / 2 + .12; if (d < min) { const m = (min - d) / 2 + .002; p.a -= m; q.a += m; mov = true; } }
          if (!mov) break;
        }
        ss.forEach(g => {
          const st = g.w / g.xs.length;
          g.xs.forEach((i, k) => { const a = g.a + (k - (g.xs.length - 1) / 2) * st, rf = 1; pos[i.id] = { x: Math.cos(a) * Rx * rf, y: Math.sin(a) * Ry * rf, lado: lado(a), ang: a }; });
          // el nombre del anillo, por fuera del grupo
          const [txt, col] = nombre(g.xs), co = Math.cos(g.a), si = Math.sin(g.a), ps = g.xs.map(i => pos[i.id]);
          const abajo = si > .35, izq = co < -.42, der = co > .42;
          const x = izq ? Math.max(...ps.map(p => p.x)) : der ? Math.min(...ps.map(p => p.x)) : ps.reduce((t, p) => t + p.x, 0) / ps.length;
          const y = abajo ? Math.max(...ps.map(p => p.y)) : Math.min(...ps.map(p => p.y));
          const hMax = Math.max(...g.xs.map(i => hDe(i.id)));
          rot.push({ x, y, dy: abajo ? hMax + 30 : (lado(g.a) === 'arr' ? -hMax - 30 : -32), html: esc(txt), cl: 'anillo' + (izq ? ' izq' : der ? '' : ' med'), c: col });
        });
        // lo nuevo nace junto a lo que toca: en el ángulo medio de aquello con lo que se relaciona, por fuera
        const angDe = i => { const vs = E.relaciones.filter(r => r.a === i.id || r.b === i.id).map(r => pos[r.a === i.id ? r.b : r.a]).filter(p => p && p.ang != null).map(p => p.ang); if (!vs.length) return null; return Math.atan2(vs.reduce((t, a) => t + Math.sin(a), 0), vs.reduce((t, a) => t + Math.cos(a), 0)); };
        const lista = nuevos.map((i, k) => ({ i, a: angDe(i) ?? [200, -30, 140, 20][k % 4] * Math.PI / 180 })).sort((p, q) => p.a - q.a);
        for (let it = 0; it < 60 && lista.length > 1; it++) for (let j = 0; j < lista.length; j++) { const p = lista[j], q = lista[(j + 1) % lista.length]; let d = q.a - p.a; if (j === lista.length - 1) d += Math.PI * 2; const min = paso((p.a + q.a) / 2); if (d < min) { const m = (min - d) / 2; p.a -= m; q.a += m; } }
        lista.forEach(({ i, a }, k) => { const rf = 1.3 + (k % 2) * .07; pos[i.id] = { x: Math.cos(a) * Rx * rf, y: Math.sin(a) * Ry * rf, lado: lado(a), ang: a }; });
        visibles().forEach(i => { if (!i.centro && pos[i.id]) lazos.push({ clave: 'c:' + i.id, a: c.id, b: i.id, forma: 'recta', cl: 'radio' + (i.estado === 'nosesabe' ? ' punteo' : ''), c: COLOR[i.papel] || HUESO }); });
      } else { // en el móvil: la ficha del centro arriba y los anillos como apuntes, uno debajo de otro
        const x0 = -bw / 2 + 6; let y = bh / 2 + 56;
        const gs = Object.keys(SECTOR).sort((a, b) => ['r1', 'r3', 'r2', 'r5', 'r4'].indexOf(a) - ['r1', 'r3', 'r2', 'r5', 'r4'].indexOf(b)).filter(k => sect[k]).map(k => [nombre(sect[k]), ordenT(sect[k])]);
        if (nuevos.length) gs.push([['Lo que has traído', LUZ], nuevos]);
        gs.forEach(([[txt, col], xs]) => {
          rot.push({ x: x0 - 4, y, html: esc(txt), cl: 'anillo', c: col }); y += 34;
          xs.forEach(i => { pos[i.id] = { x: x0 + 8, y, lado: 'der' }; y += Math.max(46, hDe(i.id) + 18); });
          y += 26;
        });
      }
      return { pos, lazos: lazos.concat(relLazos(pos, movil ? 'solo-foco' : 'tenue', 'arco', r => r.a !== c.id && r.b !== c.id)), fondo: { svg: svg.join(''), rot }, kmin: movil ? .9 : (S.nodos.size > 22 ? .72 : .8), kmax: 1.05, fijos: true, enfoque: movil ? { x: 0, y: 0 } : null };
    }

    // 2. TIEMPO: lo que tiene fecha sobre un eje (comprimido donde no pasa nada); épocas como salas de un museo
    L.tiempo = () => {
      const movil = esMovil(), pos = {}, rot = [], svg = [], lazos = [];
      const con = visibles().filter(i => tiempoDe(i.fecha) != null && !(i.centro && i.sintetico)).map((i, k) => ({ i, t: tiempoDe(i.fecha), k })).sort((a, b) => a.t - b.t || a.k - b.k);
      const sin = visibles().filter(i => tiempoDe(i.fecha) == null && !i.centro), cSin = E.centro && !E.centro.sintetico && tiempoDe(E.centro.fecha) == null;
      const hueco = d => (d <= 0 ? 0 : 28 + 42 * Math.log10(1 + 12 * d));
      const ep = (E.epocas || []).map(e => ({ n: e.n || e.nombre, t0: tiempoDe(e.desde), t1: tiempoDe(e.hasta), txt: e.txt || '' })).filter(e => e.n && e.t0 != null && e.t1 != null);
      let s = 0;
      if (!movil) {
        const LH = 50, MAXL = 3, carriles = { arr: [], aba: [] }, tallos = { arr: [], aba: [] }; // fin ocupado de cada carril y último tallo que lo cruza
        con.forEach((o, n) => {
          if (n) s += Math.max(hueco(o.t - con[n - 1].t), 30);
          const w = wDe(o.i.id) + 18, alto = lim(Math.ceil((hDe(o.i.id) + 8) / LH), 1, MAXL);
          let mejor = null;
          // un tallo no atraviesa rótulos: los carriles de debajo deben quedar libres en su x, y nadie se pone encima de un tallo anterior
          ['arr', 'aba'].forEach(lado => { for (let l = 0; l + alto <= MAXL; l++) { let req = s; for (let q = l; q < l + alto; q++) req = Math.max(req, (carriles[lado][q] ?? -1e9) + w / 2, (tallos[lado][q] ?? -1e9) + w / 2 + 8); for (let q = 0; q < l; q++) req = Math.max(req, (carriles[lado][q] ?? -1e9) + 8); const coste = (req - s) * 10 + l * 30 + (lado === 'aba' ? 4 : 0) + (o.i.centro && lado === 'aba' ? 500 : 0); if (!mejor || coste < mejor.coste) mejor = { lado, l, req, coste }; } });
          s = mejor.req; for (let q = mejor.l; q < mejor.l + alto; q++) carriles[mejor.lado][q] = s + w / 2; for (let q = 0; q < mejor.l; q++) tallos[mejor.lado][q] = s;
          pos[o.i.id] = { x: s, y: 0, lado: mejor.lado, desp: 18 + mejor.l * LH, tallo: true };
          o.x = s;
        });
        const x0 = (con[0] ? con[0].x : 0) - 60, x1 = s + 60, alto = 18 + MAXL * LH + 30;
        // salas por épocas
        const xDe = t => { if (!con.length) return 0; if (t <= con[0].t) return con[0].x - 40; for (let n = 1; n < con.length; n++) if (t <= con[n].t) { const a = con[n - 1], b = con[n]; return b.t === a.t ? a.x : a.x + (b.x - a.x) * (t - a.t) / (b.t - a.t); } return con[con.length - 1].x + 40; };
        ep.forEach((e, n) => { const a = xDe(e.t0), b = xDe(e.t1); if (n % 2 === 0) svg.push(`<rect class="sala" x="${a}" y="-3000" width="${Math.max(0, b - a)}" height="6000"/>`); svg.push(`<line class="muro" x1="${a}" y1="-3000" x2="${a}" y2="3000"/>`); rot.push({ x: a, y: 0, dy: -alto - 26, html: `${esc(e.n)}<small>${esc(e.txt || (anoTxt(e.t0) + '–' + anoTxt(e.t1)))}</small>`, cl: 'epoca' }); });
        svg.push(`<line class="eje" x1="${x0}" y1="0" x2="${x1}" y2="0"/>`);
        // cortes donde se salta mucho tiempo
        con.forEach((o, n) => { if (!n) return; const d = o.t - con[n - 1].t; if (d >= 60) { const mx = (o.x + con[n - 1].x) / 2; svg.push(`<line class="corte" x1="${mx - 7}" y1="7" x2="${mx - 1}" y2="-7"/><line class="corte" x1="${mx + 1}" y1="7" x2="${mx + 7}" y2="-7"/><rect x="${mx - 4}" y="-1.5" width="4" height="3" fill="#0B0D12"/>`); rot.push({ x: mx, y: 8, html: d >= 1e6 ? fmtNum(d / 1e6) + ' Ma' : Math.round(d) + ' años', cl: 'ano' }); } });
        if (cSin) pos[E.centro.id] = { x: x0 - 30, y: 0, lado: 'izq' }; // la pregunta, a la entrada de la línea
        if (sin.length) { // lo que no tiene fecha, en una balda debajo de la línea
          const yb = 18 + MAXL * LH + 110; let xx = x0 + 10, yy = yb; rot.push({ x: xx - 8, y: yb, dy: -30, html: 'Sin fecha', cl: 'balda' });
          sin.forEach(i => { const w = wDe(i.id) + 40; if (xx + w > Math.max(x1, x0 + 900) && xx > x0 + 10) { xx = x0 + 10; yy += 64; } pos[i.id] = { x: xx, y: yy, lado: 'der', balda: true }; xx += w; });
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
      return { pos, lazos: lazos.concat(relLazos(pos, 'solo-foco', 'arco')), fondo: { svg: svg.join(''), rot }, kmin: movil ? .9 : 1, kmax: 1, fijos: true, enfoque: pos[E.centro.id] };
    };

    // 3. CAUSA Y EFECTO: columnas de lo que explica → el hecho → lo que provocó → lo que vino después
    L.causa = () => {
      const movil = esMovil(), c = E.centro, pos = {}, rot = [], svg = [], lazos = [];
      // capas por el camino causal más largo hasta el centro (antes) o desde él (después)
      const capa = {}, base = { antes: -1, postura: -1, despues: 1, luego: 2 };
      const causales = E.relaciones.filter(r => CAUSAL.has(r.tipo));
      capa[c.id] = 0;
      for (let it = 0; it < 12; it++) causales.forEach(r => {
        const a = capa[r.a], b = capa[r.b];
        if (b != null && b <= 0 && r.a !== c.id && (a == null || a > b - 1) && !(base[rol(porId(r.a))] > 0)) capa[r.a] = Math.max(-5, b - 1);
        if (a != null && a >= 0 && r.b !== c.id && (b == null || b < a + 1) && !(base[rol(porId(r.b))] < 0)) capa[r.b] = Math.min(5, a + 1);
      });
      visibles().forEach(i => { const d = base[rol(i)]; if (d == null || i.centro) return; if (capa[i.id] == null) capa[i.id] = d; else if (d > 0) capa[i.id] = Math.max(capa[i.id], d); });
      const cadena = visibles().filter(i => capa[i.id] != null && !(i.centro && i.sintetico && !causales.some(r => r.a === i.id || r.b === i.id))), margen = visibles().filter(i => !cadena.includes(i) && !(i.centro && i.sintetico));
      let niveles = [...new Set(cadena.map(i => capa[i.id]))].sort((a, b) => a - b), cols = niveles.map(v => cadena.filter(i => capa[i.id] === v));
      // una columna con demasiadas ideas se parte por papel (las posturas, junto a la pregunta)
      for (let n = 0; n < cols.length; n++) {
        const cs = cols[n], v = niveles[n]; if (cs.length <= 7 || !v) continue;
        const g = {}; cs.forEach(i => { (g[i.papel] = g[i.papel] || []).push(i); });
        const ks = Object.keys(g); if (ks.length < 2) continue;
        const k = ks.find(x => rol(porId(g[x][0].id)) === 'postura') || ks.sort((a, b) => g[b].length - g[a].length)[0];
        const cerca = g[k], lejos = cs.filter(i => !cerca.includes(i));
        if (v < 0) { cols.splice(n, 1, lejos, cerca); niveles.splice(n, 1, v - .5, v); } else { cols.splice(n, 1, cerca, lejos); niveles.splice(n, 1, v, v + .5); }
        n++;
      }
      const n0 = Math.max(0, niveles.indexOf(0));
      // orden dentro de cada columna: baricentro de sus vecinos (menos cruces)
      const yi = {}; cols.forEach(cs => cs.forEach((i, n) => { yi[i.id] = n - cs.length / 2; }));
      for (let pase = 0; pase < 4; pase++) cols.forEach(cs => { cs.forEach(i => { const v = causales.filter(r => r.a === i.id || r.b === i.id).map(r => yi[r.a === i.id ? r.b : r.a]).filter(x => x != null); if (v.length) i._b = v.reduce((a, b) => a + b, 0) / v.length; else i._b = yi[i.id]; }); cs.sort((a, b) => a._b - b._b); cs.forEach((i, n) => { yi[i.id] = n - cs.length / 2; }); });
      const cabeza = (cs, v) => { if (v === 0) return /\?\s*$/.test(c.titulo) ? 'La pregunta' : 'El hecho'; const m = {}; cs.forEach(i => { m[i.papel] = (m[i.papel] || 0) + 1; }); const p = Object.entries(m).sort((a, b) => b[1] - a[1])[0][0]; return rotulo(p); };
      const cabezas = cols.map((cs, n) => cabeza(cs, niveles[n]));
      cabezas.forEach((h, n) => { if (niveles[n] < 0 && h === cabezas[n + 1]) cabezas[n] = 'Antes aún'; if (niveles[n] > 0 && n && h === cabezas[n - 1]) cabezas[n] = 'Y luego'; });
      let fondoY = 0;
      if (!movil) {
        // columnas separadas lo que pidan sus rótulos más anchos
        const CW = 236, wMax = cs => Math.max(120, ...cs.map(i => wDe(i.id))), X = [0];
        for (let n = 1; n < cols.length; n++) X.push(X[n - 1] + Math.max(CW, (wMax(cols[n - 1]) + wMax(cols[n])) / 2 + 40));
        const xCol = n => X[n] - X[n0];
        cols.forEach((cs, n) => {
          const x = xCol(n), alto = cs.reduce((t, i) => t + hDe(i.id) + N_R(i) + 44, 0); let y = -alto / 2 + 10;
          cs.forEach(i => { pos[i.id] = { x, y, lado: 'aba' }; y += hDe(i.id) + N_R(i) + 44; });
          fondoY = Math.max(fondoY, alto / 2);
        });
        const top = -Math.max(...cols.map(cs => cs.reduce((t, i) => t + hDe(i.id) + N_R(i) + 44, 0) / 2), 60) - 30;
        cols.forEach((cs, n) => { const x = xCol(n), v = niveles[n]; rot.push({ x, y: top - 18, html: esc(cabezas[n]), cl: 'cabeza', c: v === 0 ? HUESO : COLOR[cs[0].papel] }); if (n) { const xm = (x + xCol(n - 1)) / 2; svg.push(`<line class="columna" x1="${xm}" y1="${top - 10}" x2="${xm}" y2="${fondoY + 10}"/>`); } });
        if (margen.length) {
          const xa = xCol(0) - wMax(cols[0]) / 2, ancho = Math.max(xCol(cols.length - 1) + wMax(cols[cols.length - 1]) / 2 - xa, 900), y0 = fondoY + 110; let x = xa, y = y0, fila = 0;
          rot.push({ x, y: y0 - 34, html: esc([...new Set(margen.map(i => rotulo(i.papel)))].join(' · ')), cl: 'balda' });
          margen.forEach(i => { const w = wDe(i.id) + 40; if (x + w > xa + ancho && fila) { x = xa; y += 80; fila = 0; } pos[i.id] = { x: x + w / 2 - 20, y, lado: 'aba', balda: true }; x += w; fila++; });
        }
      } else {
        let y = 0;
        cols.forEach((cs, n) => {
          const v = niveles[n]; rot.push({ x: -170, y, html: esc(cabezas[n]), cl: 'cabeza izq', c: v === 0 ? HUESO : COLOR[cs[0].papel] }); y += 30;
          for (let q = 0; q < cs.length; q += 2) { const par = cs.slice(q, q + 2), alto = Math.max(...par.map(i => hDe(i.id) + N_R(i))); par.forEach((i, m) => { pos[i.id] = { x: par.length === 1 ? 0 : (m ? 90 : -90), y: y + 8, lado: 'aba' }; }); y += alto + 44; }
          y += 26;
        });
        if (margen.length) { y += 30; rot.push({ x: -170, y, html: 'Al margen', cl: 'balda' }); y += 34; for (let q = 0; q < margen.length; q += 2) { const par = margen.slice(q, q + 2); par.forEach((i, m) => { pos[i.id] = { x: par.length === 1 ? 0 : (m ? 90 : -90), y, lado: 'aba', balda: true }; }); y += Math.max(...par.map(i => hDe(i.id))) + 52; } }
      }
      causales.forEach(r => { if (pos[r.a] && pos[r.b] && !pos[r.a].balda && !pos[r.b].balda) { const col_ = COLOR[(porId(r.a) || {}).papel] || HUESO; lazos.push({ clave: r.a + '>' + r.b, a: r.a, b: r.b, forma: movil ? 'flujoV' : 'flujo', cl: 'flujo' + (r.mia ? ' mia' : ''), c: col_, flecha: true, rel: r }); } });
      return { pos, lazos: lazos.concat(relLazos(pos, 'solo-foco', 'arco', r => !CAUSAL.has(r.tipo) || (pos[r.a] || {}).balda || (pos[r.b] || {}).balda)), fondo: { svg: svg.join(''), rot }, kmin: movil ? .8 : .85, fijos: true };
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
      sitios.forEach(s => {
        const n = s.xs.length; s.xs.sort((a, b) => (b.centro ? 1 : 0) - (a.centro ? 1 : 0));
        s.xs.forEach((i, k) => { const p = { x: s.x, y: s.y, lado: 'der' }; if (n > 1) { const rr = 15 + n * 3.2, a = -Math.PI / 2 + k * 2 * Math.PI / n; p.ox = Math.cos(a) * rr; p.oy = Math.sin(a) * rr; } pos[i.id] = p; });
        if (n > 2 && s.n && !s.xs.some(i => i.centro)) rot.push({ x: s.x, y: s.y, dy: -(15 + n * 3.2) - 22, html: esc(s.n.split(',')[0]), cl: 'lugar' });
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
        const xs_ = con.filter(i => i.dia === d), col = PALETA[[0, 2, 1, 3, 4][n % 5]];
        for (let k = 1; k < xs_.length; k++) lazos.push({ clave: 'd' + d + ':' + xs_[k - 1].id + '>' + xs_[k].id, a: xs_[k - 1].id, b: xs_[k].id, forma: 'recta', cl: 'ruta', c: col });
        const p0 = pos[xs_[0].id]; rot.push({ x: p0.x, y: p0.y, html: 'Día ' + d, cl: 'dia', c: col, dy: -22 });
        xs_.forEach(i => { pos[i.id].c = col; });
      });
      const sinDias = !dias.length;
      lazos.push(...relLazos(pos, 'tenue', 'arco', r => !(dias.length && r.tipo === 'ruta')).map(l => (sinDias && l.rel.tipo === 'ruta' ? Object.assign(l, { forma: 'recta', cl: 'ruta' }) : l)));
      if (sin.length) { // a un lado del mapa (abajo en el móvil), a distancia fija en pantalla: no se mete en el mapa al alejar
        const vs = Object.values(pos), ax = movil ? Math.min(...vs.map(p => p.x)) : Math.max(...vs.map(p => p.x)), ay = movil ? Math.max(...vs.map(p => p.y)) : Math.min(...vs.map(p => p.y));
        let ox = movil ? 0 : 190, oy = movil ? 90 : 0;
        const c = sin.find(i => i.centro); if (c) { pos[c.id] = { x: ax, y: ay, ox, oy, lado: 'der' }; oy += hDe(c.id) + 60; } // la pregunta no tiene lugar: encabeza la balda
        if (sin.length > (c ? 1 : 0)) rot.push({ x: ax, y: ay, dx: ox, dy: oy - 30, html: 'Sin lugar', cl: 'balda' });
        sin.forEach(i => { if (i === c) return; pos[i.id] = { x: ax, y: ay, ox, oy, lado: 'der', balda: true }; oy += hDe(i.id) + 16; });
      }
      E.ideas.forEach(i => { if (i.centro && i.sintetico) pos[i.id] = { fuera: true, x: 0, y: 0 }; });
      return { pos, lazos, fondo: { svg: svg.join(''), rot }, kmin: .3, kmax: 1.6, fijos: false, escala: mU };
    };

    // 5. CONSTELACIÓN: las posturas brillan lejos unas de otras; los argumentos orbitan alrededor de la que sostienen
    L.constelacion = () => celeste('constelacion');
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
      ns.forEach(n => { pos[n.id] = { x: n.x, y: n.y, lado: 'aba' }; });
      // el cielo: estrellas fijas (deterministas) y una órbita tenue
      const bx = Math.max(Rx, 300) * 2.4, by = Math.max(Ry, 300) * 2.2;
      if (forma === 'constelacion') { for (let k = 0; k < 260; k++) { const x = (hash('x' + k) - .5) * bx * 2, y = (hash('y' + k) - .5) * by * 2, r = .4 + hash('r' + k) * 1.1; svg.push(`<circle class="estrella" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(2)}" opacity="${(.12 + hash('o' + k) * .45).toFixed(2)}"/>`); } }
      svg.push(`<ellipse class="orbita" cx="0" cy="0" rx="${Rx}" ry="${Ry}"/>`);
      if (forma === 'actores') { svg.push(`<ellipse class="orbita" cx="0" cy="0" rx="${Rx * .5}" ry="${Ry * .5}"/>`); }
      const lazos = E.relaciones.filter(r => pos[r.a] && pos[r.b]).map(r => ({ clave: r.a + '>' + r.b, a: r.a, b: r.b, forma: 'recta', cl: (r.mia ? 'mia' : (r.a === c.id || r.b === c.id) && !anillo.length ? 'tenue' : '') + (r.tipo === 'contradice' ? ' contradice' : ''), c: r.tipo === 'contradice' ? PALETA[1] : (COLOR[(porId(r.a) || {}).papel] || HUESO), rel: r }));
      if (forma === 'actores' && c.sintetico) pos[c.id] = { fuera: true, x: 0, y: 0 };
      return { pos, lazos, fondo: { svg: svg.join(''), rot }, kmin: movil ? .62 : .45, fijos: false };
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
      o = o || {};
      if (!L[forma]) forma = 'ideas';
      const cambia = forma !== S.forma; S.forma = forma; cont.dataset.forma = forma;
      S.nodos.forEach(N => { N.el.classList.remove('izq', 'arr', 'aba', 'der', 'sin', 'medio'); N.el.classList.add('der'); N.el.style.setProperty('--desp', '0px'); if (forma !== 'ideas' && N.el.classList.contains('breve')) { N.el.classList.remove('breve'); mide(N); } });
      S.nodos.forEach(mide);
      const R = L[forma](); S.L = R;
      // lo que tú has movido manda
      Object.entries(S.est.pos[forma] || {}).forEach(([id, p]) => { if (R.pos[id] && !R.pos[id].fuera) { R.pos[id].x = p[0]; R.pos[id].y = p[1]; R.pos[id].ox = 0; R.pos[id].oy = 0; } });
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
        N.el.classList.toggle('con-tallo', !!p.tallo); N.el.classList.toggle('baldas', !!p.balda);
        N.el.classList.toggle('jugador', !!p.jug); N.el.style.setProperty('--c', p.c || COLOR[N.i.papel] || HUESO);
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
        if (nacen.has(l.a) || nacen.has(l.b)) { x.el.classList.add('fuera'); x.nuevo = true; }
      });
      // cámara y viaje
      const destino = o.sinCamara ? Object.assign({}, S.cam) : encuadre(R.pos, R.kmin, R.kmax, R.enfoque);
      viaja(destino, (quieto() || o.rapido) ? 0 : (cambia ? 1050 : 800), () => {
        S.lazos.forEach(l => { if (l.nuevo) { l.nuevo = false; dibuja(l); } });
        despeja(); resalta();
      });
      pintaFormas(); pintaLeyenda(); zoomBoton();
      if (S.prueba && cambia) marcaHuecos();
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

    // rótulos que no se pisan: los importantes mandan; si no cabe, queda el punto (y el rótulo sale al acercarte o al pasar)
    function despeja() {
      if (!S.L) return;
      const fijos = S.L.fijos, ns = [...S.nodos.values()].filter(N => N.vis);
      const prio = N => (N.id === S.foco ? 1e4 : 0) + (N.i.centro ? 5000 : 0) + (N.i.mia ? 900 : 0) + (N.i.nota ? 700 : 0) + (S.prueba && S.prueba.huecos.includes(N.id) ? 3000 : 0) + (N.el.classList.contains('baldas') ? -200 : 0) + grado(N.id) * 10 - (N.el.classList.contains('apaga') ? 3000 : 0);
      ns.sort((a, b) => prio(b) - prio(a));
      const ocup = ns.map(N => { const [x, y] = pantN(N); return [x - N.r - 1, y - N.r - 1, x + N.r + 1, y + N.r + 1, N]; });
      const { W } = tam(), choca = (B, N) => ocup.some(q => q[4] !== N && !(B[2] < q[0] || B[0] > q[2] || B[3] < q[1] || B[1] > q[3])), fueraV = B => B[0] < 4 || B[2] > W - 4;
      ns.forEach(N => {
        const [x, y] = pantN(N), lados = fijos ? [N.lado] : [N.lado, 'der', 'izq', 'arr', 'aba'].filter((v, k, a) => a.indexOf(v) === k);
        let ok = false;
        const dentro = x > 0 && x < W; // si el punto se ve, su rótulo no debe salirse por los lados
        for (const l of lados) { const c = cajaEt(N, l), B = [x + c[0], y + c[1], x + c[2], y + c[3]]; if (!choca(B, N) && !(dentro && !fijos && lados.length > 1 && fueraV(B))) { if (l !== N.lado) { N.el.classList.remove(N.lado); N.el.classList.add(l); N.lado = l; } ocup.push([...B, N]); ok = true; break; } }
        if (!ok && (N.i.centro || N.i.nota || N.i.mia || N.id === S.foco || (S.prueba && S.prueba.huecos.includes(N.id) && !S.prueba.hechos.has(N.id)))) { const c = cajaEt(N, N.lado); ocup.push([x + c[0], y + c[1], x + c[2], y + c[3], N]); ok = true; } // el centro, tu nota y lo tuyo siempre se leen
        N.el.classList.toggle('sin', !ok);
      });
      // los nombres de los anillos se apartan hacia fuera si pisan una idea
      const cr = cont.getBoundingClientRect();
      capaRot.querySelectorAll('.r.anillo').forEach(r => {
        if (r.dataset.py0 == null) r.dataset.py0 = r.dataset.py; let py = +r.dataset.py0; const paso = py < 0 ? -14 : 14;
        for (let n = 0; n < 14; n++) {
          const top0 = parseFloat(r.style.top) - (+r.dataset.py) + py; r.style.top = top0 + 'px'; r.dataset.py = py;
          const b = r.getBoundingClientRect(), B = [b.left - cr.left, b.top - cr.top, b.right - cr.left, b.bottom - cr.top];
          if (!ocup.some(q => !(B[2] < q[0] || B[0] > q[2] || B[3] < q[1] - 2 || B[1] > q[3] + 2))) break;
          py += paso;
        }
      });
      // ninguna línea secundaria por encima de un rótulo: la que cruza uno se esconde (vuelve al tocar su idea)
      const etq = ocup.slice(ns.length).filter(q => !q[4].el.classList.contains('sin'));
      S.lazos.forEach(l => {
        const cls = l.el.classList;
        if (cls.contains('mia') || ['flujo', 'rama', 'tronco', 'ruta'].some(c => cls.contains(c))) return cls.remove('cruza');
        let hit = false;
        try { const Lg = l.el.getTotalLength(); for (let t = 1; t < 14 && !hit; t++) { const p = l.el.getPointAtLength(Lg * t / 14); hit = etq.some(q => q[4].id !== l.a && q[4].id !== l.b && p.x > q[0] - 3 && p.x < q[2] + 3 && p.y > q[1] - 3 && p.y < q[3] + 3); } } catch (e) { }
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
      if (id) S.lazos.forEach(l => { if ((l.a === id || l.b === id) && l.rel && !l.el.classList.contains('fuera')) { const r = l.rel, t = TIPOS[r.tipo] || [r.tipoTxt || r.tipo]; const el = document.createElement('div'); el.className = 'esq-porque on'; el.style.setProperty('--c', l.c); const pq = String(r.porque || ''); el.innerHTML = `<b>${esc(t[0])}</b>${esc(pq.length > 96 ? pq.slice(0, Math.max(60, pq.lastIndexOf(' ', 92))) + '…' : pq)}`; capaPq.appendChild(el); porques.push({ el, l }); } });
      S.nodos.forEach(N => N.el.classList.toggle('foco', N.id === S.foco));
      pinta();
    }

    // ---------- ficha ----------
    function abre(id, o) {
      const N = S.nodos.get(id); if (!N) return;
      S.foco = id; const i = N.i, c = COLOR[i.papel] || HUESO;
      const rels = E.relaciones.filter(r => r.a === id || r.b === id);
      const estado = { comprobado: ['ok', 'comprobado'], discutido: ['duda', /disputa/i.test(i.estadoTxt) ? 'en disputa' : 'se discute'], matizado: ['duda', 'con matices'], nosesabe: ['no', 'no se sabe'], falso: ['no', 'no es así'], previsto: ['duda', /especula/i.test(i.estadoTxt) ? 'especulativo' : 'previsto'], otro: ['', i.estadoTxt] }[i.estado];
      if (estado && i.estado === 'discutido' && /medias|opini|sin confirmar/i.test(i.estadoTxt)) estado[1] = sinAc(i.estadoTxt) === 'opinion' ? 'opinión' : i.estadoTxt;
      const fs = (i.fuentes && i.fuentes.length ? i.fuentes : i.fuente ? [i.fuente] : []).slice(0, 4), fl = f => f.url ? `<a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.n || 'enlace')}</a>` : `<b>${esc(f.n)}</b>`;
      ficha.style.setProperty('--c', c);
      ficha.innerHTML = `<button class="cierra" aria-label="Cerrar">×</button>
        <div class="k">${esc(i.centro ? (/\?\s*$/.test(i.titulo) ? 'La pregunta' : 'El centro') : rotulo(i.papel))}</div><h2>${esc(i.titulo)}</h2>
        ${[fechaTxt(i), i.lugar && i.lugar.n, i.sub && i.sub !== fechaTxt(i) ? i.sub : ''].filter(Boolean).length ? `<p class="dato">${esc([fechaTxt(i), i.lugar && i.lugar.n, i.sub && i.sub !== fechaTxt(i) ? i.sub : ''].filter(Boolean).join(' · '))}</p>` : ''}
        ${i.lema ? `<p class="t"><b>${esc(i.lema)}.</b> ${esc(i.texto)}</p>` : i.texto ? `<p class="t">${esc(i.texto)}</p>` : ''}
        ${i.cita ? `<blockquote>«${esc(i.cita.texto)}»${i.cita.autor ? `<cite>${esc(i.cita.autor)}</cite>` : ''}</blockquote>` : ''}
        ${i.matiz ? `<p class="matiz">${esc(i.matiz)}</p>` : ''}
        ${estado || fs.length || i.quien || i.leyenda ? `<div class="estado">${estado ? `<span>Estado <b class="${estado[0]}">${esc(estado[1])}</b></span>` : ''}${i.leyenda ? `<span><b class="duda">Es una leyenda</b></span>` : ''}${fs.length ? `<span>${fs.length > 1 ? 'Fuentes' : 'Fuente'} ${fs.map(fl).join(' · ')}</span>` : ''}</div>${i.quien ? `<p class="dato">Lo dice: ${esc(i.quien)}</p>` : ''}` : ''}
        ${rels.length ? `<h3>Se une con</h3><ul>${rels.map((r, k) => { const otro = porId(r.a === id ? r.b : r.a), t = TIPOS[r.tipo] || [r.tipoTxt || r.tipo, r.tipoTxt || r.tipo]; return `<li><button data-ir="${esc(otro.id)}" data-k="${k}" style="--c:${COLOR[otro.papel] || HUESO}"><i>${r.a === id ? '→ ' + esc(t[0]) : '← ' + esc(t[1])}</i>${esc(otro.titulo)}${r.porque ? `<small>${esc(r.porque)}</small>` : ''}</button></li>`; }).join('')}</ul>` : ''}
        <h3>${i.mia ? 'Tu idea' : 'Tu nota'}</h3><textarea rows="2" placeholder="${i.mia ? 'Cuéntate algo más de esta idea' : 'Lo que tú piensas, o lo que te quieres llevar'}">${esc(i.nota || '')}</textarea>
        <div class="acc"><button data-unir>Unir con otra idea</button>${i.mia ? '<button class="gris" data-quita>Quitar tu idea</button>' : ''}</div>`;
      ficha.classList.add('on');
      ficha.querySelector('.cierra').onclick = cierra;
      ficha.querySelectorAll('[data-ir]').forEach(b => b.onclick = () => { vuelaA(b.dataset.ir); abre(b.dataset.ir); });
      const ta = ficha.querySelector('textarea'); let tN = 0;
      ta.oninput = () => { clearTimeout(tN); tN = setTimeout(() => { i.nota = ta.value.trim(); if (i.nota) S.est.notas[i.id] = i.nota; else delete S.est.notas[i.id]; const m = S.est.mias.find(x => x.id === i.id); if (m) m.nota = i.nota; pintaNodo(N); mide(N); despeja(); emite('nota', { id: i.id, texto: i.nota, idea: i }); cambio(); }, 250); };
      ficha.querySelector('[data-unir]').onclick = () => { S.uniendo = id; avisa('Unir', 'Toca la idea con la que quieres unirla', ''); };
      const q = ficha.querySelector('[data-quita]'); if (q) q.onclick = () => quitaMia(id);
      resalta();
      if (o && o.vuela) vuelaA(id);
      if (op.onIdea) try { op.onIdea(i); } catch (e) { }
      emite('tocar', i);
    }
    function cierra() { ficha.classList.remove('on'); S.foco = null; S.uniendo = null; resalta(); }
    function vuelaA(id) {
      const N = S.nodos.get(id); if (!N || !N.vis) return;
      const { W, H } = tam(), m = margenes(), k = Math.max(S.cam.k, .9), movil = esMovil();
      const cx = movil ? W / 2 : (m.l + (W - m.r - 380)) / 2, cy = movil ? m.t + (H * .42 - m.t) / 2 + 40 : (m.t + H - m.b) / 2;
      viaja({ k, x: cx - N.x * k - N.ox, y: cy - N.y * k - N.oy }, quieto() ? 0 : 650, despeja);
    }
    function fichaLazo(r) {
      const A = porId(r.a), B = porId(r.b);
      S.foco = null; ficha.style.setProperty('--c', LUZ);
      ficha.innerHTML = `<button class="cierra" aria-label="Cerrar">×</button><div class="k">Lo has unido tú</div><h2>${esc(A.titulo)} → ${esc(B.titulo)}</h2>
        <h3>¿Qué relación es?</h3><div class="tipos">${['explica', 'provoca', 'contradice', 'amplia', 'ejemplo', 'tuya'].map(t => `<button data-t="${t}" class="${r.tipo === t ? 'on' : ''}">${t === 'tuya' ? 'otra' : TIPOS[t][0]}</button>`).join('')}</div>
        <h3>¿Por qué?</h3><input maxlength="90" placeholder="En pocas palabras" value="${esc(r.porque)}">
        <div class="acc"><button data-ok>Hecho</button><button class="gris" data-quita>Deshacer</button></div>`;
      ficha.classList.add('on');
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
    function avisa(k, q, peq, largo) { aviso.innerHTML = `<div class="k">${esc(k)}</div><div class="q">${esc(q)}${peq ? `<small>${esc(peq)}</small>` : ''}</div>`; aviso.classList.add('on'); clearTimeout(tAviso); tAviso = setTimeout(() => aviso.classList.remove('on'), largo || 3400); }

    // ---------- barra de escenarios, leyenda, zoom ----------
    function pintaFormas() {
      const nav = $('.esq-formas'); if (op.barra === false) { nav.style.display = 'none'; return; }
      const fs = formasDe(E), suya = formaDe(E);
      nav.innerHTML = `<span class="k">Ver como</span>` + fs.map(f => `<button data-f="${f}" class="${f === S.forma && !S.prueba ? 'on' : ''}" title="${f === suya ? 'La forma que le va a este tema' : ''}">${esc(f === 'tiempo' && (E.epocas || []).length ? 'Épocas' : FORMAS[f])}</button>`).join('') + `<span class="sep"></span><button class="prueba ${S.prueba ? 'on' : ''}" data-prueba>Ponte a prueba</button>`;
      nav.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { if (S.prueba) salPrueba(); forma(b.dataset.f); });
      nav.querySelector('[data-prueba]').onclick = () => (S.prueba ? salPrueba() : prueba());
      const act = nav.querySelector('.on'); if (act && nav.scrollWidth > nav.clientWidth) act.scrollIntoView({ block: 'nearest', inline: 'center' });
    }
    function pintaLeyenda() {
      const z = $('.esq-leyenda'), ps = [...new Set(E.ideas.filter(i => !i.centro && S.nodos.get(i.id) && S.nodos.get(i.id).vis).map(i => i.papel))];
      z.innerHTML = ps.map(p => `<button data-p="${esc(p)}" class="${S.apagados.has(p) ? 'off' : ''}" style="--c:${COLOR[p]}"><i></i>${esc(rotulo(p))}</button>`).join('');
      z.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const p = b.dataset.p; if (S.apagados.has(p)) S.apagados.delete(p); else S.apagados.add(p); b.classList.toggle('off'); resalta(); despeja(); });
    }
    const zoomBoton = () => { const b = $('[data-z="r"]'); if (b) b.hidden = !Object.keys(S.est.pos[S.forma] || {}).length; };
    $('.esq-zoom').addEventListener('click', e => { const b = e.target.closest('[data-z]'); if (!b) return; const z = b.dataset.z; if (z === '0') return encuadra(); if (z === 'r') { delete S.est.pos[S.forma]; cambio(); return aplica(S.forma); } const { W, H } = tam(); zoomEn(W / 2, H / 2, z === '1' ? 1.3 : 1 / 1.3, true); });
    function zoomEn(sx, sy, f, suave) {
      const k = lim(S.cam.k * f, .2, 3.2), ff = k / S.cam.k, cam = { k, x: sx - (sx - S.cam.x) * ff, y: sy - (sy - S.cam.y) * ff };
      if (suave && !quieto()) viaja(cam, 300, despeja); else { Object.assign(S.cam, cam); pinta(); despejaLuego(); }
    }
    function encuadra() { if (!S.L) return; viaja(encuadre(S.L.pos, S.L.kmin, S.L.kmax, S.L.enfoque), quieto() ? 0 : 700, despeja); }

    // ---------- ponte a prueba ----------
    function prueba() {
      cierra();
      const cand = E.ideas.filter(i => !i.centro && !i.mia && S.nodos.get(i.id).vis && !S.nodos.get(i.id).el.classList.contains('baldas'));
      if (cand.length < 3) return avisa('Ponte a prueba', 'Aún hay pocas ideas para ponerte a prueba', 'Tira de algún hilo y vuelve');
      S.rondas++;
      const pesa = i => (S.repaso[i.id] || 0) * 100 + grado(i.id) * 3 + hash(i.id + S.rondas) * 8 - (S.acertadas && S.acertadas.has(i.id) ? 40 : 0);
      const n = lim(Math.round(cand.length * .35), 3, 6), huecos = cand.slice().sort((a, b) => pesa(b) - pesa(a)).slice(0, n).map(i => i.id);
      S.prueba = { huecos, hechos: new Set(), fallos: 0, sel: null, aLaPrimera: new Set(huecos) };
      cont.classList.add('prueba'); marcaHuecos(); pintaBanco(); pintaFormas(); encuadra();
      avisa('Ponte a prueba', 'Rellena los huecos de tu esquema', 'Toca una pieza y luego su sitio, o arrástrala');
    }
    function marcaHuecos() { S.nodos.forEach(N => { const h = !!S.prueba && S.prueba.huecos.includes(N.id) && !S.prueba.hechos.has(N.id); N.el.classList.toggle('hueco', h); N.el.classList.toggle('listo', h && !!S.prueba.sel); }); }
    function salPrueba() { S.prueba = null; cont.classList.remove('prueba'); marcaHuecos(); banco.innerHTML = ''; pintaFormas(); encuadra(); }
    function pintaBanco() {
      const P = S.prueba; if (!P) return;
      const hechos = P.hechos.size, total = P.huecos.length;
      if (hechos === total) {
        const primera = [...P.aLaPrimera].filter(id => P.hechos.has(id)).length;
        S.acertadas = new Set(P.huecos.filter(id => P.aLaPrimera.has(id)));
        banco.innerHTML = `<div class="bcab"><b>Esquema completo</b><span><b>${primera} de ${total}</b> a la primera</span></div><p class="fin">${primera === total ? 'Te lo sabes. ' : 'Las que fallaste volverán en la próxima ronda. '}<button data-otra>Otra ronda</button><button data-sal>Volver al esquema</button></p>`;
        banco.querySelector('[data-otra]').onclick = prueba; banco.querySelector('[data-sal]').onclick = salPrueba; return;
      }
      const orden = P.huecos.slice().sort((a, b) => hash(a + S.rondas) - hash(b + S.rondas));
      banco.innerHTML = `<div class="bcab"><b>¿Qué va en cada hueco?</b><span><b>${hechos} de ${total}</b>${P.fallos ? ` · ${P.fallos} ${P.fallos === 1 ? 'fallo' : 'fallos'}` : ''} · <button data-ver style="color:var(--gris);font:inherit;border-bottom:1px solid var(--borde)">Enséñamelas</button></span></div><div class="fichas">${orden.map(id => `<button data-o="${esc(id)}" class="${P.hechos.has(id) ? 'usada' : ''}${P.sel === id ? ' sel' : ''}">${esc(porId(id).titulo)}</button>`).join('')}</div>`;
      banco.querySelector('[data-ver]').onclick = () => { P.huecos.forEach(id => { P.hechos.add(id); P.aLaPrimera.delete(id); }); marcaHuecos(); pintaBanco(); };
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
    function comprueba(opc, id) {
      const P = S.prueba; if (!P || !P.huecos.includes(id) || P.hechos.has(id)) return;
      const N = S.nodos.get(id);
      if (opc === id) { P.hechos.add(id); P.sel = null; N.el.classList.remove('acierta'); void N.el.offsetWidth; N.el.classList.add('acierta'); setTimeout(() => N.el.classList.remove('acierta'), 1300); }
      else { P.fallos++; P.aLaPrimera.delete(id); P.aLaPrimera.delete(opc); S.repaso[id] = (S.repaso[id] || 0) + 1; S.repaso[opc] = (S.repaso[opc] || 0) + 1; P.sel = null; N.el.classList.remove('falla'); void N.el.offsetWidth; N.el.classList.add('falla'); }
      marcaHuecos(); pintaBanco();
    }

    // ---------- gestos: ratón, trackpad y táctil ----------
    const punteros = new Map(); let gesto = null, ultimoToque = { t: 0, x: 0, y: 0 }, tLargo = 0;
    const local = e => { const r = lienzo.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const nodoEn = (cx, cy) => { const t = document.elementFromPoint(cx, cy); const n = t && t.closest && t.closest('.esq-idea'); return n && cont.contains(n) ? S.nodos.get(n.dataset.id) : null; };
    lienzo.addEventListener('pointerdown', e => {
      if (e.button > 0) return;
      try { lienzo.setPointerCapture(e.pointerId); } catch (err) { } punteros.set(e.pointerId, local(e));
      if (punteros.size === 2) { clearTimeout(tLargo); const [a, b] = [...punteros.values()]; gesto = { tipo: 'pellizco', d0: Math.hypot(a[0] - b[0], a[1] - b[1]) || 1, m0: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], cam0: Object.assign({}, S.cam) }; trazo.setAttribute('d', ''); return; }
      if (S.anim) { cancelAnimationFrame(S.anim.raf); S.anim = null; }
      const [x, y] = local(e), asa = e.target.closest('.asa'), nod = e.target.closest('.esq-idea');
      const N = nod && S.nodos.get(nod.dataset.id);
      if (asa && N && !S.prueba) gesto = { tipo: 'une', N, x0: x, y0: y };
      else if (N) { gesto = { tipo: 'nodo', N, x0: x, y0: y, movido: false, wx0: N.x, wy0: N.y }; if (e.pointerType !== 'mouse' && !S.prueba) tLargo = setTimeout(() => { if (gesto && gesto.tipo === 'nodo' && !gesto.movido) { gesto = { tipo: 'une', N, x0: x, y0: y }; N.el.classList.add('foco'); if (navigator.vibrate) try { navigator.vibrate(12); } catch (err) { } } }, 520); }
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
        const k = lim(c0.k * d / gesto.d0, .2, 3.2), f = k / c0.k;
        S.cam.k = k; S.cam.x = m[0] - (gesto.m0[0] - c0.x) * f; S.cam.y = m[1] - (gesto.m0[1] - c0.y) * f; pinta(); despejaLuego(); return;
      }
      if (gesto.tipo === 'pan') { if (Math.hypot(x - gesto.x0, y - gesto.y0) > 4) { gesto.movido = true; clearTimeout(tLargo); } S.cam.x = gesto.cam0.x + x - gesto.x0; S.cam.y = gesto.cam0.y + y - gesto.y0; pinta(); despejaLuego(); }
      else if (gesto.tipo === 'nodo') {
        if (!gesto.movido && Math.hypot(x - gesto.x0, y - gesto.y0) > 5) { gesto.movido = true; clearTimeout(tLargo); }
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
      if (gesto.tipo === 'pellizco') { if (punteros.size === 0) { gesto = null; despeja(); } else { const [p] = [...punteros.values()]; gesto = { tipo: 'pan', x0: p[0], y0: p[1], cam0: Object.assign({}, S.cam), movido: true }; } return; }
      const g = gesto; gesto = null; const [x, y] = local(e);
      if (g.tipo === 'une') { trazo.setAttribute('d', ''); S.nodos.forEach(N => N.el.classList.remove('destino')); const o = nodoEn(e.clientX, e.clientY); if (o && o !== g.N) une(g.N.id, o.id); else if (!S.foco) g.N.el.classList.remove('foco'); return; }
      if (g.tipo === 'nodo') {
        if (g.movido) { const N = g.N; (S.est.pos[S.forma] = S.est.pos[S.forma] || {})[N.id] = [Math.round(N.x + N.ox / S.cam.k), Math.round(N.y + N.oy / S.cam.k)]; N.x += N.ox / S.cam.k; N.y += N.oy / S.cam.k; N.ox = N.oy = N.tox = N.toy = 0; pinta(); despeja(); zoomBoton(); emite('mover', { id: N.id, forma: S.forma, x: Math.round(N.x), y: Math.round(N.y) }); cambio(); return; }
        const id = g.N.id;
        if (S.prueba && S.prueba.sel && S.prueba.huecos.includes(id)) return comprueba(S.prueba.sel, id);
        if (S.uniendo && S.uniendo !== id) return une(S.uniendo, id);
        if (S.foco === id) return cierra();
        return abre(id);
      }
      if (g.tipo === 'pan' && !g.movido) {
        const ahora = performance.now();
        if (ahora - ultimoToque.t < 320 && Math.hypot(x - ultimoToque.x, y - ultimoToque.y) < 24) { ultimoToque.t = 0; const [wx, wy] = aMundo(x, y); return nuevaMia(wx, wy, x, y); }
        ultimoToque = { t: ahora, x, y };
        if (S.foco || S.uniendo) cierra();
      } else if (g.tipo === 'pan') despeja();
    };
    lienzo.addEventListener('pointerup', fin); lienzo.addEventListener('pointercancel', fin);
    lienzo.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse' && S.hover && !gesto) { S.hover = null; if (!S.foco) resalta(); } });
    lienzo.addEventListener('wheel', e => {
      e.preventDefault(); const [x, y] = local(e);
      const rueda = e.deltaMode !== 0 || (e.deltaX === 0 && Math.abs(e.deltaY) >= 50 && Number.isInteger(e.deltaY));
      if (e.ctrlKey || e.metaKey || rueda) zoomEn(x, y, Math.exp(-e.deltaY * (e.ctrlKey ? .012 : .0022) * (e.deltaMode === 1 ? 30 : 1)));
      else { S.cam.x -= e.deltaX; S.cam.y -= e.deltaY; pinta(); despejaLuego(); }
    }, { passive: false });
    let gk0 = 1; // Safari: pellizco del trackpad
    lienzo.addEventListener('gesturestart', e => { e.preventDefault(); gk0 = S.cam.k; });
    lienzo.addEventListener('gesturechange', e => { e.preventDefault(); const [x, y] = local(e); zoomEn(x, y, gk0 * e.scale / S.cam.k); });
    lienzo.addEventListener('dblclick', e => e.preventDefault());
    const teclas = e => {
      if (/input|textarea/i.test((e.target || {}).tagName || '') || !cont.isConnected) return;
      if (!cont.contains(document.activeElement) && document.activeElement !== document.body) return;
      const fs = formasDe(E);
      if (/^[1-7]$/.test(e.key) && fs[+e.key - 1]) { if (S.prueba) salPrueba(); forma(fs[+e.key - 1]); }
      else if (e.key === 'p') (S.prueba ? salPrueba() : prueba());
      else if (e.key === 'Escape') { if (S.prueba) salPrueba(); else cierra(); }
      else if (e.key === '0') encuadra();
      else if (e.key === '+' || e.key === '=') { const { W, H } = tam(); zoomEn(W / 2, H / 2, 1.3, true); }
      else if (e.key === '-') { const { W, H } = tam(); zoomEn(W / 2, H / 2, 1 / 1.3, true); }
    };
    document.addEventListener('keydown', teclas);
    let anchoPrevio = tam().W, tRs = 0;
    const ro = raiz.ResizeObserver ? new ResizeObserver(() => { clearTimeout(tRs); tRs = setTimeout(() => { const w = tam().W; const salto = (w <= 760) !== (anchoPrevio <= 760); anchoPrevio = w; aplica(S.forma, { rapido: true, sinCamara: false }); if (salto && S.prueba) marcaHuecos(); }, 120); }) : null;
    if (ro) ro.observe(cont);

    // ---------- un hilo nuevo: lo nuevo nace y se une a lo que ya había ----------
    function anade(hilo) {
      const nuevas = (hilo.ideas || []).map(e => normIdea(e)).filter(i => i.id && i.titulo && !E.ideas.some(x => x.id === i.id));
      nuevas.forEach(i => { i.tirado = true; i.hiloQ = hilo.q || ''; });
      const rels = (hilo.relaciones || hilo.rutas || []).map(normRel);
      E.ideas.push(...nuevas); const ids = new Set(E.ideas.map(i => i.id));
      rels.forEach(r => { if (ids.has(r.a) && ids.has(r.b)) E.relaciones.push(r); });
      colores();
      nuevas.forEach(i => { const N = creaNodo(i), r = E.relaciones.find(z => (z.a === i.id && S.nodos.get(z.b) && !nuevas.some(n => n.id === z.b)) || (z.b === i.id && S.nodos.get(z.a) && !nuevas.some(n => n.id === z.a))), o = S.nodos.get(r ? (r.a === i.id ? r.b : r.a) : E.centro.id); N.x = o.x; N.y = o.y; N.ox = o.ox; N.oy = o.oy; });
      if (hilo.q) avisa('Hilo nuevo', hilo.q, nuevas.length === 1 ? 'Una idea nueva se une a tu esquema' : nuevas.length + ' ideas nuevas se unen a tu esquema', 4200);
      const f = formasDe(E).includes(S.forma) ? S.forma : 'ideas';
      aplica(f, { nacen: nuevas.map(i => i.id) });
      return nuevas.map(i => i.id);
    }
    function forma(f) { f = FORMA_DE[sinAc(f).replace(/[^a-z]/g, '')] || f; if (!formasDe(E).includes(f)) return false; if (f === S.forma) return true; cierra(); aplica(f); emite('forma', f); return true; }
    // poner: ideas nuevas que nacen con animación. Acepta una lista de ideas, un hilo {q, ideas, relaciones},
    // una opción de docs/contenido ({texto, anade, relaciones}) o la salida de motor/articular.js con previo ({ideas, relaciones}).
    function poner(x, rels) {
      if (!x) return [];
      if (Array.isArray(x)) return anade({ ideas: x, relaciones: rels || [] });
      return anade({ q: x.q || x.pregunta || x.texto || x.entrada || '', ideas: x.ideas || x.anade || x.elementos || x.piezas || [], relaciones: x.relaciones || x.rutas || rels || [] });
    }

    aplica(op.forma && formasDe(E).includes(op.forma) ? op.forma : formaDe(E), { rapido: true });
    if (formasDe(E).includes('mapa')) cargaMundo(op.mundo);

    return {
      forma: f => (f ? forma(f) : S.forma),
      formas: () => formasDe(E),
      suya: () => formaDe(E),
      prueba: on => (on === false ? salPrueba() : prueba()),
      anade, poner, verComo: f => (f ? forma(f) : S.forma), on: (n, fn) => { (oyentes[n] = oyentes[n] || []).push(fn); return () => { oyentes[n] = oyentes[n].filter(g => g !== fn); }; },
      abre: id => abre(id, { vuela: true }), cierra, encuadra,
      estado, esquema: () => E, hilos: () => E.hilos.slice(),
      destruye: () => { if (ro) ro.disconnect(); document.removeEventListener('keydown', teclas); if (S.anim) cancelAnimationFrame(S.anim.raf); cont.innerHTML = ''; cont.classList.remove('esq', 'prueba'); }
    };
  }

  raiz.Esquema = { LUGARES, crea, montar: (el, esquema, op) => crea(el, esquema, op), normaliza, formasDe: d => formasDe(d.ideas && d.centro ? d : normaliza(d)), formaDe: d => formaDe(d.ideas && d.centro ? d : normaliza(d)), FORMAS };
})(typeof window !== 'undefined' ? window : globalThis);
