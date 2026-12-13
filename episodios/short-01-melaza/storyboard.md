# Storyboard · Short 01 (1080×1920, 30 fps)

Estilo: se fija tras el test A/B (gouache editorial vs grabado sepia). Todas
las imágenes llevan la imagen de estilo aprobada como `image_reference`
para mantener coherencia.

| # | Bloque | Dur. | Plano | Fuente | Movimiento |
|---|--------|------|-------|--------|-----------|
| 1 | Gancho | 3 s | Ola gigante sobre la calle (imagen de estilo) | clip IA 5 s (img→vídeo) | ola avanza hacia cámara |
| 2 | Contexto | 4 s | Calle soleada de 1919, gente sin abrigo | imagen | parallax 2.5D lento |
| 3 | Contexto | 4 s | Tanque enorme junto al puerto, barcos | imagen | zoom-in al tanque |
| 4 | Rotura | 3 s | Macro de remaches saltando, grieta | clip IA 5 s | remaches salen disparados |
| 5 | Ola | 5 s | Ola golpea el tren elevado | clip IA 5 s | estructura se dobla |
| 6 | Giro | 6 s | Rescatadores hundidos en melaza espesa, atardecer frío | imagen | parallax + vaho |
| 7 | Causa | 6 s | Obreros pintando el tanque de marrón, goteos | imagen | pan lateral |
| 8 | Causa | 3 s | Detalle: goteo de melaza por la chapa | imagen | macro lento |
| 9 | Cierre | 6 s | Parque actual con placa, luz suave | imagen | zoom-out + título |

Total ≈ 46 s. 6 imágenes + 3 clips.

## Audio
- Voz: ElevenLabs v4 vía Higgsfield (voz preset, castellano), 2 tomas.
- Música: ElevenLabs Music v2.5, instrumental orquestal tenso, 50 s.
- SFX: remaches (golpes metálicos), rugido líquido, crujido de hierro, viento.
- Mezcla: voz -16 LUFS integrada; música con ducking -12 dB bajo voz;
  master -14 LUFS / -1 dBTP (ffmpeg loudnorm).

## Montaje (Remotion, composición `Short01`)
- Imágenes con parallax 2.5D (capas recortadas) y Ken Burns.
- Subtítulos karaoke grandes, centrados en tercio inferior-medio.
- Corte cada 3-6 s; primer fotograma ya en acción (sin logo ni intro).
- Revisión humana obligatoria antes de publicar (HumanReviewLog).

## Coste estimado (Higgsfield, créditos)
| Pieza | Unidad | Nº | Total |
|---|---|---|---|
| Test de estilo (Nano Banana Pro 2K) | 2 | 2 | 4 (ya gastado) |
| Imágenes | 2 | 6 (+4 repeticiones) | 20 |
| Clips img→vídeo (Hailuo 6 s) | 6 | 3 (+2 repeticiones) | 30 |
| Voz ElevenLabs v4 | ~3 | 2 tomas | 6 |
| Música ElevenLabs | 8 | 1 | 8 |
| **Total** | | | **≈ 65** |
