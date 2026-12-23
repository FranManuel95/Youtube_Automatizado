---
name: short-animado-pro
description: Flujo de producción de Shorts animados (9:16, ≤60 s) — incluida la plantilla de episodios con las mascotas Chispa, Topo y Bit (voces ElevenLabs) — con voz Chatterbox, Remotion, mapas OSM, cortes explicativos en SVG y sonido sintetizado, con rúbrica de calidad "nivel pro", auditor automático y registro de lecciones que mejora con cada episodio. Úsalo cuando el usuario quiera hacer un Short o episodio nuevo, mejorar/revisar uno existente, dé feedback sobre un vídeo ("esto iría antes", "más dinámico", "se oye raro"), o pregunte cómo subir el nivel de calidad.
---

# Short animado · nivel pro

Esta skill es **viva**: cada revisión humana deja una lección en
`references/lecciones.md`, y las lecciones que se repiten se convierten en
reglas de este archivo, en criterios de `references/rubrica.md` o en
comprobaciones automáticas de `scripts/auditar_short.py`.

> **Flujo vigente del canal: [`FLUJO.md`](../../../FLUJO.md)** (raíz del repo), con los Shorts 25, 26 y 27 de modelo. Léelo primero y síguelo. De esta skill
> siguen valiendo las reglas, el bucle de mejora y `references/lecciones.md` (leer las de los Shorts 25-27 antes de dibujar). La tabla «Flujo», la «Estructura
> narrativa» y `references/mascotas.md` describen los formatos anteriores (documental con mapa y mascotas en el estudio): usarlos solo como consulta.

## Reglas que no se negocian

1. **Datos verificados antes de grabar voz** → skill `fact-check-datos`.
   Ninguna cifra en pantalla que no esté en la tabla de verificación del guion.
   Lo ilustrativo se marca como tal en `revision_*.md`.
2. **Revisión humana obligatoria** antes de publicar (`compliance.HumanReviewLog`).
   Claude no oye: el audio solo lo da por bueno el usuario.
3. Solo herramientas con licencia clara (MIT/Apache/CC0/CC BY/ODbL/dominio
   público) y atribución en pantalla cuando la licencia lo pida.
4. Nunca la voz del usuario ni la de una persona real sin consentimiento.
5. Servicios de pago o que suben material: pedir permiso y decir el coste antes.
6. Voces, vídeo final y portada van a git con `git add -f` (decisión del usuario, 18-dic); pruebas y
   borradores, solo en el scratchpad. Claves y tokens, nunca.

## Flujo antiguo: documental con mapa, Shorts 01-02 (cada fase tiene una puerta)

| Fase | Qué | Herramienta | Puerta para pasar |
|---|---|---|---|
| 0 | Tema + datos | `fact-check-datos` | tabla de verificación completa |
| 1 | Guion en frases | `frases_*.json` | estructura narrativa (abajo) + frases ≤ 7 s |
| 2 | Storyboard | `storyboard.md` | cada frase tiene escena **y** movimiento; densidad ok |
| 3 | Voz | `animacion/herramientas/voz_frases.py` | `scripts/verificar_voz.py` sin avisos (o revisados) + usuario escucha las frases nuevas |
| 4 | Recursos | `mapa_grabado.py`, `parallax.py`, `profundidad.py` | licencias anotadas |
| 5 | Animación | Remotion (`src/ShortMapa.tsx`, `src/short/`) | `tsc` limpio + hoja de contactos revisada |
| 6 | Sonido | `sonido_short.py` + `mezclar_short.sh` | mismos instantes que los cortes |
| 7 | Auditoría | `scripts/auditar_short.py` + `references/rubrica.md` | sin BLOQUEOS y rúbrica ≥ 18/22 |
| 8 | Revisión humana | usuario | feedback → `references/lecciones.md` |

Comandos exactos y trampas del entorno: `references/stack.md`.

### Formato antiguo: mascotas en el estudio (Shorts 03-16, 18 y 21)

Para el formato «¿Qué pasaría si…? Ya pasó» con las tres mascotas discutiendo, **no escribir código nuevo**:
seguir `references/mascotas.md` (esqueleto → guion → voces ElevenLabs → `armar_dialogo.py` →
`episodio.json` → hoja de contactos → `BORRADOR=1 render_mascotas.sh` para iterar → `render_mascotas.sh` final → **portada desde cero** con `portada_personaje.py` + `portada_kit.py`, skill `thumbnail-checklist` § «Flujo del canal»). Referencia: Short 03.

### Estructura narrativa del formato antiguo (la vigente está en `FLUJO.md` §0)

Orden cronológico-causal. El espectador entiende mejor la tragedia si conoce
el defecto *antes* de verlo fallar (convierte la explicación en suspense):

1. **Gancho** (≤ 2 frases, ≤ 6 s): cifra concreta + giro ("…y no era de agua").
2. **Contexto**: dónde y qué, con una cifra que se *muestra* (contador, escala).
3. **Causa / defecto**: por qué iba a pasar.
4. **Detonante**: el momento (fecha, condición).
5. **Clímax**: lo que pasa, con el mayor movimiento del vídeo.
6. **Giro**: lo que lo hizo peor / lo inesperado.
7. **Desenlace con consecuencia**: responde "¿y qué?" (qué cambió, quién
   pagó, qué aprendimos). Nunca un cierre que solo describe el presente.
8. **Cierre en bucle**: la última frase o imagen remite al gancho, para que
   la repetición automática del Short enlace sin costura (sube la retención).

### Densidad visual (regla nacida de "más escenas, más dinámico")

- **Nunca nada estático > 2,5 s** (bloqueante en el auditor).
- **Cambio fuerte de plano/escena cada ≤ 5 s** (corte, hoja que entra, cambio
  de cámara brusco, destello).
- Cada cifra dicha tiene un visual que la *demuestra* (contador, cota, persona
  a escala), no solo un rótulo.
- Cada verbo de acción de la locución tiene su animación sincronizada
  (saltaron → remaches saltando; pintaron → rodillo).
- Los rótulos dicen algo que la voz **no** dice o lo condensan (≤ 4 palabras + subtítulo).

### Revisión antes del render completo

Renderiza stills (escala 0.33) en el centro de cada frase y móntalos en una
hoja de contactos (ver `references/stack.md`). Busca: textos que se solapan,
elementos tapados, bordes, legibilidad de subtítulos, coherencia de color.
El render completo tarda minutos; los stills, segundos.

## Bucle de mejora (obligatorio tras cada feedback)

1. Apunta en `references/lecciones.md`: fecha · episodio/versión · lo que dijo
   el usuario (literal) · causa real · regla nueva · dónde se aplica.
2. Si la lección **ya existía** (se repite): promuévela. Si es medible, añádela a
   `auditar_short.py`; si es de criterio, a `rubrica.md`; si es de proceso, a
   este archivo.
3. Si la auditoría automática dice "ok" pero el usuario ve un problema, el
   auditor tiene un punto ciego: anótalo y, si se puede medir, mídelo.
4. Mantén `references/escenas.md` al día: cada componente nuevo reutilizable
   entra en el catálogo, con sus parámetros.

## Hoja de ruta de calidad

El nivel actual y lo que falta para subir están en `references/escenas.md`
(sección "Siguiente nivel"). Propón una mejora de esa lista por episodio, no
todas a la vez: así se puede saber cuál mejora la retención (doc 07, analítica).
