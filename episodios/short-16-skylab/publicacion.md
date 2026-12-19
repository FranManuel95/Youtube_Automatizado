# Paquete de publicación · Short 16 «Cayó una estación espacial en su pueblo… y multaron a la NASA 🛰️»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short16_final.mp4` (raíz del repo, fuera de git; v2 con la plantilla de retención: 43,2 s; auditoría OK: −14,3 LUFS, pico −3,0 dBTP, 31 cortes,
mayor hueco 2,9 s; la v1 de 47,3 s queda como `short16_v1.mp4`). **Sin subir.**
Estructura (regla 10): en el fotograma 0 un trozo en llamas ya cae por el boquete del techo hacia Topo bajo el cartel
«+70 t · ¿CAE EN TU JARDÍN?» («¡CLONC!» a los 0,1 s) → Bit solo dice «Bip. Ya pasó.» y el portal se los traga →
cartela ESPERANCE, AUSTRALIA · JULIO DE 1979 al llegar + bucle abierto «ESPERA… ACABA CON UNA MULTA» (s 7) → portal → campo de Esperance de noche (reentrada, la estación se parte, lluvia de trozos, canguro) →
amanecer/día (la multa) → atardecer («+30 años», la radio, «PAGADO») → portal → estudio (otro silbido, huyen y cae
otro trozo donde estaban: bucle con el inicio) + rótulo «¿La próxima? Síguenos».

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Títulos de afirmación con giro y cifra (19-dic, sin «¿Y si…? Ya pasó»: el nombre
de la serie sigue dentro del vídeo con «Bip. Ya pasó.»). Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | CTR estimado | Riesgo clickbait | Por qué |
|---|---|---|---|---|---|---|
| 1 | Paradoja (acción) | Cayó una estación espacial en su pueblo… y multaron a la NASA 🛰️ | 64 | alto | bajo | el giro cómico del vídeo; multa a la NASA (Guinness) |
| 2 | Paradoja (quién paga) | La NASA no pagó una multa de 400 $… y la pagó un locutor de RADIO 🛰️ | 68 | alto | bajo | desenlace real (Scott Barley, 2009); abre bucle |
| 3 | Cifra | Multaron a la NASA con 400 dólares… por tirar BASURA desde el espacio 🛰️ | 72 | medio | bajo | cifra exacta + absurdo |
| 4 | Cifra (tamaño) | Una estación de 70 TONELADAS cayó del cielo… y el pueblo puso una multa 🛰️ | 74 | medio | medio | «70 t» es la estación entera (75,7 t, Guinness); casi toda ardió al reentrar |

**A/B recomendado**: 1 · 2.

## 2. Portada

Propuesta: `output/portadas/portada_16_skylab.png` (segundo ≈ 12,5: «+70 TONELADAS» con la estación en llamas y las
mascotas reaccionando). Alternativa: segundo ≈ 14,3 («¡KRAKA-BUM!», la estación partiéndose) o ≈ 36,5 (la multa «PAGADO»).

## 3. Descripción

```
¿Y si te cae una estación espacial en el jardín? En julio de 1979 pasó cerca de Esperance (Australia). 🛰️

Skylab, la primera estación espacial de Estados Unidos (más de 70 toneladas), volvió a la atmósfera, se partió en
pedazos y sus restos cayeron sobre el océano Índico y el campo de Australia Occidental. Por suerte, sin heridos.
Lo mejor vino después: el condado de Esperance multó a la NASA con 400 dólares… por tirar basura. La NASA nunca
la pagó; treinta años después, un locutor de radio reunió el dinero entre sus oyentes y saldó la deuda.

📚 Fuentes
- NASA History Office, «45 Years Ago: Skylab Reenters Earth's Atmosphere».
- Smithsonian National Air and Space Museum, «Skylab Falling».
- Guinness World Records, «First fine for littering from space».
- Esperance Museum (restos expuestos).

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #quepasariasi #skylab #nasa #curiosidades
```

## 4. Lista antes de hacerlo público

- [ ] Abrir a mano las fuentes del guion (`guion.md`), sobre todo la de la multa (algunas fuentes la dirigen a «EE. UU.»).
- [ ] Escuchar con auriculares «Esperance», «Skylab» y «mil novecientos setenta y nueve».
- [ ] Revisar que la apertura en frío se entiende sin sonido (fotogramas 0-30).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-16-skylab --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-16-skylab --stage audio --minutes <N> --notes "Escuché las 12 frases"
yt-auto publish review short-16-skylab --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-16-skylab --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
