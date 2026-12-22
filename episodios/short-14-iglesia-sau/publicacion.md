# Paquete de publicación · Short 14 «Esta iglesia pasó 60 años bajo el agua… y sigue en pie ⛪🌊»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público. La ficha de la versión anterior (v2) está en el historial de git.

Archivo: `short14_final.mp4` (raíz del repo), v3, 54 s. **Sin subir.**
- **Formato:** «historia primero», sin estudio ni portales, en el **2D pintado** que diste por bueno el 21-dic: mundo pintado
  por código y mascotas con su dibujo de siempre. 22 planos (`animacion/src/mascotas/sau_planos.tsx`), sin IA.
- **Gancho reforzado:** en el fotograma 0 el campanario sale del agua entre la niebla; la frase 1 dura 2,7 s; hay cambio de
  plano en el segundo 1,5 (el pez en la ventana) y en el 2,9 (la barca). El final repite el fotograma 0 al revés (bucle).
- **Voces:** 16 frases, 400 créditos.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | Gancho = título | Esta iglesia pasó 60 años BAJO EL AGUA… y sigue en pie ⛪🌊 | 58 | Es la primera frase y la portada dice lo mismo |
| 2 | Paradoja | Si ves esta iglesia ENTERA, es una mala noticia ⛪ | 49 | El giro del final: solo se ve entera cuando falta agua |
| 3 | Cifra | El pantano bajó del 7 % y apareció una iglesia de 1061 ⛪ | 57 | La cifra del segundo 30 |

**A/B recomendado:** 1 · 2.

## 2. Portada

**Hecha (v1):** `output/portadas/portada_14_sau_v1.jpg` (generador `portada.py`, plano `sau_portada`). Subir con
`--portada output/portadas/portada_14_sau_v1.jpg` y **reaplicarla al hacerlo público**.

- El campanario asoma y, bajo la línea del agua, se ve la iglesia entera, con Chispa buceando asombrada.
- Texto: «60 AÑOS / BAJO EL AGUA» y sello rojo «Y SIGUE EN PIE». Zona segura (regla 11): cifra en y 340, segunda línea en
  510 y sello centrado en 680; sin avisos de `portada_kit`.

## 3. Descripción

```
Esta iglesia pasó 60 años bajo el agua… y sigue en pie. ⛪🌊

Sant Romà de Sau (Cataluña) se consagró en 1061. Novecientos años después, en 1962, el pantano de Sau cubrió el pueblo
entero y sus vecinos tuvieron que irse. Desde entonces, cuando el agua baja, asoma el campanario.

En abril de 2023, en plena sequía, el embalse se quedó por debajo del 7 % y la iglesia se vio entera, en seco, de la
puerta al campanario. Fue tanta gente a verla que las carreteras se colapsaron. En 2025 llovió tanto que el pantano pasó
del 5 al 68 % en un mes, y el agua volvió a taparla.

Si un día vuelves a verla entera… es que falta agua.

📚 Fuentes
- Diputació de Barcelona, patrimonio cultural (Sant Romà de Sau).
- Ara, «La gran sequía».
- El Independiente, «Sau, sobrevivir junto a un embalse vacío» (2-4-2023).
- Ara, «Patrimonio de agua dulce» (2025).

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.

#yapaso #sau #cataluña #sequia #pantano #curiosidades #historiasreales
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares la frase 4 (≈ segundo 8, «Su iglesia llevaba allí…»): el reconocedor oyó «suiles» en «su iglesia».
- [ ] Revisar que la apertura se entiende sin sonido (fotogramas 0-90).
- [ ] Abrir a mano las fuentes principales de `guion.md` (la red de este entorno no las deja abrir).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí**.
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** ¿Tú irías a verla cuando baja el agua… o preferirías que no se viera nunca? ⛪👇
  - Alternativa: Hay más pueblos bajo los pantanos. ¿Conoces alguno? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-14-iglesia-sau --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-14-iglesia-sau --stage audio --minutes <N> --notes "Escuché las 16 frases"
yt-auto publish review short-14-iglesia-sau --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-14-iglesia-sau --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
