# Paquete de publicación · Short 20 v2 «Esta nota subió desde 700 METROS bajo tierra… ⛏️»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short20_final.mp4` (raíz del repo). **Público desde el 20-dic: `ujsr3DrKxBo`** (título #1, portada v1 reaplicada, comentario del canal puesto). Auditoría: 50,3 s · −14,3 LUFS · pico −3,4 dBTP · 20 tomas · cine APTA · aviso: 4,2 s sin corte fuerte desde el 39,0 s.
- **Formato:** «historia primero» (como el 17 v5, el 22 y el 23): sin estudio, sin portal, sin gags.
- **Gancho reforzado** (recomendación de YouTube del 20-dic): la nota sale de la tierra en el fotograma 0, la frase 1
  dura 2,9 s y hay corte de plano en el 3,3 s.
- **Voces:** 15 frases, 422 créditos. 49,1 s de voz.

**Qué medir tras publicarlo:** el porcentaje de «vistos frente a deslizados» comparado con el 23 (mismo formato, gancho
más lento) y la retención en los primeros 3 s.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Por qué |
|---|---|---|---|
| 1 | Gancho visual | Esta nota subió desde 700 METROS bajo tierra… ⛏️ | Es la primera frase del vídeo: título y gancho coinciden |
| 2 | Paradoja | Nadie sabía si estaban VIVOS… y 17 días después subió una nota ⛏️ | Misterio con cifra |
| 3 | Supervivencia | 2 cucharadas de atún cada 2 días… y aguantaron 69 DÍAS bajo tierra | Cifra concreta |

**A/B recomendado:** 1 · 2.

## 2. Portada

**Hecha (v1):** `output/portadas/portada_20_los33_v2.jpg` (generador `portada.py`: fotograma 12 sin subtítulos + recorte de
Chispa minera). La sonda saliendo de noche con el papel y las letras rojas; «700 m / BAJO TIERRA» y sello rojo
«¿Y ESTABAN VIVOS?». Subir con `--portada output/portadas/portada_20_los33_v2.jpg` y **reaplicarla al hacerlo público**.

## 3. Descripción

```
¿Y si te quedas atrapado a 700 metros bajo tierra? En 2010 les pasó a 33 mineros en Chile. ⛏️

El 5 de agosto de 2010 un derrumbe dejó atrapados a 33 mineros en la mina San José, en Atacama (Chile). Racionaban la
comida: dos cucharadas de atún cada dos días. Arriba perforaban para encontrarlos. El 22 de agosto, 17 días después, la
octava sonda subió con una nota escrita en rojo: «Estamos bien en el refugio los 33». Los sacaron de uno en uno en la
cápsula Fénix, de unos 53 cm de ancho, que se diseñó con ayuda de la NASA. El 13 de octubre, a los 69 días, salió el
último.

📚 Fuentes
- Radio Universidad de Chile (22-8-2010): «Los 33 mineros están vivos».
- Smithsonian Magazine: «The Capsule That Saved the Chilean Miners».
- History.com: «Chilean miners are rescued after 69 days underground».
- NBC News (2010): raciones de los mineros atrapados.

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #chile #los33 #mineros #historiasreales #curiosidades
```

## 4. Lista antes de hacerlo público

- [ ] Abrir a mano las fuentes del guion (`guion.md`).
- [ ] Escuchar con auriculares «setecientos», «Fénix» y la cita de la nota.
- [ ] Revisar que el fotograma 0 se entiende sin sonido (la sonda con la nota).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: comentario del canal (se puede poner por API) y fijarlo en Studio.
  - **Comentario propuesto:** Si tuvieras que mandar UNA nota desde 700 metros bajo tierra… ¿qué escribirías? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-20-los33 --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-20-los33 --stage audio --minutes <N> --notes "Escuché las 15 frases"
yt-auto publish review short-20-los33 --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-20-los33 --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
