// La novela entera, tal como gustó.
{
  const DICE = [[.2, 3.5, 'Si todo volviera siempre, cada gesto pesaría.'], [3.6, 7, 'Pero se vive una sola vez. Y nada pesa.'], [7.8, 10.6, 'Teresa llega con una maleta enorme: es el peso.'], [10.7, 14, 'Sabina lleva un bombín: es la levedad.'], [14.1, 17, 'Tomás elige sin poder ensayar.'], [17.1, 20, 'Seis casualidades lo llevan a Teresa.'], [20.1, 23.4, 'El kitsch: la imagen bonita que tapa lo que molesta.'], [23.5, 26, 'Sabina lo rasga.'], [26.1, 30, 'Tomás tiene amantes, pero no duerme con ellas.'], [30.1, 34, 'Con Teresa, sí.\nPara él, eso es amor.'], [34.1, 37.7, 'Sabina deja familia, escuela, país y amantes.'], [37.8, 41, 'Hasta que no le queda nada que dejar.'], [41.1, 45.1, 'El peso ata.\nLa levedad vacía.']];
  const PARTES = [[0, 7, 'Se vive una vez'], [7, 14, 'Peso y levedad'], [14, 20, 'Elegir'], [20, 26, 'El kitsch'], [26, 34, 'Sexo y amor'], [34, 41, 'Sabina'], [41, 45, 'Todo junto']];
  const PASOS = [[285, 330], [318, 372], [288, 412], [252, 372], [222, 410], [196, 356], [170, 384]];
  const AMANTES = [[70, 250], [150, 215], [235, 262], [318, 222], [340, 318]];

  function una(t) { // el círculo que pesa más a cada vuelta se abre en una línea que se borra
    const R = 92, L = 2 * Math.PI * R, ab = su(tr(t, 3.5, 4.6)), y0 = mez(400, G, ab), curva = (1 - ab) / R, vuelta = tr(t, .2, 3.5) * 5, ancho = mez(2 + vuelta * 4.4, 4, ab);
    const pto = u => { const l = u * mez(L, L * 1.25, ab); if (curva < 1e-5) return [200 + l, y0]; const a = l * curva; return [200 + Math.sin(a) / curva, y0 - (1 - Math.cos(a)) / curva]; };
    const corre = tr(t, 4.7, 6.6), xd = mez(-40, 440, corre), naceA = tr(t, 0, .2);
    g.strokeStyle = TINTA; g.lineWidth = ancho * naceA; g.beginPath(); for (let i = 0; i <= 120; i++) { const p = pto(i / 120 - .5); i ? g.lineTo(...p) : g.moveTo(...p); } if (ab >= 1) { g.beginPath(); g.moveTo(Math.max(-200, xd), G); g.lineTo(700, G); } g.stroke();
    if (t < 4.6) { const u = (vuelta % 1) - .5, p = pto(mez(t < 3.5 ? u : -.5, -.5, ab)); circ(p[0], p[1], 14 * naceA, ROJO); } else circ(xd, G - 14 * tr(t, 4.6, 4.8), 14, ROJO);
    if (t > 6.1) suelo(mez(H / s, G, sal(tr(t, 6.1, 7))), 0, 110);
  }
  function trio(t, tk) { // Teresa cae, Sabina flota, Tomás elige
    const cm = cae(tr(t, 7.2, 8)), hun = 46 * muelle(tr(t, 8, 9.4)), xs = 112; const sube = su(tr(t, 10.5, 12)), hx = 300, tt = tk || t, hy = mez(G + 90, 262, sube) + flota(tt) * sube;
    if (t > 10.4 && !(tt > 21.8)) bombin(hx, hy, 1, Math.sin(tt * 1.3) * .08);
    const sy = t < 8 ? mez(-140, G, cm) : G + hun; suelo(G, hun, xs); maleta(xs, sy, t < 8 ? .12 * (1 - cm) : 0);
    nombre('Teresa', xs, sy + 30, '#fff', tr(t, 8.6, 9)); nombre('Sabina', hx, hy + 42, TINTA, tr(t, 12, 12.4) * (1 - tr(t, 14, 14.3)));
    const nace = muelle(tr(t, 12.4, 13)), a = 1 - tr(t, 14, 14.3); let x = 205, y = 352 + Math.sin(t * 5) * 22 * tr(t, 12.8, 13.2) * a;
    if (t > 12.4 && a > 0) { g.globalAlpha = a * tr(t, 12.4, 12.8); g.strokeStyle = TINTA; g.lineWidth = 2.5; g.beginPath(); g.moveTo(xs + 50, sy - 74); g.lineTo(x, y); g.lineTo(hx - 48, hy + 6); g.stroke(); g.globalAlpha = 1; nombre('Tomás', x - 46, y + 6, TINTA, a); }
    if (t >= 14 && t < 17.2) { // muchos caminos; al tomar uno, los demás desaparecen y ya no se pueden comparar
      const k = sal(tr(t, 14.2, 15)), va = su(tr(t, 15.4, 16.6)); for (let i = 0; i < 7; i++) { const an = -2.5 + i * .52, r = 118, mio = i === 5, ex = mio ? PASOS[0][0] : x + Math.cos(an) * r, ey = mio ? PASOS[0][1] : y + Math.sin(an) * r * .92; g.globalAlpha = mio ? 1 - tr(t, 16.6, 17) : 1 - tr(t, 15.4, 15.9); g.strokeStyle = TINTA; g.lineWidth = 3; g.setLineDash([.1, 9]); g.beginPath(); g.moveTo(x, y); g.lineTo(mez(x, ex, k), mez(y, ey, k)); g.stroke(); } g.setLineDash([]); g.globalAlpha = 1; x = mez(x, PASOS[0][0], va); y = mez(y, PASOS[0][1], va);
    } else if (t >= 17.2) { const n = PASOS.length - 1, u = tr(t, 17.5, 19.5) * n, i = Math.min(n - 1, Math.floor(u)), f = u - i, A = PASOS[i], B = PASOS[i + 1]; for (let j = 1; j <= n; j++) { const v = muelle(tr(t, 17.1 + j * .06, 17.6 + j * .06)) * (1 - tr(t, 19.5, 19.9)); circ(PASOS[j][0], PASOS[j][1], 9 * v, TINTA); if (u < j) circ(PASOS[j][0], PASOS[j][1], 6 * v, '#fff'); } x = mez(A[0], B[0], f); y = mez(A[1], B[1], f) - Math.sin(Math.PI * f) * 26; if (u >= n) { const b = su(tr(t, 19.5, 19.95)); x = mez(170, 196, b); y = mez(384, G + hun * .62 - 14, b); } }
    if (t > 12.4) circ(x, y, 14 * nace, ROJO);
  }
  function kitsch(t) { // manchas que molestan, un telón bonito y el bombín que lo rasga
    [[212, 326, 34], [276, 344, 24], [160, 352, 22]].forEach(([x, y0, r], i) => { const k = muelle(tr(t, 20.1 + i * .15, 20.7 + i * .15)) * (1 - tr(t, 25.5, 26)); g.fillStyle = TINTA; g.beginPath(); for (let j = 0; j < 18; j++) { const a = j / 18 * 6.283, q = (j % 2 ? .55 : 1.25) * r * k; g.lineTo(x + Math.cos(a) * q, y0 + Math.sin(a) * q); } g.fill(); });
    const baja = su(tr(t, 21, 22.2)), va = cae(tr(t, 25, 26)), a = -ox / s - 5, b = (W - ox) / s + 5, top = -oy / s - 60 + va * 900, y = mez(-oy / s - 60, H / s + 60, baja) + va * 900, corte = tr(t, 23.6, 24.7), ab = sal(tr(t, 24, 25)); if (baja > 0) {
      g.save(); g.beginPath(); g.moveTo(a, top); g.lineTo(b, top); g.lineTo(b, y); const n = Math.ceil((b - a) / 50), w = (b - a) / n; for (let i = 0; i < n; i++) g.arc(b - w * (i + .5), y, w / 2, 0, Math.PI); g.closePath();
      if (corte > 0) { const A = [-10, 520 + va * 900], B = [mez(-10, 420, corte), mez(520, 180, corte) + va * 900], gr = 74 * ab + 5; g.moveTo(...A); const N = 12; for (let i = 1; i < N; i++) { const u = i / N, z = (i % 2 ? 1 : .6) * gr * Math.sin(Math.PI * u); g.lineTo(mez(A[0], B[0], u) - z * .62, mez(A[1], B[1], u) - z); } g.lineTo(...B); for (let i = N - 1; i > 0; i--) { const u = i / N, z = (i % 2 ? .6 : 1) * gr * Math.sin(Math.PI * u); g.lineTo(mez(A[0], B[0], u) + z * .62, mez(A[1], B[1], u) + z); } g.closePath(); }
      g.clip('evenodd'); g.fillStyle = ROSA; g.fillRect(a, top, b - a, y - top + 60);
      for (let f = 0; f < 16; f++) for (let k = -8; k < 16; k++) { const x = k * 66 + (f % 2) * 33 + 8, yy = 205 + f * 58 + va * 900, z = muelle(tr(t, 22 + ((k + 8) * 7 + f * 5) % 11 * .06, 22.6 + ((k + 8) * 7 + f * 5) % 11 * .06)); if (x < a - 20 || x > b + 20 || yy > y + 30) continue; (f + k) % 2 ? flor(x, yy, z) : corazon(x, yy, z); } g.restore();
      if (corte > 0 && corte < 1) bombin(mez(-10, 420, corte), mez(520, 180, corte), 1, -.5); }
  }
  function cama(t) { // toca a muchas y se va; con Teresa se queda debajo de la manta
    const xs = 112, sy = G + 46, n = AMANTES.length, u = tr(t, 26.6, 30) * (n + .001), i = Math.min(n - 1, Math.floor(u)), f = u - i, sale = 1 - tr(t, 30, 30.5), ini = [196, sy - 32], A = i ? AMANTES[i - 1] : ini, B = AMANTES[i], v = lim(f / .72), fin = AMANTES[n - 1];
    AMANTES.forEach(([x, y], j) => { const k = muelle(tr(t, 26.1 + j * .08, 26.7 + j * .08)) * sale; g.strokeStyle = TINTA; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 25 * k, 0, 7); const toca = j === i && f > .7; if (k > .02) { if (toca) { g.fillStyle = ROSA; g.fill(); } g.stroke(); } });
    let x, y; if (t < 30) { x = mez(A[0], B[0], su(v)); y = mez(A[1], B[1], su(v)) - Math.sin(Math.PI * su(v)) * 34; } else { const k = su(tr(t, 30.1, 31.3)); x = mez(fin[0], 200, k); y = mez(fin[1], sy - 25, k) - Math.sin(Math.PI * k) * 40; }
    const man = 40 * su(tr(t, 31.3, 32.3)), resp = man ? Math.sin((t - 32.3) * 2.6) * 4 * tr(t, 32.3, 32.8) : 0;
    suelo(G, 46, xs + 20 * tr(t, 30.6, 31.4)); maleta(xs, sy); if (t >= 26) circ(x, y, 14, ROJO);
    if (man > 0) { g.save(); g.fillStyle = '#34307A'; const a = xs - 84, b = 246; g.beginPath(); g.moveTo(a, sy + 6); g.bezierCurveTo(a + 16, sy - man - resp, b - 40, sy - man * .95 - resp, b, sy + 6); g.closePath(); g.fill(); g.restore(); }
    nombre('Teresa', xs, sy + 32, '#fff', 1); nombre('Tomás', 212, sy + 32, '#fff', tr(t, 31.4, 31.8));
  }
  function sabina(t) { // sale de cada caja y sube; al final solo queda ella
    const baja = su(tr(t, 34, 34.8)); if (baja < 1) { g.save(); g.translate(0, baja * 420); suelo(G, 46, 112); maleta(112, G + 46); circ(200, G + 30, 14, ROJO); g.restore(); }
    const C = ['familia', 'escuela', 'país', 'amantes'], u = tr(t, 34.9, 37.7) * 4, i = Math.min(3, Math.floor(u)), f = u >= 4 ? 1 : u - i, sub = su(tr(f, .45, 1)), X = j => j % 2 ? 268 : 132, paso = 168, cam = (i + sub) * paso, Y = j => 440 - j * paso + cam;
    C.forEach((n, j) => { const dej = Math.max(0, (t - 34.9) / .7) - j - .75, k = su(tr(t, 34.2, 34.8)); if (Y(j) < 120 || t > 38.2) { if (Y(j) < 120) return; } g.save(); g.translate(X(j), Y(j) + (dej > 0 ? dej * dej * 260 : 0)); g.rotate(dej > 0 ? dej * (j % 2 ? .5 : -.5) : 0); g.globalAlpha = k * lim((Y(j) - 150) / 60) * (dej > 0 ? lim(1.4 - dej) : 1); g.strokeStyle = TINTA; g.lineWidth = 5; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-74, 44); g.lineTo(-74, -58); g.lineTo(0, -98); g.lineTo(74, -58); g.lineTo(74, 44); g.closePath(); g.stroke(); nombre(n, 0, 34, TINTA); g.restore(); });
    const solo = su(tr(t, 37.7, 39.6)), nx = i < 3 ? X(i + 1) : 200, x = mez(X(i), nx, sub) + Math.sin(t * .9) * 40 * tr(t, 39, 40), y = mez(Y(i), i < 3 ? Y(i + 1) : 330, sub) - Math.sin(Math.PI * sub) * 30 + flota(t) * (i < 3 ? 0 : sub) - 8, k = muelle(tr(t, 34.1, 34.8));
    bombin(x, y, .9 * k * mez(1, .3, solo), Math.sin(t * 1.3) * .1 + sub * (1 - sub) * 1.4);
  }
  function todo(t) { // el resumen que se queda
    const k = su(tr(t, 41, 42)), y = mez(H / s + 40, G, k), z = su(tr(t, 41, 42.2)), xs = 112; suelo(y, 46, xs + 20); maleta(xs, y + 46); circ(200, y + 30, 14, ROJO); const hy = mez(330, 262, z) + flota(t); bombin(mez(200, 292, z), hy, mez(.27, 1, z), Math.sin(t * 1.3) * .08); const a = tr(t, 42.2, 42.8);
    nombre('Sabina', 292, hy + 42, TINTA, a); nombre('Teresa', xs, y + 78, '#fff', a); nombre('Tomás', 212, y + 78, '#fff', a);
  }


  VIDEOS.push({ nombre: 'La novela entera', quien: 'Las ideas, el sexo y Sabina', fondo: '#fff', letra: 34, DICE, PARTES, icono() { bombin(0, 8, .8); },
    pinta(t) { fondo('#fff'); if (t < 7) una(t); else if (t < 20) trio(t); else if (t < 26) { trio(19.99, t); kitsch(t); } else if (t < 34) cama(t); else if (t < 41) sabina(t); else todo(t); } });
}
