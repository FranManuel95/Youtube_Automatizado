# Motor de animación de «Tinta y Tiempo»

Animación 2D hecha 100 % con código (Remotion + SVG): personaje narrador
**Tinto**, escenarios planos, cámara, transiciones de mancha de tinta y
tarjetas de datos sincronizadas con las palabras de la locución. Coste de
generación: 0 €. Sin vídeo IA.

## Flujo de un episodio

1. **Guion verificado** en `episodios/<ep>/guion.md`, con bloques `[ESCENA N · nombre]`
   y ficha de verificación (regla 6 de `CLAUDE.md`, skill `fact-check-datos`).
2. **Voz + línea de tiempo** (local, Piper):
   ```bash
   python herramientas/preparar_voz.py ../episodios/<ep>/guion.md public/<ep> --modelo es_ES-davefx-medium.onnx --escala 1.15
   ```
   Genera `voz.wav`, `linea_tiempo.json` (escenas → frases → palabras) y
   `envolvente.json` (apertura de boca por fotograma).
   Para pasar a ElevenLabs: sustituir `voz.wav` y regenerar los tiempos.
3. **Escenas** en `src/escenas.tsx`: cada escena dibuja su SVG y usa
   `m('palabra')` para que algo aparezca justo cuando el narrador dice esa palabra.
4. **Revisión rápida**: `node herramientas/fotogramas.mjs <carpeta> 0.6` → un
   fotograma por escena (montar hoja de contactos con ffmpeg `tile`).
5. **Render**: `npx remotion render src/index.ts Piloto01 out/piloto01.mp4 --concurrency=4`
   (el navegador lo resuelve `herramientas/navegador.mjs`; en la nube de Claude, `--browser-executable=` con el Chromium de `/opt/pw-browsers`).
6. **Subtítulos**: `python herramientas/subtitulos.py public/<ep>/linea_tiempo.json out/<ep>.srt`.
7. **Revisión humana obligatoria** y retoque en Cupcut / `edicion-de-video` antes de publicar.

## Archivos

| Archivo | Qué hay |
|---|---|
| `src/estilo.ts` | Paleta y fuentes del canal (única fuente de colores) |
| `src/Tinto.tsx` | El narrador: 5 poses, parpadeo, balanceo, boca según la voz |
| `src/piezas.tsx` | Piezas reutilizables: edificios, mar, tanque, personas, ola, tarjetas, periódico… |
| `src/escenas.tsx` | Escenas del piloto 01 |
| `src/Episodio.tsx` | Ensambla escenas, cámara, transiciones, audio y textura de papel |

Remotion se usa con licencia gratuita de particular (ver remotion.dev/license).
