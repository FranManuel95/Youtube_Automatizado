# Storyboard · Short 02 St. Francis (1080×1920, 30 fps)

Estilo: el de la serie, grabado sepia (`short-01-melaza/biblia_estilo.md`), con "hervor", grano y viñeta. Color de acento: **azul pizarra** para el agua y la noche. El ámbar de la melaza se reserva para sellos y cifras, como firma de la serie.

## Plano a plano

| # | Escena | Movimiento (nunca estático > 2,5 s) | Cambio fuerte | Componente |
|---|---|---|---|---|
| 0 | Presa llena de día, sol | cámara que baja; el sello SEGURA cae con golpe en "segura" | entrada | `GanchoPresa` (nuevo) |
| 1 | Día → noche en 0,3 s; el sello se agrieta | grieta que corre; **400+** entra con temblor en "cuatrocientas" | corte día/noche | `GanchoPresa` |
| 2a | Mapa de EE. UU. → California | zoom rápido con estela | wipe | `MapaEEUU` (reutilizado, destino LA) |
| 2b | Cañón de San Francisquito (OSM grabado) con la presa marcada | zoom 0,6 → 1,1 | hoja que entra | `MapaValle` (como `NorthEnd`) |
| 2c | Cota de 60 m junto a la silueta de un edificio de 20 plantas | la cota crece del suelo | foto 1927 (presa llena, USGS) con flash | `CorteAltura` + `FotoArchivo` |
| 3 | Sección transversal: bloques que suben, base fija; silueta discontinua de la base necesaria | bloques que caen uno a uno; la presa cabecea | hoja | `CorteRecrecido` (nuevo) |
| 4 | Cimiento en corte: gotas que atraviesan la roca, granos que se desprenden | partículas que caen y un hueco que crece | hoja | `CorteRoca` (nuevo) |
| 5 | Calendario 12-MAR → chorro marrón por la ladera; teléfono que suena | hojas del calendario; chorro animado; timbre que vibra | hoja | `CorteCalendario` (reutilizado) + `CorteFuga` |
| 6 | Portapapeles: casillas ✔ una a una → sello SEGURA | trazo de los ✔; golpe del sello | hoja | `CortePortapapeles` |
| 7 | Reloj 23:57 a pantalla completa → la presa se parte en bloques | aguja que salta; bloques que vuelan; **0,4 s de silencio** antes | corte seco | `CorteRotura` (nuevo) |
| 8 | Mapa del valle: la ola recorre el río hasta el Pacífico (trazado OSM del Santa Clara) | frente de agua animado; contador de km | mapa + 2 fotos de 1928 | `MapaValle` + `FotoArchivo` |
| 9 | Casa del vigilante bajo la presa | foto de la sección central en pie (USGS, 17-mar-1928) con lento acercamiento | foto | `FotoArchivo` |
| 10 | Ficha mecanografiada "INVESTIGACIÓN · 1928" | la cita se teclea letra a letra | hoja | `CorteCita` (nuevo) |
| 11 | Balanza: un hombre solo frente a la presa | la balanza se inclina; sello VEREDICTO | hoja | `CorteBalanza` (nuevo) |
| 12 | Planos con sello REVISADO · CALIFORNIA · 1929 | el plano se dibuja (igual que `CorteFirma`) | hoja | `CorteFirma` (reutilizado, con otro texto) |
| 13 | **400+** vuelve; sello UN SOLO HOMBRE; el agua barre la pantalla | igual que `CorteMoraleja` + `OlaFinal` en azul | hoja + barrido | `CorteMoraleja` (parametrizado) |

## Fotos de archivo (Wikimedia Commons, comprobadas vía API)

| Foto | Uso | Licencia |
|---|---|---|
| File:The St. Francis Dam.jpg (USGS, H.T. Stearns, feb-1927) | 2c: la presa llena | Dominio público (USGS) |
| File:St. Francis Dam after the 1928 failure.jpg (USGS, 17-mar-1928) | 9: sección central en pie | Dominio público (USGS) |
| File:St. Francis abutment.jpg (USGS, 17-mar-1928) | 8: estribo arrasado | Dominio público (USGS) |
| File:Saint Francisdam te Los Angeles, RP-F-2007-140-7-2/-3.jpg (Rijksmuseum, 1928) | 8: el valle tras la ola | CC0 |
| File:Barrage de St Francis en Californie (Pacific) - btv1b53197516p.jpg (BnF/Agence Rol, 1928) | reserva | Dominio público |

Antes de publicar, revisar la página de cada archivo (lección del 01).

## Pre-puntuación con la rúbrica (en papel, antes de producir)

| # | Criterio | Previsto | Por qué |
|---|---|---|---|
| 1 ★ | Gancho | 2 | Giro ("segura" → "esa noche") + cifra (400+) en ~6,5 s; voz en ≤ 0,3 s. Riesgo: pasa de 6 s → vigilar con la voz real |
| 2 | Orden | 2 | Gancho → contexto → 2 causas → detonante → clímax → giro → desenlace → consecuencia |
| 3 ★ | Movimiento | 2 | Cada plano lleva un movimiento definido arriba |
| 4 | Densidad | 2 | 20+ cambios fuertes planificados en ~60 s |
| 5 | Cifras demostradas | 2 | 60 m con escala de edificio; 400+ con tipografía cinética; 23:57 en reloj; ola sobre el mapa |
| 6 | Sincronía | 2 | Sellos y golpes por palabra (`palabras.json`) |
| 7 ★ | Exactitud | 2 | Tabla completa; lo probable va marcado ("probablemente") |
| 8 | Legibilidad | 2 | Mismo sistema de subtítulos y zona segura que el 01 |
| 9 | Sonido | 2 | Receta de la v8: riser, silencio y sub-grave en la rotura, reverb por escena |
| 10 | Identidad | 2 | Misma estética que el 01 + fórmula de cierre "N vidas. Por…" como firma de serie |
| 11 ★ | Desenlace | 2 | Consecuencia (ley de 1929) + moraleja + bucle visual |

**Previsto: 22/22.** El riesgo principal es la duración, unos 60 s, que se mide con la voz real. Si se pasa, recorto la frase 9 o la 12.

## Plan técnico

- **Plantilla genérica**: `escenas.json` por episodio (frase → escena, fotos y efectos) que leen la composición y `sonido_short.py`. La aprovecho aquí en lugar de copiar `ShortMapa.tsx`.
- **Mapa**: `mapa_grabado.py` con el cañón y el río Santa Clara hasta el mar (Overpass/OSM, ODbL).
- **Escenas SVG nuevas**: `GanchoPresa`, `CorteRecrecido`, `CorteRoca`, `CorteFuga`, `CortePortapapeles`, `CorteRotura`, `CorteCita`, `CorteBalanza`. Van al catálogo de `escenas.md`.
- **Mejora del episodio, para medir**: efectos de sonido reales con licencia CC0 en los impactos (punto 6 de "Siguiente nivel").

## Estado v1 (producción)

- Render 58,5 s · −14,9 LUFS · −3,3 dBTP · auditor «apto para revisión humana» (aviso: hueco de 13 s sin corte fuerte detectado, 7-20 s).
- Fotos usadas: USGS «St. Francis Dam after the 1928 failure» (PD) y Rijksmuseum RP-F-2007-140-7 (CC0, recorte vertical).
  La de 1927 (presa llena) no se pudo descargar (Wikimedia 429); CorteAltura la sustituye.
- Mapa: datos OSM (ODbL) vía API oficial (Overpass caído). Citar «© OpenStreetMap contributors» en la descripción.
- Sonido: sintetizado (`sonido_escenas.py`), sin librerías externas.
