---
name: thumbnail-checklist
description: Audita o diseña miniaturas (thumbnails) de YouTube según el estándar 2026 - 4K, regla de 3 elementos, pattern interrupt y test contra estilo dominante del nicho. Úsalo cuando el usuario diga "revisa esta miniatura", "diseña una miniatura", esté generando un thumbnail con Nano Banana, o vaya a publicar un video.
---

# Thumbnail Checklist - Living Room 4K

La miniatura es el primer contacto con la propiedad digital. En 2026 compite en pantallas 4K contra Netflix. Esta skill aplica los criterios del informe `05_edicion_y_packaging.md`.

## Cuándo dispararse

- El usuario pide revisar, diseñar o comparar miniaturas.
- Antes de invocar `yt-auto publish`.
- Cuando se genera una imagen en `output/visuals/` etiquetada como `thumbnail_*`.
- Cuando el usuario menciona "miniatura", "thumbnail", "portada" o "imagen del video".

## Flujo del canal «Bip, Ya Pasó» (OBLIGATORIO desde el Short 18)

El usuario lo fijó el 18-dic: la portada se crea **desde cero**, como la del Short 18 («3 KM ¿Y SOBREVIVIÓ?»),
nunca un fotograma del vídeo. Las portadas antiguas (04-17) se quedan como están.

1. **Idea** (1 frase): la cifra o el suceso más bestia + la pregunta. P. ej. «3 KM» + «¿Y SOBREVIVIÓ?».
   Texto ≤ 3-4 palabras, que complete el título sin repetirlo. Proponer 2 variantes de sello y que elija el usuario.
2. **Mascota en pose extrema** (miedo, grito, brazos arriba, mandíbula…), con el vestuario y los props del
   episodio, recortada con transparencia:
   `python animacion/herramientas/portada_personaje.py short-XX FOTOGRAMA output/portadas/recortes/QUIEN_XX.png --ajustes episodios/short-XX-*/portada_personaje.json`
   (el JSON dice qué mascotas se ven, acción, props y toma; buscar antes el fotograma con la boca más abierta
   con una hoja de contactos del episodio temporal). Ejemplo: `episodios/short-18-koepcke/portada_personaje.json`.
   Trucos (19-dic, portadas del 06 y el 08):
   - Sube la mascota (`y` ≈ 900 con un movimiento de 1 fotograma): el recorte descarta el 30 % inferior.
   - Episodios antiguos (≤ 14): añade `"planos": [], "bandas": [], "lento": []` o sale un primer plano cortado.
   - Para huir: movimiento con `accion: "corre"` + acción `asustado` mirando atrás.
   - Las piezas de mundo (hipopótamo…) solo se dibujan en el estudio con `"delante": true`. Las marcas antes de la
     frase 1 van como `"1-30"`. Si quedan restos sueltos (polvo), quédate con la mancha más grande
     (`solo_lo_grande` en `episodios/short-08-hipopotamos/portada.py`).
3. **Composición** en `episodios/short-XX-*/portada.py` con `animacion/herramientas/portada_kit.py`:
   fondo de la historia dibujado y **luminoso** (no el etalonaje oscuro del vídeo), sensación de escala
   (`suelo_lejano`, nubes, estelas `lineas_velocidad`), mascota grande con `pegar_figura`, cifra amarilla gigante
   (`texto_contorno`) y sello rojo con la pregunta (`sello`). Ejemplo completo: `episodios/short-18-koepcke/portada.py`.
4. **Comprobar** a 108 px de ancho (móvil) y < 2 MB; enseñar al usuario las variantes (SendUserFile).
   **Zona segura (20-dic, el usuario vio letras cortadas en el canal):** la cuadrícula «Shorts» del canal hace
   zoom y solo enseña x 54-1026, y 150-1767 (de 1080×1920). Además, «⋯» tapa la esquina superior derecha y
   «N visualizaciones» tapa la franja de abajo. Los textos van dentro de `ZONA_SEGURA` (x 80-1000, y 185-1560):
   - la cifra de arriba, con su borde superior en y ≥ 185 (centro ≈ 300 para una cifra de 190);
   - `texto_contorno` y `sello` encogen solos si no caben de ancho;
   - `guardar` escribe un `AVISO` si algo se sale y deja la vista del canal en `output/portadas/vista_canal/`.
     Mírala siempre.
