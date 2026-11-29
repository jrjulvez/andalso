// and also · al seleccionar un texto aparece «+ and also» al lado; un clic y va a tu bolsillo.
(function () {
  if (window.__andalso) return; window.__andalso = true;
  const host = document.createElement('div'); host.style.cssText = 'position:absolute;top:0;left:0;z-index:2147483647;';
  const raiz = host.attachShadow({ mode: 'closed' });
  raiz.innerHTML = `<style>
  .b{position:absolute;display:none;align-items:center;gap:6px;background:#141414;color:#E4FF1A;font:800 13px/1 system-ui,sans-serif;padding:8px 11px;border:0;cursor:pointer;box-shadow:0 6px 16px rgba(0,0,0,.35);border-radius:2px;white-space:nowrap}
  .b:hover{background:#000}.b i{display:inline-block;width:9px;height:9px;border-radius:50%;background:#C8102E}
  .t{position:fixed;right:18px;bottom:18px;background:#141414;color:#F4F4F1;font:600 14px/1.3 system-ui,sans-serif;padding:12px 16px;box-shadow:0 10px 24px rgba(0,0,0,.35);display:none;max-width:320px}
  .t b{color:#E4FF1A}</style><button class="b" id="b"><i></i>+ and also</button><div class="t" id="t"></div>`;
  document.documentElement.appendChild(host);
  const b = raiz.getElementById('b'), t = raiz.getElementById('t');
  let texto = '';
  const og = () => { const m = document.querySelector('meta[property="og:image"],meta[name="twitter:image"]'); return m ? m.content : ''; };
  document.addEventListener('mouseup', e => {
    if (host.contains(e.target)) return;
    setTimeout(() => {
      const s = window.getSelection(), v = s ? String(s).trim() : '';
      if (v.length < 4 || !s.rangeCount) { b.style.display = 'none'; return; }
      const r = s.getRangeAt(0).getBoundingClientRect(); texto = v;
      b.style.left = (window.scrollX + r.right - 10) + 'px'; b.style.top = (window.scrollY + r.bottom + 8) + 'px'; b.style.display = 'flex';
    }, 10);
  });
  document.addEventListener('mousedown', e => { if (e.composedPath()[0] !== b && !b.contains(e.composedPath()[0])) b.style.display = 'none'; });
  b.addEventListener('click', () => {
    b.style.display = 'none';
    chrome.runtime.sendMessage({ tipo: 'guardar', t: texto, url: location.href, titulo: document.title, img: og(), via: 'seleccion' });
    window.getSelection().removeAllRanges();
  });
  chrome.runtime.onMessage.addListener(m => {
    if (m.tipo !== 'aviso') return;
    t.innerHTML = m.ok ? '<b>✓ En tu bolsillo de and also.</b> Lo tienes esperando para trabajarlo.' : (m.texto || 'No se ha podido guardar.');
    t.style.display = 'block'; clearTimeout(t._h); t._h = setTimeout(() => t.style.display = 'none', 3200);
  });
})();
