# Rúbrica "nivel pro" de un Short animado

> Desde el Short 25 el criterio 1 se mide así: peligro que se entiende **sin sonido** en el fotograma 0, frase 1 de ≤ 1,5 s y una duda abierta hasta el segundo 35 o
> más. En el 2, «contexto» va **después** del segundo 5. El resto no cambia. Resultados reales: `MEMORIA.md` §2.

Puntúa 0 / 1 / 2 cada criterio. **Entregar al usuario solo con ≥ 18/22 y sin
ningún criterio bloqueante (★) a 0.** Anota la puntuación en el
`revision_*.md` del episodio para ver la evolución entre versiones.

| # | Criterio | 0 | 1 | 2 | Cómo se mide |
|---|---|---|---|---|---|
| 1 ★ | Gancho | arranca con contexto | cifra o giro, no ambos | cifra concreta + giro en ≤ 6 s; voz en ≤ 0,6 s | `auditar_short.py --lt` + lectura |
| 2 | Orden narrativo | saltos temporales sin motivo | causa después del efecto | gancho → contexto → causa → detonante → clímax → giro → cierre | guion |
| 3 ★ | Movimiento continuo | tramos estáticos > 2,5 s | — | ninguno | auditor (freezedetect) |
| 4 | Densidad de escenas | un solo plano | cambios fuertes cada ≤ 10 s | cada ≤ 5 s | auditor (detección de escena) |
| 5 | Cifras demostradas | solo dichas | rótulo | visual que las muestra (contador, escala, comparación) | hoja de contactos |
| 6 | Sincronía voz-imagen | desfasada | por frase | por acción/palabra clave | revisión del vídeo |
| 7 ★ | Exactitud | dato sin verificar | ilustrativo sin marcar | todo verificado o marcado | tabla del guion + `revision_*.md` |
| 8 | Legibilidad | texto tapado o solapado | legible con esfuerzo | subtítulos y rótulos limpios a tamaño móvil | stills a 0.33 |
| 9 | Sonido | sin música/SFX | música o SFX | música con ducking + SFX en cada acción; -14 ±1,5 LUFS; pico ≤ -1 dBTP | auditor + oído del usuario |
| 10 | Identidad visual | estilos mezclados | coherente | coherente y reconocible (paleta, textura, tipografía de la biblia de estilo) | `biblia_estilo.md` |
| 11 ★ | Desenlace | describe sin concluir ("hoy hay un parque") | consecuencia sin bucle | consecuencia ("¿y qué?") + vuelta al gancho | guion |

## Historial

| Episodio | Versión | Puntos | Notas |
|---|---|---|---|
| short-01-melaza | v1 | 11 | sin música, 1 plano largo de mapa, causa al final |
| short-01-melaza | v2 | 13 | + música/SFX; sigue sin cortes (auditor: 0 cortes) |
| short-01-melaza | v3 | 17 (de 20; desenlace = 0 → nuevo criterio 11) | causa antes de la rotura, 5 cortes animados; pendiente: 20 s finales sin cambio fuerte, pico de audio corregido después |
| short-01-melaza | v4 | 19/22 | desenlace excusa → juicio → normas + bucle; 10 cortes; 65 s (> 60 ideal); hueco de 12 s al inicio |
| short-01-melaza | v5 | 21/22 | gancho cinético, subtítulos por palabra en zona segura, acabado (hervor + grano), 59,9 s, voz 13/13 en Whisper; aviso: hueco de 7,6 s en remaches → ola |
| short-01-melaza | v6 | 22/22 | + 3 fotos reales de 1919 en el clímax; 22 cortes; el único hueco (5,8 s) es el cierre calmado, que es intencionado |
| short-01-melaza | v7 | 22/22 | cierre con moraleja («Veintiuna vidas. Por no probar un tanque.») + rima visual del «21»; 58,5 s; 24 cortes; voz 13/13; aviso: 6,0 s en el plano de los cálculos (con animación interna) |
| short-01-melaza | v8 | 22/22 | bloque F: riser + silencio total + sub-grave en la rotura, reverb por escena; -15,0 LUFS / -3,3 dBTP; publicación preparada (`publicacion.md`) |
| Short 02 v1 (St. Francis) | 2026-12 | 21/22 (prov.) | Auditor apto; aviso de hueco 13 s (tramo de cortes en papel 7-20 s). Falta revisión humana |
