const { chromium } = require('playwright'); const D = '/tmp/claude-0/-home-user-andalso/b22cf44e-da67-5826-8a9f-b0e76a2edddc/scratchpad/v/';
(async () => { const b = await chromium.launch(); for (const mov of [false, true]) { const p = await (await b.newContext(mov ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : { viewport: { width: 1440, height: 900 } })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
 await p.goto('http://localhost:8767/mesa/escenario/esquema/?ej=c-1453&limpio=1'); await p.waitForTimeout(3500); await p.screenshot({ path: D + (mov ? 'm' : 'e') + '-ideas.png' });
 const fs_ = await p.locator('.esq-formas button').allTextContents(); console.log(fs_, er);
 for (const t of ['Tiempo']) { const bt = p.locator('.esq-formas button', { hasText: t }); if (await bt.count()) { await bt.first().click(); await p.waitForTimeout(2500); await p.screenshot({ path: D + (mov ? 'm' : 'e') + '-' + t + '.png' }); } }
 } await b.close(); })();
