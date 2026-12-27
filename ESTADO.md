# ESTADO — léeme primero (actualizar al final de cada sesión; que no pase de 100 líneas)

Actualizado: 27-dic-2026 · Rama de trabajo: `claude/setup-dev-environment-Qa16G` (parte de `main`, que llega hasta el Short 29 **v1**; la v2 y la guía
corregida están solo en la rama hasta que el usuario pida pasarlas a `main`). Se trabaja en una rama, no en `main`.

**Canal:** «Bip, Ya Pasó» (`UCL5598Kg1yVfNBPoufQJrPQ`), Shorts animados por código de historias reales. Sin cara ni voz del usuario.
**Orden de lectura:** este archivo → **`FLUJO.md`** (cómo se hace un Short hoy, paso a paso, con órdenes) → `MEMORIA.md` (qué funciona y qué ha decidido el usuario).
En una cuenta o máquina nueva, antes: `CONTINUAR_EN_OTRA_CUENTA.md`. Lo antiguo está en `docs/HISTORIAL.md`.

**Reglas que más se olvidan:** responder en español · decir el coste de ElevenLabs y esperar el OK · **no subir nada a YouTube sin que lo pida para ESE vídeo**
(y siempre en privado, marcado como sintético) · nunca programar subidas · no tocar `main` sin que lo pida · gráficos sin IA · datos verificados.

## Siguiente paso
-2. **Short 32, el globo cosido en casa** (Alemania Oriental, 1979; `episodios/short-32-globo/`): **SUBIDO EN PRIVADO el 27-dic, `pp1fJ7CA_ns`** (lo pidió el usuario). Falta que lo publique él en Studio; después, reaplicar la portada y el comentario. `short32_final.mp4` (75,7 s, 52 planos),
   portada `output/portadas/portada_32_globo_v1.jpg` y ficha `publicacion.md`. Primera prueba de «historia más larga» (la pidió el usuario). Que escuche las frases 9 («O huye ya…») y 20 («Los ocho»), muy susurradas.
-1. **Short 31, el hombre atrapado en la grúa sobre el incendio: PÚBLICO desde el 26-dic, 22:23 UTC, `ZLRkKbn8I_U`** (lo publicó el usuario; portada reaplicada y comentario suyo puesto).
   Segunda prueba de «contar con tensión»: **medir su curva desde el 28-dic**.
0. **Short 30, el niño que cayó al foso de los gorilas** (`3-zpjZfISqw`, público desde el 25-dic, 21:59 UTC): **2.432 vistas y 20 me gusta en su primer día**, casi lo mismo que el 25, el más visto
   (2.466 en cuatro días). Es la primera prueba de «contar con tensión» (`FLUJO.md` §2). Falta su curva (el 26-dic aún sin datos): **medirla desde el 27-28 dic** y compararla con el 25,
   el 26 y el 27 (`MEMORIA.md` §2); lo que hay que mirar es si aguanta del segundo 5 al 10.
1. **El usuario rechazó el Short 28 (tren) el 24-dic** al verlo («Valiente mierda de video») y pidió otro tema. No dijo qué falló. No subirlo.
   **Short 29, el salto sin paracaídas** (`episodios/short-29-sin-paracaidas/`): el usuario revisó la v1 el 25-dic («le sigue dando mucho protagonismo a los tres
   personajes»). **Hecha la v2 (`short29_final.mp4`, 46 s), sin gastar créditos:** las mascotas pasan de 7 planos a 1 y sus preguntas van en off sobre él.
   **Público desde el 25-dic, 15:34 UTC: `_BUDPvro5fo`** (lo publicó el usuario). Portada v2 reaplicada; el comentario lo puso él (antes de comentar por API, mirar si ya hay uno justo en ese momento).
   Datos contrastados otra vez el 25-dic (`guion.md`); la manga de quien firma el papel pasa a azul de la RAF. La regla nueva está en `FLUJO.md` §0.9 y `auditar_cine.py` la vigila.
2. **Medir el 29 y el 30** (la API va 2 días por detrás): `yt-auto analytics curva -- ID`. El 26 y el 27 ya están: el 26 se ve al 76 %, casi como el 25 (78 %); el 27, al 48 %,
   porque se hunde en la frase tranquila que explica el origen. La receta del dibujo no basta: manda no parar a explicar.
3. **Del usuario:** su revisión del 25, 26, 27, 29, 30 y 31 (qué miró y minutos; sin eso no se registra), y confirmar en Studio que en todos pone «Contenido sintético: Sí».

