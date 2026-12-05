// and also · MOTOR · componer: las guardas de «tu noticia» en código (contrato del núcleo, docs/equipo/CONTRATO-borrador.md)
// La IA redacta; estas comprobaciones deciden si se puede enseñar o publicar.
//   comprueba(tema, noticia, o?) → { ok, problemas: [{ tipo, donde, texto }], avisos: [...] }   (sin IA ni red; o.hoy)
//   redacta(proyecto, { forma, seleccion, orden?, obra? }, o) → { proyecto, obra, comprobacion, usd, intentos }   (IA sin búsqueda; o.llama)
// En estudio (tema.modo 'estudiar') los años cuentan como cifras: en historia las fechas son el contenido.
// Un hecho con «vence» futuro es una previsión: si un párrafo lo cita sin decir que está pendiente, aviso.
// Reglas (no se negocian):
//   1. cada párrafo cita al menos un hecho, y solo hechos elegidos, que existen y no están superados;
//   2. toda cifra del texto está en algún hecho que ese párrafo cita (en el titular y la entradilla, en alguno de la selección);
//      Una cifra de lo que te llegó vale si la frase la niega y un hecho citado la corrige («El euríbor no se ha disparado al 4 %»; fase 4).
//   3. nada de lo «dicho» se da por hecho: si un párrafo repite lo que dijo alguien, tiene que atribuirlo;
//   4. lo abierto, abierto: un hecho en disputa no se cuenta como cerrado.
// Funciona en el navegador (window.andalsoMotor.componer) y en Node (require).
(function (raiz) {
  const lista = x => (Array.isArray(x) ? x : []);
  const sinAcentos = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  // las mismas cifras que cuenta separar.js: 1.234 = 1234; 3,5 = 3.5; los años (1900-2100) no cuentan como cifra
  // (en estudio, conAnos: los años sí cuentan)
  const cifras = (s, conAnos) => (sinAcentos(s).match(/\d+(?:[.,]\d+)*/g) || []).map(x => /^\d{1,3}(\.\d{3})+$/.test(x) ? x.replace(/\./g, '') : x.replace(',', '.')).map(Number).filter(n => !isNaN(n) && (conAnos || !(Number.isInteger(n) && n >= 1900 && n <= 2100)));
  const palabras = s => sinAcentos(s).replace(/[^a-z0-9ñ ]+/g, ' ').split(/\s+/).filter(w => w.length > 3);
  const decimales = n => { const t = String(n).split('.')[1]; return t ? t.length : 0; };
  // una cifra del texto vale si coincide con la del hecho o es la misma redondeada (3,3 % de un 3,314 %)
  const casa = (x, y) => Math.abs(x - y) < 1e-9 || (decimales(x) < decimales(y) && Math.abs(Number(y.toFixed(decimales(x))) - x) < 1e-9);
  const cifrasDeHecho = (h, conAnos) => cifras(h.enunciado, conAnos).concat([h.cifra && h.cifra.valor, h.cifra && h.cifra.hasta].filter(v => typeof v === 'number'))
    .concat(conAnos ? String(h.fecha || '').split('-').map(Number).filter(n => n > 0) : []); // en estudio, también su fecha (1812, 3, 19)
  const ATRIBUYE = /\b(dice|dicen|dijo|segun|afirma|afirmo|asegura|aseguro|sostiene|sostuvo|opina|cree|creen|considera|denuncia|critica|defiende|advierte|promete|prometio|anuncia|anuncio|declara|explica|apunta|senala)\b|«|"/;
  const PENDIENTE = /\b(pendiente|previst|preve|se espera|esta por|aun no|todavia no|a la espera|por confirmar|sin confirmar|cuando se (publique|conozca|decida|celebre)|se publicara|se conocera|se decidira|se celebrara|sera|seran|habra|llegara|tendra lugar|convocad|programad|esta fijad|esta prevista|si se cumple)/;
  // las cifras de un texto con su sitio y su unidad: el problema dice «El 4 %», no «La cifra 4» (fase 4, arreglo 4)
  const UNIDAD = /^\s*(%|por ciento|€(?:\/[a-z]+)?|euros?(?: al (?:mes|año))?|d[oó]lares|puntos(?: b[aá]sicos| porcentuales)?|pb|millones(?: de euros)?|a[nñ]os|meses|d[ií]as|horas|personas|diputados|votos)/i;
  function cifrasEn(s, conAnos) {
    const t = String(s || ''), out = [], rx = /\d+(?:[.,]\d+)*/g; let m;
    while ((m = rx.exec(t))) {
      const x = m[0], n = Number(/^\d{1,3}(\.\d{3})+$/.test(x) ? x.replace(/\./g, '') : x.replace(',', '.'));
      if (isNaN(n) || (!conAnos && Number.isInteger(n) && n >= 1900 && n <= 2100)) continue;
      const u = UNIDAD.exec(t.slice(m.index + x.length));
      out.push({ n, ini: m.index, fin: m.index + x.length, unidad: u ? u[1] : '' });
    }
    return out;
  }
  const nombraCifra = (c, conAnos) => {
    const v = String(c.n).replace('.', ','), u = /^(%|por ciento)$/i.test(c.unidad) ? '%' : /^(€|euros?)$/i.test(c.unidad) ? '€' : c.unidad;
    if (!u) return conAnos && Number.isInteger(c.n) && c.n >= 1000 && c.n <= 2100 ? `El año ${v}` : `El ${v}`;
    return (u === '%' || c.n === 1 ? 'El ' : 'Los ') + v + ' ' + u;
  };
  // una cifra de lo que te llegó se puede citar para corregirla: «El euríbor no se ha disparado al 4 %», «sube al 3,3 %, no al 4 %».
  // Vale si la niega la frase (o el inciso) donde está y si es la cifra original de una afirmación «no es así» de la que sale un hecho citado.
  const NIEGA_ANTES = /\b(no|ni|nunca|jamas|tampoco)\b|lejos de|en (lugar|vez) de|frente al?\b|desmient|\bfalso\b|\bbulo\b/;
  const NIEGA_DESPUES = /^[^,;:.!?]{0,40}\b(es falso|es un bulo|no es (cierto|verdad|asi))\b/;
  function negada(texto, c) {
    const t = String(texto || ''), antes = t.slice(0, c.ini);
    let i = -1; const rx = /[;:!?¿¡()—]|[.,](?=\s)/g; let m; while ((m = rx.exec(antes))) i = m.index;
    return NIEGA_ANTES.test(sinAcentos(antes.slice(i + 1))) || NIEGA_DESPUES.test(sinAcentos(t.slice(c.fin)));
  }
  function originales(tema, h) {
    const out = [];
    lista(tema && tema.entradas).forEach(e => lista(e && e.afirmaciones).concat(e && e.premisa ? [e.premisa] : []).forEach(a => {
      if (!a || a.veredicto !== 'no es así') return;
      const suya = a.hecho === h.id || lista(h.vistas).some(v => v && v.entrada === e.id && v.corrige && lista(v.afirmaciones).includes(a.id));
      if (suya) cifras(a.texto, true).forEach(n => out.push(n));
    }));
    return out;
  }
  const ORDINAL = ['primer', 'segundo', 'tercer', 'cuarto', 'quinto', 'sexto', 'séptimo', 'octavo', 'noveno', 'décimo'];
  const DUDA = /\b(en disputa|discut|disputa|no esta claro|version|contradic|choca|no coincid|pendiente|por confirmar|sin confirmar|estimacion)/;

  function comprueba(tema, noticia, o) {
    o = o || {};
    const problemas = [], avisos = [];
    const estudio = !!(tema && tema.modo === 'estudiar');
    const d = o.hoy ? new Date(o.hoy) : new Date(), hoy = isNaN(d) ? new Date().toISOString().slice(0, 10) : d.toISOString().slice(0, 10);
    const mal = (tipo, donde, texto) => problemas.push({ tipo, donde, texto });
    const hechos = new Map(lista(tema && tema.hechos).map(h => [h.id, h]));
    const sel = new Set(lista(noticia && noticia.seleccion));
    if (!noticia) return { ok: false, problemas: [{ tipo: 'vacia', donde: '', texto: 'No hay noticia que comprobar.' }], avisos };
    sel.forEach(id => { if (!hechos.has(id)) mal('hecho', 'selección', `El hecho ${id} no está en el tema.`); });
    const elegidos = [...sel].map(id => hechos.get(id)).filter(Boolean);
    const voces = lista(tema && tema.voces).filter(v => v && v.dice);

    const miraCifras = (texto, fuentes, donde, parrafo) => {
      const disponibles = fuentes.flatMap(h => cifrasDeHecho(h, estudio)), llegaron = fuentes.flatMap(h => originales(tema, h));
      cifrasEn(texto, estudio).forEach(c => {
        if (disponibles.some(d => casa(c.n, d))) return;
        if (llegaron.some(d => Math.abs(d - c.n) < 1e-9) && negada(texto, c)) return; // se cita lo que llegó mal para desmentirlo
        const nom = nombraCifra(c, estudio); mal('cifra', donde, `${nom} ${/^Los /.test(nom) ? 'no salen' : 'no sale'} de ningún hecho ${parrafo ? 'que cite este párrafo' : 'que hayas elegido'}.`);
      });
    };
    miraCifras(noticia.titular, elegidos, 'en el titular');
    miraCifras(noticia.entradilla, elegidos, 'en la entradilla');

    let parrafos = 0;
    lista(noticia.apartados).forEach((ap, i) => lista(ap && ap.parrafos).forEach((p, j) => {
      parrafos++;
      const donde = `${ap && ap.titulo ? '«' + ap.titulo + '»' : 'Apartado ' + (i + 1)}, ${ORDINAL[j] ? ORDINAL[j] + ' párrafo' : 'párrafo ' + (j + 1)}`;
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
      miraCifras(texto, citados, donde, true);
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
      // una previsión no se cuenta como algo que ya ha pasado
      citados.filter(h => /^\d{4}-\d{2}-\d{2}$/.test(h.vence || '') && h.vence > hoy).forEach(h => { if (!PENDIENTE.test(sinAcentos(texto))) avisos.push({ tipo: 'pendiente', donde, texto: `Cita ${h.id}, que aún está pendiente (hasta el ${h.vence}), y no dice que lo está.` }); });
      if (citados.length && citados.every(h => h.estado === 'fuentes menores')) avisos.push({ tipo: 'fuentes', donde, texto: 'Solo se apoya en fuentes menores: conviene decirlo o buscar una mejor.' });
    }));
    if (!parrafos) mal('vacia', '', 'La noticia no tiene párrafos.');
    const usados = new Set(lista(noticia.apartados).flatMap(ap => lista(ap && ap.parrafos).flatMap(p => lista(p && p.hechos))));
    [...sel].filter(id => !usados.has(id)).forEach(id => avisos.push({ tipo: 'sin usar', donde: 'selección', texto: `Elegiste ${id} y no sale en ningún párrafo.` }));
    if (lista(tema && tema.hilos).some(h => h && h.estado === 'abierto') && !lista(noticia.nosabe).length) avisos.push({ tipo: 'lo que no se sabe', donde: '', texto: 'Quedan preguntas abiertas: ponlas en «Lo que no se sabe».' });
    return { ok: !problemas.length, problemas, avisos };
  }

  // ---------- redacta: la IA escribe solo con los hechos elegidos; la guarda decide ----------
  const MODELO = 'claude-haiku-5-5';
  const FORMAS = ['noticia', 'apuntes', 'sala'];
  const limpia = t => String(t == null ? '' : t).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  const sacarJSON = t => { const m = String(t || '').match(/<json>([\s\S]*?)<\/json>/) || String(t || '').match(/\{[\s\S]*\}/); try { return JSON.parse(m ? (m[1] || m[0]) : ''); } catch (e) { return null; } };
  const textoDe = r => lista(r && r.content).filter(b => b && b.type === 'text').map(b => b.text).join('');
  // el precio del modelo que corre de verdad en Bedrock (Haiku 4.5 o Sonnet 4.6), aunque se pida por el nombre 5.5 (ver separar.js)
  const PRECIOS = { 'claude-haiku-4-5': [1, 5], 'claude-sonnet-4-6': [3, 15] };
  const usdDe = (r, modelo) => { const b = String((r && r.modelo_bedrock) || modelo || ''), p = PRECIOS[/haiku/i.test(b) ? 'claude-haiku-4-5' : 'claude-sonnet-4-6'], u = (r && r.usage) || {}; return ((u.input_tokens || 0) * p[0] + (u.output_tokens || 0) * p[1]) / 1e6; };
  const COMO = {
    noticia: 'Una noticia: titular corto, entradilla de una o dos frases y de 2 a 4 apartados con párrafos breves.',
    apuntes: 'Unos apuntes para estudiar: un apartado por epígrafe, frases claras y ordenadas, las fechas y los nombres exactos; nada de relleno.',
    sala: 'Las cartelas de una sala de exposición: cada apartado es una pared con su título y de 1 a 3 cartelas breves.'
  };
  const PIDE = (p, forma, hechos, voces, epigrafes, abiertos, hoy) => `Hoy es ${hoy}. Redacta para «${p.titulo || 'este proyecto'}». ${COMO[forma]}

Los hechos que puedes usar (y SOLO estos):
${hechos.map(h => `- ${h.id}: ${h.enunciado}${h.fecha ? ' (' + h.fecha + ')' : ''}${h.estado && h.estado !== 'confirmado' ? ' [' + h.estado + ']' : ''}${h.vence && h.vence > hoy ? ' [pendiente hasta ' + h.vence + ']' : ''}`).join('\n')}
${voces.length ? `\nLo que dicen (siempre con su nombre, nunca como hecho):\n${voces.map(v => `- ${v.quien || 'Sin firma'}: «${v.dice}»`).join('\n')}\n` : ''}${epigrafes.length ? `\nLos apartados ya están puestos, en este orden y con estos títulos: ${epigrafes.map(e => '«' + e + '»').join(', ')}.\n` : ''}${abiertos.length ? `\nLo que aún no se sabe: ${abiertos.join(' | ')}\n` : ''}
Reglas que no se rompen:
1. Cada párrafo dice en «hechos» los ids en los que se apoya, y solo usa esos.
2. Toda cifra (y en estudio, todo año) sale tal cual de un hecho que ese párrafo cita; puedes redondear, nunca inventar ni sumar.
3. Lo que dijo alguien va atribuido («según…», «dice…»).
4. Lo que está en disputa se cuenta como abierto; lo pendiente, como pendiente («está previsto», «aún no»).
5. No opinas, no añades nada que no esté en los hechos y no nombras a personas privadas.

Responde SOLO con JSON entre <json> y </json>:
<json>{"titular":"","entradilla":"","apartados":[{"titulo":"","parrafos":[{"texto":"","hechos":["H1"]}]}],"nosabe":[""]}</json>`;

  async function redacta(proyecto, pedido, o) {
    o = o || {}; pedido = pedido || {};
    if (!o.llama) return { error: 'sin IA' };
    const p = JSON.parse(JSON.stringify(proyecto || {}));
    ['hechos', 'voces', 'hilos', 'obras'].forEach(k => { if (!Array.isArray(p[k])) p[k] = []; });
    const previa = pedido.obra ? p.obras.find(b => b.id === pedido.obra) : null;
    if (pedido.obra && (!previa || previa.tipo !== 'relato')) return { error: 'Esa obra no es un relato del proyecto.' };
    const forma = FORMAS.includes(pedido.forma) ? pedido.forma : previa ? previa.forma : '';
    if (!forma) return { error: 'Esa forma no se redacta: las láminas se montan.' };
    const vivo = h => h && h.estado !== 'superado' && !h.borrado;
    const pedidos = lista(pedido.seleccion).length ? lista(pedido.seleccion) : lista(previa && previa.seleccion).length ? previa.seleccion : p.hechos.filter(vivo).map(h => h.id);
    const orden = lista(pedido.orden).filter(id => pedidos.includes(id)).concat(pedidos.filter(id => !lista(pedido.orden).includes(id)));
    const hechos = orden.map(id => p.hechos.find(h => h.id === id)).filter(vivo).slice(0, 40);
    if (!hechos.length) return { error: 'Elige al menos un hecho vivo.' };
    const sel = hechos.map(h => h.id);
    const voces = p.voces.filter(v => v && v.dice && (!v.sobre || sel.includes(v.sobre))).slice(0, 10);
    const epigrafes = lista(previa && previa.apartados).map(a => limpia(a.titulo)).filter(Boolean);
    const abiertos = p.hilos.filter(l => l && l.estado === 'abierto').map(l => limpia(l.pregunta)).slice(0, 5);
    const d = o.hoy ? new Date(o.hoy) : new Date(), hoy = (isNaN(d) ? new Date() : d).toISOString().slice(0, 10);
    const modelo = o.modelo || MODELO;
    const mensajes = [{ role: 'user', content: PIDE(p, forma, hechos, voces, epigrafes, abiertos, hoy) }];
    let usd = 0, intentos = 0, obra = null, comprobacion = null;
    const ahora = new Date().toISOString();
    const monta = j => {
      const apartados = lista(j && j.apartados).map(a => ({ titulo: limpia(a && a.titulo), parrafos: lista(a && a.parrafos).map(x => ({ texto: limpia(x && x.texto), hechos: lista(x && x.hechos).map(String) })).filter(x => x.texto) }));
      // con epígrafes, se respetan: los que la IA no llena quedan vacíos, a la vista
      const aps = epigrafes.length ? epigrafes.map(t => apartados.find(a => sinAcentos(a.titulo) === sinAcentos(t)) || { titulo: t, parrafos: [] }) : apartados.filter(a => a.parrafos.length);
      const citados = new Set(aps.flatMap(a => a.parrafos.flatMap(x => x.hechos)));
      const fuentes = []; hechos.filter(h => citados.has(h.id)).forEach(h => lista(h.fuentes).forEach(f => { if (f && f.url && !fuentes.some(x => x.url === f.url)) fuentes.push(f); }));
      return Object.assign({}, previa || {}, { id: previa ? previa.id : '', tipo: 'relato', forma, titular: limpia(j && j.titular) || (previa && previa.titular) || p.titulo || '', creado: (previa && previa.creado) || ahora, actualizado: ahora, entradilla: limpia(j && j.entradilla), seleccion: sel, apartados: aps, nosabe: lista(j && j.nosabe).map(limpia).filter(Boolean).slice(0, 5), fuentes, publicada: null });
    };
    while (intentos < 2) {
      intentos++;
      const r = await o.llama({ model: modelo, max_tokens: o.maxTokens || 3000, messages: mensajes });
      usd += usdDe(r, modelo);
      const texto = textoDe(r), j = sacarJSON(texto);
      obra = monta(j || {});
      // en la guarda, los epígrafes vacíos de una obra empezada no cuentan como párrafos que faltan
      const paraComprobar = Object.assign({}, obra, { apartados: obra.apartados.filter(a => a.parrafos.length) });
      comprobacion = Object.assign(comprueba(p, paraComprobar, { hoy }), { cuando: new Date().toISOString() });
      if (!j) comprobacion.problemas.unshift({ tipo: 'respuesta', donde: '', texto: 'La IA no devolvió un texto que se pueda leer.' }), comprobacion.ok = false;
      if (comprobacion.ok || o.segundo === false) break;
      // el segundo intento, con los problemas delante
      mensajes.push({ role: 'assistant', content: texto || '<json>{}</json>' }, { role: 'user', content: `La guarda ha encontrado estos problemas:\n${comprobacion.problemas.map(x => `- ${x.donde ? x.donde + ': ' : ''}${x.texto}`).join('\n')}\nCorrígelos sin añadir nada que no esté en los hechos y devuelve el JSON entero entre <json> y </json>.` });
    }
    obra.comprobacion = comprobacion;
    if (!previa) { const n = p.obras.reduce((m, b) => Math.max(m, +(String(b.id || '').match(/^O(\d+)$/) || [0, 0])[1]), 0); obra.id = 'O' + (n + 1); p.obras.push(obra); }
    else p.obras = p.obras.map(b => (b.id === previa.id ? obra : b));
    const t = Math.max(Date.now(), (p.mod || 0) + 1); p.mod = t; p.actualizado = new Date(t).toISOString();
    return { proyecto: p, obra, comprobacion, usd: Math.round(usd * 1e4) / 1e4, intentos };
  }

  const api = { comprueba, cifras, cifrasEn, nombraCifra, negada, casa, redacta, PIDE, FORMAS, MODELO };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).componer = api;
})(typeof window !== 'undefined' ? window : globalThis);
