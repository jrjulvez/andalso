// Prueba del cuadro financiero: simula /cfg y /stats del intermediario con page.route.
// Uso: python3 -m http.server 8767 (desde la raíz del repo) y luego
//      node finanzas/cuadro/prueba.js [carpeta_de_capturas]
const { chromium } = require('playwright');
const SALIDA = process.argv[2] || '.';
const DIA = 864e5;
const hoy = Date.now();
const dias = Array.from({ length: 14 }, (_, i) => {
  const d = new Date(hoy - i * DIA).toISOString().slice(0, 10), n = [42, 38, 35, 51, 47, 30, 28, 33, 25, 20, 18, 12, 9, 5][i];
  return { dia: d, alta: 2, receptor_pregunta: 0, abre: 10, pieza: 3, memoria: 0, pregunta: Math.round(n * .6), compartida: 0, enlace_abierto: 0, receptor_crea: 0, vuelta7: 0, llamada: n, error_red: 0, error_formato: 0, error_ia: 0, error_otro: 0, bedrock: n - 1, bedrock_fallo: 1, tope: 0 };
}); // como el Worker: el primero es hoy
const cfg = { invitados: false, receptor: false, cuentas: true, presupuesto: 0, presupuesto_aws: 100, cupo_cuenta: 5, cupo_cuentas_dia: 300, gastado_mes: 0, gastado_aws: 43.7, tavily_mes: 830 };

(async () => {
  const b = await chromium.launch();
  const errores = [];
  for (const [nombre, opc] of [['escritorio', { viewport: { width: 1440, height: 900 } }], ['movil', { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }]]) {
    const ctx = await b.newContext(opc), p = await ctx.newPage();
    p.on('pageerror', e => errores.push(nombre + ': ' + e.message));
    const vistas = [];
    await p.route(/api\.andalso\.news/, r => {
      const u = new URL(r.request().url()), cod = r.request().headers()['x-andalso-codigo'];
      vistas.push(u.pathname);
      if (cod !== 'MAESTRO-PRUEBA') return r.fulfill({ status: 403, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"error":{"type":"codigo","message":"Solo con el código maestro."}}' });
      const body = u.pathname === '/cfg' ? cfg : u.pathname === '/stats' ? { dias } : {};
      r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(body) });
    });
    await p.goto('http://localhost:8767/finanzas/cuadro/');
    // código equivocado
    await p.fill('#codigo', 'MAL'); await p.click('button[type=submit]'); await p.waitForTimeout(300);
    console.log(nombre, 'error visible:', await p.isVisible('#error'), '·', await p.textContent('#error'));
    // código bueno
    await p.fill('#codigo', 'MAESTRO-PRUEBA'); await p.click('button[type=submit]'); await p.waitForTimeout(500);
    const c = await p.evaluate(() => { const c = window.__cuadro; return { gastado: c.gastado, coste: +c.costeLlamada.toFixed(4), ritmo: +c.ritmo.toFixed(2), pista: Math.floor(c.pista), tav: c.tav, luces: [...document.querySelectorAll('.luz')].map(l => l.querySelector('.nom').textContent + '=' + l.querySelector('.est').textContent), avisos: document.querySelectorAll('#avisos li').length, filas: document.querySelectorAll('#tabla tbody tr').length, guardado: localStorage.getItem('aa_cfo_codigo') }; });
    console.log(nombre, JSON.stringify(c), 'rutas:', [...new Set(vistas)].join(' '));
    const ancho = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    console.log(nombre, 'desborde horizontal:', ancho);
    await p.screenshot({ path: `${SALIDA}/cuadro-${nombre}.png`, fullPage: true });
    const bb = await p.locator('#grafico g[data-i="12"] .hit').boundingBox();
    await p.locator('#grafico').scrollIntoViewIfNeeded();
    const bb2 = await p.locator('#grafico g[data-i="12"] .hit').boundingBox();
    await p.mouse.move(bb2.x + bb2.width / 2, bb2.y + bb2.height / 2); await p.mouse.move(bb2.x + bb2.width / 2 + 1, bb2.y + bb2.height / 2 + 1);
    await p.waitForTimeout(150);
    console.log(nombre, 'tooltip:', await p.isVisible('#grafico .tip'), (await p.textContent('#grafico .tip')).slice(0, 60));
    await p.locator('#grafico').screenshot({ path: `${SALIDA}/cuadro-${nombre}-grafico.png` });
    // datos de ejemplo
    await p.click('#verDemo'); await p.waitForTimeout(300);
    console.log(nombre, 'ejemplo:', await p.isVisible('#marcaDemo'));
    await ctx.close();
  }
  console.log(errores.length ? 'ERRORES ' + errores.join(' | ') : 'sin errores de página');
  await b.close();
})();
