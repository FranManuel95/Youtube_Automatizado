# Paquete de publicación · Short 33 «La sacó de las arenas movedizas… ¡y se hundió ÉL! 🥶😱»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público.

Archivo: `short33_final.mp4` (raíz del repo), 59,3 s.
- **Formato:** «historia primero», 48 planos dibujados por código en **corte limpio**, sin IA (`animacion/src/mascotas/arenas_set.tsx`, `arenas_planos.tsx`, `arenas_planos2.tsx` y `arenas_planos3.tsx`).
- **Gancho:** en el fotograma 0 un hombre se duerme de pie en un arroyo helado, con la pierna metida en la arena, y se oye «¡No te duermas!». El final vuelve ahí (bucle).
- **Lo que prueba este vídeo:** entre los segundos 3 y 8 no se explica nada; todo empeora (la pierna no sale → la mano también se hunde → no hay nadie). Objetivo: ≥ 70 % visto.
- **Giros:** la sacó a ella y se hundió él (s 15) · ve cosas que no están (s 29) · se duerme y cae (s 34) · ¿es de verdad? (s 39) · el helicóptero no puede llegar (s 51).
- **Mascotas:** un solo plano (1,2 s); el resto de sus frases van en off.
- **Voces:** 23 frases, 504 créditos.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | Paradoja | La sacó de las arenas movedizas… ¡y se hundió ÉL! 🥶😱 | 55 | Cuenta el primer giro y deja abierta la pregunta: ¿salió? |
| 2 | Lo que está en juego | Si se duerme, cae al agua helada… y lleva OCHO horas atrapado 🥶 | 65 | Es lo mismo que dicen la portada y el primer segundo |
| 3 | Pregunta abierta | 8 horas atrapado en arenas movedizas… ¿ese que viene es de verdad? 😳 | 70 | La duda del segundo 39, sin contar el final |

**A/B recomendado:** 1 · 2.

## 2. Portada

`output/portadas/portada_33_arenas_v1.jpg` (generador `portada.py`, plano `are_portada`). Subir con
`--portada output/portadas/portada_33_arenas_v1.jpg` y **reaplicarla al hacerlo público**.

- Texto: «8 HORAS» y sello rojo «¡NO TE DUERMAS!». Debajo, su cara helada con los ojos a medio cerrar y la pierna metida en la arena.
- Zona segura (regla 11): cifra en y 424 y sello centrado en 628. Mirada a tamaño de cuadrícula: el texto entra entero y se ven la cara y la pierna.

## 3. Descripción

```
Lleva ocho horas atrapado en arenas movedizas, de noche y nevando. Y si se duerme, cae al agua helada. 🥶😱

Parque de Zion, Estados Unidos, febrero de 2019. Una pareja cruza un arroyo. Ella se hunde, él la saca… y es su pierna la que se queda atrapada. Cavan, pero la arena vuelve a cerrarse al instante. No hay cobertura. Ella le deja ropa de abrigo y se va sola a por ayuda, unas tres horas a pie.

Pasaron ocho. Empezó a ver cosas que no estaban, se quedó dormido y cayó hacia atrás. Clavó un palo y aguantó. Entonces vio una luz, y esta vez sí era de verdad.

Cuatro rescatadores tardaron dos horas en sacarle la pierna, y la nieve obligó a pasar la noche allí mismo. Al día siguiente se abrió un hueco en las nubes y lo subieron en helicóptero. Se recuperó.

¿Tú habrías aguantado despierto? 👇

📚 Fuentes principales
- National Park Service (Zion): nota oficial del rescate
- Policía de Utah (DPS), que hizo el rescate en helicóptero
- Sus entrevistas en ABC, NBC y CBS
- Fox 13 (Utah), Deseret News y Associated Press
- Reader's Digest: su relato en primera persona

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.
Los personajes son dibujos genéricos: no retratan a las personas reales.

#yapaso #historia #arenasmovedizas #supervivencia #rescate #zion #curiosidades #historiasreales
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares la frase 13 («¡Y se cae!», segundo 34): empieza con un susto y el comprobador duda con ella. Repetirla cuesta unos 9 créditos.
- [ ] Revisar que la apertura se entiende sin sonido.
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí** (la subida ya lo envía marcado; comprobarlo).
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: reaplicar la portada, poner el comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** Ocho horas de pie, helado y sin poder dormirse 🥶 ¿Tú habrías aguantado? 👇
  - Alternativa: Ella anduvo sola para salvarlo, en pleno invierno 👏 ¿A quién llamarías tú primero? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-33-arenas --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-33-arenas --stage audio --minutes <N> --notes "Escuché las 23 frases"
yt-auto publish review short-33-arenas --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-33-arenas --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
