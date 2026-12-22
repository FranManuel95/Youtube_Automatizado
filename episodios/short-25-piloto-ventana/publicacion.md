# Paquete de publicación · Short 25 «El piloto voló 22 minutos FUERA del avión ✈️😱»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público.

Archivo: `short25_final.mp4` (raíz del repo), 49 s. **Público desde el 22-dic: `F-oPRqWnU4o`**, portada reaplicada (https://studio.youtube.com/video/F-oPRqWnU4o/edit).
- **Formato:** «historia primero», 26 planos dibujados por código en **corte limpio** (colores planos, contorno, una idea por
  imagen), sin IA: `animacion/src/mascotas/piloto_planos.tsx` y `piloto_escenas.tsx`.
- **Gancho reforzado:** en el fotograma 0 el piloto cuelga fuera del avión; la frase 1 dura 1,2 s; hay cambio de plano en el
  segundo 1,2 (su cara) y en el 2,2 (el avión entero, «22 MINUTOS»). El final vuelve al fotograma 0 (bucle).
- **Voces:** 18 frases, 369 créditos.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Todos los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | Gancho = título | El piloto voló 22 minutos FUERA del avión ✈️😱 | 45 | La portada y el primer segundo dicen lo mismo |
| 2 | Dilema | Creían que el piloto había muerto… ¿lo soltaban? ✈️ | 50 | La pregunta del segundo 26, para comentar |
| 3 | Cifra | 84 tornillos demasiado finos sacaron al piloto del avión ✈️ | 58 | El giro del final |

**A/B recomendado:** 1 · 2.

## 2. Portada

**Hecha (v1):** `output/portadas/portada_25_piloto_v1.jpg` (generador `portada.py`, plano `piloto_portada`). Subir con
`--portada output/portadas/portada_25_piloto_v1.jpg` y **reaplicarla al hacerlo público**.

- La imagen del gancho: el piloto contra el viento y el auxiliar que le sujeta las piernas.
- Texto: «22 MINUTOS / FUERA DEL AVIÓN» y sello rojo «¿LO SUELTAN?». Zona segura (regla 11): cifra en y 336, segunda línea en
  494 y sello centrado en 676; sin avisos de `portada_kit`, comprobada a 108 px de ancho.

## 3. Descripción

```
El parabrisas saltó a más de 5.000 metros y el piloto se quedó con medio cuerpo fuera del avión. ✈️😱

10 de junio de 1990, vuelo de Birmingham a Málaga con 81 pasajeros. Un auxiliar agarró al piloto por la cintura hasta que
se le congelaron los brazos. Otro lo relevó y lo sujetó por los tobillos. Creían que ya no vivía, pero no lo soltaron.

A los 22 minutos el copiloto aterrizó en Southampton. El piloto estaba vivo y ningún pasajero resultó herido.

¿Por qué saltó el cristal? Lo acababan de cambiar, y 84 de los 90 tornillos eran unos 0,66 mm más finos de lo debido.

Si creyeras que ya no vive… ¿lo soltarías?

📚 Fuente principal
- AAIB (Reino Unido), informe oficial 1/92: https://www.gov.uk/aaib-reports/1-1992-bac-one-eleven-g-bjrt-10-june-1990

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.
Los personajes son dibujos genéricos: no retratan a la tripulación.

#yapaso #aviacion #piloto #avion #supervivencia #curiosidades #historiasreales
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares la frase 10 (segundo 25, «Creen que no»): puede sonar a pregunta.
- [ ] Escuchar la frase 12 (segundo 28, «Lo agarran por los tobillos»): «lo agarran» suena algo pegado.
- [ ] Revisar que la apertura se entiende sin sonido (fotogramas 0-120).
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí** (la subida ya lo envía marcado; comprobarlo).
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: reaplicar la portada, poner el comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** Todos creían que ya no vivía… ¿Tú lo habrías soltado? ✈️👇
  - Alternativa: 22 minutos agarrando a alguien con los brazos helados. ¿Cuánto aguantarías tú? 🥶👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-25-piloto-ventana --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-25-piloto-ventana --stage audio --minutes <N> --notes "Escuché las 18 frases"
yt-auto publish review short-25-piloto-ventana --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-25-piloto-ventana --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
