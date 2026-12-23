# Paquete de publicación · Short 28 «47 vagones y NADIE dentro… ¿lo para? 🚂😱»

> Borrador preparado por el agente. **Nada se sube sin tu permiso para este vídeo** (regla 9). Si lo pides, se sube
> en PRIVADO y marcado como contenido sintético; tú revisas, eliges título y portada y registras tu revisión (sección 5)
> antes de hacerlo público.

Archivo: `short28_final.mp4` (raíz del repo), 49,7 s. **Sin subir.**
- **Formato:** «historia primero», 35 planos dibujados por código en **corte limpio**, sin IA (`animacion/src/mascotas/tren_set.tsx`,
  `tren_planos.tsx`, `tren_final.tsx`). El tren va siempre hacia la derecha; lo único naranja es el hombre que salta.
- **Gancho:** en el fotograma 0 él ya corre pegado al tren, con la mano a un palmo de la barra; la frase 1 dura 0,9 s. El final vuelve al fotograma 0 (bucle).
- **Duda abierta:** si lo para no se sabe hasta el segundo 37; el giro (por qué corría tanto) llega en el 42.
- **Voces:** 20 frases, una toma cada una, **387 créditos**.

## 1. Títulos para el A/B

La fila 1 es la que lee la subida. Los datos están en la tabla de verificación de `guion.md`.

| # | Estilo | Título | Car. | Por qué |
|---|---|---|---|---|
| 1 | Gancho = título | 47 vagones y NADIE dentro… ¿lo para? 🚂😱 | 41 | La portada y el primer segundo dicen lo mismo |
| 2 | Humano | Solo tenía UN intento para subir a ese tren 🚂 | 46 | La apuesta del segundo 2 |
| 3 | Causa | Se bajó un momento… y el tren se fue SOLO 🚂 | 44 | El error que lo empezó todo |

**A/B recomendado:** 1 · 2.

## 2. Portada

**Hecha (v1):** `output/portadas/portada_28_tren_v1.jpg` (generador `portada.py`, plano `tren_portada`). Subir con
`--portada output/portadas/portada_28_tren_v1.jpg` y **reaplicarla al hacerlo público**.

- Texto: «47 VAGONES / Y NADIE DENTRO» y sello rojo «¿LO PARA?». Zona segura (regla 11), sin avisos de `portada_kit`, comprobada a 108 px y con
  el recorte de la cuadrícula.

## 3. Descripción

```
47 vagones, una locomotora a toda potencia… y nadie dentro. 🚂😱

Ohio (EE. UU.), 15 de mayo de 2001. El maquinista se baja a cambiar una aguja y el tren se va solo. Intenta volver a subir, pero la barandilla está mojada. Dos de los vagones llevan fenol, un químico tóxico.

Ponen un descarrilador en la vía y el tren lo aparta. La policía dispara al botón de corte de combustible: nada. Al final, otra locomotora lo alcanza por detrás, se engancha a la cola y lo frena lo justo para que un hombre corra a su lado, se agarre, suba y lo pare. Tenía un intento.

Había recorrido unos 106 km en casi dos horas. El maquinista creyó que lo dejaba frenando, pero no completó la selección del freno y el tren se quedó a toda potencia. Nadie murió.

La historia inspiró una película en 2010.

¿Tú habrías saltado a ese tren?

📚 Fuentes principales
- CNN (2001), habla el hombre que subió al tren: https://www.cnn.com/chat/transcripts/2001/05/16/hosfeld.cnna/
- CNN (2001), los trabajadores lo cuentan: https://www.cnn.com/2001/US/05/16/runaway.train/index.html
- Deseret News (2001): https://www.deseret.com/2001/5/17/19586665/engineer-error-is-blamed-for-runaway-train/
- Informe de la compañía (copia): https://kohlin.com/CSX8888/z-final-report.htm

🎙️ Voces sintéticas (ElevenLabs) · animación por código (Remotion) · música y efectos sintetizados por código.
Los personajes y el tren son dibujos genéricos: no retratan a personas ni empresas reales.

#yapaso #tren #historiasreales #rescate #ohio #curiosidades #supervivencia
```

## 4. Lista antes de hacerlo público

- [ ] Escuchar con auriculares la frase 1 («¡Agárrate!») y la 7 (susurro de Topo): son las que peor oye el reconocedor de voz.
- [ ] Revisar que la apertura se entiende sin sonido.
- [ ] Verificación: las webs de las fuentes no se pudieron abrir desde aquí; los datos salen de extractos del buscador (`guion.md`). Abrir al menos las dos de CNN.
- [ ] YouTube Studio → «Contenido alterado o sintético»: **Sí** (la subida ya lo envía marcado; comprobarlo).
- [ ] Elegir título y portada; hacer al menos un cambio propio.
- [ ] Registrar tu revisión (sección 5).
- [ ] Ya público: reaplicar la portada, poner el comentario del canal y fijarlo en Studio.
  - **Comentario propuesto:** Un tren sin nadie, 47 vagones y un solo intento… ¿tú habrías saltado? 🚂👇
  - Alternativa: Se bajó un momento y el tren se fue solo 😳 ¿Qué es lo peor que te ha pasado por un despiste? 👇

## 5. Registro de revisión humana (CLAUDE.md, regla 1) — lo completas tú

```bash
yt-auto publish review short-28-tren --stage script --minutes <N> --notes "Aprobé guion y verificación"
yt-auto publish review short-28-tren --stage audio --minutes <N> --notes "Escuché las 20 frases"
yt-auto publish review short-28-tren --stage editing --minutes <N> --notes "Revisé el montaje: <qué cambié>"
yt-auto publish review short-28-tren --stage publishing --minutes <N> --notes "Título <x>, portada <y>, casilla IA"
```
