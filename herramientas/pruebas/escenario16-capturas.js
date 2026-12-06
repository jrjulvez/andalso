// Capturas del encargo 16 para el coordinador: primera visita, un hecho (Constantinopla, traído y abierto como tema tuyo),
// una pregunta (Alejandría) y algo imprevisto («¿Por qué el cielo es azul?», articulado con IA real y vuelto a pintar sin red).
// Uso: node herramientas/pruebas/escenario16-capturas.js (servidor en PUERTO, 8767 por defecto). Sin IA: la API se corta.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const raiz = path.resolve(__dirname, '../..'), dir = path.join(raiz, 'docs/presentacion/capturas/escenario'), URL_ = `http://localhost:${process.env.PUERTO || 8767}/mesa/escenario/`;
const cielo = path.join(raiz, 'docs/bucle/escenario/imprevisto.json');
(async () => {
  const b = await chromium.launch(); let mal = 0;
  for (const mov of [false, true]) {
    const nom = mov ? 'movil' : 'escritorio';
    const nueva = async (tema) => { const c = await b.newContext(mov ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : { viewport: { width: 1440, height: 900 } }), p = await c.newPage(), err = [];
      p.on('pageerror', e => err.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) err.push(m.text()); });
      await p.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, json: {} }));
      if (tema) await p.addInitScript(s => { if (!sessionStorage.getItem('_v')) { localStorage.setItem('aa_escenarios', s); sessionStorage.setItem('_v', 1); } }, JSON.stringify({ temas: [tema], actual: tema.id }));
      await p.goto(URL_); await p.waitForTimeout(6000); return { c, p, err }; };
    const fin = async ({ c, p, err }, n) => { await p.screenshot({ path: path.join(dir, `${n}-${nom}.png`) }); const v = await p.locator('#visorE .esq-idea').count(), h = await p.locator('#puertas .puerta').count(); console.log(`${n} ${nom}: ${v} ideas en el visor, ${h} hilos, errores ${err.length}`, err.slice(0, 2)); if (err.length || !v) mal++; await c.close(); };
    let s = await nueva(); await fin(s, '20-primera');
    s = await nueva(); await s.p.fill('#q', '¿Por qué cayó Constantinopla en 1453?'); await s.p.locator('#enviar').click(); await s.p.waitForTimeout(7000); await fin(s, '21-hecho-constantinopla');
    s = await nueva(); await s.p.locator('#invita [data-ej="ej-biblioteca-alejandria"]').click(); await s.p.waitForTimeout(6000); await fin(s, '22-pregunta-alejandria');
    if (fs.existsSync(cielo)) { s = await nueva(JSON.parse(fs.readFileSync(cielo, 'utf8'))); await fin(s, '23-imprevisto-cielo'); }
  }
  await b.close(); console.log(mal ? 'algo falla' : 'todo bien'); process.exit(mal ? 1 : 0);
})();
