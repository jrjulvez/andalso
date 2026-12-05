// Prueba del encargo 16 (mesa/escenario/): la primera visita con el ejemplo vivo, un hecho y una pregunta que nacen al traerlos.
// Sin IA: la API se simula con page.route (las respuestas, en herramientas/pruebas/datos16/ si existen; si no, las de los ejemplos).
// Uso: node herramientas/pruebas/escenario16.js   (servidor en PUERTO, 8767 por defecto). Capturas en docs/presentacion/capturas/escenario/.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const raiz = path.resolve(__dirname, '../..'), dir = path.join(raiz, 'docs/presentacion/capturas/escenario'); fs.mkdirSync(dir, { recursive: true });
const URL_ = `http://localhost:${process.env.PUERTO || 8767}/mesa/escenario/`;
const solo = process.argv[2] || '';
let fallos = 0; const ok = (c, m) => { console.log((c ? '✓ ' : '✗ ') + m); if (!c) fallos++; };
const datos = path.join(__dirname, 'datos16');
const grabado = n => { const f = path.join(datos, n); return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null; };
// respuesta simulada de la IA a partir de un ejemplo: la capa tal cual (para la llamada de la capa y para la verificación)
const respuestaDe = (archivo) => { const t = JSON.parse(fs.readFileSync(path.join(raiz, 'mesa/escenario/ejemplos', archivo), 'utf8')); const c = t.capas[0]; return { capa: { titulo: c.titulo, resumen: c.resumen, elementos: c.elementos, enlaces: c.rutas, puertas: c.puertas }, titulo_tema: t.titulo, subtitulo: t.sub }; };
(async () => {
  const b = await chromium.launch();
  for (const mov of [false, true]) {
    const nom = mov ? 'movil' : 'escritorio';
    const c = await b.newContext(mov ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : { viewport: { width: 1440, height: 900 } });
    const p = await c.newPage(); const errores = [];
    p.on('pageerror', e => errores.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/Failed to load resource|tile\.openstreetmap|ERR_/.test(m.text())) errores.push(m.text()); });
    let respuesta = null;
    await p.route('https://api.andalso.news/**', async r => {
      const u = r.request().url();
      if (/\/yo$/.test(u)) return r.fulfill({ json: { cupo: 5, usadas: 1 } });
      if (/\/temas|\/bolsillo/.test(u)) return r.fulfill({ json: { temas: [], recortes: [] } });
      if (/\/empezar$/.test(u)) return r.fulfill({ status: 503, json: { error: { message: 'simulada' } } });
      if (r.request().method() === 'POST' && /news\/$/.test(u)) { await new Promise(z => setTimeout(z, 900)); return r.fulfill({ json: { content: [{ type: 'text', text: '<json>' + JSON.stringify(respuesta) + '</json>' }] } }); }
      return r.fulfill({ status: 404, json: {} });
    });
    await p.route(/tile\.openstreetmap\.org/, r => r.abort());
    // 1 · primera visita: el ejemplo vivo nace solo
    await p.goto(URL_); await p.waitForTimeout(1500);
    await p.screenshot({ path: path.join(dir, `01-primera-nace-${nom}.png`) });
    await p.waitForTimeout(4000);
    await p.screenshot({ path: path.join(dir, `02-primera-${nom}.png`) });
    ok(await p.locator('#articula .pz.centro').count() === 1, `${nom}: el hecho de ejemplo tiene centro`);
    ok(await p.locator('#articula .pz:not(.centro)').count() >= 10, `${nom}: y piezas alrededor (${await p.locator('#articula .pz:not(.centro)').count()})`);
    ok(await p.locator('#invita').isVisible(), `${nom}: la invitación a traer lo tuyo se ve`);
    // tocar una pieza abre su ficha
    await p.locator('#articula .pz:not(.centro)').nth(2).click(); await p.waitForTimeout(500);
    ok(await p.locator('#ficha.on').count() === 1, `${nom}: tocar una pieza abre su ficha`);
    await p.screenshot({ path: path.join(dir, `03-ficha-${nom}.png`) });
    await p.locator('#ficha .cierra').click();
    // 2 · la pregunta de ejemplo
    await p.locator('[data-ej="ej-alejandria"]').click(); await p.waitForTimeout(5000);
    await p.screenshot({ path: path.join(dir, `04-pregunta-${nom}.png`) });
    ok(await p.locator('#articula .pz.centro .sabe').count() === 1, `${nom}: la pregunta enseña lo que se sabe`);
    // 3 · con cuenta: traer algo hace nacer un tema tuyo
    await p.evaluate(() => localStorage.setItem('aa_codigo', 'prueba-123456'));
    respuesta = respuestaDe('constantinopla.json');
    await p.fill('#q', 'Constantinopla cayó el 29 de mayo de 1453'); await p.locator('#enviar').click();
    await p.waitForTimeout(500); await p.screenshot({ path: path.join(dir, `05-traes-semilla-${nom}.png`) });
    await p.waitForTimeout(1500); await p.screenshot({ path: path.join(dir, `06-traes-borrador-${nom}.png`) });
    await p.waitForTimeout(3500); await p.screenshot({ path: path.join(dir, `07-traes-sellado-${nom}.png`) });
    ok(await p.locator('#articula .pz.borr').count() === 0, `${nom}: tras comprobar no queda ningún borrador`);
    ok(await p.locator('#puertas .puerta').count() >= 3, `${nom}: hay de 3 a 5 opciones para seguir (${await p.locator('#puertas .puerta').count()})`);
    ok(await p.evaluate(() => { const t = window.andalsoApp.tema(); return t && !t.demo && t.escenario === 'hecho' && t.forma === 'historia'; }), `${nom}: es un tema tuyo, hecho histórico`);
    console.log(nom, 'errores de consola:', errores.length, errores.slice(0, 5));
    if (errores.length) fallos++;
    await c.close();
  }
  await b.close(); console.log(fallos ? `${fallos} fallos` : 'todo bien'); process.exit(fallos ? 1 : 0);
})();
