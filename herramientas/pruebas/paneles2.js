// Prototipo paneles2: foco, recorrido, respuesta simulada, rueda, arrastre y pellizco (capturas en /tmp/paneles/)
const { chromium } = require('playwright');
const U = 'http://localhost:8767/mesa/diseno/paneles2/';
const ok = (c, m) => console.log((c ? 'OK   ' : 'FALLA') + ' ' + m);
(async () => { const b = await chromium.launch();
  // ---------- escritorio ----------
  let p = await b.newPage({ viewport: { width: 1440, height: 900 } }); const err = []; p.on('pageerror', e => err.push(e.message));
  await p.goto(U + '?datos=ej&vista=mapa'); await p.waitForTimeout(700);
  await p.click('.nodo[data-id="e3"]'); await p.waitForTimeout(900);
  ok(await p.$eval('#v-mapa', v => v.classList.contains('foco')), 'clic en pieza abre el foco');
  ok(!(await p.$eval('#ficha', f => f.hidden)), 'la ficha se abre a la derecha');
  await p.screenshot({ path: '/tmp/paneles/i-d-foco.png' });
  await p.click('.nodo[data-id="e2"]'); await p.waitForTimeout(900);
  ok((await p.$$eval('.miga button', b => b.length)) === 3, 'el recorrido guarda los pasos (Mapa entero › e3 › e2)');
  await p.screenshot({ path: '/tmp/paneles/i-d-foco2.png' });
  const nAntes = await p.$$eval('#mm .nodo:not(.fuera):not(.hueco)', n => n.length);
  await p.click('.nodo.hueco >> nth=0'); await p.waitForTimeout(1000);
  await p.screenshot({ path: '/tmp/paneles/i-d-resp.png' });
  await p.click('#rSi'); await p.waitForTimeout(1100);
  const nDesp = await p.$$eval('#mm .nodo:not(.fuera):not(.hueco)', n => n.length);
  ok(nDesp === nAntes + 1, `la respuesta entra como pieza vecina (${nAntes} → ${nDesp})`);
  await p.screenshot({ path: '/tmp/paneles/i-d-nueva.png' });
  await p.keyboard.press('Escape'); await p.keyboard.press('Escape'); await p.waitForTimeout(800);
  ok(!(await p.$eval('#v-mapa', v => v.classList.contains('foco'))), 'Esc vuelve al mapa entero');
  // rueda: zoom
  const t0 = await p.$eval('#mm', e => e.style.transform);
  await p.mouse.move(700, 450); await p.mouse.wheel(0, -300); await p.waitForTimeout(300);
  ok(t0 !== await p.$eval('#mm', e => e.style.transform), 'la rueda del ratón acerca');
  // arrastrar una pieza con el ratón
  await p.click('.zoom .enc'); await p.waitForTimeout(600);
  const bx = await (await p.$('.nodo[data-id="e5"]')).boundingBox();
  await p.mouse.move(bx.x + 100, bx.y + 40); await p.mouse.down(); await p.mouse.move(bx.x + 180, bx.y + 140, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(300);
  const bx2 = await (await p.$('.nodo[data-id="e5"]')).boundingBox();
  ok(Math.abs(bx2.y - bx.y) > 50 && !(await p.$eval('#v-mapa', v => v.classList.contains('foco'))), 'arrastrar coloca la pieza sin abrir el foco');
  // lo que falta
  await p.click('#bFalta'); await p.waitForTimeout(500); await p.screenshot({ path: '/tmp/paneles/i-d-falta.png' });
  ok((await p.$$eval('.falta-i', x => x.length)) > 3, 'el cajón «Lo que falta» lista huecos');
  await p.click('#cajon .cerrar');
  // relato con foco y corte
  await p.click('[data-v="relato"]'); await p.waitForTimeout(700); await p.click('.tarj[data-id="e4"]'); await p.waitForTimeout(600);
  await p.screenshot({ path: '/tmp/paneles/i-d-relato-foco.png' });
  ok(await p.$eval('#v-relato', v => v.classList.contains('hl')), 'en el relato, la pieza resalta sus relaciones');
  // por qué con foco
  await p.click('[data-v="porque"]'); await p.waitForTimeout(700); await p.keyboard.press('Escape'); await p.waitForTimeout(200); await p.click('#pc .nodo[data-id="e3"]'); await p.waitForTimeout(700);
  await p.screenshot({ path: '/tmp/paneles/i-d-porque-foco.png' });
  ok((await p.$$eval('#pc .nodo.on', n => n.length)) >= 3, 'en Por qué se ve todo lo que llevó y lo que provocó');
  // voces: pedir una voz
  await p.click('[data-v="voces"]'); await p.waitForTimeout(500); await p.click('.celda.vacia >> nth=0'); await p.waitForTimeout(900); await p.click('#rSi'); await p.waitForTimeout(600);
  ok((await p.$$eval('.celda.nuevo', n => n.length)) === 1, 'la voz pedida rellena su casilla');
  await p.screenshot({ path: '/tmp/paneles/i-d-voces.png' });
  // repaso
  await p.click('[data-v="repaso"]'); await p.waitForTimeout(400); await p.click('#rpMostrar'); await p.waitForTimeout(300);
  await p.screenshot({ path: '/tmp/paneles/i-d-repaso.png' });
  // entre temas: puente
  await p.click('[data-v="temas"]'); await p.waitForTimeout(800); await p.click('.pe >> nth=0'); await p.waitForTimeout(500);
  await p.screenshot({ path: '/tmp/paneles/i-d-puente.png' });
  ok(!(await p.$eval('#ficha', f => f.hidden)), 'tocar una línea abre el puente');
  console.log('errores escritorio:', err.length ? err : 'ninguno'); await p.close();

  // ---------- móvil ----------
  p = await b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }); const err2 = []; p.on('pageerror', e => err2.push(e.message));
  await p.goto(U + '?datos=ej&vista=mapa'); await p.waitForTimeout(700);
  await p.tap('.nodo[data-id="e3"]'); await p.waitForTimeout(900);
  ok(await p.$eval('#v-mapa', v => v.classList.contains('foco')), 'móvil: tocar abre el foco');
  await p.screenshot({ path: '/tmp/paneles/i-m-foco.png' });
  const c = await p.context().newCDPSession(p); const cx = 195, cy = 450;
  const tr0 = await p.$eval('#mm', e => e.style.transform);
  const tp = d => [{ x: cx - d, y: cy, id: 1 }, { x: cx + d, y: cy, id: 2 }];
  await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(40) });
  for (let d = 40; d <= 120; d += 10) await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(d) });
  await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(300);
  const tr1 = await p.$eval('#mm', e => e.style.transform);
  ok(tr0 !== tr1 && parseFloat(tr1.split('scale(')[1]) > parseFloat(tr0.split('scale(')[1]), `móvil: el pellizco amplía (${tr0.split('scale(')[1]} → ${tr1.split('scale(')[1]})`);
  // arrastre con un dedo
  await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 200, y: 700, id: 1 }] });
  for (let y = 700; y >= 500; y -= 20) await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 200, y, id: 1 }] });
  await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(300);
  ok(tr1 !== await p.$eval('#mm', e => e.style.transform), 'móvil: arrastrar con un dedo desplaza');
  await p.goto(U + '?datos=s150&vista=relato'); await p.waitForTimeout(800);
  await p.tap('.monton >> nth=0'); await p.waitForTimeout(400);
  await p.screenshot({ path: '/tmp/paneles/i-m-monton.png' });
  await p.goto(U + '?datos=ej&vista=relato'); await p.waitForTimeout(600); await p.tap('.tarj[data-id="e1"]'); await p.waitForTimeout(700);
  await p.screenshot({ path: '/tmp/paneles/i-m-ficha.png' });
  ok(!(await p.$eval('#ficha', f => f.hidden)), 'móvil: la ficha sube como hoja');
  await p.goto(U + '?datos=ej&vista=temas'); await p.waitForTimeout(800); await p.tap('.isla[data-id="ej"]'); await p.waitForTimeout(600);
  await p.screenshot({ path: '/tmp/paneles/i-m-tema.png' });
  console.log('errores móvil:', err2.length ? err2 : 'ninguno');
  await b.close(); })();
