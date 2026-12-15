# Catálogo de escenas y hoja de ruta

## Componentes disponibles (`animacion/src/`)

| Componente | Archivo | Para qué | Parámetros clave |
|---|---|---|---|
| `Gancho` | `ShortMapa.tsx` | ilustración con parallax 2.5D + rótulo | vídeo de `parallax.py` |
| `MapaEEUU` | `ShortMapa.tsx` | zoom de país → ciudad (d3-geo + us-atlas) | coordenadas destino |
| `NorthEnd` | `ShortMapa.tsx` | mapa grabado OSM con cámara por fotogramas clave, mancha que se expande, escombros, termómetro | `Cam[]`, `T(i)`/`FIN(i)` |
| `Hoja` | `ShortMapa.tsx` | transición: hoja de papel que entra con giro | `lado` ±1 |
| `TanqueLateral` | `short/Cortes.tsx` | objeto técnico en vista lateral: filas que se montan, rayos X con nivel, goteo, pintura, grieta, huecos | `filas, nivel, goteo, pintura, grieta, huecos` |
| `CorteInfo` | `short/Cortes.tsx` | infografía: llenado + contador + cota + persona a escala | `dur` |
| `CorteConstruccion` | `short/Cortes.tsx` | montaje por piezas + sello que golpea | `dur` |
| `CorteGoteo` | `short/Cortes.tsx` | defecto visible que luego se tapa | `dur` |
| `CorteCalendario` | `short/Cortes.tsx` | fecha con hojas que pasan + sol + termómetro | `dur` |
| `CorteRemaches` | `short/Cortes.tsx` | primer plano de fallo en cadena con temblor y destello | `dur` |
| `CorteFrio` | `short/CortesFinal.tsx` | cambio físico: gota viscosa que se frena + termómetro que baja | `dur` |
| `CorteBomba` | `short/CortesFinal.tsx` | la versión/excusa de alguien (objeto + mecha encendida) | `dur` |
| `CorteJuicio` | `short/CortesFinal.tsx` | refutación: tachón, contador de años, prueba, sello del veredicto | `dur` |
| `CorteFirma` | `short/CortesFinal.tsx` | consecuencia normativa: plano que se dibuja, firma, sello | `dur` |
| `Placa`, `OlaFinal` | `short/CortesFinal.tsx` | cierre: placa ilustrativa + barrido que enlaza con el gancho (bucle) | `op`, `dur` |
| `Rotulo`, `FondoPapel` | `short/comun.tsx` | tarjeta de texto y fondo grabado | `texto, sub, y, grande` |
| `Subtitulos` | `ShortMapa.tsx` | karaoke en bloques de 4 palabras | timing proporcional (sin alinear) |

Patrones reutilizables para otros temas: *objeto técnico que falla*
(TanqueLateral → presa, puente, barco), *infografía de escala* (contador +
persona), *calendario* (cualquier fecha), *mapa con mancha que se expande*
(inundación, incendio, epidemia).

## Herramientas (`animacion/herramientas/`)

`voz_frases.py` (Chatterbox + caché por frase) · `mapa_grabado.py` (OSM →
grabado) · `profundidad.py` + `parallax.py` (2.5D) · `sonido_short.py`
(música/SFX procedurales) · `mezclar_short.sh` (ducking + -14 LUFS).

## Siguiente nivel (una mejora por episodio, medir su efecto)

Ordenadas por impacto estimado / esfuerzo. Marcar con fecha al implementarla.

1. **Fotos de archivo reales de dominio público** (Library of Congress,
   Boston Public Library / Digital Commonwealth, Wikimedia Commons con licencia
   comprobada) con parallax 2.5D y acabado sepia. Aporta autoridad real
   (anti-AI-slop) y sustituye la ilustración IA. Sin coste.
2. **Subtítulos alineados por palabra** con WhisperX (`alinear_whisperx.py` en
   `edicion-de-video`): hoy el reparto es proporcional y se desfasa en frases largas.
3. ~~Cortes también después del clímax~~ (hecho en short-01 v4). Ahora el
   mayor hueco está en el arranque (0-12 s: ilustración → mapa EE. UU. →
   North End con fundidos): probar cortes secos.
4. **Textura y acabado**: grano de papel animado, leve viñeteado que respira,
   desenfoque de movimiento en los zooms rápidos.
5. **Tipografía cinética** en la cifra del gancho (la cifra entra con golpe y SFX).
6. **SFX grabados reales CC0** (Freesound, filtrando por CC0) para los
   impactos; la síntesis procedural se queda para la música de fondo.
7. **Música**: probar una pista de la YouTube Audio Library frente a la
   procedural, comparando la retención de ambas versiones.
8. **Variantes A/B del gancho** (2-3 primeros segundos) para probar en Shorts.
9. **Plantilla por episodio**: extraer `ShortMapa` a una composición
   parametrizada por un JSON de escenas para no tocar código en cada episodio.
