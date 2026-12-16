# Plantilla de episodio con mascotas (Chispa, Topo, Bit)

Episodio de referencia: **Short 03 «diez días»** (`animacion/public/short-03/episodio.json`).
Todo el vídeo sale de un JSON: no hay que escribir código nuevo por episodio.

## Flujo (≈ 8 pasos)

| # | Paso | Comando / herramienta | Puerta |
|---|---|---|---|
| 1 | Esqueleto | `python animacion/herramientas/nuevo_episodio_mascotas.py short-04 tema "Título"` | — |
| 2 | Guion + datos | editar `episodios/short-04-tema/frases.json` y `guion.md` (skill `fact-check-datos`) | tabla verificada + **aprobación del usuario** |
| 3 | Voces | ElevenLabs MCP `creative_generate_speech`, una llamada por frase, `eleven_v3`, `generations_count: 1`, voice_id de `animacion/public/personajes/voces_mascotas.json`, todas en el mismo `flow_id`. Descargar en orden a `animacion/public/short-04/frases/NN.mp3` | decir el coste antes (~0,5 créditos/carácter). Nunca repetir una llamada para reintentar |
| 4 | Diálogo | `animacion/herramientas/armar_dialogo.py short-04 --tempo 1.07` (con `.venv-voz`) | ≤ 60 s; si no, pausas negativas en interrupciones |
| 5 | Pronunciación | transcribir con faster-whisper (decodificar a wav 16 kHz con ffmpeg) | dudas → al usuario |
| 6 | Escena | rellenar `animacion/public/short-04/episodio.json` (formato abajo) | `npx tsc --noEmit` |
| 7 | Revisión rápida | `node herramientas/hoja_contactos.mjs Mascotas "f1,f2,…" hoja.jpg 0.33 6 '{"episodio":"short-04"}'` | nada tapado, textos legibles |
| 8 | Render final | `animacion/herramientas/render_mascotas.sh short-04` (sonido + vídeo + mezcla + auditoría) | auditor sin bloqueos → revisión humana |

Studio: composición **Mascotas**; cambiar la prop `episodio` para ver otro.

## Marcas de tiempo (relativas a las frases)

`"3"` inicio de la frase 3 · `"3+20"` 20 fotogramas después · `"3-6"` 6 antes · `"3>"` final de la frase 3 · `"3>+10"`.
30 fps → 15 fotogramas = medio segundo. Si se regenera una voz, todo se recoloca solo.
Un elemento sin `hasta` desaparece al empezar la frase siguiente a su `desde`.

## episodio.json

```jsonc
{
  "titulo": "…",
  "voz": "short-04/voz.wav",
  "reparto": {                              // los tres o solo algunos
    "chispa": {"x": 220, "aparece": "1-6"}, // aparece: cuándo cae (por defecto, justo antes de su 1.ª frase)
    "topo":   {"x": 540},
    "bit":    {"x": 860, "espejo": true}    // espejo: mira hacia la izquierda
  },
  "escala": {"base": 0.62, "crece": 0.08},  // opcional: tamaño y cuánto crece el que habla
  "golpe_cada_turno": 0.6,                  // sacudida suave en cada cambio de turno
  "golpes": [{"t": "9+32", "fuerza": 1.4}], // ≥ 1.3 añade sub-grave y la música se calla justo antes del más fuerte
  "noche": [["16", "17+2"]],                // tramos de noche (luna, estrellas, música baja)
  "cola": 19,                               // fotogramas tras la última frase
  "sonido": {"bips": ["2", "12"], "tempo": 132, "sin_musica": false},
  "acciones": {                             // además de la caída inicial automática
    "chispa": [{"t": "1+16", "accion": "presenta"}, {"t": "2", "accion": "reposo", "mira": [1, 0]}]
  },
  "elementos": [ … ]                        // ver tabla
}
```

**Acciones**: `reposo · entra · saluda · senala · presenta · levanta · piensa · sorpresa · salta (en bucle) · corre · sale (se va por la derecha)`.
`mira: [x, y]` entre -1 y 1. En el personaje con `espejo`, x positivo mira hacia la izquierda.
Truco de la pelea: los que no hablan miran al que habla (`reposo` + `mira`).

**Elementos** (todos llevan `desde` y opcionalmente `hasta`):

| tipo | campos | uso típico |
|---|---|---|
| `rotulo` | texto, y, size, rot, fondo, color | titular de 1-4 palabras |
| `sello` | texto, x, y, size, rot, color | golpe: «MITO», «−10 DÍAS», «¡ZAS!» |
| `contador` | hasta_valor, etiqueta, y, dur, color | cifra que se cuenta delante del espectador |
| `reloj` | texto, minutos, y | tiempo |
| `taco` | cabecera, hojas[{t, dia, nombre}], rafaga{t, de, a, cada, nombre, final}, y, escala[ini, fin] | fechas; las hojas arrancadas salen volando |
| `mes` | titulo, dias, tachar[a, b], tacha_desde, resaltar[], y | calendario mensual con tachones |
| `tarjeta` | titulo, filas[{texto, t, color}], y | ficha con filas que aparecen una a una |
| `cartel` | texto, x, y, rot, cae | protesta; `cae` lo tira |
| `bocadillo` | texto, quien, y (870), color | frase corta sobre un personaje |
| `zzz` | x, y, color | sueño |
| `lottie` | src (`lottie/x.json`), x, y, ancho, loop | animación de LottieFiles (`lottie_bajar.py`) |

Zonas: atrezo entre y≈100 y y≈850 · subtítulos desde y=880 · cabezas de las mascotas ≈ y 1150 · pies 1555 ·
por debajo de 1560 va la interfaz de YouTube (no poner nada importante).

## Reglas aprendidas (Short 03)

- Cada turno de voz cambia el color de fondo y hace crecer al que habla: cuenta como «cambio fuerte de plano».
- Un elemento visual nuevo cada 2-4 s; el auditor avisa si un tramo pasa de 5 s sin cambio fuerte.
- Las cifras dichas → `contador`; las negaciones/correcciones de Bit → `sello` rojo + `bocadillo` «ERROR».
- El cierre en bucle: el último elemento repite el visual del gancho (en el 03, el taco vuelve al «JUEVES 4»).
- Topo puede decir cosas falsas solo si Bit las corrige en pantalla en la frase siguiente.
