// El camino: cada idea es una plataforma que cuelga de la anterior. Si una cae, caen las que sostenía.
const Maqueta = (() => {
  const caja = document.getElementById('escena'), rot = document.getElementById('rot');
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const R = 10, PASO = 27, SUELO = -11;
  let ren, esc, cam, sol, N = [], foco = { tipo: 'todo' }, giro = 0, tw = [], pend = false, tocar = () => {}, ok = false, cables = null;
  const act = {}, T = window.THREE, M = {};
  const mat = (c, o) => new T.MeshLambertMaterial(Object.assign({ color: new T.Color(c).convertSRGBToLinear() }, o));
  const suave = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, sale = t => 1 - Math.pow(1 - t, 3);
  function inicia(f) {
    tocar = f;
    try { ren = new T.WebGLRenderer({ antialias: true, powerPreference: 'low-power' }); } catch (e) { return false; }
    ren.outputEncoding = T.sRGBEncoding; ren.shadowMap.enabled = true; ren.shadowMap.type = T.PCFSoftShadowMap;
    ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); caja.prepend(ren.domElement);
    esc = new T.Scene(); esc.background = new T.Color(0x174534).convertSRGBToLinear(); cam = new T.PerspectiveCamera(24, 1, 1, 1600);
    esc.add(new T.HemisphereLight(0xdfeaf5, 0x2f5a48, .62));
    sol = new T.DirectionalLight(0xffedd2, 1.02); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -.0006; sol.shadow.normalBias = .04; esc.add(sol, sol.target);
    Object.assign(M, { tinta: mat(0x1d2420), hueso: mat(0xf6f3ea), yo: mat(0x0b7a50), papel: mat(0xffffff), ocre: mat(0xe0ab45), gris: mat(0x68736c), hueco: mat(0x1d2420, { transparent: true, opacity: .28 }), rojo: mat(0xb9503a, { emissive: 0x2a0d06 }), tabla: mat(0xe6dfcd), sin: mat(0x3b7059), hilo: mat(0x3b7059), ambar: mat(0xe0ab45, { emissive: 0x33240a }) });
    const suelo = new T.Mesh(new T.PlaneGeometry(2400, 2400), mat(0x174534)); suelo.rotation.x = -Math.PI / 2; suelo.position.y = SUELO; suelo.receiveShadow = true; esc.add(suelo);
    new ResizeObserver(() => encuadra(0)).observe(caja); toques(); ok = true; return true;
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
    domino(g, d) {
      const n = lim(d.a, 3, 14, 10), L = 11.6, dx = L / n, o = []; for (let i = 0; i < n; i++) { const p = new T.Group(); pon(p, cubo(), i ? M.hueso : M.rojo, 0, 0, 0, .55, 4.2, 2.6); p.position.set(-L / 2 + dx * (i + .3), 0, -2.6); g.add(p); o.push(p); }
      return t => o.forEach((p, i) => { p.rotation.z = -(i === n - 1 ? 1.45 : 1.02) * suave(Math.min(1, Math.max(0, t * 2.1 - i * 1.05 / n))); });
    },
  };

  const sitioDe = i => new T.Vector3(i % 2 ? 6 : -6, 0, -i * PASO);
  function puente(g, a, b, ra, rb, ancho, m, trozo) { // tablas sueltas, de borde a borde
    const v = b.clone().sub(a), L = v.length(), u = v.clone().normalize(), n = Math.max(2, Math.round((L - ra - rb) / trozo)), o = [], w = Math.atan2(u.x, u.z);
    for (let i = 0; i < n; i++) { const d = ra + (L - ra - rb) * (i + .5) / n, p = pon(g, cubo(), m, a.x + u.x * d, -.35, a.z + u.z * d, ancho, .3, trozo * .62); p.rotation.y = w; o.push(p); } return o;
  }
  // plan: { nodos: [{ id, corto, color, dibujo, estado, sueltas }], choques: [{ a, b, vivo }] }
  function monta(plan) {
    if (!ok) return; const viejos = new Map(N.map(n => [n.id, n])); const antes = N.length;
    N = plan.nodos.map((s, i) => {
      let n = viejos.get(s.id); viejos.delete(s.id); const p = sitioDe(i);
      if (n && n.i !== i) { quita(n); n = null; }
      if (!n) {
        const g = new T.Group(); g.position.copy(p); const d = new T.Mesh(disco(), mat(s.color)); d.scale.set(R, 1, R); d.position.y = -1; d.receiveShadow = d.castShadow = true; d.userData.id = s.id; g.add(d);
        const c = new T.Group(); c.scale.setScalar(1.12); c.position.z = 2.4; g.add(c); const f = (DIB[s.dibujo && s.dibujo.tipo] || (() => () => {}))(c, s.dibujo || {}); f(1); esc.add(g);
        const l = new T.Group(); esc.add(l); const tb = i ? puente(l, sitioDe(i - 1), p, R - .3, R - .3, 3.2, M.tabla, 1.1) : [];
        const b = document.createElement('button'); b.type = 'button'; b.onclick = () => tocar({ id: s.id }); rot.append(b); n = { id: s.id, g, d, f, l, tb, b, i, su: new T.Group(), caida: 0 }; esc.add(n.su);
        if (i && antes && !quieto) nace(n);
      }
      n.b.textContent = s.corto; n.b.className = i % 2 ? 'iz' : 'de'; n.b.classList.toggle('mal', !!s.estado && s.estado !== 'duda');
      sueltas(n, s, i === plan.nodos.length - 1); const q = s.estado === 'caido' || s.estado === 'aire' ? 1 : s.estado === 'duda' ? .22 : 0; if (q !== n.caida) cae(n, q); return n;
    });
    viejos.forEach(quita); if (cables) { esc.remove(cables); } cables = new T.Group(); esc.add(cables);
    (plan.choques || []).forEach(k => { const a = N.find(n => n.id === k.a), b = N.find(n => n.id === k.b); if (a && b && !a.caida && !b.caida) cable(a.g.position, b.g.position, k.vivo ? M.rojo : M.ambar); }); pinta();
  }
  function quita(n) { esc.remove(n.g, n.l, n.su); n.b.remove(); }
  function nace(n) { n.g.position.y = SUELO - 8; n.tb.forEach(t => { t.visible = false; }); anima(1500, t => { n.tb.forEach((o, k) => { const e = Math.min(1, Math.max(0, t * 2.6 - k / n.tb.length)); o.visible = e > 0; o.position.y = -.35 + (1 - sale(e)) * 5; }); n.g.position.y = (SUELO - 8) * (1 - sale(Math.min(1, Math.max(0, t * 1.7 - .5)))); }); n.f(0); setTimeout(() => anima(2000, t => n.f(t)), 1100); }
  function cae(n, q) { const de = n.caida; n.caida = q; const s = n.i % 2 ? -1 : 1, pone_ = v => { n.g.position.y = q === 1 || de === 1 ? (SUELO + 3.2) * v : 0; n.g.rotation.set(.1 * v, 0, s * .3 * v); n.tb.forEach((t, k) => { t.position.y = -.35 + (SUELO + .5) * Math.max(0, v - .25) / .75; t.rotation.z = v > .3 ? v * (k % 3 - 1) * .5 : 0; }); };
    if (quieto) return pone_(q); setTimeout(() => anima(1100, t => pone_(de + (q - de) * (q > de ? t * t : sale(t)))), 260 * n.i); }
  function sueltas(n, s, hoja) { // caminos que no has tomado: están ahí, a oscuras
    n.su.clear(); const c = s.sueltas || []; c.forEach((k, j) => { const p = n.g.position, x = hoja ? p.x + (j - (c.length - 1) / 2) * 11 : p.x + (n.i % 2 ? 1 : -1) * (13 + 5 * j), z = p.z - (hoja ? 20 : 9 + j * 6), b = new T.Vector3(x, 0, z); const d = pon(n.su, disco(), M.sin, x, -.8, z, 3.4, .8, 3.4); d.userData = { id: n.id, k }; puente(n.su, new T.Vector3(p.x, 0, p.z), b, R, 3.2, .7, M.hilo, 1.5); }); }
  function cable(a, b, m) { const p0 = a.clone().setY(1.5), p2 = b.clone().setY(1.5), al = Math.max(11, p0.distanceTo(p2) * .3), lado = 17, c = new T.CubicBezierCurve3(p0, p0.clone().lerp(p2, .2).add(new T.Vector3(lado, al, 0)), p0.clone().lerp(p2, .8).add(new T.Vector3(lado, al, 0)), p2); const o = new T.Mesh(new T.TubeGeometry(c, 60, .42, 8), m); o.castShadow = true; cables.add(o); [p0, p2].forEach(p => pon(cables, geo('bola2', () => new T.SphereGeometry(1, 20, 14)), m, p.x, p.y, p.z)); }
  // la cámara busca la distancia justa para que quepa lo que hay que ver
  function encuadra(ms) {
    if (!ok || !N.length) return; const w = caja.clientWidth, h = caja.clientHeight; if (!w || !h) return; ren.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix();
    const paso = foco.tipo === 'paso', L = paso && N.find(n => n.id === foco.id), quien = L ? [L] : foco.tipo === 'choque' ? N.filter((n, i) => i >= N.findIndex(x => x.id === foco.a) && i <= N.findIndex(x => x.id === foco.b)) : N, ps = [], c = new T.Vector3(); if (!quien.length) return;
    quien.forEach(n => { const p = sitioDe(n.i); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; ps.push(new T.Vector3(p.x + Math.cos(a) * (R + .3), 0, p.z + Math.sin(a) * (R + .3))); } if (L) ps.push(new T.Vector3(p.x, 0, p.z - 19)); else ps.push(new T.Vector3(p.x + (n.i % 2 ? -1 : 1) * 31, 0, p.z)); });
    if (!L) ps.push(new T.Vector3(0, 12, ps[0].z - 14));
    const a = giro * (L ? 1 : .6), inc = L ? .7 : .84, dir = new T.Vector3(Math.sin(a) * Math.cos(inc), Math.sin(inc), Math.cos(a) * Math.cos(inc)), caj = new T.Box3().setFromPoints(ps); caj.getCenter(c); c.y = 0;
    const arriba = L ? 22 : 40, v = new T.Vector3(); let D = 20, dy = 0;
    for (; D < 1200; D *= 1.03) { cam.position.copy(c).addScaledVector(dir, D); cam.lookAt(c); cam.updateMatrixWorld(); let x = 0, y0 = 9, y1 = -9; ps.forEach(p => { v.copy(p).project(cam); x = Math.max(x, Math.abs(v.x)); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }); dy = (y0 + y1) / 2 + arriba / h; if (x < .97 && y1 - y0 < 1.9 - arriba * 2 / h) break; }
    const alto = Math.tan(cam.fov * Math.PI / 360) * D, up = new T.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), o = c.clone().addScaledVector(up, dy * alto), p = o.clone().addScaledVector(dir, D);
    const luz = L ? sitioDe(L.i).add(new T.Vector3(0, 0, -6)) : c.clone(), am = L ? 34 : Math.max(caj.max.z - caj.min.z, 60) / 2 + 16, p0 = act.p, o0 = act.o;
    if (act.viaje && !ms) { act.fp = p; act.fo = o; return; }
    act.fp = p; act.fo = o; if (!p0 || !ms || quieto) { act.p = p; act.o = o; act.viaje = 0; sombra(luz, am); return pinta(); }
    const pi = p0.clone(), oi = o0.clone(), yo = act.viaje = act.id = (act.id || 0) + 1; sombra(luz, Math.max(am, 40));
    anima(ms, t => { if (yo !== act.id) return; const e = suave(t); act.p = pi.clone().lerp(act.fp, e); act.p.y += Math.sin(e * Math.PI) * 9; act.o = oi.clone().lerp(act.fo, e); if (t === 1) { act.viaje = 0; sombra(luz, am); } });
  }
  function sombra(c, am) { sol.target.position.copy(c); const k = Math.max(1, am / 50); sol.position.set(c.x - 42 * k, 52 * k, c.z + 26 * k); const s = sol.shadow.camera; s.left = s.bottom = -am; s.right = s.top = am; s.near = 1; s.far = 230 * k; s.updateProjectionMatrix(); }
  function anima(ms, f) { tw.push({ t0: performance.now(), ms, f }); pinta(); }
  function pinta() { if (!ok || pend) return; pend = true; requestAnimationFrame(cuadro); }
  function cuadro(now) { pend = false; const ya = tw; tw = []; const sig = ya.filter(a => { const t = Math.min(1, Math.max(0, (now - a.t0) / a.ms)); a.f(t); return t < 1; }); tw = sig.concat(tw); if (cables) cables.visible = foco.tipo !== 'paso' || !!act.viaje; if (act.p) { cam.position.copy(act.p); cam.lookAt(act.o); cam.updateMatrixWorld(); ren.render(esc, cam); rotulos(); } if (tw.length) pinta(); }
  function rotulos() { const w = caja.clientWidth, h = caja.clientHeight, v = new T.Vector3(), ver = foco.tipo !== 'paso' && !act.viaje; rot.style.opacity = ver ? 1 : 0; rot.style.pointerEvents = ver ? 'auto' : 'none'; if (!ver) return; N.forEach(n => { const s = n.i % 2 ? -1 : 1, p = sitioDe(n.i); v.set(p.x + s * (R + 1.6), 0, p.z).project(cam); n.b.hidden = foco.tipo === 'choque' && n.id !== foco.a && n.id !== foco.b; n.b.style.transform = `translate(${((v.x + 1) / 2 * w).toFixed(1)}px,${((1 - v.y) / 2 * h).toFixed(1)}px) translate(${s < 0 ? -100 : 0}%,-50%)`; }); }
  function mira(f, ms) { foco = f; giro = 0; encuadra(ms == null ? 1300 : ms); }
  function toques() {
    let x0, y0, g0, id = null; const el = ren.domElement, rc = new T.Raycaster();
    el.addEventListener('pointerdown', e => { id = e.pointerId; x0 = e.clientX; y0 = e.clientY; g0 = giro; });
    addEventListener('pointermove', e => { if (e.pointerId !== id) return; const dx = e.clientX - x0; if (Math.abs(dx) < 6) return; giro = Math.max(-.7, Math.min(.7, g0 - dx * .006)); encuadra(0); });
    addEventListener('pointerup', e => { if (e.pointerId !== id) return; id = null; if (Math.hypot(e.clientX - x0, e.clientY - y0) > 8) return; const r = el.getBoundingClientRect(); rc.setFromCamera({ x: (e.clientX - r.left) / r.width * 2 - 1, y: 1 - (e.clientY - r.top) / r.height * 2 }, cam); const o = []; N.forEach(n => { o.push(n.d); n.su.children.forEach(c => { if (c.userData.id) o.push(c); }); }); const x = rc.intersectObjects(o)[0]; if (x) tocar(x.object.userData); });
    addEventListener('pointercancel', () => { id = null; });
  }
  return { inicia, monta, mira };
})();
