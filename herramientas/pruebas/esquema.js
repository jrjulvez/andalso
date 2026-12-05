// Prueba del visor de esquemas (mesa/escenario/esquema/): escritorio 1440x900 y móvil 390x844 táctil.
// Uso: python3 -m http.server 8767 (desde la raíz) y  node herramientas/pruebas/esquema.js [salida]
// Hace capturas de cada escenario, prueba el pellizco por CDP, el arrastre, unir dibujando, la ficha, el hilo nuevo y «ponte a prueba».
// Datos: el contenido verificado de docs/contenido/ (lo que se enseña) y, para la API, la salida de motor/articular.js con las
// respuestas simuladas de herramientas/articular/simuladas.mjs (solo prueban el formato; no es contenido).
const { chromium } = require('playwright');
const path = require('path');
const PUERTO = process.env.PUERTO || 8767;
const SAL = process.argv[2] || path.join(__dirname, '../../docs/presentacion/capturas/esquema');
const BASE = `http://localhost:${PUERTO}/mesa/escenario/esquema/`;
const espera = ms => new Promise(r => setTimeout(r, ms));
const fallos = [];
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
    // 1. Constantinopla (contenido verificado) en cada escenario
    await p.goto(BASE + '?limpio=1'); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(1600);
    await p.screenshot({ path: `${SAL}/${pre}-1-constantinopla-tiempo.png` });
    const formas = await p.evaluate(() => [...document.querySelectorAll('.esq-formas [data-f]')].map(b => b.dataset.f));
    ok(formas.length >= 5, 'escenarios disponibles: ' + formas.join(', '));
    for (const f of formas) { await p.click(`.esq-formas [data-f="${f}"]`); await espera(f === 'mapa' ? 1900 : 1500); await p.screenshot({ path: `${SAL}/${pre}-2-constantinopla-${f}.png` }); }
    // transición a media: las ideas viajan
    await p.click('.esq-formas [data-f="ideas"]'); await espera(1400); await p.click('.esq-formas [data-f="causa"]'); await espera(430);
    await p.screenshot({ path: `${SAL}/${pre}-3-viaje.png` }); await espera(1300);
    // 2. ficha
    await p.click('.esq-formas [data-f="ideas"]'); await espera(1400);
    { const [x, y] = await p.$eval('.esq-idea[data-id="barcos"] .p', e => { const b = e.getBoundingClientRect(); return [b.x + b.width / 2, b.y + b.height / 2]; }); if (movil) await p.touchscreen.tap(x, y); else await p.mouse.click(x, y); }
    await espera(500); ok(await p.$eval('.esq-ficha', e => e.classList.contains('on')), 'la ficha se abre al tocar una idea');
    await p.fill('.esq-ficha textarea', 'Me recuerda a cómo se trasladaban barcos en el istmo de Corinto'); await espera(700);
    ok(await p.$eval('.esq-idea[data-id="barcos"] em', e => e.textContent.length > 10), 'tu nota sale en verde en el esquema');
    await p.screenshot({ path: `${SAL}/${pre}-4-ficha-nota.png` });
    await p.click('.esq-ficha .cierra'); await espera(300);
    // 3. hilo nuevo: nacen ideas
    const n0 = await p.$$eval('.esq-idea', xs => xs.length);
    await p.click('#hilo'); await espera(700); await p.screenshot({ path: `${SAL}/${pre}-5-hilo-nace.png` }); await espera(2300);
    ok(await p.$$eval('.esq-idea', xs => xs.length) >= n0 + 3, 'el hilo añade ideas (poner)');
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
      await p.goto(BASE + '?limpio=1&ej=' + k); await p.waitForSelector('.esq-idea', { state: 'attached' }); await espera(k === 'oporto' ? 2200 : 1700);
      const f = await p.$eval('.esq', e => e.dataset.forma); ok(f === nombre, `${k} se abre en su escenario (${f})`);
      await p.screenshot({ path: `${SAL}/${pre}-13-${k}-${f}.png` });
    }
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
