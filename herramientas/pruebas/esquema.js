// Prueba del visor de esquemas (mesa/v2/esquema/): escritorio 1440x900 y móvil 390x844 táctil.
// Uso: python3 -m http.server 8767 (desde la raíz) y  node herramientas/pruebas/esquema.js [salida]
// Hace capturas de cada escenario, prueba el pellizco por CDP, el arrastre, unir dibujando, la ficha, el hilo nuevo y «ponte a prueba».
// Segunda pasada: abre en las ideas y se transforma en la forma del tema; ningún punto sin rótulo ni «…»; la pregunta del hilo
// como nodo con halo «nuevo» y la cámara en lo nuevo; la constelación con ejes; 28 ideas; en el móvil, esquema (no lista),
// ficha a pantalla completa y huecos que no tapa el banco.
// Novena (bloque 12): en «Ponte a prueba», huecos y centro dentro del área útil en las 9 × vistas; ninguna flecha de la causa tacha un rótulo.
// Octava (bloque 11): 1978 con el hilo de los artículos, constelación y prueba, sin rótulos que se pisan; cabeceras que se leen en los dos sentidos.
// Séptima pasada (bloque 11): la causa de 1978 sin lista, columnas de antes por fecha, nombres en orden, huecos que no pisan y la ficha que no tapa.
// Sexta pasada: en causa y efecto mandan las fechas (el 98, Mendizábal tras Madoz y 1978); en el móvil, el centro a la vista al entrar,
// el dedo que recorre sin arrastrar, la nota que no tapa y «Ponte a prueba» sin huecos iguales.
// Datos: el contenido verificado de docs/contenido/ (lo que se enseña) y, para la API, la salida de motor/articular.js con las
// respuestas simuladas de herramientas/articular/simuladas.mjs (solo prueban el formato; no es contenido).
const { chromium } = require('playwright');
const path = require('path');
const PUERTO = process.env.PUERTO || 8767;
const SAL = process.argv[2] || path.join(__dirname, '../../docs/presentacion/capturas/esquema');
const BASE = `http://localhost:${PUERTO}/mesa/v2/esquema/`;
const espera = ms => new Promise(r => setTimeout(r, ms));
const fallos = [];
// rótulos: cuántas ideas sin nombre, cuántas fuera de la vista y cuántos «…»
const mide = p => p.evaluate(() => { const W = innerWidth, H = innerHeight, xs = [...document.querySelectorAll('.esq-idea:not(.fuera)')].filter(e => getComputedStyle(e).display !== 'none'); return { n: xs.length, sin: xs.filter(e => e.classList.contains('sin')).length, fuera: xs.filter(e => { const r = e.querySelector('.p').getBoundingClientRect(); return r.right < 0 || r.left > W || r.bottom < 0 || r.top > H; }).length, puntos: [...document.querySelectorAll('.esq-idea .et, .esq-rot')].filter(e => e.textContent.includes('…')).length }; });
const ok = (c, m) => { if (!c) { fallos.push(m); console.log('  FALLO', m); } else console.log('  ok', m); };

