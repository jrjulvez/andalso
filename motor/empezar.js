// and also · MOTOR · empezar: una sola puerta para cualquier cosa (contrato § 3.1, § 3.2, § 3.9 y § 7)
//   reconoce(comienzo, o?) → { puerta: 'separar'|'desgranar', tipo, duda, modo, fechas }        sin IA: reglas en código
//   empezar(proyecto|null, comienzo, o) → { proyecto, puerta, duda, entrada, informe, opciones }  una llamada, o ninguna si está en la caché
//   incorporaEnProyecto(proyecto, sep, o) → { proyecto, informe }                                no muta lo que recibe
//   nuevoProyecto(o) → Proyecto vacío (núcleo 2)
//   aNucleo2(x) → Proyecto: del núcleo 1, de un tema de la Mesa (aa_temas) o de un escenario (aa_escenarios)
//   nota(proyecto, idEntrada) → { texto, hechos }: la nota del corrector, escrita a partir del estado de los hechos
//   comienzo: { texto?, url?, imagen?, de? }   o: { llama, lee, hoy, modelo?, busquedas?, puerta?, modo?, cache?: { get(huella), put(huella, sep) }, otros? }
// Funciona en el navegador (window.andalsoMotor.empezar) y en Node (require).
(function (raiz) {
  const nodo = typeof module !== 'undefined' && module.exports;
  const M = raiz.andalsoMotor || {};
  const S = nodo ? require('./separar.js') : M.separar;
  const D = nodo ? require('./desgranar.js') : M.desgranar;
  const MEM = nodo ? require('./memoria.js') : M.memoria;
  const op = () => (nodo ? require('./opciones.js') : (raiz.andalsoMotor || {}).opciones); // se carga al usarla: así el orden de los <script> da igual
  const VER = () => (nodo ? require('./verifica.js') : (raiz.andalsoMotor || {}).verifica);
  const SER = () => (nodo ? require('./series.js') : (raiz.andalsoMotor || {}).series);
  const FIJ = () => (nodo ? require('./fijas.js') : (raiz.andalsoMotor || {}).fijas);
  const ENT = () => (nodo ? require('./entidades.js') : (raiz.andalsoMotor || {}).entidades);
  const { limpia, sinAcentos } = S;
  const lista = x => (Array.isArray(x) ? x : []);
  const clona = x => JSON.parse(JSON.stringify(x));
  const TIPOS_SEPARAR = ['articulo', 'titular', 'mensaje', 'captura', 'cita', 'comentario', 'fichaje'];
  const TIPOS_DESGRANAR = ['pregunta', 'idea', 'obra', 'tema', 'duda', 'partido', 'plan'];
  const RELACIONES = ['explica', 'consecuencia', 'contradice', 'amplia', 'ejemplo', 'actualiza'];
  // el modelo por defecto para separar y desgranar (lo decide el banco: docs/presentacion/11-MOTOR.md)
  const MODELO = 'claude-haiku-5-5';
  const BUSQUEDAS = 2;

  // ---------- reconoce: la puerta, con reglas ----------
  const MESES = { enero: 1, febrero: 2, marzo: 3, abril: 4, mayo: 5, junio: 6, julio: 7, agosto: 8, septiembre: 9, setiembre: 9, octubre: 10, noviembre: 11, diciembre: 12 };
  const iso = (a, m, d) => `${a}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  // «del 20 de diciembre al 6 de enero», «del 26 al 30 de diciembre», «del 20/12 al 6/1»: el primer tramo que aún no ha pasado
  function fechasDe(texto, hoy) {
    const t = sinAcentos(texto), h = S.hoyISO(hoy), A = +h.slice(0, 4);
    let m = /\bdel?\s+(\d{1,2})(?:\s+de\s+([a-z]+))?\s+(?:al|hasta el|a)\s+(\d{1,2})\s+de\s+([a-z]+)/.exec(t), d1, m1, d2, m2;
    if (m && MESES[m[4]] && (!m[2] || MESES[m[2]])) { d1 = +m[1]; m1 = m[2] ? MESES[m[2]] : MESES[m[4]]; d2 = +m[3]; m2 = MESES[m[4]]; }
    else if ((m = /\bdel?\s+(\d{1,2})\/(\d{1,2})\s+al\s+(\d{1,2})\/(\d{1,2})/.exec(t))) { d1 = +m[1]; m1 = +m[2]; d2 = +m[3]; m2 = +m[4]; }
    else return null;
    if (!(m1 >= 1 && m1 <= 12 && m2 >= 1 && m2 <= 12 && d1 >= 1 && d1 <= 31 && d2 >= 1 && d2 <= 31)) return null;
    let a1 = A, desde = iso(a1, m1, d1); if (desde < h) { a1++; desde = iso(a1, m1, d1); }
    let a2 = a1, hasta = iso(a2, m2, d2); if (hasta < desde) { a2++; hasta = iso(a2, m2, d2); }
    return { desde, hasta };
  }
  const VERBO = /\b(es|son|esta|estan|era|eran|fue|fueron|sera|seran|ha|han|hay|habia|tiene|tienen|sube|suben|subio|subira|baja|bajan|bajo|cae|caen|cayo|cura|curan|contamina|contaminan|cuesta|cuestan|multa|multan|multara|vuelve|vuelven|volvera|gana|ganan|gano|pierde|pierden|perdio|dice|dicen|dijo|llega|llegan|supera|superan|crece|crecen|paga|pagan|aprueba|aprobo|prohibe|prohibira|obliga|cierra|cerro|abre|abrio|empezo|termino|murio|nacio|se\s+[a-z]+)\b/;
  const VALORA = /\b(se dispara|dispara|se desploma|desploma|se hunde|hunde|record|historic|brutal|escandal|increible|nunca visto|por eso|la culpa|se estan forrando|a nuestra costa|es como en)\b/;
  function reconoce(c, o) {
    c = c || {}; o = o || {};
    const texto = limpia(c.texto), t = sinAcentos(texto), pal = t.split(/\s+/).filter(Boolean).length;
    const estudio = /\b(tema \d+|examen|examenes|selectividad|ebau|evau|pau|oposicion|oposiciones|bachillerato|temario|asignatura|epigrafes?|parcial|repaso|apuntes)\b/.test(t);
    const fechas = fechasDe(texto, o.hoy);
    const r = (puerta, tipo, duda, extra) => Object.assign({ puerta, tipo, duda: !!duda, modo: estudio ? 'estudiar' : 'informarme', fechas: tipo === 'plan' ? fechas : null }, extra);
    const pregunta = /\?\s*$|^¿/.test(texto) || /¿[^?]+\?/.test(texto);
    const url = c.url || (texto.match(/https?:\/\/[^\s"'<>]+/) || [])[0];
    if (c.imagen) return r('separar', 'captura', false);
    if (url) return r('separar', 'articulo', pregunta && texto.replace(url, '').trim().length > 20);
    // una cita: un texto entre comillas con una firma («…» — Borges; Churchill dijo: «…»; «…», de Nietzsche) o una firma al final
    const citaComillas = /[«"“][^»"”]{12,}[»"”]/.test(texto);
    const firma = /[»"”]\s*[,.]?\s*(?:—|–|-|,)?\s*(?:de\s+)?[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(?:\s+(?:de\s+|del\s+)?[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+){0,3}/.test(texto) || /\b(dijo|decia|escribio|afirmo|segun)\b\s*:?\s*[«"“]/.test(t) || /(?:…|\.\.\.|\.)\s*[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(?:\s+(?:de\s+|del\s+)?[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+){1,3}\s*\.?(\s|$)/.test(texto) && /^[«"“]?[A-ZÁÉÍÓÚÑ¿¡]/.test(texto) && pal > 8 && /(?:…|\.\.\.)/.test(texto);
    const obraMarca = /\b(pelicula|peli|serie|novela|libro|documental|me ha recordado|me recuerda)\b/.test(t);
    if ((citaComillas && firma) || (firma && /(?:…|\.\.\.)/.test(texto) && !pregunta)) return r('separar', 'cita', pregunta || obraMarca);
    if (/^(apuntes|mis apuntes|notas de clase)\b[^:]*:\s*\S.{40,}/.test(t)) return r('separar', 'articulo', false, { modo: 'estudiar' });
    // lo que llega reenviado, lo que «dicen» y los comentarios vistos en redes se separan
    if (/(pasadlo|compartidlo|compartid|difundid|difundelo|avisad|reenviad|reenviado|que no lo quieren contar|ojo los que|⚠|‼|urgente:)/.test(t) || /[⚠‼]/.test(texto)) return r('separar', 'mensaje', false);
    if (/^(comentario|hilo viral|visto en|leido en|lei en|en (x|twitter|instagram|tiktok|facebook|whatsapp))\b/.test(t) || /\b(dicen que|me han dicho que|he oido que|he leido que|dice que|asegura que|afirma que)\b/.test(t) || /\b(dijo|dijeron|ha dicho|afirmo|aseguro|declaro|sostuvo)\b[^.?]{0,50}\bque\b/.test(t))
      return r('separar', /\b(dijo|dijeron|ha dicho|afirmo|aseguro|declaro|sostuvo)\b/.test(t) ? 'cita' : 'comentario', pregunta);
    // una frase entre comillas y una pregunta sobre ella («¿de dónde es?»): se comprueba la cita, con interruptor
    if (citaComillas && pregunta && /[«"“]([^»"”]+\s){5,}/.test(texto)) return r('separar', 'cita', true);
    if (citaComillas && pal > 6 && !pregunta) return r('separar', 'cita', true); // unas comillas sin firma: probablemente una cita, con interruptor
    if (pregunta) {
      const tipo = estudio || /\b(me|mi|mis|tengo|puedo|debo|necesito)\b/.test(t) || /(obligatori|me afecta|me queda|me corresponde)/.test(t) ? 'duda' : 'pregunta';
      return r('desgranar', tipo, false);
    }
    // un fichaje o un rumor: se comprueba
    if (/\b(fichaje|ficha por|fichara|cedido|cedida|cesion|recompra|recomprar|clausula|traspaso|vuelve al|volvera al|renueva|renovara|se marcha al|deja el)\b/.test(t) && pal >= 4) return r('separar', 'fichaje', false);
    // un partido: «Real Madrid 1–2 Alavés», «Real Madrid - Atlético», un derbi o una jornada
    if (/^[A-ZÁÉÍÓÚÑ][\wÁÉÍÓÚáéíóúñ.' ]{1,40}\s+(\d+\s*[-–]\s*\d+|[-–]|vs\.?|contra)\s+[A-ZÁÉÍÓÚÑ]/.test(texto) || /\b(derbi|derby|jornada \d+|clasico|final de (la )?copa)\b/.test(t)) return r('desgranar', 'partido', false);
    // un plan: fechas con palabras de plan, un viaje
    if (/\b(viaje|viajar|planes|plan de|plan para|escapada|vacaciones|itinerario|ruta por|que hacer en|fin de semana en|puente en)\b/.test(t) || (fechas && /\b(navidad|con ninos|en familia|visitar|ver)\b/.test(t))) return r('desgranar', 'plan', false);
    // estudiar: un tema, un temario, un examen
    if (estudio) return r('desgranar', /\b(no (entiendo|distingo|se)|diferencia entre|duda)\b/.test(t) ? 'duda' : 'tema', false);
    // una obra que has visto o leído
    if (/\b(pelicula|peli|serie|novela|documental|anoche vi|he visto|he leido|estoy leyendo|estoy viendo)\b/.test(t)) return r('desgranar', /\b(me dejo pensando|creo que|pienso)\b/.test(t) ? 'idea' : 'obra', false);
    // una idea propia
    if (/^(creo que|pienso que|me pregunto|se me ocurre|quiero|me gustaria|abrir|montar|crear|hacer)\b/.test(t)) return r('desgranar', 'idea', false);
    // una frase con verbo: si valora, exagera o comenta, se separa; si es un dato escueto, se desgrana con interruptor
    if (VERBO.test(t) && pal >= 4) {
      if (VALORA.test(t) || /^(esto|eso|aquello)\b/.test(t) || (pal > 9 && / y /.test(t))) return r('separar', /^(esto|eso|aquello)\b/.test(t) || /\bes como\b/.test(t) ? 'comentario' : 'titular', false);
      if (pal > 25) return r('separar', 'articulo', false);
      return r('desgranar', 'tema', true);
    }
    if (pal > 25) return r('separar', 'articulo', true);
    return r('desgranar', 'tema', false); // un nombre, un título, un tema: «El café», «Bizancio»
  }

  // ---------- un proyecto vacío ----------
  function nuevoProyecto(o) {
    o = o || {}; const ahora = Date.now(), cuando = new Date(ahora).toISOString();
    return { id: o.id || 'p' + ahora.toString(36) + Math.random().toString(36).slice(2, 6), titulo: limpia(o.titulo), creado: cuando, actualizado: cuando, mod: ahora, nucleo: 2, modo: o.modo === 'estudiar' ? 'estudiar' : 'informarme', para: S.fechaOK(o.para).length === 10 ? o.para : '', cerrado: false, forma: o.forma || '', n: 0, entradas: [], hechos: [], voces: [], paja: [], relaciones: [], hilos: [], piezas: [], notas: [], obras: [] };
  }
  const maxId = (l, letra) => lista(l).reduce((m, x) => Math.max(m, +(String(x && x.id || '').match(new RegExp('^' + letra + '(\\d+)$')) || [0, 0])[1]), 0);
  const sello = p => { const ahora = Math.max(Date.now(), (p.mod || 0) + 1); p.mod = ahora; p.actualizado = new Date(ahora).toISOString(); return p; };
  const asegura = p => { ['entradas', 'hechos', 'voces', 'paja', 'relaciones', 'hilos', 'piezas', 'notas', 'obras'].forEach(k => { if (!Array.isArray(p[k])) p[k] = []; }); p.n = Math.max(+p.n || 0, maxId(p.hechos, 'H')); return p; };
  const TIPO_DE = t => { const x = sinAcentos(t); return TIPOS_SEPARAR.concat(TIPOS_DESGRANAR).find(k => x === k) || (/captura/.test(x) ? 'captura' : /titular/.test(x) ? 'titular' : /articulo|enlace/.test(x) ? 'articulo' : /mensaje|reenviado/.test(x) ? 'mensaje' : /publicacion|comentario/.test(x) ? 'comentario' : /cita/.test(x) ? 'cita' : /pregunta/.test(x) ? 'pregunta' : 'mensaje'); };

  // ---------- incorporar lo separado o desgranado al proyecto ----------
  async function incorporaEnProyecto(proyecto, sep, o) {
    o = o || {};
    if (!sep || sep.error) return { error: (sep && sep.error) || 'Nada que incorporar.' };
    const p = asegura(clona(proyecto || nuevoProyecto())), s = clona(sep);
    const cuando = (s.entrada && s.entrada.cuando) || new Date().toISOString();
    const origen = s.puerta === 'desgranar' || (!o.origen && !lista(s.afirmaciones).length && s.obra !== undefined) ? 'desgranar' : (o.origen || 'separar');
    s.puerta = s.puerta || (origen === 'desgranar' ? 'desgranar' : 'separar');
    s.entrada.tipo = s.entrada.tipo || TIPO_DE(s.tipo);
    lista(s.grano).forEach(h => { h.origen = h.origen || origen; if (h.fuentes && h.fuentes.length) h.comprobado = h.comprobado || cuando; });
    // al investigar (o.hilo) no hay entrada: los hechos apuntan al hilo
    const informe = await MEM.incorpora(p, s, { llama: o.llama, completa: !o.hilo, hilo: o.hilo, maxArbitrajes: o.maxArbitrajes });
    const aHecho = {}; lista(informe.mapa).forEach(m => { aHecho[m.grano] = m.hecho; });
    // la entrada guardada: cada afirmación apunta a su hecho
    const ent = o.hilo ? { id: '' } : p.entradas[p.entradas.length - 1];
    const idDe = afId => { const g = lista(s.grano).find(h => lista(h.de).includes(afId)); return g ? aHecho[g.id] || '' : ''; };
    lista(ent.afirmaciones).forEach(a => { a.hecho = idDe(a.id); });
    if (!o.hilo) ent.apunta = limpia(s.apunta); // «Apunta tu revisión»: lo que la IA vio que a la persona le sirve apuntar
    if (ent.premisa) ent.premisa = Object.assign({}, ent.premisa, { hecho: idDe(ent.premisa.id) });
    const de = o.hilo ? { hilo: o.hilo } : { entrada: ent.id };
    // voces, paja e hilos
    let nv = maxId(p.voces, 'V'), np = maxId(p.paja, 'P'), nl = maxId(p.hilos, 'L');
    // una voz sin nombre («el autor del mensaje», «Autor anónimo…») va sin firma: quien vacío (fase 4, arreglo 3)
    lista(s.dicho).forEach(d => { const dice = limpia(d.texto || d.dice), quien = S.quienDe(d.quien); if (dice && !p.voces.some(v => v.dice === dice && S.quienDe(v.quien) === quien)) p.voces.push(Object.assign({ id: 'V' + (++nv), quien, dice, sobre: o.desde && /^H/.test(o.desde) ? o.desde : '' }, de, { fuente: d.fuente || null })); });
    lista(s.paja).forEach(x => { if (p.modo === 'estudiar' && x.veredicto === 'dicho') return; p.paja.push(Object.assign({ id: 'P' + (++np), texto: x.texto, veredicto: x.veredicto, por: x.por || '' }, de)); }); // en estudio, lo dicho nunca es paja
    lista(s.hilos).forEach(q => { if (!p.hilos.some(h => S.parecido(h.pregunta, q) >= .7)) p.hilos.push({ id: 'L' + (++nl), pregunta: q, desde: o.desde || ent.id, estado: 'abierto', resultado: null }); });
    // las piezas: una por nombre; los hechos dicen de cuáles hablan
    let nz = maxId(p.piezas, 'Z');
    const clave = n => sinAcentos(n).replace(/[^a-z0-9ñ]+/g, ' ').trim();
    const piezaDe = n => p.piezas.find(z => clave(z.nombre) === clave(n) || clave(z.corto) === clave(n));
    lista(s.piezas).forEach(z => { if (!piezaDe(z.nombre)) p.piezas.push(Object.assign({ hechos: [], lugar: null, ahora: null, horario: null, origen: 'motor' }, z, { id: 'Z' + (++nz), hechos: [] })); });
    p.hechos.forEach(h => {
      if (!Array.isArray(h.piezas)) return;
      h.piezas = [...new Set(h.piezas.map(x => (p.piezas.some(z => z.id === x) ? x : (piezaDe(x) || (x && p.piezas[p.piezas.push({ id: 'Z' + (++nz), nombre: x, corto: x, tipo: 'concepto', hechos: [], lugar: null, ahora: null, horario: null, origen: 'motor' }) - 1]) || {}).id)).filter(Boolean))];
      h.piezas.forEach(id => { const z = p.piezas.find(x => x.id === id); if (z && !z.hechos.includes(h.id)) z.hechos.push(h.id); });
    });
    // la obra empezada, si aún no hay una de esa forma
    if (s.obra && !p.obras.some(x => x.forma === s.obra.forma)) { p.obras.push(Object.assign({}, s.obra, { id: 'O' + (maxId(p.obras, 'O') + 1) })); if (!p.forma) p.forma = s.obra.forma; }
    // las relaciones que la memoria deja dentro de cada hecho pasan al proyecto
    moverRelaciones(p);
    if (!p.titulo) p.titulo = tituloDe(s);
    if (o.modo && !proyecto) p.modo = o.modo;
    return { proyecto: sello(p), informe: Object.assign(informe, { entrada: ent.id, aHecho }) };
  }
  function moverRelaciones(p) {
    let nr = maxId(p.relaciones, 'R');
    const hay = (de, a, tipo) => p.relaciones.some(r => (r.de === de && r.a === a || (tipo === 'contradice' && r.de === a && r.a === de)) && r.tipo === tipo);
    p.hechos.forEach(h => {
      lista(h.relaciones).forEach(r => {
        const tipo = r.tipo === 'actualiza' ? 'actualiza' : r.tipo === 'contradice' ? 'contradice' : null;
        if (!tipo || !p.hechos.some(x => x.id === r.con) || hay(h.id, r.con, tipo)) return;
        p.relaciones.push({ id: 'R' + (++nr), de: h.id, a: r.con, tipo, porque: tipo === 'actualiza' ? 'Es el mismo dato, más nuevo.' : 'Hablan de lo mismo y no pueden ser verdad a la vez.', sostiene: 'fuente', fuentes: lista(h.fuentes).slice(0, 2) });
      });
      delete h.relaciones;
    });
  }
  const tituloDe = s => { if (limpia(s.titulo)) return limpia(s.titulo).slice(0, 80); const g = lista(s.grano).find(h => h.corto && h.de && h.de.length) || lista(s.grano).find(h => h.corto); if (g) return g.corto; const t = limpia(s.de_que_va || s.original).split(/[.:;]/)[0]; return t.split(' ').slice(0, 8).join(' '); };

  // ---------- empezar ----------
  async function empezar(proyecto, comienzo, o) {
    o = o || {}; comienzo = comienzo || {};
    const rec = reconoce(comienzo, o), puerta = o.puerta === 'separar' || o.puerta === 'desgranar' ? o.puerta : rec.puerta;
    const modo = o.modo || (proyecto && proyecto.modo) || rec.modo;
    // la clave lleva el modelo: «Míralo a fondo» con Sonnet no recibe lo que contestó Haiku
    const huella = S.huellaEntrada(comienzo), clave = huella + '|' + puerta + (modo === 'estudiar' ? '|estudiar' : '') + '|' + (o.modelo || MODELO);
    let sep = o.cache && o.cache.get ? await o.cache.get(clave) : null;
    const entradaBase = { texto: comienzo.texto || comienzo.url || '', url: comienzo.url, imagen: comienzo.imagen, de: comienzo.de, huella, tipo: rec.tipo, fechas: rec.fechas || undefined };
    if (sep) {
      sep = clona(sep);
      sep.entrada = Object.assign({}, sep.entrada, { id: 'e' + Math.random().toString(36).slice(2, 9), cuando: new Date().toISOString() });
      sep.coste = Object.assign({}, sep.coste, { segundos: 0, llamadas: 0, busquedas: 0, usd: 0, cache: true });
    } else {
      if (!o.llama) return { error: 'sin IA', puerta, duda: rec.duda, tipo: rec.tipo };
      const oo = Object.assign({}, o, { modelo: o.modelo || MODELO, busquedas: o.busquedas || BUSQUEDAS, modo });
      sep = puerta === 'separar' ? await S.separar(entradaBase, oo) : await D.desgranar(entradaBase, oo);
      if (sep && sep.error) return Object.assign({ puerta, duda: rec.duda }, sep);
      // el intermediario deja 4 lecturas por operación; si separar ya leyó el enlace, quedan 3. La consulta fija y la verificación las comparten
      const V = VER(), ov = Object.assign({}, o, V && comienzo.url && !comienzo.imagen && o.maxLecturas == null ? { maxLecturas: V.MAX_LECTURAS - 1 } : {});
      const texto = limpia(comienzo.texto) || limpia(sep.original);
      // las cifras de una serie oficial salen de su consulta fija, la misma para todos ese día (11c): la neutralidad de los gemelos
      const F = FIJ(); if (F) { await F.fija(sep, texto, ov); if (sep.fijas_coste && sep.coste) { sep.coste.llamadas += sep.fijas_coste.llamadas; sep.coste.usd = Math.round((sep.coste.usd + sep.fijas_coste.usd) * 1e4) / 1e4; } }
      // cada cifra que saldría confirmada, y el dato bueno, se comprueba en su fuente (contrato § 2.2); sin o.lee queda «por comprobar»
      if (V) sep.verificacion = await V.verificaSeparacion(sep, ov);
      // lo deportivo que cambia (resultados, plantillas, horarios) con una sola fuente y sin verificar no puede ser el dato bueno (11c)
      await provisionales(sep, texto, rec.tipo, ov);
      sep.puerta = puerta; sep.entrada.tipo = puerta === 'separar' ? (TIPOS_SEPARAR.includes(rec.tipo) ? rec.tipo : TIPO_DE(sep.tipo)) : (TIPOS_DESGRANAR.includes(rec.tipo) ? rec.tipo : 'tema');
      if (o.cache && o.cache.put) await o.cache.put(clave, clona(sep));
    }
    sep.puerta = puerta;
    const base = proyecto ? proyecto : nuevoProyecto({ modo, forma: '' });
    const r = await incorporaEnProyecto(base, sep, { llama: o.llama, modo, maxArbitrajes: o.maxArbitrajes });
    if (r.error) return Object.assign({ puerta, duda: rec.duda }, r);
    const entrada = r.proyecto.entradas.find(e => e.id === r.informe.entrada);
    const O = op();
    const opciones = O ? O.opciones(r.proyecto, { hoy: o.hoy, otros: o.otros, modelo: o.modelo || MODELO }) : [];
    return { proyecto: r.proyecto, puerta, duda: rec.duda, tipo: entrada.tipo, entrada, informe: r.informe, opciones, coste: sep.coste, fijas: sep.fijas || [], descartados: sep.descartados || [], verificacion: sep.verificacion || null };
  }

  // ---------- lo provisional: lo deportivo que cambia, con una sola fuente y sin verificar ----------
  // Se intenta leer en su fuente (con las lecturas que queden); si no se ve, queda «provisional»: en la nota, por comprobar; y, si es el dato
  // bueno o un dato del partido, sin día de pendiente (no salen opciones como «Se juega el partido, el 6 de diciembre» de una sola fuente).
  async function provisionales(sep, texto, tipo, o) {
    const EN = ENT(), V = VER(); if (!EN || !sep || !Array.isArray(sep.grano)) return;
    const ctx = EN.contexto(texto, tipo, o.hoy); if (!ctx.deporte) return;
    const dudosos = sep.grano.filter(h => EN.provisional(h, ctx));
    if (dudosos.length && V) await V.verificaHechos(dudosos, o, new Set(dudosos.map(h => h.id)));
    // sin día de pendiente si es el dato bueno (lo que corrige una afirmación) o si se presenta como dato del partido
    sep.grano.forEach(h => { if (!EN.provisional(h, ctx)) return void delete h.provisional; h.provisional = true; if (ctx.partido || lista(h.de).length || h.corrige) { h.vence = ''; h.pendiente = ''; } });
  }

  // ---------- la nota del corrector: sale del estado de los hechos, nunca por su cuenta ----------
  // Fase 4 (apartado C de la revisión de marca): frases de corrector, no de ficha. Del ejemplo del euríbor:
  //   «Dos cifras no son así y el resto es opinión. El euríbor cerró noviembre de 2026 en el 3,314 % (Banco de España, confirmado), no en el 4 %.
  //    Para una hipoteca de 150.000 € a 25 años, la cuota sube entre 89 y 103 euros al mes, no 300 €; eso lo da una sola fuente.»
  // Lo que se dice de cada dato cuadra con su estado y con su recuento de fuentes (arreglo 3): nunca «una sola fuente» si tiene dos.
  // Nunca «confirmado» sin haber visto la cifra en su fuente (verificada: true): si no, «por comprobar».
  function estadoNota(h) {
    const e = S.estadoNorm(h.estado), r = S.recuento(h.fuentes);
    if (e === 'superado') return { marca: '', cola: 'ya lo ha superado un dato más nuevo' };
    if (e === 'en disputa') return { marca: '', cola: 'está en disputa: las fuentes no coinciden' };
    if (h.verificada === false) return { marca: '', cola: 'está por comprobar: no aparece en sus fuentes' };
    if (h.provisional && e !== 'confirmado' && h.verificada !== true) return { marca: '', cola: 'está por comprobar: cambia a menudo y no hay dos fuentes' };
    if (e === 'confirmado') return { marca: h.verificada === true ? 'confirmado' : 'por comprobar', cola: '' };
    if (e === 'fuentes menores') return { marca: '', cola: 'eso solo lo dan fuentes menores' };
    // sin confirmar: lo que se dice sale del recuento
    return { marca: '', cola: !r.n ? 'eso no lo respalda ninguna fuente' : r.n === 1 ? 'eso lo da una sola fuente' : r.medios === 1 ? 'eso lo da un solo medio' : r.buenas === 1 ? 'eso solo lo respalda una fuente de referencia' : 'eso solo lo da una fuente menor' };
  }
  const fraseDe = h => { const x = estadoNota(h); return x.cola || x.marca; };
  const numES = n => String(n).replace('.', ',');
  const cifraES = c => c ? numES(c.valor) + (c.hasta != null ? '–' + numES(c.hasta) : '') + (c.unidad ? (c.unidad === '%' ? ' %' : ' ' + c.unidad) : '') : '';
  const NUM = ['', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho'];
  const num = n => NUM[n] || String(n);
  // al juntar las partes de la nota, de la segunda en adelante van en minúscula; las siglas (INE, BCE) y los nombres propios se respetan:
  // solo se baja la primera palabra si es una palabra común de las que empiezan las partes
  const COMUNES = /^(una?|unos|unas|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|que|sin|cifras?|afirmaci[oó]n|afirmaciones|opini[oó]n|opiniones|petici[oó]n|peticiones|el|la|los|las|lo|y|ninguna?|todas?|varias?|algunas?)$/i;
  const aMinuscula = t => { const m = /^([A-ZÁÉÍÓÚÑ])([a-záéíóúñü]*)(?=[^A-Za-zÁÉÍÓÚÑáéíóúñü]|$)/.exec(t || ''); return m && COMUNES.test(m[1] + m[2]) ? m[1].toLowerCase() + t.slice(1) : t; };
  const junta = partes => { const ps = partes.map((x, i) => i ? aMinuscula(x) : x); return ps.length > 1 ? ps.slice(0, -1).join(', ') + ' y ' + ps[ps.length - 1] : (ps[0] || ''); };
  const mayus = t => t.charAt(0).toUpperCase() + t.slice(1);
  // quién lo da, para el paréntesis: el organismo de su serie, la fuente oficial o hasta dos medios de referencia
  const sinParentesis = t => limpia(String(t || '').replace(/\s*\([^)]*\)/g, ''));
  function quienDa(h) {
    const x = SER(), s = x && h.cifra && (x.POR_ID.get(h.serie) || x.deHecho(h)); if (s) return s.organismo;
    const fs = lista(h.fuentes).filter(f => f && f.url), of = fs.find(f => f.tipo === 'oficial'); if (of) return sinParentesis(of.medio) || S.medioDe(of.url);
    return [...new Map(fs.filter(f => f.tipo === 'referencia').map(f => [S.dominioDe(f.url), sinParentesis(f.medio) || S.medioDe(f.url)])).values()].slice(0, 2).join(' y ');
  }
  // el hecho dicho como frase: sin la atribución («, según…», «publicado por…»), que va entre paréntesis, y con «3,314 %» a la española
  const fraseHecho = h => limpia(h.enunciado).split(/;\s/)[0].replace(/,?\s+(seg[uú]n|de acuerdo con|publicad[oa]s?(?: oficialmente)? por)\b.*$/i, '').replace(/[.:]+$/, '').replace(/(\d)%/g, '$1 %') || limpia(h.corto);
  // la cifra que llegó mal, con su unidad («4 %», «300 €»), si es de la misma clase que la buena; y su preposición («no en el 4 %»)
  const UNI = /^\s*(%|por ciento|€|euros?|puntos(?: básicos)?|pb)/i;
  const claseUni = u => { const t = sinAcentos(u || ''); return /^(%|por ciento)/.test(t) ? '%' : /^(€|eur)/.test(t) ? '€' : /^(puntos|pb)/.test(t) ? 'pb' : t ? 'otra' : ''; };
  function loQueLlego(a, h, frase) {
    if (!h.cifra || !a || !a.texto) return '';
    const buenas = [h.cifra.valor, h.cifra.hasta].filter(v => typeof v === 'number'), cu = claseUni(h.cifra.unidad);
    const rx = /\d+(?:[.,]\d+)*/g; let m;
    while ((m = rx.exec(a.texto))) {
      const v = S.numero(m[0]); if (v === null || buenas.some(b => Math.abs(b - v) < 1e-9) || (Number.isInteger(v) && v >= 1900 && v <= 2100)) continue;
      const u = UNI.exec(a.texto.slice(m.index + m[0].length)), cl = claseUni(u && u[1]);
      if (cu && cu !== 'otra' && cl !== cu) continue;
      const dato = numES(v) + (cl === '%' ? ' %' : cl === '€' ? ' €' : cl === 'pb' ? ' puntos' : '');
      const i = frase.search(new RegExp('(^|\\D)' + numES(h.cifra.valor).replace(/[.,]/g, '[.,]') + '(\\D|$)'));
      const prep = i >= 0 ? (/(?:^|\s)((?:en|a|de|hasta|desde|sobre) (?:el|la|los|las|un|una|unos)|al|del|un|una|unos|el|los)\s+$/i.exec(frase.slice(0, i + 1)) || [])[1] : '';
      return 'no ' + (prep ? prep.toLowerCase() + ' ' : '') + dato;
    }
    return '';
  }
  // el dato bueno de una corrección, en una frase: «<el hecho> (<quién>, confirmado), no <lo que llegó>; <lo que falta>.»
  function fraseDato(h, a, papel) {
    const x = SER(), s = x && h.cifra && (x.POR_ID.get(h.serie) || x.deHecho(h)), frase = fraseHecho(h), en = estadoNota(h);
    const per = s ? x.periodoDe(s, h.fecha) : '', perDicho = per && sinAcentos(frase).includes(sinAcentos(per));
    const par = en.marca ? [perDicho ? '' : per, papel, quienDa(h), en.marca] : [perDicho ? '' : per, papel];
    const p = par.filter(Boolean), no = a && a.veredicto === 'no es así' ? loQueLlego(a, h, frase) : ''; // «a medias» no niega la cifra que llegó: no se dice «no X»
    return `${frase}${p.length ? ' (' + p.join(', ') + ')' : ''}${no ? ', ' + no : ''}${en.cola ? '; ' + en.cola : ''}.`;
  }
  function nota(proyecto, idEntrada) {
    const e = lista(proyecto && proyecto.entradas).find(x => x.id === idEntrada) || lista(proyecto && proyecto.entradas).slice(-1)[0];
    if (!e) return { texto: '', hechos: [] };
    const afs = lista(e.afirmaciones).concat(e.premisa ? [e.premisa] : []);
    const por = v => afs.filter(a => a.veredicto === v);
    const noEs = por('no es así'), aMedias = por('a medias'), dicho = por('dicho'), sinF = por('sin fuente'), esAsi = por('es así');
    const reenvio = sinF.filter(a => a.clase === 'relleno' || /pasad|compart|difund|reenv|avisad/i.test(a.texto));
    // el resumen: «Dos cifras no son así y el resto es opinión.»
    const partes = [];
    if (noEs.length) { const cif = noEs.every(a => /cifra|predicci[oó]n/.test(a.clase)); partes.push(noEs.length === 1 ? (cif ? 'una cifra no es así' : 'una afirmación no es así') : `${num(noEs.length)} ${cif ? 'cifras' : 'afirmaciones'} no son así`); }
    if (aMedias.length) partes.push(aMedias.length === 1 ? 'una es así a medias' : `${num(aMedias.length)} son así a medias`);
    if (esAsi.length) partes.push(esAsi.length === 1 ? 'una es así' : `${num(esAsi.length)} son así`);
    const sinF2 = sinF.length - reenvio.length; if (sinF2) partes.push(sinF2 === 1 ? 'una no tiene fuente' : `${num(sinF2)} no tienen fuente`);
    const op = dicho.length, re = reenvio.length;
    if (op || re) partes.push(partes.length ? 'el resto ' + (op && re ? 'es opinión o pide reenviarlo' : op ? 'es opinión' : 'pide reenviarlo') : op && re ? 'es opinión o pide reenviarlo' : op ? (op === 1 ? 'es una opinión' : 'todo es opinión') : 'solo pide reenviarlo');
    let texto = partes.length ? mayus(junta(partes)) + '.' : '';
    // el dato bueno: el hecho de cada corrección, con SU estado
    const hechos = [];
    // los datos de una serie con consulta fija que trajo esta entrada: el último publicado y el del periodo que cita la frase (11c)
    const deEsta = h => h.fija && h.estado !== 'superado' && lista(h.vistas).some(v => v.entrada === e.id);
    const fijos = lista(proyecto && proyecto.hechos).filter(deEsta);
    const conCitado = h => h.fija === 'ultimo' && fijos.some(x => x.fija === 'citado' && x.serie === h.serie);
    noEs.concat(aMedias).forEach(a => {
      const h = lista(proyecto.hechos).find(x => x.id === a.hecho); if (!h || hechos.some(x => x.id === h.id)) return;
      hechos.push({ id: h.id, estado: h.estado, verificada: h.verificada === undefined ? null : h.verificada });
      texto += ' ' + fraseDato(h, a, conCitado(h) ? 'el último publicado' : '');
    });
    // y, de la misma serie que un dato bueno, el otro periodo: cuál es cuál
    const series = new Set(hechos.map(x => (lista(proyecto.hechos).find(h => h.id === x.id) || {}).serie).filter(Boolean));
    const x = SER();
    fijos.filter(h => series.has(h.serie) && !hechos.some(y => y.id === h.id) && h.cifra).sort((a, b) => (a.fija === 'ultimo' ? -1 : 1) - (b.fija === 'ultimo' ? -1 : 1)).forEach(h => {
      const s = x && x.POR_ID.get(h.serie), per = s ? x.periodoDe(s, h.fecha) : h.fecha, org = s ? s.organismo : '', en = estadoNota(h);
      hechos.push({ id: h.id, estado: h.estado, verificada: h.verificada === undefined ? null : h.verificada });
      const par = (h.fija === 'ultimo' ? [per] : []).concat(en.marca ? [org, en.marca] : []).filter(Boolean), cola = en.cola ? '; ' + en.cola : '';
      texto += h.fija === 'ultimo' ? ` El último publicado es el ${cifraES(h.cifra)}${par.length ? ' (' + par.join(', ') + ')' : ''}${cola}.` : ` El ${/trimestre/.test(per) ? 'del' : 'de'} ${per} fue el ${cifraES(h.cifra)}${par.length ? ' (' + par.join(', ') + ')' : ''}${cola}.`;
    });
    return { texto: texto.trim(), hechos };
  }

  // ---------- lo guardado antes de la fase 4: estados, voces y preguntas al día ----------
  // «una fuente» pasa a «sin confirmar» (o a lo que digan sus fuentes); una voz sin nombre queda sin firma; cada hecho, con su pregunta si sale
  function alDia(p) {
    lista(p.hechos).forEach(h => {
      if (h.estado !== 'superado' && h.estado !== 'en disputa') h.estado = S.estadoHecho(h);
      if (h.pregunta === undefined) { const q = S.preguntaDe(h); if (q) h.pregunta = q; }
    });
    lista(p.voces).forEach(v => { v.quien = S.quienDe(v.quien); });
    return p;
  }
  // las voces de un proyecto, contadas bien: «2 voces con nombre», «2 opiniones sin firma», «1 voz con nombre y 2 opiniones sin firma»
  function cuentaVoces(p) {
    const vs = lista(p && p.voces).filter(v => v && v.dice), con = vs.filter(v => S.quienDe(v.quien)).length, sin = vs.length - con;
    const t = [con ? `${con} ${con === 1 ? 'voz con nombre' : 'voces con nombre'}` : '', sin ? `${sin} ${sin === 1 ? 'opinión sin firma' : 'opiniones sin firma'}` : ''].filter(Boolean);
    return { conNombre: con, sinFirma: sin, texto: t.join(' y ') };
  }

  // ---------- la migración al núcleo 2 (contrato § 7) ----------
  const TIPO_PIEZA = { jugador: 'persona publica', persona: 'persona publica', personaje: 'persona publica', lugar: 'lugar', sitio: 'lugar', ciudad: 'lugar', obra: 'obra', libro: 'obra', pelicula: 'obra', evento: 'evento', hito: 'evento', concepto: 'concepto', idea: 'concepto', organismo: 'organismo', equipo: 'equipo', club: 'equipo' };
  const FORMA_ESC = { mapa: 'mapa', plan: 'dias', campo: 'campo', museo: 'sala' };
  function aNucleo2(x) {
    if (Array.isArray(x)) return x.map(aNucleo2);
    if (x && Array.isArray(x.temas) && !x.hechos && !x.bloques && !x.esc) return x.temas.map(aNucleo2);
    if (!x || typeof x !== 'object') return nuevoProyecto();
    if (x.esc) return deEscenario(x);
    if (Array.isArray(x.bloques)) return deMesa(x);
    // núcleo 1 → 2 (o un 2 al que le falta algo)
    const p = asegura(clona(x));
    if (!Array.isArray(x.obras)) p.obras = lista(x.noticias).map((n, i) => Object.assign({ id: n.id || 'O' + (i + 1) }, n, { tipo: 'relato', forma: 'noticia' }));
    delete p.noticias;
    p.modo = p.modo === 'estudiar' ? 'estudiar' : 'informarme';
    ['para', 'forma'].forEach(k => { if (typeof p[k] !== 'string') p[k] = ''; });
    p.cerrado = !!p.cerrado; p.nucleo = 2;
    p.hechos.forEach(h => { if (!h.origen) h.origen = 'separar'; });
    alDia(p);
    moverRelaciones(p);
    return p;
  }
  function deMesa(t) {
    const ahora = new Date().toISOString();
    const p = nuevoProyecto({ id: 'mesa-' + t.id, titulo: t.titulo || 'Sin título', modo: t.modo === 'estudio' ? 'estudiar' : 'informarme' });
    Object.assign(p, { creado: t.creado || p.creado, actualizado: t.actualizado || p.actualizado, mod: t.mod || p.mod, de: { app: 'mesa', id: t.id } });
    const aId = {}; let nh = 0, nn = 0, nr = 0, nl = 0;
    lista(t.bloques).forEach(b => {
      const fs = S.fuentesOK(lista(b.fuentes).map(f => Array.isArray(f) ? { medio: f[0], url: f[1] } : { medio: f && (f.t || f.medio), url: f && (f.u || f.url) })).concat(S.fuentesOK(lista(b.puntos).filter(q => q && q.url).map(q => ({ medio: q.fuente, url: q.url }))));
      const enunciado = limpia(b.texto) ? limpia(b.texto).slice(0, 600) : limpia(b.titulo);
      if (fs.length && enunciado) {
        const fuentes = S.tipaFuentes(fs, enunciado);
        const h = { id: 'H' + (++nh), enunciado, corto: limpia(b.titulo).split(' ').slice(0, 6).join(' '), cifra: null, fecha: S.fechaOK(String(b.fecha || '').slice(0, 10)), lugar: null, estado: S.estadoFuentes(fuentes, enunciado), vence: '', cambia: false, comprobado: '', huella: S.huellaHecho(enunciado, null, ''), piezas: [], fuentes, vistas: [], origen: 'tuyo', desmiente: 0, also: false, creado: b.cuando || ahora, actualizado: b.cuando || ahora };
        p.hechos.push(h); aId[b.id] = h.id;
      } else if (enunciado) p.notas.push({ id: 'N' + (++nn), texto: [limpia(b.titulo), limpia(b.texto)].filter(Boolean).join(': '), sobre: '', cuando: b.cuando || ahora });
    });
    lista(t.bloques).forEach(b => lista(b.rel).forEach(r => {
      const de = aId[b.id], a = aId[r && r.con]; if (!de || !a || de === a) return;
      const tipo = RELACIONES.includes(sinAcentos(r.tipo)) ? sinAcentos(r.tipo) : 'amplia';
      if (!p.relaciones.some(x => x.de === de && x.a === a && x.tipo === tipo)) p.relaciones.push({ id: 'R' + (++nr), de, a, tipo, porque: limpia(r.porque).slice(0, 280), sostiene: 'tuya', fuentes: [] });
    }));
    lista(t.notas).forEach(n => { const tx = limpia(n && (n.txt || n.texto)); if (tx) p.notas.push({ id: 'N' + (++nn), texto: tx, sobre: '', cuando: ahora }); });
    lista(t.caminos).forEach(c => { const q = limpia(c && c.q); if (q) p.hilos.push({ id: 'L' + (++nl), pregunta: q, desde: '', estado: 'abierto', resultado: null }); });
    p.n = nh;
    return alDia(p);
  }
  function deEscenario(t) {
    const ahora = new Date().toISOString();
    const p = nuevoProyecto({ id: 'esc-' + t.id, titulo: t.titulo || 'Sin título' });
    Object.assign(p, { creado: t.creado || p.creado, mod: t.mod || p.mod, de: { app: 'escenarios', id: t.id } });
    let nz = 0, ns = 0;
    const sitios = [];
    const pieza = (e, origen) => {
      const nombre = limpia(e && (e.n || e.nombre)); if (!nombre) return null;
      const ya = p.piezas.find(z => z.nombre === nombre); if (ya) return ya;
      const lat = S.numero(e.lat), lon = S.numero(e.lon != null ? e.lon : e.lng);
      const z = { id: 'Z' + (++nz), nombre, corto: nombre.split(' ').slice(0, 6).join(' '), tipo: TIPO_PIEZA[sinAcentos(e.tipo)] || 'concepto', hechos: [], lugar: lat !== null && lon !== null && Math.abs(lat) <= 90 && Math.abs(lon) <= 180 ? { nombre, lat, lon } : null, ahora: null, horario: null, origen };
      p.piezas.push(z); return z;
    };
    lista(t.capas).forEach((c, i) => {
      if (limpia(c.q)) p.entradas.push({ id: 'e-' + (c.id || i + 1), cuando: ahora, de: 'escenarios', url: '', titulo: limpia(c.titulo), medio: '', tipo: 'pregunta', puerta: 'desgranar', original: limpia(c.q), lectura: '', de_que_va: limpia(c.resumen), estado: null, afirmaciones: [], premisa: null, huella: S.huellaEntrada({ texto: c.q }), coste: null });
      lista(c.elementos).forEach(e => { const z = pieza(e, 'motor'); if (!z) return; const x = S.numero(e.px != null ? e.px : e.x), y = S.numero(e.py != null ? e.py : e.y); sitios.push({ id: 'S' + (++ns), pieza: z.id, hecho: '', texto: z.nombre, x: x === null ? undefined : x, y: y === null ? undefined : y, dia: e.dia || undefined, tuyo: false }); });
    });
    lista(t.mios).forEach(e => { const z = pieza(e, 'tuyo'); if (z) sitios.push({ id: 'S' + (++ns), pieza: z.id, hecho: '', texto: z.nombre, tuyo: true }); });
    const forma = FORMA_ESC[t.escenario];
    if (forma === 'sala') p.obras.push({ id: 'O1', tipo: 'relato', forma: 'sala', titular: p.titulo, entradilla: '', seleccion: [], apartados: lista(t.capas).map(c => ({ titulo: limpia(c.titulo) || limpia(c.q), parrafos: [] })), nosabe: [], fuentes: [], creado: ahora, actualizado: ahora, comprobacion: null, publicada: null });
    else if (forma) p.obras.push({ id: 'O1', tipo: 'lamina', forma, titular: p.titulo, fondo: forma === 'mapa' ? { tipo: 'mapa', zona: null } : forma === 'dias' ? { tipo: 'dias', desde: '', hasta: '' } : { tipo: 'campo', equipo: '' }, sitios, creado: ahora, actualizado: ahora, comprobacion: null, publicada: null });
    p.forma = forma || '';
    return p;
  }

  const api = { reconoce, empezar, incorporaEnProyecto, nuevoProyecto, aNucleo2, alDia, cuentaVoces, nota, fraseDe, estadoNota, fechasDe, MODELO, BUSQUEDAS, TIPOS_SEPARAR, TIPOS_DESGRANAR, RELACIONES, _: { asegura, sello, maxId, moverRelaciones, clona, junta, aMinuscula } };
  if (nodo) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).empezar = api;
})(typeof window !== 'undefined' ? window : globalThis);
