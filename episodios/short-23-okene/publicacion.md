# Paquete de publicación · Short 23 «Fue a sacar cuerpos de un barco hundido… y una MANO le agarró 🫧»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short23_final.mp4` (raíz del repo). **Público desde el 20-dic: `Mk05lEtrSZM`** (título #1, portada v1 reaplicada, comentario del canal puesto).
- **Formato:** «historia primero», como el 17 v5 y el 22. Sin estudio, sin portales y sin gags. **Tono serio:** murieron 11 personas.
  Bit narra; Chispa y Topo, con traje de buzo, preguntan. Okene sale como silueta sin rasgos.
- **Voces:** 17 frases, 529 créditos.
- **Auditoría:** 63,8 s · −14,2 LUFS · pico −3,5 dBTP · 19 cortes · cine APTA. Dos avisos:
  - dura más de 60 s (como el 22: segunda prueba de 60-75 s);
  - hay 7,6 s sin corte fuerte desde el segundo 4,6 (render 3D del 20-dic).

**Qué medir tras publicarlo:** la retención frente al 22 (mismo largo) y si la gente se queda hasta el «¡VIVO!» (segundo 48).

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Por qué |
|---|---|---|---|
| 1 | Gancho visual | Fue a sacar cuerpos de un barco hundido… y una MANO le agarró 🫧 | Es la primera frase del vídeo: título y gancho coinciden |
| 2 | Cifra + paradoja | 3 DÍAS en el fondo del mar… respirando de una BURBUJA 🫧 | Cifra concreta («casi tres días», ~62 h) |
| 3 | Situación | Su barco se hundió con él dentro… y siguió respirando 3 DÍAS 🌊 | Más directo, menos misterio |

**A/B recomendado:** 1 · 2.

## 2. Portada

**Hecha (v1):** `output/portadas/portada_23_okene_v2.png` (generador `portada.py`; recorte de Chispa con `portada_personaje.json`).
Subir con `--portada output/portadas/portada_23_okene_v2.png` y **reaplicarla al hacerlo público**.

**Composición:** agua oscura, el haz de una linterna en diagonal y una mano abierta que sale de la sombra hacia la luz;
Chispa con traje de buzo, asustada; «3 DÍAS / BAJO EL MAR» y sello rojo «¿Y SEGUÍA VIVO?».

## 3. Descripción

```
Un buzo bajó a sacar cuerpos de un barco hundido… y una mano le agarró. 🫧

Mayo de 2013, frente a la costa de Nigeria. El remolcador Jascon-4 volcó de madrugada con 12 personas a bordo. El
cocinero, Harrison Okene, estaba en el baño. A oscuras y con el agua entrando, encontró un hueco donde todavía quedaba
aire: el barco volcado hizo de campana, como un vaso boca abajo metido en el agua, a unos 30 metros de profundidad.
Aguantó casi tres días (unas 62 horas) hasta que unos buzos que ya solo buscaban cuerpos lo encontraron. Después pasó
otros dos días y medio en una cámara de descompresión. De los 12 tripulantes, fue el único superviviente.

📚 Fuentes
- ABC News, «Man Survives Nearly 3 Days Submerged in Capsized Boat» (2013).
- National Geographic, «The Science Behind Man Surviving Underwater for Three Days» (2013).
- South China Morning Post, «Nigerian tugboat cook survives three days in air bubble» (2013).
- News24, «SA divers save man from horror fate» (2013).

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #quepasariasi #curiosidades #datoscuriosos #historiasreales #supervivencia #naufragio
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares «Harrison Okene» (segundo 12; Whisper oye «Harry Sonoken») y «Okene le agarró»
      (segundo 48; Whisper oye «Poquenele agarró»). Rehacer una frase cuesta unos 15-38 créditos, solo con tu OK.
- [ ] Abrir a mano las fuentes del guion (`guion.md`, tabla de verificación).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: comentario del canal (se puede poner por API) y fijarlo en Studio.
  - **Comentario propuesto:** Tres días a oscuras en el fondo del mar… ¿tú habrías aguantado? 👇
  - Alternativa: ¿Qué es lo primero que habrías hecho al ver la luz de la linterna? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-23-okene --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-23-okene --stage audio --minutes <N> --notes "Escuché las 17 frases"
yt-auto publish review short-23-okene --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-23-okene --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
