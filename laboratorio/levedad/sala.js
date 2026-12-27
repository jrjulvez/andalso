// La sala: elegir vídeo, verlo, pararlo y saltar.
{
  const $ = i => document.getElementById(i), dp = () => Math.min(2, devicePixelRatio || 1); c = $('c'); const G0 = c.getContext('2d'); g = G0;
  let V = null, T = 0, anda = false, ult = 0, bar = [];
  const PLAY = '<svg viewBox="0 0 20 20"><path d="M5 2l13 8-13 8z"/></svg>', PARA = '<svg viewBox="0 0 20 20"><path d="M4 2h4v16H4zM12 2h4v16h-4z"/></svg>', OTRA = '<svg viewBox="0 0 20 20"><path d="M10 3a7 7 0 1 0 7 7h-2.6A4.4 4.4 0 1 1 10 5.6V9l5-4.4L10 0z"/></svg>';
  $('lista').innerHTML = VIDEOS.map((v, i) => `<button data-v="${i}" style="background:${v.fondo};color:${v.claro ? '#fff' : TINTA}"><span><b>${v.nombre}</b><small>${v.quien}</small></span><canvas width="200" height="176" aria-hidden="true"></canvas></button>`).join('');
  document.querySelectorAll('#lista canvas').forEach((x, i) => { g = x.getContext('2d'); g.setTransform(2, 0, 0, 2, 100, 88); g.lineCap = 'round'; VIDEOS[i].icono(); }); g = G0;
  const mandos = () => { const f = T >= DUR; $('ir').innerHTML = f ? OTRA : anda ? PARA : PLAY; $('ir').setAttribute('aria-label', f ? 'Ver otra vez' : anda ? 'Parar' : 'Seguir'); $('sig').hidden = !f; };
  function dibuja() { if (!V) return; const t = Math.min(T, DUR - .001), d = dp(); g.setTransform(d * s, 0, 0, d * s, d * ox, d * oy); g.lineCap = 'round'; g.globalAlpha = 1; g.setLineDash([]); V.pinta(t);
    const q = V.DICE.find(x => t >= x[0] && t < x[1]), e = $('dice'); if (q) { if (e.textContent !== q[2]) e.textContent = q[2]; e.style.opacity = Math.min(tr(t, q[0], q[0] + .3), q[1] > DUR ? 1 : 1 - tr(t, q[1] - .2, q[1])); } else e.style.opacity = 0; e.style.color = V.tono ? V.tono(t) : TINTA; V.PARTES.forEach(([a, b], i) => { bar[i].style.width = tr(T, a, b) * 100 + '%'; }); }
  function cuadro(n) { if (!anda) return; T += Math.min(.1, (n - ult) / 1000); ult = n; if (T >= DUR) { T = DUR; anda = false; mandos(); } dibuja(); if (anda) requestAnimationFrame(cuadro); }
  function dale() { if (T >= DUR) T = 0; anda = true; ult = performance.now(); mandos(); requestAnimationFrame(cuadro); }
  const para = () => { anda = false; mandos(); }, quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function abre(i) { V = VIDEOS[i]; T = 0; $('lista').hidden = true; $('sala').hidden = false; c.setAttribute('aria-label', V.nombre + '. ' + V.DICE.map(x => x[2]).join(' ')); $('partes').innerHTML = V.PARTES.map(([a, b, n], j) => `<button style="flex:${b - a}" data-i="${j}" aria-label="${n}"><i><b></b></i></button>`).join(''); bar = [...document.querySelectorAll('#partes b')]; const m = VIDEOS[(i + 1) % VIDEOS.length]; $('sig').textContent = 'Siguiente: ' + m.nombre; $('sig').dataset.v = (i + 1) % VIDEOS.length; mide(); if (quieto) { para(); dibuja(); } else dale(); }
  function mide() { const d = dp(); W = innerWidth; H = innerHeight; c.width = W * d; c.height = H * d; const alto = H - 68; s = Math.min(W / 400, alto / 590); ox = (W - 400 * s) / 2; oy = Math.max(0, (alto - 590 * s) / 2); if (!V) return; const e = $('dice').style; e.left = ox + 22 * s + 'px'; e.width = 358 * s + 'px'; e.top = oy + (V.letra > 30 ? 34 : 26) * s + 'px'; e.fontSize = V.letra * s + 'px'; dibuja(); }
  document.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) abre(+b.dataset.v); });
  $('todos').onclick = () => { para(); V = null; $('sala').hidden = true; $('lista').hidden = false; }; $('ir').onclick = c.onclick = () => anda ? para() : dale();
  $('partes').onclick = e => { const b = e.target.closest('button'); if (!b) return; T = V.PARTES[b.dataset.i][0] + .01; dibuja(); if (!anda) dale(); };
  document.addEventListener('visibilitychange', () => { ult = performance.now(); }); addEventListener('resize', mide); mide(); if (document.fonts) document.fonts.load("20px 'Young Serif'").catch(() => {}); window.__va = (v, t) => { abre(v); para(); T = t; dibuja(); };
}
