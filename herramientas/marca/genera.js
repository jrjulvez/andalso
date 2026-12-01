// Genera marca/aplicaciones/*.png desde aplicaciones.html y las capturas del libro en marca/capturas/.
// Uso: desde la raíz del repo, `python3 -m http.server 8791` y luego `node herramientas/marca/genera.js [aplicaciones|libro]`.
const { chromium } = require('playwright');
const path = require('path');
const RAIZ = path.resolve(__dirname, '../..');
const BASE = process.env.BASE || 'http://localhost:8791/';
(async () => {
  const que = process.argv[2] || 'todo';
  const b = await chromium.launch();
  if (que === 'todo' || que === 'aplicaciones') {
    const p = await b.newPage({ viewport: { width: 1400, height: 1000 }, deviceScaleFactor: 1 });
    await p.goto(BASE + 'herramientas/marca/aplicaciones.html');
    await p.waitForSelector('body[data-listo]'); await p.waitForTimeout(400);
    for (const id of await p.$$eval('.pieza', els => els.map(e => e.id))) {
      await p.locator('#' + id).screenshot({ path: path.join(RAIZ, 'marca/aplicaciones', id + '.png') });
    }
    await p.close();
  }
  if (que === 'todo' || que === 'libro') {
    for (const [nombre, vp] of [['escritorio', { width: 1440, height: 900 }], ['movil', { width: 390, height: 844, isMobile: true, hasTouch: true }]]) {
      const ctx = await b.newContext({ viewport: { width: vp.width, height: vp.height }, isMobile: !!vp.isMobile, hasTouch: !!vp.hasTouch, deviceScaleFactor: 1 });
      const p = await ctx.newPage(); p.on('pageerror', e => console.log('ERR', e.message));
      await p.emulateMedia({ reducedMotion: 'reduce' });
      await p.goto(BASE + 'marca/libro.html'); await p.waitForTimeout(900);
      await p.screenshot({ path: path.join(RAIZ, `marca/capturas/libro-${nombre}-portada.png`) });
      await p.addStyleTag({ content: '.barra{position:static!important}' });
      for (const s of await p.$$eval('section[id]', els => els.map(e => e.id))) {
        await p.locator('#' + s).scrollIntoViewIfNeeded(); await p.waitForTimeout(150);
        await p.locator('#' + s).screenshot({ path: path.join(RAIZ, `marca/capturas/libro-${nombre}-${s}.png`) });
      }
      const ancho = await p.evaluate(() => document.documentElement.scrollWidth);
      if (ancho > vp.width) console.log('AVISO desbordamiento horizontal', nombre, ancho);
      await ctx.close();
    }
  }
  await b.close();
})();
