// and also · MOTOR · el diario: la portada personal, la pestaña que no cierras (contrato del núcleo, § 3.10).
// Sin IA ni red. Solo lo tuyo: si no ha cambiado nada, `cambios` va vacío y la portada lo dice; no se rellena con noticias generales.
//   diario(proyectos, hoy) → { cambios, fechas, aMedias, repaso, entre, cerrar }
//     cambios: [{ proyecto, hecho, que: 'superado' | 'en disputa' | 'cumplido', obras? }]   desde la última visita (proyecto.visto);
//              `obras`: las láminas con un sitio que se apoya en ese hecho («Tu once tiene un jugador que ya no está»)
//     fechas:  [{ proyecto, hecho, vence }]       «Fechas que esperan»: de hoy a siete días
//     aMedias: [{ proyecto, que: 'hueco' | 'suelto' | 'obra', ids }]  obra: sin publicar y con huecos, problemas o piezas sin comprobar
//     repaso:  [{ proyecto, hechos }]             estudio: repetición a 1, 3, 7, 16 y 35 días
//     entre:   relacionar.entre(proyectos) si existe; si no, []
//     cerrar:  [idProyecto]                       los que han pasado su `para` y no están cerrados
//     hoy:     [{ proyecto, obra, sitios }]       añadido: lo que toca hoy en cada plan por días, ordenado por hora
//   vencen(proyectos, hoy) → [{ huella, hecho, proyectos }]   lo que hay que volver a mirar hoy, una vez por huella
//   huella(hecho) → la del hecho si la trae; si no, la de separar.huellaHecho (la de relacionar.entre); sin separar, una firma propia
// «Desde la última visita»: la app guarda en cada proyecto `visto` (ISO) cuando la persona abre el diario.
// Si no lo hay, se mira la última semana.
// Funciona en el navegador (window.andalsoMotor.diario; usa andalsoMotor.vistas, .laminas y .relacionar si están) y en Node.
(function (raiz) {
  const DIA = 864e5;
  const INTERVALOS = [1, 3, 7, 16, 35];
  const lista = x => (Array.isArray(x) ? x : []);
  const enNode = typeof module !== 'undefined' && module.exports;
  const motor = nombre => {
    if (enNode) { try { return require('./' + nombre + '.js'); } catch (e) { return null; } }
    return (raiz.andalsoMotor || {})[nombre] || null;
  };
  const diaUTC = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN; };
  const hoyDe = hoy => { const t = diaUTC(hoy); if (isFinite(t)) return t; const d = hoy ? new Date(hoy) : new Date(); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); };
  const iso = t => new Date(t).toISOString().slice(0, 10);
  const vivo = h => h && h.estado !== 'superado';
  // orden de un sitio en su día: la hora («18:30») o la franja (mañana, tarde, noche); sin hora, al final
  const orden = h => { const x = String(h || '').trim().toLowerCase(), m = /^(\d{1,2})[:.h](\d{2})/.exec(x); return m ? +m[1] * 60 + +m[2] : { 'mañana': 600, tarde: 960, noche: 1260 }[x] || 1500; };
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9ñ%€,. ]+/g, ' ').replace(/\s+/g, ' ').trim();

  // la huella: la que pone el motor; si falta, FNV-1a del enunciado normalizado y la cifra (reconoce el mismo hecho en otro proyecto)
  function huella(h) {
    if (!h) return '';
    if (h.huella) return String(h.huella);
    // la misma que usan separar y relacionar.entre, si está cargada: así un hecho se reconoce igual en todo el motor
    const S = motor('separar');
    if (S && typeof S.huellaHecho === 'function') { try { const k = S.huellaHecho(h.enunciado, h.cifra, h.fecha); if (k) return String(k); } catch (e) { } }
    const c = h.cifra && h.cifra.valor != null ? `|${h.cifra.valor}${h.cifra.hasta != null ? '-' + h.cifra.hasta : ''}${h.cifra.unidad || ''}` : '';
    const s = norm(h.enunciado) + c;
    let x = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 0x01000193) >>> 0; }
    return 'h' + x.toString(36);
  }

  // las láminas que se apoyan en un hecho (por su sitio o por la pieza del sitio): «Tu once tiene un jugador que ya no está»
  function conObras(p, c) {
    const piezas = new Set(lista(p.piezas).filter(z => z && (lista(z.hechos).includes(c.hecho) || (z.ahora && z.ahora.hecho === c.hecho))).map(z => z.id));
    const obras = lista(p.obras).filter(o => o && o.tipo === 'lamina' && lista(o.sitios).some(s => s && !s.tuyo && (s.hecho === c.hecho || piezas.has(s.pieza)))).map(o => o.id);
    if (obras.length) c.obras = obras;
    return c;
  }

  function diario(proyectos, hoy) {
    const t = hoyDe(hoy), semana = t + 7 * DIA;
    const ps = lista(proyectos).filter(p => p && !p.borrado);
    const V = motor('vistas'), L = motor('laminas'), R = motor('relacionar');
    const cambios = [], fechas = [], aMedias = [], repaso = [], cerrar = [], hoyToca = [];
    for (const p of ps) {
      const visto = isFinite(Date.parse(p.visto)) ? Date.parse(p.visto) : t - 7 * DIA;
      const hechos = lista(p.hechos);
      // lo que ha cambiado desde la última visita: un hecho superado, una disputa nueva, un pendiente que se ha cumplido
      for (const h of hechos) {
        const act = Date.parse(h.actualizado), comp = Date.parse(h.comprobado);
        if ((h.estado === 'superado' || h.estado === 'en disputa') && isFinite(act) && act > visto) cambios.push(conObras(p, { proyecto: p.id, hecho: h.id, que: h.estado }));
        else if (h.vence && isFinite(comp) && comp > visto && diaUTC(h.vence) <= t && comp >= diaUTC(h.vence)) cambios.push(conObras(p, { proyecto: p.id, hecho: h.id, que: 'cumplido' }));
      }
      if (p.cerrado) continue; // lo cerrado va al archivo: no pide nada más
      // «Fechas que esperan»: de hoy a siete días
      for (const h of hechos) {
        if (!vivo(h) || !h.vence) continue;
        const v = diaUTC(h.vence);
        if (v >= t && v <= semana) fechas.push({ proyecto: p.id, hecho: h.id, vence: h.vence });
      }
      // lo que dejaste a medias: los huecos del tiempo, los sueltos y las obras empezadas
      if (V && V.huecos) {
        const hu = V.huecos(p, { hoy: iso(t) });
        const tiempo = hu.filter(a => a.tipo === 'hueco');
        if (tiempo.length) aMedias.push({ proyecto: p.id, que: 'hueco', ids: [...new Set(tiempo.flatMap(a => [a.desde, a.hasta]))] });
        const sueltos = hu.filter(a => a.tipo === 'suelto');
        if (sueltos.length) aMedias.push({ proyecto: p.id, que: 'suelto', ids: sueltos.map(a => a.id) });
      }
      const empezadas = lista(p.obras).filter(o => {
        if (!o || o.publicada) return false;
        if (o.tipo === 'lamina') {
          const sitios = lista(o.sitios);
          const vacio = s => !s.pieza && !s.hecho && !String(s.texto || '').trim();
          if (!sitios.length || sitios.some(vacio)) return true;
          if (!L) return false;
          // a medias también si algo de lo que pusiste está sin comprobar o ya no está donde lo pusiste (el aviso de Carvajal)
          const c = L.compruebaLamina(p, o, { hoy: iso(t) });
          return !c.ok || c.avisos.some(a => a.tipo === 'sin comprobar' || a.tipo === 'equipo');
        }
        return !lista(o.apartados).length || lista(o.apartados).some(a => !lista(a && a.parrafos).length);
      });
      if (empezadas.length) aMedias.push({ proyecto: p.id, que: 'obra', ids: empezadas.map(o => o.id) });
      // repaso, solo en estudio: el día 1, 3, 7, 16 y 35 desde que el hecho entró (o la fecha que dejó el último repaso)
      if (p.modo === 'estudiar') {
        const toca = hechos.filter(h => {
          if (!vivo(h)) return false;
          const r = p.repaso && p.repaso[h.id];
          if (r && r.proximo) return diaUTC(r.proximo) <= t;
          const c = diaUTC(h.creado);
          return isFinite(c) && INTERVALOS.includes(Math.round((t - c) / DIA));
        }).map(h => h.id);
        if (toca.length) repaso.push({ proyecto: p.id, hechos: toca });
      }
      if (p.para && diaUTC(p.para) < t) cerrar.push(p.id);
      // «hoy», en los planes: lo que toca hoy en cada lámina de días, por horas (05-PRODUCTO § 2.6)
      lista(p.obras).forEach(o => {
        if (!o || o.tipo !== 'lamina' || (o.forma || (o.fondo && o.fondo.tipo)) !== 'dias') return;
        const hoySitios = lista(o.sitios).filter(s => s && s.dia === iso(t)).sort((a, b) => orden(a.hora) - orden(b.hora)).map(s => s.id);
        if (hoySitios.length) hoyToca.push({ proyecto: p.id, obra: o.id, sitios: hoySitios });
      });
    }
    const entre = R && typeof R.entre === 'function' ? R.entre(ps) : [];
    return { cambios, fechas: fechas.sort((a, b) => a.vence.localeCompare(b.vence)), aMedias, repaso, entre, cerrar, hoy: hoyToca };
  }

  // lo que vence hoy (o venció y no se ha vuelto a mirar), una vez por huella: el cron lo comprueba y reparte el resultado
  function vencen(proyectos, hoy) {
    const t = hoyDe(hoy), por = new Map();
    for (const p of lista(proyectos)) {
      if (!p || p.borrado || p.cerrado) continue;
      for (const h of lista(p.hechos)) {
        if (!vivo(h) || !h.vence) continue;
        const v = diaUTC(h.vence), c = diaUTC(h.comprobado);
        if (!(v <= t) || (isFinite(c) && c >= v)) continue;
        const k = huella(h);
        if (!por.has(k)) por.set(k, { huella: k, hecho: h, proyectos: [] });
        const e = por.get(k);
        if (!e.proyectos.includes(p.id)) e.proyectos.push(p.id);
      }
    }
    return [...por.values()].sort((a, b) => String(a.hecho.vence).localeCompare(String(b.hecho.vence)));
  }

  const api = { diario, vencen, huella, INTERVALOS };
  if (enNode) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).diario = api;
})(typeof window !== 'undefined' ? window : globalThis);
