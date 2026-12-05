/* and also · LÁMINAS · lo que construyes poniendo piezas sobre un fondo: tu once, tu plan, tu mapa (encargo 10, docs/presentacion/10-LAMINAS.md)
 *
 *   andalsoLaminas.pinta(contenedor, forma, datos, { alTocar(id), alPoner(sitio), alMover(sitio), alQuitar(idSitio), alPedir(accion) })
 *     forma: 'campo' | 'dias' | 'mapa'
 *     datos: { proyecto, obra, lamina }   lamina = andalsoMotor.laminas.lamina(proyecto, obra.id); si falta y está cargado
 *                                        motor/laminas.js, se calcula aquí. La lámina nunca pide nada a la IA.
 *   → { el, forma, actualiza(datos), foco(id), deshacer(), destruye() }
 *
 *   alPoner(sitio)   un sitio nuevo, o uno que ya existía y estaba vacío (mismo id): la app hace aplica({ tipo: 'poner', sitio }),
 *                    compruebaLamina y actualiza. alMover(sitio): solo los campos que cambian, con su id ({ tipo: 'mover' }).
 *   alQuitar(id)     quita el sitio. En el campo, sacar a alguien de un puesto no quita el puesto: es un alMover que lo vacía.
 *   alTocar(id)      el id de un hecho (desde la ficha de un sitio) o el de la pieza del sitio tocado.
 *   alPedir(accion)  { tipo: 'comprobar', ids: [hechos], sitios, pregunta }: «Comprueba a los once». La app enseña el coste y pide el sí.
 *   Deshacer: la lámina guarda lo que ha hecho y lo deshace con las mismas llamadas (alQuitar, alPoner, alMover).
 *
 * Mientras la app no devuelve la lámina nueva con actualiza(), se pinta lo que calcula motor/laminas.js en local.
 * Sin dependencias ni red. Fondo dibujado a línea, sin plantillas de colores, sin fotos de personas, sin escudos.
 */
