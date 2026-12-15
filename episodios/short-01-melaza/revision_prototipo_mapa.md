# Short 01 · prototipo «mapa animado» — notas de revisión

Render: composición `Short01Mapa` (Remotion), 1080×1920, 50 s, coste 0 €.

## Fuentes y licencias (citar en la descripción)
- Mapa: © OpenStreetMap contributors (ODbL) — rótulo en pantalla incluido.
- Mapa de EE. UU.: `us-atlas` (U.S. Census Bureau, dominio público).
- Voz: Chatterbox Multilingual (MIT) imitando al lector 6156 de
  Multilingual LibriSpeech (CC BY 4.0; audio LibriVox, dominio público).
  Chatterbox añade una marca de agua inaudible.
- Ilustración de gancho: generada con IA (Higgsfield) → **etiquetar contenido
  sintético** al subir.

### Fotos de archivo (v6), descargadas de Wikimedia Commons

Tono sepia con `animacion/herramientas/tono_archivo.py`; los binarios están en
`animacion/public/short-01/archivo/` (fuera de git).

| Archivo | Uso | Commons | Licencia según Commons | Crédito en pantalla |
|---|---|---|---|---|
| `panorama.jpg` | «arrasó calles, casas» | File:BostonMolassesDisaster.jpg (Boston Public Library, Flickr 4901555337, 15-ene-1919) | Dominio público | «Foto: Boston Public Library · 15-ene-1919» |
| `elevado.jpg` | «las vías del tren elevado» | File:Boston 1919 molasses disaster - el train structure.jpg (autor desconocido, 1919) | Dominio público | «Foto de archivo · 1919 · dominio público» |
| `escombros.jpg` | «atrapó a víctimas y rescatadores» + «21 muertos» | File:1919 MolassesFlood Boston.png (autor desconocido, 1919; reproducida en Sammarco, *Boston's North End*, 2004) | Dominio público | ídem |

Descartada: la portada del Boston Globe del 16-ene-1919, que tiene licencia CC BY 2.0 en Commons.

## Puntos a verificar antes de publicar (rigor)
- [ ] La mancha de melaza es **ilustrativa**: su forma y alcance no reproducen
      el área exacta inundada. El narrador no da cifras de extensión.
- [ ] Tren elevado sobre Commercial Street a la altura del tanque: confirmar
      en fuente primaria (Atlantic Avenue Elevated).
- [ ] El tanque se sitúa en Langone Park (centroide del parque en OSM).
- [x] La ilustración de gancho mostraba dos tanques: sustituida en la v5 por el gancho SVG (ola + «21»).
- [ ] Fotos 2 y 3: Commons las da como dominio público (publicadas en 1919, autor desconocido). Revisar la página de cada archivo antes de publicar.

## Pendiente de producción
- [x] Música original y efectos sintetizados (`sonido_short.py` + `mezclar_short.sh`). Opcional: sustituir la música por una pista de YouTube Audio Library.
- Alinear subtítulos con WhisperX (ahora el reparto por palabra es estimado).
- Revisión humana documentada (HumanReviewLog) antes de publicar.
