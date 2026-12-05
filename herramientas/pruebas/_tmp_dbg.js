const { chromium } = require('playwright'); const D = '/tmp/claude-0/-home-user-andalso/b22cf44e-da67-5826-8a9f-b0e76a2edddc/scratchpad/v/';
(async () => { const b = await chromium.launch(); for (const mov of [false, true]) { const p = await (await b.newContext(mov ? { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 } : { viewport: { width: 1440, height: 900 } })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message));
 await p.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, json: {} }));
 await p.goto('http://localhost:8767/mesa/escenario/' + (process.argv[2] || '')); await p.waitForTimeout(6500);
 await p.screenshot({ path: D + 'dbg' + (mov ? 'm' : 'e') + '.png' }); console.log(er);
 } await b.close(); })();
