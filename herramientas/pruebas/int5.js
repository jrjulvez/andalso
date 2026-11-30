const { chromium } = require('playwright'); const { rutas } = require('./int_comun');
(async () => { const b = await chromium.launch();
  for (const mob of [false, true]) {
    const p = await b.newPage(mob ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : { viewport: { width: 1440, height: 900 } }); const err = await rutas(p);
    await p.goto('http://localhost:8767/mesa/'); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('aa_codigo', 'x'); }); await p.reload(); await p.waitForTimeout(1200);
    await p.screenshot({ path: `/tmp/int-${mob ? 'm' : 'd'}-portada.png` });
    await p.locator('.isla[data-ejemplo]').dispatchEvent('click'); await p.waitForTimeout(900); await p.waitForTimeout(900); if (mob) { await p.click('[data-tvtab="componer"]').catch(() => {}); await p.waitForTimeout(400); }
    await p.screenshot({ path: `/tmp/int-${mob ? 'm' : 'd'}-apartados.png` });
    console.log(mob ? 'móvil' : 'escritorio', err.length ? err.join('\n') : '0 errores');
    await p.close(); }
  await b.close(); })();
