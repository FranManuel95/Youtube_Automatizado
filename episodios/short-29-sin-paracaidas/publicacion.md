# Paquete de publicación · Short 29 «Saltó de un avión SIN paracaídas… ¿se salva? 🔥😱»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público.

Archivo: `short29_final.mp4` (raíz del repo). **Público desde el 25-dic, 15:34 UTC (lo publicó el usuario), con portada v2 reaplicada y comentario del usuario:** `_BUDPvro5fo` (https://studio.youtube.com/video/_BUDPvro5fo/edit).
- **Formato:** «historia primero», 32 planos dibujados por código en **corte limpio**, sin IA: la cola del avión siempre en corte
  (`animacion/src/mascotas/salto_set.tsx`, `salto_planos.tsx` y `salto_tierra.tsx`).
- **Gancho:** en el fotograma 0 está agarrado al borde de la cola, sobre el vacío, con el fuego detrás. El final vuelve ahí (bucle).
- **Dudas:** «¿salta?» se cierra a mitad y la releva «¿está vivo?». Giro final: el paracaídas quemado es su prueba.
- **Versión 2 (25-dic):** 46 s; Topo y Chispa salen en un solo plano (antes 7) y la historia la lleva la cara de él.
- **Voces:** 18 frases de las 22 ya pagadas (370 créditos); la v2 no gastó nada.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | Gancho = título | Saltó de un avión SIN paracaídas… ¿se salva? 🔥😱 | 48 | La portada y el primer segundo dicen lo mismo |
| 2 | Dilema | Quemarse o saltar sin paracaídas 🔥 | 34 | La decisión del segundo 11 |
| 3 | Paradoja | Cayó 5.500 metros… y nadie le creyó 😳 | 38 | El segundo giro |

**A/B recomendado:** 1 · 2.

## 2. Portada

**Hecha (v2, mismo cielo que el vídeo):** `output/portadas/portada_29_salto_v2.jpg` (generador `portada.py`, plano `sal_portada`). Subir con
`--portada output/portadas/portada_29_salto_v2.jpg` y **reaplicarla al hacerlo público**.

- Texto: «5.500 METROS / SIN PARACAÍDAS» y sello rojo «¿SE SALVA?». Zona segura (regla 11): cifra en y 366, segunda línea en 522 y sello
  centrado en 702; sin avisos de `portada_kit`.

## 3. Descripción

```
Su avión ardía a 5.500 metros… y su paracaídas también. 🔥😱

Alemania, noche del 24 de marzo de 1944. Un artillero de 21 años va solo en la cola de un bombardero en llamas. Va a por su paracaídas y lo encuentra ardiendo. Le quedan dos opciones: quemarse o saltar sin nada. Salta.

Las ramas de los árboles y la nieve profunda frenan la caída. Mueve un brazo, el otro, las piernas: está vivo, con una pierna torcida. Lo capturan y nadie se cree su historia, hasta que aparece su paracaídas quemado entre los restos del avión. Le dieron un papel que certificaba que era verdad.

De los siete que iban a bordo sobrevivieron tres.

¿Tú habrías saltado?

📚 Fuentes principales
- RAF Museum: https://www.rafmuseum.org.uk/blog/the-indestructible-alkemade/
- Smithsonian Air & Space: https://www.smithsonianmag.com/air-space-magazine/parachuteless-freaks-170764598/
- IBCC Digital Archive (Universidad de Lincoln): https://ibccdigitalarchive.lincoln.ac.uk/collections/document/48936
- Wikipedia: https://en.wikipedia.org/wiki/Nicholas_Alkemade

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.
Los personajes son dibujos genéricos: no retratan a las personas reales.

#yapaso #supervivencia #aviones #historia #curiosidades #historiasreales #paracaidas
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares la frase 1 («¡No lleva paracaídas!»): es lo primero que se oye.
- [ ] Revisar que la apertura se entiende sin sonido.
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí** (la subida ya lo envía marcado; comprobarlo).
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: reaplicar la portada, poner el comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** Quemarte o saltar sin paracaídas… ¿tú qué habrías hecho? 🔥👇
  - Alternativa: Cae de un avión y se tuerce una pierna 😂 ¿Tú le habrías creído? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-29-sin-paracaidas --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-29-sin-paracaidas --stage audio --minutes <N> --notes "Escuché las 18 frases"
yt-auto publish review short-29-sin-paracaidas --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-29-sin-paracaidas --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
