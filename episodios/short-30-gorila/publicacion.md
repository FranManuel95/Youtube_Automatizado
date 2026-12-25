# Paquete de publicación · Short 30 «Cayó al foso de los gorilas… ¡que no se despierte! 🦍😱»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público.

Archivo: `short30_final.mp4` (raíz del repo). **Público desde el 25-dic, 21:59 UTC (lo publicó el usuario), con portada reaplicada y comentario del usuario:** `3-zpjZfISqw` (https://studio.youtube.com/video/3-zpjZfISqw/edit).
- **Formato:** «historia primero», 38 planos dibujados por código en **corte limpio**, sin IA: siempre el mismo foso, con la gente arriba
  (`animacion/src/mascotas/gorila_set.tsx`, `gorila_planos.tsx` y `gorila_planos2.tsx`).
- **Gancho:** en el fotograma 0 el gorila acerca la mano al niño dormido y se oye «¡Que no se despierte!». El final vuelve ahí (bucle).
- **Primera prueba de «contar con tensión»** (`FLUJO.md` §2): la regla se dice en el segundo 3 (ni moverse, ni gritar) y se rompe del 30 al 35, con los mismos planos.
- **Giro final:** el retrato que daba miedo en el segundo 3 vuelve y ya no lo da; el gorila era padre, y aquel niño hoy también.
- **Mascotas:** un solo plano (1,3 s); el resto de sus frases van en off.
- **Voces:** 24 frases, 500 créditos.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | Gancho = título | Cayó al foso de los gorilas… ¡que no se despierte! 🦍😱 | 54 | La portada y el primer segundo dicen lo mismo |
| 2 | Regla | Con un gorila: ni moverse ni gritar… y tiene 5 años 😱 | 54 | La bomba del segundo 3 |
| 3 | Paradoja | Un niño grita… y el que sale corriendo es el gorila 🦍 | 53 | El giro del segundo 36 |

**A/B recomendado:** 1 · 2.

## 2. Portada

`output/portadas/portada_30_gorila_v1.jpg` (generador `portada.py`, plano `gor_portada`). Subir con
`--portada output/portadas/portada_30_gorila_v1.jpg` y **reaplicarla al hacerlo público**.

- Texto: «5 AÑOS / Y UN GORILA» y sello rojo «¡NO TE MUEVAS!». Zona segura (regla 11): cifra en y 392, segunda línea en 560 y sello
  centrado en 722; sin avisos de `portada_kit`.

## 3. Descripción

```
Tiene 5 años, está inconsciente en el suelo… y un gorila de más de 100 kilos se sienta a su lado. 🦍😱

Zoo de Jersey, 31 de agosto de 1986. Un niño cae al recinto de los gorilas delante de su familia. El macho, Jambo, se acerca, se le queda mirando y le toca la espalda con la mano. Cuando llegan los demás, aparta a una hembra y se coloca entre el niño y el grupo.

Entonces el niño se despierta y grita. Y el que sale corriendo es el gorila, que se lleva dentro a su familia. Otro gorila se queda fuera y un cuidador lo frena con un palo mientras uno de la ambulancia baja a por el niño. Lo sacaron vivo.

Nadie sabe por qué Jambo se portó así. Ya era padre. Aquel niño, hoy, también.

¿Tú qué crees: lo estaba protegiendo? 👇

📚 Fuentes principales
- Jersey Zoo (Durrell): https://www.durrell.org/news/a-timeline-of-gorillas-at-jersey-zoo/
- Jersey Evening Post, 2016: https://jerseyeveningpost.com/news/2016/08/31/the-day-jambo-acted-as-bodyguard-for-boy-who-fell-into-enclosure/
- Jersey Evening Post, 2005: https://jerseyeveningpost.com/news/2005/08/19/memories-of-jambo/
- El relato de su cuidador: https://underthebanyan.blog/2010/09/16/what-gorillas-can-teach-children-about-being-human/
- Wikipedia: https://en.wikipedia.org/wiki/Jambo

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.
Los personajes son dibujos genéricos: no retratan a las personas reales.

#yapaso #gorila #animales #historia #curiosidades #historiasreales #zoo
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares la frase 1 («¡Que no se despierte!») y las frases 7, 10 y 18, que son las que peor entendió el comprobador automático.
- [ ] Revisar que la apertura se entiende sin sonido.
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí** (la subida ya lo envía marcado; comprobarlo).
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: reaplicar la portada, poner el comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** ¿Lo estaba protegiendo… o solo tenía curiosidad? 🦍👇
  - Alternativa: Un gorila de 100 kilos salió corriendo por un grito 😂 ¿Tú habrías aguantado sin moverte? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-30-gorila --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-30-gorila --stage audio --minutes <N> --notes "Escuché las 24 frases"
yt-auto publish review short-30-gorila --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-30-gorila --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
