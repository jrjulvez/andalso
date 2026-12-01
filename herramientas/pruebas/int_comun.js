// utilidades comunes para las pruebas de integración de los paneles
const FOTOS = { apag: 'apagon', outage: 'apagon', volt: 'red', trans: 'red', subst: 'informe', plant: 'central', control: 'control', wind: 'solar', solar: 'solar', batt: 'baterias', bater: 'baterias', red: 'red' };
let n = 0;
async function rutas(p, opts = {}) {
  const errores = [];
  p.on('pageerror', e => errores.push('pageerror: ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errores.push('console: ' + m.text()); });
  // el resto del intermediario (temas, cupo…): respuesta vacía, para que no salga a la red
  await p.route('https://api.andalso.news/**', r => r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ temas: [], recortes: [], usadas: 2, cupo: 5 }) }));
  await p.route(/commons\.wikimedia\.org\/w\/api/, r => {
    const u = new URL(r.request().url()); const q = (u.searchParams.get('gsrsearch') || u.searchParams.get('titles') || '').toLowerCase();
    const k = Object.keys(FOTOS).find(x => q.includes(x));
    if (!k) return r.fulfill({ contentType: 'application/json', body: '{}' });
    const t = 'File:Prueba ' + (++n) + '.jpg';
    r.fulfill({ contentType: 'application/json', body: JSON.stringify({ query: { pages: { '1': { index: 1, title: t, imageinfo: [{ thumburl: 'http://localhost:' + (process.env.PUERTO || 8767) + '/mesa/diseno/dash-fotos/' + FOTOS[k] + '.jpg', url: 'x', width: 1200, descriptionurl: 'https://commons.wikimedia.org/', extmetadata: { LicenseShortName: { value: 'CC BY-SA 4.0' }, Artist: { value: 'Autor de prueba' }, ImageDescription: { value: 'objeto' } } }] } } } }) });
  });
  await p.route('https://api.andalso.news/bolsillo', r => r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ recortes: opts.recortes || [] }) }));
  await p.route('https://api.andalso.news/', async r => {
    if (r.request().method() === 'OPTIONS') return r.fulfill({ headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' } });
    const j = JSON.parse(r.request().postData()); const txt = j.messages[0].content;
    await new Promise(x => setTimeout(x, opts.espera || 500));
    let o;
    if (/RELACIONAR e INVESTIGAR/.test(txt)) o = opts.analisis ? opts.analisis(txt) : { relaciones: [], cadena: [], faltan: [], explorar: [], tiempo: [] };
    else o = opts.respuesta ? opts.respuesta(txt) : { titulo: 'Respuesta simulada', respuesta: 'Texto de prueba.', puntos: [{ texto: 'Un punto', fuente: 'Fuente', url: 'https://example.org' }], foto: '', fecha: '', seccion: '', relacion: {}, caminos: [] };
    r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ content: [{ type: 'text', text: '<json>' + JSON.stringify(o) + '</json>' }], stop_reason: 'end_turn' }) });
  });
  return errores;
}
module.exports = { rutas };