5. **Subir** con el vídeo: `yt-auto publish upload … --portada output/portadas/portada_XX_*.png`.
   Si al hacerlo público el canal enseña un fotograma, reaplicar la portada (`poner_portada`) y esperar unos minutos.

## Checklist crítico (todos obligatorios)

### Técnico
- [ ] **Resolución 4K** (3840x2160 o superior). 1080p no vale para Living Room.
- [ ] **Peso < 2 MB** (límite YouTube). Comprimir sin perder nitidez.
- [ ] **Formato** JPG/PNG/WEBP.
- [ ] **Legible a 200x150 px** (móvil) y a pantalla completa de TV.

### Regla de los 3 elementos
- [ ] **Cara**: expresión emocional clara (sorpresa, intriga, autoridad) o avatar consistente de la marca.
- [ ] **Objeto**: un único elemento central disruptivo que simbolice el tema.
- [ ] **Texto**: máximo 3 palabras, generan curiosidad, NO repiten el título.

### Pattern Interrupt
- [ ] ¿Rompe el estilo dominante del nicho? Si la competencia usa miniaturas saturadas/barrocas, tú usas minimalismo. Si usan minimalismo, tú usas contraste agresivo.
- [ ] **Saco rojo / color disruptivo**: ¿hay al menos un punto de contraste cromático fuerte (ej. rojo sobre fondo neutro)?
- [ ] ¿Pasaría el test del "scroll infinito": detendría a alguien aburrido?

### Consistencia de marca (canal automatizado)
- [ ] Si usas avatar IA, ¿es el MISMO personaje que en videos anteriores? (Reference Sheet aplicada).
- [ ] ¿La paleta cromática del canal es reconocible en el feed?

### Anti AI-Slop visual
- [ ] **Sin piel plástica**: imperfecciones visibles (poros, micro-arrugas).
- [ ] **Sin manos con 6 dedos** ni artefactos morfológicos.
- [ ] **Sin texto generado por IA** (suele tener errores). El texto se añade en CapCut/Filmora.

## Si vas a diseñar desde cero (con Nano Banana / Seedance)

Usa este esquema JSON base como prompt maestro:

```json
{
  "camera": "Sony A7R IV, 85mm lens",
  "lighting": "Cinematic soft lighting, 4k resolution",
  "skin_details": "visible pores, natural skin texture, slight imperfections, no plastic look",
  "post_processing": "color graded, high dynamic range",
  "composition": "rule of thirds, subject on left third, negative space on right for text",
  "background": "minimal, single tone, complementary to subject"
}
```

## A/B Testing (Back Catalog)

Para videos publicados:
- [ ] ¿Tiene >30 días y la retención ha caído? Probar variante con miniatura diferente.
- [ ] YouTube Studio permite hasta 3 variantes en A/B test nativo.
- [ ] Cambio de packaging puede resucitar un video y subir impresiones hasta +300%.

## Salida esperada

1. **Veredicto**: `APROBADA` / `REVISAR` / `RECHAZADA`.
2. **Checklist** con SÍ/NO por punto.
3. **Comparativa** contra el estilo dominante del nicho (si tienes referencias).
4. **Sugerencias** específicas para mejorar (qué cambiar, no qué hacer).
5. Si vas a generar la imagen, **prompt JSON** listo para Nano Banana.

## Referencias

- `docs/05_edicion_y_packaging.md` § 3 "Estrategia de Packaging" + § 4 "Pattern Interrupt"
- `docs/04_generacion_visual.md` § 1 "Prompt Maestro JSON"
- `docs/01_seleccion_de_nichos.md` § 7 "Pattern Interrupt y miniatura 4K"
