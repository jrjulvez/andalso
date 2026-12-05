// and also · MOTOR · componer: las guardas de «tu noticia» en código (contrato del núcleo, docs/equipo/CONTRATO-borrador.md)
// La IA redacta; estas comprobaciones deciden si se puede enseñar o publicar. Sin IA ni red.
//   comprueba(tema, noticia) → { ok, problemas: [{ tipo, donde, texto }], avisos: [...] }
// Reglas (no se negocian):
//   1. cada párrafo cita al menos un hecho, y solo hechos elegidos, que existen y no están superados;
//   2. toda cifra del texto está en algún hecho que ese párrafo cita (en el titular y la entradilla, en alguno de la selección);
//   3. nada de lo «dicho» se da por hecho: si un párrafo repite lo que dijo alguien, tiene que atribuirlo;
//   4. lo abierto, abierto: un hecho en disputa no se cuenta como cerrado.
// Funciona en el navegador (window.andalsoMotor.componer) y en Node (require).
(function (raiz) {
  const lista = x => (Array.isArray(x) ? x : []);
  const sinAcentos = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  // las mismas cifras que cuenta separar.js: 1.234 = 1234; 3,5 = 3.5; los años (1900-2100) no cuentan como cifra
  const cifras = s => (sinAcentos(s).match(/\d+(?:[.,]\d+)*/g) || []).map(x => /^\d{1,3}(\.\d{3})+$/.test(x) ? x.replace(/\./g, '') : x.replace(',', '.')).map(Number).filter(n => !isNaN(n) && !(Number.isInteger(n) && n >= 1900 && n <= 2100));
  const palabras = s => sinAcentos(s).replace(/[^a-z0-9ñ ]+/g, ' ').split(/\s+/).filter(w => w.length > 3);
  const decimales = n => { const t = String(n).split('.')[1]; return t ? t.length : 0; };
  // una cifra del texto vale si coincide con la del hecho o es la misma redondeada (3,3 % de un 3,314 %)
  const casa = (x, y) => Math.abs(x - y) < 1e-9 || (decimales(x) < decimales(y) && Math.abs(Number(y.toFixed(decimales(x))) - x) < 1e-9);
  const cifrasDeHecho = h => cifras(h.enunciado).concat([h.cifra && h.cifra.valor, h.cifra && h.cifra.hasta].filter(v => typeof v === 'number'));
  const ATRIBUYE = /\b(dice|dicen|dijo|segun|afirma|afirmo|asegura|aseguro|sostiene|sostuvo|opina|cree|creen|considera|denuncia|critica|defiende|advierte|promete|prometio|anuncia|anuncio|declara|explica|apunta|senala)\b|«|"/;
  const DUDA = /\b(en disputa|discut|disputa|no esta claro|version|contradic|choca|no coincid|pendiente|por confirmar|sin confirmar|estimacion)/;

  function comprueba(tema, noticia) {
    const problemas = [], avisos = [];
    const mal = (tipo, donde, texto) => problemas.push({ tipo, donde, texto });
    const hechos = new Map(lista(tema && tema.hechos).map(h => [h.id, h]));
    const sel = new Set(lista(noticia && noticia.seleccion));
    if (!noticia) return { ok: false, problemas: [{ tipo: 'vacia', donde: '', texto: 'No hay noticia que comprobar.' }], avisos };
    sel.forEach(id => { if (!hechos.has(id)) mal('hecho', 'selección', `El hecho ${id} no está en el tema.`); });
    const elegidos = [...sel].map(id => hechos.get(id)).filter(Boolean);
    const voces = lista(tema && tema.voces).filter(v => v && v.dice);

    const miraCifras = (texto, fuentes, donde) => {
      const disponibles = fuentes.flatMap(cifrasDeHecho);
      cifras(texto).forEach(n => { if (!disponibles.some(d => casa(n, d))) mal('cifra', donde, `La cifra ${String(n).replace('.', ',')} no está en ningún hecho ${donde.startsWith('párrafo') ? 'que cite este párrafo' : 'de la selección'}.`); });
    };
    miraCifras(noticia.titular, elegidos, 'titular');
    miraCifras(noticia.entradilla, elegidos, 'entradilla');

    let parrafos = 0;
    lista(noticia.apartados).forEach((ap, i) => lista(ap && ap.parrafos).forEach((p, j) => {
      parrafos++;
      const donde = `párrafo ${j + 1} de «${(ap && ap.titulo) || 'apartado ' + (i + 1)}»`;
      const cita = lista(p && p.hechos);
      if (!cita.length) { mal('sin hecho', donde, 'No cita ningún hecho: todo párrafo tiene que apoyarse en al menos uno de los elegidos.'); return; }
      const citados = [];
      cita.forEach(id => {
        const h = hechos.get(id);
        if (!h) return mal('hecho', donde, `Cita ${id}, que no está en el tema.`);
        if (!sel.has(id)) mal('fuera de la selección', donde, `Cita ${id}, que no elegiste.`);
        if (h.estado === 'superado') mal('superado', donde, `Cita ${id}, que ya está superado por un dato más nuevo.`);
        citados.push(h);
      });
      const texto = (p && p.texto) || '';
      miraCifras(texto, citados, donde);
      // lo dicho no se da por hecho
      const pal = new Set(palabras(texto));
      voces.forEach(v => {
        const pv = palabras(v.dice);
        if (pv.length < 4) return;
        const comun = pv.filter(w => pal.has(w)).length / pv.length;
        if (comun >= 0.6 && !ATRIBUYE.test(sinAcentos(texto))) mal('dicho como hecho', donde, `Repite lo que dijo ${v.quien || 'alguien'} («${v.dice}») sin atribuirlo.`);
      });
      // lo abierto, abierto
      if (citados.some(h => h.estado === 'en disputa') && !DUDA.test(sinAcentos(texto))) mal('abierto como cerrado', donde, 'Cita un hecho en disputa y lo cuenta como si estuviera cerrado.');
      if (citados.length && citados.every(h => h.estado === 'fuentes menores')) avisos.push({ tipo: 'fuentes', donde, texto: 'Solo se apoya en fuentes menores: conviene decirlo o buscar una mejor.' });
    }));
    if (!parrafos) mal('vacia', '', 'La noticia no tiene párrafos.');
    const usados = new Set(lista(noticia.apartados).flatMap(ap => lista(ap && ap.parrafos).flatMap(p => lista(p && p.hechos))));
    [...sel].filter(id => !usados.has(id)).forEach(id => avisos.push({ tipo: 'sin usar', donde: 'selección', texto: `Elegiste ${id} y no sale en ningún párrafo.` }));
    if (lista(tema && tema.hilos).some(h => h && h.estado === 'abierto') && !lista(noticia.nosabe).length) avisos.push({ tipo: 'lo que no se sabe', donde: '', texto: 'Hay preguntas abiertas en el tema y la noticia no dice qué falta por saber.' });
    return { ok: !problemas.length, problemas, avisos };
  }

  const api = { comprueba, cifras, casa };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).componer = api;
})(typeof window !== 'undefined' ? window : globalThis);
