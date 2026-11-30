const { chromium } = require('playwright');
(async () => { const b = await chromium.launch();
 for (const mob of [false,true]) {
  const p = await b.newPage(mob?{ viewport: { width: 390, height: 844 }, isMobile:true, hasTouch:true, deviceScaleFactor:2 }:{ viewport: { width: 1440, height: 900 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.route(/commons\.wikimedia\.org\/w\/api/, r => r.fulfill({contentType:'application/json', body: '{}'}));
  await p.route('https://api.andalso.news/**', r => r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"recortes":[]}'}));
  await p.goto('http://localhost:8767/mesa/'); await p.evaluate(()=>localStorage.clear()); await p.reload(); await p.waitForTimeout(1000);
  await p.click('#verej'); await p.waitForTimeout(600); const pre=mob?'m':'d';
  if (mob) await p.click('[data-tvtab="componer"]').catch(()=>{});
  await p.click('[data-vista2="conexiones"]'); await p.waitForTimeout(600);
  const bb = async s => (await p.$(s)).boundingBox();
  const a = await bb('[data-nodo="e5"]'), t = await bb('[data-nodo="e7"]'), st = await bb('#zs');
  const ax=a.x+a.width/2, ay=a.y+a.height/2;
  if (!mob) {
    await p.mouse.move(ax,ay); await p.mouse.down(); for (let i=1;i<=10;i++) await p.mouse.move(ax+i*12, ay-i*8); await p.mouse.up(); await p.waitForTimeout(300);
    console.log('pos', await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.aa_temas).find(t=>t.id==='ej-apagon').pos)));
    console.log('menu tras arrastre?', !!(await p.$('.zpop')));
    const a2 = await bb('[data-nodo="e5"]'); const tx=t.x+t.width/2, ty=t.y+t.height/2;
    await p.mouse.move(a2.x+a2.width/2,a2.y+a2.height/2); await p.mouse.down(); for (let i=1;i<=12;i++) await p.mouse.move(a2.x+a2.width/2+(tx-a2.x-a2.width/2)*i/12, a2.y+a2.height/2+(ty-a2.y-a2.height/2)*i/12); await p.screenshot({path:`/tmp/${pre}-drag-diana.png`}); await p.mouse.up(); await p.waitForTimeout(300);
    await p.screenshot({path:`/tmp/${pre}-drag-rel.png`});
    await p.click('.zpop-acc button:has-text("explica")'); await p.waitForTimeout(300);
    await p.mouse.dblclick(st.x+80, st.y+st.height-90); await p.waitForTimeout(300);
    await p.fill('.zpop-f input','¿Qué decía el plan de 2021?'); await p.click('.zpop-acc button.pri'); await p.waitForTimeout(400);
    await p.click('[data-conf]', {force:true}).catch(()=>{}); await p.waitForTimeout(300);
    const btn = await p.$('.zpop-acc button:has-text("entre las dos")'); if (btn) { await btn.click(); await p.waitForTimeout(400); }
    await p.screenshot({path:`/tmp/${pre}-drag-fin.png`});
    console.log('notas', await p.evaluate(()=>JSON.parse(localStorage.aa_temas).find(t=>t.id==='ej-apagon').notas.map(n=>n.txt).join(' | ')));
  } else {
    const c = await p.context().newCDPSession(p);
    await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:ax,y:ay}]});
    for (let i=1;i<=8;i++) await c.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:ax+i*6,y:ay+i*10}]});
    await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}); await p.waitForTimeout(300);
    console.log('pos movil', await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.aa_temas).find(t=>t.id==='ej-apagon').pos)));
    await p.screenshot({path:`/tmp/${pre}-drag-fin.png`});
  }
  await p.close(); }
 await b.close(); })();
