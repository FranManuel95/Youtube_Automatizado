# Paquete de publicación · Short 19 v2 «Este invento de CINTA salvó a 3 astronautas 🚀»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público.

Archivo: `short19_final.mp4` (raíz del repo).

**Subido en PRIVADO el 21-dic:** `ddVUZ50LdT8` (https://studio.youtube.com/video/ddVUZ50LdT8/edit), título 1 y portada v1.
- **Formato:** «historia primero», como el 17 v5, el 22 y el 23. Sin estudio, sin portales y sin gags.
  Bit narra; Chispa y Topo, con casco de astronauta, preguntan. Los astronautas y la gente de Houston son siluetas sin
  rasgos. Todo el dibujo es SVG por código (`animacion/src/mascotas/apolo.tsx`), sin IA.
- **Gancho reforzado:**
  - en el fotograma 0, la caja de cinta flota en la cabina a oscuras con la alarma roja a tope;
  - la frase 1 dura 2,8 s;
  - hay un cambio de plano en el segundo 1,6 y otro en el 3,2 (Chispa).
  - El final vuelve a esa cabina (bucle).
- **Voces:** 18 frases, 459 créditos (v1 archivada en `output/archivo/short-19-v1-estudio/`).
- **Auditoría:** ver ESTADO.md (se rellena tras el render final).

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | Gancho = título | Este invento de CINTA salvó a 3 astronautas 🚀 | 45 | Es la primera frase del vídeo y la portada dice lo mismo |
| 2 | Paradoja (acción) | Tenían que meter un CUADRADO en un círculo… o se quedaban sin aire 🚀 | 68 | El giro del segundo 33 |
| 3 | Paradoja (materiales) | Cinta, bolsas y cartón… y SALVARON a 3 astronautas 🚀 | 52 | Lista concreta de materiales |

**A/B recomendado:** 1 · 2.

## 2. Portada

**Hecha (v1):** `output/portadas/portada_19_apolo13_v1.jpg` (generador `portada.py`; recorte de Chispa con
`portada_personaje.json`). Subir con `--portada output/portadas/portada_19_apolo13_v1.jpg` y **reaplicarla al hacerlo
público**.

**Composición:**
- El fondo es la cabina del módulo lunar con la alarma roja y la caja de cinta flotando: es el misterio del fotograma 0.
- Texto: «3 VIDAS / CON CINTA» y sello rojo «¿EN EL ESPACIO?».
- Chispa con casco, asombrada, mira hacia la caja.

Zona segura (regla 11): cifra centrada en y 330, segunda línea en 510, sello centrado en 1270. Sin avisos de
`portada_kit`; comprobada con el recorte de la cuadrícula del canal (x 54-1026, y 150-1767).

## 3. Descripción

```
Este invento de cinta salvó a tres astronautas. 🚀

Abril de 1970. El Apolo 13 iba camino de la Luna cuando explotó un tanque de oxígeno. Los tres astronautas se
refugiaron en el módulo lunar, como en un bote salvavidas. Pero sus filtros de dióxido de carbono estaban pensados
para dos personas unas 30 horas, y necesitaban aguantar tres personas al menos cuatro días. En la nave grande había
filtros de sobra… pero eran cuadrados, y el hueco del módulo lunar era redondo.

En Houston idearon un adaptador con lo que había a bordo: cinta, bolsas de plástico, cartón y la manguera de un traje.
El CapCom Joe Kerwin se lo dictó a Jack Swigert por radio, paso a paso, durante una hora. Para tapar un hueco, Kerwin
llegó a proponer un trozo de calcetín; al final usaron un trozo de toalla. Lo llamaron «el buzón», y funcionó: el
CO₂ bajó y volvieron los tres. El buzón original se quedó en el módulo lunar, que soltaron antes de entrar en la
atmósfera.

(Y no: la frase real fue «Houston, hemos tenido un problema».)

📚 Fuentes
- NASA, «Apollo 13: Mission Details».
- NASA, Apollo Lunar Surface Journal, «A13 LiOH Adapter».
- NASA, Apollo Flight Journal, Apolo 13, día 4: «Building the CO2 Adapter».
- NASA SP-350, «Apollo Expeditions to the Moon», capítulo 13.
- NASA, «Apollo 13 Lunar Module 'Mail Box'».
- Smithsonian NASM, «Conserving the Creativity that Saved the Apollo 13 Astronauts».
- NASA Science, «Apollo XIII Spacecraft — Splashdown — South Pacific Ocean».

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #apolo13 #nasa #espacio #curiosidades #historiasreales
```

Las URL de las fuentes están en `guion.md` § «Fuentes para la descripción» (pegarlas si quieres enlaces).

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares estas tres frases. Rehacer una cuesta unos 15-46 créditos, y solo se hace con tu OK.

  | Frase | Segundo | Palabras dudosas | Qué oye Whisper |
  |---|---|---|---|
  | 3 | ≈ 6,5 | «Abril» | «Abil» o «Abel» (los dos modelos) |
  | 13 | ≈ 40 | «había» | «vía» o «veía» |
  | 13 | ≈ 41 | «cinta» | «Finta» |
  | 5 | ≈ 13 | «refugian» | «refugien» (leve) |
- [ ] Revisar que la apertura se entiende sin sonido (fotogramas 0-90).
- [ ] Abrir a mano las fuentes del guion (`guion.md`, tabla de verificación).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: comentario del canal (se puede poner por API) y fijarlo en Studio.
  - **Comentario propuesto:** Cinta, bolsas, cartón y una manguera… ¿Qué habrías usado tú para salvarlos? 🚀👇
  - Alternativa: ¿Sabías que la frase real fue «Houston, hemos tenido un problema»? ¿Qué historia del espacio quieres ver? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-19-apolo13 --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-19-apolo13 --stage audio --minutes <N> --notes "Escuché las 18 frases"
yt-auto publish review short-19-apolo13 --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-19-apolo13 --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
