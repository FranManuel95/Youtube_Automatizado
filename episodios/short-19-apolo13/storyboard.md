# Storyboard · Short 19 v2 «El buzón del Apolo 13» (historia primero)

Plano a plano, en la tabla de `guion.md` (columna «Qué se ve»). Aquí van la dirección de arte y las piezas que hay que
dibujar. Todo se hace en SVG/Remotion por código, **sin IA**. El storyboard viejo, con estudio y portales, está en
`storyboard_v1_estudio.md`.

## Dirección de arte
- **Espacio:** negro azulado `#070b1a`, estrellas en 3 capas (parallax lento), la Tierra azul y la Luna gris. Sin
  sonido en el vacío: la explosión se oye amortiguada y la vemos desde fuera.
- **Cabina del módulo lunar:** oscura y fría (azul acero `#1b2738`, paneles gris verdoso). Luces del panel, la Tierra
  por la ventana triangular y la **alarma roja** (luz `alarma`). La alarma late más deprisa mientras sube el CO₂ y se
  apaga en la frase 15. Todos flotan, con un balanceo lento.
- **Houston (frases 13-14):** sala de control de misión de 1970, con mesas, pantallas verdes y luz cálida de
  fluorescente. Es el único lugar cálido del vídeo: contraste frío/cálido = nave/Tierra.
- **Mar (frase 16):** amanecer en el Pacífico, cápsula cónica con tres paracaídas rojiblancos.
- **Mascotas:** traje `astronauta`. Chispa y Topo solo en primeros planos de pregunta; Bit narra (voz en off). Sin gags.
- **Cifras con golpe:** 2 personas · 30 h → 3 personas · 4 días; barra CO₂; los pasos 1-2-3-4; «17 ABR».

## Piezas nuevas (`animacion/src/mascotas/apolo.tsx`)
| Pieza | Uso | Notas |
|---|---|---|
| `espacio` | fondo de 3, 4, 5 y 18 | estrellas en capas, Tierra, Luna |
| `apolo` | 3-5, 18 | nave de mando cónica + módulo de servicio cilíndrico + módulo lunar «araña»; `explota` (panel que salta + nube), `luces` por módulo, `separa` (el módulo lunar se aleja) |
| `cabina_lm` | F0, 9, 15, 18 | panel con barra `co2` (0-1, verde→rojo), ventana triangular con la Tierra, alarma |
| `buzon` | F0, 14, 15, 18 | el adaptador: filtro cuadrado + cartón + bolsa + cinta + manguera; `paso` 0-4 lo arma por capas |
| `filtros` | 7, 8, 11, 12 | filtro redondo, filtros cuadrados apilados, hueco redondo; `choca` (el cubo rebota) |
| `iconos_tripulacion` | 7, 8, 16 | 2-3 figuras de persona (la 3.ª en rojo, luego todas en verde) + reloj/calendario |
| `control_mision` | 13, 14 | mesas, pantallas, objetos que caen sobre la mesa (cinta, bolsas, cartón, manguera) |
| `radio` | 14 | onda de Houston a la nave |
| `amerizaje` | 16 | cápsula, tres paracaídas, mar, salpicadura |

## Ritmo
- Un cambio fuerte cada ≤ 3 s; corte antes del segundo 3 (frase 2) y antes del 6 (frase 3).
- Planos `detalle` en 4, 7, 11 y 15 (`render_mascotas.sh` exige al menos uno).
- Sonido:
  - ambiente de zumbido de cabina más alarma;
  - Houston con murmullo de sala y radio con «beep» de Quindar;
  - mar al final;
  - música tensa hasta la 11, de ingenio en la 13-15 y épica suave en la 16.
