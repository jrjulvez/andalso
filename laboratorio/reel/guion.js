// El guion hablado. Cada línea es un plano. Los tiempos salen de la voz; sin voz, de la longitud.
export const LINEAS = [
  'Alemania conquistó media Europa en menos de dos años. Y la perdió entera.',
  'Y no, no tenía más tanques. Francia, ella sola, tenía más.',
  'El truco fue otro. Los aliados corren hacia Bélgica, y los tanques les salen por detrás, por un bosque casi sin defender.',
  'Francia cae en seis semanas. Yugoslavia, en doce días.',
  'Así que Hitler prueba lo mismo con la Unión Soviética.',
  'Llega a las puertas de Moscú. Y ahí se atasca.',
  'Lo que iba a durar semanas duró casi cuatro años.',
  'Y en diciembre del cuarenta y uno, encima, le declara la guerra a Estados Unidos.',
  'Ahora ya no gana el más rápido. Gana el que más fabrica.',
  'En el cuarenta y cuatro, por cada avión alemán, los aliados hacen cuatro.',
  'Y le aprietan por el este, por el sur y por el oeste.',
  'Sabía ganar guerras cortas. Y empezó una larga.'];
export function tiempos(voz) { if (voz) return voz; let t = .15; return LINEAS.map(l => { const a = t, d = l.length / 16.2 + (l.match(/[.,]/g) || []).length * .16; let q = a; const tot = l.split(' ').reduce((z, w) => z + w.length + 2 + (/[.,]$/.test(w) ? 3 : 0), 0); const p = l.split(' ').map(w => { const x = (w.length + 2 + (/[.,]$/.test(w) ? 3 : 0)) / tot * d, r = { w, a: q, b: q + x }; q += x; return r; }); t = a + d + .22; return { a, b: t, p }; }); }
