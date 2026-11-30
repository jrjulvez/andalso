const { chromium } = require('playwright');
const B=[['b1','2025-04-28','Apagón general en la península','La red se vino abajo a las 12:33 y dejó sin luz a casi toda España y Portugal durante horas.'],['b2','2025-04-28','Oscilaciones de tensión previas','Minutos antes se registraron oscilaciones de tensión en el sur que la red no pudo amortiguar.'],['b3','2025-06-17','Informe del Gobierno','El informe oficial atribuye el colapso a un fallo de control de tensión y reparte responsabilidades.'],['b4','2025-10-03','Las eléctricas discrepan','Las empresas niegan haber incumplido y apuntan al operador del sistema.'],['b5','','Más almacenamiento con baterías','Expertos piden más baterías y compensadores síncronos para dar estabilidad.']];
const tema={id:'t1',titulo:'El apagón y la red eléctrica',modo:'noticia',creado:Date.now(),actualizado:Date.now(),secciones:[['pasa','Qué pasó','¿?'],['causas','Causas','¿?'],['partes','Quién dice qué','¿?'],['futuro','Qué cambia','¿?']],bloques:B.map((b,i)=>({id:b[0],sec:['pasa','causas','causas','partes','futuro'][i],titulo:b[2],texto:b[3],puntos:[],fuentes:[],fecha:b[1],rel:i==3?[{con:'b3',tipo:'contradice',porque:'niegan el reparto'}]:[]})),hilo:[],caminos:[],fuentes:[]};
const an={relaciones:[{a:'b2',b:'b1',tipo:'explica',porque:'la oscilación precede al colapso'},{a:'b3',b:'b2',tipo:'amplia',porque:'el informe detalla el control de tensión'},{a:'b5',b:'b2',tipo:'consecuencia',porque:'respuesta a la inestabilidad'}],cadena:['b2','b1','b3','b5'],faltan:[{entre:['b3','b5'],q:'¿Qué medidas aprobó el Gobierno tras el informe?'}],explorar:[{a:'b4',b:'b5',q:'¿Quién pagaría las baterías que piden los expertos?'},{a:'b1',b:'b4',q:'¿Hay precedentes de apagones con disputas similares en Europa?'},{a:'',b:'',q:'¿Qué papel tienen las renovables en la estabilidad?'}],tiempo:['¿Hubo avisos de inestabilidad en 2024?']};
(async () => {
  const b = await chromium.launch();
  for (const mob of [false,true]) {
  const p = await b.newPage(mob?{ viewport: { width: 390, height: 844 }, isMobile:true, hasTouch:true, deviceScaleFactor:2 }:{ viewport: { width: 1440, height: 900 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.route(/commons\.wikimedia\.org\/w\/api/, r => r.fulfill({contentType:'application/json', body: '{}'}));
  await p.route('https://api.andalso.news/bolsillo', r => r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:'{"recortes":[]}'}));
  await p.route('https://api.andalso.news/', async r => { const body=r.request().postData(); const j=JSON.parse(body); console.log('model',j.model,'tools',!!j.tools); await new Promise(x=>setTimeout(x,900)); r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({content:[{type:'text',text:'<json>'+JSON.stringify(an)+'</json>'}]})}); });
  await p.goto('http://localhost:8767/mesa/'); await p.evaluate(t=>{localStorage.clear(); localStorage.setItem('aa_codigo','x'); localStorage.setItem('aa_temas',JSON.stringify([t]));},tema); await p.goto('http://localhost:8767/mesa/#tema-t1'); await p.reload(); await p.waitForTimeout(1500);
  const pre = mob?'m':'d';
  if (mob) { await p.click('[data-tvtab="componer"]').catch(()=>{}); await p.waitForTimeout(300); }
  for (const v of []) {
    await p.locator(`[data-vista2="${v}"]:visible, [data-vistad="${v}"]:visible`).first().click(); await p.waitForTimeout(300);
    if (v==='conexiones') await p.screenshot({path:`/tmp/${pre}-cx0.png`});
    await p.waitForTimeout(1300);
    const el = await p.$('.vx'); await el.screenshot({path:`/tmp/${pre}-${v}.png`});
  }
  const shot = async n => p.screenshot({path:`/tmp/${pre}-${n}.png`});
  await p.click('[data-vista2="conexiones"]'); await p.waitForTimeout(1800); await (await p.$('#zs')).scrollIntoViewIfNeeded(); await shot('z1');
  await p.click('.cx-n >> nth=1'); await p.waitForTimeout(500); await shot('z2');
  await p.click('.zpop-acc button:has-text("Relacionarla")'); await p.waitForTimeout(400);
  await p.click('.cx-n >> nth=3'); await p.waitForTimeout(400); await shot('z3');
  await p.click('.zpop-acc button:has-text("contradice")'); await p.waitForTimeout(400);
  console.log('rels', await p.evaluate(()=>JSON.parse(localStorage.aa_temas)[0].bloques.map(b=>(b.rel||[]).map(r=>r.con+r.tipo).join('|')).join(',')));
  await p.click('[data-z="+"]'); await p.click('[data-z="+"]'); await p.waitForTimeout(300); await shot('z4');
  await p.click('[data-vista2="tiempo"]'); await p.waitForTimeout(800); await (await p.$('#zs')).scrollIntoViewIfNeeded(); await shot('t1');
  await p.click('[data-z="+"]'); await p.click('[data-z="+"]'); await p.click('[data-z="+"]'); await p.waitForTimeout(300); await shot('t2');
  await p.click('[data-z="fit"]'); await p.waitForTimeout(200);
  await p.click('.tx-anio >> nth=0', {force:true}); await p.waitForTimeout(400); await shot('t3');
  await p.fill('.zpop-f input','¿Hubo avisos previos?'); await p.click('.zpop-f [data-guarda]'); await p.waitForTimeout(300);
  console.log('caminos', await p.evaluate(()=>JSON.stringify(JSON.parse(localStorage.aa_temas)[0].caminos)));
  await p.close(); }
  await b.close();
})();
