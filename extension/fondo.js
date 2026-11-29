// and also · extensión 2: lo que te llevas mientras navegas va a tu bolsillo, sin salir de la página.
const API = 'https://api.andalso.news/bolsillo', WEB = 'https://andalso.news/mesa/';
async function guardar(r, tabId) {
  const { codigo } = await chrome.storage.local.get('codigo');
  const aviso = (ok, texto) => { if (tabId) chrome.tabs.sendMessage(tabId, { tipo: 'aviso', ok, texto }).catch(() => {}); chrome.action.setBadgeBackgroundColor({ color: ok ? '#141414' : '#C8102E' }); chrome.action.setBadgeText({ text: ok ? '✓' : '!' }); setTimeout(() => chrome.action.setBadgeText({ text: '' }), 2500); };
  if (!codigo) {
    // sin invitación guardada: se abre la página de guardar, que lo deja en tu navegador y te explica cómo activarla
    const q = new URLSearchParams({ t: r.t || '', url: r.url || '', title: r.titulo || '', popup: '1' });
    chrome.windows.create({ url: WEB + 'guardar/?' + q, type: 'popup', width: 440, height: 600 });
    return;
  }
  try {
    const res = await fetch(API, { method: 'POST', headers: { 'content-type': 'application/json', 'x-andalso-codigo': codigo }, body: JSON.stringify(r) });
    const j = await res.json(); if (!j.ok) throw new Error((j.error && j.error.message) || 'error');
    aviso(true);
  } catch (e) { aviso(false, 'No se ha podido guardar en and also: ' + e.message); }
}
async function datosPagina(tabId) {
  try { const [{ result }] = await chrome.scripting.executeScript({ target: { tabId }, func: () => { const m = document.querySelector('meta[property="og:image"],meta[name="twitter:image"]'); return { sel: String(getSelection() || '').trim(), img: m ? m.content : '' }; } }); return result || {}; } catch (e) { return {}; }
}
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({ id: 'seleccion', title: 'Llevar «%s» a and also', contexts: ['selection'] });
  chrome.contextMenus.create({ id: 'enlace', title: 'Llevar este enlace a and also', contexts: ['link'] });
  chrome.contextMenus.create({ id: 'imagen', title: 'Llevar esta imagen a and also', contexts: ['image'] });
  chrome.contextMenus.create({ id: 'pagina', title: 'Guardar esta página en and also', contexts: ['page'] });
});
chrome.contextMenus.onClicked.addListener((i, tab) => {
  const base = { url: tab && tab.url, titulo: tab && tab.title, via: 'menu' };
  if (i.menuItemId === 'seleccion') guardar({ ...base, t: i.selectionText }, tab && tab.id);
  else if (i.menuItemId === 'enlace') guardar({ url: i.linkUrl, t: '', titulo: '', via: 'menu' }, tab && tab.id);
  else if (i.menuItemId === 'imagen') guardar({ ...base, img: i.srcUrl, t: '' }, tab && tab.id);
  else guardar({ ...base, t: '' }, tab && tab.id);
});
async function pagina(tab) { if (!tab) return; const d = await datosPagina(tab.id); guardar({ url: tab.url, titulo: tab.title, t: d.sel || '', img: d.img || '', via: 'icono' }, tab.id); }
chrome.action.onClicked.addListener(pagina);
chrome.commands.onCommand.addListener(async c => { if (c !== 'guardar') return; const [tab] = await chrome.tabs.query({ active: true, currentWindow: true }); pagina(tab); });
chrome.runtime.onMessage.addListener((m, sender) => { if (m.tipo === 'guardar') guardar({ t: m.t, url: m.url, titulo: m.titulo, img: m.img, via: m.via }, sender.tab && sender.tab.id); });
