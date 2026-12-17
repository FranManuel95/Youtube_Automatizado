# Paquete de publicación · Short 20 «Nadie sabía si estaban VIVOS… y 17 días después subió una nota ⛏️»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short20_final.mp4` (aún no existe: **fase 1 = guion verificado**; voces sin generar, esperan tu OK al coste).
Estructura (regla 10): estudio vestido con el tema y el suceso del gancho en el fotograma 0 → «Bip. Ya pasó.» y portal →
historia → portal → estudio (bucle con el inicio). Detalle en `storyboard.md`.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Títulos con paradoja de acción, sin «Ya pasó», todos ciertos.

| # | Estilo | Título | Car. | Riesgo clickbait |
|---|---|---|---|---|
| 1 | Paradoja (acción) | Nadie sabía si estaban VIVOS… y 17 días después subió una nota ⛏️ | 65 | bajo |
| 2 | Cifra | Atrapados a 700 M bajo tierra… y salieron los 33 ⛏️ | 51 | bajo |
| 3 | Paradoja (supervivencia) | Comían 2 cucharadas de atún cada 2 días… y AGUANTARON 69 días | 61 | bajo |

**A/B recomendado**: 1 · 2.

## 2. Portada

Propuesta (la haces tú en Studio): Nota de papel con letras rojas «ESTAMOS BIEN EN EL REFUGIO LOS 33» atada a una broca, iluminada por el haz de un casco en la oscuridad; cifra **«17 DÍAS»** arriba; Topo tiznado y con barba de días, boquiabierto; Chispa con casco minero. Momento: frase 11.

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
- [ ] Revisar que la apertura en frío se entiende sin sonido (fotogramas 0-30).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-20-los33 --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-20-los33 --stage audio --minutes <N> --notes "Escuché las 16 frases"
yt-auto publish review short-20-los33 --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-20-los33 --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
