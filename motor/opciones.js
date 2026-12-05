// and also · MOTOR · opciones: de 3 a 5 caminos propios de ESTE proyecto, calculados en código, sin IA (contrato § 3.4)
//   opciones(proyecto, o) → [Opcion]        o: { hoy, otros: [{ id, titulo, huellas }], modelo }
//   deForma(tipo, comienzo) → [Opcion]      el primer tiempo: una plantilla por tipo de comienzo, con sus propias palabras
//   valida(proyecto, opciones, o) → { ok, problemas }   las reglas del contrato, comprobadas
// Opcion { id, verbo, texto, hace, deja, vista, forma, gasta, usd, nombra, accion }
// Reglas (contrato § 3.4 y lo que ha rechazado el fundador: «preguntas metidas con calzador», «en una de vivienda me sale
// una pregunta de cómo colapsó la red»):
//   1. de 3 a 5;  2. al menos una deja una obra y al menos una no gasta;  3. «nombra» no está vacío y sus ids existen;
//   4. el texto no lleva cifras ni nombres propios que no estén en lo que nombra: las opciones no afirman nada;
//   5. vista, gasta y usd los pone el código;  6. dos proyectos distintos no reciben la misma lista.
//   Además: ninguna opción fuera de su asunto (su texto comparte palabras con lo que nombra, o es un verbo de construir más
//   el nombre de una pieza) y ninguna pregunta genérica de chat.
// Funciona en el navegador (window.andalsoMotor.opciones) y en Node (require).
(function (raiz) {
  const nodo = typeof module !== 'undefined' && module.exports;
  const S = nodo ? require('./separar.js') : raiz.andalsoMotor.separar;
  const V = () => (nodo ? require('./vistas.js') : (raiz.andalsoMotor || {}).vistas);
  const { limpia, sinAcentos } = S;
  const lista = x => (Array.isArray(x) ? x : []);
  // lo que cuesta cada cosa (USD por uso): separar, medido en el banco; investigar, estimado (contrato § 3)
  const USD = { separacion: { 'claude-haiku-5-5': 0.02, 'claude-sonnet-5-5': 0.088 }, hilo: { 'claude-haiku-5-5': 0.02, 'claude-sonnet-5-5': 0.07 } };
  const OPS = ['investigar', 'redactar', 'lamina', 'vista', 'nota', 'compartir', 'repasar', 'unir'];
  const DEJA = ['vista', 'obra', 'fecha', 'hecho', 'nota'];
  const GENERICAS = /\b(quieres|quieras|te gustaria|deseas|desea|saber mas|mas informacion|profundiz|explora|curiosidad|conectar con tu vida|algo mas|otra pregunta|en que (mas )?puedo|cuentame|hablemos|dime mas|que opinas|que te parece|reacciones|reflexiona|tu vida|lo que te ha)\b/;
  // palabras que no dicen de qué va nada: no cuentan para el asunto
  const HUECAS = new Set('hecho hechos proyecto tiempo cosa cosas tema temas dato datos parte partes forma caso casos informacion pregunta preguntas manera modo fecha fechas paso pasos lado ahora antes despues durante todo nada mucho poco otro otra'.split(' '));
  // primeras palabras y palabras con mayúscula que no son nombres propios
  const COMUNES = new Set('apunta monta reparte llena ordena ordenalo ponte pon ponlo une devuelve manda sigue junta escribe mira compara busca investiga comprueba confirma guarda espera tu tus lo la el los las de del que qué quien quién cuando cuándo como cómo donde dónde por porque cual cuál cuanto cuánto cuanta cuánta cuantos cuántos cuantas cuántas desde hasta entre con sin en a y o un una se su sus es son fue al ese esa esto eso este esta qu gobierno tiempo conexiones causa efecto mapa sala días dias once noticia apuntes respuesta corrección correccion lo que'.split(' '));
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const fechaLarga = f => { const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?/.exec(f || ''); return !m ? '' : m[3] ? `${+m[3]} de ${MESES[+m[2] - 1]}` : `${MESES[+m[2] - 1]} de ${m[1]}`; };
  const VACIAS_FIN = /\s+(el|la|los|las|de|del|en|que|y|a|al|con|por|su|sus|un|una|se|es|lo)$/i;
  const corto = h => { if (limpia(h && h.corto)) return limpia(h.corto); let t = limpia(h && h.enunciado).split(/[,;:(]/)[0].split(' ').slice(0, 6).join(' ').replace(/[.]$/, ''); while (VACIAS_FIN.test(t)) t = t.replace(VACIAS_FIN, ''); return t; };
  const hoyDe = o => S.hoyISO(o && o.hoy);
  const vivo = h => h && h.estado !== 'superado';

  // ---------- de qué habla cada id ----------
  function indice(p) {
    const ix = new Map();
    lista(p.hechos).forEach(h => ix.set(h.id, { clase: 'hecho', x: h, txt: [h.enunciado, h.corto, h.fecha, h.vence, h.lugar && h.lugar.nombre, h.cifra && [h.cifra.valor, h.cifra.hasta, h.cifra.unidad].join(' ')].filter(Boolean).join(' ') }));
    lista(p.piezas).forEach(z => ix.set(z.id, { clase: 'pieza', x: z, txt: [z.nombre, z.corto, z.lugar && z.lugar.nombre].filter(Boolean).join(' ') }));
    lista(p.hilos).forEach(l => ix.set(l.id, { clase: 'hilo', x: l, txt: l.pregunta }));
    lista(p.entradas).forEach(e => ix.set(e.id, { clase: 'entrada', x: e, txt: [e.original, e.titulo].filter(Boolean).join(' ') }));
    lista(p.obras).forEach(b => ix.set(b.id, { clase: 'obra', x: b, txt: [b.titular, p.titulo, lista(b.apartados).map(a => a.titulo).join(' '), b.fondo && [b.fondo.equipo, b.fondo.desde, b.fondo.hasta].join(' ')].filter(Boolean).join(' ') }));
    lista(p.voces).forEach(v => ix.set(v.id, { clase: 'voz', x: v, txt: [v.quien, v.dice].join(' ') }));
    lista(p.notas).forEach(n => ix.set(n.id, { clase: 'nota', x: n, txt: n.texto }));
    return ix;
  }
  const clave = w => sinAcentos(w).replace(/[^a-z0-9ñ]/g, '');
  const raizDe = w => { const k = clave(w); return k.length > 5 ? k.slice(0, 5) : k.replace(/(es|s)$/, ''); };
  // las palabras con contenido de un texto (incluidas siglas como BCE, IPC o INE)
  const contenido = s => new Set(String(s || '').split(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+/).filter(w => (w.length > 3 || /^[A-ZÁÉÍÓÚÑ]{2,5}$/.test(w)) && !HUECAS.has(clave(w)) && !COMUNES.has(clave(w)) && !/^\d+$/.test(w)).map(raizDe).filter(Boolean));
  // los nombres propios de un texto: palabras con mayúscula que no son de uso común, y lo que va entre comillas
  const propios = s => String(s || '').split(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+/).filter(w => /^[A-ZÁÉÍÓÚÑ]/.test(w) && w.length > 1 && !COMUNES.has(clave(w)) && !MESES.includes(clave(w)));

  // ---------- las reglas de una opción ----------
  function revisa(p, op, ix, permite) {
    const mal = [];
    if (!op.texto || limpia(op.texto).split(' ').length < 2) mal.push('texto vacío');
    if (!lista(op.nombra).length) mal.push('no nombra nada');
    lista(op.nombra).forEach(id => { if (!ix.has(id)) mal.push(`nombra ${id}, que no está en el proyecto`); });
    if (!op.accion || !OPS.includes(op.accion.op)) mal.push('acción desconocida');
    if (!DEJA.includes(op.deja)) mal.push('no dice qué deja');
    if (GENERICAS.test(sinAcentos(op.texto))) mal.push('pregunta genérica de chat');
    // lo que vale como apoyo: lo que nombra, salvo los hilos (una pregunta no se apoya en sí misma) y las voces
    const base = lista(op.nombra).map(id => ix.has(id) && !['hilo', 'voz'].includes(ix.get(id).clase) ? ix.get(id).txt : '').concat(lista(permite)).join(' ');
    // regla 4: ni cifras ni nombres propios que no estén en lo que nombra
    const nums = S.numerosDe(base);
    S.numerosDe(op.texto).forEach(n => { if (!nums.some(x => Math.abs(x - n) < 1e-9)) mal.push(`la cifra ${n} no está en lo que nombra`); });
    const enBase = new Set(base.split(/[^A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+/).map(clave));
    propios(op.texto).forEach(w => { if (!enBase.has(clave(w))) mal.push(`«${w}» no está en lo que nombra`); });
    // su asunto: comparte palabras con lo que nombra, o es construir con el nombre de una pieza u obra
    const comun = [...contenido(op.texto)].filter(w => contenido(base).has(w));
    const construye = op.deja === 'obra' && lista(op.nombra).some(id => ix.has(id) && ['pieza', 'obra', 'entrada'].includes(ix.get(id).clase));
    if (!comun.length && !construye) mal.push('fuera de su asunto');
    return mal;
  }
  // regla 5: vista, gasta y usd los pone el código
  function cierra(op, modelo) {
    const m = USD.hilo[modelo] != null ? modelo : 'claude-haiku-5-5';
    op.gasta = op.gasta === 'hilo' || op.gasta === 'separacion' ? op.gasta : 0;
    op.usd = op.gasta ? USD[op.gasta === 'hilo' ? 'hilo' : 'separacion'][m] : 0;
    op.vista = ['tiempo', 'red', 'causa', 'mapa'].includes(op.vista) ? op.vista : '';
    op.forma = op.forma || '';
    op.texto = limpia(op.texto).replace(/^¿|\?$/g, '').replace(/^./, c => c.toUpperCase());
    return op;
  }
  const vistaDe = q => { const t = sinAcentos(q); return /\b(cuando|desde cuando|en que ano|historia|evolucion|antes|despues)\b/.test(t) ? 'tiempo' : /\b(por que|causa|provoc|culpa|consecuencia)\b/.test(t) ? 'causa' : /\b(donde|lugar|mapa|ruta|por donde)\b/.test(t) ? 'mapa' : /\b(que tiene que ver|relacion|une|quien dice)\b/.test(t) ? 'red' : ''; };
  const cercanos = (p, texto, n) => lista(p.hechos).filter(vivo).map(h => ({ h, s: [...contenido(texto)].filter(w => contenido(h.enunciado + ' ' + (h.corto || '')).has(w)).length })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, n || 2).map(x => x.h.id);

  // ---------- los huecos de las vistas (de motor/vistas.js; si aún no tiene huecos(), los mismos tipos calculados aquí) ----------
  function huecosDe(p, o) {
    const v = V();
    if (v && typeof v.huecos === 'function') { try { return lista(v.huecos(p)); } catch (e) { } }
    if (!v) return [];
    const H = new Map(lista(p.hechos).map(h => [h.id, h])), out = [];
    const t = v.tiempo(p, { hoy: hoyDe(o) }), r = v.red(p), c = v.causa(p);
    lista(t.huecos).forEach(h => out.push({ tipo: 'hueco', desde: h.desde, hasta: h.hasta, dias: h.dias, pregunta: `¿Qué pasó entre «${corto(H.get(h.desde))}» y «${corto(H.get(h.hasta))}»?` }));
    lista(c.cadenas).slice(0, 1).forEach(k => { const a = H.get(k.hechos[0]); if (a) out.push({ tipo: 'antes', id: a.id, pregunta: `¿Qué provocó «${corto(a)}»?` }); });
    if (r.grupos > 1 && lista(p.relaciones).length) { const g = {}; r.nodos.forEach(n => { if (!n.superado && g[n.grupo] === undefined) g[n.grupo] = n.id; }); const ks = Object.values(g); if (ks.length > 1) out.push({ tipo: 'puente', de: ks[0], a: ks[1], pregunta: `¿Qué tiene que ver «${corto(H.get(ks[0]))}» con «${corto(H.get(ks[1]))}»?` }); }
    if (lista(p.relaciones).length) lista(r.sueltos).filter(id => vivo(H.get(id))).slice(0, 2).forEach(id => out.push({ tipo: 'suelto', id, pregunta: `¿Con qué tiene que ver «${corto(H.get(id))}»?` }));
    lista(t.sinFecha).slice(0, 1).forEach(id => out.push({ tipo: 'sin-fecha', id, pregunta: `¿Cuándo fue «${corto(H.get(id))}»?` }));
    return out;
  }
  const idsDeHueco = a => [a.id, a.de, a.a, a.desde, a.hasta].filter(Boolean);

  // ---------- las candidatas, por fuente y en el orden del contrato ----------
  function candidatas(p, o) {
    const hoy = hoyDe(o), out = [], vivos = lista(p.hechos).filter(vivo), H = new Map(lista(p.hechos).map(h => [h.id, h]));
    const pon = (fuente, op) => out.push(Object.assign({ fuente }, op));
    const entrada = lista(p.entradas).slice(-1)[0];
    // 1. lo que vence pronto
    vivos.filter(h => h.vence && h.vence >= hoy).sort((a, b) => a.vence.localeCompare(b.vence)).slice(0, 2).forEach(h =>
      pon('vence', { verbo: 'Espera', texto: `${fechaLarga(h.vence)}: ${corto(h)}`, hace: 'Guarda la fecha en tu diario. Ese día se mira solo este hecho.', deja: 'fecha', vista: 'tiempo', gasta: 0, nombra: [h.id], accion: { op: 'vista', vista: 'tiempo', id: h.id, vence: h.vence } }));
    // 2. lo que comparte con otros proyectos
    const mias = new Map(vivos.filter(h => h.huella).map(h => [h.huella, h]));
    lista(o.otros).filter(x => x && x.id !== p.id).forEach(x => { const h = lista(x.huellas).map(k => mias.get(k)).find(Boolean); if (h) pon('otros', { verbo: 'Une', texto: `Une con «${limpia(x.titulo)}»: ${corto(h)}`, hace: 'El mismo hecho está en los dos proyectos. Se dibuja en Conexiones, sin IA.', deja: 'vista', vista: 'red', gasta: 0, nombra: [h.id], permite: [x.titulo], accion: { op: 'unir', proyecto: x.id, hecho: h.id } }); });
    // 3. los hilos abiertos
    lista(p.hilos).filter(l => l.estado === 'abierto').forEach(l => {
      const desde = ix => (ix && (H.has(ix) || lista(p.entradas).some(e => e.id === ix)) ? [ix] : []);
      pon('hilo', { verbo: 'Investiga', texto: l.pregunta, hace: 'Busca en fuentes fiables y trae hechos nuevos, enganchados a lo que ya tienes.', deja: 'hecho', vista: vistaDe(l.pregunta), gasta: 'hilo', nombra: [l.id].concat(desde(l.desde), cercanos(p, l.pregunta, 2)), accion: { op: 'investigar', hilo: l.id } });
    });
    // 4. los huecos de las vistas
    // «¿Cuándo fue…?» solo tiene sentido si hay una línea del tiempo (dos hechos con fecha) y el hecho es algo que pasó o una cifra
    const nFechas = vivos.filter(h => h.fecha).length;
    huecosDe(p, o).forEach(a => {
      const ids = idsDeHueco(a).filter(id => H.has(id)); if (!ids.length) return;
      if (a.tipo === 'sin-fecha' && (nFechas < 2 || /\b(no|sin|nunca|ningun[oa]?)\b/i.test(S.sinAcentos(H.get(a.id).enunciado)))) return;
      const vista = { hueco: 'tiempo', 'sin-fecha': 'tiempo', antes: 'causa', despues: 'causa', eslabon: 'causa', encaja: 'causa', suelto: 'red', puente: 'red', 'sin-lugar': 'mapa', investigar: '' }[a.tipo] || '';
      pon('hueco', { verbo: 'Llena', texto: limpia(a.pregunta).replace(/^¿|\?$/g, ''), hace: 'Abre la vista con el hueco a la vista; llenarlo es investigar, y se pregunta antes.', deja: 'hecho', vista, gasta: 'hilo', nombra: ids, accion: { op: 'investigar', hueco: a } });
    });
    // 5. los huecos de la obra empezada, y construir
    lista(p.obras).forEach(b => {
      if (b.tipo === 'relato') {
        const vacio = lista(b.apartados).findIndex(a => !lista(a.parrafos).length);
        if (vacio >= 0) pon('obra', { verbo: 'Llena', texto: `Llena «${b.apartados[vacio].titulo}»`, hace: 'Busca hechos con fuente para ese apartado.', deja: 'hecho', vista: '', gasta: 'hilo', nombra: [b.id], accion: { op: 'investigar', hueco: { tipo: 'apartado', obra: b.id, apartado: vacio, pregunta: b.apartados[vacio].titulo } } });
        if (vivos.length) pon('construir', { verbo: 'Escribe', texto: `${b.forma === 'apuntes' ? 'Tus apuntes' : b.forma === 'sala' ? 'Tu sala' : 'Tu respuesta'}: ${limpia(b.titular || p.titulo)}`, hace: 'Escribes tú con tus hechos; la guarda comprueba cada cifra. El borrador con IA, solo si lo pides.', deja: 'obra', forma: b.forma, vista: '', gasta: 0, nombra: [b.id], accion: { op: 'redactar', obra: b.id, forma: b.forma, seleccion: vivos.map(h => h.id) } });
      } else if (b.tipo === 'lamina') {
        const f = b.fondo || {};
        const texto = b.forma === 'campo' ? `Monta tu once${f.equipo ? ' del ' + limpia(f.equipo).replace(/^(el|del)\s+/i, '') : ': ' + limpia(b.titular || p.titulo)}` : b.forma === 'dias' ? (f.desde && f.hasta ? `Monta los días, del ${fechaLarga(f.desde)} al ${fechaLarga(f.hasta)}` : `Monta los días: ${limpia(b.titular || p.titulo)}`) : `Tu mapa: ${limpia(b.titular || p.titulo)}`;
        pon('construir', { verbo: 'Monta', texto, hace: b.forma === 'campo' ? 'Pones tú los jugadores; and also te dice lo que sabe de cada uno, con fecha y fuente.' : 'Llevas cada pieza a su sitio; and also avisa si algo choca.', deja: 'obra', forma: b.forma, vista: b.forma === 'mapa' ? 'mapa' : '', gasta: 0, nombra: [b.id].concat(lista(p.piezas).slice(0, 3).map(z => z.id)), accion: { op: 'lamina', obra: b.id, forma: b.forma } });
      }
    });
    if (!lista(p.obras).length && vivos.length) {
      const conLugar = vivos.filter(h => h.lugar && h.lugar.nombre), lugares = [...new Set(conLugar.map(h => h.lugar.nombre))];
      const tipo = entrada && entrada.tipo;
      const forma = p.forma && p.forma !== 'noticia' ? p.forma : p.modo === 'estudiar' ? 'apuntes' : ['cita', 'obra'].includes(tipo) ? 'sala' : lugares.length >= 3 && conLugar.length * 2 >= vivos.length ? 'mapa' : 'noticia';
      const prin = vivos.find(h => lista(h.vistas).some(v => v.corrige)) || vivos[0];
      if (forma === 'mapa') pon('construir', { verbo: 'Monta', texto: `Tu mapa: ${lugares.slice(0, 2).join(' y ')}`, hace: 'Pones tú los sitios sobre el mapa.', deja: 'obra', forma: 'mapa', vista: 'mapa', gasta: 0, nombra: conLugar.slice(0, 2).map(h => h.id), accion: { op: 'lamina', forma: 'mapa' } });
      else pon('construir', { verbo: 'Escribe', texto: `Tu ${forma === 'apuntes' ? 'resumen' : forma === 'sala' ? 'sala' : 'noticia'}: ${corto(prin)}`, hace: 'Eliges los hechos y escribes; la guarda comprueba cada cifra. El borrador con IA, solo si lo pides.', deja: 'obra', forma: ['apuntes', 'sala'].includes(forma) ? forma : 'noticia', vista: '', gasta: 0, nombra: [prin.id], accion: { op: 'redactar', forma: ['apuntes', 'sala'].includes(forma) ? forma : 'noticia', seleccion: vivos.map(h => h.id) } });
    }
    // 6. repasar y seguir: las vistas con lo que ya hay (gratis)
    const conFecha = vivos.filter(h => /^\d{4}/.test(h.fecha || '')).sort((a, b) => a.fecha.localeCompare(b.fecha));
    if (p.modo === 'estudiar' && vivos.length >= 3) pon('repasar', { verbo: 'Repasa', texto: `Ponte a prueba: ${corto(vivos[0])}, ${corto(vivos[1])}…`, hace: 'Preguntas sacadas de tus hechos, sin IA. Las que falles vuelven en el repaso.', deja: 'vista', vista: '', gasta: 0, nombra: vivos.slice(0, 6).map(h => h.id), accion: { op: 'repasar', hechos: vivos.map(h => h.id) } });
    if (conFecha.length >= 2) pon('seguir', { verbo: 'Ordena', texto: `De ${corto(conFecha[0])} a ${corto(conFecha[conFecha.length - 1])}, en el tiempo`, hace: 'Abre Tiempo con lo que ya tienes, y los huecos a la vista.', deja: 'vista', vista: 'tiempo', gasta: 0, nombra: [conFecha[0].id, conFecha[conFecha.length - 1].id], accion: { op: 'vista', vista: 'tiempo' } });
    const v = V(), cad = v ? lista(v.causa(p).cadenas)[0] : null;
    if (cad && cad.hechos.length >= 3) pon('seguir', { verbo: 'Mira', texto: `De ${corto(H.get(cad.hechos[0]))} a ${corto(H.get(cad.hechos[cad.hechos.length - 1]))}, paso a paso`, hace: 'La cadena de causa y efecto que ya tienes.', deja: 'vista', vista: 'causa', gasta: 0, nombra: [cad.hechos[0], cad.hechos[cad.hechos.length - 1]], accion: { op: 'vista', vista: 'causa' } });
    const conLugar = vivos.filter(h => h.lugar && h.lugar.nombre), lugares = [...new Set(conLugar.map(h => h.lugar.nombre))];
    if (lugares.length >= 2) pon('seguir', { verbo: 'Mira', texto: `Dónde pasa: ${lugares.slice(0, 2).join(' y ')}`, hace: 'Abre el Mapa con los sitios que ya tienes.', deja: 'vista', vista: 'mapa', gasta: 0, nombra: [conLugar[0].id, conLugar.find(h => h.lugar.nombre === lugares[1]).id], accion: { op: 'vista', vista: 'mapa' } });
    const corregidos = vivos.filter(h => lista(h.vistas).some(x => x.corrige));
    if (entrada && entrada.puerta !== 'desgranar' && corregidos.length) pon('seguir', { verbo: 'Devuelve', texto: `Devuelve la corrección: ${corto(corregidos[0])}`, hace: 'Lo que te llegó, con las marcas del corrector y el dato bueno encima, listo para mandar.', deja: 'vista', vista: '', gasta: 0, nombra: [entrada.id, corregidos[0].id], accion: { op: 'compartir', entrada: entrada.id } });
    const voces = lista(p.voces).filter(x => x.quien && !/sin firma|anonim|autor del mensaje|el mensaje/i.test(x.quien));
    if (voces.length >= 2) pon('seguir', { verbo: 'Mira', texto: `Quién dice qué: ${voces.slice(0, 2).map(x => x.quien.split(/[,(]/)[0].trim()).join(' y ')}`, hace: 'Las voces con nombre, apartadas de los hechos.', deja: 'vista', vista: '', gasta: 0, nombra: voces.slice(0, 2).map(x => x.id), accion: { op: 'vista', vista: '', voces: voces.map(x => x.id) } });
    if (vivos.length) pon('nota', { verbo: 'Apunta', texto: `Apunta lo tuyo sobre ${corto(vivos[0])}`, hace: 'Una nota tuya, en verde. Sin IA.', deja: 'nota', vista: '', gasta: 0, nombra: [vivos[0].id], accion: { op: 'nota', sobre: vivos[0].id } });
    return out;
  }

  function opciones(p, o) {
    o = o || {}; p = p || {};
    const ix = indice(p), modelo = o.modelo || 'claude-haiku-5-5';
    const buenas = [], vistas = new Set();
    for (const c of candidatas(p, o)) {
      cierra(c, modelo);
      if (revisa(p, c, ix, c.permite).length) continue;
      const k = c.accion.op + ':' + JSON.stringify(c.accion.hilo || c.accion.hueco || c.accion.obra || c.accion.id || c.accion.vista || c.accion.proyecto || c.accion.sobre || '');
      if (vistas.has(k) || buenas.some(b => S.parecido(b.texto, c.texto) >= .7)) continue;
      if (c.fuente === 'hilo' && buenas.some(b => b.fuente === 'vence' && c.nombra.includes(b.nombra[0]))) continue; // ya está la fecha de ese hecho
      vistas.add(k); buenas.push(c);
    }
    // de 3 a 5: una de cada fuente primero (en el orden del contrato), sin más de dos hilos; luego, lo que quede
    const cupo = { vence: 1, otros: 1, hilo: 2, hueco: 1, obra: 1, construir: 1, repasar: 1, seguir: 2, nota: 1 };
    const elegidas = [], usa = {};
    const toma = c => { elegidas.push(c); usa[c.fuente] = (usa[c.fuente] || 0) + 1; };
    const orden = ['vence', 'otros', 'construir', 'hilo', 'obra', 'hueco', 'repasar', 'seguir', 'hilo', 'seguir', 'nota'];
    for (const f of orden) { if (elegidas.length >= 5) break; const c = buenas.find(b => b.fuente === f && !elegidas.includes(b) && (usa[f] || 0) < cupo[f]); if (c) toma(c); }
    for (const c of buenas) { if (elegidas.length >= 3) break; if (!elegidas.includes(c)) toma(c); }
    // al menos una construye y al menos una no gasta
    if (!elegidas.some(c => c.deja === 'obra')) { const c = buenas.find(b => b.deja === 'obra'); if (c) { if (elegidas.length >= 5) elegidas.pop(); elegidas.push(c); } }
    if (!elegidas.some(c => !c.gasta)) { const c = buenas.find(b => !b.gasta && !elegidas.includes(b)); if (c) { if (elegidas.length >= 5) elegidas.splice(elegidas.findIndex(x => x.deja !== 'obra'), 1); elegidas.push(c); } }
    const fin = elegidas.slice(0, 5);
    // sin bastantes (un desgranado sin hechos todavía): las de forma, que nombran la entrada
    if (fin.length < 3) { const e = lista(p.entradas).slice(-1)[0]; if (e) deForma(e.tipo, { texto: e.original, id: e.id }).forEach(c => { if (fin.length < 3 && !fin.some(x => x.texto === c.texto || (c.accion.op === 'redactar' && x.accion.op === 'redactar')) && !revisa(p, c, ix).length) fin.push(c); }); }
    return fin.map((c, i) => { const r = Object.assign({ id: 'o' + (i + 1) }, c); delete r.fuente; delete r.permite; return r; });
  }

  // ---------- el primer tiempo: plantilla por tipo, sin IA ----------
  function deForma(tipo, comienzo) {
    comienzo = typeof comienzo === 'string' ? { texto: comienzo } : (comienzo || {});
    const t = limpia(comienzo.texto), id = comienzo.id || 'entrada';
    const asunto = t.split('\n')[0].replace(/^(tema \d+\s*[:.]\s*)/i, '').replace(/[«»"“”¿?¡!⚠️]/g, '').split(/[.:;]/)[0].split(' ').filter(Boolean).slice(0, 6).join(' ');
    const equipo = (/^([A-ZÁÉÍÓÚÑ][\wÁÉÍÓÚáéíóúñ. ]+?)\s+(\d+\s*[-–]\s*\d+|[-–]|vs\.?|contra)\s/.exec(t) || [])[1];
    const O = (verbo, texto, deja, extra) => cierra(Object.assign({ verbo, texto, hace: '', deja, vista: '', forma: '', gasta: 0, nombra: [id], accion: { op: 'vista', vista: '' } }, extra), 'claude-haiku-5-5');
    const L = {
      plan: [O('Monta', `Monta los días: ${asunto}`, 'obra', { forma: 'dias', accion: { op: 'lamina', forma: 'dias' } }), O('Mira', `Los sitios de ${asunto}, en el mapa`, 'vista', { vista: 'mapa', accion: { op: 'vista', vista: 'mapa' } }), O('Confirma', `Lo que falta por confirmar de ${asunto}`, 'hecho', { gasta: 'hilo', accion: { op: 'investigar', pregunta: t } })],
      partido: [O('Monta', `Pon tu once${equipo ? ' del ' + equipo : ': ' + asunto}`, 'obra', { forma: 'campo', accion: { op: 'lamina', forma: 'campo' } }), O('Ordena', `${asunto}, en el tiempo`, 'vista', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } }), O('Investiga', `Lo que se dice de ${asunto}`, 'hecho', { gasta: 'hilo', accion: { op: 'investigar', pregunta: t } })],
      fichaje: [O('Monta', `Ponlo en tu once: ${asunto}`, 'obra', { forma: 'campo', accion: { op: 'lamina', forma: 'campo' } }), O('Espera', `La fecha que lo decide: ${asunto}`, 'fecha', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } }), O('Ordena', `${asunto}, en el tiempo`, 'vista', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } })],
      cita: [O('Comprueba', `De quién es de verdad: ${asunto}`, 'hecho', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } }), O('Monta', `Monta la sala de ${asunto}`, 'obra', { forma: 'sala', accion: { op: 'redactar', forma: 'sala' } }), O('Devuelve', `Devuelve ${asunto} con su firma buena`, 'vista', { accion: { op: 'compartir', entrada: id } })],
      obra: [O('Monta', `Monta la sala de ${asunto}`, 'obra', { forma: 'sala', accion: { op: 'redactar', forma: 'sala' } }), O('Investiga', `La idea de debajo de ${asunto}`, 'hecho', { vista: 'red', gasta: 'hilo', accion: { op: 'investigar', pregunta: t } }), O('Mira', `Dónde pasa ${asunto}`, 'vista', { vista: 'mapa', accion: { op: 'vista', vista: 'mapa' } })],
      tema: [O('Escribe', `Tus apuntes de ${asunto}`, 'obra', { forma: 'apuntes', accion: { op: 'redactar', forma: 'apuntes' } }), O('Ordena', `${asunto}, en el tiempo`, 'vista', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } }), O('Mira', `Los sitios de ${asunto}, en el mapa`, 'vista', { vista: 'mapa', accion: { op: 'vista', vista: 'mapa' } })],
      pregunta: [O('Escribe', `Tu respuesta corta: ${asunto}`, 'obra', { forma: 'noticia', accion: { op: 'redactar', forma: 'noticia' } }), O('Comprueba', `Lo que da por hecho: ${asunto}`, 'hecho', { accion: { op: 'vista', vista: '' } }), O('Ordena', `${asunto}, en el tiempo`, 'vista', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } })],
      idea: [O('Escribe', `Tu argumento, con sus pruebas: ${asunto}`, 'obra', { forma: 'noticia', accion: { op: 'redactar', forma: 'noticia' } }), O('Investiga', `Qué tendría que ser verdad: ${asunto}`, 'hecho', { gasta: 'hilo', accion: { op: 'investigar', pregunta: t } }), O('Ordena', `${asunto}, en el tiempo`, 'vista', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } })],
      separar: [O('Devuelve', `Devuelve la corrección: ${asunto}`, 'vista', { accion: { op: 'compartir', entrada: id } }), O('Escribe', `Tu noticia: ${asunto}`, 'obra', { forma: 'noticia', accion: { op: 'redactar', forma: 'noticia' } }), O('Ordena', `${asunto}, en el tiempo`, 'vista', { vista: 'tiempo', accion: { op: 'vista', vista: 'tiempo' } })]
    };
    const k = L[tipo] ? tipo : tipo === 'duda' ? 'pregunta' : ['articulo', 'titular', 'mensaje', 'captura', 'comentario'].includes(tipo) ? 'separar' : 'tema';
    return L[k].map((c, i) => Object.assign({ id: 'f' + (i + 1) }, c));
  }

  // ---------- las reglas, para las pruebas y para quien quiera comprobar una lista ----------
  function valida(p, ops, o) {
    o = o || {}; const ix = indice(p || {}), problemas = [];
    const l = lista(ops);
    if (l.length < 3 || l.length > 5) problemas.push(`regla 1: ${l.length} opciones`);
    if (!l.some(x => x.deja === 'obra')) problemas.push('regla 2: ninguna deja una obra');
    if (!l.some(x => !x.gasta)) problemas.push('regla 2: todas gastan');
    l.forEach(x => revisa(p, x, ix, lista(o.otros).map(y => y.titulo)).forEach(m => problemas.push(`«${x.texto}»: ${m}`)));
    l.forEach(x => { const c = cierra(Object.assign({}, x), o.modelo); if (c.usd !== x.usd || c.vista !== x.vista) problemas.push(`regla 5: «${x.texto}» trae vista o coste que no son del código`); });
    return { ok: !problemas.length, problemas };
  }

  const api = { opciones, deForma, valida, USD, GENERICAS };
  if (nodo) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).opciones = api;
})(typeof window !== 'undefined' ? window : globalThis);
