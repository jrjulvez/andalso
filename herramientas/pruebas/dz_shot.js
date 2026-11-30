const { chromium } = require('playwright');
const fs = require('fs');
const MAP = [[/railway|train/i,'tren'],[/documents|report/i,'informe'],[/battery/i,'baterias'],[/control room/i,'subestacion'],[/outage|night/i,'apagon'],[/vivienda|apartment/i,'vivienda'],[/Bernini|colonnade/i,'arte'],[/substation|subestaci/i,'subestacion'],[/pylon|voltage/i,'red'],[/solar|fotovolt/i,'solar']];
const CRED = {apagon:'Ejemplo de autor',vivienda:'Ejemplo de autor',arte:'Ejemplo de autor',subestacion:'Ejemplo',red:'Ejemplo',solar:'Ejemplo'};
async function prep(p){
  await p.route(/commons\.wikimedia\.org\/w\/api\.php/, r => { const q = decodeURIComponent(new URL(r.request().url()).searchParams.get('gsrsearch')||''); const k=(MAP.find(m=>m[0].test(q))||[0,'apuntes'])[1];
    r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({query:{pages:{'1':{index:1,title:'File:'+k+'.jpg',imageinfo:[{thumburl:'https://upload.wikimedia.org/standin/'+k+'.jpg',width:1200,height:800,descriptionurl:'https://commons.wikimedia.org/wiki/File:'+k+'.jpg',extmetadata:{Artist:{value:CRED[k]||'Autor'},LicenseShortName:{value:'CC BY-SA 4.0'}}}]}}}})}); });
  await p.route(/upload\.wikimedia\.org\/standin\//, r => { const k = r.request().url().split('/').pop(); r.fulfill({contentType:'image/jpeg',body:fs.readFileSync('/home/claude/render/dz_fotos/'+k)}); });
}
(async () => {
  const b = await chromium.launch();
  const jobs = process.argv.slice(2);
  for (const j of jobs) {
    const [page, dev, extra, out, full] = j.split(',');
    const mob = dev==='m';
    const p = await b.newPage(mob?{viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:2}:{viewport:{width:1440,height:900}});
    p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => { if (m.type()==='error') console.log('CONSOLE', m.text()); });
    await prep(p);
    await p.goto(`http://localhost:8767/mesa/diseno/${page}.html${extra?'?'+extra.replace(/;/g,'&'):''}`); await p.waitForTimeout(2200);
    await p.screenshot({path:out, fullPage: full==='full'});
    await p.close();
  }
  await b.close();
})();
