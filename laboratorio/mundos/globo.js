// El globo: una Tierra que gira hasta donde estás y dibuja por dónde has pasado.
const Globo = (() => {
  const c = document.getElementById('globo'), g = c.getContext('2d'), quieto = matchMedia('(prefers-reduced-motion:reduce)');
  const COL = { mar: '#2143d6', agua: '#1834b0', tierra: '#e6eaff', linea: 'rgba(255,255,255,.10)', coral: '#ff8a68' };
  let basta = null, fina = null, W = 0, H = 0, dpr = 1, rq = 0, ruta = [], aqui = null, via = null, deriva = false, alPintar = null, ult = 0;
  const v = { l: -5, f: 30, R: 200, x: 0, y: 0 }, d = Object.assign({}, v); // dónde está la cámara y dónde quiere estar
  const proy = d3.geoOrthographic().clipAngle(90).precision(.4), trazo = d3.geoPath(proy, g), reja = d3.geoGraticule().step([20, 20])();
  fetch('lib/tierra-110.json').then(r => r.json()).then(t => { basta = topojson.feature(t, t.objects.land); pide(); return fetch('lib/tierra-50.json'); }).then(r => r.json()).then(t => { fina = topojson.feature(t, t.objects.land); pide(); }).catch(() => {});
  function mide() { W = innerWidth; H = innerHeight; dpr = Math.min(2, devicePixelRatio || 1); c.width = W * dpr; c.height = H * dpr; }
  const pide = () => { if (!rq) rq = requestAnimationFrame(cuadro); }, suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function cuadro(t) {
    rq = 0; const dt = Math.min(50, t - ult || 16); ult = t; let vivo = false;
    if (via) { const k = Math.min(1, (t - (via.t0 = via.t0 || t)) / via.ms), e = suave(k), p = via.gira(e); v.l = p[0]; v.f = p[1]; for (const q of ['R', 'x', 'y']) v[q] = via.de[q] + (via.a[q] - via.de[q]) * e; v.R *= 1 - via.salto * Math.sin(Math.PI * e); via.k = e; if (k < 1) vivo = true; else via = null; }
    else if (deriva && !quieto.matches) { v.l += dt * .006; vivo = true; }
    pinta(vivo); if (alPintar) alPintar(vivo); if (vivo) pide();
  }
  function pinta(rapido) {
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H); proy.rotate([-v.l, -v.f]).scale(v.R).translate([v.x, v.y]);
    g.beginPath(); g.arc(v.x, v.y, v.R, 0, 7); g.fillStyle = COL.agua; g.fill(); g.beginPath(); trazo(reja); g.strokeStyle = COL.linea; g.lineWidth = 1; g.stroke();
    const t = !rapido && fina && v.R > 170 ? fina : basta; if (t) { g.beginPath(); trazo(t); g.fillStyle = COL.tierra; g.fill(); }
    g.strokeStyle = COL.coral; g.lineCap = g.lineJoin = 'round'; g.lineWidth = 3;
    ruta.forEach(([a, b], i) => { let z = b; if (via && i === ruta.length - 1 && via.dibuja) { if (via.k <= .02) return; z = d3.geoInterpolate(a, b)(via.k); } g.beginPath(); trazo({ type: 'LineString', coordinates: [a, z] }); g.stroke(); });
    if (aqui && !(via && via.k < .85)) { const p = proy(aqui); if (visible(aqui)) { g.beginPath(); g.arc(p[0], p[1], 9, 0, 7); g.fillStyle = COL.coral; g.fill(); g.lineWidth = 4; g.strokeStyle = '#fff'; g.stroke(); } }
  }
  const visible = p => d3.geoDistance(p, [v.l, v.f]) < Math.PI / 2 - .02;
  function va(p, marco, op) { // vuela hasta un sitio
    op = op || {}; const de = [v.l, v.f], lejos = d3.geoDistance(de, p); const a = Object.assign({}, v, marco); deriva = false;
    if (quieto.matches || op.ya) { Object.assign(v, a, { l: p[0], f: p[1] }); via = null; return pide(); }
    via = { gira: d3.geoInterpolate(de, p), de: Object.assign({}, v), a, ms: 900 + lejos * 520, salto: Math.min(.5, lejos * .22), dibuja: op.dibuja, k: 0 }; pide();
  }
  addEventListener('resize', () => { mide(); pide(); }); mide();
  return { va, pide, visible, v, proy: p => proy(p), km: (a, b) => d3.geoDistance(a, b) * 6371, set ruta(r) { ruta = r; pide(); }, set aqui(p) { aqui = p; pide(); }, set deriva(x) { deriva = x; pide(); }, set alPintar(f) { alPintar = f; }, get W() { return W; }, get H() { return H; }, gira(dx, dy) { via = null; deriva = false; const k = 57.3 / v.R; v.l -= dx * k; v.f = Math.max(-88, Math.min(88, v.f + dy * k)); pide(); }, zoom(k) { via = null; v.R = Math.max(110, Math.min(2600, v.R * k)); pide(); } };
})();
