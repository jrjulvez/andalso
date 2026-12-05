// and also · MOTOR · láminas: lo que construyes poniendo piezas sobre un fondo (tu once, tu plan, tu mapa). Contrato del núcleo, § 2.5 y § 3.7.
// Sin IA ni red. La lámina la hace la persona; el motor solo comprueba que lo que pone se sostiene.
//   compruebaLamina(proyecto, obra, o) → { ok, problemas: [{ tipo, donde, texto, sitio, hechos }], avisos: [...], cuando }
//   lamina(proyecto, idObra, o)        → { obra, fondo, sitios, bandeja, dias, cuenta, comprobacion, hoy }: lo que se pinta
//      cada sitio: el sitio tal cual + { nombre, pieza, hecho, hechos, estado, problemas, avisos, franja, ahora, comprobado }
//      estado: 'tuyo' | 'vacio' | 'problema' | 'sin comprobar' | 'aviso' | 'ok' (en ese orden de prioridad)
//   aplica(obra, op)                   → obra nueva con el cambio (op: { tipo: 'poner' | 'mover', sitio } | { tipo: 'quitar', id })
// Reglas de la guarda (§ 3.7, no se negocian):
//   1. cada sitio con pieza o hecho se apoya en hechos que existen y no están superados; si no, es un problema.
//      Una pieza sin ningún hecho, o un texto que habla del mundo sin pieza ni hecho, es «sin comprobar» (aviso, en gris).
//   2. si un hecho del sitio `cambia` y su `comprobado` tiene más de 30 días o está vacío: aviso «sin comprobar».
//   3. en el campo, si el fondo tiene `equipo` y la pieza tiene `ahora.en` distinto: aviso, con el hecho que lo dice (lo de Carvajal).
//      Si la pieza trae `ahora.dice` («el Madrid conserva una opción de recompra»), el aviso usa esas palabras.
//      Aviso y no problema: un once soñado puede llevar a quien todavía no está (Nico Paz).
//   4. en los días, un sitio fuera de `horario.desde`–`horario.hasta` o en un día de `horario.no` es un problema
//      («El 25 no hay pases»); dos sitios que se pisan en hora el mismo día, un aviso. Además, avisos: fuera de las
//      horas de `horario.horas`, un día fuera del plan (`fondo.desde`–`fondo.hasta`) y un hecho en disputa.
// Campos que añade el motor de láminas (no rompen el contrato): sitio.puesto (en el campo: «MP», «LD»…),
// horario.dice («no hay pases de Cortylandia»: cómo se dice el día de `no`) y horario.hecho (los hechos del horario).
// Coordenadas del campo: x de 0 (banda izquierda) a 100 (derecha), y de 0 (la portería rival, arriba) a 100 (la propia).
//   5. lo que lleva `tuyo: true` no se comprueba.
// o: { hoy: 'AAAA-MM-DD' | ISO, dias: 30 (caducidad de lo que cambia), duracion: 60 (minutos, si un sitio solo trae la hora de empezar) }
// Funciona en el navegador (window.andalsoMotor.laminas) y en Node (require).
(function (raiz) {
  const DIA = 864e5;
  const lista = x => (Array.isArray(x) ? x : []);
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
  const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'];
  const SEMANA = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  const NB = ' ';
  const duro = s => String(s == null ? '' : s).replace(/(\d)\s?(%|€)/g, '$1' + NB + '$2');

  // ---- fechas y horas ----
  const diaUTC = f => { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(f || '')); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN; };
  const hoyDe = o => { const t = o && o.hoy ? diaUTC(o.hoy) : NaN; if (isFinite(t)) return t; const d = new Date(); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); };
  const iso = t => new Date(t).toISOString().slice(0, 10);
  const fDia = f => { const t = diaUTC(f); if (!isFinite(t)) return String(f || ''); const d = new Date(t); return `${d.getUTCDate()} ${MES[d.getUTCMonth()]}`; };
  const fDiaLargo = f => { const t = diaUTC(f); if (!isFinite(t)) return String(f || ''); const d = new Date(t); return `${d.getUTCDate()} ${MES[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
  // franjas del día: lo que no tiene hora exacta va en una de tres
  // (las claves van sin tilde porque `norm` las quita; FRANJA_NOMBRE da el nombre con su tilde)
  const FRANJAS = { manana: [8 * 60, 14 * 60], tarde: [14 * 60, 20 * 60], noche: [20 * 60, 24 * 60] };
  const FRANJA_NOMBRE = { manana: 'mañana', tarde: 'tarde', noche: 'noche' };
  const aMin = h => { const m = /^(\d{1,2})[:.h](\d{2})$/.exec(String(h || '').trim()); return m && +m[1] < 25 && +m[2] < 60 ? +m[1] * 60 + +m[2] : null; };
  // hora: 'HH:MM', 'HH:MM-HH:MM' (también con «–») o una franja; devuelve [ini, fin] en minutos y si es franja
  function intervalo(hora, dur) {
    const h = norm(hora);
    if (!h) return null;
    if (FRANJAS[h]) return { ini: FRANJAS[h][0], fin: FRANJAS[h][1], franja: true };
    const p = h.split(/\s*[-–]\s*/);
    const a = aMin(p[0]); if (a === null) return null;
    const b = p[1] ? aMin(p[1]) : null;
    return { ini: a, fin: b !== null && b > a ? b : a + (dur || 60), franja: false };
  }
  const franja = hora => { const h = norm(hora); if (FRANJAS[h]) return FRANJA_NOMBRE[h]; const m = aMin(h.split(/\s*[-–]\s*/)[0]); if (m === null) return ''; return m < 14 * 60 ? 'mañana' : m < 20 * 60 ? 'tarde' : 'noche'; };

  // nombre corto de un hecho (el del motor si lo trae; si no, el arranque del enunciado), como en las vistas
  function corto(h) {
    if (!h) return '';
    if (h.corto) return duro(h.corto);
    let s = String(h.enunciado || '').trim();
    const m = s.match(/^(.{18,}?)(?:,\s|;\s|:\s|\s\(|\s—\s|\ssegún\s)/);
    if (m) s = m[1];
    const p = s.split(/\s+/);
    if (p.length > 11) s = p.slice(0, 10).join(' ') + '…';
    return duro(s.replace(/[.\s]+$/, ''));
  }
  const nombrePieza = p => (p ? p.corto || p.nombre || '' : '');
  // los hechos que dicen el horario de una pieza: los que trae `horario.hecho`, o si no, los suyos
  const horarioHechos = p => { const h = p && p.horario ? [].concat(p.horario.hecho || []) : []; return h.length ? h : lista(p && p.hechos); };
  const conArticulo = eq => (/^(el|la|los|las)\s/i.test(eq) ? eq : 'el ' + eq);

  // contenido de un sitio: si no lleva pieza, hecho ni texto, es un hueco (un puesto vacío, un día sin nada)
  const vacio = s => !s.pieza && !s.hecho && !String(s.texto || '').trim();
  const nombreSitio = (s, H, Z) => (s.pieza && Z.get(s.pieza) ? nombrePieza(Z.get(s.pieza)) : s.hecho && H.get(s.hecho) ? corto(H.get(s.hecho)) : String(s.texto || '').trim());
  const formaDe = obra => (obra && (obra.forma || (obra.fondo && obra.fondo.tipo))) || '';
  function dondeDe(s, obra, H, Z) {
    const nom = nombreSitio(s, H, Z);
    if (formaDe(obra) === 'dias') return [s.dia ? fDia(s.dia) : '', s.hora || '', nom].filter(Boolean).join(' · ');
    return [s.puesto || '', nom].filter(Boolean).join(' · ');
  }
  // el hecho más nuevo que actualiza a uno superado, si lo hay
  const nuevoDe = (proyecto, id) => { const r = lista(proyecto && proyecto.relaciones).find(x => x && x.tipo === 'actualiza' && x.a === id); return r ? r.de : ''; };

  function compruebaLamina(proyecto, obra, o) {
    o = o || {};
    const hoy = hoyDe(o), caduca = (o.dias || 30) * DIA;
    const H = new Map(lista(proyecto && proyecto.hechos).map(h => [h.id, h]));
    const Z = new Map(lista(proyecto && proyecto.piezas).map(p => [p.id, p]));
    const problemas = [], avisos = [];
    if (!obra) return { ok: false, problemas: [{ tipo: 'vacia', donde: '', texto: 'No hay lámina que comprobar.', sitio: '', hechos: [] }], avisos, cuando: new Date(hoy).toISOString() };
    const forma = formaDe(obra), fondo = obra.fondo || {};
    const mal = (s, tipo, texto, hechos) => problemas.push({ tipo, donde: dondeDe(s, obra, H, Z), texto, sitio: s.id, hechos: hechos || [] });
    const ojo = (s, tipo, texto, hechos) => avisos.push({ tipo, donde: dondeDe(s, obra, H, Z), texto, sitio: s.id, hechos: hechos || [] });

    const sitios = lista(obra.sitios).filter(Boolean);
    for (const s of sitios) {
      if (s.tuyo) continue; // regla 5: lo tuyo no se comprueba
      if (vacio(s)) continue; // un hueco no afirma nada
      const nom = nombreSitio(s, H, Z) || 'esta pieza';
      const apoyos = [];
      // regla 1: el hecho del sitio existe y está vivo
      if (s.hecho) {
        const h = H.get(s.hecho);
        if (!h) mal(s, 'hecho', 'El hecho de esta pieza ya no está en el proyecto.', [s.hecho]);
        else if (h.estado === 'superado') { const n = nuevoDe(proyecto, h.id); mal(s, 'superado', `«${corto(h)}» está superado${n && H.get(n) ? `: ahora vale «${corto(H.get(n))}»` : ''}.`, n ? [h.id, n] : [h.id]); }
        else apoyos.push(h);
      }
      // regla 1: la pieza existe y se apoya en hechos vivos; sin hechos, queda sin comprobar
      let p = null;
      if (s.pieza) {
        p = Z.get(s.pieza);
        if (!p) mal(s, 'pieza', 'Esta pieza ya no está en el proyecto.', []);
        else {
          const ids = lista(p.hechos).concat(p.ahora && p.ahora.hecho ? [p.ahora.hecho] : [], p.horario ? [].concat(p.horario.hecho || []) : []);
          const unicos = [...new Set(ids)];
          if (!unicos.length) ojo(s, 'sin comprobar', `De «${nom}» no tienes ningún hecho: compruébalo.`, []);
          else {
            const vivos = unicos.map(id => H.get(id)).filter(h => h && h.estado !== 'superado');
            const faltan = unicos.filter(id => !H.get(id));
            if (faltan.length) mal(s, 'hecho', `«${nom}» se apoya en ${faltan.length > 1 ? `${faltan.length} hechos que ya no están` : 'un hecho que ya no está'} en el proyecto.`, faltan);
            if (!vivos.length && !faltan.length) mal(s, 'superado', `Todo lo que se sabía de «${nom}» está superado.`, unicos);
            apoyos.push(...vivos);
          }
        }
      }
      // un texto que habla del mundo, sin pieza ni hecho: nada lo respalda
      if (!s.pieza && !s.hecho) ojo(s, 'sin comprobar', `De «${nom}» no tienes ningún hecho: compruébalo.`, []);

      // regla 2: lo que cambia caduca a los 30 días sin mirarlo
      const vistos = new Set();
      for (const h of apoyos) {
        if (vistos.has(h.id) || !h.cambia) continue;
        vistos.add(h.id);
        const c = diaUTC(h.comprobado);
        if (!isFinite(c)) ojo(s, 'sin comprobar', `«${corto(h)}» cambia con el tiempo y no consta cuándo se miró: compruébalo.`, [h.id]);
        else if (hoy - c > caduca) ojo(s, 'sin comprobar', `«${corto(h)}» cambia con el tiempo y se miró hace ${Math.round((hoy - c) / DIA)} días: compruébalo.`, [h.id]);
      }

      // regla 3: en el campo, la pieza juega hoy en otro equipo
      if (forma === 'campo' && p && fondo.equipo && p.ahora && p.ahora.en && norm(p.ahora.en) !== norm(fondo.equipo)) {
        const h = p.ahora.hecho && H.get(p.ahora.hecho);
        const desde = p.ahora.desde ? ` desde el ${fDiaLargo(p.ahora.desde)}` : '';
        const cuando = h && /^\d{4}-\d{2}-\d{2}/.test(h.fecha || '') ? `, ${fDiaLargo(h.fecha)}` : '';
        // con `ahora.dice` («el Madrid conserva una opción de recompra»), el aviso lo dice con las palabras del hecho
        const dice = p.ahora.dice && h ? `; ${p.ahora.dice} (${h.estado || 'sin estado'}${cuando})` : `, no en ${conArticulo(fondo.equipo)}${h ? ` (lo dice «${corto(h)}», ${h.estado || 'sin estado'}${cuando})` : ''}`;
        ojo(s, 'equipo', `${nom} juega hoy en ${conArticulo(p.ahora.en)}${desde}${dice}.${h ? '' : ' Ningún hecho del proyecto lo dice: compruébalo.'}`, h ? [h.id] : []);
      }

      // lo que está en disputa se pinta, pero con su aviso: hay fuentes que dicen otra cosa
      const disputa = apoyos.filter(h => h.estado === 'en disputa');
      if (disputa.length) ojo(s, 'en disputa', `Lo de «${corto(disputa[0])}» está en disputa: las fuentes no coinciden.`, disputa.map(h => h.id));

      // regla 4: en los días, el horario de la pieza
      if (forma === 'dias' && s.dia) {
        if ((fondo.desde && s.dia < fondo.desde) || (fondo.hasta && s.dia > fondo.hasta)) ojo(s, 'fuera', `El ${fDia(s.dia)} queda fuera del plan (del ${fDia(fondo.desde)} al ${fDia(fondo.hasta)}).`, []);
      }
      if (forma === 'dias' && p && p.horario && s.dia) {
        const hr = p.horario, d = s.dia, hs = horarioHechos(p);
        const dd = new Date(diaUTC(d)).getUTCDate();
        if (hr.desde && d < hr.desde) mal(s, 'horario', `«${nom}» empieza el ${fDiaLargo(hr.desde)}: el ${dd} todavía no está.`, hs);
        if (hr.hasta && d > hr.hasta) mal(s, 'horario', `«${nom}» acaba el ${fDiaLargo(hr.hasta)}: el ${dd} ya no está.`, hs);
        if (lista(hr.no).includes(d)) mal(s, 'horario', hr.dice ? `El ${dd} ${hr.dice}.` : `El ${dd} no abre «${nom}».`, hs);
        // las horas: un aviso, porque el horario de un día suelto puede cambiar
        const hh = lista(hr.horas), ini = aMin(hh[0]), fin = aMin(hh[1]), iv = intervalo(s.hora, o.duracion);
        if (iv && (ini !== null || fin !== null)) {
          const antes = ini !== null && iv.fin <= ini, despues = fin !== null && iv.ini >= fin;
          if (antes || despues) {
            const cuando = iv.franja ? `por la ${franja(s.hora)}` : `a las ${s.hora}`;
            ojo(s, 'hora', `«${nom}» es ${ini !== null && fin !== null ? `de ${hh[0]} a ${hh[1]}` : ini !== null ? `desde las ${hh[0]}` : `hasta las ${hh[1]}`}: ${cuando} no hay.`, hs);
          }
        }
      }
    }

    // regla 4: dos sitios que se pisan en hora el mismo día (una franja contra otra franja no se pisa: es la misma tarde)
    if (forma === 'dias') {
      const porDia = {};
      sitios.forEach(s => { if (!s.tuyo && !vacio(s) && s.dia && intervalo(s.hora, o.duracion)) (porDia[s.dia] = porDia[s.dia] || []).push(s); });
      Object.keys(porDia).sort().forEach(d => {
        const l = porDia[d];
        for (let i = 0; i < l.length; i++) for (let j = i + 1; j < l.length; j++) {
          const a = intervalo(l[i].hora, o.duracion), b = intervalo(l[j].hora, o.duracion);
          if (a.franja && b.franja) continue;
          if (a.ini < b.fin && b.ini < a.fin) {
            const dd = new Date(diaUTC(d)).getUTCDate(), fr = franja(a.franja ? l[i].hora : l[j].hora);
            avisos.push({ tipo: 'se pisan', donde: `${fDia(d)} · ${fr}`, texto: `El ${dd} por la ${fr === 'mañana' ? 'mañana' : fr === 'noche' ? 'noche' : 'tarde'} se pisan «${nombreSitio(l[i], H, Z)}» y «${nombreSitio(l[j], H, Z)}»: uno de los dos, otro día u otra hora.`, sitio: l[j].id, otro: l[i].id, hechos: [] });
          }
        }
      });
    }
    return { ok: problemas.length === 0, problemas, avisos, cuando: new Date(hoy).toISOString() };
  }

  // lo que se pinta: cada sitio con su pieza, sus hechos, su estado y sus avisos
  function lamina(proyecto, idObra, o) {
    const obra = lista(proyecto && proyecto.obras).find(x => x && x.id === idObra);
    if (!obra) return null;
    const H = new Map(lista(proyecto.hechos).map(h => [h.id, h]));
    const Z = new Map(lista(proyecto.piezas).map(p => [p.id, p]));
    const comp = compruebaLamina(proyecto, obra, o);
    const forma = formaDe(obra), fondo = Object.assign({ tipo: forma }, obra.fondo || {});
    const de = (arr, id) => arr.filter(x => x.sitio === id || x.otro === id);
    const sitios = lista(obra.sitios).filter(Boolean).map(s => {
      const pieza = s.pieza ? Z.get(s.pieza) || null : null;
      const hecho = s.hecho ? H.get(s.hecho) || null : null;
      const ids = [...new Set([].concat(hecho ? [hecho.id] : [], pieza ? lista(pieza.hechos) : [], pieza && pieza.ahora && pieza.ahora.hecho ? [pieza.ahora.hecho] : [], pieza && pieza.horario ? [].concat(pieza.horario.hecho || []) : []))];
      const hechos = ids.map(id => H.get(id)).filter(Boolean);
      const problemas = de(comp.problemas, s.id), avisos = de(comp.avisos, s.id);
      const sinComprobar = avisos.some(a => a.tipo === 'sin comprobar');
      const estado = s.tuyo ? 'tuyo' : vacio(s) ? 'vacio' : problemas.length ? 'problema' : sinComprobar ? 'sin comprobar' : avisos.length ? 'aviso' : 'ok';
      const fechas = hechos.filter(h => h.estado !== 'superado' && h.comprobado).map(h => String(h.comprobado).slice(0, 10)).sort();
      return Object.assign({}, s, {
        nombre: nombreSitio(s, H, Z), pieza, hecho, hechos, estado, problemas, avisos,
        franja: s.hora ? franja(s.hora) : '', ahora: pieza && pieza.ahora ? pieza.ahora : null,
        comprobado: fechas.length ? fechas[0] : '' // el más antiguo: lo que menos se ha mirado
      });
    });
    // la bandeja: las piezas del proyecto que se pueden poner (en el campo, las que aún no están; en los días, todas, porque se repiten)
    const puestas = {};
    sitios.forEach(s => { if (s.pieza) puestas[s.pieza.id] = (puestas[s.pieza.id] || 0) + 1; });
    const sirve = p => forma === 'campo' ? p.tipo === 'persona publica' : forma === 'mapa' ? !!p.lugar : !['equipo', 'organismo', 'persona publica'].includes(p.tipo);
    const bandeja = lista(proyecto.piezas).filter(p => p && sirve(p) && (forma !== 'campo' || !puestas[p.id])).map(p => ({ id: p.id, nombre: nombrePieza(p), tipo: p.tipo, puesta: puestas[p.id] || 0, origen: p.origen || 'motor', hechos: lista(p.hechos).length }));
    // los días del plan, para pintar la rejilla
    const dias = [];
    if (forma === 'dias' && fondo.desde && fondo.hasta) {
      for (let t = diaUTC(fondo.desde), fin = diaUTC(fondo.hasta), n = 0; t <= fin && n < 400; t += DIA, n++) { const d = new Date(t); dias.push({ dia: iso(t), num: d.getUTCDate(), semana: SEMANA[d.getUTCDay()], dow: (d.getUTCDay() + 6) % 7, mes: MES[d.getUTCMonth()] }); }
    }
    const cuenta = {
      sitios: sitios.length, llenos: sitios.filter(s => s.estado !== 'vacio').length,
      tuyos: sitios.filter(s => s.estado === 'tuyo').length,
      problemas: comp.problemas.length, avisos: comp.avisos.length,
      sinComprobar: sitios.filter(s => s.estado === 'sin comprobar').length,
      delMundo: sitios.filter(s => !s.tuyo && !vacio(s)).length
    };
    return { obra: { id: obra.id, tipo: obra.tipo, forma, titular: obra.titular || '' }, fondo, sitios, bandeja, dias, cuenta, comprobacion: comp, hoy: iso(hoyDe(o)) };
  }

  // aplicar un cambio a la obra, sin mutarla: lo que hace la app al recibir alPoner, alMover o alQuitar
  function aplica(obra, op) {
    const sitios = lista(obra && obra.sitios).slice();
    if (op && (op.tipo === 'poner' || op.tipo === 'mover') && op.sitio) {
      const s = Object.assign({}, op.sitio);
      if (!s.id) s.id = nuevoId(obra);
      const i = sitios.findIndex(x => x && x.id === s.id);
      if (i >= 0) sitios[i] = op.tipo === 'mover' ? Object.assign({}, sitios[i], s) : s; else sitios.push(s);
    } else if (op && op.tipo === 'quitar') {
      const i = sitios.findIndex(x => x && x.id === op.id);
      if (i >= 0) sitios.splice(i, 1);
    }
    return Object.assign({}, obra, { sitios, actualizado: new Date().toISOString() });
  }
  const nuevoId = obra => 'S' + (lista(obra && obra.sitios).reduce((m, s) => Math.max(m, +(String(s && s.id || '').match(/^S(\d+)$/) || [0, 0])[1]), 0) + 1);

  const api = { compruebaLamina, lamina, aplica, nuevoId, franja, intervalo, corto, FRANJAS: Object.values(FRANJA_NOMBRE), fDia, fDiaLargo };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).laminas = api;
})(typeof window !== 'undefined' ? window : globalThis);
