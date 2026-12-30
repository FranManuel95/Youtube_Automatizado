# Paquete de publicación · Short 35 «Su primer vuelo en ala delta… ¡y nadie lo enganchó! 🪂😱»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público.

**Público desde el 30-dic-2026, 19:13 UTC (lo publicó el usuario; portada reaplicada y comentario suyo puesto): `usEbVugye1I`** (https://studio.youtube.com/video/usEbVugye1I/edit), con el título 1.

Archivo: `short35_final.mp4` (raíz del repo), 57,2 s.
- **Formato:** «historia primero», 37 planos dibujados por código en **corte limpio**, sin IA (`animacion/src/mascotas/ala_set.tsx` y `ala_planos*.tsx`).
- **Gancho:** en el fotograma 0 él cuelga de una mano bajo el ala y se oye «¡No te sueltes!». En la frase 2, que pasó de verdad y quién es, con el rótulo «HISTORIA REAL». El último plano es el mismo encuadre, ya enganchado (bucle).
- **Lo que prueba este vídeo:** una sola pregunta desde el primer segundo hasta el 43 (¿aguanta la mano?), con el gancho amarillo suelto a la vista casi todo el rato, y un final que le da la vuelta a la primera imagen.
- **Giros:** no hay suelo (s 9) · suben en vez de bajar (s 20) · se resbala (s 28) · bajan demasiado deprisa (s 36) · se suelta al tocar la hierba (s 43) · vuelve a volar (s 51).
- **Mascotas:** un solo plano (1,6 s); sus tres frases van en off.
- **Voces:** 20 frases, unos 521 créditos.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de `guion.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | Lo increíble | Su primer vuelo en ala delta… ¡y nadie lo enganchó! 🪂😱 | 55 | Se entiende el peligro sin explicar nada |
| 2 | Lo que está en juego | 2 minutos colgado de un ala delta… ¡con una mano! ✋😱 | 53 | La cifra y la imagen del fotograma 0 |
| 3 | Giro | Ya no había suelo… y nadie lo había enganchado 🪂😨 | 50 | El momento en que lo descubren |

**A/B recomendado:** 1 · 2.

## 2. Portada

`output/portadas/portada_35_ala_delta_v1.jpg` (generador `portada.py`, plano `ala_portada`). Subir con
`--portada output/portadas/portada_35_ala_delta_v1.jpg` y **reaplicarla al hacerlo público**.

- Texto: «¡SIN ATAR!» y sello rojo «¡NO TE SUELTES!». Debajo, él colgando de una mano y el piloto intentando alcanzarlo.
- Zona segura (regla 11): texto grande en y 436 y sello centrado en 648.

## 3. Descripción

```
Historia real: su primer vuelo en ala delta… y al piloto se le olvidó engancharlo. Lo descubren los dos cuando ya no hay suelo. 🪂😱

Interlaken, Suiza, 2018. Un turista se cuelga de la barra con una mano y con la otra se agarra al piloto. El piloto lo sujeta del arnés y vuela con la mano que le queda. Intenta bajar enseguida, pero el viento los sube. Él se va resbalando, hasta que solo alcanza la pierna del piloto y los dedos se le abren.

Por fin aparece un prado. Bajan a unos setenta kilómetros por hora, y la barra se le escapa justo al tocar la hierba. Aguantó dos minutos y catorce segundos. Salió con la muñeca rota y un bíceps desgarrado.

Y antes de un año volvió a Interlaken a volar. Esta vez, enganchado.

¿Tú habrías vuelto a subirte? 👇

📚 Fuentes principales
- El relato del propio turista (2018)
- swissinfo y 1815.ch (agencia suiza)
- CBS News, Good Morning America (ABC), AP, UPI y Time
- CNN Travel y Fox 13 (la vuelta a Interlaken)

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.
Los personajes son dibujos genéricos: no retratan a las personas reales.

#yapaso #historia #aladelta #supervivencia #suiza #curiosidades #historiasreales
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares la frase 3 («engancharlo», segundo 6), la 13 («¡Esa mano no!», segundo 33) y la 15 («Calcula que…», segundo 39): el comprobador duda en una palabra de cada una. Repetir la 3 cuesta unos 20 créditos.
- [ ] Revisar que la apertura se entiende sin sonido.
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí** (la subida ya lo envía marcado; comprobarlo).
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: reaplicar la portada, poner el comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** Él mismo dijo que el piloto hizo todo lo que pudo por salvarlo 🪂 Y menos de un año después volvió a Interlaken a volar. ¿Tú habrías vuelto a subirte? 👇
  - Alternativa: Dos minutos y catorce segundos colgado de una mano ✋ ¿Cuánto aguantarías tú? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-35-ala-delta --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-35-ala-delta --stage audio --minutes <N> --notes "Escuché las 20 frases"
yt-auto publish review short-35-ala-delta --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-35-ala-delta --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
