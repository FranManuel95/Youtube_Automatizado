# Paquete de publicación · Short 33 v3 «La sacó de las arenas movedizas… ¡y se hundió ÉL! 🥶😱»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público.

**Público desde el 28-dic-2026, 21:18 UTC (lo publicó el usuario; portada reaplicada): `mkGyLNETbW0`** (https://studio.youtube.com/video/mkGyLNETbW0/edit).

Archivo: `short33_final.mp4` (raíz del repo), 62,7 s. Es la **v3**: la v1 se rechazó el 28-dic por cómo contaba la historia, y la v2 no decía quiénes son ni que es real (`guion_v2.md`).
- **Formato:** «historia primero», 47 planos dibujados por código en **corte limpio**, sin IA (`animacion/src/mascotas/arenas_set.tsx` y `arenas_planos*.tsx`).
- **Gancho:** en el fotograma 0 ella tiene la pierna metida en la arena y él le tiende la mano; se oye «¡Dame la mano!». Enseguida, la voz dice que pasó de verdad y quiénes son, con el rótulo «HISTORIA REAL». El último plano son los instantes de antes (bucle).
- **Lo que prueba este vídeo:** contada en orden, con frases enteras, una sola duda (¿llegó ella?) y un solo final. Comparar su curva con la del 30, el 31 y el 32.
- **Giros:** la saca y se hunde él (s 9) · le pide que lo deje allí (s 16) · han pasado ocho horas y no vuelve nadie (s 27) · se duerme y cae (s 34) · ¿es real? (s 43) · ella lo sacó a él (s 60).
- **Mascotas:** un solo plano (1,4 s); el resto de sus frases van en off.
- **Voces:** 21 frases, 612 créditos (la v1 costó 504).

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en las tablas de `guion.md` y `guion_v2.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | Paradoja | La sacó de las arenas movedizas… ¡y se hundió ÉL! 🥶😱 | 52 | Cuenta el primer giro y deja abierta la pregunta: ¿salió? |
| 2 | Lo que está en juego | Le pidió que lo dejara allí, atrapado en arenas movedizas 🥶 | 59 | La decisión más dura; no cuenta cómo acaba |
| 3 | Pregunta abierta | Se fue a por ayuda… y pasaron OCHO horas. ¿Llegó? 😳 | 51 | La duda que sostiene el vídeo |

**A/B recomendado:** 1 · 2.

## 2. Portada

`output/portadas/portada_33_arenas_v2.jpg` (generador `portada.py`, plano `are_portada2`). Subir con
`--portada output/portadas/portada_33_arenas_v2.jpg` y **reaplicarla al hacerlo público**.

- Texto: «LA SACÓ» y sello rojo «¡Y SE HUNDIÓ ÉL!». Debajo, él gritando con la pierna tragada por la arena y la mano de ella llegando.
- Zona segura (regla 11): texto grande en y 424 y sello centrado en 628. Mirada a tamaño de cuadrícula: el texto entra entero y se ven la cara, la mano y la pierna.

## 3. Descripción

```
Historia real: la sacó a ella de las arenas movedizas… y se hundió él. Y entonces le pidió lo más difícil: que lo dejara allí. 🥶😱

Parque de Zion, Estados Unidos, febrero de 2019. Una pareja va de excursión, cruza un arroyo y ella se hunde. Él consigue sacarla, pero es su pierna la que se queda atrapada. Cavan, y la arena vuelve a cerrarse al instante. No hay cobertura. Ella le deja ropa de abrigo y se va sola: unas tres horas a pie.

Pasaron ocho. Se hizo de noche y nevó. Él vio cosas que no eran reales, se quedó dormido y cayó al agua. Clavó un palo y aguantó. Entonces vio venir a alguien, y esta vez era de verdad: ella había llegado.

Cuatro rescatadores tardaron dos horas en sacarle la pierna. La nieve los obligó a pasar la noche allí mismo, y al día siguiente lo subieron en helicóptero. Él se recuperó.

¿Tú lo habrías dejado allí para ir a por ayuda? 👇

📚 Fuentes principales
- National Park Service (Zion): nota oficial del rescate
- Policía de Utah (DPS), que hizo el rescate en helicóptero
- Las entrevistas de los dos en ABC, NBC y CBS
- Fox 13 (Utah), KSL, Deseret News y Associated Press
- Reader's Digest: el relato de él en primera persona

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.
Los personajes son dibujos genéricos: no retratan a las personas reales.

#yapaso #historia #arenasmovedizas #supervivencia #rescate #zion #curiosidades #historiasreales
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares la frase 3 («Él tira de ella», segundo 5): el comprobador entiende «pira». Repetirla cuesta unos 22 créditos.
- [ ] Revisar que la apertura se entiende sin sonido.
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí** (la subida ya lo envía marcado; comprobarlo).
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: reaplicar la portada, poner el comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** Y aún faltaba una noche: la tormenta no dejó volar al helicóptero y tuvieron que dormir en el cañón, bajo la nieve 🥶 ¿Tú lo habrías dejado allí para ir a por ayuda? 👇
  - Alternativa: Él la sacó a ella, y ella anduvo sola hasta pedir ayuda 👏 ¿A quién llamarías tú primero? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-33-arenas --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-33-arenas --stage audio --minutes <N> --notes "Escuché las 21 frases"
yt-auto publish review short-33-arenas --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-33-arenas --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
