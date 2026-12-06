// Vuelve a pintar, sin red ni IA, los temas que dejó herramientas/bucle/escenario-real.js (docs/bucle/escenario/<caso>.json),
// en escritorio y en móvil. Uso: node herramientas/bucle/escenario-ver.js [caso…]
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const dir = path.resolve(__dirname, '../../docs/bucle/escenario'), URL_ = `http://localhost:${process.env.PUERTO || 8767}/mesa/escenario/`;
const casos = process.argv.slice(2).length ? process.argv.slice(2) : fs.readdirSync(dir).filter(f => /^[a-z]+\.json$/.test(f)).map(f => f.slice(0, -5));
(async () => {
  const b = await chromium.launch();
  for (const caso of casos) for (const mov of [false, true]) {
    const t = JSON.parse(fs.readFileSync(path.join(dir, caso + '.json'), 'utf8'));
    const c = await b.newContext(mov ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : { viewport: { width: 1440, height: 900 } }), p = await c.newPage(), err = [];
    p.on('pageerror', e => err.push(e.message));
    await p.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, json: {} })); await p.route(/tile\.openstreetmap\.org/, r => r.abort());
    await p.addInitScript(s => { if (!sessionStorage.getItem('_v')) { localStorage.setItem('aa_escenarios', s); sessionStorage.setItem('_v', 1); } }, JSON.stringify({ temas: [t], actual: t.id }));
    await p.goto(URL_); await p.waitForTimeout(5000);
    await p.screenshot({ path: path.join(dir, `${caso}-${mov ? 'movil' : 'escritorio'}-ver.png`) });
    console.log(caso, mov ? 'móvil' : 'escritorio', 'ideas en el visor', await p.locator('#visorE .esq-idea').count(), 'errores', err.length);
    await c.close();
  }
  await b.close();
})();
