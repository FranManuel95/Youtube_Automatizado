# Paquete de publicación · Short 12 «¿Y si tu ciudad amanece enterrada en nieve? Ya pasó»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short12_final.mp4` (raíz del repo, fuera de git; 53,6 s; auditoría OK: −14,2 LUFS, pico −2,7 dBTP, 59 cortes). **Sin subir.**
Estructura (regla 10): alud de nieve sobre las mascotas en el estudio en el fotograma 0 → portal → Madrid nevado →
portal → estudio (otro alud, bucle con el inicio).

## 1. Títulos para el A/B

| # | Estilo | Título | Car. | Riesgo clickbait |
|---|---|---|---|---|
| 1 | Serie (open loop) | ¿Y si tu ciudad amanece enterrada en nieve? Ya pasó | 50 | bajo |
| 2 | Revelación | Medio metro de nieve en Madrid: así fue Filomena | 48 | bajo |
| 3 | Paradoja | Esquiando por la Gran Vía (de verdad) | 37 | bajo |

**A/B recomendado**: 1 · 3.

## 2. Portada

Propuesta: fotograma **5** (alud con «¡PLOF!») o **480** («50 cm»).

```bash
cd animacion && npx remotion still Mascotas ../portada_12.jpg --frame=480 --props='{"episodio":"short-12"}'
```

## 3. Descripción

```
¿Y si te despiertas… y tu ciudad está enterrada en nieve? En Madrid pasó en enero de 2021. ❄️

La borrasca Filomena dejó hasta 50 cm de nieve en Madrid capital los días 8 y 9 de enero de 2021: según la AEMET,
muy probablemente la mayor nevada en más de cien años. Muchos coches se quedaron atrapados, el aeropuerto de
Barajas cerró casi todo el fin de semana y hubo quien esquió por la Gran Vía. Después llegó la helada (−12 °C en
Getafe) y la nieve se convirtió en hielo durante días.

📚 Fuentes
- AEMET, «Enero de 2021, extremo» y avance climatológico de Madrid (enero de 2021).
- AEMET Blog, «La excepcionalidad de la tempestad de nieve Filomena…» (2023).
- DGT / Ministerio del Interior, seguimiento de Filomena (9-1-2021).

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #quepasariasi #filomena #madrid #nieve
```

## 4. Lista antes de hacerlo público

- [ ] Abrir a mano las fuentes ★ del guion (aemet.es bloquea al agente).
- [ ] Escuchar con auriculares «Filomena», «AEMET», «Barajas» y «Getafe».
- [ ] Revisar que la apertura en frío se entiende sin sonido (fotogramas 0-30).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-12-filomena --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-12-filomena --stage audio --minutes <N> --notes "Escuché las 14 frases"
yt-auto publish review short-12-filomena --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-12-filomena --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
