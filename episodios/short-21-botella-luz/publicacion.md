> **SUBIDO en PRIVADO el 18-dic: `yFjm1AL2YmA`** (53,1 s) con la portada `portada_21_botella_v1.png` («1 BOTELLA ¿Y DA LUZ?») y el título 1. Contenido sintético marcado. Falta tu revisión en Studio antes de hacerlo público; el comentario se pone cuando esté público (a mano, o por API tras re-autorizar con `force-ssl`).

# Paquete de publicación · Short 21 «Inventó una luz que no gasta NADA… y nunca se hizo rico 💡»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short21_final.mp4` (motor de cine, ~53 s, 1080×1920).
Estructura (regla 10): estudio a oscuras con la botella del techo dando luz en el fotograma 0 («SIN ENCHUFE · ¿Y DA
LUZ?») → «Bip. Ya pasó.» y portal → Brasil 2002 (barrio, casa, tejado, mapa, coche de 1974) → portal → estudio a
oscuras, donde se enciende la misma botella (bucle). Detalle plano a plano en `planificacion.md`.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Títulos con paradoja de acción, sin «Ya pasó», todos ciertos (fuente: BBC 2013).

| # | Estilo | Título | Car. | Riesgo clickbait |
|---|---|---|---|---|
| 1 | Paradoja (dinero) | Inventó una luz que no gasta NADA… y nunca se hizo rico 💡 | 57 | bajo |
| 2 | Paradoja (problema) | Se quedó sin luz… y lo arregló con una BOTELLA de agua 💡 | 56 | bajo |
| 3 | Revelación | Una BOTELLA de agua… que alumbra como una bombilla 💡 | 51 | bajo |
| 4 | Cifra | Una botella de 1 $… y hoy alumbra 140.000 casas 💡 | 49 | **medio**: la cifra es de 2013 y solo de Filipinas; mejor no usarlo |

**A/B recomendado**: 1 · 2.

«No gasta nada» se refiere a electricidad (es luz del sol); cada botella costaba alrededor de 1 $ (BBC). Por eso la
portada no usa «0 €».

## 2. Portada (hecha desde cero)

- `output/portadas/portada_21_botella_v1.png`: **«1 BOTELLA» + sello «¿Y DA LUZ?»**.
- `output/portadas/portada_21_botella_v2.png`: **«SIN ENCHUFE» + sello «¿Y DA LUZ?»** (repite la tarjeta del fotograma 0).

Las dos: habitación a oscuras, tejado de chapa, la botella encendida atravesando el tejado, cono de luz con polvo y
Topo boquiabierto mirando hacia arriba. Script: `episodios/short-21-botella-luz/portada.py`; recorte de Topo con
`portada_personaje.py` (ajustes en `portada_personaje.json`).

## 3. Descripción

```
¿Una botella de agua que alumbra como una bombilla… sin enchufe? En 2002 lo inventó Alfredo Moser, un mecánico de Uberaba (Brasil). 💡

Durante los apagones de 2002, en su ciudad solo las fábricas tenían luz. Moser llenó una botella de plástico de dos
litros con agua y dos tapones de lejía (para que no salieran algas), la encajó en un agujero del tejado y dejó que el
sol hiciera el resto: según él, entre 40 y 60 vatios, según lo fuerte que pegue el sol. De noche no alumbra.
Cada botella costaba alrededor de un dólar. En 2013 la idea ya estaba en unos 15 países más, y solo en Filipinas había
140.000 casas con su lámpara. Él siguió viviendo en su casa sencilla, con su coche de 1974: «Dios le dio el sol a
todo el mundo, y la luz es para todos».

📚 Fuente
- BBC News Magazine / BBC World Service, Gibby Zobel (2013): «Alfredo Moser: Bottle light inventor proud to be poor».
  https://www.bbc.com/news/magazine-23536914

⚠️ Te lo contamos, no es un tutorial: no hagas agujeros en el tejado ni manipules lejía por tu cuenta.
🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #historiasreales #brasil #inventos #curiosidades #datoscuriosos
```

## 4. Lista antes de hacerlo público

- [ ] Abrir a mano la fuente (BBC) y repasar la tabla de verificación de `guion.md`.
- [ ] Escuchar con auriculares las frases 08 («lejía»), 10 («enchufe»), 14 («Costaba») y 17 («Seguía», «dio»): Whisper
      las oye raras. Si alguna suena mal, se rehace solo esa (≈30-50 créditos cada una, con tu OK).
- [ ] Revisar que la apertura se entiende sin sonido (fotogramas 0-30).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** Si inventaras algo así, ¿intentarías hacerte rico… o lo dejarías libre para todos? 👇
  - Alternativa: ¿Conocías las botellas de luz? ¿Las has visto en algún tejado? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-21-botella-luz --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-21-botella-luz --stage audio --minutes <N> --notes "Escuché las 18 frases"
yt-auto publish review short-21-botella-luz --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-21-botella-luz --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
