// Prueba del visor de esquemas (mesa/escenario/esquema/): escritorio 1440x900 y móvil 390x844 táctil.
// Uso: python3 -m http.server 8767 (desde la raíz) y  node herramientas/pruebas/esquema.js [salida]
// Hace capturas de cada escenario, prueba el pellizco por CDP, el arrastre, unir dibujando, la ficha, el hilo nuevo y «ponte a prueba».
// Segunda pasada: abre en las ideas y se transforma en la forma del tema; ningún punto sin rótulo ni «…»; la pregunta del hilo
// como nodo con halo «nuevo» y la cámara en lo nuevo; la constelación con ejes; 28 ideas; en el móvil, esquema (no lista),
// ficha a pantalla completa y huecos que no tapa el banco.
// Datos: el contenido verificado de docs/contenido/ (lo que se enseña) y, para la API, la salida de motor/articular.js con las
// respuestas simuladas de herramientas/articular/simuladas.mjs (solo prueban el formato; no es contenido).
const { chromium } = require('playwright');
const path = require('path');
const PUERTO = process.env.PUERTO || 8767;
const SAL = process.argv[2] || path.join(__dirname, '../../docs/presentacion/capturas/esquema');
const BASE = `http://localhost:${PUERTO}/mesa/escenario/esquema/`;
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
    const ctx = await b.newContext(movil ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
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
    ok(parseInt(k1) > parseInt(k0), `zoom ${k0} → ${k1}`);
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
    // acierta uno (tocar pieza y luego su hueco) y falla otro
    await p.click(`.esq-banco [data-o="${huecos[0]}"]`); await espera(150);
    const h0 = await caja(huecos[0]); await p.evaluate(([x, y]) => { const t = document.elementFromPoint(x, y); }, h0);
    await p.$eval(`.esq-idea[data-id="${huecos[0]}"] .p`, e => { const b = e.getBoundingClientRect(); window.__h = [b.x + b.width / 2, b.y + b.height / 2]; });
    const hb = await p.evaluate(() => window.__h);
    if (movil) await p.touchscreen.tap(hb[0], hb[1]); else await p.mouse.click(hb[0], hb[1]);
    await espera(400);
    ok(!(await p.$eval(`.esq-idea[data-id="${huecos[0]}"]`, e => e.classList.contains('hueco'))), 'acertar un hueco lo rellena');
    await p.click(`.esq-banco [data-o="${huecos[2]}"]`); await espera(150);
    await p.$eval(`.esq-idea[data-id="${huecos[1]}"] .p`, e => { const b = e.getBoundingClientRect(); window.__h = [b.x + b.width / 2, b.y + b.height / 2]; });
    const hb2 = await p.evaluate(() => window.__h);
    if (movil) await p.touchscreen.tap(hb2[0], hb2[1]); else await p.mouse.click(hb2[0], hb2[1]);
    await espera(300); await p.screenshot({ path: `${SAL}/${pre}-11-prueba-jugando.png` });
    await p.click('.esq-banco [data-ver]'); await espera(500); await p.screenshot({ path: `${SAL}/${pre}-12-prueba-fin.png` });
    await p.click('.esq-banco [data-sal]'); await espera(500);
    // 7. otros temas en su escenario propio
    for (const [k, nombre] of [['c-guernica', 'tiempo'], ['c-alejandria', 'tiempo'], ['c-roma', 'causa'], ['c-albedrio', 'constelacion'], ['c-ia', 'constelacion'], ['constantinopla', 'tiempo'], ['taiwan', 'actores'], ['dinosaurios', 'causa'], ['oporto', 'mapa'], ['final', 'campo'], ['kundera', 'constelacion']]) {
      await p.goto(BASE + '?limpio=1&ej=' + k); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(k === 'oporto' ? 4600 : 4200);
      const f = await p.$eval('.esq', e => e.dataset.forma); ok(f === nombre, `${k} se abre en su escenario (${f})`);
      await p.screenshot({ path: `${SAL}/${pre}-13-${k}-${f}.png` });
    }
    // 7b. constelación de posturas con ejes y polos (coordenadas dadas y calculadas)
    for (const q of ['', '&sinejes']) {
      await p.goto(BASE + '?limpio=1&f=constelacion&ej=c-albedrio' + q); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(1800);
      const m = await mide(p), polos = await p.$$eval('.polo', x => x.length), ejes = await p.$$eval('path.ejec:not(.punta)', x => x.length);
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
  // movimiento reducido
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE + '?limpio=1'); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(400); await p.click('.esq-formas [data-f="causa"]'); await espera(120);
  ok(errs.length === 0, 'prefers-reduced-motion sin errores'); await p.screenshot({ path: `${SAL}/escritorio-14-reducido.png` });
  await b.close();
  console.log(fallos.length ? `\n${fallos.length} fallos` : '\nTodo bien');
  process.exit(fallos.length ? 1 : 0);
})();
