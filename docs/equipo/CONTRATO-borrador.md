# Contrato del núcleo de and also (borrador del orquestador, 05-12-2026; la versión final irá en docs/presentacion/05-CONTRATO.md)

El motor, la app y las vistas trabajan sobre el MISMO objeto: el **tema**. El motor lo llena; la app lo enseña y deja construir; las vistas lo representan. Nada de cada pantalla pidiendo a la IA sus propios datos: ese fue el error de los escenarios.

## El tema
```
Tema {
  id, titulo, creado, actualizado, mod (ms, para sincronizar), nucleo: 1,
  entradas:   [Entrada],    // lo que te llegó (o preguntaste) y se separó
  hechos:     [Hecho],      // el GRANO: memoria del tema, un hecho una sola vez
  voces:      [Voz],        // LO DICHO: opiniones, valoraciones y promesas, con nombre
  paja:       [Paja],       // LA PAJA: lo que no se sostiene o no aporta, con su porqué
  relaciones: [Relacion],   // entre hechos
  hilos:      [Hilo],       // para investigar
  notas:      [Nota],       // lo tuyo (opinión, apuntes), siempre marcado como tuyo
  noticias:   [Noticia]     // tus composiciones
}
Entrada  { id, cuando, tipo: 'mensaje'|'titular'|'articulo'|'captura'|'pregunta', de, url, titulo, medio,
           original, lectura: 'completa'|'solo el titular y la entradilla'|'no se pudo leer el enlace'|'',
           de_que_va, estado: {etiqueta, explicacion} | null, afirmaciones: [Afirmacion], coste }
Afirmacion { id, texto, pos: [ini, fin] | null, literal, clase, veredicto: 'es así'|'a medias'|'no es así'|'sin fuente'|'dicho',
           porque, quien, fuentes: [Fuente], hecho: idHecho | '', nota }
Fuente   { medio, url, fecha, tipo: 'oficial'|'referencia'|'otra' }
Hecho    { id, enunciado, cifra: {valor, unidad} | null, fecha: 'AAAA'|'AAAA-MM'|'AAAA-MM-DD' | '', lugar: {nombre, lat, lon} | null,
           estado: 'confirmado'|'una fuente'|'fuentes menores'|'en disputa'|'superado', fuentes: [Fuente],
           vistas: [{ entrada | hilo, afirmaciones }], origen: 'separar'|'investigar'|'tuyo', desmiente: n, also: bool, creado, actualizado }
Voz      { id, quien, dice, sobre: idHecho | '', entrada | hilo, fuente: Fuente | null }
Paja     { id, texto, veredicto, por, entrada }
Relacion { id, de: idHecho, a: idHecho, tipo: 'explica'|'consecuencia'|'contradice'|'amplia'|'ejemplo'|'actualiza',
           porque, sostiene: 'fuente'|'tuya', fuentes: [Fuente] }
Hilo     { id, pregunta, desde: idHecho | idEntrada | '', estado: 'abierto'|'investigado', resultado: { hechos: [ids], relaciones: [ids] } | null }
Nota     { id, texto, sobre: idHecho | '', cuando }
Noticia  { id, titular, entradilla, seleccion: [idsHecho], apartados: [{ titulo, parrafos: [{ texto, hechos: [ids] }] }],
           nosabe: [texto], fuentes: [Fuente], comprobacion: { ok, problemas: [texto] }, publicada: { id, url } | null }
```

## El comienzo: cualquier cosa (fundador, 05-12)
Un enlace, una idea, un hecho, un partido, un tema, un comentario, una pregunta, una cita, una duda… El motor tiene UNA puerta de entrada:
- `empezar(proyecto, comienzo, o)` decide el camino:
  - **SEPARAR**: hay algo que comprobar (un enlace, un comentario, una cita, un mensaje, una captura): grano, lo dicho y la paja.
  - **DESGRANAR**: es una semilla (una idea, un tema, una pregunta, una duda, un partido): hechos de partida, voces y piezas.
  - En los dos casos devuelve **OPCIONES**: caminos concretos y propios de ese comienzo para seguir (investigar esto, comparar con esto otro, ver la línea del tiempo, poner tu alineación, preparar el examen…). Cada opción es una acción del motor o una vista, no una pregunta de chat.
- Puede que la unidad no se llame «tema» sino «proyecto» (el fundador habla de «construir tus proyectos»). Lo decide la propuesta final.

## El motor (módulos en `motor/`, UMD como `separar.js`; la llamada a la IA se inyecta: `o.llama(cuerpo)`, `o.lee(url)`)
- `separar(entrada, o)`: ya existe. Lo que llega se convierte en entrada, hechos, voces y paja.
- `memoria.incorpora(tema, separacion, o)`: ya existe, sobre una memoria global. Hay que pasarlo al tema. Junta lo mismo dicho en varios sitios, marca lo superado y lo que está en disputa.
- `investigar(tema, { hilo | hecho | pregunta }, o)`: nuevo. Busca y trae HECHOS NUEVOS, atómicos y con fuente, enganchados al de partida con RELACIONES (tipo, porqué y fuente), más voces e hilos nuevos. Primero mira lo que el tema ya sabe.
- `relacionar.propone(tema, o)`: nuevo. Relaciones entre hechos que ya están en el tema; solo con fuente (regla 4 de ERA: coincidir no es causar). `relacionar.tuya(tema, de, a, tipo, porque)`: sin IA.
- `componer(tema, seleccion, o)`: nuevo. Tu noticia redactada SOLO con los hechos elegidos. Guardas en código:
  - cada párrafo cita al menos un hecho de la selección;
  - toda cifra del texto está en algún hecho citado;
  - nada de lo «dicho» se da por hecho;
  - lo abierto, abierto.

  Después, `publicar` va a `/n`, que ya existe.
- `vistas` (funciones puras, sin IA):
  - `tiempo(tema)`: hechos con fecha, en orden;
  - `red(tema)`: hechos y relaciones;
  - `causa(tema)`: cadenas explica → consecuencia;
  - `mapa(tema)`: hechos con lugar.

## La app (`app/`) y las vistas (`app/vistas/`)
- `app/index.html` (+ `app/app.js`, `app/estilo.css`). Pantallas:
  1. Entrada (la pestaña siempre abierta: pegar, enlace, captura o pregunta, y tus temas con lo nuevo).
  2. Separación (lo que te llegó, marcado; grano, lo dicho y la paja; el «also»; a qué tema lo llevas).
  3. Tema: tu diario de ese asunto (hechos, voces, hilos, relaciones, notas, lo que ha cambiado).
  4. Vistas: Tiempo, Conexiones, Causa y Mapa.
  5. Tu noticia: elegir hechos, ordenarlos, redactar, comprobar, publicar y compartir.
- Interfaz entre la app y las vistas: `andalsoVistas.pinta(contenedor, tipo, datos, { alTocar(idHecho), alRelacionar(de, a) })`. Los `datos` son lo que devuelve `motor/vistas.js`.
- Datos para trabajar sin IA: `app/datos/ejemplo-euribor.json`.
