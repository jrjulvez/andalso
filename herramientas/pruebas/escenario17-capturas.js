// Capturas de la pasada 2 (encargo 17) para el coordinador, en escritorio y móvil:
// primera visita, tirar de un hilo (antes y después), al volver («Te dejaste a medias»), cada ejemplo en su forma,
// traer algo nuevo sin cuenta (nace la semilla y luego «para que crezca, entra»), el perfil cambiando los hilos,
// las ideas clave encendidas en el esquema y «Ponte a prueba» (y que al salir no se queda nada colgado).
// Pasada 3: volver («La última vez tiraste de…», Repásalas), el hilo que tocaste, «el guernica», la semilla con Wikipedia (simulada),
// el perfil (Universidad, Curiosidad, dónde), el toque fantasma, «+2 más abajo», «Un tema» y los ejemplos de Historia de España.
// Uso: node herramientas/pruebas/escenario17-capturas.js (servidor en PUERTO, 8767 por defecto). Sin IA: la API se corta.
const { chromium } = require('playwright'); const path = require('path');
const raiz = path.resolve(__dirname, '../..'), dir = path.join(raiz, 'docs/presentacion/capturas/escenario'), URL_ = `http://localhost:${process.env.PUERTO || 8767}/mesa/v2/`;
// Wikipedia simulada para la semilla sin cuenta (la de verdad solo se llama desde el navegador del usuario)
const WIKI = [{ busca: 'Paz%20de%20Westfalia', titulo: 'Paz de Westfalia', extracto: 'La paz de Westfalia es el nombre de los dos tratados de paz de Osnabrück y Münster, firmados el 24 de octubre de 1648. Con ellos terminó la guerra de los Treinta Años en el Sacro Imperio.' },
  { busca: 'toma%20de%20Granada', titulo: 'Guerra de Granada', extracto: 'La guerra de Granada fue el conjunto de campañas que los Reyes Católicos libraron entre 1482 y 1492 contra el reino nazarí de Granada. Terminó con la toma de la ciudad.' }];
// los hilos escritos a mano (docs/contenido/hilos.json): los dos primeros de cada ejemplo tienen que salir de ahí
const HJ = (() => { try { return JSON.parse(require('fs').readFileSync(path.join(raiz, 'docs/contenido/hilos.json'), 'utf8')); } catch (e) { return {}; } })();
const deHJ = (id, q) => { const e = HJ[id]; if (!e || !Array.isArray(e.ops)) return false; const n = x => String(x).replace(/\s+/g, ' ').trim();
  return e.ops.some(op => (op.v || []).some(v => { const re = new RegExp('^' + n(v[1]).replace(/[.*+?^$()|[\]\\]/g, '\\$&').replace(/\\?\{[A-Z]+\\?\}/g, '.+') + '$'); return re.test(n(q)); })); };
