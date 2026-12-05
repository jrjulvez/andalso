// and also · MOTOR · series: los indicadores oficiales que más llegan por WhatsApp, cada uno con su serie fija (contrato § 2.2)
// Si el texto habla de uno de ellos, el motor usa esa serie: su definición exacta, su periodo y su organismo, y comprueba la
// cifra en su página oficial. Así el mismo dato sale igual lo diga quien lo diga (los casos gemelos del banco).
//   SERIES: [{ id, nombre, sujeto, sube?, baja? (la frase de la tendencia, si la de siempre no vale), definicion, organismo, dominios, pagina, lee, sale, periodo, unidad, palabras }]
//   de(texto) → [serie]                 las series de las que habla un texto (sin IA, por sus palabras)
//   deHecho(hecho) → serie | null        la serie de un hecho: la que dice la IA si es válida y cuadra con el texto; si no, la del texto
//   instrucciones() → texto              el bloque que reciben separar y desgranar en sus instrucciones
//   periodoDe(serie, fecha) → texto      «noviembre de 2026», «tercer trimestre de 2026», «2027»
// Tercera vuelta (11c): cada serie lleva su consulta fija (consulta, segun, corto) y su calendario (retraso: [meses tras el último mes del periodo, día]).
//   clave(serie, fecha) → 'AAAA-MM' | 'AAAA-Tn' | 'AAAA' | 'AAAA-MM-DD';  compara(a, b);  fechaDe(serie, clave) → la fecha del hecho
//   esperado(serie, hoy) → el último periodo que su calendario da por publicado hoy;  citados(serie, texto, hoy, todos?) → los periodos anteriores que cita la frase (con todos, también el último y los no publicados aún)
//   enunciado(serie, cifra, clave) y cortoDe(serie, clave) → el hecho de la consulta fija, escrito siempre igual
// `lee: false`: la página oficial existe, pero la ruta /lee no saca texto de ella (se comprobó el 05-12-2026); no se gasta una lectura en ella.
// Sin dependencias. Funciona en el navegador (window.andalsoMotor.series) y en Node (require).
(function (raiz) {
  const SERIES = [
    { id: 'euribor', consulta: 'Banco de España euríbor a un año media mensual', segun: 'el Banco de España', corto: 'Euríbor', retraso: [1, 2], nombre: 'Euríbor a un año', sujeto: 'el euríbor',
      definicion: 'media mensual del euríbor a doce meses, el índice oficial de referencia de las hipotecas',
      organismo: 'Banco de España', dominios: ['bde.es'], pagina: 'https://www.bde.es/wbe/es/noticias-eventos/actualidad-banco-espana/notas-banco-espana/', lee: true,
      sale: 'el primer día hábil del mes siguiente, en una nota del Banco de España (después, en el BOE)', periodo: 'mes', unidad: '%',
      palabras: /eur[ií]bor/i },
    { id: 'ipc-adelantado', consulta: 'INE IPC indicador adelantado tasa anual', segun: 'el INE', corto: 'IPC adelantado', retraso: [1, 1], nombre: 'IPC adelantado', sujeto: 'el IPC',
      definicion: 'tasa de variación anual del índice de precios de consumo, indicador adelantado del mes',
      organismo: 'INE', dominios: ['ine.es'], pagina: 'https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176802&menu=ultiDatos&idp=1254735976607', lee: true,
      sale: 'el último o penúltimo día hábil del mismo mes', periodo: 'mes', unidad: '%',
      palabras: /\b(ipc|inflaci[oó]n|precios de consumo|subida de (los )?precios)\b/i, y: /adelantad|avance|flash|provisional/i },
    { id: 'ipc', consulta: 'INE IPC dato definitivo tasa de variación anual', segun: 'el INE', corto: 'IPC', retraso: [1, 16], hermana: 'ipc-adelantado', nombre: 'IPC definitivo', sujeto: 'el IPC',
      definicion: 'tasa de variación anual del índice de precios de consumo, dato definitivo del mes',
      organismo: 'INE', dominios: ['ine.es'], pagina: 'https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176802&menu=ultiDatos&idp=1254735976607', lee: true,
      sale: 'hacia la mitad del mes siguiente (el de noviembre de 2026, el 15 de diciembre)', periodo: 'mes', unidad: '%',
      palabras: /\b(ipc|inflaci[oó]n|precios de consumo|subida de (los )?precios)\b/i, no: /zona euro|eurozona|eurostat|ipca\b/i },
    { id: 'ipca-zona-euro', consulta: 'Eurostat euro area annual inflation HICP', segun: 'Eurostat', corto: 'Inflación zona euro', retraso: [1, 3], nombre: 'Inflación de la zona euro', sujeto: 'la inflación de la zona euro',
      definicion: 'tasa anual del índice armonizado de precios de consumo (IPCA) de la zona euro, la que mira el BCE',
      organismo: 'Eurostat', dominios: ['europa.eu'], pagina: 'https://ec.europa.eu/eurostat/web/hicp', lee: true,
      sale: 'avance a final de mes; dato definitivo hacia la mitad del mes siguiente', periodo: 'mes', unidad: '%',
      palabras: /(inflaci[oó]n|precios|ipca|hicp).{0,40}(zona euro|eurozona)|(zona euro|eurozona).{0,40}(inflaci[oó]n|precios)/i },
    { id: 'tipos-bce', consulta: 'BCE tipos de interés oficiales facilidad de depósito', segun: 'el BCE', corto: 'Tipos del BCE', retraso: null, nombre: 'Tipos del BCE', sujeto: 'los tipos del BCE',
      definicion: 'tipo de la facilidad de depósito del Banco Central Europeo (el tipo de referencia de su política monetaria)',
      organismo: 'Banco Central Europeo', dominios: ['ecb.europa.eu'], pagina: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/key_ecb_interest_rates/html/index.es.html', lee: true,
      sale: 'el día de cada reunión de política monetaria (unas ocho al año, con calendario publicado)', periodo: 'dia', unidad: '%',
      palabras: /\btipos? del (bce|banco central europeo)\b|\b(bce|banco central europeo)\b.{0,60}\btipos?\b|\btipos? de (inter[eé]s|dep[oó]sito)\b.{0,60}\b(bce|banco central europeo)\b|facilidad de dep[oó]sito/i },
    { id: 'paro-epa', consulta: 'INE Encuesta de Población Activa tasa de paro', segun: 'el INE', corto: 'Paro EPA', retraso: [2, 1], nombre: 'Paro (EPA)', sujeto: 'el paro',
      definicion: 'tasa de paro de la Encuesta de Población Activa: parados sobre población activa, en porcentaje, por trimestre',
      organismo: 'INE', dominios: ['ine.es'], pagina: 'https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176918&menu=ultiDatos&idp=1254735976595', lee: true,
      sale: 'a final del mes siguiente a cada trimestre (enero, abril, julio y octubre)', periodo: 'trimestre', unidad: '%',
      palabras: /\b(paro|desemple\w*|parados|epa)\b/i, no: /juvenil|j[oó]venes|menores de 25|registrad|sepe/i },
    { id: 'paro-menores-25', consulta: 'INE EPA tasa de paro menores de 25 años', segun: 'el INE', corto: 'Paro juvenil', retraso: [2, 1], nombre: 'Paro de los menores de 25 (EPA)', sujeto: 'el paro juvenil',
      definicion: 'tasa de paro de los menores de 25 años de la Encuesta de Población Activa, en porcentaje, por trimestre',
      organismo: 'INE', dominios: ['ine.es'], pagina: 'https://www.ine.es/dyngs/INEbase/es/operacion.htm?c=Estadistica_C&cid=1254736176918&menu=ultiDatos&idp=1254735976595', lee: true,
      sale: 'a final del mes siguiente a cada trimestre (enero, abril, julio y octubre)', periodo: 'trimestre', unidad: '%',
      palabras: /\b(paro|desemple\w*|parados)\b.{0,40}(juvenil|j[oó]venes|menores de 25)|(juvenil|j[oó]venes|menores de 25).{0,40}\b(paro|desemple\w*|parados)\b/i, no: /registrad|sepe/i },
    { id: 'paro-registrado', consulta: 'SEPE paro registrado datos avance', segun: 'el SEPE', corto: 'Paro registrado', retraso: [1, 5], nombre: 'Paro registrado', sujeto: 'el paro registrado',
      definicion: 'personas inscritas como demandantes de empleo parados en las oficinas públicas de empleo, último día del mes',
      organismo: 'SEPE (Ministerio de Trabajo)', dominios: ['sepe.es', 'trabajo.gob.es', 'mites.gob.es'], pagina: 'https://www.sepe.es/HomeSepe/que-es-el-sepe/estadisticas/datos-avance/paro.html', lee: true,
      sale: 'el segundo o tercer día hábil del mes siguiente', periodo: 'mes', unidad: 'personas',
      palabras: /paro registrado|demandantes de empleo|parados registrados/i },
    { id: 'afiliacion', consulta: 'Seguridad Social afiliación media mensual', segun: 'la Seguridad Social', corto: 'Afiliación', retraso: [1, 5], nombre: 'Afiliación a la Seguridad Social', sujeto: 'la afiliación',
      definicion: 'media mensual de afiliados a la Seguridad Social (trabajadores dados de alta)',
      organismo: 'Seguridad Social', dominios: ['seg-social.es', 'inclusion.gob.es'], pagina: 'https://www.seg-social.es/wps/portal/wss/internet/EstadisticasPresupuestosEstudios/Estadisticas/EST8', lee: true,
      sale: 'el segundo o tercer día hábil del mes siguiente', periodo: 'mes', unidad: 'afiliados',
      palabras: /\bafiliad\w*|afiliaci[oó]n\b|cotizantes/i },
    { id: 'pensiones', consulta: 'Seguridad Social revalorización pensiones contributivas', segun: 'la Seguridad Social', corto: 'Subida de las pensiones', retraso: [-12, 1], nombre: 'Revalorización de las pensiones', sujeto: 'las pensiones', sube: 'Por qué suben más las pensiones', baja: 'Por qué suben menos las pensiones',
      definicion: 'subida anual de las pensiones contributivas: la media del IPC de los doce meses de diciembre a noviembre (Ley 21/2021); las mínimas y no contributivas suben aparte',
      organismo: 'Seguridad Social', dominios: ['seg-social.es', 'inclusion.gob.es', 'boe.es'], pagina: 'https://revista.seg-social.es/', lee: false,
      sale: 'se sabe con el IPC adelantado de noviembre; la aprueba el Gobierno antes de enero y sale en el BOE', periodo: 'año', unidad: '%',
      palabras: /\bpensi[oó]n(es)?\b.{0,50}(sub|revaloriz|aument|incremen)|(sub|revaloriz|aument|incremen)\w*.{0,50}\bpensi[oó]n(es)?\b/i,
      no: /m[ií]nimas|no contributivas|ingreso m[ií]nimo|\bIMV\b/i },
    { id: 'smi', consulta: 'BOE real decreto salario mínimo interprofesional', segun: 'el BOE', corto: 'Salario mínimo', retraso: [-8, 1], nombre: 'Salario mínimo interprofesional', sujeto: 'el salario mínimo',
      definicion: 'salario mínimo interprofesional, en euros al mes en catorce pagas, fijado cada año por real decreto',
      organismo: 'BOE (real decreto del Gobierno)', dominios: ['boe.es', 'trabajo.gob.es', 'mites.gob.es', 'lamoncloa.gob.es'], pagina: 'https://www.boe.es/', lee: false,
      sale: 'cuando se aprueba el real decreto del año, normalmente entre enero y marzo', periodo: 'año', unidad: '€/mes',
      palabras: /\bsmi\b|salario m[ií]nimo/i }
  ];
  const POR_ID = new Map(SERIES.map(s => [s.id, s]));
  const plano = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const encaja = (s, t) => s.palabras.test(t) && !(s.no && s.no.test(t));
  // las series de un texto; entre el IPC adelantado y el definitivo manda lo que diga el texto («adelantado»)
  function de(texto) {
    const t = String(texto || '');
    let l = SERIES.filter(s => encaja(s, t));
    if (l.some(s => s.id === 'ipc-adelantado') && l.some(s => s.id === 'ipc')) l = l.filter(s => s.id !== (SERIES[1].y.test(t) ? 'ipc' : 'ipc-adelantado'));
    if (l.some(s => s.id === 'ipca-zona-euro')) l = l.filter(s => s.id !== 'ipc' && s.id !== 'ipc-adelantado');
    if (l.some(s => s.id === 'paro-menores-25' || s.id === 'paro-registrado')) l = l.filter(s => s.id !== 'paro-epa');
    if (l.some(s => s.id === 'pensiones')) l = l.filter(s => !/^ipc/.test(s.id)); // «las pensiones suben con la media del IPC»: la serie es la de las pensiones
    return l;
  }
  // un hecho habla de una serie si lo dice su enunciado (o su nombre corto) y tiene cifra; la IA puede proponerla con «serie»
  function deHecho(h) {
    if (!h) return null;
    const t = [h.enunciado, h.corto].filter(Boolean).join(' ');
    const pide = POR_ID.get(plano(h.serie).replace(/\s+/g, '-'));
    if (pide && unidadOK(pide, h.cifra) && (encaja(pide, t) || (pide.id === 'ipc' && encaja(POR_ID.get('ipc-adelantado'), t)))) return pide;
    // sin etiqueta de la IA: la cifra tiene que ser de la serie (su unidad) y estar cerca de su nombre («el euríbor… en el 3,314 %»),
    // no otro dato que lo nombra de lejos («el 62,5 % de las hipotecas nuevas… referenciadas al euríbor»)
    const l = de(t).filter(s => unidadOK(s, h.cifra) && (!h.cifra || cerca(s, h.enunciado, h.cifra)));
    return l.length === 1 || (l.length && h.cifra) ? l[0] : null;
  }
  const unidadOK = (s, c) => !c || !c.unidad || plano(c.unidad).replace(/\s+/g, '').replace(/porciento/, '%') === plano(s.unidad).replace(/\s+/g, '') || (s.unidad !== '%' && !/%|por ciento/.test(plano(c.unidad)));
  // la cifra (en cualquiera de sus formas) está a menos de 60 letras del nombre de la serie
  function cerca(s, enunciado, c) {
    const t = String(enunciado || ''), m = s.palabras.exec(t); if (!m) return true;
    const v = String(c.valor), formas = [v, v.replace('.', ','), Number(c.valor).toLocaleString('es-ES')];
    return formas.some(f => { let i = t.indexOf(f); while (i >= 0) { if (Math.abs(i - m.index) <= 60) return true; i = t.indexOf(f, i + 1); } return false; });
  }
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const TRIM = ['primer', 'segundo', 'tercer', 'cuarto'];
  function periodoDe(s, fecha) {
    const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/.exec(String(fecha || '')); if (!m) return '';
    const a = m[1], mes = m[2] ? +m[2] : 0, dia = m[3] ? +m[3] : 0;
    const p = s ? s.periodo : 'mes';
    if (p === 'año' || !mes) return a;
    if (p === 'trimestre') return `${TRIM[Math.floor((mes - 1) / 3)]} trimestre de ${a}`;
    if (p === 'dia' && dia) return `${dia} de ${MESES[mes - 1]} de ${a}`;
    return `${MESES[mes - 1]} de ${a}`;
  }
  // ---------- los periodos (tercera vuelta, 11c): la clave de un periodo, cuál es el último publicado y cuáles cita una frase ----------
  // clave: 'AAAA-MM' (mes), 'AAAA-Tn' (trimestre), 'AAAA' (año, o un año suelto en una serie de meses o trimestres), 'AAAA-MM-DD' (día)
  function clave(s, fecha) {
    const t = String(fecha || '').trim(), q = /^(\d{4})-?[TQ]([1-4])$/i.exec(t); if (q) return s && s.periodo === 'año' ? q[1] : `${q[1]}-T${q[2]}`;
    const m = /^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/.exec(t); if (!m) return '';
    const a = m[1], mes = m[2] ? +m[2] : 0, p = s ? s.periodo : 'mes';
    if (p === 'año' || !mes || mes > 12) return a;
    if (p === 'trimestre') return `${a}-T${Math.ceil(mes / 3)}`;
    if (p === 'dia' && m[3]) return `${a}-${m[2]}-${m[3]}`;
    return `${a}-${m[2]}`;
  }
  // el último mes de un periodo, como número de meses (para ordenar y comparar): año·12 + mes
  function ordinal(k) {
    const m = /^(\d{4})(?:-(?:T([1-4])|(\d{2}))(?:-(\d{2}))?)?$/.exec(String(k || '')); if (!m) return NaN;
    const a = +m[1]; return m[2] ? a * 12 + 3 * +m[2] : m[3] ? a * 12 + +m[3] + (m[4] ? +m[4] / 40 : 0) : a * 12 + 12;
  }
  const compara = (a, b) => ordinal(a) - ordinal(b);
  // la fecha de un hecho para esa clave: el trimestre, en su último mes (el tercero de 2026 → 2026-09)
  function fechaDe(s, k) { const m = /^(\d{4})-T([1-4])$/.exec(String(k || '')); return m ? `${m[1]}-${String(3 * +m[2]).padStart(2, '0')}` : String(k || ''); }
  const textoPeriodo = (s, k) => periodoDe(s, fechaDe(s, k));
  const iso = (a, m, d) => `${a}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  const hoyDe = hoy => (hoy ? new Date(hoy) : new Date()).toISOString().slice(0, 10);
  // el periodo de antes
  function anterior(s, k) {
    const m = /^(\d{4})(?:-(?:T([1-4])|(\d{2})))?/.exec(k), a = +m[1];
    if (s.periodo === 'año' || (!m[2] && !m[3])) return String(a - 1);
    if (m[2]) return +m[2] > 1 ? `${a}-T${+m[2] - 1}` : `${a - 1}-T4`;
    return +m[3] > 1 ? iso(a, +m[3] - 1, 1).slice(0, 7) : `${a - 1}-12`;
  }
  // el día en que se publica un periodo: «retraso» [meses después del último mes del periodo, día]; null si no tiene calendario fijo
  function publicacion(s, k) {
    if (!s.retraso) return '';
    const n = ordinal(clave(s, fechaDe(s, k))) + s.retraso[0], a = Math.floor((n - 1) / 12), mes = n - a * 12;
    return iso(a, mes, s.retraso[1]);
  }
  // el último periodo que debería estar publicado hoy, según su calendario (el de un año puede ser el que viene: las pensiones de 2027 se saben en diciembre)
  function esperado(s, hoy) {
    if (!s || !s.retraso) return '';
    const h = hoyDe(hoy);
    let k = clave(s, s.periodo === 'año' ? String(+h.slice(0, 4) + 2) : h.slice(0, 7));
    for (let i = 0; i < 40; i++) { if (publicacion(s, k) <= h) return k; k = anterior(s, k); }
    return '';
  }
  // el periodo de hoy (lo que aún no ha pasado no se puede citar como dato)
  const ahora = (s, hoy) => clave(s, hoyDe(hoy).slice(0, 7));
  // los periodos que cita una frase para una serie: solo en el trozo que la nombra («el euríbor se ha disparado al 4 %» | «en enero las cuotas…»),
  // y solo los que ya han pasado y son anteriores al último publicado. «desde 2020», «en el primer trimestre», «en noviembre de 2025».
  const TRIM_N = { primer: 1, primero: 1, '1er': 1, '1º': 1, '1o': 1, segundo: 2, '2º': 2, '2o': 2, tercer: 3, tercero: 3, '3er': 3, '3º': 3, '3o': 3, cuarto: 4, '4º': 4, '4o': 4 };
  function citados(s, texto, hoy, todos) {
    if (!s) return [];
    const trozos = String(texto || '').split(/[.;:!?\n]|,\s|\s(?:y|pero|aunque|mientras)\s/i).filter(t => encaja(s, t) || s.palabras.test(t));
    const h = hoyDe(hoy), A = +h.slice(0, 4), hoyK = ahora(s, hoy), tope = esperado(s, hoy) || hoyK, out = [];
    const pon = k => { if (k && (todos || compara(k, tope) < 0) && compara(k, hoyK) <= 0 && !out.includes(k)) out.push(k); };
    // el año que toca si no lo dicen: el último en el que ese periodo ya ha pasado
    const anyo = (y, ultMes) => (y ? +y : (iso(A, ultMes, 1).slice(0, 7) <= h.slice(0, 7) ? A : A - 1));
    trozos.forEach(tr => {
      let t = plano(tr);
      t = t.replace(/\b(primer|primero|1er|1º|1o|segundo|2º|2o|tercer|tercero|3er|3º|3o|cuarto|4º|4o)\s+trimestre(?:\s+(?:de|del)\s+(?:ano\s+)?(\d{4}))?/g, (x, n, y) => { const q = TRIM_N[n]; if (s.periodo !== 'año') pon(clave(s, `${anyo(y, 3 * q)}-T${q}`)); return ' '; });
      t = t.replace(/\b(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)\b(?:\s+(?:de|del)\s+(\d{4}))?/g, (x, n, y) => { const mes = n === 'setiembre' ? 9 : MESES.indexOf(n) + 1; if (s.periodo === 'mes' || s.periodo === 'trimestre') pon(clave(s, iso(anyo(y, mes), mes, 1).slice(0, 7))); return ' '; });
      (t.match(/\b(19[5-9]\d|20\d\d)\b/g) || []).forEach(y => { if (+y < A || s.periodo === 'año') pon(String(y)); });
    });
    return out;
  }
  // el hecho de la consulta fija, escrito siempre igual (lo diga quien lo diga): «Paro juvenil (EPA): 23,3 % en el tercer trimestre de 2026, según el INE.»
  const numES = n => (Math.abs(n) >= 10000 ? Number(n).toLocaleString('es-ES') : String(n).replace('.', ','));
  function enunciado(s, c, k) {
    const per = textoPeriodo(s, k), cifra = numES(c.valor) + (c.hasta != null ? '–' + numES(c.hasta) : '') + (s.unidad === '%' ? ' %' : ' ' + s.unidad);
    const cuando = s.periodo === 'dia' && /^\d{4}-\d{2}-\d{2}$/.test(k) ? `desde el ${per}` : /trimestre/.test(per) ? `en el ${per}` : `en ${per}`;
    return `${s.nombre}: ${cifra} ${cuando}, según ${s.segun || s.organismo}.`;
  }
  function cortoDe(s, k) {
    const per = textoPeriodo(s, k);
    let t = /trimestre/.test(per) ? `${s.corto}, ${per.replace(/ de (\d{4})$/, ' $1')}` : /^\d{1,2} de /.test(per) ? `${s.corto}, ${per.replace(/ de \d{4}$/, '')}` : `${s.corto} de ${per}`;
    if (t.split(' ').length > 6) t = t.replace(/,? (de )?\d{4}$/, '');
    return t.split(' ').slice(0, 6).join(' ');
  }

  // el bloque de las instrucciones de separar y desgranar
  function instrucciones() {
    return `SERIES OFICIALES. Si lo que llega habla de uno de estos indicadores, usa SU serie: el dato de esa serie, de su organismo, con su periodo dicho en el enunciado («la media de noviembre de 2026», «el tercer trimestre de 2026»), y busca primero en la web del organismo. En «serie» pon su id. Si hablan de un año pasado y de ahora, da los dos datos de la MISMA serie, cada uno en su hecho. El dato de ahora es el último publicado, nunca una estimación ni el de un comparador. Si no encuentras el dato en una fuente, no lo pongas.
${SERIES.map(s => `- ${s.id}: ${s.nombre}, ${s.definicion}. Organismo: ${s.organismo} (${s.dominios[0]}). Sale ${s.sale}.`).join('\n')}
`;
  }
  const api = { SERIES, POR_ID, de, deHecho, periodoDe, instrucciones, unidadOK, clave, ordinal, compara, fechaDe, textoPeriodo, anterior, publicacion, esperado, ahora, citados, enunciado, cortoDe };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else (raiz.andalsoMotor = raiz.andalsoMotor || {}).series = api;
})(typeof window !== 'undefined' ? window : globalThis);