## Shorts públicos (del más nuevo al más antiguo)
| Short | ID | Publicado | Vistas (26-dic, 22:24 UTC, las seis primeras; el resto, 23-25 dic) | Formato |
|---|---|---|---:|---|
| 31 el hombre de la grúa | `ZLRkKbn8I_U` | 26-dic, 22:23 UTC | recién publicado | corte limpio, contado con tensión |
| 30 el niño y el gorila | `3-zpjZfISqw` | 25-dic, 21:59 UTC | **2.432** en 24 h (20 me gusta) | corte limpio, contado con tensión |
| 29 el salto sin paracaídas | `_BUDPvro5fo` | 25-dic, 15:34 UTC | 1.208 (12 me gusta) | corte limpio, receta (mascotas en 1 plano) |
| 27 el niño del Niágara | `jOKih6tkgwQ` | 23-dic, 20:05 UTC | 1.340 (15 me gusta) | corte limpio, receta |
| 26 bajo el hielo | `NWTf-3AiQMg` | 23-dic | 1.967 (27 me gusta) | corte limpio, receta |
| 25 el piloto fuera del avión | `F-oPRqWnU4o` | 22-dic | **2.466** (6 me gusta) | corte limpio, receta |
| 24 Alvarenga, náufrago | `BfHBmQVUi8A` | 21-dic | 1.108 (11 me gusta) | historia primero |
| 19 Apolo 13 y la cinta | `ddVUZ50LdT8` | 21-dic | 1.043 | historia primero |
| 20 los 33 | `ujsr3DrKxBo` | 20-dic | 1.314 | historia primero |
| 23 Okene, burbuja de aire | `Mk05lEtrSZM` | 20-dic | 1.311 | historia primero |
| 22 Rjukan, espejos | `RZgGOMhbIzI` | 20-dic | 1.278 | historia primero |
| 17 Indiana Bell | `LGYbzPk08ZQ` | 19-dic | 1.349 | historia primero |
| 21 botella de luz | `yFjm1AL2YmA` | 18-dic | 1.290 | estudio (antiguo) |
| 18 Koepcke | `AFXAfZxQYTk` | 18-dic | 1.268 | estudio (antiguo) |
| 10 Kalachi | `2MOjiR_OYOc` | 17-dic | 1.366 | estudio (antiguo) |
| 04 · 05 · 06 · 07 · 08 | `yCTIZS-sh9Q` · `KMjz4Pb4HjM` · `zNkkTwdpuIs` · `0RRFu1Ri-_c` · `8M41AttxoLU` | 16-17 dic | ~1.040-1.390 | estudio (antiguo) |

Todos con su portada reaplicada. Límite de YouTube: unas 3 subidas al día (`uploadLimitExceeded` si se pasa).

## Terminados y sin subir (mp4 en la raíz; solo se suben si el usuario lo pide)
| Short | Estado |
|---|---|
| **32 el globo cosido en casa (75,7 s)** | **subido en privado, `pp1fJ7CA_ns`; lo publica el usuario** |
| 28 el tren sin maquinista (49,7 s) | **RECHAZADO por el usuario (24-dic): no subir** |
| 13 Cheliábinsk en 3D (59 s) | listo; prueba de estilo suelta. Escuchar las frases 15 y 16 |
| 14 Sau en 2D pintado (54 s) | listo; el usuario prefirió historias con más gancho. Escuchar la frase 4 |
| 11 apagón · 12 Filomena · 15 Valdivia · 16 Skylab | mp4 en formato antiguo. Guion nuevo escrito (`episodios/GUIONES_NUEVO_FORMATO.md`), sin voces nuevas |
| 09 lotería | caducado (era para el sorteo del 22-dic). Guion nuevo escrito |

## Pendientes pequeños
- Short 10 (cartel «¿Y TÚ, QUÉ HABRÍAS HECHO?»): comparar sus «me gusta» y comentarios por vista con el resto.
- Portadas del 07 y el 10: el texto toca el borde en la cuadrícula. Rehacer solo si el usuario quiere.
- Cierre «síguenos» (desde el 24): medir suscriptores por 1.000 vistas.
- 12: verificar «−12 °C en Getafe» (AEMET) antes de usarlo. 16: ¿multa «a la NASA» o «a EE. UU.»?

## YouTube desde aquí
`token.json` y `client_secret.json` no están en git: en cada sesión nueva hay que autorizar otra vez (`CONTINUAR_EN_OTRA_CUENTA.md`). El permiso del 25-dic es
el completo: subir, portada, datos y comentar. Caduca a los pocos días («invalid_grant»): se renueva con `yt-auto publish autorizar`. Fijar comentarios, solo el usuario en Studio.
