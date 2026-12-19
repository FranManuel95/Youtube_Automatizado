# Paquete de publicación · Short 15 «Un terremoto de 9,5… y la Tierra entera vibró como una CAMPANA 🔔»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short15_final.mp4` (raíz del repo, fuera de git; v2 con la plantilla de retención: 42,7 s; auditoría OK: −14,3 LUFS, pico −3,4 dBTP, 33 cortes, mayor hueco 2,8 s; la v1 de 46,7 s queda como `short15_v1.mp4`). **Sin subir.**
Estructura (regla 10): en el fotograma 0 la grieta ya está abierta bajo Topo y el cartel «9,5 · ¿TEMBLÓ EL PLANETA?»
plantea la pregunta → Bit solo dice «Bip. Ya pasó.» y el portal se los traga → cartela VALDIVIA · CHILE 1960 al llegar
+ bucle abierto «ESPERA… LLEGÓ HASTA JAPÓN» (s 7,3) → Valdivia, 1960 (casas de madera, río, los Andes) → portal → estudio (la grieta se reabre: bucle
con el inicio) + rótulo «¿La próxima? Síguenos».

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Títulos de afirmación con giro y cifra (19-dic, sin «¿Y si…? Ya pasó»: el nombre
de la serie sigue dentro del vídeo con «Bip. Ya pasó.»). Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | CTR estimado | Riesgo clickbait | Por qué |
|---|---|---|---|---|---|---|
| 1 | Cifra + paradoja | Un terremoto de 9,5… y la Tierra entera vibró como una CAMPANA 🔔 | 64 | alto | bajo | cifra récord + imagen física sorprendente (Berkeley, USGS) |
| 2 | Paradoja (distancia) | Tembló en Chile… y 22 horas después el tsunami llegó a JAPÓN 🌊 | 62 | alto | bajo | causa y efecto a 17.000 km; dato USGS Circular 1187 |
| 3 | Paradoja (duración) | Tembló tan fuerte en Chile… que la Tierra vibró durante DÍAS 🌎 | 62 | medio | bajo | «durante días» = oscilaciones libres (Berkeley) |
| 4 | Revelación | El terremoto MÁS fuerte jamás medido fue en Chile: 9,5 🌎 | 56 | medio | bajo | récord instrumental (USGS); menos giro |

**A/B recomendado**: 1 · 2.

## 2. Portada

Propuesta: `output/portadas/portada_15_valdivia.png` (segundo 11,5: el «9,5 · RÉCORD MUNDIAL» gigante sobre Valdivia con las mascotas reaccionando).
Alternativa: el sismógrafo «¡SE SALE DEL PAPEL!» con Topo mareado (segundo ~9,5).

## 3. Descripción

```
¿Y si la tierra tiembla… tan fuerte que vibra el planeta entero? En 1960 pasó en Valdivia (Chile). 🌎

El 22 de mayo de 1960 Chile sufrió un terremoto de magnitud 9,5, el más fuerte registrado con instrumentos. La Tierra
entera vibró como una campana durante días. El tsunami cruzó el Pacífico: llegó a Hawái en unas 15 horas y a Japón en
unas 22. Dos días después entró en erupción el Cordón Caulle. Y un derrumbe taponó el lago Riñihue, encima de
Valdivia: cientos de obreros, muchos a pala, abrieron un canal y evitaron la gran riada.

📚 Fuentes
- USGS, Historic Earthquakes: «Valdivia, Chile, 1960 May 22» y Circular 1187 «Surviving a Tsunami».
- NOAA NCEI, «22 May 1960 Chile earthquake and tsunami».
- Berkeley Seismological Laboratory, Seismo Blog (22-5-2015).
- Ministerio de las Culturas de Chile, «Operación Riñihue».

🌊 Consejo: si tiembla fuerte y estás en la costa, no esperes al aviso: sube a una zona alta.
🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #quepasariasi #terremoto #chile #curiosidades
```

## 4. Lista antes de hacerlo público

- [ ] Abrir a mano las fuentes del guion (`guion.md`).
- [ ] Escuchar con auriculares «nueve coma cinco», «Hawái», «veintidós» y «a pala».
- [ ] Revisar que la apertura en frío se entiende sin sonido (fotogramas 0-30).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-15-valdivia --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-15-valdivia --stage audio --minutes <N> --notes "Escuché las 12 frases"
yt-auto publish review short-15-valdivia --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-15-valdivia --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
