const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
 for (const mob of [false,true]) {
  const p = await b.newPage(mob?{ viewport: { width: 390, height: 844 }, isMobile:true, hasTouch:true, deviceScaleFactor:2 }:{ viewport: { width: 1440, height: 900 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.route(/commons\.wikimedia\.org\/w\/api/, r => r.fulfill({contentType:'application/json', body: '{}'}));
  await p.route('https://api.andalso.news/**', r => r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"recortes":[]}'}));
  await p.goto('http://localhost:8767/mesa/'); await p.evaluate(()=>localStorage.clear()); await p.reload(); await p.waitForTimeout(1200);
  await p.click('#verej'); await p.waitForTimeout(800); const pre=mob?'m':'d';
  if (mob) await p.click('[data-tvtab="componer"]').catch(()=>{});
  await p.screenshot({path:`/tmp/${pre}-ej1.png`});
  for (const v of ['conexiones','tiempo','causa']) { await p.click(`[data-vista2="${v}"]`); await p.waitForTimeout(600); await p.screenshot({path:`/tmp/${pre}-ej-${v}.png`}); }
  await p.close(); }
 await b.close(); })();
