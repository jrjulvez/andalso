// móvil 390x844 táctil: pantalla completa, pellizco y arrastre con CDP, pregunta a la IA y vuelta al mapa
const { chromium } = require('playwright'); const { rutas } = require('./int_comun');
const resp = txt => { const q = (txt.match(/Su pregunta: «([^»]+)»/) || [0, ''])[1]; return { titulo: 'Sobre: ' + q.slice(0, 40), respuesta: 'Respuesta simulada.', puntos: [{ texto: 'Dato', fuente: 'Fuente', url: 'https://example.org' }], foto: 'battery', fecha: '2025-07-01', seccion: 'cambia', relacion: {}, caminos: [] }; };
(async () => { const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }); const err = await rutas(p, { respuesta: resp, espera: 400 });
  const ok = (c, m) => console.log((c ? 'OK  ' : 'FALLA ') + m);
  const T = () => p.evaluate(() => JSON.parse(localStorage.aa_temas).find(t => t.id === 'ej-apagon'));
  const bb = async s => { const e = await p.$(s); return e ? e.boundingBox() : null; };
  await p.goto('http://localhost:' + (process.env.PUERTO || 8767) + '/mesa/'); await p.evaluate(() => { localStorage.clear(); localStorage.setItem('aa_codigo', 'x'); }); await p.reload(); await p.waitForTimeout(1000);
  await p.locator('.isla[data-ejemplo]').dispatchEvent('click'); await p.waitForTimeout(900); await p.waitForTimeout(700);
  await p.tap('[data-tvtab="componer"]').catch(() => {}); await p.waitForTimeout(300);
  await p.tap('[data-vista2="conexiones"]'); await p.waitForTimeout(1600);
  const full = await p.evaluate(() => { const r = document.querySelector('#dx').getBoundingClientRect(); return [r.x, r.y, r.width, r.height].map(Math.round).join(','); });
  ok(full === '0,0,390,844', 'pantalla completa en el móvil (' + full + ')');
  await p.screenshot({ path: '/tmp/int-m-cx.png' });
  const c = await p.context().newCDPSession(p);
  const L = await bb('#cxL'), cx = L.x + L.width / 2, cy = L.y + L.height / 2;
  const k0 = await p.evaluate(() => dash.cam.k);
  const tp = d => [{ x: cx - d, y: cy, id: 1 }, { x: cx + d, y: cy, id: 2 }];
  await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(30) });
  for (let d = 30; d <= 120; d += 15) await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(d) });
  await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(300);
  const k1 = await p.evaluate(() => dash.cam.k); ok(k1 > k0 * 1.5, `pellizco acerca (${k0.toFixed(2)} → ${k1.toFixed(2)})`);
  await p.screenshot({ path: '/tmp/int-m-pellizco.png' });
  // arrastrar una pieza con un dedo
  await p.evaluate(() => dash.encaja()); await p.waitForTimeout(300);
  const pz = await bb('[data-it="e1"]'); const p0 = await p.evaluate(() => dash.posDe('e1').slice());
  const ax = pz.x + pz.width / 2, ay = pz.y + pz.height * .7;
  await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: ax, y: ay }] });
  for (let i = 1; i <= 8; i++) await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: ax + i * 6, y: ay + i * 10 }] });
  await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(300);
  const p1 = ((await T()).pos || {}).e1; ok(p1 && Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) > 40, 'arrastre de una pieza con el dedo');
  // arrastre del lienzo con un dedo (desplaza)
  const x0 = await p.evaluate(() => dash.cam.x);
  await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 40, y: 600 }] });
  for (let i = 1; i <= 8; i++) await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 40 + i * 15, y: 600 }] });
  await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(200);
  ok(await p.evaluate(() => dash.cam.x) > x0 + 60, 'desplazar el lienzo con el dedo');
  // tocar pieza: ficha en hoja; pregunta desde la ficha → chat → añadir → vuelve al mapa a pantalla completa
  await p.evaluate(() => dash.encaja()); await p.waitForTimeout(300);
  await p.tap('[data-it="e3"]'); await p.waitForTimeout(800); await p.screenshot({ path: '/tmp/int-m-ficha.png' });
  await p.tap('.dx-ficha [data-q] >> nth=0'); await p.waitForTimeout(300);
  ok(await p.isVisible('#tv-hilo'), 'la pregunta abre el chat real');
  await p.waitForSelector('[data-anade]', { timeout: 6000 }); await p.screenshot({ path: '/tmp/int-m-chat.png' });
  await p.tap('[data-anade]'); await p.waitForTimeout(1400);
  ok(await p.isVisible('#dx #cxL'), 'tras añadir, de vuelta al mapa');
  const t = await T(), nb = t.bloques[t.bloques.length - 1];
  ok(nb.rel.some(r => r.con === 'e3') && t.pos[nb.id], 'pieza nueva junto a su origen');
  await p.screenshot({ path: '/tmp/int-m-anadida.png' });
  // tiempo y causa en el móvil
  await p.tap('[data-vistad="tiempo"]'); await p.waitForTimeout(1000); await p.screenshot({ path: '/tmp/int-m-tx.png' });
  const TL = await bb('#txL'), ppd = await p.evaluate(() => dash.txs.ppd), mx = TL.x + TL.width / 2, my = TL.y + 300;
  const tq = d => [{ x: mx - d, y: my, id: 1 }, { x: mx + d, y: my, id: 2 }];
  await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tq(30) });
  for (let d = 30; d <= 110; d += 10) await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tq(d) });
  await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(300);
  ok(await p.evaluate(() => dash.txs.ppd) > ppd * 1.5, 'pellizco en Tiempo estira el tiempo');
  await p.tap('[data-vistad="causa"]'); await p.waitForTimeout(1000); await p.screenshot({ path: '/tmp/int-m-cz.png' });
  // volver
  await p.tap('#bVolver'); await p.waitForTimeout(600);
  ok(await p.isVisible('.tv-sec') && await p.isVisible('.tv-mtabs'), 'botón volver: de nuevo en la composición');
  await p.screenshot({ path: '/tmp/int-m-vuelta.png' });
  console.log(err.length ? 'ERRORES:\n' + err.join('\n') : 'consola: 0 errores');
  await b.close(); })();
