# Paquete de publicación · Short 09 «¿Y si a todos tus vecinos les toca la lotería menos a ti? Ya pasó»

> **v2 (17-dic-2026, plantilla de retención): `short09_final.mp4`, 44,4 s** (la anterior queda como `short09_v1.mp4`). Gancho en el fotograma 0: fiesta en el estudio con el bombo girando, lluvia de décimos y «720 M€ · ¿A TODOS MENOS A TI?»; a Chispa se le sale el alma. Línea 2 recortada a «Bip. Ya pasó.» y portal al momento. Bucle abierto: «ESPERA… MENOS UNA CASA». Frases quitadas (sin regenerar voces): «¿Y cuánto les tocó?», «¿Y ahora qué hace cada Navidad?» y el epílogo «Desde entonces, se la llevan a casa…». Piezas nuevas: `bombo`, `billetes`, `cava`, `vuela` (bola del 5 gigante). Gags: tortita* (la bola), disparado* (el corcho del cava), alma, globo, antena con chispas. **Sigue pendiente que confirmes 58268 / 400.000 € en loteriasyapuestas.es.** Portada nueva: `output/portadas/portada_09_*.png` (sin subtítulos). **Hay que volver a subirlo: lo que haya en YouTube es la v1.**

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO; tú revisas, eliges título y portada y registras tu revisión (sección 5) antes de hacerlo público.

Archivo: `short09_final.mp4` (raíz del repo, fuera de git; 53,9 s; auditoría OK: −14,2 LUFS, pico −3,4 dBTP,
43 cortes). **Subido en PRIVADO: `OUlloleuxUI`** (con tu permiso, 16-dic-2026).
Estructura (regla 10): estudio con fiesta, corchos y décimos 58268 en el fotograma 0 y Chispa triste → portal →
Sodeto → portal → estudio («¡ding-dong!… ¡corre a abrir!», bucle con el inicio).

## 1. Títulos para el A/B

| # | Estilo | Título | Car. | Riesgo clickbait |
|---|---|---|---|---|
| 1 | Serie (open loop) | ¿Y si a todos tus vecinos les toca la lotería menos a ti? Ya pasó | 63 | bajo |
| 2 | Paradoja | Le tocó el Gordo a todo el pueblo… menos a una casa | 50 | bajo |
| 3 | Revelación | 70 casas, 69 premiadas: el pueblo del Gordo de 2011 | 51 | bajo |
| 4 | Open loop | Nadie llamó a su puerta… y se quedó sin el Gordo | 48 | bajo |

**A/B recomendado**: 1 · 2 · 4.

## 2. Portada

Propuesta: fotograma **10** (décimos 58268, «¡POP!» y Chispa triste) o **780** (la cuadrícula «70 CASAS» con la ✗).

```bash
cd animacion && npx remotion still Mascotas ../portada_09.jpg --frame=10 --props='{"episodio":"short-09"}'
```

## 3. Descripción

```
¿Y si a todo tu pueblo le toca la lotería… menos a ti? En Sodeto (Huesca) pasó. 🎄

El Gordo de Navidad de 2011, el 58268, se vendió entero en Grañén (Los Monegros). En el pueblo vecino de Sodeto,
la asociación de amas de casa vendió participaciones puerta a puerta: de unas 70 casas compraron todas menos una,
la de Costis Mitsotakis, un cineasta griego al que nadie pasó a vendérsela. Cada participación de 5 € cobró
100.000 €, y el número repartió 720 millones. Costis grabó la fiesta… y desde entonces le llevan la lotería a casa.

📚 Fuentes
- Público, 22-12-2011 (sorteo de Navidad 2011, número 58268).
- RTPA/EFE, 22-12-2011 (la lotera de Grañén vendió el Gordo a la Asociación de Amas de Casa).
- AP vía Al Jazeera, 23-12-2011 («Tiny Spanish town cheers "fat" lottery win»).
- The New York Times (feb-2012), resumido en Newser («Entire Town Wins Lottery— Except for One Guy»).
- 99 % Invisible, «El Gordo».

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #quepasariasi #loteria #elgordo #huesca
```

## 4. Lista antes de hacerlo público

- [ ] **Confirmar a mano** en loteriasyapuestas.es el Gordo de 2011: 58268 y 400.000 €/décimo (la web oficial
      bloquea al agente).
- [ ] Escuchar con auriculares «Sodeto», «Grañén», «Monegros» y «Costis».
- [ ] Revisar que la apertura en frío se entiende sin sonido (fotogramas 0-30).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-09-loteria-sodeto --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-09-loteria-sodeto --stage audio --minutes <N> --notes "Escuché las 14 frases"
yt-auto publish review short-09-loteria-sodeto --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-09-loteria-sodeto --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
