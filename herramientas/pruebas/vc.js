const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage();
 p.on('pageerror', e => console.log('ERR', e.message));
 await p.route(/api\.andalso\.news|wikimedia/, r => r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"recortes":[]}'}));
 await p.goto('http://localhost:8767/?c=PRUEBA1234'); await p.waitForTimeout(1500);
 console.log(p.url(), await p.evaluate(()=>localStorage.aa_codigo));
 await p.goto('http://localhost:8767/mesa/?c=OTRA567890'); await p.waitForTimeout(1200);
 console.log(p.url(), await p.evaluate(()=>localStorage.aa_codigo)); await b.close(); })();
