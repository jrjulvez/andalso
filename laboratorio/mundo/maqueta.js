// La maqueta: un solo mundo, un lugar por asunto. Solo se pinta cuando algo cambia.
const Maqueta = (() => {
  const caja = document.getElementById('escena'), rot = document.getElementById('rot');
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const R = 10, LINEA = 6.6, ZL = 6.4;
  let ren, esc, cam, sol, lugares = [], dentro = null, giro = 0, tw = [], pend = false, alTocar = () => {}, ok = false;
  const obj = { p: null, m: null }, act = {};
  const T = window.THREE;
  const mat = (c, o) => new T.MeshLambertMaterial(Object.assign({ color: new T.Color(c).convertSRGBToLinear() }, o));
  const M = {};
  const suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, sale = t => 1 - Math.pow(1 - t, 3);

  function inicia(tocar) {
    alTocar = tocar;
    try { ren = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power' }); } catch (e) { return false; }
    ren.outputEncoding = T.sRGBEncoding; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap;
    ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); caja.prepend(ren.domElement);
    esc = new T.Scene(); esc.background = new T.Color(0x174534).convertSRGBToLinear();
    cam = new T.PerspectiveCamera(24, 1, 1, 900);
    esc.add(new T.HemisphereLight(0xdfeaf5, 0x2f5a48, .62));
    sol = new T.DirectionalLight(0xffedd2, 1.02); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -.0006; sol.shadow.normalBias = .04; esc.add(sol, sol.target);
    Object.assign(M, { tinta: mat(0x1d2420), hueso: mat(0xf6f3ea), yo: mat(0x0b7a50), piel: mat(0xf0c9a4), papel: mat(0xffffff), hoja: mat(0xffffff, { emissive: 0x6b6b66 }), ocre: mat(0xe0ab45), gris: mat(0x68736c), hueco: mat(0x1d2420, { transparent: true, opacity: .28 }), fant: mat(0x0b7a50, { transparent: true, opacity: .42 }), linea: mat(0x1d2420) });
    const suelo = new T.Mesh(new T.PlaneGeometry(900, 900), mat(0x174534)); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; esc.add(suelo);
    new ResizeObserver(() => { coloca(); encuadra(0); }).observe(caja); toques(); ok = true; return true;
  }
  // piezas básicas
  const G = {};
  const geo = (k, f) => G[k] || (G[k] = f());
  function pon(g, geom, m, x, y, z, sx, sy, sz) { const o = new T.Mesh(geom, m); o.position.set(x, y, z); if (sx != null) o.scale.set(sx, sy == null ? sx : sy, sz == null ? sx : sz); o.castShadow = o.receiveShadow = true; g.add(o); return o; }
  const cubo = () => geo('cubo', () => new T.BoxGeometry(1, 1, 1).translate(0, .5, 0));
  const cuerpo = () => geo('cuerpo', () => new T.CylinderGeometry(.17, .31, .86, 14).translate(0, .43, 0));
  const cabeza = () => geo('cabeza', () => new T.SphereGeometry(.21, 14, 12).translate(0, 1.05, 0));
  const disco = () => geo('disco', () => new T.CylinderGeometry(1, 1, 1, 72).translate(0, .5, 0));
  function persona(m, mc) { const g = new T.Group(); pon(g, cuerpo(), m, 0, 0, 0); pon(g, cabeza(), mc || m, 0, 0, 0); return g; }
  function muchos(g, geom, m, n) { const o = new T.InstancedMesh(geom, m, n); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; g.add(o); return o; }
  const mx = () => geo('mx', () => new T.Matrix4());
  const pone = (o, i, x, y, z, sx, sy, sz) => o.setMatrixAt(i, mx().makeScale(sx, sy == null ? sx : sy, sz == null ? sx : sz).setPosition(x, y, z));
  const lim = (v, a, b, d) => { v = Math.round(+v); return isFinite(v) ? Math.max(a, Math.min(b, v)) : d; };
  // cada dibujo devuelve una función que lo pinta en el momento t (0 a 1)
  const DIB = {
    gente(g, d) {
      const n = 100, a = lim(d.a, 0, 60, 8), b = lim(d.b, 0, 40, 14), cu = muchos(g, cuerpo(), M.gris, n), ca = muchos(g, cabeza(), M.gris, n), hu = muchos(g, disco(), M.hueco, Math.max(a, 1)); hu.castShadow = false;
      const nc = muchos(g, cuerpo(), M.ocre, Math.max(b, 1)), nh = muchos(g, cabeza(), M.ocre, Math.max(b, 1)), P = [];
      for (let i = 0; i < n; i++) { const r = 6.3 * Math.sqrt((i + .5) / n), w = i * 2.39996; P.push([Math.cos(w) * r, Math.sin(w) * r * .78 - 2.7]); }
      const paso = Math.max(1, Math.floor(n / Math.max(a, 1))), van = new Map(); for (let k = 0; k < a; k++) van.set((k * paso + 5) % n, k);
      return t => { P.forEach(([x, z], i) => { const k = van.get(i); let s = 1.12, e = 0; if (k != null) { e = sale(Math.min(1, Math.max(0, t * 1.6 - k * .05))); s = 1.12 * (1 - e); pone(hu, k, x, .02, z, .36, .02, .36); } pone(cu, i, x, 0, z, Math.max(s, .0001)); pone(ca, i, x, 0, z, Math.max(s, .0001)); });
        for (let k = 0; k < b; k++) { const w = Math.PI * (1.02 + .96 * (k + .5) / b), e = sale(Math.min(1, Math.max(0, t * 1.7 - .35 - k * .03))), r = 8 + (1 - e) * 7; pone(nc, k, Math.cos(w) * r, 0, Math.sin(w) * r * .86 - 2, e ? 1.2 : .0001); pone(nh, k, Math.cos(w) * r, 0, Math.sin(w) * r * .86 - 2, e ? 1.2 : .0001); }
        [cu, ca, hu, nc, nh].forEach(o => o.instanceMatrix.needsUpdate = true); };
    },
    bloques(g, d) {
      const b = lim(d.b, 1, 100, 100), a = lim(d.a, 0, b, 49), A = muchos(g, cubo(), M.tinta, Math.max(a, 1)), B = muchos(g, cubo(), M.hueso, Math.max(b - a, 1)), h = () => 1.5;
      const c = 10; return t => { for (let i = 0; i < b; i++) { const x = (i % c - (c - 1) / 2) * 1.16, z = 2.4 - Math.floor(i / c) * 1.16; if (i < a) pone(A, i, x, 0, z, .84, h(i), .84); else { const e = sale(Math.min(1, Math.max(0, t * 2 - (i - a) / (b - a)))); pone(B, i - a, x, 0, z, .84, Math.max(.0001, h(i) * e), .84); } } A.instanceMatrix.needsUpdate = B.instanceMatrix.needsUpdate = true; };
    },
    monedas(g, d) {
      const a = lim(d.a, 1, 20, 1), b = lim(d.b, 1, 20, 15), o = [], cl = [mat(0xf3e6bf), mat(0xe5cf92)];
      [[a, -3.9], [b, 3.6]].forEach(([n, x]) => { for (let i = 0; i < n; i++) o.push([pon(g, disco(), cl[i % 2], x + Math.sin(i * 2.1) * .09, i * .46, -2 + Math.cos(i * 1.7) * .09, 2.15, .43, 2.15), i, i * .46]); });
      return t => o.forEach(([m, i, y]) => { const e = sale(Math.min(1, Math.max(0, t * 2.2 - i * .075))); m.position.y = y + (1 - e) * 16; m.visible = e > 0; });
    },
    escalera(g, d) {
      const n = lim(d.a, 2, 6, 5), w = 12.4 / n, o = [], y = i => 5.4 / Math.pow(2, n - 1 - i);
      for (let i = 0; i < n; i++) o.push(pon(g, cubo(), i === n - 1 ? M.hueso : M.tinta, (i - (n - 1) / 2) * w, 0, -2.6, w * .97, y(i), 4.2));
      const p = persona(M.ocre); p.scale.setScalar(1.35); g.add(p);
      return t => { o.forEach((m, i) => { m.scale.y = Math.max(.001, y(i) * sale(Math.min(1, Math.max(0, t * 1.9 - i * .17)))); }); const k = Math.min(n - 1, Math.floor(t * n)); p.position.set((k - (n - 1) / 2) * w, o[k].scale.y, -2.2); };
    },
    puertas(g, d) {
      const n = lim(d.b, 1, 4, 3), a = lim(d.a, 0, n, 2), dx = 11 / n, X = i => -5.5 + dx * (i + .85);
      for (let i = 0; i < n; i++) { const x = X(i); [-5.3, .6].forEach(z => pon(g, cubo(), M.hueso, x, 0, z, .6, 5, .6)); pon(g, cubo(), M.hueso, x, 5, -2.35, .6, .6, 6.5); if (i >= a) pon(g, cubo(), M.tinta, x, 0, -2.35, .22, 5, 5.3); }
      const p = new T.Group(), c = geo('caps', () => new T.CylinderGeometry(.95, .95, 1.5, 28).rotateZ(Math.PI / 2)), s = geo('bola', () => new T.SphereGeometry(.95, 28, 18));
      pon(p, c, M.yo, -.75, 0, 0); pon(p, s, M.yo, -1.5, 0, 0); pon(p, c, M.papel, .75, 0, 0); pon(p, s, M.papel, 1.5, 0, 0); g.add(p);
      const fin = a < n ? X(a) - 2.75 : X(n - 1) + 1; return t => { p.position.set(-9 + (fin + 9) * suave(t), .95, -2.35); };
    },
    muro(g, d) {
      const n = lim(d.a, 1, 3, 2), c = 4, L = 15; let x = -L / 2; const tr = (L - n * c) / (n + 1);
      for (let i = 0; i <= n; i++) { pon(g, cubo(), M.hueso, x + tr / 2, 0, -4.4, tr, 4, 1.3); x += tr; if (i < n) { pon(g, cubo(), M.hueso, x + c / 2, 3.3, -4.4, c, .7, 1.3); x += c; } }
      const H = []; for (let i = 0; i < n; i++) H.push(pon(g, cubo(), M.tinta, -L / 2 + tr * (i + 1) + c * i + c / 2, 0, -4.4, c, 3.3, .35));
      const pe = []; for (let i = 0; i < 15; i++) { const p = persona(i % 4 ? M.gris : M.tinta); p.scale.setScalar(1.25); p.userData = [-5.6 + (i % 8) * 1.6 + (i > 7 ? .8 : 0), -1.4 + Math.floor(i / 8) * 1.7 + (i * 7 % 3) * .2]; g.add(p); pe.push(p); }
      return t => pe.forEach((p, i) => p.position.set(p.userData[0], 0, p.userData[1] + (1 - sale(Math.min(1, Math.max(0, t * 1.5 - i * .03)))) * 6));
    },
  };
  function yoFig(m, f) { const g = persona(m, f || m); g.scale.setScalar(2.1); return g; }
  function monta(lista) { // lista de asuntos ya con lo guardado
    if (!ok) return; const viejos = new Map(lugares.map(l => [l.id, l]));
    lista.forEach((s, i) => {
      let l = viejos.get(s.id);
      if (!l) {
        const g = new T.Group(), d = new T.Mesh(disco(), mat(s.color)); d.scale.set(R, .5, R); d.position.y = -.1; d.receiveShadow = d.castShadow = true; d.userData.id = s.id; g.add(d);
        const c = new T.Group(); c.position.y = .4; g.add(c); const dib = new T.Group(); c.add(dib);
        const li = new T.Mesh(cubo(), M.linea); li.scale.set(LINEA * 2, .05, .13); li.position.set(0, 0, ZL); li.receiveShadow = true; c.add(li);
        [-1, 1].forEach(k => pon(c, cubo(), M.linea, k * LINEA, 0, ZL, .13, .75, .13));
        const yo = yoFig(M.yo, M.piel), fa = yoFig(M.fant); fa.visible = false; fa.traverse(o => o.castShadow = false); const hu = new T.Group(), pa = new T.Group(); c.add(yo, fa, hu, pa); esc.add(g);
        const f = (DIB[s.dibujo && s.dibujo.tipo] || DIB.bloques)(dib, s.dibujo || {}); f(1);
        l = { id: s.id, g, d, yo, fa, hu, pa, f, n: 0 }; const b = document.createElement('button'); b.type = 'button'; b.onclick = () => alTocar(s.id); rot.append(b); l.b = b; pose(l, s, 0);
      }
      viejos.delete(s.id); l.s = s; l.i = i; l.b.textContent = s.nombre; l.b.setAttribute('aria-label', s.nombre + '. ' + (s.pos == null ? 'Sin colocarte' : s.pos < 40 ? s.izq : s.pos > 60 ? s.der : 'Entre las dos'));
      huellas(l, s); piezas(l, s); if (l.pos !== s.pos) pose(l, s, 900);
      if (!lugares.includes(l)) lugares.push(l);
    });
    viejos.forEach(l => { esc.remove(l.g); l.b.remove(); lugares.splice(lugares.indexOf(l), 1); });
    lugares.sort((a, b) => a.i - b.i); rot.className = lugares.length > 6 ? 'mas' : ''; coloca(); pinta();
  }
  const px = p => (p / 100 * 2 - 1) * LINEA;
  function pose(l, s, ms) { const x = s.pos == null ? 0 : px(s.pos), z = s.pos == null ? 8.8 : ZL, x0 = l.yo.position.x, z0 = l.yo.position.z; l.pos = s.pos; if (!ms || quieto) { l.yo.position.set(x, 0, z); return pinta(); }
    anima(ms, t => { const e = suave(t); l.yo.position.set(x0 + (x - x0) * e, Math.abs(Math.sin(t * Math.PI * 5)) * .32 * (1 - t * .4), z0 + (z - z0) * e); }); }
  function huellas(l, s) { const h = (s.huellas || []).slice(-12); l.hu.clear(); h.forEach((k, i) => { const o = pon(l.hu, disco(), M.yo, px(k.p), 0, ZL + .75, .3, .05, .22); o.castShadow = false; }); }
  function piezas(l, s) { const p = s.piezas || []; while (l.pa.children.length > p.length) l.pa.remove(l.pa.children[l.pa.children.length - 1]);
    for (let i = l.pa.children.length; i < p.length; i++) { const k = p[i].lado === 'izq' ? -1 : p[i].lado === 'der' ? 1 : (i % 2 ? 1 : -1), j = p.slice(0, i).filter(q => (q.lado === p[i].lado)).length, w = .42 - j * .2, o = pon(l.pa, cubo(), M.hoja, k * Math.cos(w) * 8.9, 0, Math.sin(w) * 8.9 - .4, 1.25, 1.7, .12); o.rotation.set(-.12, -k * .35, 0); if (l.n && !quieto) anima(800, t => { o.position.y = (1 - sale(t)) * 14; }); } l.n = 1; }
  function fantasma(id, pos) { const l = lugares.find(x => x.id === id); lugares.forEach(x => x.fa.visible = false); if (l && pos != null) { l.fa.visible = true; l.fa.position.set(px(pos), 0, ZL); } pinta(); }
  function mueve(id, pos) { const l = lugares.find(x => x.id === id); if (!l) return; l.pos = pos; l.yo.position.set(px(pos), 0, ZL); pinta(); } // al arrastrar
  function coloca() { if (!ok) return; const w = caja.clientWidth, h = caja.clientHeight, n = lugares.length, c = w / h > .85 ? 3 : 2, f = Math.ceil(n / c); lugares.forEach((l, i) => { const r = Math.floor(i / c), en = r === f - 1 ? n - r * c : c; l.g.position.set((i % c - (en - 1) / 2) * 24.5, 0, (r - (f - 1) / 2) * 31); }); }
  // la cámara: busca la distancia justa para que quepa lo que hay que ver
  function encuadra(ms) {
    if (!ok) return; const w = caja.clientWidth, h = caja.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    const L = dentro && lugares.find(l => l.id === dentro), ps = [], c = new T.Vector3();
    (L ? [L] : lugares).forEach(l => { const p = l.g.position; for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; ps.push(new T.Vector3(p.x + Math.cos(a) * (R + .4), 0, p.z + Math.sin(a) * (R + .4))); } if (L) ps.push(new T.Vector3(p.x, 6.6, p.z - 3)); else ps.push(new T.Vector3(p.x, 0, p.z + R + 5.5), new T.Vector3(p.x, 5, p.z - 4)); });
    if (!ps.length) return; const a = L ? giro : 0, inc = L ? .62 : .92, dir = new T.Vector3(Math.sin(a) * Math.cos(inc), Math.sin(inc), Math.cos(a) * Math.cos(inc)), caj = new T.Box3().setFromPoints(ps); caj.getCenter(c); c.y = L ? 1.2 : 0;
    const arriba = L ? 40 : 50, v = new T.Vector3(); let D = 20, dy = 0;
    for (; D < 420; D *= 1.03) { cam.position.copy(c).addScaledVector(dir, D); cam.lookAt(c); cam.updateMatrixWorld(); let x = 0, y0 = 9, y1 = -9; ps.forEach(p => { v.copy(p).project(cam); x = Math.max(x, Math.abs(v.x)); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }); const tope = 2 - .1 - arriba * 2 / h; dy = (y0 + y1) / 2 + arriba / h; if (x < .97 && y1 - y0 < tope) break; }
    const alto = Math.tan(cam.fov * Math.PI / 360) * D, up = new T.Vector3(0, 1, 0).applyQuaternion(cam.quaternion); const o = c.clone().addScaledVector(up, dy * alto), p = o.clone().addScaledVector(dir, D);
    const luz = L ? L.g.position : new T.Vector3(), am = L ? 15 : Math.max(...lugares.map(l => l.g.position.length())) + 16; const p0 = act.p, o0 = act.o;
    if (act.viaje && !ms) { act.fp = p; act.fo = o; return; }
    if (!act.p || !ms || quieto) { act.p = p; act.o = o; act.viaje = 0; solo(); sombra(luz, am); return pinta(); }
    act.fp = p; act.fo = o;
    const pi = p0.clone(), oi = o0.clone(); act.id = (act.id || 0) + 1; const yo = act.viaje = act.id; sombra(luz.clone(), Math.max(am, act.am || 0)); anima(ms, t => { if (yo !== act.id) return; const e = suave(t); act.p = pi.clone().lerp(act.fp, e); act.o = oi.clone().lerp(act.fo, e); if (t === 1) { act.viaje = 0; solo(); sombra(luz, am); } });
  }
  const solo = () => lugares.forEach(l => { l.g.visible = !dentro || l.id === dentro; }); // al llegar, solo el lugar; al viajar, todo el mundo
  function sombra(c, am) { act.am = am; sol.target.position.copy(c); sol.position.set(c.x - 42, 42, c.z + 26); const s = sol.shadow.camera; s.left = s.bottom = -am; s.right = s.top = am; s.near = 1; s.far = 170; s.updateProjectionMatrix(); }
  function anima(ms, f) { tw.push({ t0: performance.now(), ms, f }); pinta(); }
  function pinta() { if (!ok || pend) return; pend = true; requestAnimationFrame(cuadro); }
  function cuadro(now) {
    pend = false; tw = tw.filter(a => { const t = Math.min(1, Math.max(0, (now - a.t0) / a.ms)); a.f(t); return t < 1; }); if (!act.p) return;
    cam.position.copy(act.p); cam.lookAt(act.o); cam.updateMatrixWorld(); ren.render(esc, cam); rotulos(); if (tw.length) pinta();
  }
  function rotulos() { const w = caja.clientWidth, h = caja.clientHeight, v = new T.Vector3(); rot.style.opacity = dentro ? 0 : 1; rot.style.visibility = dentro ? 'hidden' : 'visible'; if (dentro) return; lugares.forEach(l => { v.set(l.g.position.x, 0, l.g.position.z + R + 1).project(cam); l.b.style.transform = `translate(${((v.x + 1) / 2 * w).toFixed(1)}px,${((1 - v.y) / 2 * h).toFixed(1)}px) translateX(-50%)`; }); }
  function entra(id) { const cambia = dentro !== id; dentro = id || null; giro = 0; lugares.forEach(l => { l.g.visible = true; }); coloca(); encuadra(cambia ? 1100 : 0); const l = lugares.find(x => x.id === id); if (l && cambia && !quieto) { l.f(0); setTimeout(() => anima(1900, t => l.f(t)), 550); } }
  function toques() {
    let x0, y0, g0, id = null; const el = ren.domElement, rc = new T.Raycaster();
    el.addEventListener('pointerdown', e => { id = e.pointerId; x0 = e.clientX; y0 = e.clientY; g0 = giro; });
    addEventListener('pointermove', e => { if (e.pointerId !== id || !dentro) return; const dx = e.clientX - x0; if (Math.abs(dx) < 6) return; giro = Math.max(-.75, Math.min(.75, g0 - dx * .006)); encuadra(0); });
    addEventListener('pointerup', e => { if (e.pointerId !== id) return; id = null; if (Math.hypot(e.clientX - x0, e.clientY - y0) > 8 || dentro) return; const r = el.getBoundingClientRect(); rc.setFromCamera({ x: (e.clientX - r.left) / r.width * 2 - 1, y: 1 - (e.clientY - r.top) / r.height * 2 }, cam); const h = rc.intersectObjects(lugares.map(l => l.d))[0]; if (h) alTocar(h.object.userData.id); });
    addEventListener('pointercancel', () => { id = null; });
  }
  return { inicia, monta, entra, fantasma, mueve, encuadra };
})();
