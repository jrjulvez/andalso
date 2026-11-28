// and also · app
(function () {
  const M = window.MOTOR;
  const VERS = M.VERS;
  const INK = '#111111', PAPER = '#F4F4F1', GRIS = '#55534E';
  const MK = { 'es así': 'es', 'a medias': 'medias', 'no es así': 'no', 'sin fuente': 'sin', 'dicho': 'dicho' };
  const PESO = { 'no es así': 0, 'a medias': 1, 'sin fuente': 2, 'dicho': 3, 'es así': 4 };
  const VERBO = { 'es así': 'Es así', 'a medias': 'A medias', 'no es así': 'No es así', 'dicho': 'Es una opinión', 'sin fuente': 'Sin fuente' };
  const MAX_FICHAS = 6;
  const KEY_OK = k => k === 'gancho' || k === 'also' || /^f\d{1,2}$/.test(k) || /^l\d{1,2}$/.test(k);

  // ---------- utilidades ----------
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // ordenador: ratón o trackpad (cambia textos y gestos); escritorio(): ancho de pantalla (cambia la maqueta)
  const ordenador = () => !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  const esMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '');
  const tecla = k => (esMac ? '⌘' : 'Ctrl+') + k;
  const aqui = () => ordenador() ? 'este navegador' : 'este móvil';
  const BOOKMARKLET = "javascript:(function(){var t=String(window.getSelection()).trim()||location.href;window.open('https://andalso.news/?go=1&t='+encodeURIComponent(t.slice(0,4000)),'_blank');})();";
  const hl = t => '<span class="hl"><span class="hlb" aria-hidden="true"></span><span class="hlt">' + t + '</span></span>';
  // cada palabra en su caja: la raya no se rompe al saltar de línea (ni en pantalla ni al exportar)
  const mark = (t, ver) => {
    if (MK[ver] === 'sin') return '<span class="sin">[<span class="t">' + t + '</span>]</span>';
    const c = MK[ver] || 'es', p = String(t).split(/(\s+)/).filter(x => x !== '');
    let out = '';
    for (let i = 0; i < p.length; i++) {
      if (/^\s+$/.test(p[i])) continue;
      const sp = (i + 1 < p.length && /^\s+$/.test(p[i + 1]) && i + 2 < p.length) ? ' ' : '';
      out += '<span class="' + c + '">' + p[i] + sp + '</span>';
    }
    return out;
  };
  const logo = fs => '<span class="logo" role="img" aria-label="and also" style="font-size:' + fs + 'px">and ' + hl('also') + '</span>';
  const logoBtn = sz => `<button class="btn" data-go="inicio" aria-label="and also: volver al principio" style="border:0;padding:0;min-height:0;background:none">${logo(sz)}</button>`;
  const resaltar = s => { let n = 0; return esc(s).replace(/\*\*([^*]+)\*\*/g, (m, x) => (++n <= 2 ? hl(x) : x)); };
  const plano = s => String(s || '').replace(/\*\*/g, '');
  const urlBien = u => typeof u === 'string' && /^https?:\/\/[^\s"'<>]+$/.test(u);
  const fuente = (f, url) => urlBien(url) ? '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(f) + '</a>' : esc(f) + (f && f !== 'sin fuente' ? ' <span style="opacity:.7">(sin enlace)</span>' : '');
  const fecha = () => new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short' }).replace('.', '');
  const esta = (a, k) => (a || []).indexOf(k) >= 0;
  const sinComillas = s => String(s || '').replace(/^[«"“]+|[»"”.]+$/g, '');
  const lee = k => { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } };
  const guarda = (k, v) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch (e) {} };

  // ---------- almacenamiento local ----------
  const store = {
    lista() { try { return JSON.parse(localStorage.getItem('aa_piezas') || '[]').map(migrar).filter(Boolean); } catch (e) { return []; } },
    guardar(p) { try { const l = store.lista().filter(x => x.id !== p.id); l.unshift(p); localStorage.setItem('aa_piezas', JSON.stringify(l.slice(0, 30))); } catch (e) {} },
    borrar(id) { capturas.borrar(id); try { localStorage.setItem('aa_piezas', JSON.stringify(store.lista().filter(x => x.id !== id))); } catch (e) {} }
  };

  // capturas: se quedan solo en este móvil (IndexedDB), nunca se suben
  const capturas = (() => {
    let db = null;
    const abrir = () => db || (db = new Promise((ok, ko) => { const r = indexedDB.open('andalso', 1); r.onupgradeneeded = () => r.result.createObjectStore('capturas'); r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); }));
    const tx = (modo, f) => abrir().then(d => new Promise((ok, ko) => { const t = d.transaction('capturas', modo), r = f(t.objectStore('capturas')); t.oncomplete = () => ok(r && r.result); t.onerror = () => ko(t.error); }));
    return { guardar: (id, c) => tx('readwrite', st => st.put(c, id)).catch(() => {}), leer: id => tx('readonly', st => st.get(id)).catch(() => null), borrar: id => tx('readwrite', st => st.delete(id)).catch(() => {}) };
  })();
  const conCaptura = P => !!(P.captura && P.usarCaptura !== false && S.captura && S.captura.id === P.id && S.captura.datos);

  // ---------- estado ----------
  let S = { paso: 'inicio', P: null, hoja: null, error: '', entrada: { texto: '', imagen: null }, previa: null, cargando: null, det: {}, verOriginal: false, pp: 0, vista: null, yo: null, admin: null };
  let ctrl = null;
  const app = document.getElementById('app');
  const set = p => { Object.assign(S, p); render(); };
  const guardaP = () => { if (S.P) store.guardar(S.P); };

  // ---------- la pieza ----------
  function nuevaPieza(L) {
    const P = Object.assign({ v: 2, id: 'p' + Date.now().toString(36), creada: new Date().toISOString(), fecha: fecha(), N: {}, hechas: [], destino: 'chat', tono: 'neutro', conEnlace: true, consumo: { entrada: 0, salida: 0, busquedas: 0 }, revision: { estado: 'pendiente', cambios: [] } }, L);
    P.fichas = fichasPorDefecto(P);
    return P;
  }
  // piezas guardadas con la versión anterior
  function migrar(P) {
    if (!P || !Array.isArray(P.original) || !P.tramos || !P.portada) return null;
    if (P.v === 2) return P;
    const N = {};
    Object.keys(P.N || {}).forEach(k => { if (k !== 'also' && (!P.mapa || esta(P.mapa, k)) && P.N[k] && P.N[k].items) N[/^l\d+$/.test(k) ? k : 'l' + (Object.keys(N).length + 1)] = P.N[k]; });
    const a = P.N && P.N.also;
    const Q = { v: 2, id: P.id || 'p' + Date.now().toString(36), creada: P.creada, fecha: P.fecha, titulo: P.titulo || 'Sin título', fuenteOriginal: P.fuenteOriginal || 'lo que te llegó', esPregunta: !!P.esPregunta, gancho: P.gancho || '', preguntas: P.preguntas || [], hechas: P.hechas || [], original: P.original, tramos: P.tramos, portada: { neutro: P.portada.neutro || '', complice: P.portada.complice || P.portada.neutro || '' }, paraChat: P.paraChat || '', also: (P.alsoSlide && P.alsoSlide.big) || a ? { big: (P.alsoSlide && P.alsoSlide.big) || (a && a.titulo) || '', ver: (a && a.ver) || 'es así', fuente: (P.alsoSlide && P.alsoSlide.fuente) || (a && a.fuente) || '', url: (a && a.items && a.items[0] && a.items[0].url) || '' } : null, N, destino: P.largo === 'corta' ? 'chat' : 'redes', tono: P.tono === 'complice' ? 'complice' : 'neutro', conEnlace: !!P.conEnlace, corto: P.corto, consumo: P.consumo || { entrada: 0, salida: 0, busquedas: 0 }, revision: { estado: 'antigua', cambios: [] } };
    if (Q.also && !Q.also.big) Q.also = null;
    Q.fichas = fichasPorDefecto(Q);
    return Q;
  }
  const tramosOrden = P => P.original.filter(x => typeof x !== 'string' && P.tramos[x.k]).map((x, j) => ({ j, k: x.k, p: PESO[P.tramos[x.k].ver] })).sort((a, b) => a.p - b.p);
  const trs = P => P.original.filter(x => typeof x !== 'string' && P.tramos[x.k]);
  const ganchoDe = P => sinComillas(P.gancho || (() => { const t = tramosOrden(P)[0]; const seg = t && trs(P).find(x => x.k === t.k); return seg ? seg.t : P.titulo; })());
  // una ficha tiene que ganarse el sitio: fuera lo que solo confirma lo obvio o es opinión
  const fuerte = (P, k) => { const t = P.tramos[k]; return t.ficha === undefined ? t.ver !== 'es así' && t.ver !== 'dicho' : !!t.ficha; };
  const debil = (P, k) => /^f\d+$/.test(k) && !fuerte(P, (trs(P)[+k.slice(1)] || {}).k);
  function fichasPorDefecto(P) {
    const f = tramosOrden(P).filter(x => fuerte(P, x.k)), tr = (f.length ? f : tramosOrden(P).slice(0, 1)).slice(0, 3);
    return ['gancho'].concat(P.also ? ['also'] : [], Object.keys(P.N || {}), tr.map(x => 'f' + x.j)).slice(0, 5);
  }
  // todas las fichas posibles, en orden de lectura
  const candidatas = P => ['gancho'].concat(P.also ? ['also'] : [], Object.keys(P.N || {}).filter(k => P.N[k]), tramosOrden(P).map(x => 'f' + x.j));
  const valida = (P, k) => k === 'gancho' || (k === 'also' && !!P.also) || (/^f\d+$/.test(k) && !!trs(P)[+k.slice(1)]) || (/^l\d+$/.test(k) && !!(P.N || {})[k]);
  function diapos(P) {
    P = P || S.P;
    if (P.destino === 'chat') return ['gancho'];
    const sel = (P.fichas || []).filter(k => valida(P, k) && k !== 'gancho');
    const d = ['gancho'].concat(candidatas(P).filter(k => esta(sel, k))).slice(0, MAX_FICHAS);
    return P.destino === 'redes' ? ['llego'].concat(d) : d;
  }
  const cuenta = P => diapos(P).filter(k => k !== 'llego').length;
  const titular = P => P.portada.neutro;

  // ---------- fichas (imágenes de 1080 × 1350) ----------
  function slideWrap(n, tot, dark, inner) {
    const bg = dark ? INK : PAPER, fg = dark ? PAPER : INK;
    return `<div class="slide" style="background:${bg};color:${fg};padding:72px 80px 64px"><div style="display:flex;justify-content:space-between;align-items:center"><span class="logo" style="font-size:44px;color:${fg}">and ${hl('also')}</span><span style="font-size:26px;opacity:.7">${tot > 1 ? n + ' / ' + tot : ''}</span></div>${inner}</div>`;
  }
  function slideHTML(P, k, n, tot) {
    const pie = (txt, dark) => `<div style="margin-top:auto;padding-top:22px;border-top:3px solid ${dark ? PAPER : INK};display:flex;justify-content:space-between;gap:20px;font-size:24px"><span>${txt}</span><span>${esc(P.fecha || fecha())}</span></div>`;
    if (k === 'llego') {
      const c = conCaptura(P) ? S.captura : null, g = ganchoDe(P);
      let img = '';
      if (c) { const w = c.w || 1000, h = c.h || 1600, e = Math.min(860 / w, 800 / h); img = `<div style="margin-top:34px;display:flex;justify-content:center"><img src="data:image/jpeg;base64,${c.datos}" alt="" style="display:block;width:${Math.round(w * e)}px;height:${Math.round(h * e)}px;border:5px solid ${INK};box-shadow:16px 16px 0 ${INK}"></div>`; }
      return slideWrap(n, tot, false, `<span style="margin-top:${c ? 60 : 110}px;font-size:34px;font-weight:600">${P.esPregunta ? 'me preguntaba' : 'me ha llegado esto'}</span>
${img || `<span style="margin-top:40px;font-size:${g.length > 90 ? 78 : 96}px;line-height:1.02;font-weight:700;letter-spacing:-.035em">«${esc(g)}»</span>`}
<span style="margin-top:auto;padding-top:30px;font-size:44px;line-height:1.05;font-weight:700;letter-spacing:-.02em">y esto es lo que hay ${hl('detrás')} →</span>`);
    }
    if (k === 'gancho') {
      const g = ganchoDe(P), t = titular(P), largo = plano(t).length, nP = Object.keys(P.tramos).length + (P.also ? 1 : 0) + Object.keys(P.N || {}).length, tras = P.destino === 'redes' && n === 2;
      return slideWrap(n, tot, false, `${tras ? '<span style="margin-top:110px"></span>' : `<span style="margin-top:110px;font-size:30px;font-weight:500">${P.esPregunta ? 'se dice que' : 'te ha llegado que'}</span>
<span style="margin-top:18px;font-size:${g.length > 80 ? 46 : 56}px;line-height:1.15;font-weight:500;color:${GRIS}">«${esc(g)}»</span>`}
${P.estado ? `<span style="margin-top:34px;align-self:flex-start;background:${INK};color:${PAPER};font-size:30px;font-weight:700;padding:10px 18px;letter-spacing:.01em">${esc(ETQ[P.estado.etiqueta] || P.estado.etiqueta)}</span>` : ''}
<span style="margin-top:auto;font-size:30px;font-weight:500">lo que hay detrás</span>
<span style="margin-top:16px;font-size:${largo > 80 ? 92 : largo > 50 ? 112 : 132}px;line-height:.95;font-weight:700;letter-spacing:-.04em">${resaltar(t)}</span>
<div style="height:70px"></div>${pie(nP + ' puntos comprobados' + (P.conEnlace ? ' · el resto, en el enlace' : ' con fuentes'))}`);
    }
    if (k === 'also') {
      const big = P.also.big;
      return slideWrap(n, tot, true, `<span style="margin-top:110px;font-size:30px;font-weight:500">lo que también es verdad</span>
<span style="margin-top:28px;font-size:${big.length > 90 ? 84 : big.length > 60 ? 100 : 116}px;line-height:.98;font-weight:700;letter-spacing:-.035em">${esc(big)}</span>
<div style="height:60px"></div>${pie(esc(P.also.fuente), true)}`);
    }
    if (/^f\d+$/.test(k)) {
      const seg = trs(P)[+k.slice(1)], t = P.tramos[seg.k], big = t.titular || t.porque || '', nn = x => (x || '').toLowerCase().replace(/[^a-z0-9áéíóúñü%]+/g, ' ').trim(), sub = t.titular && nn(t.porque).indexOf(nn(t.titular)) < 0 && nn(t.titular).indexOf(nn(t.porque)) < 0 ? t.porque : '';
      return slideWrap(n, tot, false, `<span style="margin-top:100px;font-size:28px;font-weight:500">${P.esPregunta ? 'se dice que' : 'el mensaje dice'}</span>
<span style="margin-top:14px;font-size:${seg.t.length > 110 ? 40 : 48}px;line-height:1.2;font-weight:500;color:${GRIS}">«${esc(sinComillas(seg.t))}»</span>
<span style="margin-top:auto;align-self:flex-start;background:${INK};color:${PAPER};font-size:30px;font-weight:700;padding:10px 18px">${esc(VERBO[t.ver])}</span>
<span style="margin-top:26px;font-size:${big.length > 85 ? 80 : big.length > 55 ? 94 : 112}px;line-height:.98;font-weight:700;letter-spacing:-.035em">${esc(big)}</span>
${sub ? `<span style="margin-top:26px;font-size:${sub.length > 110 ? 36 : 40}px;line-height:1.2;font-weight:500">${esc(sub)}</span>` : ''}
<div style="height:50px"></div>${pie(esc(t.fuente))}`);
    }
    const q = P.N[k];
    return slideWrap(n, tot, false, `<span style="margin-top:110px;font-size:40px;line-height:1.15;font-weight:600">${esc(q.q)}</span>
<span style="margin-top:auto;font-size:${q.titulo.length > 70 ? 88 : 104}px;line-height:.97;font-weight:700;letter-spacing:-.035em">${esc(q.titulo)}</span>
${q.r && q.r !== q.titulo ? `<span style="margin-top:30px;font-size:${q.r.length > 140 ? 38 : 44}px;line-height:1.2;font-weight:500">${esc(q.r)}</span>` : ''}
<div style="height:60px"></div>${pie(mark(esc(q.ver), q.ver) + ' · ' + esc(q.fuente))}`);
  }
  const slidesHTML = (P, keys) => keys.map((k, i) => slideHTML(P, k, i + 1, keys.length));
  function escritorio() { return window.matchMedia && window.matchMedia('(min-width: 960px)').matches; }
  function escalar() {
    app.querySelectorAll('.slidebox').forEach(b => {
      const w = b.classList.contains('ig') ? Math.min(escritorio() ? 420 : 520, b.parentElement.clientWidth) : b.parentElement.classList.contains('wa-img') ? b.parentElement.clientWidth : b.parentElement.classList.contains('wa-link') ? 64 : b.classList.contains('thumb') ? (escritorio() && b.closest('.grid-p') ? Math.min(200, b.parentElement.clientWidth) : 104) : b.classList.contains('fill') ? Math.min(420, b.parentElement.clientWidth) : Math.min(300, Math.round((app.clientWidth || 360) * 0.74));
      b.style.width = w + 'px'; b.style.height = Math.round(w * 1.25) + 'px'; b.firstChild.style.transform = 'scale(' + (w / 1080) + ')';
    });
  }

  // ---------- leer ----------
  async function empezar() {
    const t = (S.entrada.texto || '').trim();
    if (!t && !S.entrada.imagen) { set({ error: 'Pega lo que te ha llegado, sube una captura o escribe tu pregunta.' }); return; }
    const modo = M.modo();
    if (modo === 'falta_codigo') { render(); return; }
    if (modo === 'sin_clave') { set({ paso: 'ajustes', error: 'Para empezar hace falta una invitación o una clave propia.' }); return; }
    ctrl = new AbortController();
    const entrada = { texto: t, imagen: S.entrada.imagen };
    set({ paso: 'leyendo', error: '', previa: null, fallo: null, cargando: { t0: Date.now() } });
    tic();
    // mientras busca, enseñar lo que se dice (sin datos: la vista previa no busca nada)
    M.previa(entrada, ctrl.signal).then(p => { if (S.paso === 'leyendo') set({ previa: p }); }).catch(() => {});
    try {
      const h = entrada.imagen ? '' : await M.huella(t);
      const mem = await M.memoria.leer(h);
      let P;
      if (mem && mem.lectura) {
        P = nuevaPieza(Object.assign({}, mem.lectura, { revision: { estado: 'hecho', cambios: [], memoria: true } }));
        P.veces = mem.veces || 2;
        M.evento('memoria');
      } else {
        const r = await M.leer(entrada, ctrl.signal);
        P = nuevaPieza(r.datos);
        sumar(P, r.consumo);
        if (r.errBusqueda) P.avisoBusqueda = true;
        P.huella = h;
        M.evento('pieza');
      }
      if (lee('aa_ref')) { M.evento('receptor_crea'); guarda('aa_ref', ''); }
      if (entrada.imagen) { P.captura = true; S.captura = { id: P.id, datos: entrada.imagen.datos, w: entrada.imagen.w, h: entrada.imagen.h }; capturas.guardar(P.id, S.captura); }
      store.guardar(P); S.entrada = { texto: '', imagen: null };
      abrirPieza(P);
      if (P.revision.estado === 'pendiente') revisarPieza(P);
    } catch (e) {
      if (e && e.codigo === 'cancelado') { set({ paso: 'inicio' }); return; }
      const c = e && e.codigo, seg = Math.round((Date.now() - S.cargando.t0) / 1000);
      M.evento(c === 'red' ? 'error_red' : c === 'formato' ? 'error_formato' : ['api', 'saturado', 'limite', 'busqueda', 'saldo', 'clave', 'cupo', 'codigo', 'config'].indexOf(c) >= 0 ? 'error_ia' : 'error_otro');
      set({ fallo: { mensaje: (e && e.mensaje) || 'Algo ha fallado.', seg } });
    }
  }
  function sumar(P, c) { if (!c) return; P.consumo.entrada += c.entrada; P.consumo.salida += c.salida; P.consumo.busquedas += c.busquedas; }
  const lecturaDe = P => ({ resumen: P.resumen, estado: P.estado, titulo: P.titulo, fuenteOriginal: P.fuenteOriginal, esPregunta: P.esPregunta, gancho: P.gancho, preguntas: P.preguntas, original: P.original, tramos: P.tramos, portada: P.portada, paraChat: P.paraChat, also: P.also });
  async function revisarPieza(P) {
    P.revision = { estado: 'en_curso', cambios: [] }; if (S.P === P) render();
    try {
      const r = await M.revisar(P);
      sumar(P, r.consumo);
      P.revision = { estado: 'hecho', cambios: r.cambios };
      M.memoria.guardar(P.huella, lecturaDe(P));
    } catch (e) { P.revision = { estado: 'error', cambios: [] }; }
    store.guardar(P);
    if (S.P && S.P.id === P.id) { S.P = P; S.fichasListas = null; const y = window.scrollY; render(); window.scrollTo(0, y); }
  }
  function abrirPieza(P) {
    if (P && P.captura && !(S.captura && S.captura.id === P.id)) capturas.leer(P.id).then(c => { if (c && S.P && S.P.id === P.id) { S.captura = Object.assign({ id: P.id }, c); S.fichas = null; render(); } });
    abrirPieza2(P);
  }
  function abrirPieza2(P) { set({ P: migrar(P), paso: 'pieza', modo: 'investigar', hoja: null, error: '', det: {}, verOriginal: false, alternativas: false, quiere: false, corto: null }); window.scrollTo(0, 0); }
  let reloj = null;
  function tic() {
    clearInterval(reloj);
    reloj = setInterval(() => {
      if (S.paso === 'leyendo' || (S.hoja && S.hoja.cargando)) {
        const s = Math.round((Date.now() - (S.cargando ? S.cargando.t0 : Date.now())) / 1000);
        const el = document.getElementById('seg'); if (el) el.textContent = s + ' s';
        const fase = document.getElementById('fase'); if (fase) fase.innerHTML = fasesHTML(s);
      } else clearInterval(reloj);
    }, 1000);
  }
  const FASES = [[0, 'Leyendo lo que te ha llegado'], [5, 'Buscando fuentes'], [20, 'Comprobando frase a frase'], [38, 'Preparando tus fichas']];
  const fasesHTML = s => FASES.map(([t, l], i) => { const hecho = i + 1 < FASES.length && s >= FASES[i + 1][0], activo = s >= t && !hecho; return `<li style="display:flex;gap:10px;align-items:center;font-size:16px;${s < t ? 'color:var(--line)' : ''}"><span aria-hidden="true" style="width:16px">${hecho ? '✓' : activo ? '•' : ''}</span><span class="${activo ? 'think' : ''}">${l}</span></li>`; }).join('');

  // ---------- preguntar ----------
  async function preguntar(texto) {
    texto = (texto || '').trim(); if (!texto) return;
    const P = S.P;
    const inp = document.getElementById('q'); if (inp) inp.value = '';
    ctrl = new AbortController();
    S.cargando = { t0: Date.now() };
    set({ hoja: { cargando: true, pregunta: texto } }); tic();
    try {
      const r = await M.responder(texto, P, ctrl.signal);
      sumar(P, r.consumo);
      P.hechas = (P.hechas || []).concat([texto]);
      if (r.ninguna) { guardaP(); set({ hoja: { ninguna: true, pregunta: texto, r: r.r } }); return; }
      if (r.siguientes && r.siguientes.length) P.preguntas = (P.preguntas || []).concat(r.siguientes.filter(q => !esta(P.preguntas, q)));
      M.evento('pregunta');
      guardaP();
      let n = 1; while (P.N['l' + n]) n++;
      const k = 'l' + n;
      P.N[k] = r.nodo;
      if (cuenta(Object.assign({}, P, { destino: 'redes' })) < MAX_FICHAS) P.fichas = (P.fichas || []).concat([k]);
      guardaP();
      set({ hoja: null });
      setTimeout(() => { const el = document.getElementById('b-' + k); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80);
    } catch (e) {
      if (e && e.codigo === 'cancelado') { set({ hoja: null }); return; }
      set({ hoja: { error: (e && e.mensaje) || 'Algo ha fallado.', pregunta: texto } });
    }
  }

  // ---------- pantallas ----------
  function render() {
    const f = { inicio: vInicio, ajustes: vAjustes, guia: vGuia, leyendo: vLeyendo, pieza: () => S.modo === 'componer' ? vPieza() : vInvestigar(), vista: vVista, cargavista: vCargaVista }[S.paso] || vInicio;
    app.innerHTML = f();
    bind();
    escalar();
    if (S.paso === 'pieza' && S.modo === 'componer' && S.P && S.P.revision.estado !== 'en_curso' && (!fichasListas(S.P) || !enlaceListo(S.P)) && !preparando) programarPreparar();
  }

  function vInicio() {
    const todas = store.lista();
    const POR = escritorio() ? 6 : 3, pags = Math.max(1, Math.ceil(todas.length / POR));
    S.pp = Math.min(Math.max(S.pp || 0, 0), pags - 1);
    const piezas = todas.slice(S.pp * POR, S.pp * POR + POR);
    const modo = M.modo(), pausa = !!(S.yo && S.yo.pausa) && modo !== 'clave', sinAcceso = modo === 'falta_codigo' || pausa;
    const hay = !!((S.entrada.texto || '').trim() || S.entrada.imagen);
    if (S.ejemplo === undefined) cargarEjemplo();
    const E = S.ejemplo, PC = ordenador();
    return `<header class="top">${logoBtn(24)}<button class="link" data-go="ajustes" style="font-weight:500">Ajustes</button></header>
<main class="home">
<section class="pad h-main" style="padding-top:18px;display:flex;flex-direction:column;gap:16px">
<h1 style="margin:0;font-size:40px;line-height:.98;letter-spacing:-.035em;font-weight:700">¿Te ha llegado algo?</h1>
<p style="margin:0;font-size:17px;line-height:1.4">Pégalo y te cuento el ${hl('resto')}: qué hay detrás, en qué punto está y qué no te cuentan. Con fuentes.</p>
${S.error ? `<div class="err" role="alert">${esc(S.error)}</div>` : ''}
${pausa ? `<div class="aviso" style="display:flex;flex-direction:column;gap:6px"><b>and also está en pausa para invitaciones</b><span style="font-size:14px;line-height:1.4">Muy pronto podrás conectar tu propia IA y seguir usándolo. Las piezas que ya tienes siguen aquí.</span></div>` : sinAcceso ? `<div class="aviso" style="display:flex;flex-direction:column;gap:6px"><b>Te falta la invitación</b><span style="font-size:14px;line-height:1.4">and also está en pruebas. Pide a quien te lo pasó un enlace de invitación (andalso.news/?c=…) y ábrelo una vez en ${aqui()}.</span></div>` : ''}
<form id="fin" class="composer entrada">
${S.entrada.imagen ? `<div style="display:flex;gap:12px;align-items:center"><img src="data:image/jpeg;base64,${S.entrada.imagen.datos}" alt="Tu captura" style="width:64px;height:auto;max-height:110px;object-fit:cover;border:2px solid var(--ink)"><div style="display:flex;flex-direction:column;gap:4px"><b style="font-size:15px">Captura lista</b><button type="button" class="link" data-quitaimg style="padding:0;align-self:flex-start">Quitar</button></div></div>` : ''}
<label for="tin" class="sr">Lo que te ha llegado o tu pregunta</label>
<textarea id="tin" rows="${PC ? (hay && !S.entrada.imagen ? 6 : 4) : (hay && !S.entrada.imagen ? 4 : 2)}" placeholder="${S.entrada.imagen ? 'Añade un comentario si quieres' : PC ? 'Pega aquí con ' + tecla('V') + ' un mensaje, un titular, un enlace o una captura… o escribe tu pregunta' : 'Pega aquí un mensaje, un titular o un enlace… o escribe tu pregunta'}">${esc(S.entrada.texto)}</textarea>
${PC ? `<div class="pc-acc"><label class="pc-drop"><input id="fimg" type="file" accept="image/*" class="sr"><span><b>Arrastra aquí una captura</b> o <u>elige un archivo</u></span></label><button class="btn dark" type="submit" ${sinAcceso || !hay ? 'disabled' : ''} style="min-height:56px;font-size:17px;padding:0 28px">Cuéntame el resto</button></div>
<div style="display:flex;justify-content:space-between;gap:16px;align-items:center"><span class="small" style="font-size:12px">${hay ? tecla('↵') + ' para enviar' : 'También sirve una foto de pantalla: ' + (esMac ? '⌘⇧4' : 'Win+Mayús+S') + ' y pégala aquí'}</span>${hay ? '<button type="button" class="link" data-limpiar style="color:var(--grey);padding:0;font-size:13px">Empezar de nuevo</button>' : ''}</div>`
      : hay ? `<button class="btn dark" type="submit" ${sinAcceso ? 'disabled style="min-height:56px;font-size:17px;opacity:.5"' : 'style="min-height:56px;font-size:17px"'}>Cuéntame el resto</button>
<div style="display:flex;gap:16px"><button type="button" class="link" data-limpiar style="color:var(--grey)">Empezar de nuevo</button></div>`
      : `<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
<button type="button" class="btn dark" data-pegar style="min-height:56px;display:flex;flex-direction:column;justify-content:center;gap:1px"><span style="font-size:16px">Pegar</span><span style="font-size:11px;font-weight:500;opacity:.8">texto, enlace o captura</span></button>
<label class="btn" style="min-height:56px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:1px;cursor:pointer"><span style="font-size:16px">Subir captura</span><span style="font-size:11px;font-weight:500">de tu galería</span><input id="fimg" type="file" accept="image/*" class="sr"></label>
</div>`}
</form>
<button class="link" data-go="guia" style="align-self:flex-start;font-size:14px">${PC ? 'Úsalo desde WhatsApp Web o cualquier web, con un botón en tu barra de marcadores →' : 'Úsalo directamente desde WhatsApp, Instagram o Chrome →'}</button>
</section>
<section class="pad h-side" style="padding-top:6px;display:flex;flex-direction:column;gap:12px">
<h2 class="h2">Así funciona</h2>
${E ? `<a href="#v=${esc(E.id)}" class="ejemplo" style="text-decoration:none;color:inherit"><div class="slidebox thumb">${slideHTML(E.P, 'gancho', 1, 1)}</div><div style="display:flex;flex-direction:column;gap:6px;min-width:0"><span class="small">Le llegó esto a alguien:</span><span style="font-size:15px;line-height:1.3;font-weight:500">«${esc(ganchoDe(E.P))}»</span><span style="font-size:15px;line-height:1.3;font-weight:700">${resaltar(titular(E.P))}</span><span style="font-size:14px;font-weight:600;text-decoration:underline;text-underline-offset:3px">Ver el ejemplo completo →</span></div></a>` : ''}
<ol class="pasos">
<li><b>Pega lo que te llega.</b> Un mensaje del grupo, una captura, un titular, un enlace o tu pregunta.</li>
<li><b>Mira lo que hay detrás.</b> En qué punto está, qué es cierto, qué no y qué no te cuentan, con fuentes. Y tira del hilo.</li>
<li><b>Cuéntalo entero, si quieres.</b> Una ficha para el grupo o un post para redes, con enlace a todo lo comprobado.</li>
</ol>
</section>
${todas.length ? `<section class="pad h-piezas" style="padding-top:4px;display:flex;flex-direction:column;gap:10px">
<div style="display:flex;justify-content:space-between;align-items:baseline"><span class="lab">tus piezas</span><span class="small" style="font-size:12px">${todas.length}</span></div>
<div class="grid-p" style="display:grid;grid-template-columns:repeat(${POR},minmax(0,1fr));gap:12px">${piezas.map(p => `<div style="display:flex;flex-direction:column;gap:6px;min-width:0"><button class="btn" data-abrir="${esc(p.id)}" aria-label="Abrir ${esc(p.titulo)}" style="border:0;padding:0;min-height:0;display:flex;flex-direction:column;gap:6px;text-align:left"><div class="slidebox thumb">${slideHTML(p, 'gancho', 1, 1)}</div><span style="font-size:13px;line-height:1.2;font-weight:600;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(p.titulo)}</span></button><span style="display:flex;justify-content:space-between;align-items:center"><span class="small" style="font-size:11px">${esc(p.fecha || '')}</span><button class="link" data-borrar="${esc(p.id)}" aria-label="Borrar ${esc(p.titulo)}" style="font-size:11px;color:var(--grey);padding:0">Borrar</button></span></div>`).join('')}</div>
${pags > 1 ? `<div style="display:flex;justify-content:space-between;align-items:center"><button class="btn" data-pp="-1" ${S.pp === 0 ? 'disabled' : ''} aria-label="Más recientes" style="min-height:40px;min-width:48px">←</button><span class="small">${S.pp + 1} de ${pags}</span><button class="btn" data-pp="1" ${S.pp >= pags - 1 ? 'disabled' : ''} aria-label="Anteriores" style="min-height:40px;min-width:48px">→</button></div>` : ''}
</section>` : ''}
<p class="small pad h-pie" style="margin:0;line-height:1.45;padding-top:10px">Tus piezas se guardan en ${aqui()}. Lo que pegas se envía a la IA para buscar fuentes; nunca nombres de personas privadas.</p>
<footer class="pad h-pie" style="display:flex;gap:14px;flex-wrap:wrap;font-size:13px;color:var(--grey);padding-top:8px;padding-bottom:28px"><a href="empresa.html">Sobre and also</a><a href="privacidad.html">Privacidad</a><a href="about.html">English</a></footer>
</main>`;
  }
  async function cargarEjemplo() {
    S.ejemplo = null;
    try {
      const id = await M.ejemplo.leer(); if (!id) return;
      const P = validarPieza(await M.leerPieza(id)); if (!P) return;
      S.ejemplo = { id, P }; if (S.paso === 'inicio') render();
    } catch (e) {}
  }

  function vGuia() {
    if (ordenador()) return vGuiaPC();
    return `<header class="top">${logoBtn(22)}<button class="btn" data-go="inicio" style="min-height:36px;font-size:13px">Volver</button></header>
<main class="pad estrecho" style="display:flex;flex-direction:column;gap:18px">
<h1 style="margin:6px 0 0;font-size:30px;line-height:1.02;letter-spacing:-.025em">Úsalo desde WhatsApp</h1>
<section class="card" style="display:flex;flex-direction:column;gap:8px"><h2 style="margin:0;font-size:19px">En cualquier móvil, en dos toques</h2>
<ol style="margin:0;padding-left:20px;font-size:15px;line-height:1.5;display:flex;flex-direction:column;gap:6px"><li>En WhatsApp, mantén pulsado el mensaje y pulsa <b>Copiar</b>.</li><li>Abre and also y pulsa <b>Pegar</b>. Listo.</li></ol></section>
<section class="card" style="display:flex;flex-direction:column;gap:8px"><h2 style="margin:0;font-size:19px">Android: directo desde Compartir</h2>
<ol style="margin:0;padding-left:20px;font-size:15px;line-height:1.5;display:flex;flex-direction:column;gap:6px"><li>Abre and also en Chrome, menú ⋮ → <b>Instalar aplicación</b>.</li><li>Desde ese momento, al pulsar <b>Compartir</b> en un mensaje o enlace, aparece and also en la lista.</li></ol></section>
<section class="card" style="display:flex;flex-direction:column;gap:8px"><h2 style="margin:0;font-size:19px">iPhone: un Atajo para enlaces y textos</h2>
<p style="margin:0;font-size:14px;line-height:1.45;color:var(--grey)">Sirve desde Safari, Chrome, Instagram, X o cualquier app con el botón de compartir. and also empieza a leer solo.</p>
<ol style="margin:0;padding-left:20px;font-size:15px;line-height:1.5;display:flex;flex-direction:column;gap:6px"><li>Abre la app <b>Atajos</b> y crea uno nuevo con <b>+</b>.</li><li>En los detalles del atajo, activa <b>Mostrar en hoja de compartir</b> y elige <b>Texto</b> y <b>URL</b>.</li><li>Añade la acción <b>Codificar URL</b> con la entrada del atajo.</li><li>Añade <b>Abrir URL</b> con esta dirección seguida del resultado anterior:<br><code style="font-size:13px;word-break:break-all">https://andalso.news/?go=1&amp;t=</code></li><li>Llámalo <b>Cuéntame el resto</b>. Aparecerá al pulsar Compartir.</li></ol>
<p style="margin:0;font-size:13px;line-height:1.45;color:var(--grey)">Antes, abre una vez el enlace de invitación en Safari para que la invitación quede guardada allí.</p></section>
</main>`;
  }

  function vGuiaPC() {
    return `<header class="top">${logoBtn(22)}<button class="btn" data-go="inicio" style="min-height:36px;font-size:13px">Volver</button></header>
<main class="pad estrecho" style="display:flex;flex-direction:column;gap:18px">
<h1 style="margin:6px 0 0;font-size:34px;line-height:1.02;letter-spacing:-.025em">and also en el ordenador</h1>
<p style="margin:0;font-size:16px;line-height:1.45">Lo que te llega por WhatsApp Web, Telegram, el correo o cualquier web, en dos gestos.</p>
<section class="card" style="display:flex;flex-direction:column;gap:10px"><h2 style="margin:0;font-size:19px">Un botón en tu barra de marcadores</h2>
<p style="margin:0;font-size:15px;line-height:1.45">Arrastra este botón a la barra de marcadores. En cualquier web, selecciona un texto (o nada, para usar la página entera) y púlsalo: and also se abre y empieza a leer solo.</p>
<a class="btn dark" href="${esc(BOOKMARKLET)}" data-bookmarklet style="align-self:flex-start;display:inline-flex;align-items:center;text-decoration:none;cursor:grab">Cuéntame el resto</a>
<span class="small" style="line-height:1.4">¿No ves la barra? ${esMac ? '⌘⇧B' : 'Ctrl+Mayús+B'} la muestra en Chrome, Edge y Firefox; en Safari, Visualización → Mostrar barra de favoritos.</span></section>
<section class="card" style="display:flex;flex-direction:column;gap:10px"><h2 style="margin:0;font-size:19px">Desde WhatsApp Web o Telegram</h2>
<ol style="margin:0;padding-left:20px;font-size:15px;line-height:1.5;display:flex;flex-direction:column;gap:6px"><li>Copia el mensaje: pasa el ratón por encima, abre el menú del mensaje y elige <b>Copiar</b>. Si es una imagen o un vídeo, haz una captura con <b>${esMac ? '⌘⇧4' : 'Win+Mayús+S'}</b>.</li><li>En and also, pega con <b>${tecla('V')}</b> o arrastra la captura a la caja.</li><li>Cuando lo tengas, compártelo de vuelta: copia la ficha y pégala en el chat con <b>${tecla('V')}</b>.</li></ol></section>
<section class="card" style="display:flex;flex-direction:column;gap:10px"><h2 style="margin:0;font-size:19px">En el móvil</h2>
<p style="margin:0;font-size:15px;line-height:1.45">Abre andalso.news en el móvil con tu enlace de invitación. Desde allí se puede usar con el botón de compartir de WhatsApp, Instagram o Chrome.</p></section>
<p class="small" style="margin:0;line-height:1.45">Antes de usar el botón, abre una vez tu enlace de invitación en este navegador para que quede guardado.</p>
</main>`;
  }

  function vLeyendo() {
    const s = S.cargando ? Math.round((Date.now() - S.cargando.t0) / 1000) : 0;
    if (S.fallo) return `<header class="top">${logoBtn(22)}</header>
<main class="pad estrecho" style="display:flex;flex-direction:column;gap:16px;padding-top:28px">
<h1 style="margin:0;font-size:26px;line-height:1.1;letter-spacing:-.02em">No he podido terminar</h1>
<div class="err" role="alert">${esc(S.fallo.mensaje)}</div>
<p class="small" style="margin:0">Ha fallado a los ${S.fallo.seg} s. Tu texto sigue aquí: puedes reintentar o recortarlo.</p>
<button class="btn dark" data-reintentar style="min-height:52px">Reintentar</button>
<button class="btn" data-go="inicio">Cambiar el texto</button>
</main>`;
    return `<header class="top">${logo(22)}</header>
<main class="pad estrecho" style="display:flex;flex-direction:column;gap:22px;padding-top:28px">
${S.previa && S.previa.gancho ? `<div style="display:flex;flex-direction:column;gap:8px"><span style="font-size:14px;font-weight:600;color:var(--grey)">Te ha llegado que</span><span style="font-size:24px;line-height:1.25;font-weight:500">«${esc(sinComillas(S.previa.gancho))}»</span></div>` : '<span style="font-size:24px;line-height:1.25;font-weight:500" class="think">Leyendo…</span>'}
<ul id="fase" style="list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:10px">${fasesHTML(s)}</ul>
<p class="small" style="margin:0">Suele tardar entre 20 y 60 segundos · <span id="seg">${s} s</span></p>
<button class="btn" data-cancelar>Cancelar</button>
</main>`;
  }

  function detalleHTML(P, k) {
    if (k === 'gancho') return `<div class="det"><span class="lab">${P.esPregunta ? 'lo que se suele dar por hecho' : 'lo que llegó, frase a frase'}</span>${trs(P).map(seg => { const t = P.tramos[seg.k]; return `<div class="fila"><span class="lab" style="font-size:12px">${esc(t.ver)}</span><span style="font-size:15px;line-height:1.35;font-weight:500">${mark(esc(seg.t), t.ver)}</span><span style="font-size:14px;line-height:1.35;color:var(--grey)">${esc(t.porque)} · ${fuente(t.fuente, t.url)}</span></div>`; }).join('')}</div>`;
    if (k === 'also') return `<div class="det"><span class="lab" style="font-size:12px">${esc(P.also.ver)}</span><span style="font-size:15px;line-height:1.35">${esc(P.also.big)}</span><span style="font-size:14px;color:var(--grey)">${fuente(P.also.fuente, P.also.url)}</span></div>`;
    if (/^f\d+$/.test(k)) { const seg = trs(P)[+k.slice(1)], t = P.tramos[seg.k]; return `<div class="det"><span class="lab" style="font-size:12px">${esc(t.ver)}</span><span style="font-size:15px;line-height:1.35;font-weight:500">${mark(esc(seg.t), t.ver)}</span><span style="font-size:14px;line-height:1.35;color:var(--grey)">${esc(t.porque)} · ${fuente(t.fuente, t.url)}</span></div>`; }
    const n = P.N[k];
    return `<div class="det"><span style="font-size:15px;line-height:1.4">${esc(n.r || n.titulo)}</span>${n.items.map(e => `<div class="fila"><span class="lab" style="font-size:12px">${esc(e.ver)}</span><span style="font-size:15px;line-height:1.35;font-weight:500">${esc(e.t)}</span><span style="font-size:14px;color:var(--grey)">${fuente(e.f, e.url)}</span></div>`).join('')}<button class="link" data-quitaq="${k}" style="align-self:flex-start;color:var(--grey);font-size:13px">Quitar esta pregunta</button></div>`;
  }

  function vPieza() {
    const P = S.P, chat = P.destino === 'chat', d = diapos(P), sel = d.slice(1);
    const hechas = (P.hechas || []).map(x => x.toLowerCase());
    const sugeridas = (P.preguntas || []).filter(q => !esta(hechas, q.toLowerCase())).slice(0, 5);
    const rev = P.revision || {};
    const revHTML = rev.estado === 'en_curso' ? '<span class="think">Revisando veredictos y fuentes…</span>'
      : rev.estado === 'hecho' ? (rev.memoria ? 'Respuesta ya revisada' : rev.cambios.length ? `Revisado · ${rev.cambios.length} ${rev.cambios.length === 1 ? 'ajuste' : 'ajustes'} <button class="link" data-verajustes style="font-size:13px;padding:0">ver</button>` : 'Revisado: todo cuadra con sus fuentes')
        : rev.estado === 'error' ? 'No se ha podido revisar: mira las fuentes antes de enviar' : '';
    const cartas = candidatas(P).map(k => {
      const dentro = k === 'gancho' || esta(sel, k);
      return `<article class="fcard${!chat && !dentro ? ' fuera' : ''}"><button class="slidebtn" data-det="${k}" aria-label="Ver detalle y fuentes"><div class="slidebox fill">${slideHTML(P, k, 1, 1)}</div></button>
<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;min-height:40px">
${chat ? (k === 'gancho' ? '<span style="font-size:13px;font-weight:600">Esta es la que se envía</span>' : '<span class="small" style="font-size:13px">Para que entiendas el resto</span>') : (k === 'gancho' ? '<span style="font-size:13px;font-weight:600">Lo que hay detrás · siempre va</span>' : `<span style="display:flex;align-items:center;gap:8px"><button class="incl${dentro ? ' on' : ''}" data-incluir="${k}" aria-pressed="${dentro}">${dentro ? '✓ En el post' : '+ Añadir'}</button>${debil(P, k) ? '<span class="small" style="font-size:12px">aporta poco</span>' : ''}</span>`)}
<button class="link" data-det="${k}" style="font-size:13px">${S.det[k] ? 'Ocultar fuentes' : 'Fuentes y detalle'}</button></div>
${S.det[k] ? detalleHTML(P, k) : ''}</article>`;
    }).join('');
    const body = `<div class="comp" style="display:flex;flex-direction:column">
${P.avisoBusqueda ? '<div class="pad c-aviso" style="padding-bottom:0"><div class="err">Alguna búsqueda falló mientras leía. Revisa las fuentes antes de mandar nada.</div></div>' : ''}

<section class="pad c-dest" style="display:flex;flex-direction:column;gap:12px;padding-top:0;padding-bottom:16px">
<div class="seg" role="radiogroup" aria-label="para dónde">${[['chat', 'Para el chat', '1 ficha + texto'], ['redes', 'Post de Instagram', (chat ? 1 + Math.min(MAX_FICHAS, 1 + (P.fichas || []).filter(k => k !== 'gancho' && valida(P, k)).length) : d.length) + ' imágenes + pie']].map(([k, l, s]) => `<button class="btn ${P.destino === k ? 'on' : ''}" role="radio" aria-checked="${P.destino === k}" data-destino="${k}" style="min-height:52px;display:flex;flex-direction:column;justify-content:center;gap:1px"><span>${l}</span><span style="font-size:11px;font-weight:500">${s}</span></button>`).join('')}</div>

</section>
<section class="pad c-prev" style="display:flex;flex-direction:column;gap:10px;padding-top:0">
<h2 class="h2">${chat ? 'Así le llegará' : 'Así se verá el post'}</h2>
${!chat ? `<div class="igp"><div class="igp-h"><span class="igp-av" aria-hidden="true"></span><b>tu cuenta</b>${ordenador() ? '<span style="margin-left:auto;display:flex;gap:6px"><button class="igp-n" data-igp="-1" aria-label="Imagen anterior">‹</button><button class="igp-n" data-igp="1" aria-label="Imagen siguiente">›</button></span>' : '<span style="margin-left:auto;font-size:12px;color:var(--grey)">desliza →</span>'}</div><div class="igp-s">${d.map((k, i) => `<div class="igp-i"><div class="slidebox ig">${slideHTML(P, k, i + 1, d.length)}</div></div>`).join('')}</div><p id="ig-t" class="igp-t">${esc(textoPie(P))}</p></div>
${P.captura ? `<button class="opt ${conCaptura(P) ? 'on' : ''}" role="switch" aria-checked="${conCaptura(P)}" data-usarcaptura><span class="sw" aria-hidden="true"></span><span style="display:flex;flex-direction:column;gap:2px"><span style="font-size:15px;font-weight:700">Empezar con tu captura</span><span style="font-size:13px;line-height:1.3;color:var(--grey)">${conCaptura(P) ? 'Antes de publicar, mira que no se vean nombres, teléfonos ni fotos de perfil de nadie.' : 'Desactivado: la primera imagen cita lo que te llegó, sin la captura.'}</span></span><span></span></button>` : ''}
<span class="small" style="line-height:1.4">Primero lo que te llegó, luego lo que hay detrás. Solo van las fichas que aportan algo: puedes cambiarlas abajo.</span>` : `<div class="wa"><div class="wa-b">
<div class="wa-imgs">${d.slice(0, 3).map((k, i) => `<div class="wa-img"><div class="slidebox thumb">${slideHTML(P, k, i + 1, d.length)}</div>${i === 2 && d.length > 3 ? `<span class="wa-mas">+${d.length - 3}</span>` : ''}</div>`).join('')}</div>
${P.destino === 'chat' ? `<p id="wa-t" class="wa-t">${esc(P.paraChat || plano(titular(P)))}</p>` : ''}
${P.conEnlace ? `<div class="wa-link"><div class="slidebox thumb">${slideHTML(P, 'gancho', 1, 1)}</div><div style="display:flex;flex-direction:column;gap:2px;min-width:0"><b style="font-size:14px;line-height:1.25">${esc(plano(titular(P)))}</b><span style="font-size:12px;line-height:1.3;color:var(--grey);display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(P.resumen || 'El resto, con fuentes')}</span><span style="font-size:12px;color:var(--grey)">and also · enlace</span></div></div>` : ''}
</div></div>
<span class="small" style="line-height:1.4">${P.conEnlace ? 'Al tocar el enlace se abre la explicación completa en and also, con fuentes, y puede preguntar lo que quiera.' : 'Sin enlace solo llegan las imágenes: quien lo reciba no podrá ver las fuentes.'}</span>`}
</section>
<section class="pad c-txt" style="display:flex;flex-direction:column;gap:10px;padding-top:6px">
${chat ? `<label for="chat" style="font-size:14px;font-weight:600;color:var(--grey)">Texto para el chat</label>
<textarea id="chat" rows="3" style="min-height:84px;font-size:16px">${esc(P.paraChat || plano(titular(P)))}</textarea>` : `<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><label for="pie" style="font-size:14px;font-weight:600;color:var(--grey)">Pie de foto</label>${P.pie ? '<button class="link" data-repie style="font-size:13px;padding:0">Rehacer</button>' : ''}</div>
<textarea id="pie" rows="7" style="min-height:150px;font-size:15px;line-height:1.4">${esc(P.pie || pieDe(P))}</textarea>
<span class="small" style="line-height:1.4">${ordenador() ? 'Al terminar, cópialo con un botón y pégalo al publicar en Instagram.' : 'Se copia solo al compartir: en Instagram, mantén pulsado el pie y pega.'}${P.conEnlace ? ' El enlace va al final del pie.' : ''}</span>`}
<button class="opt ${P.conEnlace ? 'on' : ''}" role="switch" aria-checked="${!!P.conEnlace}" data-conenlace><span class="sw" aria-hidden="true"></span><span style="display:flex;flex-direction:column;gap:2px"><span style="font-size:15px;font-weight:700">Añadir un enlace con las fuentes</span><span style="font-size:13px;line-height:1.3;color:var(--grey)">${P.conEnlace ? 'Quien lo abra verá la explicación entera y las fuentes.' : chat ? 'Desactivado: solo se comparten la ficha y el texto.' : 'Desactivado: el pie lleva los nombres de las fuentes, sin enlace.'}</span></span><span></span></button>
${P.conEnlace ? `<div style="display:flex;gap:8px;align-items:center;min-height:40px">${S.corto && S.corto.error ? `<span class="small" style="color:var(--ink)">${esc(S.corto.error)}</span>` : enlaceListo(P) && P.corto ? `<span style="flex:1 1 auto;min-width:0;font-size:14px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(P.corto.url.replace(/^https:\/\//, ''))}</span><button class="btn" data-copiar style="min-height:40px;font-size:14px">Copiar</button>` : '<span class="small think">Creando el enlace…</span>'}</div>` : ''}
${S.yo && S.yo.rol === 'maestro' && P.corto && P.corto.id ? '<button class="link" data-fijarejemplo style="align-self:flex-start;font-size:13px">Usar como ejemplo en la portada</button>' : ''}
${S.error ? `<div class="err" role="alert">${esc(S.error)}</div>` : ''}
${S.alternativas || (S.fichas && fichasListas(P) && !puedeCompartirFicheros(S.fichas.files)) ? alternativasHTML(P) : ''}
</section>
<section class="pad c-fh" style="display:flex;flex-direction:column;gap:6px;padding-bottom:6px"><h2 class="h2">${chat ? 'La ficha que se envía y el resto, por si quieres cambiar algo' : 'Qué fichas van en el post'}</h2></section>
<section class="pad c-cartas" style="display:flex;flex-direction:column;gap:22px;padding-top:0">${cartas}</section>
<section class="pad c-mas" style="display:flex;flex-direction:column;gap:10px;padding-top:6px">
<span style="font-size:14px;font-weight:600;color:var(--grey)">Sigue preguntando</span>
${sugeridas.map(q => `<button class="sug" data-sug="${esc(q)}"><span>${esc(q)}</span><span aria-hidden="true">→</span></button>`).join('')}
<form id="fq" class="composer" style="gap:8px;padding:10px"><label for="q" class="sr">Tu pregunta</label><div style="display:flex;gap:8px"><input id="q" type="text" autocomplete="off" enterkeyhint="send" placeholder="${sugeridas.length ? 'O escribe la tuya' : 'Escribe tu pregunta'}" style="border:0;padding:0 4px;background:transparent"><button class="btn dark" type="submit" style="min-height:44px">Preguntar</button></div></form>
<span class="small">Cada respuesta se convierte en una ficha.</span>
</section>

</div>`;
    const n = d.length, que = chat ? 'la ficha y el texto' + (P.conEnlace && !(S.corto && S.corto.error) ? ' con enlace' : '') : 'las ' + n + ' imágenes';
    const bar = `<div class="bar" style="flex-direction:row">${rev.estado === 'en_curso' ? `<button class="btn dark" data-compartir style="flex:1 1 auto;min-height:52px;font-size:16px;opacity:.75"><span class="think">Revisando antes de compartir…</span></button>` : fichasListas(P) && enlaceListo(P) ? `<button class="btn dark" data-compartir style="flex:1 1 auto;min-height:52px;font-size:16px">${ordenador() ? (chat ? 'Enviar: copiar ' + que : 'Publicar: descargar ' + que + ' y el pie') : chat ? (S.quiere ? 'Listo: compartir ' : 'Compartir ') + que : (S.quiere ? 'Listo: ' : '') + 'Copiar pie y compartir ' + que}</button>` : `<button class="btn dark" data-compartir style="flex:1 1 auto;min-height:52px;font-size:16px;opacity:.75"><span class="think">Preparando ${chat ? 'la ficha' : 'las fichas'}…</span></button>`}</div>`;
    return `<header class="top"><div style="display:flex;align-items:baseline;gap:12px;min-width:0">${logoBtn(22)}<span style="font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(P.titulo)}</span></div><button class="btn" data-modo="investigar" style="min-height:36px;font-size:13px;flex:none">← Volver</button></header>
<main style="border-top:2px solid var(--ink)"><div class="pad ancho" style="padding-bottom:0"><h1 style="margin:0;font-size:26px;line-height:1.05;letter-spacing:-.02em">Componer una ficha</h1><p class="small" style="margin:6px 0 0">Mira cómo le llegará y elige qué va. Todo sale de lo que has investigado.</p></div>${body}</main>${bar}${hojaHTML()}`;
  }

  const ETQ = { 'hecho asentado': 'Hecho asentado', 'confirmado': 'Confirmado', 'anunciado': 'Anunciado, sin confirmar', 'en revisión': 'En revisión', 'en discusión': 'En discusión', 'desmentido': 'Desmentido', 'opinión': 'Opinión', 'sin datos': 'Sin datos suficientes' };
  function estadoHTML(P) {
    const e = P.estado; if (!e) return '';
    return `<div class="estado"><span class="etq">${esc(ETQ[e.etiqueta] || e.etiqueta)}</span><span style="font-size:16px;line-height:1.4">${esc(e.explicacion)}</span><span class="small">${fuente(e.fuente, e.url)}</span></div>`;
  }
  function bloqueHTML(P, k) {
    const n = P.N[k];
    return `<article id="b-${k}" class="bloque"><span style="font-size:14px;font-weight:600;color:var(--grey)">${esc(n.q)}</span>
<span style="font-size:21px;line-height:1.15;font-weight:700;letter-spacing:-.015em">${esc(n.titulo)}</span>${n.r && n.r !== n.titulo ? `<span style="font-size:16px;line-height:1.45">${esc(n.r)}</span>` : ''}
${n.items.map(e => `<div class="fila"><span class="lab" style="font-size:11px">${esc(e.ver)}</span><span style="font-size:15px;line-height:1.35">${esc(e.t)}</span><span style="font-size:13px;color:var(--grey)">${fuente(e.f, e.url)}</span></div>`).join('')}
<button class="link" data-quitaq="${k}" style="align-self:flex-start;color:var(--grey);font-size:13px">Quitar</button></article>`;
  }
  function lecturaHTML(P, revHTML) { return heroHTML(P, revHTML) + cuerpoHTML(P); }
  function heroHTML(P, revHTML) {
    const rev = P.revision || {};
    return `<section class="hero">
<span class="hero-l">${P.esPregunta ? 'Preguntas por' : 'Te ha llegado que'}</span>
<span class="hero-g">«${esc(ganchoDe(P))}»</span>
${P.estado ? `<span class="hero-etq">${esc(ETQ[P.estado.etiqueta] || P.estado.etiqueta)}</span>` : ''}
<span class="hero-l" style="margin-top:6px">Lo que hay detrás</span>
<span class="hero-t">${resaltar(titular(P))}</span>
<div style="display:flex;gap:16px;flex-wrap:wrap;align-items:center;margin-top:4px"><button class="link" data-veroriginal style="color:#BDBBB5;font-weight:500">${S.verOriginal ? 'Ocultar lo que llegó' : 'Ver lo que llegó'}</button>${P.veces > 1 ? `<span style="font-size:13px;color:#BDBBB5">${P.veces} personas han preguntado esto</span>` : ''}</div>
${S.verOriginal ? `<p style="margin:0;font-size:15px;line-height:1.55;color:#D9D7D1">${esc(P.original.map(x => typeof x === 'string' ? x : x.t).join(''))}</p>` : ''}
${revHTML ? `<span style="font-size:13px;line-height:1.4;color:#BDBBB5">${revHTML}</span>` : ''}
${S.verAjustes && rev.cambios && rev.cambios.length ? `<ul style="margin:0;padding-left:18px;font-size:13px;line-height:1.45;color:#D9D7D1">${rev.cambios.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
</section>`;
  }
  function cuerpoHTML(P) {
    return `${P.resumen || P.estado ? `<section class="pad" style="display:flex;flex-direction:column;gap:12px">
${P.resumen ? `<p class="lead">${esc(P.resumen)}</p>` : ''}
${P.estado ? `<p style="margin:0;font-size:16px;line-height:1.5"><b>${esc(ETQ[P.estado.etiqueta] || P.estado.etiqueta)}.</b> ${esc(P.estado.explicacion)} <span class="small">${fuente(P.estado.fuente, P.estado.url)}</span></p>` : ''}
</section>` : ''}
${P.also ? `<section class="pad" style="padding-top:4px"><div class="also"><span class="also-l">Lo que también es verdad</span><span class="also-t">${esc(P.also.big)}</span><span class="small">${fuente(P.also.fuente, P.also.url)}</span></div></section>` : ''}
<section class="pad" style="display:flex;flex-direction:column;gap:0">
<h2 class="h2" style="margin-bottom:10px">${P.esPregunta ? 'Lo que se suele dar por hecho' : 'Lo que dice, punto por punto'}</h2>
${trs(P).map(seg => { const t = P.tramos[seg.k]; return `<div class="punto"><span class="vtag v-${MK[t.ver]}">${esc(VERBO[t.ver])}</span><span style="font-size:16px;line-height:1.35;font-weight:500">${esc(seg.t)}</span><span style="font-size:14px;line-height:1.4;color:var(--grey)">${esc(t.porque)} · ${fuente(t.fuente, t.url)}</span></div>`; }).join('')}
</section>
`;
  }
  function vInvestigar() {
    const P = S.P, rev = P.revision || {};
    const hechas = (P.hechas || []).map(x => x.toLowerCase());
    const hilos = (P.preguntas || []).filter(q => !esta(hechas, q.toLowerCase())).slice(0, 5);
    const tuyas = Object.keys(P.N || {}).filter(k => P.N[k]);
    const revHTML = rev.estado === 'en_curso' ? '<span class="think">Revisando veredictos y fuentes…</span>'
      : rev.estado === 'hecho' ? (rev.memoria ? 'Respuesta ya revisada' : rev.cambios.length ? `Revisado · ${rev.cambios.length} ${rev.cambios.length === 1 ? 'ajuste' : 'ajustes'} <button class="link" data-verajustes style="font-size:13px;padding:0;color:inherit">ver</button>` : 'Revisado: todo cuadra con sus fuentes')
        : rev.estado === 'error' ? 'No se ha podido revisar: mira las fuentes' : '';
    const body = `${heroHTML(P, revHTML)}<div class="lect"><div class="col-a">${cuerpoHTML(P)}
${tuyas.length ? `<section class="pad" style="padding-top:4px;display:flex;flex-direction:column;gap:14px"><h2 class="h2">Lo que has ido descubriendo</h2>${tuyas.map(k => bloqueHTML(P, k)).join('')}</section>` : ''}</div>
<section class="pad col-b" style="padding-top:${tuyas.length ? 8 : 4}px;display:flex;flex-direction:column;gap:10px">
<h2 class="h2">Sigue el hilo</h2>
${hilos.map(q => `<button class="sug" data-sug="${esc(q)}"><span>${esc(q)}</span><span aria-hidden="true">→</span></button>`).join('')}
<form id="fq" class="composer" style="gap:8px;padding:10px"><label for="q" class="sr">Tu pregunta</label><div style="display:flex;gap:8px"><input id="q" type="text" autocomplete="off" enterkeyhint="send" placeholder="${hilos.length ? 'O pregunta lo que quieras' : 'Pregunta lo que quieras'}" style="border:0;padding:0 4px;background:transparent"><button class="btn dark" type="submit" style="min-height:44px">Preguntar</button></div></form>
</section></div>`;
    const bar = `<div class="bar" style="flex-direction:row"><button class="btn dark" data-modo="componer" style="flex:1 1 auto;min-height:52px;font-size:16px">Contarlo →</button></div>`;
    return `<header class="top"><div style="display:flex;align-items:baseline;gap:12px;min-width:0">${logoBtn(22)}<span style="font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(P.titulo)}</span></div></header>
<main style="border-top:2px solid var(--ink)">${body}</main>${bar}${hojaHTML()}`;
  }

  function hojaHTML() {
    const h = S.hoja; if (!h) return '';
    let inner = '';
    if (h.cargando) inner = `<span style="font-size:17px" class="think">Buscando fuentes…</span><span class="small"><span id="seg">0 s</span></span><button class="btn" data-cancelar>Cancelar</button>`;
    else if (h.error) inner = `<div class="err" role="alert">${esc(h.error)}</div><button class="btn dark" data-close>Vale</button>`;
    else if (h.ninguna) inner = `<span style="font-size:16px;line-height:1.4">${esc(h.r)}</span><span class="small">No me la invento: queda fuera de la pieza.</span><button class="btn dark" data-close>Vale</button>`;
    else {
      const n = h.nodo;
      inner = `<span style="font-size:22px;line-height:1.15;font-weight:700;letter-spacing:-.015em">${esc(n.titulo)}</span>${n.r && n.r !== n.titulo ? `<span style="font-size:16px;line-height:1.4">${esc(n.r)}</span>` : ''}
<div class="list">${n.items.map(e => `<div style="display:flex;flex-direction:column;gap:2px"><span style="font-size:15px;font-weight:700">${esc(e.t)}</span><span style="font-size:12px;color:var(--grey)">${esc(e.ver)} · ${fuente(e.f, e.url)}</span></div>`).join('')}</div>
<div style="display:flex;gap:10px"><button class="btn dark" data-accept style="flex:1 1 auto">Añadir como ficha</button><button class="btn" data-close>Ahora no</button></div>`;
    }
    return `<div class="sheetbg" data-close-bg><div class="sheet" role="dialog" aria-modal="true" aria-label="respuesta"><div class="grab" aria-hidden="true"></div>
<span class="small">has preguntado</span><span style="font-size:18px;font-weight:600;line-height:1.25">«${esc(h.pregunta)}»</span>${inner}</div></div>`;
  }

  // ---------- compartir: fichas y enlace preparados de antemano ----------
  // El móvil solo deja abrir «compartir» justo después del toque: todo se prepara antes.
  const firma = o => { const t = JSON.stringify(o); let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return t.length + ':' + h; };
  function piezaMin(P) {
    const N = {}; Object.keys(P.N || {}).forEach(k => { N[k] = P.N[k]; });
    return { v: 2, preguntas: (P.preguntas || []).slice(0, 6), resumen: P.resumen || '', estado: P.estado || null, titulo: P.titulo, fuenteOriginal: P.fuenteOriginal, esPregunta: !!P.esPregunta, gancho: P.gancho || '', original: P.original, tramos: P.tramos, portada: P.portada, also: P.also, N, fichas: P.fichas, destino: P.destino, tono: P.tono, fecha: P.fecha };
  }
  const firmaFichas = P => firma({ d: diapos(P), m: piezaMin(P), c: P.destino === 'redes' && conCaptura(P) });
  // pie de foto para Instagram: la idea, los puntos que van en el post y las fuentes
  function pieDe(P) {
    const puntos = [], fuentes = [];
    const fu = f => { f = (f || '').trim(); if (f && f !== 'sin fuente' && !esta(fuentes, f)) fuentes.push(f); };
    diapos(P).forEach(k => {
      if (k === 'also' && P.also) { puntos.push(P.also.big); fu(P.also.fuente); }
      else if (/^f\d+$/.test(k)) { const t = P.tramos[trs(P)[+k.slice(1)].k]; puntos.push(t.titular || t.porque); fu(t.fuente); }
      else if (/^l\d+$/.test(k)) { puntos.push(P.N[k].titulo); fu(P.N[k].fuente); }
    });
    if (P.estado) fu(P.estado.fuente);
    return [(P.esPregunta ? 'Me preguntaba: «' : 'Me ha llegado esto: «') + ganchoDe(P) + '»', '', plano(titular(P)), puntos.length ? '' : null].concat(puntos.filter(Boolean).map(x => '→ ' + x), fuentes.length ? ['', 'Fuentes: ' + fuentes.slice(0, 5).join(' · ')] : []).filter(x => x !== null).join('\n');
  }
  function textoPie(P) {
    const url = P.conEnlace && P.corto && P.corto.firma === firma(piezaMin(P)) ? P.corto.url : '';
    return (P.pie || pieDe(P)) + (url ? '\n\nTodo, con las fuentes: ' + url : '') + '\n\nHecho con and also';
  }
  const enlaceListo = P => !P.conEnlace || (S.corto && S.corto.error) || (P.corto && P.corto.firma === firma(piezaMin(P)));
  const fichasListas = P => !!(S.fichas && S.fichas.firma === firmaFichas(P));
  async function enlaceCorto() {
    const P = S.P, min = piezaMin(P), f = firma(min);
    if (P.corto && P.corto.firma === f) return P.corto.url;
    const id = await M.guardarPieza(min);
    P.corto = { firma: f, url: M.enlaceDe(id), id }; guardaP();
    portadaJPEG(P).then(b => { if (b) M.subirPortada(id, b); });
    return P.corto.url;
  }
  // la portada en JPEG para la vista previa del enlace en WhatsApp
  async function portadaJPEG(P) {
    try {
      let png = S.fichas && fichasListas(P) ? S.fichas.files[0] : null;
      if (!png) {
        const cont = document.getElementById('export'); cont.innerHTML = slideHTML(P, 'gancho', 1, 1);
        const cv = await window.html2canvas(cont.firstChild, { scale: 1, width: 1080, height: 1350, backgroundColor: null, logging: false }); cont.innerHTML = '';
        return await new Promise(r => cv.toBlob(r, 'image/jpeg', 0.85));
      }
      const img = await createImageBitmap(png), c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
      c.getContext('2d').drawImage(img, 0, 0);
      return await new Promise(r => c.toBlob(r, 'image/jpeg', 0.85));
    } catch (e) { return null; }
  }
  async function generarFichas(P) {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
    const cont = document.getElementById('export'); cont.innerHTML = slidesHTML(P, diapos(P)).join('');
    const files = [], nodos = Array.from(cont.children);
    for (let i = 0; i < nodos.length; i++) {
      const canvas = await window.html2canvas(nodos[i], { scale: 1, width: 1080, height: 1350, backgroundColor: null, logging: false });
      const blob = await new Promise(r => canvas.toBlob(r, 'image/png'));
      files.push(new File([blob], 'andalso-' + (i + 1) + '.png', { type: 'image/png' }));
    }
    cont.innerHTML = '';
    return files;
  }
  let prepTimer = null, preparando = false, otraVez = false;
  function programarPreparar() { clearTimeout(prepTimer); prepTimer = setTimeout(preparar, 250); }
  async function preparar() {
    if (preparando) { otraVez = true; return; }
    const P = S.P; if (!P || S.paso !== 'pieza' || S.modo !== 'componer' || P.revision.estado === 'en_curso') return;
    preparando = true; otraVez = false;
    try {
      if (!fichasListas(P)) {
        const f = firmaFichas(P), files = await generarFichas(P);
        if (S.fichas && S.fichas.urls) S.fichas.urls.forEach(u => URL.revokeObjectURL(u));
        S.fichas = { firma: f, files, urls: files.map(x => URL.createObjectURL(x)) };
      }
      if (P.conEnlace && !enlaceListo(P)) {
        try { const url = await enlaceCorto(); S.corto = { url }; } catch (e) { S.corto = { error: (e && e.mensaje) || 'No he podido crear el enlace.' }; }
      }
    } catch (e) { S.error = 'No he podido preparar las imágenes en este navegador.'; }
    preparando = false;
    if (otraVez || (S.P && S.fichas && S.fichas.firma !== firmaFichas(S.P))) programarPreparar();
    if (S.paso === 'pieza') { const y = window.scrollY; render(); window.scrollTo(0, y); }
  }
  const puedeCompartirFicheros = files => !!(navigator.canShare && navigator.share && files && navigator.canShare({ files }));
  function textoCompartir(P) {
    const url = P.conEnlace && P.corto && P.corto.firma === firma(piezaMin(P)) ? P.corto.url : '';
    const t = P.destino === 'chat' ? (P.paraChat || plano(titular(P))) : '';
    return [t, url].filter(Boolean).join('\n');
  }
  function compartir() {
    // sin esperas antes de navigator.share: tiene que ir pegado al toque
    const P = S.P;
    if (P.revision.estado === 'en_curso' || !fichasListas(P) || !enlaceListo(P)) { S.quiere = true; render(); programarPreparar(); return; }
    S.quiere = false;
    if (ordenador()) { S.alternativas = true; S.error = ''; render(); setTimeout(() => { const el = app.querySelector('.envio'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60); return; }
    const files = S.fichas.files, ig = P.destino === 'redes', text = ig ? '' : textoCompartir(P);
    if (ig) { try { navigator.clipboard.writeText(textoPie(P)).catch(() => {}); } catch (e) {} }
    let datos = text ? { files, text } : { files };
    if (text && !(navigator.canShare && navigator.canShare(datos))) datos = { files };
    if (puedeCompartirFicheros(files)) {
      navigator.share(datos).then(() => M.evento('compartida')).catch(e => { if (e && e.name !== 'AbortError') { S.alternativas = true; S.error = 'No se ha podido abrir el menú de compartir. Usa una de estas opciones.'; render(); } });
    } else { S.alternativas = true; S.error = ''; render(); }
  }
  function descargar() {
    if (!S.fichas) return;
    S.fichas.files.forEach((f, i) => { const a = document.createElement('a'); a.href = S.fichas.urls[i]; a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); });
    M.evento('compartida');
  }
  async function copiarImagen(b) {
    try { await navigator.clipboard.write([new window.ClipboardItem({ 'image/png': S.fichas.files[0] })]); b.textContent = ordenador() ? 'Copiada: pégala en el chat con ' + tecla('V') : 'Copiada: pégala en el chat'; M.evento('compartida'); }
    catch (e) { b.textContent = ordenador() ? 'Este navegador no deja copiarla: descárgala' : 'No se puede copiar aquí: mantenla pulsada'; }
  }
  function envioPC(P) {
    const text = textoCompartir(P), n = S.fichas.files.length, ig = P.destino === 'redes';
    const imgs = `<div style="display:flex;gap:8px;overflow-x:auto">${S.fichas.urls.map((u, i) => `<img src="${u}" alt="ficha ${i + 1}" draggable="true" style="width:${n === 1 ? 140 : 96}px;height:auto;border:2px solid var(--ink);flex:none">`).join('')}</div>`;
    if (!ig) return `<div class="card envio" style="display:flex;flex-direction:column;gap:12px">
<span style="font-size:17px;font-weight:700">Mándalo por WhatsApp Web, Telegram o el correo</span>
${imgs}
<ol class="pasos" style="font-size:14px">
<li><button class="btn dark" data-copiaimg style="min-height:40px;font-size:14px">Copiar la ficha</button><br><span class="small">y pégala en el chat con ${tecla('V')}. También puedes arrastrarla.</span></li>
${text ? `<li><button class="btn" data-copiatexto style="min-height:40px;font-size:14px">Copiar el texto${P.conEnlace ? ' con el enlace' : ''}</button><br><span class="small">y pégalo debajo.</span></li>` : ''}
</ol>
<div style="display:flex;gap:16px;flex-wrap:wrap">${text ? `<a class="link" href="https://web.whatsapp.com/send?text=${encodeURIComponent(text)}" target="_blank" rel="noopener" style="font-size:14px">Abrir WhatsApp Web con el texto</a>` : ''}<button class="link" data-descargar style="font-size:14px">Descargar la ficha</button></div>
</div>`;
    return `<div class="card envio" style="display:flex;flex-direction:column;gap:12px">
<span style="font-size:17px;font-weight:700">Publícalo en Instagram desde el ordenador</span>
${imgs}
<ol class="pasos" style="font-size:14px">
<li><button class="btn dark" data-descargar style="min-height:40px;font-size:14px">Descargar las ${n} imágenes</button></li>
<li><button class="btn" data-copiapie style="min-height:40px;font-size:14px">Copiar el pie de foto</button></li>
<li>En instagram.com, pulsa <b>Crear</b>, elige las ${n} imágenes en orden y pega el pie con ${tecla('V')}.</li>
</ol>
<a class="link" href="https://www.instagram.com/" target="_blank" rel="noopener" style="font-size:14px;align-self:flex-start">Abrir Instagram</a>
</div>`;
  }
  function alternativasHTML(P) {
    if (!S.fichas) return '';
    if (ordenador()) return envioPC(P);
    const text = textoCompartir(P), n = S.fichas.files.length;
    return `<div class="card" style="display:flex;flex-direction:column;gap:12px">
<span style="font-size:16px;font-weight:700">Otras formas de mandarla</span>
<span style="font-size:14px;line-height:1.4">Mantén pulsada ${n === 1 ? 'la imagen' : 'una imagen'} para copiarla o guardarla. Si estás dentro de WhatsApp, Instagram o Gmail, abre esta página en Safari o Chrome para compartir con un toque.</span>
<div style="display:flex;gap:8px;overflow-x:auto">${S.fichas.urls.map((u, i) => `<img src="${u}" alt="ficha ${i + 1}" style="width:${n === 1 ? 150 : 110}px;height:auto;border:2px solid var(--ink);flex:none">`).join('')}</div>
${window.ClipboardItem && navigator.clipboard && navigator.clipboard.write ? `<button class="btn" data-copiaimg>${n === 1 ? 'Copiar la imagen' : 'Copiar la primera imagen'}</button>` : ''}
${text ? `<a class="btn" href="https://wa.me/?text=${encodeURIComponent(text)}" target="_blank" rel="noopener" style="display:flex;align-items:center;justify-content:center;text-decoration:none">Mandar el texto por WhatsApp</a>` : ''}
${P.destino === 'redes' ? '<button class="btn" data-copiapie>Copiar el pie de foto</button>' : ''}
<button class="btn" data-descargar>${n === 1 ? 'Guardar la imagen' : 'Guardar las ' + n + ' imágenes'}</button>
</div>`;
  }

  // ---------- quien recibe el enlace ----------
  function validarPieza(P) {
    try {
      P = migrar(P); if (!P) return null;
      P.original = P.original.filter(s => typeof s === 'string' || (s && typeof s.t === 'string' && P.tramos[s.k]));
      Object.values(P.tramos).forEach(t => { if (VERS.indexOf(t.ver) < 0) t.ver = 'sin fuente'; if (!urlBien(t.url)) t.url = ''; });
      const N = {}; Object.keys(P.N || {}).forEach(k => { const n = P.N[k]; if (/^l\d{1,2}$/.test(k) && n && Array.isArray(n.items) && typeof n.titulo === 'string') { n.items.forEach(e => { if (!urlBien(e.url)) e.url = ''; if (VERS.indexOf(e.ver) < 0) e.ver = 'sin fuente'; }); N[k] = n; } });
      P.N = N;
      if (P.also && !urlBien(P.also.url)) P.also.url = '';
      P.fichas = (P.fichas || []).filter(KEY_OK);
      P.destino = P.destino === 'chat' ? 'chat' : 'redes';
      P.tono = P.tono === 'complice' ? 'complice' : 'neutro';
      if (P.estado && (M.ESTADOS.indexOf(P.estado.etiqueta) < 0 || typeof P.estado.explicacion !== 'string')) P.estado = null;
      if (P.estado && !urlBien(P.estado.url)) P.estado.url = '';
      if (typeof P.resumen !== 'string') P.resumen = '';
      P.preguntas = (Array.isArray(P.preguntas) ? P.preguntas : []).filter(q => typeof q === 'string' && q.length <= 110).slice(0, 6);
      return P;
    } catch (e) { return null; }
  }
  function leerEnlaceLargo() {
    const m = location.hash.match(/^#p=(.+)$/); if (!m || !window.LZString) return null;
    try { return validarPieza(JSON.parse(window.LZString.decompressFromEncodedURIComponent(m[1]))); } catch (e) { return null; }
  }
  async function cargarCorto() {
    const m = location.hash.match(/^#v=([A-Za-z0-9]{6,16})$/); if (!m) return false;
    set({ paso: 'cargavista', errorVista: '' });
    try { const P = validarPieza(await M.leerPieza(m[1])); if (!P) throw 0; abrirVista(P, m[1]); }
    catch (e) { set({ paso: 'cargavista', errorVista: e && e.tipo === 'no_existe' ? 'Esta pieza no existe o ha caducado.' : 'No he podido abrir esta pieza. Prueba en un rato.' }); }
    return true;
  }
  function abrirVista(P, id) {
    const k = 'aa_vista_' + (id || firma(P.original));
    if (!lee(k)) { guarda(k, '1'); M.evento('enlace_abierto'); }
    set({ paso: 'vista', vista: P, vistaId: id || '', vistaN: [], det: {}, verOriginal: false, vistaAbierta: null });
    if (id) M.abierto().then(a => { S.vistaAbierta = a; if (S.paso === 'vista') render(); });
  }
  function vCargaVista() {
    const home = esc(location.origin + location.pathname);
    return `<header class="top"><a href="${home}" aria-label="and also: ir al principio" style="text-decoration:none">${logo(24)}</a></header><main class="pad estrecho" style="display:flex;flex-direction:column;gap:16px;padding-top:40px">${S.errorVista ? `<div class="err" role="alert">${esc(S.errorVista)}</div><a class="btn dark" href="${home}" style="display:flex;align-items:center;justify-content:center;text-decoration:none">Ir a and also</a>` : '<span class="think" style="font-size:18px">Abriendo la pieza…</span>'}</main>`;
  }
  function vVista() {
    const P = S.vista, home = esc(location.origin + location.pathname), todas = candidatas(P);
    const hechas = (S.vistaN || []).map(x => x.q.toLowerCase());
    const hilos = (P.preguntas || []).filter(q => !esta(hechas, ('¿' + q.replace(/^¿|\?$/g, '') + '?').toLowerCase())).slice(0, 4);
    const tuyas = Object.keys(P.N || {});
    const bloqueV = n => `<article class="bloque"><span style="font-size:14px;font-weight:600;color:var(--grey)">${esc(n.q)}</span><span style="font-size:21px;line-height:1.15;font-weight:700;letter-spacing:-.015em">${esc(n.titulo)}</span>${n.r && n.r !== n.titulo ? `<span style="font-size:16px;line-height:1.45">${esc(n.r)}</span>` : ''}${n.items.map(e => `<div class="fila"><span class="lab" style="font-size:11px">${esc(e.ver)}</span><span style="font-size:15px;line-height:1.35">${esc(e.t)}</span><span style="font-size:13px;color:var(--grey)">${fuente(e.f, e.url)}</span></div>`).join('')}</article>`;
    return `<header class="top"><a href="${home}" aria-label="and also: ir al principio" style="text-decoration:none">${logo(24)}</a><a class="btn" href="${home}" data-ref style="display:inline-flex;align-items:center;text-decoration:none;min-height:36px;font-size:13px">Haz la tuya</a></header>
<main style="border-top:2px solid var(--ink)">
${heroHTML(P, '')}<div class="lect"><div class="col-a">${cuerpoHTML(P)}
${tuyas.length ? `<section class="pad" style="padding-top:4px;display:flex;flex-direction:column;gap:14px"><h2 class="h2">Lo que se ha descubierto tirando del hilo</h2>${tuyas.map(k => bloqueV(P.N[k])).join('')}</section>` : ''}</div>
${S.vistaAbierta === false ? `<section class="pad col-b" style="padding-top:8px;display:flex;flex-direction:column;gap:8px"><h2 style="margin:0;font-size:24px;line-height:1.05;letter-spacing:-.02em">¿Te quedan dudas?</h2><span style="font-size:15px;line-height:1.45">Hazte tu propia pieza en and also y pregunta lo que quieras, con fuentes.</span></section>` : `<section class="pad col-b" style="padding-top:8px;display:flex;flex-direction:column;gap:10px">
<h2 style="margin:0;font-size:24px;line-height:1.05;letter-spacing:-.02em">Pregunta tú también</h2>
${(S.vistaN || []).map(bloqueV).join('')}
${S.vistaCargando ? '<span class="think" style="font-size:16px">Buscando fuentes…</span>' : ''}
${S.vistaError ? `<div class="err" role="alert">${esc(S.vistaError)}</div>` : ''}
${hilos.map(q => `<button class="sug" data-vsug="${esc(q)}" ${S.vistaCargando ? 'disabled' : ''}><span>${esc(q)}</span><span aria-hidden="true">→</span></button>`).join('')}
<form id="fvq" class="composer" style="gap:8px;padding:10px"><label for="vq" class="sr">Tu pregunta</label><div style="display:flex;gap:8px"><input id="vq" type="text" autocomplete="off" enterkeyhint="send" placeholder="Lo que quieras saber de esto" style="border:0;padding:0 4px;background:transparent"><button class="btn dark" type="submit" style="min-height:44px" ${S.vistaCargando ? 'disabled' : ''}>Preguntar</button></div></form>
<span class="small">Con fuentes, como todo lo demás.</span>
</section>`}</div>
<section class="pad ancho" style="padding-top:6px;display:flex;flex-direction:column;gap:10px"><h2 class="h2">Las fichas</h2></section>
<div class="slides">${slidesHTML(P, todas).map(x => `<div class="slidebox">${x}</div>`).join('')}</div>
<section class="cierre" style="background:var(--ink);color:var(--paper);padding:28px 20px 32px;display:flex;flex-direction:column;gap:14px;margin-top:20px">
<h2 style="margin:0;font-size:30px;line-height:1;letter-spacing:-.03em">Lo que te llega es una parte. Cuenta el ${hl('resto')}.</h2>
<p style="margin:0;font-size:15px;line-height:1.45;color:#D9D7D1">Pega cualquier cosa que te llegue y te devolvemos lo que hay detrás, con fuentes, para que lo cuentes entero.</p>
<a class="btn" href="${home}" data-ref style="display:flex;align-items:center;justify-content:center;text-decoration:none;min-height:52px;background:var(--paper);color:var(--ink);border-color:var(--paper)">Probar and also</a>
<p style="margin:0;font-size:13px;line-height:1.45;color:#BDBBB5">Hecha el ${esc(P.fecha || '')}. Funciona con invitación: pídesela a quien te ha mandado esto.</p>
</section>
</main>`;
  }
  async function preguntarVista(q) {
    q = (q || '').trim(); if (!q || S.vistaCargando || !S.vistaId) return;
    set({ vistaCargando: true, vistaError: '' });
    try {
      const r = await M.preguntarSobrePieza(S.vistaId, q);
      if (r.ninguna) S.vistaError = r.r;
      else { S.vistaN = (S.vistaN || []).concat([r.nodo]); if (r.siguientes) S.vista.preguntas = (S.vista.preguntas || []).concat(r.siguientes.filter(x => !esta(S.vista.preguntas, x))); }
    } catch (e) { S.vistaError = (e && e.mensaje) || 'No ha funcionado.'; }
    const y = window.scrollY; set({ vistaCargando: false }); window.scrollTo(0, y);
  }

  // ---------- ajustes y administración ----------
  function vAjustes() {
    const modo = M.modo(), yo = S.yo, maestro = yo && yo.rol === 'maestro', A = S.admin || {};
    const nombres = { abre: 'Aperturas', pieza: 'Piezas nuevas', memoria: 'Desde memoria', pregunta: 'Preguntas', compartida: 'Compartidas', enlace_abierto: 'Enlaces abiertos', receptor_crea: 'Receptores que crean', vuelta7: 'Vuelven a los 7 días', llamada: 'Llamadas a la IA', error_red: 'Errores de conexión', error_formato: 'Respuestas incompletas', error_ia: 'Errores de la IA', error_otro: 'Otros errores' };
    return `<header class="top">${logoBtn(22)}<button class="btn" data-go="inicio" style="min-height:36px;font-size:13px">Volver</button></header>
<main class="pad estrecho" style="display:flex;flex-direction:column;gap:18px">
<h1 style="margin:6px 0 0;font-size:30px;line-height:1.02;letter-spacing:-.025em">Ajustes</h1>
${S.error ? `<div class="aviso">${esc(S.error)}</div>` : ''}
<section class="card" style="display:flex;flex-direction:column;gap:8px"><span class="lab">tu acceso</span>
${modo === 'clave' ? '<span style="font-size:16px;line-height:1.4">Usas tu propia clave de Anthropic.</span>' : M.ajustes.codigo ? `<span style="font-size:16px;line-height:1.4">${!yo ? '<span class="think">Comprobando tu invitación…</span>' : yo.error ? esc(yo.error) : maestro ? 'Tienes el código maestro: gestionas las invitaciones.' : 'Invitación de <b>' + esc(yo.nombre) + '</b> · hoy ' + yo.usadas + ' de ' + yo.cupo + ' consultas.'}</span><button class="btn" type="button" data-borracodigo>Quitar la invitación de ${aqui()}</button>` : '<span style="font-size:16px;line-height:1.4">No tienes invitación en ${aqui()}. Abre el enlace de invitación que te han pasado.</span>'}
</section>
${maestro ? `<section class="card" style="display:flex;flex-direction:column;gap:10px"><span class="lab">tu saldo</span>
<p style="margin:0;font-size:14px;line-height:1.45">Tú siempre puedes usarlo. Esto decide si los demás gastan tu saldo de Anthropic.</p>
${A.cfg ? [['invitados', 'Invitaciones', 'Las personas invitadas pueden crear piezas.'], ['receptor', 'Preguntas desde enlaces compartidos', 'Quien abre un enlace puede preguntar.']].map(([k, t, d]) => `<button class="opt ${A.cfg[k] ? 'on' : ''}" role="switch" aria-checked="${!!A.cfg[k]}" data-cfg="${k}"><span class="sw" aria-hidden="true"></span><span style="display:flex;flex-direction:column;gap:2px"><span style="font-size:15px;font-weight:700">${t}</span><span style="font-size:13px;line-height:1.3;color:var(--grey)">${A.cfg[k] ? d + ' Gasta tu saldo.' : 'Apagado: no te cuesta nada.'}</span></span><span></span></button>`).join('') : '<span class="small think">Cargando…</span>'}
</section>
<section class="card" style="display:flex;flex-direction:column;gap:10px"><span class="lab">invitaciones</span>
<p style="margin:0;font-size:14px;line-height:1.45">Una por persona, con ${A.cupo || 60} consultas al día. Si una se filtra, revócala y solo se corta esa.</p>
<form id="finv" style="display:flex;gap:8px"><label for="ninv" class="sr">Nombre</label><input id="ninv" type="text" placeholder="Nombre de la persona" maxlength="40" autocomplete="off"><button class="btn dark" type="submit">Crear</button></form>
${A.nueva ? `<div class="aviso" style="display:flex;flex-direction:column;gap:8px"><span>Invitación para <b>${esc(A.nueva.nombre)}</b>. Mándale este enlace:</span><span style="font-size:13px;word-break:break-all">${esc(A.nueva.url)}</span><div style="display:flex;gap:8px"><button class="btn" data-copiainv>Copiar</button>${navigator.share ? '<button class="btn" data-compartinv>Compartir</button>' : ''}</div></div>` : ''}
${A.error ? `<div class="err">${esc(A.error)}</div>` : ''}
${A.lista ? (A.lista.length ? `<ul class="list" style="margin:0;padding:0;list-style:none">${A.lista.map(i => `<li style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span style="display:flex;flex-direction:column"><span style="font-weight:600">${esc(i.nombre)}</span><span class="small" style="font-size:12px">hoy ${i.hoy} consultas · …${esc(i.codigo.slice(-4))}</span></span><button class="link" data-revocar="${esc(i.codigo)}" style="color:var(--grey)">Revocar</button></li>`).join('')}</ul>` : '<span class="small">Aún no has creado ninguna.</span>') : '<span class="small think">Cargando…</span>'}
</section>
<section class="card" style="display:flex;flex-direction:column;gap:10px"><span class="lab">uso de los últimos 7 días</span>
${A.stats ? `<table class="stats"><thead><tr><th></th>${A.stats.slice(0, 7).reverse().map(d => `<th>${esc(d.dia.slice(8))}</th>`).join('')}<th>Total</th></tr></thead><tbody>${Object.keys(nombres).map(ev => `<tr><td>${nombres[ev]}</td>${A.stats.slice(0, 7).reverse().map(d => `<td>${d[ev] || ''}</td>`).join('')}<td><b>${A.stats.slice(0, 7).reduce((s, d) => s + (d[ev] || 0), 0)}</b></td></tr>`).join('')}</tbody></table><span class="small">Solo contadores por día: ni quién, ni qué se ha preguntado.</span>` : '<span class="small think">Cargando…</span>'}
</section>` : ''}
<button class="link" data-go="guia" style="align-self:flex-start">${ordenador() ? 'Úsalo desde WhatsApp Web y cualquier web →' : 'Úsalo desde WhatsApp →'}</button>
<details class="card"><summary style="font-weight:600;cursor:pointer">Avanzado: usar tu propia clave de Anthropic</summary>
<form id="fcl" style="display:flex;flex-direction:column;gap:10px;margin-top:12px"><label for="cl" class="small">Tu clave se guarda solo en ${aqui()} y tiene prioridad sobre la invitación. Necesita la búsqueda web activada.</label>
<input id="cl" type="password" autocomplete="off" spellcheck="false" placeholder="${M.ajustes.clave ? 'Guardada: ••••' + esc(M.ajustes.clave.slice(-4)) : 'sk-ant-…'}">
<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn dark" type="submit">Guardar</button><button class="btn" type="button" data-probar>Probar</button>${M.ajustes.clave ? '<button class="btn" type="button" data-borraclave>Borrar la clave</button>' : ''}</div>
<span id="estado" class="small" aria-live="polite"></span></form></details>
</main>`;
  }
  async function cargarAjustes() {
    if (M.modo() !== 'invitado') return;
    try { S.yo = await M.yo(); } catch (e) { S.yo = { error: e.mensaje || 'No he podido comprobar la invitación.' }; }
    if (S.paso === 'ajustes') render();
    if (S.yo && S.yo.rol === 'maestro') {
      S.admin = S.admin || {};
      try { const l = await M.invitaciones.lista(); S.admin.lista = l.invitaciones; S.admin.cupo = l.cupo; } catch (e) { S.admin.error = e.mensaje; S.admin.lista = []; }
      try { S.admin.stats = (await M.estadisticas()).dias; } catch (e) { S.admin.stats = []; }
      try { S.admin.cfg = await M.config.leer(); } catch (e) { S.admin.cfg = { invitados: false, receptor: false }; }
      if (S.paso === 'ajustes') render();
    }
  }

  // ---------- eventos de la interfaz ----------
  function bind() {
    const q = (sel, fn) => app.querySelectorAll(sel).forEach(fn);
    q('[data-go]', b => b.onclick = () => {
      const go = b.dataset.go;
      if (go === 'inicio') { if (location.hash) history.replaceState(null, '', location.pathname); S.hoja = null; S.corto = null; S.fichas = null; }
      set({ paso: go, error: '' }); window.scrollTo(0, 0);
      if (go === 'ajustes') cargarAjustes();
    });
    q('[data-abrir]', b => b.onclick = () => { const p = store.lista().find(x => x.id === b.dataset.abrir); if (p) { S.fichas = null; abrirPieza(p); } });
    q('[data-borrar]', b => b.onclick = () => { store.borrar(b.dataset.borrar); render(); });
    q('[data-pp]', b => b.onclick = () => { S.pp = (S.pp || 0) + (+b.dataset.pp); render(); });
    q('[data-empieza]', b => b.onclick = () => { const t = document.getElementById('tin'); t.value = b.dataset.empieza; S.entrada.texto = t.value; t.focus(); t.setSelectionRange(t.value.length, t.value.length); });
    q('[data-pegar]', b => b.onclick = () => pegar(b));
    q('[data-limpiar]', b => b.onclick = () => { S.entrada = { texto: '', imagen: null }; S.error = ''; render(); });
    q('[data-fijarejemplo]', b => b.onclick = async () => { b.textContent = 'Guardando…'; try { await M.ejemplo.fijar(S.P.corto.id); b.textContent = 'Es el ejemplo de la portada ✓'; S.ejemplo = undefined; } catch (e) { b.textContent = e.mensaje || 'No se pudo'; } });
    q('[data-sug]', b => b.onclick = () => preguntar(b.dataset.sug));
    q('[data-vsug]', b => b.onclick = () => preguntarVista(b.dataset.vsug));
    q('[data-veroriginal]', b => b.onclick = () => set({ verOriginal: !S.verOriginal }));
    q('[data-verajustes]', b => b.onclick = () => set({ verAjustes: !S.verAjustes }));
    const keep = fn => { const y = window.scrollY; fn(); render(); window.scrollTo(0, y); };
    q('[data-det]', b => b.onclick = () => keep(() => { S.det[b.dataset.det] = !S.det[b.dataset.det]; }));
    q('[data-modo]', b => b.onclick = () => { set({ modo: b.dataset.modo, error: '', alternativas: false, quiere: false }); window.scrollTo(0, 0); });
    q('[data-destino]', b => b.onclick = () => keep(() => { S.P.destino = b.dataset.destino; S.alternativas = false; guardaP(); }));
    q('[data-tono]', b => b.onclick = () => keep(() => { S.P.tono = b.dataset.tono; guardaP(); }));
    q('[data-incluir]', b => b.onclick = () => keep(() => {
      const P = S.P, k = b.dataset.incluir;
      if (esta(P.fichas, k)) P.fichas = P.fichas.filter(x => x !== k);
      else if (cuenta(P) < MAX_FICHAS) P.fichas = (P.fichas || []).concat([k]);
      else { S.error = 'Caben ' + MAX_FICHAS + ' fichas como mucho. Quita otra antes.'; return; }
      S.error = ''; guardaP();
    }));
    q('[data-quitaq]', b => b.onclick = () => keep(() => { const P = S.P, k = b.dataset.quitaq; delete P.N[k]; P.fichas = P.fichas.filter(x => x !== k); S.det[k] = false; guardaP(); }));
    q('[data-accept]', b => b.onclick = () => {
      const h = S.hoja, P = S.P; P.N[h.k] = h.nodo;
      if (cuenta(Object.assign({}, P, { destino: 'redes' })) < MAX_FICHAS) P.fichas = (P.fichas || []).concat([h.k]);
      guardaP(); S.det[h.k] = false; set({ hoja: null });
      setTimeout(() => { const el = app.querySelector('[data-det="' + h.k + '"]'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 60);
    });
    q('[data-close]', b => b.onclick = () => set({ hoja: null }));
    q('[data-reintentar]', b => b.onclick = () => empezar());
    q('[data-cancelar]', b => b.onclick = () => { if (ctrl) ctrl.abort(); });
    q('[data-compartir]', b => b.onclick = () => compartir());
    q('[data-descargar]', b => b.onclick = () => descargar());
    q('[data-copiaimg]', b => b.onclick = () => copiarImagen(b));
    q('[data-copiatexto]', b => b.onclick = async () => { try { await navigator.clipboard.writeText(textoCompartir(S.P)); b.textContent = 'Copiado: pégalo con ' + tecla('V'); M.evento('compartida'); } catch (e) { b.textContent = 'No he podido copiarlo'; } });
    q('[data-igp]', b => b.onclick = () => { const s = app.querySelector('.igp-s'); if (s) s.scrollBy({ left: (+b.dataset.igp) * s.clientWidth, behavior: 'smooth' }); });
    q('[data-bookmarklet]', b => b.onclick = e => { e.preventDefault(); b.textContent = 'Arrástralo a la barra de marcadores'; });
    q('[data-usarcaptura]', b => b.onclick = () => keep(() => { S.P.usarCaptura = !conCaptura(S.P); guardaP(); }));
    q('[data-repie]', b => b.onclick = () => keep(() => { delete S.P.pie; guardaP(); }));
    q('[data-copiapie]', b => b.onclick = () => { try { navigator.clipboard.writeText(textoPie(S.P)).then(() => { b.textContent = 'Copiado: pégalo en Instagram'; }).catch(() => { b.textContent = 'No he podido copiarlo'; }); } catch (e) {} });
    q('[data-conenlace]', b => b.onclick = () => keep(() => { S.P.conEnlace = !S.P.conEnlace; S.corto = null; guardaP(); }));
    q('[data-copiar]', b => b.onclick = async () => { try { await navigator.clipboard.writeText(await enlaceCorto()); b.textContent = 'Copiado'; } catch (e) { b.textContent = 'No se pudo'; } });
    q('[data-quitaimg]', b => b.onclick = () => { S.entrada.imagen = null; render(); });
    q('[data-ref]', b => b.addEventListener('click', () => guarda('aa_ref', '1')));
    q('[data-borracodigo]', b => b.onclick = () => { M.ajustes.codigo = ''; S.yo = null; render(); });
    q('[data-borraclave]', b => b.onclick = () => { M.ajustes.clave = ''; render(); });
    q('[data-cfg]', b => b.onclick = async () => { const k = b.dataset.cfg, c = Object.assign({}, S.admin.cfg); c[k] = !c[k]; S.admin.cfg = c; render(); try { S.admin.cfg = await M.config.fijar(c); } catch (e) { S.admin.error = e.mensaje; } render(); });
    q('[data-revocar]', b => b.onclick = async () => { b.textContent = 'Revocando…'; try { await M.invitaciones.borrar(b.dataset.revocar); S.admin.lista = S.admin.lista.filter(i => i.codigo !== b.dataset.revocar); } catch (e) { S.admin.error = e.mensaje; } render(); });
    q('[data-copiainv]', b => b.onclick = async () => { try { await navigator.clipboard.writeText(S.admin.nueva.url); b.textContent = 'Copiado'; } catch (e) {} });
    q('[data-compartinv]', b => b.onclick = () => { navigator.share({ text: 'Te paso and also: ' + S.admin.nueva.url }).catch(() => {}); });
    q('[data-probar]', b => b.onclick = async () => { const est = document.getElementById('estado'); est.textContent = 'Probando…'; try { await M.probarClave(); est.textContent = 'Funciona.'; } catch (e) { est.textContent = (e && e.mensaje) || 'No funciona.'; } });
    const bg = app.querySelector('[data-close-bg]'); if (bg && !(S.hoja && S.hoja.cargando)) bg.onclick = e => { if (e.target === bg) set({ hoja: null }); };
    const tin = document.getElementById('tin'); if (tin) {
      tin.oninput = () => { const antes = !!S.entrada.texto.trim(); S.entrada.texto = tin.value; if (antes !== !!tin.value.trim() && !S.entrada.imagen) { render(); const t = document.getElementById('tin'); t.focus(); t.setSelectionRange(t.value.length, t.value.length); } };
      tin.onpaste = e => { const f = e.clipboardData && Array.from(e.clipboardData.files || []).find(x => /^image\//.test(x.type)); if (f) { e.preventDefault(); leerImagen(f); } };
      tin.onkeydown = e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); if ((S.entrada.texto || '').trim() || S.entrada.imagen) empezar(); } };
      if (ordenador() && S.paso === 'inicio' && document.activeElement === document.body) tin.focus();
    }
    const pie = document.getElementById('pie'); if (pie) pie.oninput = () => { S.P.pie = pie.value.slice(0, 2000); const t = document.getElementById('ig-t'); if (t) t.textContent = textoPie(S.P); guardaP(); };
    const chat = document.getElementById('chat'); if (chat) chat.oninput = () => { S.P.paraChat = chat.value.slice(0, 400); const w = document.getElementById('wa-t'); if (w) w.textContent = S.P.paraChat; guardaP(); };
    const fimg = document.getElementById('fimg'); if (fimg) fimg.onchange = () => leerImagen(fimg.files && fimg.files[0]);
    const fin = document.getElementById('fin'); if (fin) {
      fin.onsubmit = e => { e.preventDefault(); empezar(); };
      // arrastrar una captura a la caja (ordenador)
      fin.ondragover = e => { e.preventDefault(); fin.classList.add('arrastra'); };
      fin.ondragleave = e => { if (!fin.contains(e.relatedTarget)) fin.classList.remove('arrastra'); };
      fin.ondrop = e => { e.preventDefault(); fin.classList.remove('arrastra'); const f = e.dataTransfer && Array.from(e.dataTransfer.files || []).find(x => /^image\//.test(x.type)); if (f) leerImagen(f); else { const t = e.dataTransfer && e.dataTransfer.getData('text'); if (t) { S.entrada.texto = t; render(); } } };
    }
    const fvq = document.getElementById('fvq'); if (fvq) fvq.onsubmit = e => { e.preventDefault(); preguntarVista(document.getElementById('vq').value); };
    const fq = document.getElementById('fq'); if (fq) fq.onsubmit = e => { e.preventDefault(); preguntar(document.getElementById('q').value); };
    const finv = document.getElementById('finv'); if (finv) finv.onsubmit = async e => {
      e.preventDefault(); const nombre = document.getElementById('ninv').value.trim(); if (!nombre) return;
      try { const r = await M.invitaciones.crear(nombre); S.admin.nueva = { nombre: r.nombre, url: location.origin + location.pathname + '?c=' + r.codigo }; S.admin.lista = [{ codigo: r.codigo, nombre: r.nombre, hoy: 0 }].concat(S.admin.lista || []); S.admin.error = ''; }
      catch (er) { S.admin.error = er.mensaje; }
      render();
    };
    const fcl = document.getElementById('fcl'); if (fcl) fcl.onsubmit = e => { e.preventDefault(); const v = document.getElementById('cl').value.trim(); if (v) M.ajustes.clave = v; render(); };
    const sh = app.querySelector('.sheet'); if (sh) { const b = sh.querySelector('button'); if (b) b.focus(); }
  }

  // pegar: imagen o texto, lo que haya en el portapapeles
  async function pegar(b) {
    try {
      if (navigator.clipboard && navigator.clipboard.read) {
        const items = await navigator.clipboard.read();
        for (const it of items) {
          const ti = it.types.find(t => t.startsWith('image/'));
          if (ti) { const blob = await it.getType(ti); leerImagen(new File([blob], 'captura', { type: ti })); return; }
        }
        for (const it of items) if (it.types.indexOf('text/plain') >= 0) { const t = await (await it.getType('text/plain')).text(); if (t.trim()) { S.entrada.texto = t; render(); return; } }
      } else if (navigator.clipboard && navigator.clipboard.readText) {
        const t = await navigator.clipboard.readText(); if (t.trim()) { S.entrada.texto = t; render(); return; }
      }
      b.innerHTML = '<span style="font-size:14px">No hay nada copiado</span>';
    } catch (e) { const t = document.getElementById('tin'); if (t) t.focus(); b.innerHTML = '<span style="font-size:13px">Mantén pulsada la caja y pega</span>'; }
  }
  function leerImagen(f) {
    if (!f) return;
    if (!/^image\/(png|jpeg|gif|webp|heic|heif)$/.test(f.type)) { set({ error: 'Sube la captura como imagen PNG, JPG o WebP.' }); return; }
    const img = new Image(), url = URL.createObjectURL(f);
    img.onload = () => {
      // reducir a 1280 px de lado: menos peso para el intermediario y menos gasto
      const k = Math.min(1, 1280 / Math.max(img.width, img.height));
      const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      S.entrada.imagen = { tipo: 'image/jpeg', datos: c.toDataURL('image/jpeg', 0.75).split(',')[1], w: c.width, h: c.height }; URL.revokeObjectURL(url); S.error = ''; render();
    };
    img.onerror = () => set({ error: 'No he podido abrir esa imagen.' });
    img.src = url;
  }

  // ---------- arranque ----------
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && S.hoja && !S.hoja.cargando) set({ hoja: null }); });
  let eraEscritorio = escritorio();
  window.addEventListener('resize', () => { const e = escritorio(); if (e !== eraEscritorio) { eraEscritorio = e; render(); } else escalar(); });
  window.addEventListener('hashchange', () => { const P = leerEnlaceLargo(); if (P) abrirVista(P); else cargarCorto(); });
  (function () {
    // medición anónima: una apertura al día por dispositivo y si vuelve a los 7 días
    const dia = new Date().toISOString().slice(0, 10);
    if (lee('aa_dia') !== dia) { guarda('aa_dia', dia); M.evento('abre'); }
    if (!lee('aa_alta')) guarda('aa_alta', dia);
    else if (!lee('aa_v7') && Date.now() - Date.parse(lee('aa_alta')) >= 7 * 864e5) { guarda('aa_v7', '1'); M.evento('vuelta7'); }
    const P = leerEnlaceLargo();
    if (P) { abrirVista(P); return; }
    if (/^#v=/.test(location.hash)) { cargarCorto(); return; }
    const u = new URLSearchParams(location.search);
    const cod = u.get('c');
    if (cod && /^[A-Za-z0-9_-]{6,64}$/.test(cod)) { M.ajustes.codigo = cod; history.replaceState(null, '', location.pathname); }
    const t = [u.get('t') || u.get('text') || '', u.get('u') || u.get('url') || ''].filter(Boolean).join(' ').trim();
    if (t) { S.entrada.texto = t; history.replaceState(null, '', location.pathname); }
    render();
    // desde la extensión de Chrome: empieza a leer solo si hay acceso
    if (M.modo() === 'invitado') M.yo().then(y => { S.yo = y; if (y && y.pausa && S.paso === 'inicio') render(); }).catch(() => {});
    if (t && u.get('go') === '1' && (M.modo() === 'invitado' || M.modo() === 'clave')) empezar();
  })();
})();