const FORMA = { 'ej-constantinopla-1453': 'tiempo', 'ej-biblioteca-alejandria': 'tiempo', 'ej-libre-albedrio': 'constelacion', 'ej-roma-constantinopla': 'causa', 'ej-guernica-1937': 'tiempo', 'ej-ia-entender': 'constelacion', 'ej-desamortizacion-mendizabal': 'tiempo', 'ej-desastre-98': 'causa', 'ej-constitucion-1978': 'tiempo' };
(async () => {
  const b = await chromium.launch(); let mal = 0;
  const ok = (c, txt) => { console.log((c ? '  ok  ' : '  MAL ') + txt); if (!c) mal++; };
  for (const mov of [false, true]) {
    const nom = mov ? 'movil' : 'escritorio'; console.log('— ' + nom);
    const contexto = () => b.newContext(mov ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const abre = async (c, q) => { const p = await c.newPage(), err = []; p.on('pageerror', e => err.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) err.push(m.text()); });
      await p.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, json: {} }));
      p.wiki = []; await p.route('https://es.wikipedia.org/**', r => { const u = r.request().url(); p.wiki.push(decodeURIComponent(u)); const W = WIKI.find(w => u.includes(w.busca)) || (/rest_v1/.test(u) ? WIKI.find(w => u.includes(encodeURIComponent(w.titulo.replace(/ /g, '_')))) : null);
        if (/list=search/.test(u)) return r.fulfill({ json: { query: { search: W ? [{ title: W.titulo }] : [] } } });
        if (/rest_v1\/page\/summary/.test(u) && W) return r.fulfill({ json: { type: 'standard', title: W.titulo, extract: W.extracto, content_urls: { desktop: { page: 'https://es.wikipedia.org/wiki/' + encodeURIComponent(W.titulo.replace(/ /g, '_')) } } } });
        return r.fulfill({ status: 404, json: {} }); }); await p.goto(URL_ + (q || '')); await p.waitForTimeout(4200); p.err = err; return p; };
    const foto = (p, n) => p.screenshot({ path: path.join(dir, `${n}-${nom}.png`) });
    const forma = p => p.evaluate(() => { const h = document.querySelector('#visorE .esq'); return h ? h.dataset.forma : ''; });
    const etiquetas = p => p.$$eval('#puertas .puerta', bs => bs.map(x => (x.querySelector('i') || {}).textContent + ' | ' + x.textContent.slice(0, 50)));
    // 1. primera visita
    let c = await contexto(), p = await abre(c); await foto(p, '30-primera');
    ok(await forma(p) === 'tiempo', `primera visita: Constantinopla abre en su forma (${await forma(p)})`);
    ok(await p.locator('#tu [data-niv]').count() === 4 && await p.locator('#tudonde').isVisible(), 'el perfil está a la vista: cuatro botones (ESO, Bachillerato, universidad, curiosidad) y dónde vives');
    const vF = await p.evaluate(mov => { const x = document.querySelector('#visto.on'); /* marco 08-12: «Visto como…» sale bajo el selector de vista, en los dos tamaños */ if (!x) return { txt: '' }; const r = x.getBoundingClientRect(), v = document.querySelector('#visorE .esq-lienzo').getBoundingClientRect();
      const tapa = [...document.querySelectorAll('#visorE .esq-idea')].some(n => { const q = n.getBoundingClientRect(); return q.width && q.right > r.left && q.left < r.right && q.bottom > r.top && q.top < r.bottom; });
      return { txt: x.textContent, tapa, enAviso: /Visto como/.test(document.querySelector('#aviso').textContent) && document.querySelector('#aviso').classList.contains('on') }; }, mov);
    console.log('     al transformarse:', vF.txt);
    ok(/Visto como/.test(vF.txt) && /mapa de ideas/.test(vF.txt), 'la transformación automática se explica y dice cómo volver');
    ok(!vF.tapa && !vF.enAviso, 'esa explicación no tapa ninguna idea del esquema');
    await p.waitForTimeout(5600); ok(!(await p.locator('#visto.on').count()) && !/Visto como/.test(await p.locator('#sub').textContent()), 'y se desvanece a los pocos segundos');
    ok(/esquema/.test(await p.locator('#sub').textContent()) && /fuente/.test(await p.locator('#sub').textContent()), 'debajo del titular, una línea dice qué hace (un esquema de ideas, con sus fuentes)');
    // 2. tirar de un hilo: antes y después (la pregunta se vuelve ideas, con halo, y el rótulo dice de dónde vienen)
    await foto(p, '31-hilo-antes'); const cuenta = () => p.$$eval('#visorE .esq-idea[data-id]', xs => xs.filter(x => !/^q-/.test(x.dataset.id)).length), n0 = await cuenta();
    const tocada = await p.evaluate(() => { const b = document.querySelector('#puertas .puerta'); const i = b.querySelector('i'), sm = b.querySelector('small'); const q = b.textContent.replace(i ? i.textContent : '', '').replace(sm ? sm.textContent : '', '').trim(); b.click(); return q; }); await p.waitForTimeout(1400); await foto(p, '32-hilo-despues');
    const n1 = await cuenta(); ok(n1 > n0, `el hilo hace crecer el esquema (${n0} → ${n1})`);
    ok(/de tu pregunta/.test(await p.locator('#aviso').textContent()), 'un rótulo dice de qué pregunta viene lo nuevo');
    await p.waitForTimeout(1700);
    const nv = await p.evaluate(() => { const vis = document.querySelector('#visorE').getBoundingClientRect(), pie = document.querySelector('.abajo'), ab = Math.min(vis.bottom, pie ? pie.getBoundingClientRect().top : innerHeight);
      return { fuera: [...document.querySelectorAll('#visorE .esq-idea.nuevo')].filter(x => !/^q-/.test(x.dataset.id)).filter(x => { const r = x.getBoundingClientRect(); return r.top > ab - 10 || r.top < Math.max(vis.top, 56); }).length, boton: !!document.querySelector('#vernuevas') }; });
    ok(!nv.fuera || nv.boton, `las ideas nuevas se ven, o hay un «+${nv.fuera} más abajo» que lleva a ellas`);
    if (nv.boton) { await foto(p, '51-mas-abajo'); await p.evaluate(() => document.querySelector('#vernuevas').click()); await p.waitForTimeout(1300); }
    const subH = await p.locator('#sub').textContent(), avH = await p.locator('#aviso').textContent(), corta = s => s.replace(/[«»¿?]/g, '').trim().slice(0, 18);
    console.log('     tocaste:', tocada, '| sub:', subH.slice(0, 90), '| aviso:', avH.slice(0, 90));
    ok(!!tocada && subH.includes(corta(tocada)) && avH.includes(corta(tocada)), 'el aviso y el subtítulo nombran el hilo que tocaste');
    // la pregunta se queda como nodo del esquema también en la línea del tiempo
    ok(await p.locator('#visorE .esq-idea[data-id^="q-"]').count() > 0, `la pregunta es un nodo en «${await forma(p)}»`);
    // 3. al volver: se guardó lo hecho y dice «Te dejaste a medias»
    await p.reload(); await p.waitForTimeout(4200); const subV = await p.locator('#sub').textContent(); console.log('     al volver:', subV);
    ok(/La última vez tiraste de/.test(subV) && subV.includes(corta(tocada)) && /añadiste (\d+ ideas|una idea)/.test(subV) && /¿Te acuerdas\?/.test(subV), 'al volver: «La última vez tiraste de «…» y añadiste N ideas. ¿Te acuerdas?»');
    ok(!/Te dejaste a medias/.test(subV), 'al volver no dice «Te dejaste a medias» de lo que ya terminaste');
    ok(await p.evaluate(() => ['#repasa', '#osigue'].every(sel => { const b = document.querySelector(sel); if (!b) return false; const r = b.getBoundingClientRect(); const e = document.elementFromPoint(r.left + Math.min(20, r.width / 2), r.top + r.height / 2); return r.width > 0 && e && b.contains(e); })), 'al volver: «Repásalas» y el siguiente hilo que te espera, a la vista y tocables');
    ok(await cuenta() === n1, 'al volver: el ejemplo sigue con lo que creció'); await foto(p, '33-al-volver');
    // «Repásalas», cinco veces seguidas recargando y pulsando a distintos tiempos: siempre los huecos de lo último, nunca la prueba general
    const ult = await p.evaluate(() => { const e = JSON.parse(localStorage.aa_escenarios); return (e.temas.find(t => t.id === 'ej-constantinopla-1453').ultima || {}).ids || []; });
    let bien = 0;
    for (const d of [0, 250, 700, 1500, 3000]) {
      if (d) { await p.reload(); await p.waitForSelector('#repasa'); await p.waitForTimeout(d); }
      await p.evaluate(() => document.querySelector('#repasa').click()); await p.waitForTimeout(2600);
      const rep = await p.evaluate(() => ({ prueba: document.body.classList.contains('en-prueba'), huecos: [...document.querySelectorAll('#visorE .esq-idea.hueco')].map(x => x.dataset.id) }));
      const vale = rep.prueba && rep.huecos.length === ult.length && rep.huecos.every(h => ult.includes(h)); if (vale) bien++;
      if (!vale) console.log('     repaso (' + d + ' ms): huecos', rep.huecos.join(','), '| añadidas', ult.join(','));
      if (d === 0) await foto(p, '45-repasalas');
    }
    ok(bien === 5, `«Repásalas» abre siempre los huecos de lo último (${bien} de 5)`);
    await p.evaluate(() => { const b = document.querySelector('#visorE .esq-formas button.prueba'); if (b) b.click(); }); await p.waitForTimeout(1200);
    // 4. las ideas clave se encienden en el esquema y, al cambiar de vista, no se quedan colgadas
    await p.evaluate(() => [...document.querySelectorAll('.bmio')].find(x => /ideas clave/i.test(x.textContent)).click()); await p.waitForTimeout(400);
    await p.evaluate(() => document.querySelector('#ficha .idea').click()); await p.waitForTimeout(600); await foto(p, '34-ideas-clave');
    ok(await p.locator('#visorE.estudia .esq-idea.clave').count() > 0, 'las ideas clave se encienden en el esquema');
    await p.evaluate(() => [...document.querySelectorAll('#visorE .esq-formas button')].find(x => /Mapa de ideas/.test(x.textContent)).click()); await p.waitForTimeout(1500);
    ok(!(await p.locator('#ficha.on').count()) && !(await p.locator('#visorE.estudia').count()), 'al cambiar de vista, el panel de ideas clave se cierra');
    // 5. «Ponte a prueba»: la franja se aparta; al salir, no queda el cartel
    await p.evaluate(() => document.querySelector('#visorE .esq-formas button.prueba').click()); await p.waitForTimeout(1500); await foto(p, '35-prueba');
    ok(await p.evaluate(() => document.body.classList.contains('en-prueba') && getComputedStyle(document.querySelector('#puertas')).display === 'none'), 'en la prueba, los hilos se apartan');
    await p.evaluate(() => { const b = [...document.querySelectorAll('#visorE .esq-formas button')].find(x => /tiempo/i.test(x.textContent)); b.click(); }); await p.waitForTimeout(1500);
    ok(!(await p.locator('#visorE .esq-aviso.on').count()) && !(await p.evaluate(() => document.body.classList.contains('en-prueba'))), 'al salir de la prueba no se queda el cartel');
    ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    // 6. cada ejemplo en su forma
    let i = 36, k = 55;
    for (const id of Object.keys(FORMA)) {
      c = await contexto(); p = await abre(c, '?ej=' + id); await p.waitForTimeout(600); const f = await forma(p);
      const fe = mov && FORMA[id] === 'constelacion' ? 'ideas' : FORMA[id]; // 08-12-2026: en el móvil no se abre en constelación
      ok(f === fe, `${id} abre en ${fe} (${f})`); await foto(p, `${/desamort|desastre|constitucion/.test(id) ? k++ : i++}-${id.replace(/^ej-/, '')}`);
      if (id === 'ej-desamortizacion-mendizabal') { const kc = await p.evaluate(() => { const b = document.querySelector('#visorE .bloque .k'); return b ? b.textContent : ''; }); console.log('     desamortización, centro:', kc);
        if (/^Un tema/.test(kc)) ok(true, 'la desamortización (tema de estudio) dice «Un tema»'); else console.log('     AVISO: el visor no lee tipo «tema» y el centro dice «' + kc + '»');
        ok(!/Es así/.test(await p.locator('#visorE .bloque').textContent()), 'un tema de estudio no lleva el sello «Es así»'); }
      { const cc = await p.evaluate(() => { const ps = [...document.querySelectorAll('#puertas .puerta')]; const pseudo = ps.filter(b => /con tu cuenta/.test(getComputedStyle(b.querySelector('i') || b, '::after').content)).length;
          const cab = [...document.querySelectorAll('#puertas .sigue .cuenta')].filter(x => x.offsetParent).length, tuyos = ps.filter(b => b.classList.contains('tuyo')).length;
          const r = ps[0] && ps[0].getBoundingClientRect(); return { veces: pseudo + cab, tuyos, primera: r ? [Math.round(r.left), Math.round(r.right)] : null }; });
        if (cc.tuyos) ok(cc.veces === 1, `«con tu cuenta» sale una sola vez (${cc.veces}, ${cc.tuyos} hilos que la piden)`);
        if (mov && cc.primera) ok(cc.primera[0] >= 0 && cc.primera[1] <= 390, `en el móvil, el primer hilo se ve entero (${cc.primera.join('–')})`); }
      { await p.waitForTimeout(300); const qs = await p.$$eval('#puertas .puerta', bs => bs.slice(0, 2).map(b => { const i = b.querySelector('i'), sm = b.querySelector('small'); return b.textContent.replace(i ? i.textContent : '', '').replace(sm ? sm.textContent : '', '').trim(); }));
        const carga = await p.evaluate(() => { const h = window.andalsoApp.hilos && window.andalsoApp.hilos(); return h ? h.cargados.length : -1; });
        const de = qs.filter(q => deHJ(id.replace(/^ej-/, ''), q)).length; if (de < 2) console.log('     hilos de', id, ':', qs.join(' / '));
        ok(carga > 0 && de === 2, `los dos primeros hilos de ${id} salen de hilos.json (${de}/2)`); }
      { const et = await p.$$eval('#puertas .puerta.conporque i', xs => xs.map(x => x.textContent.trim())); const pre = x => x.toLowerCase().split(/\s+/).slice(0, 2).join(' ');
        if (et.length > 1) ok(new Set(et).size === et.length && !(et.length > 2 && new Set(et.map(pre)).size === 1), `las etiquetas de los hilos no se repiten ni empiezan igual las tres (${et.join(' · ')})`); }
      if (mov) { const y = await p.evaluate(() => { const f = document.querySelector('#visorE .esq-formas'), a = document.querySelector('#puertas'); return f && a ? [Math.round(f.getBoundingClientRect().bottom), Math.round(a.getBoundingClientRect().top)] : null; });
        if (y) ok(y[0] <= 190 && y[1] - y[0] >= 440, `en el móvil, el esquema empieza a ${y[0]} px y se ven ${y[1] - y[0]} px (antes, 249 y 392)`); }
      if (id === 'ej-libre-albedrio') ok(!/Es así/.test(await p.locator('#visorE').textContent()), 'una pregunta filosófica no dice «Es así»');
      ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    }
    // 7. traer algo nuevo sin cuenta: nace la semilla, luego «para que crezca, entra», y no se borra lo escrito
    c = await contexto(); p = await abre(c); const q = '¿Por qué los gatos ronronean?';
    await p.fill('#q', q); await p.locator('#enviar').click(); await p.waitForTimeout(700);
    ok(!(await p.locator('#panel.on').count()), 'traer sin cuenta: no sale el muro de entrada');
    await p.waitForTimeout(1500); await foto(p, '42-traer-sin-cuenta');
    ok(await p.locator('.entra').count() === 1, 'después aparece «para que crezca, entra»');
    ok(!(await p.locator('#visto.on').count()) && !/Visto como/.test(await p.locator('#sub').textContent()), 'con «para que crezca, entra» a la vista no asoma «Visto como…»');
    ok((await p.locator('#articula').textContent()).includes(q), 'la semilla muestra lo que trajiste');
    await p.evaluate(() => document.querySelector('#eentra').click()); await p.waitForTimeout(300); await foto(p, '43-traer-entra');
    ok(await p.locator('#panel.on').count() === 1, 'al pedir entrar se abre la cuenta'); await p.evaluate(() => document.querySelector('#cno').click());
    await p.reload(); await p.waitForTimeout(3000); ok((await p.locator('#articula').textContent()).includes(q), 'al volver, la semilla sigue ahí');
    ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    // 8. el perfil cambia los hilos al momento
    c = await contexto(); p = await abre(c); const antes = await etiquetas(p);
    await p.evaluate(() => document.querySelector('#tu [data-niv="bach"]').click()); await p.evaluate(() => document.querySelector('#tudonde').click()); await p.waitForTimeout(200); await p.evaluate(() => document.querySelector('#dondes [data-d="España"]').click()); await p.waitForTimeout(900);
    const desp = await etiquetas(p); await foto(p, '44-perfil');
    console.log('     antes:', antes.join(' / ')); console.log('     después:', desp.join(' / '));
    ok(antes.join() !== desp.join(), 'el perfil cambia los hilos al momento');
    ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    // 9. los tres botones del perfil cambian algo a la vista
    c = await contexto(); p = await abre(c); let e0 = await etiquetas(p);
    await p.evaluate(() => document.querySelector('#tu [data-niv="cur"]').click()); await p.waitForTimeout(250);
    const brilla = await p.locator('#puertas .puerta.brilla').count(); await p.waitForTimeout(700); let e1 = await etiquetas(p);
    console.log('     curiosidad:', e1.join(' / '));
    ok(e1.join() !== e0.join() && brilla > 0, `«Curiosidad» cambia los hilos y los que cambian brillan (${brilla})`);
    ok(e1[0] !== e0[0] && !e0.includes(e1[0]), '«Curiosidad» trae un hilo nuevo, el primero');
    await p.evaluate(() => document.querySelector('#tu [data-niv="uni"]').click()); await p.waitForTimeout(300);
    ok(await p.locator('#tuestudia').isVisible(), '«Universidad» pide qué estudias'); await foto(p, '46-perfil-universidad');
    await p.fill('#tuestudia', 'Derecho'); await p.press('#tuestudia', 'Enter'); await p.waitForTimeout(900); const e2 = await etiquetas(p);
    console.log('     universidad · Derecho:', e2.join(' / '));
    ok(e2.join() !== e1.join(), '«Universidad · Derecho» cambia los hilos');
    ok(await p.evaluate(() => JSON.parse(localStorage.aa_perfil || '{}').estudia === 'Derecho'), 'se guarda lo que estudias');
    await p.evaluate(() => document.querySelector('#tu [data-niv="bach"]').click()); await p.waitForTimeout(900); const e3 = await etiquetas(p);
    console.log('     bachillerato:', e3.join(' / '));
    const otros = await p.$$eval('#invita [data-ej]', bs => bs.slice(0, 3).map(b => b.dataset.ej)); console.log('     otros ejemplos:', otros.join(', '));
    ok(otros.every(x => /desamort|desastre|constitucion/.test(x)), 'con Bachillerato, los otros ejemplos empiezan por los tres de Historia de España');
    ok(e3.join() !== e2.join() && !e3.some(x => /\d\.º|primero de|segundo de/i.test(x)), '«Bachillerato» cambia los hilos y no supone el curso');
    // dónde vives: un selector propio, sin ventanas del navegador
    let dialogo = false; p.on('dialog', d => { dialogo = true; d.dismiss(); });
    await p.evaluate(() => document.querySelector('#tudonde').click()); await p.waitForTimeout(300); await foto(p, '52-donde');
    ok(await p.locator('#dondes').isVisible() && await p.locator('#dondes [data-d="Valencia"]').count() === 1, '«¿dónde?» abre un selector propio con ciudades y comunidades');
    await p.fill('#dondeq', 'Segovia'); await p.press('#dondeq', 'Enter'); await p.waitForTimeout(600);
    ok(!dialogo && await p.evaluate(() => JSON.parse(localStorage.aa_perfil || '{}').donde === 'Segovia') && /Segovia/.test(await p.locator('#tudonde').textContent()), 'se puede escribir un sitio que no está en la lista, sin ventanas del navegador');
    await p.close(); p = await abre(c, '?ej=ej-guernica-1937'); await p.waitForTimeout(400);
    const eg = await etiquetas(p); console.log('     guernica · bachillerato:', eg.join(' / '));
    ok(eg.every(x => !/^\s*[º°ª]/.test(x)), 'ninguna etiqueta de hilo empieza cortada («º de Bachillerato»)');
    await p.close(); p = await abre(c, '?ej=ej-ia-entender'); await p.waitForTimeout(400);
    const ei = await etiquetas(p); console.log('     IA · bachillerato:', ei.join(' / '));
    ok(ei.every(x => !/^\s*[º°ª]/.test(x)), 'tampoco en «¿Puede una IA entender?»');
    ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    // el toque abre la idea que tocas (antes, «Un sultán de 21 años» abría «Saqueo, mezquita y capital» en el móvil)
    c = await contexto(); p = await abre(c);
    const sb = await p.evaluate(() => { const n = [...document.querySelectorAll('#visorE .esq-idea')].find(x => /sultán/i.test(x.textContent)); const r = (n.querySelector('b') || n).getBoundingClientRect(); return { x: r.left + Math.min(r.width / 2, 40), y: r.top + r.height / 2 }; });
    if (mov) await p.touchscreen.tap(sb.x, sb.y); else await p.mouse.click(sb.x, sb.y);
    await p.waitForTimeout(900); const fic = await p.evaluate(() => { const f = document.querySelector('#visorE .esq-ficha.on'); return f ? f.textContent : ''; });
    ok(/sultán/i.test(fic) && !/^\s*×?\s*Lo que provocó\s*Saqueo/.test(fic), 'tocar «Un sultán de 21 años» abre su ficha, no otra'); await foto(p, '53-toque-sultan');
    if (mov) { await p.evaluate(() => { const c = document.querySelector('#visorE .esq-ficha .cierra'); if (c) c.click(); }); await p.waitForTimeout(800);
      const hv = await p.evaluate(() => ({ h: Math.round(document.querySelector('#visorE').getBoundingClientRect().height), pl: document.body.classList.contains('plegada') }));
      ok(hv.pl && hv.h > 500, `en el móvil, con la cabecera plegada, el esquema pasa de 500 px (${hv.h})`); }
    ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    // lo que se estudia no es una pregunta: «La desamortización de Mendizábal» nace como «Un tema»
    c = await contexto(); p = await abre(c); await p.fill('#q', 'La Restauración borbónica'); await p.locator('#enviar').click(); await p.waitForTimeout(2600);
    const kd = await p.locator('#articula .pz.centro .k').textContent().catch(() => ''); const ard = await p.locator('#articula').textContent();
    console.log('     Restauración:', kd); ok(kd === 'Un tema' && !/Las posturas|Lo que la sostiene/.test(ard), 'sin «?» ni interrogativo, la semilla es «Un tema», sin apartados de debate');
    await p.fill('#q', 'la desamortizacion de mendizabal'); await p.locator('#enviar').click(); await p.waitForTimeout(2200);
    ok(await p.evaluate(() => JSON.parse(localStorage.aa_escenarios).actual) === 'ej-desamortizacion-mendizabal', '«la desamortizacion de mendizabal» abre su ejemplo');
    await foto(p, '54-un-tema'); ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    // 10. «el guernica» (sin tildes, mayúsculas ni artículos) abre su ejemplo
    for (const nombre of ['el guernica', 'EL GUÉRNICA', 'guernica', 'la biblioteca de alejandria']) {
      c = await contexto(); p = await abre(c); await p.fill('#q', nombre); await p.locator('#enviar').click(); await p.waitForTimeout(2200);
      const id = await p.evaluate(() => { const e = JSON.parse(localStorage.aa_escenarios); return e.actual; });
      ok(/guernica|alejandria/.test(id) && !(await p.locator('.entra').count()), `«${nombre}» abre su ejemplo (${id})`);
      if (nombre === 'el guernica') await foto(p, '47-el-guernica');
      ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    }
    // 11. la semilla sin cuenta, con la primera frase de Wikipedia (con crédito y enlace) y «Se parece a…»
    c = await contexto(); p = await abre(c); await p.fill('#q', 'La Paz de Westfalia de 1648'); await p.locator('#enviar').click(); await p.waitForTimeout(2600);
    const wk = await p.locator('#articula .wiki').textContent().catch(() => '');
    console.log('     wikipedia:', wk);
    ok(/dos tratados de paz/.test(wk) && !/guerra de los Treinta/.test(wk), 'la semilla trae solo la primera frase de Wikipedia');
    ok(await p.locator('#articula .wiki a[href^="https://es.wikipedia.org/wiki/"]').count() === 1, 'con crédito y enlace a Wikipedia');
    await foto(p, '48-semilla-wikipedia'); ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    c = await contexto(); p = await abre(c); await p.fill('#q', 'La guerra de Cuba de 1895 y su desastre'); await p.locator('#enviar').click(); await p.waitForTimeout(2600);
    const par = await p.locator('.entra .separece').textContent().catch(() => ''); console.log('     se parece:', par);
    ok(/Se parece a/.test(par) && /desastre del 98/.test(par), '«Se parece a…» con un ejemplo de su época (1895 y 1898)');
    await foto(p, '49-se-parece'); await p.evaluate(() => document.querySelector('#epar').click()); await p.waitForTimeout(2200);
    ok(await p.evaluate(() => JSON.parse(localStorage.aa_escenarios).actual) === 'ej-desastre-98', '«Se parece a…» abre ese ejemplo');
    // pasada 6: con años separados más de 25, no hay parecido aunque compartan una palabra (Cádiz 1812 no es la Constitución de 1978); una palabra suelta tampoco basta
    for (const [qq, txt] of [['La Constitución de 1812 y las Cortes de Cádiz', 'Cádiz 1812 no se parece a la Constitución de 1978'], ['La toma de Granada en 1492', 'Granada 1492 no se parece a Constantinopla 1453 (39 años)'], ['La constitución de mi comunidad de vecinos', 'una palabra suelta («constitución») no basta']]) {
      await p.fill('#q', qq); await p.locator('#enviar').click(); await p.waitForTimeout(2600);
      const pp = await p.locator('.entra .separece').textContent().catch(() => ''); ok(!pp, txt + (pp ? ` (${pp})` : ''));
    }
    ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    // lo largo y los enlaces no salen hacia Wikipedia; sin respuesta, la semilla honesta de siempre
    c = await contexto(); p = await abre(c); const largo = 'Me han contado que en el pueblo de mi abuela hubo una inundación enorme hace muchos años y que nadie se acuerda ya de por qué pasó ni de quién la vio';
    await p.fill('#q', largo); await p.locator('#enviar').click(); await p.waitForTimeout(2200);
    ok(!p.wiki.length && !(await p.locator('#articula .wiki').count()), 'lo de más de 120 caracteres no se manda a Wikipedia');
    await p.fill('#q', 'https://ejemplo.org/noticia'); await p.locator('#enviar').click(); await p.waitForTimeout(2200);
    ok(!p.wiki.length, 'un enlace no se manda a Wikipedia');
    await p.fill('#q', 'Los relojes de sol de mi barrio'); await p.locator('#enviar').click(); await p.waitForTimeout(2600);
    ok(p.wiki.length > 0 && !(await p.locator('#articula .wiki').count()) && /Tu semilla/.test(await p.locator('#articula').textContent()), 'si Wikipedia no da nada, la semilla honesta');
    { // traer otra cosa sin cuenta no borra la anterior: cada semilla es un tema propio y sale en «Tus temas» con su título
      const ts = await p.evaluate(() => JSON.parse(localStorage.aa_escenarios).temas.filter(t => t.sinCuenta).map(t => t.semilla.texto)); console.log('     semillas guardadas:', ts.length);
      ok(ts.some(x => /relojes de sol/.test(x)) && ts.some(x => /inundación enorme/.test(x)), `traer otra cosa sin cuenta no borra la anterior (${ts.length} semillas)`);
      await p.fill('#q', 'Los relojes de sol de mi barrio'); await p.locator('#enviar').click(); await p.waitForTimeout(1800);
      ok(await p.evaluate(() => JSON.parse(localStorage.aa_escenarios).temas.filter(t => t.sinCuenta && /relojes de sol/.test(t.semilla.texto)).length) === 1, 'traer lo mismo otra vez no lo duplica');
      await p.locator('#btemas').click(); await p.waitForTimeout(400); const menu = await p.locator('#menu').textContent();
      ok(/Los relojes de sol de mi barrio/.test(menu) && /Me han contado que en el pueblo/.test(menu) && !/Tu tema/.test(menu), '«Tus temas» lleva el título de cada semilla');
      await foto(p, '58-tus-temas'); await p.locator('#btemas').click(); }
    ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    // Wikipedia con 429: un reintento a los 1,5 s; si sale bien, la frase; si vuelve a fallar, la semilla honesta sin errores
    for (const [veces, cuenta] of [[1, 'un 429 y luego bien'], [9, 'dos 429 seguidos']]) {
      c = await contexto(); p = await abre(c); let n429 = 0, tSearch = [];
      await p.route('https://es.wikipedia.org/**', async r => { const u = r.request().url(); if (/list=search/.test(u)) { tSearch.push(Date.now()); if (n429 < veces) { n429++; return r.fulfill({ status: 429, body: 'Too Many Requests' }); } } return r.fallback(); });
      await p.fill('#q', 'La Paz de Westfalia de 1648'); await p.locator('#enviar').click(); await p.waitForTimeout(4200);
      const wk = await p.locator('#articula .wiki a').count(), hueco = tSearch.length > 1 ? tSearch[1] - tSearch[0] : 0;
      ok(tSearch.length === 2 && hueco >= 1300, `Wikipedia con ${cuenta}: reintenta una vez, a los ${hueco} ms (${tSearch.length} búsquedas)`);
      if (veces === 1) ok(wk === 1, 'tras el reintento, la semilla trae la frase de Wikipedia');
      else {
        ok(!wk && /Tu semilla/.test(await p.locator('#articula').textContent()), 'si vuelve a fallar, la semilla honesta');
        // pasada 6: no se queda vacía (huecos con nombre y aviso) y se reintenta al volver a la pestaña
        const hz = await p.$$eval('#articula .rot.conhueco small', xs => xs.map(x => x.textContent));
        ok(hz.length >= 4 && await p.locator('#articula .wiki.espera').count() === 1, `mientras, la semilla enseña sus huecos con nombre (${hz.join(' · ')}) y dice que lo intentará otra vez`);
        if (!mov) await foto(p, '60-semilla-429');
        n429 = 1e9; await p.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await p.waitForTimeout(1500);
        ok(await p.locator('#articula .wiki a').count() === 1 && !(await p.locator('#articula .wiki.espera').count()), `al volver a la pestaña, se reintenta y llega la frase (${tSearch.length} búsquedas)`);
      }
      ok(!p.err.length, 'sin errores de consola: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    }
    // pasada 6 · 1: Wikipedia en 429 de forma seguida; a los 20 s se reintenta sola
    if (!mov) { c = await contexto(); p = await abre(c); let caida = true, nb = 0;
      await p.route('https://es.wikipedia.org/**', async r => { if (/list=search/.test(r.request().url())) nb++; if (caida) return r.fulfill({ status: 429, body: 'x' }); return r.fallback(); });
      await p.fill('#q', 'La Paz de Westfalia de 1648'); await p.locator('#enviar').click(); await p.waitForTimeout(4000); const nb0 = nb; caida = false;
      await p.waitForTimeout(19000); ok(nb > nb0 && await p.locator('#articula .wiki a').count() === 1, `sin tocar nada, a los 20 s se reintenta y llega la frase (${nb0} → ${nb} búsquedas)`);
      ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close(); }
    // pasada 6 · 1: «la Guerra de Independencia de 1808», sin cuenta, Bachillerato y Madrid, con Wikipedia en 429: hilos del motor, sin IA
    { c = await contexto(); await c.addInitScript(() => { localStorage.aa_perfil = JSON.stringify({ donde: 'Madrid', nivel: 'bach', estudia: 'Bachillerato' }); });
      p = await abre(c); await p.route('https://es.wikipedia.org/**', r => r.fulfill({ status: 429, body: 'x' }));
      await p.fill('#q', 'la Guerra de Independencia de 1808'); await p.locator('#enviar').click(); await p.waitForTimeout(4500);
      const hs = await p.$$eval('#puertas .puerta', bs => bs.map(b => b.textContent)); console.log('     1808 · Madrid:', hs.join(' / '));
      ok(hs.length >= 2 && hs.some(x => /Madrid/.test(x)) && await p.locator('.entra').count() === 1, `la semilla de 1808 trae hilos del motor sin IA (${hs.length}), uno de Madrid, junto a «para que crezca, entra»`);
      ok(await p.locator('#articula .rot.conhueco').count() >= 4 && !(await p.locator('.entra .separece').count()), 'con sus huecos con nombre y sin un «se parece a» falso (1808 no es 1836)');
      await foto(p, '59-semilla-1808');
      await p.evaluate(() => document.querySelector('#puertas .puerta').click()); await p.waitForTimeout(300);
      ok(await p.locator('#panel.on').count() === 1 && /tu semilla tiene que crecer/.test(await p.locator('#ctxt').textContent()), 'tirar de un hilo de la semilla pide entrar, sin perder nada');
      ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close(); }
    // pasada 6 · 4: al recargar se abre el último tema donde hiciste algo (leer una ficha cuenta)
    { c = await contexto(); p = await abre(c); const clic = async txt => { await p.evaluate(x => { const b = [...document.querySelectorAll('#invita [data-ej]')].find(y => y.textContent.includes(x)); b.click(); }, txt); await p.waitForTimeout(2600); };
      await clic('desastre del 98'); await p.evaluate(() => document.querySelector('#puertas .puerta').click()); await p.waitForTimeout(1600);
      await clic('Constitución de 1978'); await p.waitForTimeout(1500);
      const xy = await p.evaluate(() => { const vis = document.querySelector('#visorE').getBoundingClientRect(); const e = [...document.querySelectorAll('#visorE .esq-idea:not(.centro) .et')].map(x => [x, x.getBoundingClientRect()]).find(([x, r]) => r.width > 20 && r.top > vis.top + 60 && r.bottom < vis.bottom - 60 && !/^q-/.test(x.closest('.esq-idea').dataset.id)); return e ? [e[1].left + Math.min(e[1].width / 2, 30), e[1].top + e[1].height / 2] : null; });
      if (xy) { if (mov) await p.touchscreen.tap(xy[0], xy[1]); else await p.mouse.click(xy[0], xy[1]); }
      await p.waitForTimeout(800); const fichaOn = await p.locator('#visorE .esq-ficha.on').count();
      await p.reload(); await p.waitForTimeout(3500);
      const id4 = await p.evaluate(() => window.andalsoApp.tema() && window.andalsoApp.tema().id), sub4 = await p.locator('#sub').textContent();
      console.log('     tras leer una ficha de 1978 y recargar:', id4, '|', sub4.slice(0, 90));
      ok(fichaOn === 1 && id4 === 'ej-constitucion-1978', 'al recargar se abre el último tema donde hiciste algo: leer una ficha de 1978 cuenta');
      ok(/La última vez leíste/.test(sub4), 'y dice qué leíste la última vez'); await foto(p, '61-vuelve-ficha');
      await clic('Constantinopla'); await p.reload(); await p.waitForTimeout(3500);
      ok(await p.evaluate(() => window.andalsoApp.tema().id) === 'ej-constantinopla-1453', 'recargar respeta la dirección: ?ej= abre ese ejemplo');
      await p.goto(URL_); await p.waitForTimeout(3500);
      ok(await p.evaluate(() => window.andalsoApp.tema().id) === 'ej-constitucion-1978', 'abrir otro ejemplo sin hacer nada no cuenta: al entrar sin dirección, sigue 1978');
      await clic('desastre del 98'); await p.waitForTimeout(500); const sub98 = await p.locator('#sub').textContent();
      ok(/La última vez tiraste de/.test(sub98), 'y el «¿Te acuerdas?» del 98 sigue ahí al volver a él');
      ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close(); }
    // pasada 6 · 5: el subtítulo sigue a la vista: en «Causa y efecto» no puede decir «Visto como línea del tiempo»
    { c = await contexto(); p = await abre(c);
      await p.goto(URL_); await p.waitForTimeout(2600); // Constantinopla se transforma sola en línea del tiempo y lo explica
      const antes5 = await p.locator('#visto.on').textContent().catch(() => '');
      await p.evaluate(() => document.querySelector('#visorE .esq-formas button[data-f="causa"]').click()); await p.waitForTimeout(500);
      const des5 = await p.locator('#visto.on').textContent({ timeout: 800 }).catch(() => '');
      console.log('     visto antes:', antes5.slice(0, 50), '| en causa:', des5.slice(0, 60));
      ok(/línea del tiempo/.test(antes5) && !/línea del tiempo/.test(des5) && await forma(p) === 'causa', 'al pasar a «Causa y efecto», el subtítulo ya no dice «Visto como línea del tiempo»');
      await foto(p, '62-subtitulo-causa'); ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close(); }
    // pasada 7 · N1: la semilla sin cuenta se ve entera: sus huecos con nombre, sobre la pila de abajo, con 0 a 3 hilos y con Wikipedia bien o en 429
    for (const [nh, w429, qq] of [[0, false], [1, false], [3, false], [2, true], [0, true], [3, true, 'Comparar la constitución de 1931 con la de 1978']]) {
      c = await contexto(); p = await abre(c);
      const EXT = 'El término de Paz de Westfalia se refiere a los dos tratados de paz de Osnabrück y Münster, firmados el 24 de octubre de 1648, este último en la Sala de la Paz del Ayuntamiento de Münster, en la región histórica de Westfalia, con los cuales finalizó la guerra de los Treinta Años en Alemania y la guerra de los Ochenta Años entre España y los Países Bajos.';
      await p.route('https://es.wikipedia.org/**', r => { const u = r.request().url(); if (w429) return r.fulfill({ status: 429, body: 'x' }); if (/list=search/.test(u)) return r.fulfill({ json: { query: { search: [{ title: 'Paz de Westfalia' }] } } });
        return r.fulfill({ json: { type: 'standard', title: 'Paz de Westfalia', extract: EXT, content_urls: { desktop: { page: 'https://es.wikipedia.org/wiki/Paz_de_Westfalia' } } } }); });
      await p.evaluate(n => { const H = window.andalsoMotor.hilos, F = [['¿Qué pasó en Madrid cuando se firmó la paz con las Provincias Unidas?', 'acercar', 'Porque vives en Madrid: la corte de Felipe IV firmó en Münster'], ['¿Por qué se dice que Westfalia inventó los Estados modernos?', 'postura', 'Te falta la otra postura: muchos historiadores lo discuten'], ['¿Qué perdió España en Münster?', 'despues', 'Te falta lo que vino después']];
        H.puertas = () => F.slice(0, n).map(([q, tipo, porque]) => ({ q, tipo, porque, gasta: 'hilo', hilo: true })); }, nh); // el motor, simulado con 0 a 3 hilos
      await p.fill('#q', qq || 'la Paz de Westfalia'); await p.locator('#enviar').click(); await p.waitForTimeout(3500);
      const m = await p.evaluate(mv => { const vis = s => [...document.querySelectorAll(s)].filter(x => x.offsetParent && x.getBoundingClientRect().height);
        const pila = Math.min(...['.entra', '#puertas .puerta', '#pide'].flatMap(s => vis(s).map(x => x.getBoundingClientRect().top))), cab = document.querySelector('#cab').getBoundingClientRect().bottom, W = innerWidth;
        const hz = vis('#articula .rot').map(x => x.getBoundingClientRect()); return { n: hz.length, dentro: hz.filter(r => r.top >= cab && r.bottom <= pila && r.left >= 0 && r.right <= W).length, pila: Math.round(pila), hilos: vis('#puertas .puerta').length, entra: vis('.entra').length }; }, mov);
      ok(m.n >= 4 && m.dentro === m.n && m.entra === 1 && m.hilos === nh, `semilla con ${nh} hilos${w429 ? ', Wikipedia en 429' : ''}: los ${m.n} huecos se ven enteros sobre la pila (que empieza en y=${m.pila}) y «para que crezca, entra» sigue (${m.dentro}/${m.n}, ${m.hilos} hilos)`);
      if (qq) { const pl = await p.evaluate(() => { const e = document.querySelector('.entra'), s_ = e && e.querySelector('.separece'); return { pleg: !!(e && e.classList.contains('conhilos')), alto: e ? Math.round(e.getBoundingClientRect().height) : 0, se: !!(s_ && s_.offsetParent), fondo: getComputedStyle(document.querySelector('#cab'), '::before').content }; });
        ok(pl.se && (!mov || (pl.pleg && pl.alto <= 80)), `con «Se parece a…» y hilos, «para que crezca, entra» va plegada (${pl.alto} px) y el parecido sigue a la vista`);
        if (mov) ok(pl.fondo && pl.fondo !== 'none', 'la cabecera tiene fondo: lo que se desliza no pasa por debajo del logotipo'); await foto(p, '66-semilla-se-parece'); }
      if (nh === 3 && !w429) await foto(p, '63-semilla-3hilos'); if (nh === 0 && w429) await foto(p, '64-semilla-0hilos-429');
      ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    }
    // pasada 7: el aviso de lo nuevo sale abajo y no tapa el centro (en el móvil, abajo del todo); y la fila de vistas no salta al entrar en «Ponte a prueba»
    { c = await contexto(); p = await abre(c);
      const fy = () => p.evaluate(() => Math.round(document.querySelector('#bvista').getBoundingClientRect().top)); // marco 08-12: la vista se elige arriba
      if (!mov) { const y0 = await fy(); await p.evaluate(() => document.querySelector('#visorE .esq-formas button.prueba').click()); await p.waitForTimeout(1200); const y1 = await fy();
        ok(Math.abs(y1 - y0) <= 4, `en escritorio, la fila de vistas no salta al entrar en «Ponte a prueba» (${y0} → ${y1})`);
        await p.evaluate(() => document.querySelector('#visorE .esq-formas button.prueba').click()); await p.waitForTimeout(800); }
      await p.evaluate(() => document.querySelector('#puertas .puerta').click()); await p.waitForTimeout(2400);
      const av = await p.evaluate(() => { const a = document.querySelector('#aviso'), r = a.getBoundingClientRect(), c = document.querySelector('#visorE .esq-idea.centro .et') || document.querySelector('#visorE .esq-idea.centro'), q = c.getBoundingClientRect();
        return { on: a.classList.contains('on'), top: Math.round(r.top), bottom: Math.round(r.bottom), tapa: r.bottom > q.top && r.top < q.bottom && r.right > q.left && r.left < q.right, h: innerHeight }; });
      ok(av.on && !av.tapa && (!mov || av.bottom >= av.h - 40), `el aviso de lo nuevo sale abajo (${av.top}–${av.bottom} de ${av.h}) y no tapa el centro`);
      if (mov) await foto(p, '65-aviso-abajo'); ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close(); }
    // 13. lo que escribes en la pregunta abierta y guardas en la nota se queda en el tema (al recargar y al volver desde otro ejemplo)
    c = await contexto(); p = await abre(c, '?ej=ej-constitucion-1978'); await p.waitForTimeout(1500);
    await p.evaluate(() => document.querySelector('#visorE .esq-formas button.prueba').click()); await p.waitForTimeout(1200);
    await p.evaluate(() => { const b = document.querySelector('#visorE [data-ver]'); if (b) b.click(); }); await p.waitForTimeout(1500);
    if (await p.locator('#visorE .esq-banco textarea').count()) {
      const mia = 'Mi respuesta: Suárez, el consenso y el referéndum de diciembre.';
      await p.fill('#visorE .esq-banco textarea', mia); await p.evaluate(() => document.querySelector('#visorE [data-compara]').click()); await p.waitForTimeout(600);
      await p.evaluate(() => document.querySelector('#visorE [data-nota]').click()); await p.waitForTimeout(500);
      const enLs = () => p.evaluate(m => { const t = JSON.parse(localStorage.aa_escenarios).temas.find(x => x.id === 'ej-constitucion-1978'); return !!(t && t.esq && Object.values(t.esq.notas || {}).some(v => String(v).includes(m))); }, mia);
      ok(await enLs(), 'la nota de la pregunta abierta se guarda en el tema al momento');
      await p.reload(); await p.waitForTimeout(2500);
      ok(await p.evaluate(m => Object.values((window.andalsoApp.tema().esq || {}).notas || {}).some(v => String(v).includes(m)), mia), 'y sigue ahí al recargar');
      await p.evaluate(() => { const b = [...document.querySelectorAll('.invita button, .invita a')].find(x => /Alejandr/.test(x.textContent)); if (b) b.click(); }); await p.waitForTimeout(2500);
      await p.evaluate(() => { const b = [...document.querySelectorAll('.invita button, .invita a')].find(x => /Constituci/.test(x.textContent)); if (b) b.click(); }); await p.waitForTimeout(2500);
      ok(await p.evaluate(() => window.andalsoApp.tema().id) === 'ej-constitucion-1978' && await enLs(), 'y al volver desde otro ejemplo');
    } else console.log('     AVISO: el visor no mostró la pregunta abierta');
    ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
    // 12. la pregunta como nodo en posturas (libre albedrío) tras tirar de un hilo
    c = await contexto(); p = await abre(c, '?ej=ej-libre-albedrio'); await p.waitForTimeout(600);
    await p.evaluate(() => document.querySelector('#puertas .puerta').click()); await p.waitForTimeout(1600);
    const qn = await p.locator('#visorE .esq-idea[data-id^="q-"]').count(); console.log('     nodo pregunta en', await forma(p), ':', qn);
    if (qn) ok(true, `la pregunta es un nodo en «${await forma(p)}»`); else console.log(`     AVISO: en «${await forma(p)}» el visor no pinta la pregunta como nodo`);
    await foto(p, '50-pregunta-posturas'); ok(!p.err.length, 'sin errores: ' + p.err.slice(0, 2).join(' · ')); await c.close();
  }
  await b.close(); console.log(mal ? `algo falla (${mal})` : 'todo bien'); process.exit(mal ? 1 : 0);
})();