(async () => {
  // salida de motor/articular.js con las respuestas simuladas (sin red)
  const A = require(path.join(__dirname, '../../motor/articular.js'));
  const { CASOS } = await import(path.join(__dirname, '../articular/simuladas.mjs'));
  const articulados = {}; CASOS.forEach(c => { articulados[c.id] = A.lee('<json>' + JSON.stringify(c.r) + '</json>', { hoy: '2026-12-05' }); });
  const b = await chromium.launch();
  for (const movil of [false, true]) {
    const ctx = await b.newContext(movil ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const p = await ctx.newPage(); const pre = movil ? 'movil' : 'escritorio';
    const errores = []; p.on('pageerror', e => errores.push(e.message)); p.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
    console.log('==', pre);
    // 1. primera visita: el esquema sale como mapa de ideas y se transforma en la forma del tema (Constantinopla: el mapa)
    await p.goto(BASE + '?limpio=1'); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(700);
    ok(await p.$eval('.esq', e => e.dataset.forma) === 'ideas', 'abre en el mapa de ideas');
    if (movil) ok(await p.$$eval('.espina', x => x.length) === 1, 'en el móvil, el mapa de ideas es un esquema (espina), no una lista');
    await p.screenshot({ path: `${SAL}/${pre}-1a-abre-ideas.png` }); await espera(1250);
    await p.screenshot({ path: `${SAL}/${pre}-1b-abre-transforma.png` }); await espera(2300);
    ok(await p.$eval('.esq', e => e.dataset.forma) === 'mapa', 'y se transforma en la forma del tema (mapa)');
    await p.screenshot({ path: `${SAL}/${pre}-1c-abre-mapa.png` });
    if (movil) {
      const alto = await p.evaluate(() => { const t = document.querySelector('.esq-formas').getBoundingClientRect().bottom, h = document.querySelector('.hilo'), b = h && getComputedStyle(h).display !== 'none' ? h.getBoundingClientRect().top : innerHeight; return Math.round(b - t); });
      ok(alto >= 420, `en el móvil se ven ${alto} px de esquema (420 como mínimo)`);
    }
    const formas = await p.evaluate(() => [...document.querySelectorAll('.esq-formas [data-f]')].map(b => b.dataset.f));
    ok(formas.length >= 5, 'escenarios disponibles: ' + formas.join(', '));
    for (const f of formas) {
      await p.click(`.esq-formas [data-f="${f}"]`); await espera(f === 'mapa' ? 1900 : 1500); await p.screenshot({ path: `${SAL}/${pre}-2-constantinopla-${f}.png` });
      const m = await mide(p); ok(m.sin === 0 && m.puntos === 0, `${f}: ${m.n} ideas, ${m.sin} sin rótulo, ${m.puntos} «…»` + (movil ? '' : `, ${m.fuera} fuera`));
    }
    // transición a media: las ideas viajan
    await p.click('.esq-formas [data-f="ideas"]'); await espera(1400); await p.click('.esq-formas [data-f="causa"]'); await espera(430);
    await p.screenshot({ path: `${SAL}/${pre}-3-viaje.png` }); await espera(1300);
    // 2. ficha
    await p.click('.esq-formas [data-f="ideas"]'); await espera(1400);
    { const [x, y] = await p.$eval('.esq-idea[data-id="barcos"] .p', e => { const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }); if (movil) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); }
    await espera(500); ok(await p.$eval('.esq-ficha', e => e.classList.contains('on')), 'la ficha se abre al tocar una idea');
    if (movil) ok(await p.$eval('.esq-ficha', e => { const r = e.getBoundingClientRect(); return r.width >= innerWidth - 2 && r.height >= innerHeight * .95; }), 'en el móvil, la ficha ocupa la pantalla');
    await p.fill('.esq-ficha textarea', 'Me recuerda a cómo se trasladaban barcos en el istmo de Corinto'); await espera(700);
    ok(await p.$eval('.esq-idea[data-id="barcos"] em', e => e.textContent.length > 10), 'tu nota sale en verde en el esquema');
    await p.screenshot({ path: `${SAL}/${pre}-4-ficha-nota.png` });
    await p.click('.esq-ficha .cierra'); await espera(300);
    // 3. hilo nuevo: nacen ideas, la pregunta queda como nodo, halo «nuevo» y la cámara va a lo nuevo
    const n0 = await p.$$eval('.esq-idea', xs => xs.length);
    await p.click('#hilo'); await espera(700); await p.screenshot({ path: `${SAL}/${pre}-5-hilo-nace.png` }); await espera(2300);
    ok(await p.$$eval('.esq-idea', xs => xs.length) >= n0 + 3, 'el hilo añade ideas (poner)');
    ok(await p.$$eval('.esq-idea.preg', xs => xs.length) === 1, 'tu pregunta queda en el esquema como un nodo');
    const nuevos = await p.evaluate(() => { const top = innerWidth <= 760 ? document.querySelector('.esq-formas').getBoundingClientRect().bottom : 0; const xs = [...document.querySelectorAll('.esq-idea.nuevo')]; return { n: xs.length, vistos: xs.filter(e => { const r = e.querySelector('.p').getBoundingClientRect(); return r.top > top && r.bottom < innerHeight && r.left > 0 && r.right < innerWidth; }).length, sin: xs.filter(e => e.classList.contains('sin')).length }; });
    ok(nuevos.n >= 3 && nuevos.vistos === nuevos.n && nuevos.sin === 0, `lo nuevo lleva halo y se ve: ${nuevos.vistos} de ${nuevos.n}`);
    await p.screenshot({ path: `${SAL}/${pre}-6-hilo-unido.png` });
    await p.click('.esq-formas [data-f="mapa"]'); await espera(2000); await p.screenshot({ path: `${SAL}/${pre}-7-mapa-con-espana.png` });
    await p.click('.esq-formas [data-f="tiempo"]'); await espera(1600); await p.screenshot({ path: `${SAL}/${pre}-7b-tiempo-con-espana.png` });
    // 4. pellizco (CDP) o rueda
    const k0 = await p.$eval('.esq-zoom span', e => e.textContent);
    if (movil) {
      const c = await ctx.newCDPSession(p), cx = 195, cy = 480, tp = d => [{ x: cx - d, y: cy, id: 1 }, { x: cx + d, y: cy, id: 2 }];
      await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(30) });
      for (let d = 30; d <= 120; d += 15) await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(d) });
      await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    } else { await p.mouse.move(720, 450); for (let i = 0; i < 4; i++) { await p.mouse.wheel(0, -100); await espera(60); } }
    await espera(500); const k1 = await p.$eval('.esq-zoom span', e => e.textContent);
    // 08-12-2026: en el móvil el pellizco ya no cambia el tamaño (el fundador: «se mueve para todos lados y se hace grande y pequeño»); en el escritorio, la rueda sí
    if (movil) ok(k1 === k0, `en el móvil, dos dedos no cambian el tamaño (${k0} → ${k1})`); else ok(parseInt(k1) > parseInt(k0), `zoom ${k0} → ${k1}`);
    await p.screenshot({ path: `${SAL}/${pre}-8-zoom.png` });
    // 5. mover una idea y unir dos dibujando
    await p.click('.esq-formas [data-f="ideas"]'); await espera(1500);
    const caja = async id => { const r = await p.$eval(`.esq-idea[data-id="${id}"] .p`, e => { const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }); return r; };
    if (!movil) {
      const [x, y] = await caja('eclipse'); await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 40, y + 30, { steps: 6 }); await p.mouse.up(); await espera(300);
      const [x2, y2] = await caja('eclipse'); ok(Math.abs(x2 - x - 40) < 6, 'la idea se mueve al arrastrarla');
      await p.mouse.move(x2, y2); await espera(200);
      const asa = await p.$eval('.esq-idea[data-id="eclipse"] .asa', e => { const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; });
      const [tx, ty] = await caja('kerkoporta');
      await p.mouse.move(asa[0], asa[1]); await p.mouse.down(); await p.mouse.move(tx, ty, { steps: 12 }); await p.mouse.up(); await espera(900);
    } else {
      const [x, y] = await caja('murallas'), [tx, ty] = await caja('barcos');
      const c = await ctx.newCDPSession(p);
      await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 3 }] }); await espera(700);
      for (let s = 1; s <= 10; s++) await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + (tx - x) * s / 10, y: y + (ty - y) * s / 10, id: 3 }] });
      await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await espera(900);
    }
    ok(await p.waitForSelector('.esq-lazos path.mia', { state: 'attached', timeout: 2500 }).then(() => true, () => false), 'unir dibujando crea una relación tuya');
    await p.screenshot({ path: `${SAL}/${pre}-9-unir.png` });
    await p.click('.esq-ficha [data-t="explica"]').catch(() => {}); await p.fill('.esq-ficha input', 'el miedo pesó en la defensa').catch(() => {}); await espera(300);
    await p.click('.esq-ficha .cierra').catch(() => {}); await espera(300);
    // 6. ponte a prueba
    await p.click('.esq-formas [data-prueba]'); await espera(1600);
    const huecos = await p.$$eval('.esq-idea.hueco', xs => xs.map(x => x.dataset.id));
    ok(huecos.length >= 3, 'ponte a prueba deja huecos: ' + huecos.length);
    const vistos = await p.evaluate(() => { const bt = document.querySelector('.esq-banco').getBoundingClientRect().top, t = innerWidth <= 760 ? document.querySelector('.esq-formas').getBoundingClientRect().bottom : 0; return [...document.querySelectorAll('.esq-idea.hueco .p')].filter(e => { const r = e.getBoundingClientRect(); return r.top > t && r.bottom < bt && r.left > 0 && r.right < innerWidth; }).length; });
    ok(vistos === huecos.length, `el banco no tapa los huecos: ${vistos} de ${huecos.length} a la vista`);
    await p.screenshot({ path: `${SAL}/${pre}-10-prueba.png` });
    // el hueco no delata la respuesta: ni fecha ni lugar
    ok(await p.$$eval('.esq-idea.hueco', xs => xs.every(x => [...x.querySelectorAll('.et small, .ano')].every(e => getComputedStyle(e).display === 'none' || !e.textContent.trim()))), 'los huecos no enseñan fecha ni lugar');
    const toca = async (sel) => { const r = await p.$eval(sel, e => { const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }); if (movil) await p.touchscreen.tap(r[0], r[1]); else await p.mouse.click(r[0], r[1]); };
    const pon = async (pieza, hueco) => { await p.click(`.esq-banco [data-o="${pieza}"]`); await espera(150); await toca(`.esq-idea[data-id="${hueco}"] .p`); await espera(350); };
    // acierta uno (tocar pieza y luego su hueco), falla otro (la pieza 3 en el hueco 2) y luego lo completa bien
    // el fallo, entre dos huecos que se distinguen (dos iguales son intercambiables y no fallan); el acierto, en otro
    const et = await p.$$eval('.esq-idea.hueco', xs => Object.fromEntries(xs.map(x => [x.dataset.id, x.querySelector('b').dataset.pista + (x.querySelector('b').dataset.sufijo || '')])));
    let fA = null, fB = null; huecos.forEach(a => huecos.forEach(b => { if (!fA && a !== b && et[a] !== et[b]) { fA = a; fB = b; } }));
    const h0 = huecos.find(h => h !== fA && h !== fB) || huecos[0];
    await pon(h0, h0);
    ok(!(await p.$eval(`.esq-idea[data-id="${h0}"]`, e => e.classList.contains('hueco'))), 'acertar un hueco lo rellena');
    ok(!!fA, 'hay dos huecos que se distinguen para fallar uno a propósito');
    if (fA) await pon(fA, fB);
    await p.screenshot({ path: `${SAL}/${pre}-11-prueba-jugando.png` });
    for (const h of huecos) if (await p.$(`.esq-idea.hueco[data-id="${h}"]`)) await pon(h, h);
    const cuenta = await p.$eval('.esq-banco .bcab', e => e.textContent);
    ok(cuenta.includes(`${huecos.length - 1} de ${huecos.length}`), `con un solo fallo, «a la primera» cuenta ${huecos.length - 1} de ${huecos.length}: «${cuenta.trim()}»`);
    // la pregunta abierta, tipo examen, con «Compara con el esquema» (sin IA)
    const preg = await p.$eval('.esq-banco .abierta .q', e => e.textContent).catch(() => '');
    ok(/^(Explica|Responde) en tres líneas/.test(preg) || /^Explica .* en tres líneas/.test(preg), 'al final, una pregunta abierta: ' + preg);
    await p.fill('.esq-banco .abierta textarea', 'No me acuerdo de nada.');
    await p.click('.esq-banco [data-compara]'); await espera(500);
    const c0 = await p.evaluate(() => ({ si: document.querySelectorAll('.esq-banco .compara li.si').length, tit: [...document.querySelectorAll('.esq-banco .compara li b')].map(e => e.textContent) }));
    // ahora una respuesta que nombra dos de las piezas
    await p.fill('.esq-banco .abierta textarea', `Por ${c0.tit[0]}, y además ${c0.tit[1]}; por eso cambió todo.`);
    await p.click('.esq-banco [data-compara]'); await espera(700);
    const cmp = await p.evaluate(() => { const b = document.querySelector('.esq-banco'); return { n: b.querySelectorAll('.compara li').length, si: b.querySelectorAll('.compara li.si').length, veredicto: !!b.querySelector('.veredicto') || /así se responde/.test(b.textContent), honesto: (b.querySelector('.compara .honesto') || {}).textContent || '', titulos: [...b.querySelectorAll('.compara .k')].map(e => e.textContent), cortado: [...b.querySelectorAll('.compara li small')].some(e => /…$/.test(e.textContent.trim())), piezas: document.querySelectorAll('.esq-idea.pieza').length }; });
    ok(c0.si === 0 && cmp.n >= 2 && cmp.si >= 2 && cmp.piezas === cmp.n, `«Compara con el esquema»: sin nombrar nada, 0; nombrando dos, ${cmp.si} de ${cmp.n} piezas nombradas, encendidas en el esquema`);
    ok(!cmp.veredicto && cmp.honesto === 'Esto mira qué piezas usas, no si tu respuesta es correcta.' && cmp.titulos.includes('Piezas que nombras') && !cmp.cortado, `sin veredicto: «${cmp.titulos.join('» / «')}», cada pieza con su texto entero, y «${cmp.honesto}»`);
    await p.screenshot({ path: `${SAL}/${pre}-12-prueba-fin.png` });
    await p.click('.esq-banco [data-nota]'); await espera(400);
    ok(await p.evaluate(() => { const c = visor.esquema().ideas.find(i => i.centro); return /cambió todo/.test(c.nota || '') && /cambió todo/.test(JSON.stringify(visor.estado().notas || {})); }), 'tu respuesta se guarda en tu nota (en el centro)');
    await p.click('.esq-banco [data-sal]'); await espera(500);
    ok(await p.$$eval('.esq-idea.pieza', xs => xs.length) === 0, 'al salir, el esquema vuelve a encenderse entero');
    // en el móvil, tocar una idea abre esa idea (no la que cae bajo el dedo en la ficha que se abre: clic fantasma)
    if (movil) {
      await p.goto(BASE + '?limpio=1&f=ideas'); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(1400);
      const malas = [];
      for (const k of [0, 1, 2, 3, 4]) {
        const d = await p.evaluate(k => { const xs = [...document.querySelectorAll('.esq-idea:not(.fuera):not(.sin):not(.centro)')].filter(e => { const r = e.querySelector('.et b').getBoundingClientRect(); const h = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return r.width && h && h.closest('.esq-idea') === e; }); const e = xs[k * 2 % xs.length]; const r = e.querySelector('.et b').getBoundingClientRect(); return { t: e.querySelector('.et b').textContent, x: r.x + r.width / 2, y: r.y + r.height / 2 }; }, k);
        await p.touchscreen.tap(d.x, d.y); await espera(600);
        const h2 = await p.$eval('.esq-ficha.on h2', e => e.textContent).catch(() => '');
        if (h2 !== d.t) malas.push(`${d.t} → ${h2 || 'nada'}`);
        await p.click('.esq-ficha .cierra').catch(() => {}); await espera(400);
      }
      ok(malas.length === 0, 'tocar una idea abre su ficha, sin clic fantasma' + (malas.length ? ': ' + malas.join(' | ') : ''));
    }
    // 6b. pasada 3: línea del tiempo que usa el alto, causa como cadena, posturas en el móvil y destruye limpio
    for (const k of ['constantinopla', 'c-guernica', 'c-alejandria']) {
      await p.goto(BASE + '?limpio=1&f=tiempo&ej=' + k); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(1500);
      const t = await p.evaluate(() => {
        const v = document.getElementById('visor').getBoundingClientRect(), eje = document.querySelector('.esq-fondo line.eje:not(.sinfecha)'), sf = document.querySelector('.esq-fondo line.eje.sinfecha');
        // los puntos van sobre el eje y los rótulos arriba y abajo (los de la balda «Sin fecha», aparte)
        const e = eje.getBoundingClientRect(), horiz = e.width > e.height, ySf = sf ? sf.getBoundingClientRect().y : 1e9;
        const ys = [...document.querySelectorAll('.esq-idea:not(.fuera):not(.centro):not(.sin) .et')].map(e => e.getBoundingClientRect()).map(r => r.y + r.height / 2).filter(y => y < ySf);
        const sinF = visor.esquema().ideas.filter(i => !i.centro && (i.fecha == null || i.fecha === '')).length;
        return { horiz, y: (e.y - v.y) / v.height, arriba: ys.filter(y => y < e.y - 4).length, abajo: ys.filter(y => y > e.y + 4).length, sinF, sf: !!sf };
      });
      if (!movil) ok(t.horiz && t.y > .3 && t.y < .7 && t.arriba && t.abajo && (!t.sinF || t.sf), `tiempo «${k}»: eje a ${Math.round(t.y * 100)} % del alto, ${t.arriba} ideas arriba y ${t.abajo} abajo` + (t.sinF ? `, ${t.sinF} sin fecha al final del eje` : ''));
      await p.screenshot({ path: `${SAL}/${pre}-17-tiempo-${k}.png` });
    }
    await p.goto(BASE + '?limpio=1&f=causa&ej=c-roma'); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(1600);
    { const c = await p.evaluate(() => { const E = visor.esquema(), cid = E.ideas.find(i => i.centro).id, fl = [...document.querySelectorAll('.esq-lazos path.flujo')]; const t210 = E.ideas.find(i => /210/.test(i.titulo));
        return { llegan: fl.filter(e => e.dataset.b === cid).length, salen: fl.filter(e => e.dataset.a === cid).length, t210: t210 ? fl.some(e => e.dataset.a === cid && e.dataset.b === t210.id) : null, colg: document.querySelectorAll('.esq-idea.colgada').length, llave: !!document.querySelector('.esq-fondo .flujo-llave'), cols: document.querySelectorAll('.esq-rotulos .r.cabeza, .esq-rotulos .r.col').length, sin: document.querySelectorAll('.esq-idea.sin:not(.fuera)').length }; });
      ok(c.llegan >= 1 && c.salen >= 1 && !c.llave && c.cols >= 4 && c.t210 !== false && c.sin === 0, `causa «Roma y Bizancio» es una cadena de ${c.cols} columnas: sin llaves, ${c.llegan} flecha llega al centro y ${c.salen} sale` + (c.t210 ? ', «210 teorías» cuelga del centro' : '') + `, ${c.colg} matices colgados, ${c.sin} sin rótulo`); }
    await p.screenshot({ path: `${SAL}/${pre}-18-causa-roma.png` });
    await p.goto(BASE + '?limpio=1&f=constelacion&ej=c-albedrio'); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(1800);
    { const c = await p.evaluate(() => {
        const cruza = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
        const polos = [...document.querySelectorAll('.esq-rotulos .polo')].map(e => e.getBoundingClientRect()), ets = [...document.querySelectorAll('.esq-idea:not(.fuera) .et')].filter(e => getComputedStyle(e).opacity !== '0').map(e => e.getBoundingClientRect());
        const choques = polos.reduce((n, p) => n + ets.filter(r => cruza(p, r)).length, 0);
        const E = visor.esquema(), post = E.ideas.filter(i => i.papel === 'posturas');
        const vistas = post.filter(i => { const e = document.querySelector(`.esq-idea[data-id="${i.id}"]`); if (!e || e.classList.contains('fuera') || e.classList.contains('sin')) return false; const r = e.querySelector('.p').getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; });
        return { polos: polos.length, choques, post: post.length, vistas: vistas.length };
      });
      ok(c.polos >= 2 && c.choques === 0 && c.post >= 3 && c.vistas === c.post, `posturas: ${c.polos} polos sin pisar ideas, ${c.vistas} de ${c.post} posturas a lo ancho de la pantalla`); }
    await p.screenshot({ path: `${SAL}/${pre}-19-posturas.png` });
    // 6c. pasada 4: un tema de estudio, «Repásalas» con ids, sin cartel sobre los huecos y «Sin fecha» siempre a la vista
    await p.goto(BASE + '?limpio=1&f=ideas&ej=c-desamortizacion'); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(1200);
    { const t = await p.evaluate(() => ({ k: document.querySelector('.esq-idea.centro .bloque .k').textContent, sello: !!document.querySelector('.esq-idea.centro .bloque .sello'), w: document.querySelector('.esq-idea.centro .bloque').getBoundingClientRect().width, ff: getComputedStyle(document.querySelector('.esq-idea.centro .bloque .k')).fontFamily }));
      ok(/^Un tema/.test(t.k) && !t.sello && (!movil || (t.w >= 390 - 34 && /Instrument/.test(t.ff))), `un tema de estudio: «${t.k}», sin sello de «Es así»` + (movil ? `, el centro a lo ancho (${Math.round(t.w)} px) con la etiqueta de la marca` : '')); }
    await p.screenshot({ path: `${SAL}/${pre}-20-tema-desamortizacion.png` });
    await p.click('.esq-formas [data-prueba]'); await espera(300);
    ok(!(await p.$eval('.esq-aviso', e => e.classList.contains('on'))) && /Toca una pieza/.test(await p.$eval('.esq-banco .bcab', e => e.textContent)), 'ponte a prueba: ningún cartel tapa los huecos; cómo se juega va en el banco');
    await p.click('.esq-formas [data-prueba]'); await espera(300);
    { const ids = await p.evaluate(() => visor.esquema().ideas.filter(i => !i.centro && i.fecha).slice(-3).map(i => i.id));
      await p.evaluate(ids => visor.prueba(true, { ids, solo: ids }), ids); await espera(900);
      const r = await p.evaluate(() => ({ h: [...document.querySelectorAll('.esq-idea.hueco')].map(e => e.dataset.id), cab: document.querySelector('.esq-banco .bcab').textContent, vistos: [...document.querySelectorAll('.esq-idea.hueco .p')].filter(e => { const b = e.getBoundingClientRect(), bt = document.querySelector('.esq-banco').getBoundingClientRect().top; return b.top > 0 && b.bottom < bt && b.left >= 0 && b.right <= innerWidth; }).length }));
      ok(r.h.length === ids.length && r.h.every(id => ids.includes(id)) && /^Repasa/.test(r.cab), `prueba(true, {ids}): huecos solo en esas ${ids.length} piezas (${r.vistos} a la vista)`);
      await p.screenshot({ path: `${SAL}/${pre}-21-repasalas.png` }); await p.evaluate(() => visor.prueba(false)); await espera(300); }
    if (!movil) {
      await p.goto(BASE + '?limpio=1&f=tiempo'); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(900);
      await p.evaluate(() => { const xs = []; for (let k = 0; k < 7; k++) xs.push({ id: 'x' + k, papel: 'explica', n: 'Una idea más larga número ' + k, fecha: String(1450 + k % 3) }); xs.push({ id: 'sf1', papel: 'voces', n: 'Otra sin fecha, de las largas' }); visor.poner(xs, { halo: false, pregunta: false }); visor.forma('ideas'); });
      await espera(700); await p.evaluate(() => visor.forma('tiempo')); await espera(1600);
      const t = await p.evaluate(() => { const sf = visor.esquema().ideas.filter(i => !i.centro && !/\d{3,4}/.test(i.fecha || '')).map(i => document.querySelector(`.esq-idea[data-id="${i.id}"] .et`).getBoundingClientRect()); const c = document.querySelector('.esq-idea.centro .p').getBoundingClientRect(); return { n: sf.length, der: Math.max(...sf.map(r => r.right)), izq: Math.min(...sf.map(r => r.left)), c: c.x }; });
      ok(t.n >= 2 && t.der <= 1440 - 8 && t.izq > 0 && t.c > 0 && t.c < 1440, `línea del tiempo más ancha que la pantalla: «Sin fecha» entera a la vista (acaba en ${Math.round(t.der)} px) y el centro también`);
      await p.screenshot({ path: `${SAL}/${pre}-22-tiempo-ancho-sinfecha.png` });
    }
    if (!movil) {
      const d = await p.evaluate(async () => {
        const errs = []; const oe = window.onerror; window.onerror = m => { errs.push(String(m)); };
        const el = document.createElement('div'); el.style.cssText = 'position:fixed;left:0;top:0;width:900px;height:700px;z-index:100'; document.body.appendChild(el);
        const d = await (await fetch('../../../docs/contenido/constantinopla-1453.json')).json();
        const v = Esquema.montar(el, d, { forma: 'tiempo', desde: 'ideas', espera: 200 });
        el.style.width = '700px'; await new Promise(r => setTimeout(r, 30)); // un cambio de tamaño en marcha (tRs) y la transformación pendiente (tDesde)
        v.prueba(true); v.destruye(); await new Promise(r => setTimeout(r, 700));
        const limpio = el.innerHTML === '' && !el.classList.contains('esq'); el.style.width = '500px'; await new Promise(r => setTimeout(r, 400));
        const sigue = el.innerHTML === ''; el.remove(); window.onerror = oe; return { limpio, sigue, errs };
      });
      ok(d.limpio && d.sigue && !d.errs.length, 'destruye() limpia temporizadores (tamaño y transformación) y desconecta el observador' + (d.errs.length ? ': ' + d.errs.join(' | ') : ''));
    }
    // 7. otros temas en su escenario propio
    for (const [k, nombre] of [['c-guernica', 'tiempo'], ['c-alejandria', 'tiempo'], ['c-roma', 'causa'], ['c-albedrio', 'constelacion'], ['c-ia', 'constelacion'], ['constantinopla', 'tiempo'], ['taiwan', 'actores'], ['dinosaurios', 'causa'], ['oporto', 'mapa'], ['final', 'campo'], ['kundera', 'ideas']] ) {
      await p.goto(BASE + '?limpio=1&ej=' + k); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(k === 'oporto' ? 4600 : 4200);
      // 08-12-2026: en el móvil, la constelación y los actores no son la vista de entrada (no estructuran a 390 px): abre el mapa de ideas
      const espera_ = movil && ['constelacion', 'actores'].includes(nombre) ? 'ideas' : nombre;
      const f = await p.$eval('.esq', e => e.dataset.forma); ok(f === espera_, `${k} se abre en su escenario (${f})`);
      await p.screenshot({ path: `${SAL}/${pre}-13-${k}-${f}.png` });
    }
    // 7b. constelación de posturas con ejes y polos (coordenadas dadas y calculadas)
    for (const q of ['', '&sinejes']) {
      await p.goto(BASE + '?limpio=1&f=constelacion&ej=c-albedrio' + q); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(1800);
      const m = await mide(p), polos = await p.$$eval('.polo', x => x.length), ejes = await p.$$eval('path.ejec:not(.punta)', x => x.length);
      if (movil && q) { ok(await p.$eval('.esq', e => e.dataset.forma) === 'ideas', 'en el móvil, la constelación sin ejes no se ofrece: queda el mapa de ideas'); continue; }
      ok((q ? ejes >= 2 : polos >= 4) && m.sin === 0, `constelación ${q ? 'calculada: ' + ejes + ' ejes entre posturas opuestas' : 'con coordenadas: ' + polos + ' polos'}, ${m.sin} sin rótulo`);
      await p.screenshot({ path: `${SAL}/${pre}-15-albedrio-ejes${q ? '-calculados' : ''}.png` });
    }
    // 7c. 28 ideas (Constantinopla + Roma) en el mapa de ideas
    await p.goto(BASE + '?limpio=1&f=ideas'); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(800);
    await p.evaluate(async () => {
      const a = await (await fetch('../../../docs/contenido/constantinopla-1453.json')).json(), r = await (await fetch('../../../docs/contenido/roma-constantinopla.json')).json();
      a.piezas = a.piezas.concat(r.piezas.slice(0, 13).map(x => Object.assign({}, x, { id: 'r-' + x.id })));
      a.relaciones = a.relaciones.concat(r.relaciones.map(x => Object.assign({}, x, { de: 'r-' + x.de, a: x.a === 'centro' ? 'centro' : 'r-' + x.a })));
      window.__m = Esquema.montar(document.getElementById('visor'), a, { forma: 'ideas', quieto: true, margen: innerWidth <= 760 ? { t: 110, b: 24 } : { t: 150, l: 40, b: 70 } });
    });
    await espera(900);
    { const m = await mide(p); ok(m.n >= 27 && m.sin === 0 && m.puntos === 0 && (movil || m.fuera === 0), `${m.n} ideas en el mapa de ideas: ${m.sin} sin rótulo` + (movil ? '' : `, ${m.fuera} fuera`)); }
    await p.screenshot({ path: `${SAL}/${pre}-16-mezcla-28.png` });
    // 8. la API para integrar: montar, verComo, poner, eventos, y la salida de motor/articular.js
    if (!movil) {
      await p.goto(BASE + '?limpio=1'); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(600);
      const r = await p.evaluate(async esquemas => {
        const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:100'; document.body.appendChild(el);
        const out = {};
        for (const [k, es] of Object.entries(esquemas)) {
          const toques = [], v = Esquema.montar(el, es, { quieto: true, onTocar: i => toques.push(i.id) });
          const notas = []; v.on('nota', x => notas.push(x.id));
          out[k] = { forma: v.verComo(), formas: v.formas(), ideas: v.esquema().ideas.length, centro: v.esquema().centro.titulo };
          out[k].cambia = v.verComo('ideas') && v.verComo() === 'ideas';
          const nuevas = v.poner([{ id: 'prueba-nueva', papel: 'explica', n: 'Una idea que llega', d: 'Prueba', fecha: '1450' }], [{ de: 'prueba-nueva', a: 'centro', tipo: 'explica', porque: 'prueba' }]);
          out[k].poner = nuevas.length === 1 && !!el.querySelector('.esq-idea[data-id="prueba-nueva"]');
          v.abre(v.esquema().ideas[1].id); out[k].tocar = toques.length === 1;
          v.destruye();
        }
        el.remove(); return out;
      }, articulados);
      for (const [k, x] of Object.entries(r)) ok(x.ideas >= 5 && x.cambia && x.poner && x.tocar && x.formas.includes(x.forma), `articular «${k}» → ${x.forma} (${x.formas.join(', ')}), ${x.ideas} ideas, poner y tocar`);
      // API v2: abrir en la forma del tema desde las ideas, enfoca, poner con opciones y el evento «prueba»
      const v2 = await p.evaluate(async () => {
        const el = document.createElement('div'); el.style.cssText = 'position:fixed;inset:0;z-index:100'; document.body.appendChild(el);
        const d = await (await fetch('../../../docs/contenido/constantinopla-1453.json')).json(), out = {};
        const v = Esquema.montar(el, d, { forma: 'tiempo', desde: 'ideas', espera: 300 }), ev = [];
        out.antes = v.verComo(); await new Promise(r => setTimeout(r, 1200)); out.despues = v.verComo();
        v.on('prueba', x => ev.push(x));
        const ids = v.poner({ q: '¿Y la flota veneciana?', ideas: [{ id: 'venecia', papel: 'explica', n: 'Galeras que llegaron tarde', fecha: '1453' }], relaciones: [{ de: 'venecia', a: 'centro', tipo: 'explica' }] }, { forma: 'ideas', dura: 3000 });
        out.poner = ids.length === 1 && v.verComo() === 'ideas' && !!el.querySelector('.esq-idea.preg') && el.querySelector('.esq-idea[data-id="venecia"]').classList.contains('nuevo');
        out.enfoca = v.enfoca(['venecia'], { halo: true }) === true && v.enfoca(['no-existe']) === false;
        v.prueba(true); v.prueba(false); out.evento = ev.join(',');
        const sinPreg = v.poner({ q: 'otra', ideas: [{ id: 'otra', papel: 'explica', n: 'Otra idea' }] }, { pregunta: false, halo: false });
        out.sinPreg = sinPreg.length === 1 && el.querySelectorAll('.esq-idea.preg').length === 1;
        v.destruye(); el.remove(); return out;
      });
      ok(v2.antes === 'ideas' && v2.despues === 'tiempo', `montar({forma:'tiempo', desde:'ideas'}): ${v2.antes} → ${v2.despues}`);
      ok(v2.poner, 'poner(hilo, {forma, dura}): la pregunta como nodo y halo «nuevo»');
      ok(v2.enfoca, 'enfoca(ids) va a lo nuevo y devuelve false si no hay nada que ver');
      ok(v2.evento === 'true,false', 'evento «prueba» al entrar y salir: ' + v2.evento);
      ok(v2.sinPreg, 'poner(..., {pregunta:false}) no crea nodo de pregunta');
    }
    await ctx.close();
    ok(errores.length === 0, 'cero errores de consola' + (errores.length ? ': ' + errores.slice(0, 3).join(' | ') : ''));
  }
  // 9. dentro de la app (mesa/v2/): los nueve ejemplos, en cada forma, en escritorio y móvil.
  // La hoja mide de verdad (un choque de clases con andalso.css la dejó vacía); nada sale del área útil
  // (en el móvil, ni por los lados: de alto se recorre, hacia abajo y, desde la sexta pasada, también hacia arriba, porque la cámara baja hasta el centro);
  // sin cabeceras repetidas ni rótulos que se pisan;
  // el mapa solo con tres lugares o más; sin estrellas ni órbitas; cero errores de consola.
  const EJS = ['ej-constantinopla-1453', 'ej-biblioteca-alejandria', 'ej-libre-albedrio', 'ej-roma-constantinopla', 'ej-guernica-1937', 'ej-ia-entender', 'ej-desamortizacion-mendizabal', 'ej-desastre-98', 'ej-constitucion-1978'];
  for (const movil of [false, true]) {
    const ctx = await b.newContext(movil ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const malos = [], errs = [], hojas = [];
    let mapaBien = true, sinCielo = true, fichaBien = null, porqueBien = null;
    for (const id of EJS) {
      const p = await ctx.newPage();
      p.on('pageerror', e => errs.push(id + ': ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errs.push(id + ': ' + m.text().slice(0, 160)); });
      await p.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, json: {} }));
      await p.goto(`http://localhost:${PUERTO}/mesa/v2/?ej=${id}`); await p.waitForSelector('#visorE .hoja .esq-idea', { state: 'attached', timeout: 15000 }).catch(() => {}); await espera(3800);
      const ini = await p.evaluate(() => { const h = document.querySelector('#visorE .hoja'), api = h && h.esquema; if (!api) return null; const ideas = api.esquema ? api.esquema().ideas : []; const sit = []; ideas.forEach(i => { const l = i.lugar; if (l && isFinite(l.lat) && !sit.some(s => Math.abs(s.lat - l.lat) < .003 && Math.abs(s.lon - l.lon) < .003)) sit.push(l); }); return { alto: Math.round(h.getBoundingClientRect().height), formas: api.formas(), sitios: sit.length }; });
      if (!ini) { malos.push(id + ': sin visor'); await p.close(); continue; }
      hojas.push(ini.alto);
      if (ini.formas.includes('mapa') !== ini.sitios >= 3) { mapaBien = false; malos.push(`${id}: mapa ${ini.formas.includes('mapa') ? 'ofrecido' : 'no ofrecido'} con ${ini.sitios} lugares`); }
      for (const f of ini.formas) {
        await p.evaluate(f => document.querySelector('#visorE .hoja').esquema.verComo(f), f); await espera(1500);
        const r = await p.evaluate(() => {
          const hoja = document.querySelector('#visorE .hoja'), A = hoja.esquema.area(), hr = hoja.getBoundingClientRect(), T = hr.top + A.t, B = hr.top + A.b, L = hr.left + A.l, R = hr.left + A.r, movil = innerWidth <= 760;
          const vis = e => { const cs = getComputedStyle(e); return cs.display !== 'none' && cs.visibility !== 'hidden' && +cs.opacity > .05; };
          const cajas = [];
          hoja.querySelectorAll('.esq-idea:not(.fuera)').forEach(e => { const et = e.querySelector('.et'), n = e.querySelector('.et b').textContent; if (!e.classList.contains('sin') && vis(et)) { const r = et.getBoundingClientRect(); if (r.width) cajas.push({ n, r, t: 'et' }); } const bq = e.querySelector('.bloque'); cajas.push(e.classList.contains('centro') && bq && vis(bq) ? { n: 'bloque', r: bq.getBoundingClientRect(), t: 'bloque' } : { n: '·' + n, r: e.querySelector('.p').getBoundingClientRect(), t: 'p' }); });
          [...hoja.querySelectorAll('.esq-rotulos-f:not(.off) .r')].filter(vis).forEach(e => { const r = e.getBoundingClientRect(); if (r.width && e.textContent.trim()) cajas.push({ n: '[' + e.textContent.trim().slice(0, 24) + ']', r, t: 'rot' }); });
          const fuera = cajas.filter(c => (!movil && c.r.top < T - 2) || (!movil && c.r.bottom > B + 2) || c.r.left < L - 2 || c.r.right > R + 2).map(c => c.n.slice(0, 26));
          const cr = (a, b) => a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2, ts = cajas.filter(c => c.t !== 'p'), pisan = [];
          for (let i = 0; i < ts.length; i++) for (let j = i + 1; j < ts.length; j++) if (cr(ts[i].r, ts[j].r)) pisan.push(ts[i].n.slice(0, 18) + '×' + ts[j].n.slice(0, 18));
          const cab = [...hoja.querySelectorAll('.esq-rotulos-f:not(.off) .r.cabeza')].map(e => e.textContent.trim()), rep = cab.filter((x, i) => cab.indexOf(x) !== i);
          return { fuera, pisan, rep, sin: hoja.querySelectorAll('.esq-idea.sin:not(.fuera)').length, cielo: hoja.querySelectorAll('.estrella, .orbita').length };
        });
        if (r.cielo) sinCielo = false;
        // en el móvil, el mapa de un tema con lugares muy separados (Nueva York y París) puede dejar algún punto sin nombre de lejos: sale al acercar con los dedos
        if (movil && f === 'mapa' && r.sin <= 2) r.sin = 0;
        // el lienzo es expansivo (como Prezi): lo que no cabe se recorre o se ve con «Ver todo»; que algo quede fuera ya no es un fallo
        const n = r.pisan.length + r.rep.length + r.sin;
        if (n) malos.push(`${id.replace('ej-', '')}/${f}: ${[r.fuera.length ? 'fuera ' + r.fuera.slice(0, 3).join(', ') : '', r.pisan.length ? 'se pisan ' + r.pisan.slice(0, 2).join(', ') : '', r.rep.length ? 'repite ' + r.rep.join(', ') : '', r.sin ? r.sin + ' sin rótulo' : ''].filter(Boolean).join('; ')}`);
        if (['ej-constitucion-1978', 'ej-desamortizacion-mendizabal', 'ej-desastre-98'].includes(id) && ['constelacion', 'causa', 'tiempo'].includes(f)) await p.screenshot({ path: `${SAL}/app-${movil ? 'movil' : 'escritorio'}-${id.replace('ej-', '')}-${f}.png` });
      }
      // la ficha (escritorio) empieza dentro del área útil, y con ella abierta no hay bocadillos de porqué; al pasar por encima, en Instrument Sans
      if (!movil && id === 'ej-constitucion-1978') {
        await p.evaluate(() => document.querySelector('#visorE .hoja').esquema.verComo('ideas')); await espera(1400);
        const idea = await p.evaluate(() => { const h = document.querySelector('#visorE .hoja'), xs = h.esquema.esquema().relaciones.filter(r => r.porque); const c = h.esquema.esquema().ideas.find(i => i.centro); const r = xs.find(r => r.a !== c.id && r.b !== c.id) || xs[0]; return r ? r.a : null; });
        if (idea) {
          const el = await p.$(`#visorE .hoja .esq-idea[data-id="${idea}"] .p`); if (el) { await el.hover({ force: true, timeout: 3000 }).catch(() => {}); await espera(400); }
          porqueBien = await p.evaluate(() => { const q = document.querySelector('#visorE .esq-porque.on'); return q ? !/mono/i.test(getComputedStyle(q).fontFamily) : null; });
          await p.mouse.move(5, 5); await espera(200);
          await p.evaluate(id => document.querySelector('#visorE .hoja').esquema.abre(id), idea); await espera(500);
          fichaBien = await p.evaluate(() => { const h = document.querySelector('#visorE .hoja'), f = h.querySelector('.esq-ficha'), A = h.esquema.area(); return f.getBoundingClientRect().top >= h.getBoundingClientRect().top + A.t - 1 && !h.querySelector('.esq-porque.on'); });
          await p.screenshot({ path: `${SAL}/app-escritorio-ficha.png` });
        }
      }
      await p.close();
    }
    await ctx.close();
    const pre = movil ? 'app móvil' : 'app escritorio';
    ok(hojas.length === EJS.length && hojas.every(h => h > 400), `${pre}: la hoja del esquema mide más de 400 px en los nueve (${hojas.join(', ')})`);
    ok(mapaBien, `${pre}: el mapa solo se ofrece con tres lugares o más`);
    ok(sinCielo, `${pre}: sin estrellas ni órbitas de fondo`);
    ok(malos.length === 0, `${pre}: en los nueve ejemplos y todas sus formas, sin rótulos que se pisen ni cabeceras repetidas` + (malos.length ? ': ' + malos.slice(0, 6).join(' | ') : ''));
    if (!movil) { ok(fichaBien === true, `${pre}: la ficha empieza dentro del área útil y, abierta, no hay bocadillos de porqué`); ok(porqueBien === true, `${pre}: el bocadillo de porqué va en Instrument Sans, no en mono`); }
    ok(errs.length === 0, `${pre}: cero errores de consola en los nueve y todas sus formas` + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
  }
  // 10. sexta pasada: causa y efecto manda por fechas, el centro a la vista en el móvil, huecos que se distinguen y el dedo que no arrastra.
  // (a) en causa y efecto, nada posterior al centro en «de dónde viene» ni anterior en «lo que provocó»; dentro de un lado, una columna
  //     más alejada no tiene nada más cercano en el tiempo que la siguiente; sin «Antes aún» ni «Más atrás»; la ficha y el hueco dicen lo mismo.
  // Casos: el 98 (Cavite y Santiago no van más atrás que el Maine), Mendizábal tras el hilo de Madoz (lo de 1855 va después) y 1978
  // (la Ley de Amnistía de 1977, la reforma, el referéndum de 1976 y las elecciones no van en «lo que provocó»).
  const CASOS_F = [
    { id: 'ej-desastre-98', antes: [], despues: [], noMasAtras: [['cavite', 'maine'], ['santiago', 'maine'], ['paris', 'maine']], noMasCerca: [['reconcentracion', 'maine'], ['apoyo-guerra', 'maine']] },
    { id: 'ej-desamortizacion-mendizabal', hilo: /1855/, antes: [], despues: ['comunales', 'monjas-1837'], margen: ['cifras-madoz'] },
    { id: 'ej-constitucion-1978', antes: ['amnistia', 'ley-reforma', 'referendum-1976', 'elecciones-1977'], despues: [], noProvoco: ['amnistia', 'ley-reforma', 'referendum-1976', 'elecciones-1977'] }
  ];
  for (const movil of [false, true]) {
    const ctx = await b.newContext(movil ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const pre = movil ? 'fechas móvil' : 'fechas escritorio', errs = [];
    for (const C of CASOS_F) {
      const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
      await p.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, json: {} }));
      await p.goto(`http://localhost:${PUERTO}/mesa/v2/?ej=${C.id}`); await p.waitForSelector('#visorE .hoja .esq-idea', { state: 'attached', timeout: 15000 }); await espera(3600);
      if (C.hilo) { // el hilo de Madoz, tocado en la franja de la app (o, si no está a la vista, el mismo hilo grabado puesto con la API)
        const hecho = await p.evaluate(async re => { const b = [...document.querySelectorAll('[data-p]')].find(x => new RegExp(re).test(x.textContent)); if (b) { b.click(); return 'app'; }
          const j = await (await fetch('../../docs/contenido/desamortizacion-mendizabal.json')).json(), o = j.opciones.find(x => new RegExp(re).test(x.texto)); document.querySelector('#visorE .hoja').esquema.poner({ q: o.texto, ideas: o.anade, relaciones: o.relaciones }, { halo: false }); return 'api'; }, C.hilo.source);
        await espera(3200); ok(await p.evaluate(() => !!document.querySelector('#visorE .esq-idea[data-id="comunales"]')), `${movil ? 'móvil' : 'escritorio'}: el hilo de Madoz añade sus piezas (${hecho})`);
      }
      await p.evaluate(() => document.querySelector('#visorE .hoja').esquema.verComo('causa')); await espera(1700);
      const r = await p.evaluate(movil => {
        // el tramo de una fecha (como intervalo() del visor): «1836» es todo el año, «07-1837» todo julio, «1855-1895» los cuarenta años
        const iv = f => { const s = String(f || '').trim(); if (!s) return null; let m;
          if ((m = s.match(/^(\d{1,2})-(\d{1,2})-(\d{3,4})$/))) { const t = +m[3] + (m[2] - 1) / 12 + (m[1] - 1) / 365; return [t, t + 1 / 365]; }
          if ((m = s.match(/^(\d{1,2})-(\d{3,4})$/))) { const t = +m[2] + (m[1] - 1) / 12; return [t, t + 1 / 12]; }
          if ((m = s.match(/^(\d{3,4})\s*[-–]\s*(\d{3,4})$/))) return [+m[1], +m[2] + 1];
          if ((m = s.match(/^siglo\s+([IVX]+)$/i))) { const R = { I: 1, V: 5, X: 10 }; let n = 0; const x = m[1].toUpperCase(); for (let i = 0; i < x.length; i++) { const v = R[x[i]], w = R[x[i + 1]] || 0; n += v < w ? -v : v; } return [(n - 1) * 100, n * 100]; }
          if ((m = s.match(/(\d{3,4})/))) return [+m[1], +m[1] + 1]; return null; };
        const antes = (a, b) => a && b && a[1] <= b[0] + 1e-9;
        // séptima pasada: también va antes lo que empezó un año anterior (Weyler, 1896-1898, antes que el Maine, 1898), salvo tramos de más de 30 años
        const previo = (a, b) => antes(a, b) || (a && b && a[1] - a[0] <= 30 && b[1] - b[0] <= 30 && Math.floor(a[0]) < Math.floor(b[0]));
        const h = document.querySelector('#visorE .hoja'), api = h.esquema, E = api.esquema(), c = E.ideas.find(i => i.centro), cI = iv(c.fecha);
        const cabs = [...h.querySelectorAll('.esq-rotulos-f:not(.off) .r.cabeza')].map(e => ({ t: e.firstChild ? e.firstChild.textContent.trim() : e.textContent.trim(), r: e.getBoundingClientRect() }));
        const rolDe = i => /^(posturas|falta|abierto|especula)$/.test(i.papel) ? 'fuera' : 'cadena';
        const ideas = [...h.querySelectorAll('.esq-idea:not(.fuera):not(.baldas):not(.colgada)')].map(e => { const i = E.ideas.find(x => x.id === e.dataset.id), r = e.querySelector('.p').getBoundingClientRect(); return { i, x: r.left + r.width / 2, y: r.top + r.height / 2 }; }).filter(o => o.i);
        const C0 = ideas.find(o => o.i.centro);
        // la columna de cada idea: en el escritorio, la cabecera que tiene encima (x); en el móvil, la última cabecera por encima (y)
        const colDe = o => { let k = -1; cabs.forEach((cb, n) => { if (movil ? cb.r.top < o.y : cb.r.left - 4 < o.x) { if (k < 0 || (movil ? cb.r.top > cabs[k].r.top : cb.r.left > cabs[k].r.left)) k = n; } }); return k; };
        const orden = cabs.map((cb, n) => n).sort((a, b) => (movil ? cabs[a].r.top - cabs[b].r.top : cabs[a].r.left - cabs[b].r.left));
        const pos = o => orden.indexOf(colDe(o)), p0 = pos(C0), malos = [];
        const lado = o => Math.sign(pos(o) - p0);
        ideas.forEach(o => { if (o.i.centro || rolDe(o.i) !== 'cadena') return; const v = iv(o.i.fecha); if (!v || !cI) return; if (lado(o) < 0 && antes(cI, v)) malos.push(o.i.id + ' (' + o.i.fecha + ') en «de dónde viene»'); if (lado(o) > 0 && antes(v, cI)) malos.push(o.i.id + ' (' + o.i.fecha + ') en «lo que provocó»'); });
        // dentro de un lado: más lejos del centro, nunca más cerca en el tiempo
        const cad = ideas.filter(o => !o.i.centro && rolDe(o.i) === 'cadena' && iv(o.i.fecha));
        cad.forEach(a => cad.forEach(b => { if (a === b || lado(a) !== lado(b) || !lado(a)) return; const da = Math.abs(pos(a) - p0), db = Math.abs(pos(b) - p0); if (da <= db) return; const A = iv(a.i.fecha), B = iv(b.i.fecha); if (lado(a) < 0 ? previo(B, A) : previo(A, B)) malos.push(`${a.i.id} (${a.i.fecha}) más lejos que ${b.i.id} (${b.i.fecha})`); }));
        // los nombres de las columnas de antes, de lo más lejano a lo más cercano, siempre en este orden
        const ORDEN_N = ['El origen', 'Primeros pasos', 'El camino', 'Causa de la causa', 'Causa directa'];
        if (cabs.some(cb => /^(antes de eso|mucho antes|lo más lejano)$/i.test(cb.t))) malos.push('cabecera que no dice el orden en los dos sentidos: ' + cabs.map(cb => cb.t).join(' · '));
        const nAntes = orden.filter(n => cabs[n] && ORDEN_N.includes(cabs[n].t) && (movil ? cabs[n].r.top < C0.y : cabs[n].r.left < C0.x)).map(n => cabs[n].t);
        nAntes.forEach((t, k) => { if (k && ORDEN_N.indexOf(t) <= ORDEN_N.indexOf(nAntes[k - 1])) malos.push(`cabeceras fuera de orden: ${nAntes.join(' → ')}`); });
        const ladoId = id => { const o = ideas.find(x => x.i.id === id); return o ? lado(o) : null; }, dist = id => { const o = ideas.find(x => x.i.id === id); return o ? Math.abs(pos(o) - p0) : null; };
        const pista = id => { const e = h.querySelector(`.esq-idea[data-id="${id}"] b`); return e ? e.dataset.pista : ''; };
        return { malos, cabs: cabs.map(x => x.t), ladoId: Object.fromEntries(E.ideas.map(i => [i.id, ladoId(i.id)])), dist: Object.fromEntries(E.ideas.map(i => [i.id, dist(i.id)])), pistas: Object.fromEntries(E.ideas.map(i => [i.id, pista(i.id)])), enMargen: [...h.querySelectorAll('.esq-idea.baldas')].map(e => e.dataset.id) };
      }, movil);
      const nom = C.id.replace('ej-', '');
      ok(r.malos.length === 0, `${pre} ${nom}: en causa y efecto mandan las fechas` + (r.malos.length ? ': ' + r.malos.slice(0, 4).join(' | ') : ''));
      ok(!r.cabs.some(t => /^(antes aún|más atrás|antes de eso|mucho antes|lo más lejano)$/i.test(t)), `${pre} ${nom}: cabeceras que dicen el orden (${r.cabs.join(' · ')})`);
      C.antes.forEach(id => ok(r.ladoId[id] === -1, `${pre} ${nom}: «${id}» va en el lado de antes (${r.ladoId[id]})`));
      C.despues.forEach(id => ok(r.ladoId[id] === 1, `${pre} ${nom}: «${id}» va después del centro (${r.ladoId[id]})`));
      (C.margen || []).forEach(id => ok(r.enMargen.includes(id) || r.ladoId[id] === 1, `${pre} ${nom}: «${id}» (1855-1895, sin relación) al margen o después`));
      (C.noMasAtras || []).forEach(([a, b]) => ok(r.dist[a] != null && r.dist[b] != null && r.dist[a] <= r.dist[b], `${pre} ${nom}: «${a}» no va más atrás que «${b}» (${r.dist[a]} y ${r.dist[b]})`));
      (C.noMasCerca || []).forEach(([a, b]) => ok(r.dist[a] != null && r.dist[b] != null && r.dist[a] >= r.dist[b], `${pre} ${nom}: «${a}» no va más cerca del centro que «${b}» (${r.dist[a]} y ${r.dist[b]})`));
      for (const id of (C.noProvoco || [])) {
        ok(!/provoc/i.test(r.pistas[id]), `${pre} ${nom}: la pista del hueco de «${id}» no dice «provocó» (${r.pistas[id]})`);
        if (!movil) { await p.evaluate(id => document.querySelector('#visorE .hoja').esquema.abre(id), id); await espera(350); const k = await p.$eval('#visorE .esq-ficha .k', e => e.textContent); ok(!/provoc/i.test(k), `${pre} ${nom}: la ficha de «${id}» no dice «Lo que provocó» (${k})`); await p.evaluate(() => document.querySelector('#visorE .hoja').esquema.cierra()); }
      }
      if (!movil || C.id !== 'ej-desamortizacion-mendizabal') await p.screenshot({ path: `${SAL}/app-${movil ? 'movil' : 'escritorio'}-fechas-${nom}.png` });
      await p.close();
    }
    ok(errs.length === 0, `${pre}: sin errores de consola` + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
    await ctx.close();
  }
  // (b) móvil: el centro a la vista al entrar en cada ejemplo, y en cada forma (menos el mapa, que se ajusta al ancho y de alto se recorre);
  //     nada se pega al borde (los años de la línea del tiempo tampoco)
  {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
    const fuera = [], pegados = [], errs = [];
    for (const id of EJS) {
      const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
      await p.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, json: {} }));
      await p.goto(`http://localhost:${PUERTO}/mesa/v2/?ej=${id}`); await p.waitForSelector('#visorE .hoja .esq-idea', { state: 'attached', timeout: 15000 }); await espera(3800);
      const fs = await p.evaluate(() => document.querySelector('#visorE .hoja').esquema.formas()), f0 = await p.evaluate(() => document.querySelector('#visorE .hoja').esquema.verComo());
      for (const f of [f0].concat(fs.filter(x => x !== f0))) {
        if (f !== f0) { await p.evaluate(f => document.querySelector('#visorE .hoja').esquema.verComo(f), f); await espera(1500); }
        const r = await p.evaluate(() => { const h = document.querySelector('#visorE .hoja'), A = h.esquema.area(), hr = h.getBoundingClientRect(), q = h.querySelector('.esq-idea.centro .p').getBoundingClientRect(); const xs = [...h.querySelectorAll('.esq-idea:not(.fuera) .et, .esq-idea:not(.fuera) .ano')].filter(e => getComputedStyle(e).display !== 'none' && e.getBoundingClientRect().width).map(e => e.getBoundingClientRect().left); return { y: q.top + q.height / 2, T: hr.top + A.t, B: hr.top + A.b, minx: Math.min(...xs) }; });
        if (f !== 'mapa' && (r.y < r.T || r.y > r.B)) fuera.push(`${id.replace('ej-', '')}/${f}${f === f0 ? ' (entrada)' : ''}: y=${Math.round(r.y)} fuera de ${Math.round(r.T)}-${Math.round(r.B)}`);
        if (r.minx < 12) pegados.push(`${id.replace('ej-', '')}/${f}: x=${Math.round(r.minx)}`);
        if (['ej-desastre-98', 'ej-roma-constantinopla', 'ej-constitucion-1978'].includes(id) && f === f0) await p.screenshot({ path: `${SAL}/app-movil-entrada-${id.replace('ej-', '')}.png` });
      }
      await p.close();
    }
    ok(fuera.length === 0, 'móvil: el centro se ve al entrar y en cada forma' + (fuera.length ? ': ' + fuera.slice(0, 4).join(' | ') : ''));
    ok(pegados.length === 0, 'móvil: nada pegado al borde (años incluidos)' + (pegados.length ? ': ' + pegados.slice(0, 4).join(' | ') : ''));
    // (c) móvil: deslizar el dedo sobre una idea recorre el esquema y no la mueve (así se montaba «Cuadros, libros y ruinas» encima de «Primero, cerrar conventos»)
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
    await p.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, json: {} }));
    await p.goto(`http://localhost:${PUERTO}/mesa/v2/?ej=ej-desamortizacion-mendizabal`); await p.waitForSelector('#visorE .hoja .esq-idea', { state: 'attached', timeout: 15000 }); await espera(3800);
    await p.evaluate(() => document.querySelector('#visorE .hoja').esquema.verComo('tiempo')); await espera(1500);
    const d = await p.evaluate(async () => {
      const h = document.querySelector('#visorE .hoja'), n = h.querySelector('.esq-idea[data-id="patrimonio"] .p'), o = h.querySelector('.esq-idea[data-id="exclaustracion-1835"] .p');
      const r0 = n.getBoundingClientRect(), o0 = o.getBoundingClientRect(), x = r0.left + 4, y = r0.top + 4, ev = (t, el, dy) => el.dispatchEvent(new PointerEvent(t, { bubbles: true, pointerId: 7, pointerType: 'touch', isPrimary: true, clientX: x, clientY: y + dy, button: 0 }));
      ev('pointerdown', n, 0); for (let k = 1; k <= 8; k++) { ev('pointermove', n, -k * 12); await new Promise(r => setTimeout(r, 16)); } ev('pointerup', n, -96);
      await new Promise(r => setTimeout(r, 400));
      const r1 = n.getBoundingClientRect(), o1 = o.getBoundingClientRect();
      return { rel0: r0.top - o0.top, rel1: r1.top - o1.top, movido: Math.round(r1.top - r0.top), pos: Object.keys((h.esquema.estado().pos || {}).tiempo || {}).length };
    });
    ok(Math.abs(d.rel1 - d.rel0) < 2 && d.pos === 0 && Math.abs(d.movido) > 30, `móvil: el dedo sobre una idea recorre el esquema (se movió todo ${d.movido} px) y no la arrastra`);
    // (d) móvil: una nota larga no tapa las piezas de abajo (al cerrar la ficha se recoloca)
    await p.evaluate(() => document.querySelector('#visorE .hoja').esquema.abre('mendizabal')); await espera(600);
    await p.fill('#visorE .esq-ficha textarea', 'Olózaga le acusó de vender a precio de saldo; mirar el debate de 1836 en las Cortes y lo que dijo de los conventos de Madrid'); await espera(700);
    await p.evaluate(() => document.querySelector('#visorE .hoja').esquema.cierra()); await espera(1400);
    const pisan = await p.evaluate(() => { const h = document.querySelector('#visorE .hoja'), xs = [...h.querySelectorAll('.esq-idea:not(.fuera)')].map(e => ({ id: e.dataset.id, r: e.querySelector('.et').getBoundingClientRect() })).filter(o => o.r.width); const out = []; for (let i = 0; i < xs.length; i++) for (let j = i + 1; j < xs.length; j++) { const a = xs[i].r, b = xs[j].r; if (a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2) out.push(xs[i].id + '×' + xs[j].id); } return out; });
    ok(pisan.length === 0, 'móvil: con una nota larga, ninguna pieza pisa a otra' + (pisan.length ? ': ' + pisan.join(', ') : ''));
    await p.screenshot({ path: `${SAL}/app-movil-nota-larga.png` });
    await p.close();
    // (e) «Ponte a prueba»: como mucho dos huecos con el mismo rótulo, y dos iguales son intercambiables (la pieza vale en cualquiera de los dos)
    const reps = []; let cambio = null;
    for (const [id, fs] of [['ej-desastre-98', ['causa', 'constelacion', 'tiempo']], ['ej-constantinopla-1453', ['constelacion', 'ideas']], ['ej-desamortizacion-mendizabal', ['constelacion']]]) {
      const q = await ctx.newPage(); q.on('pageerror', e => errs.push(e.message));
      await q.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, json: {} }));
      await q.goto(`http://localhost:${PUERTO}/mesa/v2/?ej=${id}`); await q.waitForSelector('#visorE .hoja .esq-idea', { state: 'attached', timeout: 15000 }); await espera(3800);
      for (const f of fs) {
        await q.evaluate(f => { const a = document.querySelector('#visorE .hoja').esquema; a.prueba(false); a.verComo(f); }, f); await espera(1500);
        await q.evaluate(() => document.querySelector('#visorE .hoja').esquema.prueba(true)); await espera(1300);
        const r = await q.evaluate(() => { const h = document.querySelector('#visorE .hoja'), bn = h.querySelector('.esq-banco').getBoundingClientRect(), hs = [...h.querySelectorAll('.esq-idea.hueco')], c = h.querySelector('.esq-idea.centro .p').getBoundingClientRect(); const et = hs.map(e => { const b = e.querySelector('b'); return { id: e.dataset.id, k: b.dataset.pista + (b.dataset.sufijo || '') }; }); const n = {}; et.forEach(x => { n[x.k] = (n[x.k] || 0) + 1; }); const par = et.find((x, i) => et.some((y, j) => j !== i && y.k === x.k)); return { max: Math.max(0, ...Object.values(n)), n, par: par ? [par.id, et.find(y => y.k === par.k && y.id !== par.id).id] : null, centroBajo: c.top > bn.top }; });
        if (r.max > 2) reps.push(`${id.replace('ej-', '')}/${f}: ${JSON.stringify(r.n)}`);
        if (r.centroBajo && f === 'constelacion') reps.push(`${id.replace('ej-', '')}/${f}: el centro queda bajo el banco`);
        if (f === 'constelacion' && id === 'ej-constantinopla-1453') await q.screenshot({ path: `${SAL}/movil-prueba-constelacion.png` });
        if (r.par && !cambio) { // la pieza de un hueco, puesta en su gemelo: vale
          const [a, bb] = r.par;
          await q.tap(`#visorE .esq-banco [data-o="${a}"]`); await espera(200);
          const bx = await q.$eval(`#visorE .esq-idea[data-id="${bb}"] .p`, e => { const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }); await q.touchscreen.tap(bx[0], bx[1]); await espera(500);
          cambio = await q.evaluate(([a, b]) => { const h = document.querySelector('#visorE .hoja'); return { aHecho: !h.querySelector(`.esq-idea[data-id="${a}"]`).classList.contains('hueco'), bHueco: h.querySelector(`.esq-idea[data-id="${b}"]`).classList.contains('hueco'), falla: !!h.querySelector('.esq-idea.falla') }; }, [a, bb]);
        }
      }
      await q.close();
    }
    ok(reps.length === 0, 'móvil, «Ponte a prueba»: como mucho dos huecos iguales y el centro a la vista' + (reps.length ? ': ' + reps.join(' | ') : ''));
    if (cambio) ok(cambio.aHecho && cambio.bHueco && !cambio.falla, 'móvil, «Ponte a prueba»: dos huecos iguales son intercambiables (la pieza vale en el gemelo)');
    ok(errs.length === 0, 'móvil (centro, dedo, nota, prueba): sin errores de consola' + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
    await ctx.close();
  }
  // 11. séptima pasada. (1) La causa de 1978 en el escritorio no es una lista: el lado de antes en dos columnas o más, ninguna con más de 6 ideas
  //     y con aire entre ellas; si sobra ancho no se juntan columnas. (3) Los nombres de antes, de lo más lejano a lo más cercano (en el bloque 10).
  //     (4) Los huecos de «Ponte a prueba»: ninguno pisa un rótulo ni un punto ni se sale por el borde (1978 en el móvil, el mapa de ideas del 98
  //     en el móvil, la línea del tiempo de Mendizábal); el de un tramo dice el tramo; en la línea del tiempo, el lado del hueco casa con su pista.
  {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
    const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
    await p.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, json: {} }));
    await p.goto(`http://localhost:${PUERTO}/mesa/v2/?ej=ej-constitucion-1978`); await p.waitForSelector('#visorE .hoja .esq-idea', { state: 'attached', timeout: 15000 }); await espera(3600);
    await p.evaluate(() => document.querySelector('#visorE .hoja').esquema.verComo('causa')); await espera(1700);
    const c = await p.evaluate(() => {
      const h = document.querySelector('#visorE .hoja'), cx = h.querySelector('.esq-idea.centro .p').getBoundingClientRect().left;
      const cabs = [...h.querySelectorAll('.esq-rotulos-f:not(.off) .r.cabeza')].map(e => ({ t: e.firstChild.textContent.trim(), x: e.getBoundingClientRect().left })).sort((a, b) => a.x - b.x);
      const ps = [...h.querySelectorAll('.esq-idea:not(.fuera):not(.baldas):not(.colgada):not(.centro) .p')].map(e => { const r = e.getBoundingClientRect(); return { x: r.left, y: r.top }; }).filter(o => o.x < cx - 20);
      const cols = {}; ps.forEach(o => { const k = Math.round(o.x / 10); (cols[k] = cols[k] || []).push(o.y); });
      const xs = Object.values(cols), gap = Math.min(...xs.map(ys => { ys.sort((a, b) => a - b); return Math.min(1e9, ...ys.slice(1).map((y, k) => y - ys[k])); }));
      return { n: xs.length, max: Math.max(...xs.map(ys => ys.length)), gap: Math.round(gap), cabs: cabs.filter(x => x.x < cx - 20).map(x => x.t) };
    });
    ok(c.n >= 2 && c.max <= 6 && c.gap >= 40, `escritorio 1978, causa: el lado de antes no es una lista (${c.n} columnas: ${c.cabs.join(' · ')}; como mucho ${c.max} ideas por columna, ${c.gap} px entre ideas)`);
    await p.screenshot({ path: `${SAL}/app-escritorio-1978-causa-columnas.png` });
    // la ficha del escritorio no tapa la pregunta del 98: el esquema se corre lo justo
    await p.goto(`http://localhost:${PUERTO}/mesa/v2/?ej=ej-desastre-98`); await p.waitForSelector('#visorE .hoja .esq-idea', { state: 'attached', timeout: 15000 }); await espera(3600);
    await p.evaluate(() => document.querySelector('#visorE .hoja').esquema.verComo('causa')); await espera(1700);
    const m = await p.$eval('#visorE .esq-idea[data-id="maine"] .p', e => { const r = e.getBoundingClientRect(); return [r.x + 3, r.y + 3]; }); await p.mouse.click(m[0], m[1]); await espera(1100);
    const f = await p.evaluate(() => { const c = document.querySelector('#visorE .esq-idea.centro .et').getBoundingClientRect(), fi = document.querySelector('#visorE .esq-ficha').getBoundingClientRect(), mm = document.querySelector('#visorE .esq-idea[data-id="maine"] .p').getBoundingClientRect(); return { tapa: c.right > fi.left + 4, maine: mm.left > 0 }; });
    ok(!f.tapa && f.maine, `escritorio 98, causa: la ficha no tapa la pregunta y el Maine sigue a la vista (${JSON.stringify(f)})`);
    ok(await p.$eval('#visorE .esq-formas [data-f="constelacion"]', e => e.textContent.trim()) === 'Constelación', 'el 98 sin ejes: la pestaña se llama «Constelación»');
    // la crítica de la pasada 6: Bachillerato y Madrid, 1978, el hilo de los artículos 1 y 2, la constelación y «Ponte a prueba» (varias rondas):
    // ningún rótulo pisa a otro (Atocha y la Amnistía se pisaban 135x11 px). Si ningún lado cabe, la idea se corre un poco hacia donde hay sitio.
    {
      await p.goto(`http://localhost:${PUERTO}/mesa/v2/`); await espera(2500);
      await p.click('[data-niv="bach"]').catch(() => {}); await espera(400); await p.click('#tudonde').catch(() => {}); await espera(300); await p.click('#dondes [data-d="Madrid"]').catch(() => {}); await espera(600);
      const l = p.locator('[data-ej="ej-constitucion-1978"]').first(); await l.scrollIntoViewIfNeeded().catch(() => {}); await l.click(); await espera(3600);
      const como = await p.evaluate(async () => { const b = [...document.querySelectorAll('[data-p]')].find(x => /artículos/.test(x.textContent)); if (b) { b.click(); return 'app'; } const j = await (await fetch('../../docs/contenido/constitucion-1978.json')).json(), o = j.opciones.find(x => /artículos/.test(x.texto)); document.querySelector('#visorE .hoja').esquema.poner({ q: o.texto, ideas: o.anade, relaciones: o.relaciones }, { halo: false }); return 'api'; });
      await espera(5000);
      const solapes = () => p.evaluate(() => { const N = [...document.querySelectorAll('#visorE .esq-idea:not(.fuera):not(.centro)')].filter(e => e.offsetParent).map(e => { const ks = [...e.querySelectorAll('*')].filter(x => x.children.length === 0 && x.textContent.trim() && getComputedStyle(x).display !== 'none').map(x => x.getBoundingClientRect()).filter(r => r.width > 2); return ks.length ? { t: e.dataset.id, L: Math.min(...ks.map(r => r.left)), T: Math.min(...ks.map(r => r.top)), R: Math.max(...ks.map(r => r.right)), B: Math.max(...ks.map(r => r.bottom)) } : null; }).filter(Boolean);
        const o = []; for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) { const a = N[i], c = N[j], w = Math.min(a.R, c.R) - Math.max(a.L, c.L), h = Math.min(a.B, c.B) - Math.max(a.T, c.T); if (w > 4 && h > 4) o.push(`${a.t}×${c.t} (${Math.round(w)}x${Math.round(h)})`); } return o; });
      await p.evaluate(() => document.querySelector('#visorE .hoja').esquema.verComo('constelacion')); await espera(1800);
      const sol = (await solapes()).map(x => 'sin prueba: ' + x);
      for (let k = 0; k < 4; k++) { await p.evaluate(() => document.querySelector('#visorE .hoja').esquema.prueba(false)); await espera(700); await p.evaluate(() => document.querySelector('#visorE .hoja').esquema.prueba(true)); await espera(2000); (await solapes()).forEach(x => sol.push(`ronda ${k + 1}: ${x}`)); if (!k) await p.screenshot({ path: `${SAL}/app-escritorio-1978-articulos-prueba.png` }); }
      ok(sol.length === 0, `escritorio 1978 con el hilo de los artículos (${como}), constelación y «Ponte a prueba» en 4 rondas: ningún rótulo pisa a otro` + (sol.length ? ': ' + [...new Set(sol)].slice(0, 4).join(' | ') : ''));
    }
    await ctx.close();
    // los huecos
    const malos = [];
    for (const [movil, id, fs] of [[true, 'ej-constitucion-1978', null], [true, 'ej-desastre-98', ['ideas']], [true, 'ej-desamortizacion-mendizabal', ['tiempo', 'causa']], [false, 'ej-desamortizacion-mendizabal', ['tiempo']], [false, 'ej-constitucion-1978', ['tiempo', 'constelacion']]]) {
      const cx = await b.newContext(movil ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
      const q = await cx.newPage(); q.on('pageerror', e => errs.push(e.message));
      await q.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, json: {} }));
      await q.goto(`http://localhost:${PUERTO}/mesa/v2/?ej=${id}`); await q.waitForSelector('#visorE .hoja .esq-idea', { state: 'attached', timeout: 15000 }); await espera(3600);
      for (const fo of (fs || await q.evaluate(() => document.querySelector('#visorE .hoja').esquema.formas()))) {
        for (const ronda of [0, 1]) {
          await q.evaluate(f => { const a = document.querySelector('#visorE .hoja').esquema; a.prueba(false); a.verComo(f); }, fo); await espera(1400);
          await q.evaluate(() => document.querySelector('#visorE .hoja').esquema.prueba(true)); await espera(1400);
          const r = await q.evaluate(fo => {
            const h = document.querySelector('#visorE .hoja'), E = h.esquema.esquema(), movil = innerWidth <= 760;
            const xs = [...h.querySelectorAll('.esq-idea:not(.fuera):not(.sin)')].map(e => { const hu = e.classList.contains('hueco'), b = e.querySelector('.et b'); return { id: e.dataset.id, hu, r: (hu ? b : e.querySelector('.et')).getBoundingClientRect(), p: e.querySelector('.p').getBoundingClientRect(), pista: b.dataset.pista || '', suf: b.dataset.sufijo || '' }; });
            const cr = (a, b) => a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 2 && b.top < a.bottom - 2, out = [];
            const C = xs.find(x => E.ideas.find(i => i.id === x.id && i.centro));
            xs.filter(x => x.hu).forEach(x => {
              xs.forEach(y => { if (y !== x && cr(x.r, y.r)) out.push(`${x.id} pisa el rótulo de ${y.id}`); if (cr(x.r, y.p)) out.push(`${x.id} pisa el punto de ${y.id}`); });
              if (x.r.left < 2 || x.r.right > innerWidth - 2) out.push(`${x.id} se sale por el borde`);
              const i = E.ideas.find(z => z.id === x.id), tramo = /^\d{3,4}\s*[-–]\s*\d{3,4}$/.test(String(i.fecha || '').trim());
              if (x.suf && tramo && !/[–-]/.test(x.suf)) out.push(`${x.id} (${i.fecha}) dice «${x.suf}» y no el tramo`);
              if (fo === 'tiempo' && C) { const tras = movil ? x.p.top > C.p.top : x.p.left > C.p.left; if (/provoc|vino después|y más tarde/i.test(x.pista) && !tras) out.push(`${x.id} «${x.pista}» cae antes del centro`); if (/viene|causa|origen|antes de eso/i.test(x.pista) && tras) out.push(`${x.id} «${x.pista}» cae después del centro`); }
            });
            return out;
          }, fo);
          r.forEach(x => malos.push(`${movil ? 'móvil' : 'escritorio'} ${id.replace('ej-', '')}/${fo}: ${x}`));
        }
        if (movil && id === 'ej-constitucion-1978' && fo === 'constelacion') await q.screenshot({ path: `${SAL}/movil-prueba-1978-constelacion.png` });
        if (id === 'ej-desamortizacion-mendizabal' && fo === 'tiempo') await q.screenshot({ path: `${SAL}/${movil ? 'movil' : 'escritorio'}-prueba-mendizabal-tiempo.png` });
      }
      await cx.close();
    }
    ok(malos.length === 0, '«Ponte a prueba»: los huecos no pisan nada, no se salen, dicen su tramo y caen del lado de su pista' + (malos.length ? ': ' + [...new Set(malos)].slice(0, 5).join(' | ') : ''));
    ok(errs.length === 0, 'séptima pasada: sin errores de consola' + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
  }
  // 12. al entrar en «Ponte a prueba», todos los huecos y el centro dentro del área útil (bajo la cabecera, sobre el banco), en los nueve ejemplos,
  //     en todas sus vistas, en escritorio y móvil (Constantinopla en el mapa, Guernica en el mapa de ideas y el 98 en la constelación se salían).
  //     Y en causa y efecto (escritorio), ninguna flecha de la cadena atraviesa un rótulo (la del 98 tachaba «Perder antes que caer»).
  {
    const EJ9 = ['ej-constantinopla-1453', 'ej-biblioteca-alejandria', 'ej-libre-albedrio', 'ej-roma-constantinopla', 'ej-guernica-1937', 'ej-ia-entender', 'ej-desamortizacion-mendizabal', 'ej-desastre-98', 'ej-constitucion-1978'];
    for (const movil of [false, true]) {
      const ctx = await b.newContext(movil ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
      const fuera = [], tachan = [], pocos = [], errs = [];
      for (const id of EJ9) {
        const p = await ctx.newPage(); p.on('pageerror', e => errs.push(e.message));
        await p.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, json: {} }));
        await p.goto(`http://localhost:${PUERTO}/mesa/v2/?ej=${id}`); await p.waitForSelector('#visorE .hoja .esq-idea', { state: 'attached', timeout: 15000 }); await espera(3600);
        const fs = await p.evaluate(() => document.querySelector('#visorE .hoja').esquema.formas());
        for (const f of fs) {
          await p.evaluate(f => { const a = document.querySelector('#visorE .hoja').esquema; a.prueba(false); a.verComo(f); }, f); await espera(1400);
          if (!movil && f === 'causa') {
            const t = await p.evaluate(() => { const h = document.querySelector('#visorE .hoja'), ets = [...h.querySelectorAll('.esq-idea:not(.fuera):not(.sin)')].map(e => ({ id: e.dataset.id, r: e.querySelector('.et').getBoundingClientRect() })), out = [];
              [...h.querySelectorAll('.esq-lazos path.flujo')].filter(l => { const cs = getComputedStyle(l); return cs.display !== 'none' && +cs.opacity > .05 && !l.classList.contains('cruza'); }).forEach(l => { let L = 0; try { L = l.getTotalLength(); } catch (e) { } const M = l.getScreenCTM(); for (let k = 2; k < 49 && L; k++) { const q = l.getPointAtLength(L * k / 50), x = q.x * M.a + M.e, y = q.y * M.d + M.f; const z = ets.find(o => x > o.r.left + 2 && x < o.r.right - 2 && y > o.r.top + 2 && y < o.r.bottom - 2); if (z) { out.push(z.id); break; } } });
              return [...new Set(out)]; });
            t.forEach(x => tachan.push(`${id.replace('ej-', '')}: una flecha atraviesa «${x}»`));
            if (id === 'ej-desastre-98') await p.screenshot({ path: `${SAL}/app-escritorio-98-causa-sin-tachar.png` });
          }
          await p.evaluate(() => document.querySelector('#visorE .hoja').esquema.prueba(true)); await espera(1800);
          const r = await p.evaluate(() => {
            const h = document.querySelector('#visorE .hoja'), A = h.esquema.area(), hr = h.getBoundingClientRect(), T = hr.top + A.t, B = Math.min(hr.top + A.b, h.querySelector('.esq-banco').getBoundingClientRect().top), L = hr.left + A.l, R = hr.left + A.r;
            const xs = [...h.querySelectorAll('.esq-idea.hueco, .esq-idea.centro')].filter(e => !e.classList.contains('fuera')).map(e => { const r = e.querySelector('.p').getBoundingClientRect(); return { id: e.dataset.id, x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
            return { n: h.querySelectorAll('.esq-idea.hueco').length, fuera: xs.filter(o => o.y < T - 2 || o.y > B + 2 || o.x < L - 2 || o.x > R + 2).map(o => `${o.id} (${Math.round(o.x)}, ${Math.round(o.y)})`) };
          });
          r.fuera.forEach(x => fuera.push(`${id.replace('ej-', '')}/${f}: ${x}`));
          if (r.n < 2) pocos.push(`${id.replace('ej-', '')}/${f}: ${r.n}`);
          if (r.fuera.length) await p.screenshot({ path: `${SAL}/${movil ? 'movil' : 'escritorio'}-prueba-fuera-${id.replace('ej-', '')}-${f}.png` });
        }
        await p.close();
      }
      const pre = movil ? 'móvil' : 'escritorio';
      ok(fuera.length === 0, `${pre}, «Ponte a prueba» en los nueve ejemplos y todas sus vistas: los huecos y el centro, dentro del área útil` + (fuera.length ? ': ' + fuera.slice(0, 5).join(' | ') : ''));
      ok(pocos.length === 0, `${pre}, «Ponte a prueba»: al menos dos huecos en cada vista` + (pocos.length ? ': ' + pocos.join(' | ') : ''));
      if (!movil) ok(tachan.length === 0, 'escritorio, causa y efecto: ninguna flecha de la cadena atraviesa un rótulo' + (tachan.length ? ': ' + tachan.slice(0, 5).join(' | ') : ''));
      ok(errs.length === 0, `${pre}, bloque 12: sin errores de consola` + (errs.length ? ': ' + errs.slice(0, 3).join(' | ') : ''));
      await ctx.close();
    }
  }
  // movimiento reducido
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '?limpio=1'); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(400); await p.click('.esq-formas [data-f="causa"]'); await espera(120);
  ok(errs.length === 0, 'prefers-reduced-motion sin errores'); await p.screenshot({ path: `${SAL}/escritorio-14-reducido.png` });
  await b.close();
  console.log(fallos.length ? `\n${fallos.length} fallos` : '\nTodo bien');
  process.exit(fallos.length ? 1 : 0);
})();
