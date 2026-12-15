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

## Puntos a verificar antes de publicar (rigor)
- [ ] La mancha de melaza es **ilustrativa**: su forma y alcance no reproducen
      el área exacta inundada. El narrador no da cifras de extensión.
- [ ] Tren elevado sobre Commercial Street a la altura del tanque: confirmar
      en fuente primaria (Atlantic Avenue Elevated).
- [ ] El tanque se sitúa en Langone Park (centroide del parque en OSM).
- [ ] La ilustración de gancho muestra dos tanques: regenerar con uno solo.

## Pendiente de producción
- [x] Música original y efectos sintetizados (`sonido_short.py` + `mezclar_short.sh`). Opcional: sustituir la música por una pista de YouTube Audio Library.
- Alinear subtítulos con WhisperX (ahora el reparto por palabra es estimado).
- Revisión humana documentada (HumanReviewLog) antes de publicar.
