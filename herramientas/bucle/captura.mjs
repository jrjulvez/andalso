// Bucle de and also: captura cada escenario de una vuelta tal como lo vería la persona (página «vivo»).
// Uso: node herramientas/bucle/captura.mjs --vuelta 1   (con el repo servido en http://localhost:$PUERTO, por defecto 8767)
// Deja en docs/bucle/vN/: EX-escritorio.png y EX-movil.png (página entera) y EX-errores.txt si los hay.
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const arg = n => { const i = process.argv.indexOf('--' + n); return i < 0 ? null : process.argv[i + 1]; };
const vuelta = String(arg('vuelta') || '0'), dir = path.join(raiz, 'docs/bucle', 'v' + vuelta), PUERTO = process.env.PUERTO || 8767;
const b = await chromium.launch();
for (const f of fs.readdirSync(dir).filter(x => /^E\d\.json$/.test(x)).sort()) {
  const { tema } = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')), id = f.replace('.json', '');
  for (const [nom, opt] of [['escritorio', { viewport: { width: 1440, height: 900 } }], ['movil', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }]]) {
    const c = await b.newContext(opt), p = await c.newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message));
    await p.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, body: '' }));
    await p.addInitScript(t => { localStorage.setItem('aa_vivo', JSON.stringify(t)); localStorage.removeItem('aa_codigo'); }, tema);
    await p.goto(`http://localhost:${PUERTO}/mesa/vivo/`, { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(1500);
    // recorrer la página para que todo «nazca» como lo vería alguien leyendo
    const alto = await p.evaluate(() => document.body.scrollHeight);
    for (let y = 0; y < alto; y += 500) { await p.evaluate(v => scrollTo(0, v), y); await p.waitForTimeout(220); }
    await p.waitForTimeout(1600); await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(300);
    await p.screenshot({ path: path.join(dir, `${id}-${nom}.png`), fullPage: true });
    if (errs.length) fs.writeFileSync(path.join(dir, `${id}-${nom}-errores.txt`), errs.join('\n'));
    console.log(id, nom, errs.length ? errs.length + ' errores' : 'ok');
    await c.close();
  }
}
await b.close();
