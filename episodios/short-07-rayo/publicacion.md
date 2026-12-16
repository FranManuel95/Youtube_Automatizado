# Paquete de publicación · Short 07 «¿Y si te cae un rayo siete veces? Ya pasó»

> Borrador preparado por el agente. **Nada se publica sin tu revisión**: se sube en PRIVADO; tú revisas, eliges
> título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short07_rayo.mp4` (carpeta raíz del repo, fuera de git; 41,5 s). Canal: «Bip, Ya Pasó». Subido en PRIVADO: `qSNkVb_S1lo`.
Novedad: **apertura en frío**: el fotograma 0 ya muestra el rayo cayendo sobre Topo y «7 RAYOS» (sin estudio).

## 1. Títulos para el A/B (skill `title-ab-generator`)

| # | Estilo | Título | Car. | Riesgo clickbait |
|---|---|---|---|---|
| 1 | Serie (open loop) | ¿Y si te cae un rayo siete veces? Ya pasó | 41 | bajo |
| 2 | Revelación disruptiva | A este guardabosques le cayeron 7 rayos (y sobrevivió) | 54 | bajo |
| 3 | Paradoja | «Un rayo nunca cae dos veces»… a él le cayeron siete | 52 | bajo |
| 4 | 3-Points | 7 rayos, 35 años y un récord Guinness | 37 | bajo |
| 5 | Open loop | El primer rayo le costó una uña. El séptimo, pescando | 53 | bajo |

**A/B recomendado**: 1 · 2 · 3.

## 2. Portada (skill `thumbnail-checklist`)

Propuesta: fotograma **2** (rayo sobre Topo con pelo de punta y «7 RAYOS», sin subtítulo todavía) o **780**
(¡KRAAAK! en la camioneta):

```bash
cd animacion && npx remotion still Mascotas ../portada_07.jpg --frame=2 --props='{"episodio":"short-07"}'
```

⚠ El fotograma 780 lleva subtítulo: si subes imagen desde el móvil, recórtalo.

## 3. Descripción

```
¿Y si te cae un rayo… y otro… hasta siete veces? A un guardabosques de Virginia le pasó. ⚡

Roy Sullivan, guardabosques del Parque Nacional Shenandoah (Virginia, EE. UU.), sobrevivió a siete rayos entre
1942 y 1977: el primero le costó la uña del dedo gordo del pie; en 1969 le cayó conduciendo y perdió las cejas;
después le alcanzaron el hombro, el tobillo, el pelo ardiendo tres veces y, en 1977, pescando, el pecho.
Guinness World Records lo reconoce como el récord de más rayos sobrevividos.
Y no: «un rayo nunca cae dos veces en el mismo sitio» es un mito. Al Empire State le caen unos 23 al año.

📚 Fuentes
- Guinness World Records: «Most lightning strikes survived» (ficha oficial) y noticia del 26-01-2023.
- NOAA / National Weather Service: «Lightning Myths and Facts» (weather.gov/safety/lightning-myths).

⚠️ Si hay tormenta, busca refugio en un edificio o un vehículo cerrado (consejo del NWS).
🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #quepasariasi #rayos #roysullivan #historia
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares lo que Whisper oyó dudoso: «veintitrés» (frase 4, oyó «veintipres»), «Bah»
      (frase 7, oyó «¡Jajaja! ¡Va!»: la risa de Topo), «Récord Guinness» (frase 11, oyó «Recordines»),
      «Sullivan» y «gordo» (frase 6, confianza baja pero bien transcritos).
- [ ] Revisar que la apertura en frío se entiende sin sonido (fotogramas 0-10).
- [ ] YouTube Studio → «Contenido alterado o sintético»: ya marcado por la subida por API; comprobar que sigue en **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio (tu «30 % manual»).
- [ ] Registrar tu revisión (sección 5).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-07-rayo --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-07-rayo --stage audio --minutes <N> --notes "Escuché las 12 frases"
yt-auto publish review short-07-rayo --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-07-rayo --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
