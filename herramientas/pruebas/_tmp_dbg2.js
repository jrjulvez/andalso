const { chromium } = require('playwright'); const D = '/tmp/claude-0/-home-user-andalso/b22cf44e-da67-5826-8a9f-b0e76a2edddc/scratchpad/v/';
(async () => { const b = await chromium.launch(); const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message)); p.on('console', m => m.type() === 'error' && er.push(m.text()));
 await p.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, json: {} }));
 await p.goto('http://localhost:8767/mesa/escenario/'); await p.waitForTimeout(6500);
 await p.click('#puertas .puerta'); await p.waitForTimeout(6000);
 await p.screenshot({ path: D + 'dbg2.png' }); console.log(er);
 await b.close(); })();