(function (raiz) {
'use strict';
const doc = typeof document !== 'undefined' ? document : null;
const FORMAS = ['campo', 'dias', 'mapa'];
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const lista = x => (Array.isArray(x) ? x : []);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const copia = x => JSON.parse(JSON.stringify(x));
const motor = () => (raiz.andalsoMotor || {}).laminas || null;
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'];
const MESL = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const SEM = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const SEML = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const DIA = 864e5;
const diaUTC = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN; };
const iso = t => new Date(t).toISOString().slice(0, 10);
const fDia = f => { const t = diaUTC(f); if (!isFinite(t)) return ''; const d = new Date(t); return `${d.getUTCDate()} ${MES[d.getUTCMonth()]}`; };
const fDiaL = f => { const t = diaUTC(f); if (!isFinite(t)) return ''; const d = new Date(t); return `${SEML[d.getUTCDay()]} ${d.getUTCDate()} de ${MESL[d.getUTCMonth()]}`; };
const fDiaA = f => { const t = diaUTC(f); if (!isFinite(t)) return ''; const d = new Date(t); return `${d.getUTCDate()} ${MES[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const FRANJAS = ['mañana', 'tarde', 'noche'];
const aMin = h => { const m = /^(\d{1,2})[:.h](\d{2})/.exec(String(h || '').trim()); return m ? +m[1] * 60 + +m[2] : null; };
const franjaDe = h => { const x = String(h || '').trim().toLowerCase(); if (FRANJAS.includes(x)) return x; const m = aMin(x); if (m === null) return ''; return m < 14 * 60 ? 'mañana' : m < 20 * 60 ? 'tarde' : 'noche'; };
const ordenHora = h => { const m = aMin(h); if (m !== null) return m; return { 'mañana': 600, tarde: 960, noche: 1260 }[String(h || '').trim().toLowerCase()] || 1500; };
const vacio = s => !s.pieza && !s.hecho && !String(s.texto || '').trim();
const NOMBRE = { campo: 'el campo', dias: 'los días', mapa: 'el itinerario' };
const ESTADO_TXT = { ok: 'Se sostiene: lo dicen sus hechos, con fecha y fuente.', aviso: 'Se sostiene, con un aviso.', 'sin comprobar': 'Sin comprobar: lo que se sabe hay que volver a mirarlo.', problema: 'No cuadra con lo que se sabe.', tuyo: 'Es cosa tuya: no se comprueba.', vacio: 'Vacío.' };
// una fecha de un hecho, como se dice: «29 jun 2026», «jun 2026» o «2027»; nunca el formato de máquina
const fFecha = f => { const m = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?/.exec(String(f || '')); if (!m) return ''; if (m[3]) return `${+m[3]} ${MES[+m[2] - 1]} ${m[1]}`; if (m[2]) return `${MES[+m[2] - 1]} ${m[1]}`; return m[1]; };
// el estado de un hecho, con el nombre que se enseña: «una fuente» es un estado, no un recuento (revisión de la fase 3, arreglo 3)
const estadoVer = h => { const e = String(h && h.estado || ''), n = lista(h && h.fuentes).length; if (e === 'una fuente' || (e === 'fuentes menores' && n < 2)) return 'sin confirmar'; return e; };
const coma = (v, d) => (+v).toFixed(d).replace('.', ',');
// distancia en línea recta entre dos lugares (haversine), dicha en metros o kilómetros con coma
const distancia = (a, b) => { const R = 6371e3, r = x => x * Math.PI / 180, dLa = r(b.lat - a.lat), dLo = r(b.lon - a.lon); const h = Math.sin(dLa / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLo / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(h)); };
const fDist = m => (m < 1000 ? `${Math.max(10, Math.round(m / 10) * 10)}\u00a0m` : `${coma(m / 1000, m < 10000 ? 1 : 0)}\u00a0km`);
// el dorsal clásico de cada puesto (en un dibujo con dos centrales o dos medios, el de la derecha lleva el primero)
const DORSAL = { POR: [1], LD: [2], LI: [3], DFC: [4, 5], MC: [8, 6], MCD: [6], ED: [7], DC: [9], MP: [10], MCO: [10], EI: [11] };
// la línea de uso se dice una vez: hasta el primer gesto en este navegador (y nunca falla si no hay almacenamiento)
const USO = 'aa_laminas_uso';
const usoVisto = () => { try { return raiz.localStorage.getItem(USO) === '1'; } catch (e) { return false; } };
const usoHecho = () => { try { raiz.localStorage.setItem(USO, '1'); } catch (e) { } };

// lo corto que va debajo de cada pieza: el primer aviso o problema, dicho en pocas palabras
function nota(s) {
  if (s.estado === 'tuyo') return 'tuyo';
  if (s.estado === 'vacio') return '';
  const p = s.problemas[0];
  if (p) return p.tipo === 'horario' ? (/no hay|no abre/.test(p.texto) ? 'ese día no hay' : 'fuera de sus fechas') : p.tipo === 'superado' ? 'superado' : 'no está en el proyecto';
  const a = s.avisos;
  if (a.some(x => x.tipo === 'equipo') && s.ahora && s.ahora.en) return `hoy, en el ${s.ahora.en}`;
  if (a.some(x => x.tipo === 'sin comprobar')) return 'sin comprobar';
  if (a.some(x => x.tipo === 'se pisan')) return 'se pisa con otro';
  if (a.some(x => x.tipo === 'hora')) return 'a esa hora no hay';
  if (a.some(x => x.tipo === 'en disputa')) return 'en disputa';
  if (a.some(x => x.tipo === 'fuera')) return 'fuera del plan';
  return '';
}
// (clases con prefijo: la app tiene sus propias .aviso, .tuyo y .m, y se cruzarían)
const sig = t => `<span class="al-sig${t === 'problema' ? '' : t === 'sin comprobar' ? ' al-sig-gris' : ' al-sig-aviso'}" aria-hidden="true"></span>`;

class Lamina {
  constructor(cont, forma, datos, cb) {
    this.cont = cont; this.forma = forma; this.cb = cb || {};
    this.pila = []; this.mano = null; this.ficha = null; this.arr = null; this.traga = 0; this.pistaT = 0; this.uso = !usoVisto();
    this.el = doc.createElement('div');
    this.el.className = 'al al-' + forma;
    this.el.setAttribute('role', 'region');
    cont.appendChild(this.el);
    this.pon(datos);
    this.on = [];
    const escucha = (obj, ev, fn, op) => { obj.addEventListener(ev, fn, op); this.on.push([obj, ev, fn, op]); };
    // tras tocar o arrastrar, el foco queda en la lámina: así Ctrl+Z, Esc y Supr funcionan sin tabular
    this.el.tabIndex = -1;
    escucha(this.el, 'pointerdown', () => { if (!this.el.contains(doc.activeElement)) this.el.focus({ preventScroll: true }); });
    escucha(this.el, 'click', e => this.clic(e));
    escucha(this.el, 'pointerdown', e => this.baja(e));
    escucha(this.el, 'keydown', e => this.tecla(e));
    escucha(this.el, 'submit', e => { e.preventDefault(); this.escribe(e.target); });
    escucha(this.el, 'change', e => { if (e.target.matches('[data-cambia]')) this.accion(e.target.dataset.cambia, e.target); });
    escucha(raiz, 'pointermove', e => this.mueve(e), { passive: false });
    escucha(raiz, 'pointerup', e => this.sube(e));
    escucha(raiz, 'pointercancel', () => this.cancela());
    // los días se pintan como semana o como agenda según el ancho: al cruzar el umbral, se vuelven a pintar
    escucha(raiz, 'resize', () => { if (this.forma === 'dias' && this.esMovil !== undefined && this.esMovil !== this.movil()) this.render(); });
    this.render();
    const yo = this;
    this.handle = {
      el: this.el, forma,
      actualiza(d) { yo.pon(d); yo.render(); },
      foco(id) { yo.foco(id); },
      deshacer() { yo.deshacer(); },
      destruye() { yo.destruye(); },
      get datos() { return { proyecto: yo.proyecto, obra: yo.obra, lamina: yo.lam }; },
      get pila() { return yo.pila.length; }
    };
  }

  /* ---------- los datos ---------- */
  pon(d) {
    d = d || {};
    this.proyecto = d.proyecto || d.tema || {};
    const idObra = (d.obra && d.obra.id) || (d.lamina && d.lamina.obra && d.lamina.obra.id) || '';
    this.obra = d.obra || lista(this.proyecto.obras).find(o => o && o.id === idObra) || null;
    this.hoy = (d.lamina && d.lamina.hoy) || d.hoy || this.hoy || iso(Date.now());
    this.lam = d.lamina || this.calcula();
  }
  conObra(obra) {
    const p = Object.assign({}, this.proyecto), os = lista(p.obras).slice(), i = os.findIndex(o => o && o.id === obra.id);
    if (i >= 0) os[i] = obra; else os.push(obra);
    p.obras = os; return p;
  }
  calcula() {
    const L = motor();
    if (!L || !this.obra) return null;
    return L.lamina(this.conObra(this.obra), this.obra.id, { hoy: this.hoy });
  }
  sitio(id) { return this.lam ? this.lam.sitios.find(s => s.id === id) : null; }
  crudo(id) { return this.obra ? lista(this.obra.sitios).find(s => s && s.id === id) : null; }
  nuevoId() {
    const L = motor(); if (L && L.nuevoId) return L.nuevoId(this.obra);
    return 'S' + (lista(this.obra && this.obra.sitios).reduce((m, s) => Math.max(m, +(String(s && s.id || '').match(/^S(\d+)$/) || [0, 0])[1]), 0) + 1);
  }
  pieza(id) { return lista(this.proyecto.piezas).find(z => z && z.id === id) || null; }

  /* ---------- hacer y deshacer: cada cambio pasa por los callbacks de la app ---------- */
  aplicaLocal(op) {
    const L = motor();
    if (L && L.aplica) this.obra = L.aplica(this.obra, op);
    else {
      const ss = lista(this.obra.sitios).slice(), i = op.sitio ? ss.findIndex(x => x.id === op.sitio.id) : ss.findIndex(x => x.id === op.id);
      if (op.tipo === 'quitar') { if (i >= 0) ss.splice(i, 1); }
      else if (i >= 0) ss[i] = op.tipo === 'mover' ? Object.assign({}, ss[i], op.sitio) : op.sitio; else ss.push(op.sitio);
      this.obra = Object.assign({}, this.obra, { sitios: ss });
    }
  }
  // inverso exacto de un cambio, calculado antes de hacerlo
  inverso(op) {
    if (op.tipo === 'quitar') { const s = this.crudo(op.id); return s ? { tipo: 'poner', sitio: copia(s) } : null; }
    const viejo = this.crudo(op.sitio.id);
    if (!viejo) return { tipo: 'quitar', id: op.sitio.id };
    if (op.tipo === 'poner') return { tipo: 'poner', sitio: copia(viejo) };
    const v = {}; Object.keys(op.sitio).forEach(k => { v[k] = viejo[k] === undefined ? '' : viejo[k]; }); v.id = viejo.id;
    return { tipo: 'mover', sitio: v };
  }
  hacer(ops, dice, deshaciendo) {
    ops = [].concat(ops).filter(Boolean);
    if (!ops.length || !this.obra) return;
    const inv = [];
    for (const op of ops) {
      if (op.tipo !== 'quitar' && !op.sitio.id) op.sitio.id = this.nuevoId();
      inv.unshift(this.inverso(op));
      this.aplicaLocal(op);
    }
    this.lam = this.calcula() || this.lam;
    if (!deshaciendo) this.pila.push({ ops: inv.filter(Boolean), dice });
    if (this.uso) { this.uso = false; usoHecho(); } // tras el primer gesto, la línea de uso ya no hace falta
    this.render();
    // la app guarda y, si quiere, devuelve la lámina comprobada con actualiza()
    for (const op of ops) {
      const fn = op.tipo === 'poner' ? this.cb.alPoner : op.tipo === 'mover' ? this.cb.alMover : this.cb.alQuitar;
      if (fn) try { fn(op.tipo === 'quitar' ? op.id : copia(op.sitio)); } catch (e) { console.error(e); }
    }
    if (dice) this.pista(dice, !deshaciendo);
  }
  deshacer() {
    const u = this.pila.pop(); if (!u) return;
    this.hacer(u.ops, 'Deshecho' + (u.dice ? ': ' + u.dice : ''), true);
  }

  /* ---------- pintar ---------- */
  render() {
    const enfocado = doc.activeElement && this.el.contains(doc.activeElement) ? (doc.activeElement.dataset.s || doc.activeElement.dataset.z || '') : '';
    if (!this.obra || !this.lam) { this.el.innerHTML = `<header class="al-cab"><p class="al-k"><b>Lámina</b> · ${esc(NOMBRE[this.forma])}</p><h2 class="al-tit">Sin lámina</h2><p class="al-sub">No hay obra que pintar${motor() ? '' : ' (falta motor/laminas.js)'}.</p></header>`; return; }
    const L = this.lam, f = this.forma;
    this.el.classList.toggle('mano', !!this.mano);
    this.esMovil = this.movil();
    const fondo = f === 'campo' ? this.campo() : f === 'dias' ? this.dias() : this.mapa();
    this.el.innerHTML = `${this.cabecera()}
      <div class="al-cuerpo">
        <div class="al-fondo">${fondo}</div>
        ${this.guarda()}${this.bandeja()}
      </div>
      <section class="al-ficha" aria-label="Ficha"></section>
      <div class="al-pista" role="status" aria-live="polite"></div>`;
    this.fichaEl = this.el.querySelector('.al-ficha');
    this.pistaEl = this.el.querySelector('.al-pista');
    if (this.ficha) this.pintaFicha();
    if (enfocado) { const e = this.el.querySelector(`[data-s="${CSS.escape(enfocado)}"],[data-z="${CSS.escape(enfocado)}"]`); if (e) e.focus({ preventScroll: true }); }
    if (this.pistaTxt) this.pista(this.pistaTxt, this.pistaDeshacer, true);
    this.el.dataset.sitios = L.sitios.length;
  }
  cabecera() {
    const L = this.lam, c = L.cuenta, f = this.forma, fo = L.fondo || {};
    const conSitio = f === 'mapa' ? L.sitios.filter(s => s.estado !== 'vacio').length : 0;
    const kick = f === 'campo' ? [fo.equipo, fo.temporada, fo.dibujo].filter(Boolean).join(' · ') : f === 'dias' ? (fo.desde && fo.hasta ? `del ${fDia(fo.desde)} al ${fDia(fo.hasta)} · ${L.dias.length} días` : '') : `${conSitio} ${conSitio === 1 ? 'sitio' : 'sitios'}, por días`;
    // la cabecera da datos, no explica el diseño (revisión de la fase 3, arreglo 2 y apartado C)
    const p = [];
    if (f === 'campo') { const puestos = L.sitios.filter(s => s.puesto).length; p.push(puestos ? `<b>${c.llenos}</b> de ${puestos} puestos` : `<b>${c.llenos}</b> en el campo`); }
    else p.push(`<b>${c.llenos}</b> ${c.llenos === 1 ? 'cosa' : 'cosas'}${f === 'dias' ? ` en ${L.dias.length} días` : ''}`);
    if (c.problemas) p.push(`<b>${c.problemas}</b> ${c.problemas === 1 ? 'no cuadra' : 'no cuadran'}`);
    const av = L.comprobacion.avisos.filter(a => a.tipo !== 'sin comprobar').length;
    if (av) p.push(`${av} ${av === 1 ? 'aviso' : 'avisos'}`);
    if (c.sinComprobar) p.push(`${c.sinComprobar} sin comprobar`);
    const mirado = L.sitios.filter(s => s.comprobado && s.estado !== 'tuyo').map(s => s.comprobado).sort()[0];
    if (mirado) p.push(`comprobado el ${fDiaA(mirado)}`);
    // cómo se usa: una línea, solo hasta el primer gesto
    const uso = !this.uso ? '' : f === 'campo' ? (this.movil() ? 'Toca un nombre y después su puesto.' : 'Arrastra un nombre a su puesto.')
      : f === 'dias' ? (this.movil() ? 'Toca una pieza y después su día.' : 'Arrastra cada pieza a su día.') : 'Toca una pieza para añadirla al itinerario.';
    const pide = { campo: 'Comprueba a los once', dias: 'Comprueba el plan', mapa: 'Comprueba los sitios' }[f];
    return `<header class="al-cab">
      <p class="al-k"><b>Lámina</b> · ${esc(NOMBRE[f])}${kick ? ' · ' + esc(kick) : ''}</p>
      <h2 class="al-tit">${esc(this.obra.titular || L.obra.titular || 'Tu lámina')}</h2>
      <div class="al-herr">
        <button type="button" data-acc="deshacer" ${this.pila.length ? '' : 'hidden'}>Deshacer</button>
        <button type="button" class="al-pide" data-acc="comprobar">${pide}<small>gasta 1 pregunta · antes se confirma</small></button>
      </div>
      <p class="al-sub">${p.join(' · ')}</p>${uso ? `<p class="al-uso">${uso}</p>` : ''}
    </header>`;
  }
  guarda() {
    const C = this.lam.comprobacion, vistos = new Set();
    const items = [];
    C.problemas.forEach(x => items.push(Object.assign({ cl: 'problema' }, x)));
    C.avisos.forEach(x => { const k = x.tipo + '|' + x.texto; if (vistos.has(k)) return; vistos.add(k); items.push(Object.assign({ cl: x.tipo === 'sin comprobar' ? 'sin comprobar' : 'aviso' }, x)); });
    // muchas cosas sin comprobar no deben tapar lo que no cuadra: de cuatro en adelante van juntas, al final
    const sc = items.filter(x => x.cl === 'sin comprobar');
    if (sc.length > 3) {
      const nom = sc.map(x => { const st = this.sitio(x.sitio); return st ? st.nombre : ''; }).filter(Boolean);
      items.splice(0, items.length, ...items.filter(x => x.cl !== 'sin comprobar'), { cl: 'sin comprobar', sitio: sc[0].sitio, texto: `De ${sc.length} cosas no tienes ningún hecho: ${nom.slice(0, 3).map(x => '«' + x + '»').join(', ')} y ${nom.length - 3} más. Compruébalas, o márcalas como cosa tuya.`, donde: '' });
    }
    const n = items.length, np = C.problemas.length;
    return `<section class="al-guarda" aria-label="Lo que no cuadra">
      <h3>Lo que no cuadra <span>${np ? `${np} ${np === 1 ? 'choque' : 'choques'} · ` : ''}${vistos.size} ${vistos.size === 1 ? 'aviso' : 'avisos'}</span></h3>
      ${n ? `<ul>${items.map(x => `<li><button type="button" data-foco="${esc(x.sitio)}">${sig(x.cl)}<span class="t">${esc(x.texto)}</span><span class="d">${esc(x.cl === 'problema' ? 'no cuadra' : x.cl)}${x.donde ? ' · ' + esc(x.donde) : ''}</span></button></li>`).join('')}</ul>`
        : '<p class="vacia">Nada que no cuadre con tus hechos.</p>'}
    </section>`;
  }
  bandeja() {
    const L = this.lam, f = this.forma;
    const bs = L.bandeja;
    const mano = this.mano && this.mano.pieza;
    const donde = f === 'mapa' ? 'en el itinerario' : 'en el plan';
    // una lista con filetes: el nombre y, a la derecha, lo que hay de ella (revisión de la fase 3, parte B, punto 4)
    const meta = b => `${b.hechos} ${b.hechos === 1 ? 'hecho' : 'hechos'}${b.puesta ? ' · ' + (b.puesta === 1 ? donde : `${b.puesta} veces ${donde}`) : ''}${b.origen === 'tuyo' ? ' · tuya' : ''}`;
    return `<section class="al-bandeja" data-quita="1" aria-label="Piezas">
      <h3>Piezas <span>${bs.length ? bs.length : ''}</span><span class="al-suelta">suelta aquí para quitar</span></h3>
      ${bs.length ? `<ul>${bs.map(b => `<li><button type="button" class="al-z${mano === b.id ? ' mano' : ''}${b.puesta ? ' puesta' : ''}" data-z="${esc(b.id)}" aria-pressed="${mano === b.id}"><span class="al-zn">${esc(b.nombre)}</span><span class="al-zm">${esc(meta(b))}</span></button></li>`).join('')}</ul>`
        : `<p class="vacia">${f === 'campo' ? 'No quedan jugadores del proyecto fuera del campo. Escribe otro nombre y compruébalo.' : 'No quedan piezas del proyecto. Escribe lo tuyo.'}</p>`}
      <form class="al-escribe" autocomplete="off">
        <input type="text" name="t" maxlength="60" placeholder="${f === 'campo' ? 'Escribe un nombre…' : 'Escribe lo tuyo…'}" aria-label="Escribe una pieza">
        <button type="submit">Ponla</button>
        <label><input type="checkbox" name="tuyo" ${f === 'campo' ? '' : 'checked'}> ${f === 'campo' ? 'Es cosa mía, no un jugador (no se comprueba)' : 'Es cosa mía (no se comprueba)'}</label>
      </form>
    </section>`;
  }

  /* el campo: 68 × 105, a línea */
  campo() {
    const L = this.lam;
    const svg = `<svg viewBox="0 0 68 105" preserveAspectRatio="none" aria-hidden="true">
      <rect class="l" x="0" y="0" width="68" height="105"/><line class="l" x1="0" y1="52.5" x2="68" y2="52.5"/>
      <circle class="l" cx="34" cy="52.5" r="9.15"/><circle class="p" cx="34" cy="52.5" r=".45"/>
      <rect class="l" x="13.84" y="0" width="40.32" height="16.5"/><rect class="l" x="13.84" y="88.5" width="40.32" height="16.5"/>
      <rect class="l" x="24.84" y="0" width="18.32" height="5.5"/><rect class="l" x="24.84" y="99.5" width="18.32" height="5.5"/>
      <circle class="p" cx="34" cy="11" r=".45"/><circle class="p" cx="34" cy="94" r=".45"/>
      <path class="l" d="M26.69 16.5A9.15 9.15 0 0 0 41.31 16.5M26.69 88.5A9.15 9.15 0 0 1 41.31 88.5"/>
      <path class="l" d="M1 0A1 1 0 0 1 0 1M67 0A1 1 0 0 0 68 1M0 104A1 1 0 0 1 1 105M68 104A1 1 0 0 0 67 105"/>
      <rect class="l" x="30.34" y="-1.6" width="7.32" height="1.6"/><rect class="l" x="30.34" y="105" width="7.32" height="1.6"/>
    </svg>`;
    const ss = L.sitios.filter(s => isFinite(+s.x) && isFinite(+s.y));
    const fuera = L.sitios.filter(s => !(isFinite(+s.x) && isFinite(+s.y)));
    const html = ss.map(s => {
      const n = nota(s), vac = s.estado === 'vacio';
      const aria = vac ? `Puesto ${s.puesto || ''} vacío: toca para poner a alguien` : `${s.nombre}${s.puesto ? ', ' + s.puesto : ''}. ${ESTADO_TXT[s.estado] || ''}${n && n !== 'tuyo' ? ' ' + n : ''}`;
      return `<button type="button" class="al-s e-${s.estado.replace(' ', '-')}" data-s="${esc(s.id)}" style="left:${clamp(+s.x, 0, 100)}%;top:${clamp(+s.y, 0, 100)}%" aria-label="${esc(aria)}">
        <span class="al-m">${esc(s.puesto || '·')}</span><span class="al-n">${esc(vac ? 'Pon a alguien' : s.nombre)}</span>${n ? `<span class="al-a">${esc(n)}</span>` : ''}</button>`;
    }).join('');
    const mirado = L.sitios.filter(s => s.comprobado && s.estado !== 'tuyo').map(s => s.comprobado).sort()[0];
    return `<div class="al-campo-f" data-campo="1">${svg}${html}</div>
      <p class="al-pie">${fuera.length ? `${fuera.length} sin sitio en el campo · ` : ''}${mirado ? `comprobado el ${fDiaA(mirado)} · ` : ''}el campo es un dibujo: sin escudos ni colores de equipo</p>`;
  }

  /* los días: semanas de lunes a domingo, tres franjas por día */
  dias() {
    const L = this.lam, fo = L.fondo || {};
    if (!L.dias.length) return `<p class="al-dias-vacio">El plan aún no tiene fechas: dile de qué día a qué día va.</p>`;
    const ini = diaUTC(L.dias[0].dia), fin = diaUTC(L.dias[L.dias.length - 1].dia);
    const lunes = ini - ((new Date(ini).getUTCDay() + 6) % 7) * DIA, domingo = fin + (6 - (new Date(fin).getUTCDay() + 6) % 7) * DIA;
    const por = {};
    L.sitios.forEach(s => { if (!s.dia) return; const k = s.dia + '|' + (franjaDe(s.hora) || 'tarde'); (por[k] = por[k] || []).push(s); });
    Object.values(por).forEach(l => l.sort((a, b) => ordenHora(a.hora) - ordenHora(b.hora)));
    let html = ['lun', 'mar', 'mié', 'jue', 'vie', 'sáb', 'dom'].map(d => `<div class="al-sem-c" aria-hidden="true">${d}</div>`).join('');
    for (let t = lunes; t <= domingo; t += DIA) {
      const d = iso(t), dt = new Date(t), dentro = t >= ini && t <= fin, hoy = d === L.hoy;
      const cab = `<div class="al-dia-c"><span class="num">${dt.getUTCDate()}</span><span class="sem">${SEM[dt.getUTCDay()]}${dt.getUTCDate() === 1 || t === ini ? ' · ' + MES[dt.getUTCMonth()] : ''}</span>${hoy ? '<span class="hoy">hoy</span>' : ''}</div>`;
      const frs = dentro ? FRANJAS.map(fr => {
        const l = por[d + '|' + fr] || [];
        return `<div class="al-fr" data-zona="${d}|${fr}" aria-label="${esc(fDiaL(d) + ', por la ' + fr)}"><span class="r">${fr}</span>${l.map(s => this.linDia(s)).join('')}</div>`;
      }).join('') : '';
      html += `<div class="al-dia${dentro ? '' : ' fuera'}${hoy ? ' es-hoy' : ''}" ${dentro ? `data-dia="${d}"` : 'aria-hidden="true"'}>${cab}${frs}</div>`;
    }
    const sinDia = L.sitios.filter(s => !s.dia || !L.dias.some(x => x.dia === s.dia));
    return `<div class="al-sem" role="grid" aria-label="${esc('Del ' + fDiaL(fo.desde) + ' al ' + fDiaL(fo.hasta))}">${html}</div>
      ${sinDia.length ? `<p class="al-pie" style="text-align:left">Fuera de los días del plan: ${sinDia.map(s => `<button type="button" data-s="${esc(s.id)}" style="border-bottom:1px solid var(--sala-filete)">${esc(s.nombre || 'sin nombre')}</button>`).join(' · ')}</p>` : ''}`;
  }
  linDia(s) {
    const n = nota(s), h = s.hora && !FRANJAS.includes(String(s.hora).toLowerCase()) ? s.hora : '';
    return `<button type="button" class="al-d e-${s.estado.replace(' ', '-')}" data-s="${esc(s.id)}" aria-label="${esc(`${s.nombre}${h ? ', a las ' + h : ''}. ${ESTADO_TXT[s.estado] || ''}${n && n !== 'tuyo' ? ' ' + n : ''}`)}">${h ? `<span class="al-h">${esc(h)}</span>` : ''}<span class="al-n">${esc(s.nombre)}</span>${n && n !== 'tuyo' ? `<span class="al-a">${esc(n)}</span>` : ''}</button>`;
  }

  /* el mapa: los sitios con lugar, a escala, con meridianos y paralelos (sin teselas ni red) */
  mapa() {
    const L = this.lam;
    const lug = s => (s.pieza && s.pieza.lugar) || (s.hecho && s.hecho.lugar) || (s.hechos.find(h => h.lugar) || {}).lugar || null;
    const con = L.sitios.map(s => ({ s, l: lug(s) })).filter(x => x.l && isFinite(+x.l.lat) && isFinite(+x.l.lon));
    const sin = L.sitios.filter(s => !con.some(x => x.s === s) && s.estado !== 'vacio');
    let html = '';
    if (con.length) {
      const W = this.movil() ? 750 : 1000, H = this.movil() ? 1000 : 750;
      let la0 = Math.min(...con.map(x => +x.l.lat)), la1 = Math.max(...con.map(x => +x.l.lat)), lo0 = Math.min(...con.map(x => +x.l.lon)), lo1 = Math.max(...con.map(x => +x.l.lon));
      const cos = Math.cos((la0 + la1) / 2 * Math.PI / 180);
      let dLat = Math.max(la1 - la0, .004), dLon = Math.max((lo1 - lo0), .004 / cos);
      const cLat = (la0 + la1) / 2, cLon = (lo0 + lo1) / 2;
      // misma escala en los dos ejes, con margen
      const esc1 = Math.min(W / (dLon * cos * 1.9), H / (dLat * 1.9));
      const X = lo => W / 2 + (lo - cLon) * cos * esc1, Y = la => H / 2 - (la - cLat) * esc1;
      const metrosPx = 111320 / esc1; // metros por unidad de pantalla
      const fs = this.movil() ? 21 : 12; // en unidades del dibujo: en el móvil el dibujo se encoge a la mitad
      const paso = [.0005, .001, .002, .005, .01, .02, .05].find(p => p * esc1 > fs * 9) || .05;
      let g = '';
      for (let lo = Math.floor((cLon - W / 2 / cos / esc1) / paso) * paso; X(lo) < W; lo += paso) g += `<line class="g" x1="${X(lo).toFixed(1)}" y1="0" x2="${X(lo).toFixed(1)}" y2="${H}"/>${X(lo) > 0 && X(lo) < W - fs * 7 ? `<text class="gt" font-size="${fs}" x="${(X(lo) + 4).toFixed(1)}" y="${fs + 4}">${Math.abs(lo).toFixed(3)}° ${lo < 0 ? 'O' : 'E'}</text>` : ''}`;
      for (let la = Math.floor((cLat - H / 2 / esc1) / paso) * paso; Y(la) > 0; la += paso) if (Y(la) > fs * 3 && Y(la) < H) g += `<line class="g" x1="0" y1="${Y(la).toFixed(1)}" x2="${W}" y2="${Y(la).toFixed(1)}"/><text class="gt" font-size="${fs}" x="6" y="${(Y(la) - 5).toFixed(1)}">${la.toFixed(3)}° N</text>`;
      const m = [50, 100, 200, 250, 500, 1000, 2000].find(v => v / metrosPx > 80) || 2000, px = m / metrosPx;
      g += `<path class="esc" d="M${W - 30 - px} ${H - 30}v6h${px}v-6"/><text class="esct" font-size="${fs}" x="${W - 30 - px}" y="${H - 38}">${m >= 1000 ? m / 1000 + ' km' : m + ' m'}</text>`;
      const orden = con.slice().sort((a, b) => String(a.s.dia || '').localeCompare(String(b.s.dia || '')) || ordenHora(a.s.hora) - ordenHora(b.s.hora));
      html = `<div class="al-mapa-f" style="aspect-ratio:${W}/${H}"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${g}</svg>${orden.map((x, i) => `<button type="button" class="al-mp e-${x.s.estado.replace(' ', '-')}" data-s="${esc(x.s.id)}" style="left:${(X(+x.l.lon) / W * 100).toFixed(2)}%;top:${(Y(+x.l.lat) / H * 100).toFixed(2)}%" aria-label="${esc(`${i + 1}. ${x.s.nombre}, ${x.l.nombre || ''}${x.s.dia ? ', ' + fDiaL(x.s.dia) : ''}`)}"><span class="al-m">${i + 1}</span><span class="al-n">${esc(x.s.nombre)}${x.s.dia ? ` <span class="al-a">${esc(fDia(x.s.dia))}</span>` : ''}</span></button>`).join('')}</div>`;
    } else html = `<p class="al-dias-vacio">Ninguna pieza de esta lámina tiene lugar todavía. Pon una que lo tenga: su sitio sale de sus hechos.</p>`;
    return html + (sin.length ? `<p class="al-mapa-sin">Sin sitio en el mapa: ${sin.map(s => `<button type="button" data-s="${esc(s.id)}">${esc(s.nombre)}</button>`).join('')}</p>` : '');
  }

  /* ---------- la ficha ---------- */
  abreFicha(f) { this.ficha = f; if (!this.mano) this.pista(''); this.pintaFicha(); }
  /* la ficha va fija a la ventana; si la página tiene una barra fija arriba (la de la app), empieza debajo de ella.
     Se puede fijar a mano con la variable CSS --al-ficha-arriba */
  arriba() {
    try {
      if (getComputedStyle(this.el).getPropertyValue('--al-ficha-arriba').trim()) return null;
      const W = raiz.innerWidth || 0;
      for (const x of [W - 8, W / 2]) for (let e of doc.elementsFromPoint(x, 2)) {
        if (this.el.contains(e)) continue;
        for (; e && e !== doc.body && e !== doc.documentElement; e = e.parentElement) {
          const p = getComputedStyle(e).position;
          if (p === 'fixed' || p === 'sticky') { const b = e.getBoundingClientRect().bottom; return b > 0 && b < 200 ? b : null; }
        }
      }
    } catch (err) { }
    return null;
  } // la ficha tapa la pista en el móvil: la pista se va
  cierraFicha() { this.ficha = null; if (this.fichaEl) { this.fichaEl.classList.remove('abierta'); this.fichaEl.innerHTML = ''; } }
  pintaFicha() {
    const F = this.fichaEl, f = this.ficha; if (!F || !f) return;
    const s = f.sitio ? this.sitio(f.sitio) : null;
    if (f.sitio && !s) { this.cierraFicha(); return; }
    let h = `<button type="button" class="cierra" data-acc="cierra">Cerrar</button>`;
    if (s && s.estado !== 'vacio') {
      const donde = this.forma === 'dias' ? [fDiaL(s.dia), s.hora].filter(Boolean).join(' · ') : [s.puesto].filter(Boolean).join(' · ');
      h += `<p class="k">${esc(donde || NOMBRE[this.forma])}${s.pieza ? ' · pieza del proyecto' : s.tuyo ? ' · tuya' : ' · escrita a mano'}</p>
        <p class="fn">${esc(s.nombre)}</p><p class="fe">${esc(ESTADO_TXT[s.estado] || '')}</p>`;
      const msg = s.problemas.map(x => ['problema', x]).concat(s.avisos.map(x => [x.tipo === 'sin comprobar' ? 'sin comprobar' : 'aviso', x]));
      if (msg.length) h += `<ul class="fg" style="margin-top:14px">${msg.map(([c, x]) => `<li>${sig(c)}<span>${esc(x.texto)}</span></li>`).join('')}</ul>`;
      const notas = lista(this.proyecto.notas).filter(n => n && s.pieza && n.sobre === s.pieza.id);
      notas.forEach(n => { h += `<p class="nota">${esc(n.texto)}</p>`; });
      if (s.hechos.length) h += `<h3>Lo que se sabe · ${s.hechos.length} ${s.hechos.length === 1 ? 'hecho' : 'hechos'}</h3><ul class="fh">${s.hechos.map(x => `<li><button type="button" data-hecho="${esc(x.id)}"><span class="x">${esc(x.corto || x.enunciado)}</span><span class="y">${esc([x.estado, lista(x.fuentes).length + (lista(x.fuentes).length === 1 ? ' fuente' : ' fuentes'), x.fecha ? fDiaA(x.fecha) || x.fecha : '', x.comprobado ? 'mirado el ' + fDiaA(x.comprobado) : x.cambia ? 'sin mirar' : ''].filter(Boolean).join(' · '))}</span></button></li>`).join('')}</ul>`;
      else if (!s.tuyo) h += `<h3>Lo que se sabe</h3><p class="fe">Nada en tu proyecto. and also no se lo inventa: compruébalo y, si hay algo con fuente, aparecerá aquí.</p>`;
      if (this.forma === 'dias') {
        const opts = this.lam.dias.map(d => `<option value="${d.dia}" ${d.dia === s.dia ? 'selected' : ''}>${esc(d.semana + ' ' + d.num + ' ' + d.mes)}</option>`).join('');
        h += `<div class="fm"><label>Día<select data-cambia="dia">${opts}</select></label><label>Hora o franja<input type="text" data-cambia="hora" value="${esc(s.hora || '')}" placeholder="18:30, tarde…" maxlength="13"></label></div>`;
      }
      const puesto = this.forma === 'campo' && s.puesto;
      h += `<div class="fa">
        ${!s.tuyo && s.estado !== 'tuyo' ? `<button type="button" class="fuerte" data-acc="comprueba-uno">Compruébalo</button>` : ''}
        ${!s.pieza && !s.hecho ? `<button type="button" data-acc="tuyo">${s.tuyo ? 'No es mío: compruébalo' : 'Es mío: no lo compruebes'}</button>` : ''}
        <button type="button" data-acc="quitar">${puesto ? 'Saca del puesto' : 'Quita de la lámina'}</button>
      </div>`;
    } else {
      // un puesto vacío: qué poner aquí
      const bs = this.lam.bandeja;
      h += `<p class="k">${esc(s && s.puesto ? 'Puesto ' + s.puesto : 'Aquí')} · vacío</p><p class="fn">¿A quién pones?</p>
        ${bs.length ? `<ul class="fp">${bs.map(b => `<li><button type="button" data-pon="${esc(b.id)}">${esc(b.nombre)}<small>${b.hechos} ${b.hechos === 1 ? 'hecho' : 'hechos'}</small></button></li>`).join('')}</ul>` : '<p class="fe">No quedan jugadores del proyecto fuera del campo.</p>'}
        <form class="al-escribe" data-aqui="1" autocomplete="off"><input type="text" name="t" maxlength="60" placeholder="Escribe un nombre…" aria-label="Escribe un nombre"><button type="submit">Ponlo</button>
        <label><input type="checkbox" name="tuyo"> es tuyo: no se comprueba (si es un jugador de verdad, déjalo sin marcar)</label></form>`;
    }
    F.innerHTML = h;
    F.classList.toggle('e-tuyo', !!(s && s.estado === 'tuyo'));
    const ar = this.arriba(); F.style.top = ar && !this.movil() ? ar + 'px' : '';
    F.classList.add('abierta');
  }

  /* ---------- tocar, escribir y el teclado ---------- */
  clic(e) {
    if (Date.now() < this.traga) { this.traga = 0; e.preventDefault(); e.stopPropagation(); return; }
    const t = e.target;
    const acc = t.closest('[data-acc]'); if (acc) { this.accion(acc.dataset.acc, acc); return; }
    const hecho = t.closest('[data-hecho]'); if (hecho) { this.toca(hecho.dataset.hecho); return; }
    const pon = t.closest('[data-pon]'); if (pon && this.ficha) { this.poneEn(this.ficha.sitio, { pieza: pon.dataset.pon }); return; }
    const foco = t.closest('[data-foco]'); if (foco) { this.foco(foco.dataset.foco); return; }
    const z = t.closest('[data-z]'); if (z) { this.cogeMano({ pieza: z.dataset.z }); return; }
    const s = t.closest('[data-s]');
    if (s) {
      const st = this.sitio(s.dataset.s); if (!st) return;
      if (st.estado === 'vacio') { if (this.mano) this.poneEn(st.id, this.mano); else this.abreFicha({ sitio: st.id }); return; }
      if (this.mano && this.forma === 'dias') { const zona = t.closest('[data-zona]'); if (zona) { this.sueltaDias(zona.dataset.zona); return; } }
      this.abreFicha({ sitio: st.id });
      const id = st.pieza ? st.pieza.id : st.hecho ? st.hecho.id : '';
      if (id) this.toca(id);
      return;
    }
    if (this.mano) {
      const zona = t.closest('[data-zona]'); if (zona) { this.sueltaDias(zona.dataset.zona); return; }
      const campo = t.closest('[data-campo]'); if (campo) { this.sueltaCampo(e.clientX, e.clientY); return; }
    }
  }
  toca(id) { if (this.cb.alTocar) try { this.cb.alTocar(id); } catch (err) { console.error(err); } }
  cogeMano(m) {
    const igual = this.mano && m.pieza && this.mano.pieza === m.pieza;
    this.mano = igual ? null : m;
    this.render();
    if (this.mano) {
      const n = m.pieza ? (this.pieza(m.pieza) || {}).corto || (this.pieza(m.pieza) || {}).nombre : m.texto;
      this.pista(this.forma === 'campo' ? `«${n}» en la mano: toca un puesto o el campo` : this.forma === 'dias' ? `«${n}» en la mano: toca un día y una franja` : `«${n}»: tócala otra vez para dejarla`, false, false, true);
      if (this.forma === 'mapa') { this.mano = null; this.hacer({ tipo: 'poner', sitio: Object.assign({ id: '', pieza: m.pieza || '', hecho: '', texto: m.texto || '', tuyo: !!m.tuyo }) }, `Puesto en el mapa: ${n}`); }
    } else this.pista('');
  }
  escribe(form) {
    const t = (form.t.value || '').trim(); if (!t) { form.t.focus(); return; }
    const m = { texto: t, tuyo: !!(form.tuyo && form.tuyo.checked) };
    if (form.dataset.aqui && this.ficha) { this.poneEn(this.ficha.sitio, m); return; }
    this.cogeMano(m);
  }
  accion(a, el) {
    if (a === 'deshacer') { this.deshacer(); return; }
    if (a === 'cierra') { this.cierraFicha(); return; }
    if (a === 'comprobar') { this.pide(this.lam.sitios); return; }
    if (a === 'mano-fuera') { this.mano = null; this.pista(''); this.render(); return; }
    const s = this.ficha && this.ficha.sitio ? this.sitio(this.ficha.sitio) : null; if (!s) return;
    if (a === 'comprueba-uno') { this.pide([s]); return; }
    if (a === 'quitar') { this.quita(s.id); this.cierraFicha(); return; }
    if (a === 'tuyo') { this.hacer({ tipo: 'mover', sitio: { id: s.id, tuyo: !s.tuyo } }, s.tuyo ? `«${s.nombre}» ya no es tuyo: se comprueba` : `«${s.nombre}» es tuyo: no se comprueba`); return; }
    if (a === 'dia' && el.value && el.value !== s.dia) { this.hacer({ tipo: 'mover', sitio: { id: s.id, dia: el.value } }, `«${s.nombre}», al ${fDiaL(el.value)}`); return; }
    if (a === 'hora') { const v = el.value.trim().toLowerCase(); if (v !== String(s.hora || '').toLowerCase() && (!v || FRANJAS.includes(v) || aMin(v) !== null)) this.hacer({ tipo: 'mover', sitio: { id: s.id, hora: v } }, `«${s.nombre}», ${v ? (FRANJAS.includes(v) ? 'por la ' + v : 'a las ' + v) : 'sin hora'}`); }
  }
  pide(sitios) {
    const del = sitios.filter(s => s && s.estado !== 'vacio' && s.estado !== 'tuyo');
    const ids = [...new Set(del.flatMap(s => s.hechos.map(h => h.id)))];
    const nombres = [...new Set(del.map(s => s.nombre))];
    const pregunta = !nombres.length ? 'No hay nada del mundo que comprobar en esta lámina.'
      : this.forma === 'campo' ? `¿Siguen siendo ciertos los datos de tu once? ${nombres.join(', ')}`
      : this.forma === 'dias' ? `¿Siguen siendo ciertos los días y horarios de tu plan? ${nombres.join(', ')}`
      : `¿Siguen siendo ciertos los sitios de tu mapa? ${nombres.join(', ')}`;
    if (!nombres.length) { this.pista(pregunta); return; }
    if (this.cb.alPedir) try { this.cb.alPedir({ tipo: 'comprobar', ids, sitios: del.map(s => s.id), pregunta }); } catch (e) { console.error(e); }
    this.pista('Pedido: comprobar ' + (nombres.length === 1 ? nombres[0] : nombres.length + ' piezas') + ' (antes se te pregunta)');
  }
  quita(id) {
    const s = this.sitio(id); if (!s) return;
    if (this.forma === 'campo' && s.puesto) this.hacer({ tipo: 'mover', sitio: { id, pieza: '', hecho: '', texto: '', tuyo: false } }, `Sacado del puesto ${s.puesto}: ${s.nombre}`);
    else this.hacer({ tipo: 'quitar', id }, `Quitado: ${s.nombre}`);
  }
  // poner algo (una pieza o un texto) en un sitio que ya existe y está vacío
  poneEn(id, m) {
    const v = this.crudo(id); if (!v) return;
    const n = m.pieza ? ((this.pieza(m.pieza) || {}).corto || (this.pieza(m.pieza) || {}).nombre || m.pieza) : m.texto;
    this.mano = null; this.cierraFicha();
    this.hacer({ tipo: 'poner', sitio: Object.assign({}, v, { pieza: m.pieza || '', hecho: '', texto: m.pieza ? '' : m.texto, tuyo: !!m.tuyo }) }, `${n}${v.puesto ? ', de ' + v.puesto : ''}`);
  }
  tecla(e) {
    if (e.key === 'Escape') { if (this.mano) { this.mano = null; this.pista(''); this.render(); } else this.cierraFicha(); return; }
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z' && !e.target.matches('input')) { e.preventDefault(); this.deshacer(); return; }
    const b = e.target.closest && e.target.closest('[data-s]'); if (!b) return;
    const s = this.sitio(b.dataset.s); if (!s || s.estado === 'vacio') return;
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); this.quita(s.id); return; }
    if (this.forma === 'campo' && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
      const p = e.shiftKey ? 6 : 2, dx = e.key === 'ArrowLeft' ? -p : e.key === 'ArrowRight' ? p : 0, dy = e.key === 'ArrowUp' ? -p : e.key === 'ArrowDown' ? p : 0;
      this.hacer({ tipo: 'mover', sitio: { id: s.id, x: clamp(+s.x + dx, 2, 98), y: clamp(+s.y + dy, 2, 98) } }, `${s.nombre}, movido`);
    }
  }

  /* ---------- arrastrar: ratón, trackpad y dedo (Pointer Events) ---------- */
  baja(e) {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const s = e.target.closest('[data-s]'), z = e.target.closest('[data-z]');
    if (!s && !z) return;
    if (s) { const st = this.sitio(s.dataset.s); if (!st || st.estado === 'vacio' || this.forma === 'mapa') return; }
    this.arr = { x0: e.clientX, y0: e.clientY, id: e.pointerId, sitio: s ? s.dataset.s : '', pieza: z ? z.dataset.z : '', el: s || z, va: false, tipo: e.pointerType };
  }
  mueve(e) {
    const a = this.arr; if (!a || e.pointerId !== a.id) return;
    if (!a.va) {
      if (Math.hypot(e.clientX - a.x0, e.clientY - a.y0) < (a.tipo === 'mouse' ? 5 : 8)) return;
      a.va = true;
      const nom = a.sitio ? (this.sitio(a.sitio) || {}).nombre : ((this.pieza(a.pieza) || {}).corto || (this.pieza(a.pieza) || {}).nombre);
      a.fan = doc.createElement('div'); a.fan.className = 'al-fantasma'; a.fan.textContent = nom || ''; doc.body.appendChild(a.fan);
      a.el.classList.add('arrastra'); this.el.classList.add('arrastrando');
      try { a.el.setPointerCapture && a.el.releasePointerCapture && a.el.releasePointerCapture(e.pointerId); } catch (err) { }
    }
    e.preventDefault();
    a.fan.style.left = e.clientX + 'px'; a.fan.style.top = e.clientY + 'px';
    a.cx = e.clientX; a.cy = e.clientY;
    this.diana(e.clientX, e.clientY);
    // al llegar al borde de la ventana, se desplaza la página (en el móvil, para llegar a otro día)
    const H = raiz.innerHeight || 800;
    if (e.clientY > H - 60) raiz.scrollBy(0, 14); else if (e.clientY < 60) raiz.scrollBy(0, -14);
  }
  diana(x, y) {
    this.el.querySelectorAll('.diana').forEach(n => n.classList.remove('diana'));
    const t = doc.elementFromPoint(x, y); if (!t) return;
    const zona = t.closest('[data-zona]'), campo = t.closest('[data-campo]');
    if (zona && this.el.contains(zona)) zona.classList.add('diana');
    else if (campo && this.el.contains(campo)) campo.classList.add('diana');
  }
  sube(e) {
    const a = this.arr; if (!a || e.pointerId !== a.id) return;
    this.arr = null;
    if (!a.va) return; // un toque: lo lleva el clic
    this.traga = Date.now() + 120; // el clic que el navegador manda al soltar, no el siguiente
    if (a.fan) a.fan.remove();
    this.el.classList.remove('arrastrando');
    this.el.querySelectorAll('.diana').forEach(n => n.classList.remove('diana'));
    const t = doc.elementFromPoint(e.clientX, e.clientY);
    const zona = t && t.closest('[data-zona]'), campo = t && t.closest('[data-campo]'), quita = t && t.closest('[data-quita]');
    const m = a.pieza ? { pieza: a.pieza } : null;
    if (this.forma === 'dias' && zona && this.el.contains(zona)) { a.sitio ? this.mueveDias(a.sitio, zona.dataset.zona) : this.sueltaDias(zona.dataset.zona, m); return; }
    if (this.forma === 'campo' && campo && this.el.contains(campo)) { a.sitio ? this.mueveCampo(a.sitio, e.clientX, e.clientY) : this.sueltaCampo(e.clientX, e.clientY, m); return; }
    if (a.sitio && quita && this.el.contains(quita)) { this.quita(a.sitio); return; }
    this.render();
  }
  cancela() { const a = this.arr; this.arr = null; if (a && a.fan) a.fan.remove(); this.el.classList.remove('arrastrando'); if (a && a.va) this.render(); }

  /* soltar en el campo: en un puesto vacío cercano, o donde caiga */
  posCampo(cx, cy) {
    const f = this.el.querySelector('[data-campo]'); const r = f.getBoundingClientRect();
    return { x: clamp((cx - r.left) / r.width * 100, 3, 97), y: clamp((cy - r.top) / r.height * 100, 3, 97), ar: r.height / r.width };
  }
  cerca(x, y, ar, filtro) {
    let mejor = null, d0 = 1e9;
    this.lam.sitios.forEach(s => { if (!filtro(s) || !isFinite(+s.x)) return; const d = Math.hypot(+s.x - x, (+s.y - y) * ar); if (d < d0) { d0 = d; mejor = s; } });
    return d0 < 10 ? mejor : null;
  }
  sueltaCampo(cx, cy, m) {
    m = m || this.mano; if (!m) return;
    const { x, y, ar } = this.posCampo(cx, cy);
    const libre = this.cerca(x, y, ar, s => s.estado === 'vacio');
    if (libre) { this.poneEn(libre.id, m); return; }
    const n = m.pieza ? ((this.pieza(m.pieza) || {}).corto || (this.pieza(m.pieza) || {}).nombre) : m.texto;
    this.mano = null;
    this.hacer({ tipo: 'poner', sitio: { id: '', pieza: m.pieza || '', hecho: '', texto: m.pieza ? '' : m.texto, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10, tuyo: !!m.tuyo } }, `Puesto en el campo: ${n}`);
  }
  mueveCampo(id, cx, cy) {
    const s = this.sitio(id); if (!s) return;
    const { x, y, ar } = this.posCampo(cx, cy);
    const otro = this.cerca(x, y, ar, o => o.id !== id && o.puesto);
    if (otro && Math.hypot(+otro.x - x, (+otro.y - y) * ar) < 7) {
      // cambian de sitio: cada uno se lleva su contenido al puesto del otro
      this.hacer([{ tipo: 'mover', sitio: { id, x: +otro.x, y: +otro.y, puesto: otro.puesto || '' } }, { tipo: 'mover', sitio: { id: otro.id, x: +s.x, y: +s.y, puesto: s.puesto || '' } }],
        otro.estado === 'vacio' ? `${s.nombre}, de ${otro.puesto}` : `${s.nombre} y ${otro.nombre} cambian de puesto`);
      return;
    }
    this.hacer({ tipo: 'mover', sitio: { id, x: Math.round(x * 10) / 10, y: Math.round(y * 10) / 10 } }, `${s.nombre}, movido`);
  }
  /* soltar en un día y una franja */
  horaPara(pieza, fr) { const z = this.pieza(pieza), h = z && z.horario && lista(z.horario.horas)[0]; return h && franjaDe(h) === fr ? h : fr; }
  sueltaDias(zona, m) {
    m = m || this.mano; if (!m) return;
    const [dia, fr] = zona.split('|');
    const n = m.pieza ? ((this.pieza(m.pieza) || {}).corto || (this.pieza(m.pieza) || {}).nombre) : m.texto;
    this.mano = null;
    this.hacer({ tipo: 'poner', sitio: { id: '', pieza: m.pieza || '', hecho: '', texto: m.pieza ? '' : m.texto, dia, hora: m.pieza ? this.horaPara(m.pieza, fr) : fr, tuyo: !!m.tuyo } }, `${n}: ${fDiaL(dia)}, por la ${fr}`);
  }
  mueveDias(id, zona) {
    const s = this.sitio(id); if (!s) return;
    const [dia, fr] = zona.split('|');
    if (dia === s.dia && franjaDe(s.hora) === fr) { this.render(); return; }
    const hora = franjaDe(s.hora) === fr ? s.hora : (s.pieza ? this.horaPara(s.pieza.id, fr) : fr);
    this.hacer({ tipo: 'mover', sitio: { id, dia, hora } }, `${s.nombre}: ${fDiaL(dia)}, por la ${fr}`);
  }

  /* ---------- la pista: lo que acaba de pasar, con «Deshacer» ---------- */
  pista(txt, conDeshacer, repinta, conDejar) {
    clearTimeout(this.pistaT);
    this.pistaTxt = txt; this.pistaDeshacer = !!conDeshacer;
    const P = this.pistaEl; if (!P) return;
    if (!txt) { P.classList.remove('ver'); P.innerHTML = ''; this.pistaTxt = ''; return; }
    P.innerHTML = `<span>${esc(txt)}</span>${conDeshacer && this.pila.length ? '<button type="button" data-acc="deshacer">Deshacer</button>' : ''}${conDejar || this.mano ? '<button type="button" data-acc="mano-fuera">Déjala</button>' : ''}`;
    P.classList.add('ver');
    if (!this.mano && !repinta) this.pistaT = setTimeout(() => { this.pistaTxt = ''; P.classList.remove('ver'); }, 6000);
  }

  foco(id) {
    const s = this.lam && (this.lam.sitios.find(x => x.id === id) || this.lam.sitios.find(x => (x.pieza && x.pieza.id === id) || (x.hecho && x.hecho.id === id)));
    if (!s) return;
    this.abreFicha({ sitio: s.id });
    const b = this.el.querySelector(`[data-s="${CSS.escape(s.id)}"]`);
    if (b) { b.classList.add('foco'); b.focus({ preventScroll: true }); if (b.scrollIntoView) b.scrollIntoView({ block: 'nearest', behavior: 'auto' }); setTimeout(() => b.classList.remove('foco'), 1600); }
  }
  movil() { return (this.el.clientWidth || 1000) < 640; }
  destruye() {
    this.on.forEach(([o, ev, fn, op]) => o.removeEventListener(ev, fn, op));
    clearTimeout(this.pistaT);
    if (this.arr && this.arr.fan) this.arr.fan.remove();
    this.el.remove();
    if (this.cont.__al === this.handle) delete this.cont.__al;
  }
}

function pinta(cont, forma, datos, cb) {
  if (!doc) throw new Error('andalsoLaminas necesita un navegador');
  if (!FORMAS.includes(forma)) throw new Error('Forma desconocida: ' + forma + ' (usa campo, dias o mapa)');
  if (!cont) throw new Error('Falta el contenedor');
  if (cont.__al) cont.__al.destruye();
  const L = new Lamina(cont, forma, datos || {}, cb || {});
  cont.__al = L.handle;
  return L.handle;
}
raiz.andalsoLaminas = { pinta, formas: FORMAS.slice(), version: '1.0.0' };
if (typeof module !== 'undefined' && module.exports) module.exports = raiz.andalsoLaminas;
})(typeof window !== 'undefined' ? window : globalThis);
