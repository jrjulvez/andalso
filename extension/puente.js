// and also · puente: en andalso.news recoge tu invitación para que la extensión pueda guardar en tu bolsillo.
try {
  const c = localStorage.getItem('aa_codigo') || '';
  chrome.storage.local.set({ codigo: c });
  document.documentElement.dataset.andalsoExtension = '2';
} catch (e) {}
