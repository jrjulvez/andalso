const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  p.on('pageerror', e => console.log('ERR', e.message, e.stack)); p.on('console', m => console.log('LOG', m.text()));
  await p.goto('http://localhost:8767/mesa/escenario/esquema/?limpio=1&f=ideas'); await p.waitForTimeout(1500);
  
  await p.click('.esq-formas [data-f="tiempo"]'); await p.waitForTimeout(1600);
  await b.close();
})();
