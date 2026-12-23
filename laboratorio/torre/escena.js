// Una sola escena. Cada paso la cambia sobre lo que ya había; nada se borra.
const Escena = (() => {
  const T = window.THREE, caja = document.getElementById('esc'), quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const H = 1.5, MAX = 32, CAPAS = 46, CH = .52, FONDO = -CAPAS * CH, ZT = .4;
  let ren, esc, cam, sol, tw = [], pend = false, giro = 0, ok = false, vista = null;
  const act = {}, M = {}, O = {}, E = { pisos: 1, plantas: 5, capas: 0, rojas: 0, lean: 0, caida: 0, puntales: 0 };
  const col = c => new T.Color(c).convertSRGBToLinear(), mat = (c, o) => new T.MeshLambertMaterial(Object.assign({ color: col(c) }, o));
  const suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, sale = t => 1 - Math.pow(1 - t, 3), lim = (v, a, b) => Math.max(a, Math.min(b, v)), azar = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5; return x - Math.floor(x); };
  const nueva = (g, m, x, y, z, p) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; (p || esc).add(o); return o; };
  const caj = (m, x0, x1, y0, y1, z0, z1, p) => nueva(new T.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, p);
  const varios = (g, m, n) => { const o = new T.InstancedMesh(g, m, n); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; esc.add(o); return o; };
  function ventanas() { const c = document.createElement('canvas'); c.width = 256; c.height = 48; const x = c.getContext('2d'); x.fillStyle = '#3a3a34'; x.fillRect(0, 0, 256, 48); for (let i = 0; i < 8; i++) { x.fillStyle = i % 3 === 1 ? '#d9d9d9' : '#fff'; x.fillRect(5 + i * 32, 5, 22, 38); } const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t; }
  function inicia() {
    if (!T) return false; try { ren = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' }); } catch (e) { return false; }
    ren.outputEncoding = T.sRGBEncoding; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap; ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); caja.prepend(ren.domElement);
    esc = new T.Scene(); cam = new T.PerspectiveCamera(26, 1, 1, 1200);
    esc.add(new T.HemisphereLight(0xbfd8e6, 0x3a2c20, .55)); sol = new T.DirectionalLight(0xffd9a8, 1.05); sol.position.set(-60, 62, 58); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -.0008; sol.shadow.normalBias = .06; Object.assign(sol.shadow.camera, { left: -62, right: 62, top: 62, bottom: -62, near: 1, far: 260 }); esc.add(sol);
    Object.assign(M, { hierba: mat(0x2f7257), tierra: mat(0x7a5a43), tierra2: mat(0x5d4433), hoyo: mat(0x33251c), hueso: mat(0xf3eee1), tinta: mat(0x1d2420), acero: mat(0x3c4642), ocre: mat(0xe0ab45), moneda: mat(0xf0c662), roja: mat(0xc4553b), gente: mat(0xf0e2c8), vacio: mat(0x55675e), cable: mat(0x27342e), vivo: new T.MeshBasicMaterial({ color: col(0xffcf70) }) });
    // el terreno, cortado por delante, con el hoyo tapado
    const X = 90, ZA = -44, ZD = 7, P = 4.9; [[-X, -P], [P, X]].forEach(([a, b]) => { caj(M.hierba, a, b, -1.1, 0, ZA, ZD); caj(M.tierra, a, b, -11, -1.1, ZA, ZD); caj(M.tierra2, a, b, -80, -11, ZA, ZD); }); caj(M.hierba, -P, P, -1.1, 0, ZA, -P); caj(M.tierra, -P, P, -11, -1.1, ZA, -P); caj(M.hoyo, -P, P, -80, -11, ZA, -P); caj(M.hoyo, -P, P, -80, FONDO, -P, ZD);
    O.tapa = new T.Group(); esc.add(O.tapa); caj(M.hierba, -P, P, -1.1, -.02, ZD - .5, ZD, O.tapa); caj(M.tierra, -P, P, -11, -1.1, ZD - .5, ZD, O.tapa); caj(M.tierra2, -P, P, -80, -11, ZD - .5, ZD, O.tapa); O.cesped = caj(M.hierba, -P, P, -.5, -.01, 5.2, ZD - .5);
    O.losa = caj(M.acero, -6, 6, -.02, .7, -5.6, 5.9);
    O.piso = varios(new T.BoxGeometry(7.4, .34, 7.4), M.hueso, MAX); const mv = new T.MeshBasicMaterial({ map: ventanas() }), mt = new T.MeshLambertMaterial({ color: col(0x8a8f86) }); O.map = mv.map; O.vent = varios(new T.BoxGeometry(6.7, H - .34, 6.7), [mv, mv, mt, mt, mv, mv], MAX); O.vent.instanceColor = new T.InstancedBufferAttribute(new Float32Array(MAX * 3), 3);
    O.mon = varios(new T.CylinderGeometry(1.42, 1.42, CH * .86, 28), M.moneda, CAPAS * 9); O.mon2 = varios(O.mon.geometry, M.roja, CAPAS * 9);
    // diez centrales; cinco ya enchufadas
    const pf = []; for (let i = 0; i <= 12; i++) { const y = i / 12; pf.push(new T.Vector2(1.5 + 1.5 * Math.pow(1 - y, 2) + .35 * y * y, y * 7)); } const chim = new T.LatheGeometry(pf, 30); M.chim = mat(0xe9e3d4, { side: T.DoubleSide });
    O.pl = [[12, -14], [19.5, -11], [16, -22], [24, -20], [9, -25], [-12, -14], [-19.5, -11], [-16, -22], [-24, -20], [-9, -25]].map(([x, z], i) => { const g = new T.Group(); g.position.set(x, 0, z); esc.add(g); nueva(chim, M.chim, 0, 0, 0, g); nueva(new T.BoxGeometry(3, 1.6, 2), M.tinta, x < 0 ? -2.6 : 2.6, .8, 2, g); const c = new T.CatmullRomCurve3([new T.Vector3(x, .3, z + 2.6), new T.Vector3(x * .75, .3, z * .45), new T.Vector3(x * .35, .3, -5 + i % 5 * .4), new T.Vector3(x < 0 ? -3.6 : 3.6, .8, -3.2)]), geo = new T.TubeGeometry(c, 40, .24, 8); return { g, cab: nueva(geo, M.cable, 0, 0, 0), n: geo.index.count }; });
    // treinta mesas con gente
    O.me = []; for (let i = 0; i < 30; i++) { const s = i % 2 ? 1 : -1, k = i >> 1, g = new T.Group(); g.position.set(s * (9.6 + (k % 5) * 3.7), 0, 4.2 - Math.floor(k / 5) * 4.3); esc.add(g); nueva(new T.BoxGeometry(2.4, .22, 1.3), M.hueso, 0, 1.1, .4, g); nueva(new T.BoxGeometry(.2, 1.1, 1.1), M.tinta, -1, .55, .4, g); nueva(new T.BoxGeometry(.2, 1.1, 1.1), M.tinta, 1, .55, .4, g); const p = new T.Group(); g.add(p); const a = nueva(new T.CylinderGeometry(.34, .6, 1.8, 14), M.gente, 0, .9, -.8, p), b = nueva(new T.SphereGeometry(.42, 14, 12), M.gente, 0, 2.15, -.8, p); O.me.push({ p, a, b }); }
    // puntales
    O.pu = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => { const p0 = new T.Vector3(a * 9, 0, ZT + b * 5.4), p1 = new T.Vector3(a * 3.6, 15, ZT + b * 3.6), v = p1.clone().sub(p0), o = nueva(new T.CylinderGeometry(.3, .3, v.length(), 10), M.ocre, 0, 0, 0); o.position.copy(p0).addScaledVector(v, .5); o.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), v.normalize()); o.visible = false; return { o, a, y: o.position.y }; });
    // lo que otro construye después
    O.nue = new T.Group(); O.nue.visible = false; esc.add(O.nue); for (let i = 0; i < 9; i++) { const y = 2.6 + i * H, m = new T.MeshBasicMaterial({ map: O.map, color: col(0xffcf70) }), r = mat(0xc4553b); caj(M.roja, -3.1, 3.1, y, y + .34, -2.7, 3.5, O.nue); nueva(new T.BoxGeometry(5.5, H - .34, 5.5), [m, m, r, r, m, m], 0, y + .34 + (H - .34) / 2, ZT, O.nue); } caj(M.acero, -5.4, 5.4, 1.7, 2.6, -5, 5.8, O.nue);
    pinta_(); new ResizeObserver(() => encuadra(0)).observe(caja); toques(); ok = true; return true;
  }
  // ---- pinta el estado E sobre las piezas ----
  const q = () => new T.Quaternion(), D = {}, m4 = () => D.m || (D.m = new T.Matrix4());
  const luz = () => E.plantas / 10 * MAX;
  function pinta_() {
    const c1 = col(0xffcf70), c0 = col(0x2b3a33), t = E.caida, enc = luz() * Math.min(1, E.pisos / MAX) + (E.pisos < MAX ? E.pisos * (1 - Math.min(1, E.pisos / MAX)) : 0);
    const eje = new T.Vector3(3.7, .7, 0), ang = -(E.lean * .05 + Math.min(1, t / .38) ** 2 * .42), qa = q().setFromAxisAngle(new T.Vector3(0, 0, 1), ang), uno = new T.Vector3(1, 1, 1);
    for (let i = 0; i < MAX; i++) {
      const nac = lim(E.pisos - i, 0, 1), base = new T.Vector3(0, .7 + i * H + (1 - sale(nac)) * 26, ZT), qf = q(), p = base.clone(); let s = nac > 0 ? 1 : .0001;
      if (ang) { p.sub(eje).applyQuaternion(qa).add(eje); qf.copy(qa); }
      if (t > .38) { const u = lim((t - .38 - (MAX - i) * .004) / .46, 0, 1), den = i % 3 === 0, tx = den ? (azar(i) - .5) * 5 : (azar(i) - .3) * 26 + (i % 2 ? 4 : -3), tz = den ? 1 + azar(i + 50) * 3 : -3 + azar(i + 50) * 8, ty = den ? FONDO + E.capas * CH + 1 + i * .32 : .6 + azar(i + 90) * 2.4, fin = new T.Vector3(tx, ty, tz), e = u * u, y0 = p.y; p.lerp(fin, sale(u) * .9 + u * .1); p.y = y0 + (ty - y0) * e; qf.slerp(q().setFromEuler(new T.Euler((azar(i + 7) - .5) * 1.1, azar(i + 9) * 3, (azar(i + 11) - .5) * 1.5)), Math.min(1, u * 1.3)); }
      const sc = uno.clone().multiplyScalar(s), arr = new T.Vector3(0, .17, 0).applyQuaternion(qf), ar2 = new T.Vector3(0, .34 + (H - .34) / 2, 0).applyQuaternion(qf);
      O.piso.setMatrixAt(i, m4().compose(p.clone().add(arr), qf, sc)); O.vent.setMatrixAt(i, m4().compose(p.clone().add(ar2), qf, sc)); const l = t > .3 ? 0 : lim(enc - i, 0, 1); O.vent.setColorAt(i, c0.clone().lerp(c1, l));
    }
    O.piso.instanceMatrix.needsUpdate = O.vent.instanceMatrix.needsUpdate = O.vent.instanceColor.needsUpdate = true;
    O.losa.rotation.z = -Math.max(0, t - .3) * .5; O.losa.position.y = .34 - Math.max(0, t - .3) * 9 * (t > .3 ? 1 : 0);
    const nor = E.capas - E.rojas; for (let i = 0; i < CAPAS; i++) for (let k = 0; k < 9; k++) { const j = i * 9 + k, n = lim(E.capas - i, 0, 1), y = FONDO + (i + .5) * CH + (1 - sale(n)) * 9, x = (k % 3 - 1) * 2.95 + Math.sin(j) * .1, z = (Math.floor(k / 3) - 1) * 2.95 + 1 + Math.cos(j * 2) * .1, ro = i >= nor; O.mon.setMatrixAt(j, m4().makeScale(n && !ro ? 1 : .0001, 1, n && !ro ? 1 : .0001).setPosition(x, y, z)); O.mon2.setMatrixAt(j, m4().makeScale(n && ro ? 1 : .0001, 1, n && ro ? 1 : .0001).setPosition(x, y, z)); }
    O.mon.instanceMatrix.needsUpdate = O.mon2.instanceMatrix.needsUpdate = true;
    O.pl.forEach((p, i) => { const n = lim(E.plantas - i, 0, 1); p.g.position.y = (sale(Math.min(1, n * 1.8)) - 1) * 9; p.g.visible = n > 0; p.cab.visible = n > 0; p.cab.geometry.setDrawRange(0, Math.floor(p.n / 3 * lim(n * 1.8 - .8, 0, 1)) * 3); p.cab.material = n >= 1 && (t < .3 || O.nue.visible) ? M.vivo : M.cable; });
    O.pu.forEach(p => { p.o.visible = E.puntales > 0; p.o.position.x = p.a * 6.3 + p.a * (1 - E.puntales) * 14; p.o.position.y = p.y - (1 - E.puntales) * 7; });
  }
  function gente(vacias, apretadas) { O.me.forEach((m, i) => { const v = i < vacias; m.p.visible = !v; const mt = i >= vacias && i < vacias + apretadas ? M.roja : M.gente; m.a.material = m.b.material = mt; m.p.scale.y = mt === M.roja ? .78 : 1; }); pinta(); }
  function lleva(c, ms, f) { // anima cualquier parte del estado
    const de = {}; Object.keys(c).forEach(k => { de[k] = E[k]; }); return new Promise(r => { if (!ok) return r(); if (quieto || !ms) { Object.assign(E, c); pinta_(); pinta(); return r(); } anima(ms, t => { const e = (f || suave)(t); Object.keys(c).forEach(k => { E[k] = de[k] + (c[k] - de[k]) * e; }); pinta_(); if (t === 1) r(); }); });
  }
  const abre = si => { O.cesped.visible = !si; if (quieto) { O.tapa.position.y = si ? -40 : 0; return pinta(); } const y0 = O.tapa.position.y, y1 = si ? -40 : 0; anima(1500, t => { O.tapa.position.y = y0 + (y1 - y0) * suave(t); }); };
  function otra(si) { O.nue.visible = !!si; pinta_(); if (si && !quieto) anima(1300, t => { O.nue.children.forEach((o, i) => { const n = Math.floor(i / 2), e = sale(lim(t * 2.4 - n * .22, 0, 1)); o.visible = e > 0; o.scale.setScalar(.001 + .999 * e); }); }); else pinta(); }
  // ---- cámara ----
  const V = { torre: () => ({ x: 8 + E.pisos * .42, y0: -3, y1: E.pisos * H + 6, z0: -6, z1: 7, i: .26 }), luz: () => ({ x: 25, y0: -2, y1: 52, z0: -26, z1: 7, i: .36 }), hoyo: () => ({ x: 15, y0: FONDO - 3, y1: 15, z0: -2, z1: 7, i: .1 }), todo: () => ({ x: 25, y0: FONDO - 2, y1: 51, z0: -4, z1: 7, i: .17 }), ruina: () => ({ x: 25, y0: FONDO - 1, y1: 21, z0: -20, z1: 7, i: .27 }) };
  function encuadra(ms) {
    if (!ren || !vista) return; const w = caja.clientWidth, h = caja.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); const b = V[vista](), ps = []; [-b.x, b.x].forEach(x => [b.y0, b.y1].forEach(y => [b.z0, b.z1].forEach(z => ps.push(new T.Vector3(y > 20 ? x * .3 : x, y, z)))));
    const c = new T.Vector3(0, (b.y0 + b.y1) / 2, 0), a = .3 + giro, dir = new T.Vector3(Math.sin(a) * Math.cos(b.i), Math.sin(b.i), Math.cos(a) * Math.cos(b.i)), v = new T.Vector3(), arr = 46; let D = 20, dy = 0, dx = 0;
    for (; D < 900; D *= 1.025) { cam.position.copy(c).addScaledVector(dir, D); cam.lookAt(c); cam.updateMatrixWorld(); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; ps.forEach(p => { v.copy(p).project(cam); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }); dx = (x0 + x1) / 2; dy = (y0 + y1) / 2 + arr / h; if (x1 - x0 < 1.94 && y1 - y0 < 1.95 - arr * 2 / h) break; }
    const k = Math.tan(cam.fov * Math.PI / 360) * D, o = c.clone().addScaledVector(new T.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), dy * k).addScaledVector(new T.Vector3(1, 0, 0).applyQuaternion(cam.quaternion), dx * k * cam.aspect), p = o.clone().addScaledVector(dir, D);
    if (act.v && !ms) { act.fp = p; act.fo = o; return; } act.fp = p; act.fo = o; if (!act.p || !ms || quieto) { act.p = p; act.o = o; act.v = 0; return pinta(); }
    const pi = act.p.clone(), oi = act.o.clone(), yo = act.v = act.n = (act.n || 0) + 1; anima(ms, t => { if (yo !== act.n) return; const e = suave(t); act.p = pi.clone().lerp(act.fp, e); act.o = oi.clone().lerp(act.fo, e); if (t === 1) act.v = 0; });
  }
  const mira = (v, ms) => { vista = v; giro = 0; encuadra(ms == null ? 1400 : ms); };
  function anima(ms, f) { tw.push({ t0: performance.now(), ms, f }); pinta(); }
  function pinta() { if (!ren || pend) return; pend = true; requestAnimationFrame(now => { pend = false; const ya = tw; tw = []; const s = ya.filter(a => { const t = lim((now - a.t0) / a.ms, 0, 1); a.f(t); return t < 1; }); tw = s.concat(tw); if (act.p) { cam.position.copy(act.p); cam.lookAt(act.o); ren.render(esc, cam); } if (tw.length) pinta(); }); }
  function toques() { let x0, g0, id = null; const el = ren.domElement; el.addEventListener('pointerdown', e => { id = e.pointerId; x0 = e.clientX; g0 = giro; }); addEventListener('pointermove', e => { if (e.pointerId !== id) return; giro = lim(g0 - (e.clientX - x0) * .005, -.75, .55); encuadra(0); }); ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, () => { id = null; })); }
  return { inicia, lleva, mira, abre, gente, otra, E };
})();
