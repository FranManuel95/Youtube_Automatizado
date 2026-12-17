# Paquete de publicación · Short 19 «Tenían que meter un CUADRADO en un círculo… o se quedaban sin aire 🚀»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short19_final.mp4` (aún no existe: **fase 1 = guion verificado**; voces sin generar, esperan tu OK al coste).
Estructura (regla 10): estudio vestido con el tema y el suceso del gancho en el fotograma 0 → «Bip. Ya pasó.» y portal →
historia → portal → estudio (bucle con el inicio). Detalle en `storyboard.md`.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Títulos con paradoja de acción, sin «Ya pasó», todos ciertos.

| # | Estilo | Título | Car. | Riesgo clickbait |
|---|---|---|---|---|
| 1 | Paradoja (acción) | Tenían que meter un CUADRADO en un círculo… o se quedaban sin aire 🚀 | 68 | bajo |
| 2 | Paradoja (materiales) | Cinta, bolsas y cartón… y SALVARON a 3 astronautas 🚀 | 52 | bajo |
| 3 | Corrección | Nadie dijo «Houston, tenemos un problema»… y esto es lo que pasó 🛰️ | 67 | bajo |

**A/B recomendado**: 1 · 2.

## 2. Portada

Propuesta (la haces tú en Studio): Pieza cuadrada gigante frente a un agujero redondo con una barra «CO₂» en rojo; Bit empujando, Topo con casco espacial y cinta gris en la mano, Chispa con un calcetín; texto **«□ → ○ ?»** grande. Luz roja de alarma. Momento: fotograma 0 o frase 10.

## 3. Descripción

```
¿Meter un cuadrado en un círculo… o quedarte sin aire? En 1970 les pasó a los astronautas del Apolo 13. 🚀

Tras la explosión de un tanque de oxígeno, los tres se refugiaron en el módulo lunar. Pero sus filtros de CO₂ estaban
pensados para dos personas unas 30 horas, y necesitaban aguantar tres personas al menos cuatro días. Los filtros de
sobra, los de la nave principal, eran cuadrados y no encajaban. Desde Houston idearon un adaptador con lo que había a
bordo: cinta, bolsas de plástico, cartón y la manguera de un traje. (Y no: la frase real fue «Houston, hemos tenido un
problema».)

📚 Fuentes
- NASA, Apollo Lunar Surface Journal: «Apollo 13 LiOH Canister Adapter».
- NASA, Apollo Flight Journal, Apolo 13, día 4: «The Mailbox».
- NASA History: «Houston, We've Had a Problem».
- NASA SP-350, «Apollo Expeditions to the Moon», capítulo 13.
- Smithsonian, Museo Nacional del Aire y el Espacio: maqueta del filtro de hidróxido de litio del Apolo 13.

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #apolo13 #nasa #espacio #curiosidades #historiasreales
```

## 4. Lista antes de hacerlo público

- [ ] Abrir a mano las fuentes del guion (`guion.md`).
- [ ] Escuchar con auriculares «Houston», «módulo lunar» y la cifra «treinta horas».
- [ ] Revisar que la apertura en frío se entiende sin sonido (fotogramas 0-30).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-19-apolo13 --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-19-apolo13 --stage audio --minutes <N> --notes "Escuché las 15 frases"
yt-auto publish review short-19-apolo13 --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-19-apolo13 --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
