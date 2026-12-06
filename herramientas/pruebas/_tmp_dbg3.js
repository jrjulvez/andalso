const { chromium } = require('playwright'); const D = '/tmp/claude-0/-home-user-andalso/b22cf44e-da67-5826-8a9f-b0e76a2edddc/scratchpad/v/';
(async () => { const b = await chromium.launch(); for (const ej of ['ej-biblioteca-alejandria', 'ej-libre-albedrio', 'ej-guernica-1937', 'ej-ia-entender', 'ej-roma-constantinopla']) { const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage(); const er = []; p.on('pageerror', e => er.push(e.message)); p.on('console', m => m.type() === 'error' && er.push(m.text()));
 await p.route('https://api.andalso.news/**', r => r.fulfill({ status: 404, json: {} }));
 await p.goto('http://localhost:8767/mesa/escenario/'); await p.waitForTimeout(5000);
 await p.click(`#invita [data-ej="${ej}"]`); await p.waitForTimeout(6000);
 await p.screenshot({ path: D + ej + '.png' }); console.log(ej, er); }
 await b.close(); })();
