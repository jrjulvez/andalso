// Abre en mesa/escenario/ los temas guardados por escenario.mjs y saca capturas (escritorio y móvil).
// Uso: node herramientas/bucle/captura-escenario.mjs cafe navidad lisboa   (servidor en PUERTO, 8767 por defecto)
import { createRequire } from 'module'; import fs from 'fs'; import path from 'path';
const require = createRequire(import.meta.url); const { chromium } = require('playwright');
const raiz = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..'), dir = path.join(raiz, 'docs/bucle/escenarios');
const url = `http://localhost:${process.env.PUERTO || 8767}/mesa/escenario/`;
const b = await chromium.launch(); let errores = 0;
for (const n of process.argv.slice(2)) {
  const t = JSON.parse(fs.readFileSync(path.join(dir, n + '.json'), 'utf8'));
  for (const mov of [false, true]) {
    const c = await b.newContext(mov ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { viewport: { width: 1440, height: 900 } }), p = await c.newPage();
    p.on('pageerror', e => { errores++; console.log('ERROR', n, e.message); });
    await p.route(/api\.andalso\.news/, r => r.abort()); await p.goto(url); await p.evaluate(t => localStorage.setItem('aa_escenarios', JSON.stringify({ actual: t.id, temas: [t] })), t); await p.reload(); await p.waitForTimeout(4500);
    await p.screenshot({ path: path.join(dir, `${n}-${mov ? 'movil' : 'escritorio'}.png`) });
    if (t.capas.length > 1) { await p.click(`[data-vuela="${t.capas[0].id}"]`); await p.waitForTimeout(3500); await p.screenshot({ path: path.join(dir, `${n}-${mov ? 'movil' : 'escritorio'}-capa1.png`) }); }
    await c.close();
  }
}
await b.close(); console.log('errores', errores);
