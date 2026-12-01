# 0002 · «Tira del hilo»: la noticia del día precalculada por un Cron Trigger

- Fecha: 01-12-2026 · Estado: aprobada por el fundador (montar lo que propuso el equipo), pendiente de medir el coste real.

## Contexto
La idea 1 del agente de paneles (`mesa/diseno/autocritica/paneles/IDEAS-ROMPEDORAS.md`) pide una primera visita en la que el mapa de la noticia del día crezca al tocarla, sin gastar el cupo de nadie. Restricciones: 0 € adicionales, 90 USD de créditos de AWS en total y 1000 créditos de Tavily al mes.

## Opciones
1. Generar el mapa cuando lo pide cada persona: caro y lento, y gasta su cupo.
2. **Precalcularlo una vez al día para todos con un Cron Trigger del Worker** y servirlo con caché.
3. Montarlo a mano: no escala.

## Decisión
Opción 2: `scheduled` del Worker a las 05:17 UTC (reintento a las 07:47), Haiku elige con un criterio público, Sonnet en Bedrock monta el mapa con hasta 4 búsquedas básicas de Tavily, se valida y se guarda en KV, y `GET /hilo` lo sirve. Tope de 0,30 USD al día (reserva atómica), que cuenta en el gasto de AWS. Se pausa con `/cfg {"hilo":false}`.

## Consecuencias
- El primer «ajá» sale gratis para cada persona, y el coste se queda en unos 3–6 USD al mes, 9 como máximo. Es una parte importante de los créditos: finanzas debe revisarlo tras la primera semana.
- Las personas tienen reservados unos 120 créditos de Tavily al mes menos.
- La app (otra sesión) tiene que pintar `centro`, `piezas[hilo]`, `relaciones` y `huecos`. El formato está en `generaHilo` (`proxy/worker.js`).
