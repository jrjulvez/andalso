// Arrastre de una pieza en Conexiones, con ratón (escritorio) y con el dedo (móvil, por CDP)
const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); let fallos = 0;
 for (const mob of [false, true]) {
  const c = await b.newContext(mob ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 } });
  const p = await c.newPage(); p.on('pageerror', e => { fallos++; console.log('ERR', e.message); });
  await p.route(/commons\.wikimedia\.org\/w\/api/, r => r.fulfill({ contentType: 'application/json', body: '{}' }));
  await p.route('https://api.andalso.news/**', r => r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"recortes":[],"temas":[]}' }));
  await p.goto('http://localhost:' + (process.env.PUERTO || 8767) + '/mesa/'); await p.evaluate(() => localStorage.clear()); await p.reload(); await p.waitForTimeout(1200);
  await p.locator('[data-ejemplo]').first().dispatchEvent('click'); await p.waitForTimeout(1200);
  if (mob) await p.click('[data-tvtab="componer"]').catch(() => {});
  await p.locator('[data-vista2="conexiones"]:visible').first().click(); await p.waitForTimeout(1500);
  await p.evaluate(() => dash.encaja()); await p.waitForTimeout(300);
  const pos = () => p.evaluate(() => JSON.stringify((JSON.parse(localStorage.aa_temas).find(t => t.id === 'ej-apagon').pos || {}).e1));
  const antes = await pos(), a = await (await p.$('[data-it="e1"]')).boundingBox(), ax = a.x + a.width / 2, ay = a.y + a.height * .7;
  if (!mob) { await p.mouse.move(ax, ay); await p.mouse.down(); for (let i = 1; i <= 10; i++) await p.mouse.move(ax + i * 12, ay - i * 8); await p.mouse.up(); }
  else { const s = await c.newCDPSession(p); await s.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: ax, y: ay }] }); for (let i = 1; i <= 8; i++) await s.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: ax + i * 6, y: ay + i * 10 }] }); await s.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); }
  await p.waitForTimeout(400); const despues = await pos();
  const ok = despues && despues !== antes; if (!ok) fallos++;
  console.log((ok ? 'OK  ' : 'FALLA ') + (mob ? 'móvil' : 'escritorio') + ': e1 ' + antes + ' → ' + despues);
  await p.screenshot({ path: `/tmp/${mob ? 'm' : 'd'}-drag-fin.png` }); await c.close(); }
 await b.close(); process.exit(fallos ? 1 : 0); })();
