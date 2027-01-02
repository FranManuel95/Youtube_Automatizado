// Short 37: el grupo que quiso comprar la lotería entera (Virginia, EE. UU., 1992). Piezas y decorados.
// Código de color, igual en todos los planos: MORADO = quien compra · AMARILLO = los boletos · ROJO = las máquinas · NEGRO = el número que falta · VERDE = el dinero.
// El supermercado va en azul verdoso apagado para que lo morado y lo amarillo salten. Personas genéricas, sin marcas.
import React from 'react';
import {Dib, P2, T, circ, lin} from './piloto_planos';
import {Quien} from './niagara_set';
import {Texto} from './piloto_escenas';
import {lim, mez, n1, rebote, rnd, tinte} from './pintura';

export const MOR = '#9A55E8', BOL = '#FFDF6B', BOL2 = '#FFF6DA', BOL3 = '#FFC93C', VD = '#63C77E', VD2 = '#3E9E62', NEG = '#12152E', ROJO = '#F0473E', AMAR = '#FFD23C';
export const COMPRA: Quien = {camisa: MOR, pantalon: '#46337E', piel: '#F3C79C', pelo: '#33232A', estilo: 'corto', largo: true, manga: true, zapato: '#2B2345', cab: 1.08, h: 150, w: 66};
export const SOCIA: Quien = {...COMPRA, camisa: '#B77CF2', piel: '#B97A50', pelo: '#241A22', estilo: 'melena', h: 144, w: 60};
export const SOCIO: Quien = {...COMPRA, camisa: '#7D48C9', piel: '#F6D0A8', pelo: '#C9883A', estilo: 'rizo', h: 146, w: 62};
export const CAJERA: Quien = {camisa: '#2FA36B', pantalon: '#39415F', piel: '#F6CBA4', pelo: '#8A4B22', estilo: 'melena', largo: true, manga: true, cab: 1.06, h: 146, w: 60};
export const LOTERO: Quien = {camisa: '#33608F', pantalon: '#2B3A5C', piel: '#EDBE92', pelo: '#D9DEEA', estilo: 'corto', largo: true, manga: true, cab: 1.06, h: 152, w: 68};
export const PREMIO = [8, 11, 13, 15, 19, 20]; // combinación real del 15-feb-1992 (nota de AP, Roanoke Times)

// ------------------------------------------------------------------ lo que llevan puesto
export const Traje: React.FC<{c?: string; h?: number}> = ({c = AMAR}) => <g><Dib o={6} q={[{d: 'M-34,-16 L0,34 L34,-16 L16,-24 H-16 Z', c: '#FFFFFF'}]} /><Dib o={5} q={[{d: 'M-11,18 H11 L16,34 L10,92 L0,108 L-10,92 L-16,34 Z', c}]} /></g>;
export const Delantal: React.FC<{h?: number}> = ({h = 146}) => <g><Dib o={6} q={[{d: `M-36,18 H36 L44,${h + 4} Q0,${h + 14} -44,${h + 4} Z`, c: '#FFFFFF'}]} /><path d="M-36,18 L-46,-8 M36,18 L46,-8" stroke={T} strokeWidth={7} /><rect x={-26} y={34} width={40} height={18} rx={4} fill={AMAR} stroke={T} strokeWidth={4} /></g>;
export const Gafas: React.FC = () => <g fill="none" stroke={T} strokeWidth={8}><rect x={-62} y={-30} width={46} height={42} rx={14} fill="#CFEAF8" fillOpacity={0.35} /><rect x={-14} y={-30} width={46} height={42} rx={14} fill="#CFEAF8" fillOpacity={0.35} /><path d="M32,-14 L58,-8" /></g>;

// ------------------------------------------------------------------ boletos y billetes
/** boleto pequeño, para montones. `k` 0-2 = tono; `g` giro */
export const Mini: React.FC<{x: number; y: number; g?: number; e?: number; k?: number; c?: string}> = ({x, y, g = 0, e = 1, k = 0, c}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${n1(e * 1000)}e-3)`}><rect x={-31} y={-45} width={62} height={90} rx={5} fill={c ?? [BOL, BOL2, BOL3][k]} stroke={T} strokeWidth={6.5} /><path d="M-18,-27 H18" stroke={c ? tinte(c, T, 0.3) : ROJO} strokeWidth={9} /><path d="M-18,-7 H18 M-18,10 H18 M-18,27 H4" stroke={tinte(c ?? BOL3, T, 0.42)} strokeWidth={6} /></g>
);
/** billete verde */
export const Billete: React.FC<{x: number; y: number; g?: number; e?: number; t?: string}> = ({x, y, g = 0, e = 1, t}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${n1(e * 1000)}e-3)`}><rect x={-62} y={-31} width={124} height={62} rx={5} fill={VD} stroke={T} strokeWidth={7} /><rect x={-50} y={-20} width={100} height={40} rx={3} fill="none" stroke="#D5F5DC" strokeWidth={4} /><circle r={t ? 19 : 14} fill="#D5F5DC" stroke={VD2} strokeWidth={5} />{t && <text textAnchor="middle" y={9} fontSize={t.length > 2 ? 19 : 27} fontWeight={900} fontFamily="Arial, sans-serif" fill={T}>{t}</text>}</g>
);
/** boleto grande con sus seis números. Origen = centro; 520 × 700 */
export const BoletoG: React.FC<{x: number; y: number; e?: number; g?: number; n?: number[]; brilla?: number; c?: string}> = ({x, y, e = 1, g = 0, n = [3, 9, 17, 24, 31, 40], brilla = 0, c = BOL}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${n1(e * 1000)}e-3)`}>
    {brilla > 0 && <g opacity={brilla}>{Array.from({length: 14}, (_, i) => <path key={i} transform={`rotate(${n1(i * 25.7 + brilla * 12)})`} d="M-58,-250 L0,-640 L58,-250 Z" fill="#FFF8D2" />)}</g>}
    <Dib o={11} q={[{d: `M-260,-340 ${Array.from({length: 13}, (_, i) => `L${n1(-260 + (i + 0.5) * 40)},${i % 2 ? -340 : -362}`).join(' ')} L260,-340 V340 ${Array.from({length: 13}, (_, i) => `L${n1(260 - (i + 0.5) * 40)},${i % 2 ? 340 : 362}`).join(' ')} L-260,340 Z`, c}]} />
    <rect x={-214} y={-292} width={428} height={126} rx={12} fill={ROJO} stroke={T} strokeWidth={9} /><Texto x={0} y={-206} t="LOTERÍA" size={88} c="#fff" borde={0} />
    {n.map((v, i) => { const cx = -140 + (i % 3) * 140, cy = -72 + Math.floor(i / 3) * 142; return <g key={i}><circle cx={cx} cy={cy} r={60} fill="#fff" stroke={T} strokeWidth={9} /><Texto x={cx} y={cy + 24} t={String(v)} size={70} c={T} borde={0} /></g>; })}
    <path d="M-190,190 V290 M-166,190 V290 M-150,190 V290 M-120,190 V290 M-104,190 V290 M-70,190 V290 M-52,190 V290 M-34,190 V290 M0,190 V290" stroke={T} strokeWidth={9} /><Texto x={126} y={272} t="1 $" size={92} c={T} borde={0} />
  </g>
);
/** maleta. `abre` 0 cerrada – 1 abierta y llena de billetes. Origen = centro del suelo */
export const Maleta: React.FC<{x: number; y: number; e?: number; g?: number; abre?: number; llena?: number}> = ({x, y, e = 1, g = 0, abre = 0, llena = 1}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${n1(e * 1000)}e-3)`}>
    {abre > 0 ? <g>
      <Dib o={8} q={[{d: `M-146,-84 L-128,${n1(-84 - 150 * abre)} H128 L146,-84 Z`, c: '#7A4A33'}]} /><path d={`M-122,-90 L-108,${n1(-84 - 130 * abre)} H108 L122,-90 Z`} fill="#A86B48" />
      {Array.from({length: Math.round(9 * llena)}, (_, i) => <Billete key={i} x={-92 + (i % 4) * 62 - Math.floor(i / 4) * 6} y={-92 - Math.floor(i / 4) * 24} g={(rnd(i) - 0.5) * 16} e={0.78} />)}
      <Dib o={8} q={[{d: 'M-150,-88 H150 V0 Q150,8 142,8 H-142 Q-150,8 -150,0 Z', c: '#8F5638'}]} /><path d="M-150,-44 H150" stroke="#6B3E29" strokeWidth={8} /><rect x={-20} y={-58} width={40} height={30} rx={4} fill={AMAR} stroke={T} strokeWidth={6} />
    </g> : <g><path d="M-38,-190 V-214 Q-38,-230 -22,-230 H22 Q38,-230 38,-214 V-190" fill="none" stroke={T} strokeWidth={26} /><path d="M-38,-190 V-214 Q-38,-230 -22,-230 H22 Q38,-230 38,-214 V-190" fill="none" stroke="#6B3E29" strokeWidth={11} /><Dib o={8} q={[{d: 'M-138,-190 H138 Q150,-190 150,-178 V-6 Q150,6 138,6 H-138 Q-150,6 -150,-6 V-178 Q-150,-190 -138,-190 Z', c: '#8F5638'}]} /><path d="M-96,-190 V6 M96,-190 V6" stroke="#6B3E29" strokeWidth={18} /><rect x={-22} y={-156} width={44} height={32} rx={4} fill={AMAR} stroke={T} strokeWidth={6} /></g>}
  </g>
);

// ------------------------------------------------------------------ rellenar una forma de piezas (ola, montaña)
const dentro = (P: P2[], x: number, y: number) => { let d = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j]; if (b > y !== e > y && x < ((c - a) * (y - b)) / (e - b) + a) d = !d; } return d; };
export const bez = (a: P2, b: P2, c: P2, d: P2, n = 14): P2[] => Array.from({length: n}, (_, i) => { const u = (i + 1) / n, q = 1 - u; return [0, 1].map((k) => q ** 3 * a[k] + 3 * q * q * u * b[k] + 3 * q * u * u * c[k] + u ** 3 * d[k]) as P2; });
/** piezas repartidas dentro del polígono `P`, sobre un fondo liso con contorno. (vx, vy) = corriente en px por fotograma */
export const Relleno: React.FC<{P: P2[]; f?: number; paso?: number; e?: number; vx?: number; vy?: number; s?: number; c?: string; dinero?: boolean; mini?: string; baila?: number; borde?: number}> = ({P, f = 0, paso = 66, e = 1, vx = 0, vy = 0, s = 0, c = '#E3A62F', dinero, mini, baila = 0, borde = 12}) => {
  const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x0 = Math.min(...xs) - paso, x1 = Math.max(...xs) + paso, y0 = Math.min(...ys) - paso, y1 = Math.max(...ys) + paso, sx = f * vx, sy = f * vy;
  const i0 = Math.floor((x0 - sx) / paso), i1 = Math.ceil((x1 - sx) / paso), j0 = Math.floor((y0 - sy) / paso), j1 = Math.ceil((y1 - sy) / paso), Q: React.ReactNode[] = [];
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const h = i * 37 + j * 101 + s, x = i * paso + sx + (rnd(h) - 0.5) * paso * 0.7 + (j % 2 ? paso / 2 : 0), y = j * paso + sy + (rnd(h + 7) - 0.5) * paso * 0.7;
    if (!dentro(P, x, y)) continue;
    const g = (rnd(h + 3) - 0.5) * 150 + (baila ? Math.sin(f * 0.25 + h) * baila : 0);
    Q.push(dinero ? <Billete key={`${i},${j}`} x={x} y={y} g={g * 0.5} e={e} /> : <Mini key={`${i},${j}`} x={x} y={y} g={g} e={e} k={Math.floor(rnd(h + 5) * 2.99)} c={mini} />);
  }
  return <g><path d={`M${P.map((p) => `${n1(p[0])},${n1(p[1])}`).join(' L')} Z`} fill={c} stroke={T} strokeWidth={borde} strokeLinejoin="round" />{Q}</g>;
};
/** montaña: perfil de campana con base en `y`. `k` 0-1 = cuánto ha crecido */
export const monte = (x: number, y: number, w: number, h: number, k = 1, s = 0): P2[] => [[x - w, y], ...Array.from({length: 25}, (_, i) => { const u = i / 24, q = Math.sin(u * Math.PI); return [x - w + 2 * w * u, y - h * k * Math.pow(q, 1.5) * (1 + (rnd(i + s) - 0.5) * 0.1)] as P2; }), [x + w, y]];

/** la ola de boletos, de lado, rompiendo hacia la izquierda. (x, y) = pie; `h` = altura; `rompe` 0-1 = la cresta se curva */
export const OlaBol: React.FC<{f: number; x: number; y: number; h: number; rompe?: number; cola?: number; caen?: number; e?: number}> = ({f, x, y, h, rompe = 1, cola = 1100, caen = 14, e = 1}) => {
  const tip: P2 = [mez(230, 20, rompe), -h * mez(0.98, 0.72, rompe)], top: P2 = [430, -h], c1: P2 = [mez(340, 250, rompe), -h * 1.04], c2: P2 = [mez(260, 80, rompe), -h * 0.98], cara: P2 = [mez(150, 236, rompe), -h * 0.6];
  const P: P2[] = [[cola, 60], [cola, -h * 0.62], ...bez([cola, -h * 0.62], [900, -h * 0.84], [700, -h * 1.0], top), ...bez(top, c1, c2, tip), ...bez(tip, [mez(190, 110, rompe), -h * 0.88], [cara[0] - 20, -h * 0.8], cara), ...bez(cara, [cara[0] + 20, -h * 0.34], [120, -h * 0.1], [-90, 60])];
  const cr = bez([700, -h * 0.97], [560, -h * 1.02], top, top, 4).concat(bez(top, c1, c2, tip, 13));
  return (
    <g transform={`translate(${n1(x)} ${n1(y)})`}>
      <Relleno P={P} f={f} paso={70 * e} e={1.12 * e} vx={-5} vy={-9} baila={8} />
      {/* sombra dentro del hueco de la ola */}
      <path d={`M${[...bez(tip, [mez(190, 110, rompe), -h * 0.88], [cara[0] - 20, -h * 0.8], cara), ...bez(cara, [cara[0] + 20, -h * 0.34], [120, -h * 0.1], [-90, 60])].map((p) => `${n1(p[0])},${n1(p[1])}`).join(' L')} L60,60 ${[...bez([170, -h * 0.1], [cara[0] + 110, -h * 0.34], [cara[0] + 100, -h * 0.5], [cara[0] + 80, -h * 0.64]), ...bez([cara[0] + 80, -h * 0.64], [cara[0] + 50, -h * 0.86], [150, -h * 0.9], [tip[0] + 30, tip[1] - 40])].map((p) => `L${n1(p[0])},${n1(p[1])}`).join(' ')} Z`} fill={T} opacity={0.26} />
      {/* la cresta: boletos más grandes que se levantan y se vuelcan */}
      {cr.map(([a, b], i) => [0, 1].map((k) => <Mini key={`${i}${k}`} x={a + (rnd(i * 2 + k) - 0.5) * 56} y={b - 14 + (rnd(i * 3 + k) - 0.5) * 60 + Math.sin(f * 0.4 + i * 1.7 + k) * 10} g={-i * 16 + rnd(i + k) * 80 + Math.sin(f * 0.3 + i) * 20} e={1.25 * e} k={(i + k) % 3} />))}
      {/* los que caen */}
      {Array.from({length: caen}, (_, i) => { const u = (rnd(i + 4) + f * (0.022 + rnd(i) * 0.014)) % 1; return <Mini key={i} x={tip[0] + 60 - rnd(i + 8) * 300 - u * 70} y={tip[1] - 30 + u * u * h * 0.66 + u * 40} g={rnd(i) * 360 + f * (rnd(i + 2) - 0.5) * 22} e={(0.95 + rnd(i + 3) * 0.4) * e} k={i % 3} />; })}
    </g>
  );
};
/** lluvia de papeles o billetes por toda la pantalla */
export const Lluvia: React.FC<{f: number; n?: number; dinero?: boolean; e?: number; v?: number; s?: number}> = ({f, n = 26, dinero, e = 1, v = 1, s = 0}) => (
  <g>{Array.from({length: n}, (_, i) => { const u = (rnd(i + s) + f * (0.011 + rnd(i + 9) * 0.01) * v) % 1, x = rnd(i * 3 + s) * 1240 - 80 + Math.sin(f * 0.12 + i) * 40, y = u * 2160 - 120, g = rnd(i) * 360 + Math.sin(f * 0.16 + i * 2) * 60; return dinero ? <Billete key={i} x={x} y={y} g={g} e={e * (0.8 + rnd(i + 4) * 0.5)} /> : <Mini key={i} x={x} y={y} g={g} e={e * (0.8 + rnd(i + 4) * 0.5)} k={i % 3} />; })}</g>
);

// ------------------------------------------------------------------ el supermercado
const PROD = ['#D98C86', '#8FBF9A', '#E8C98A', '#8EA8CF', '#F2F0E6', '#B99AC0'];
/** estantería de fondo, apagada. (x, y) = esquina de abajo */
const Estante: React.FC<{x: number; y: number; w: number; pisos?: number; s?: number; c?: string}> = ({x, y, w, pisos = 4, s = 0, c = '#6FA6B4'}) => (
  <g><rect x={x} y={y - pisos * 168 - 26} width={w} height={pisos * 168 + 26} fill={tinte(c, T, 0.16)} stroke={T} strokeWidth={8} />
    {Array.from({length: pisos}, (_, p) => { const yy = y - p * 168, n = Math.floor((w - 30) / 62); return <g key={p}>{Array.from({length: n}, (_, i) => { const h = p * 31 + i * 7 + s, a = 74 + rnd(h) * 50, q = tinte(PROD[Math.floor(rnd(h + 3) * 5.99)], c, 0.34), xx = x + 20 + i * 62; return rnd(h + 9) > 0.66 ? <g key={i}><path d={`M${xx + 8},${yy - 22} v${n1(-a * 0.62)} l10,-20 v-18 h16 v18 l10,20 v${n1(a * 0.62)} Z`} fill={q} stroke={T} strokeWidth={5} strokeLinejoin="round" /></g> : <g key={i}><rect x={xx} y={n1(yy - 22 - a)} width={52} height={n1(a)} rx={rnd(h + 5) > 0.5 ? 12 : 3} fill={q} stroke={T} strokeWidth={5} /><rect x={xx + 6} y={n1(yy - 22 - a * 0.66)} width={40} height={n1(a * 0.34)} fill={tinte(q, '#FFFFFF', 0.55)} /></g>; })}<rect x={x} y={yy - 22} width={w} height={24} fill={c} stroke={T} strokeWidth={7} /></g>; })}</g>
);
export type PropsSuper = {f: number; id: string; suelo?: number; oscuro?: number; estantes?: [number, number][]; children?: React.ReactNode};
export const Super: React.FC<PropsSuper> = ({id, suelo = 1330, oscuro = 0, estantes = [[-330, 620], [330, 420], [790, 620]], children}) => {
  const q = (c: string) => tinte(c, '#1C2556', oscuro);
  return (
    <g>
      <defs><linearGradient id={`${id}-pa`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1300"><stop offset="0" stopColor={q('#9FD3D8')} /><stop offset="1" stopColor={q('#D6EFEC')} /></linearGradient></defs>
      <rect x={-1600} y={-1400} width={4300} height={3200} fill={`url(#${id}-pa)`} />
      <rect x={-1600} y={-1400} width={4300} height={1560} fill={q('#7FBBC4')} /><path d="M-1600,160 H2700" stroke={T} strokeWidth={8} />
      {/* focos del techo */}
      {[-420, 60, 540, 1020, 1500].map((x) => <g key={x}><path d={`M${x - 130},60 H${x + 130} L${x + 96},16 H${x - 96} Z`} fill={oscuro > 0.5 ? '#5B6690' : '#FFFBE2'} stroke={T} strokeWidth={8} strokeLinejoin="round" /></g>)}
      {estantes.map(([x, w], i) => <Estante key={i} x={x} y={suelo - 20} w={w} pisos={5} s={i * 50} c={q('#6FA6B4')} />)}
      <path d={`M-1600,${suelo} H2700 V3400 H-1600 Z`} fill={q('#EAF4F4')} stroke={T} strokeWidth={8} />
      <g fill={q('#C6DDE2')}>{Array.from({length: 6}, (_, r) => { const a = suelo + 4 + r * r * 16 + r * 50, b = suelo + 4 + (r + 1) * (r + 1) * 16 + (r + 1) * 50, ka = 1 + (a - suelo) / 560, kb = 1 + (b - suelo) / 560; return Array.from({length: 14}, (_, i) => { if ((i + r) % 2) return null; const u = (i - 7) * 170; return <path key={`${r}${i}`} d={`M${n1(540 + u * ka)},${a} H${n1(540 + (u + 170) * ka)} L${n1(540 + (u + 170) * kb)},${n1(b)} H${n1(540 + u * kb)} Z`} />; }); })}</g>
      {children}
    </g>
  );
};
/** mostrador de la lotería, de lado: tablero en `y`; se corta en x1 */
export const Mostrador: React.FC<{x0?: number; x1: number; y: number; suelo: number; t?: string; ts?: number; tx?: number}> = ({x0 = -700, x1, y, suelo, t = 'LOTERÍA', ts = 92, tx}) => (
  <g><Dib o={9} q={[{d: `M${x0},${y + 20} H${x1 - 26} V${suelo} H${x0} Z`, c: '#2C8F90'}, {d: `M${x0},${y} H${x1} V${y + 36} H${x0} Z`, c: '#F4E3C2'}]} /><path d={`M${x0},${suelo - 34} H${x1 - 26}`} stroke={tinte('#2C8F90', T, 0.35)} strokeWidth={30} />{t && <Texto x={tx ?? (x1 - 26) / 2 + 20} y={y + 148} t={t} size={ts} c={AMAR} borde={15} />}</g>
);
/** máquina de la lotería, de frente. Origen = centro de la base; ancho 340, alto 380. La ranura está abajo, en y = -74 */
export const Maquina: React.FC<{x: number; y: number; e?: number; f?: number; t?: string; cruje?: number; rojo?: number; tira?: number}> = ({x, y, e = 1, f = 0, t, cruje = 0, rojo = 0}) => (
  <g transform={`translate(${n1(x + Math.sin(f * 2.3) * 5 * cruje)} ${n1(y + Math.abs(Math.sin(f * 1.7)) * -7 * cruje)}) rotate(${n1(Math.sin(f * 1.9) * 1.3 * cruje)}) scale(${n1(e * 1000)}e-3)`}>
    <Dib o={9} q={[{d: 'M-170,0 L-156,-330 Q-154,-370 -116,-370 H116 Q154,-370 156,-330 L170,0 Z', c: tinte(ROJO, '#FF8A4A', rojo)}]} />
    <rect x={-116} y={-332} width={232} height={140} rx={14} fill="#17324E" stroke={T} strokeWidth={9} />{t ? <Texto x={0} y={-240} t={t} size={t.length > 4 ? 62 : 84} c="#8CF5C0" borde={0} /> : <g stroke="#8CF5C0" strokeWidth={11} strokeLinecap="round">{[0, 1, 2, 3].map((i) => <path key={i} d={`M-88,${-304 + i * 28} h${n1(60 + ((f * 9 + i * 47) % 116))}`} />)}</g>}
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-96 + i * 48} cy={-150} r={15} fill={[AMAR, '#fff', '#7CCBF2', '#fff', VD][i]} stroke={T} strokeWidth={6} />)}
    <rect x={-120} y={-108} width={240} height={36} rx={10} fill={NEG} stroke={T} strokeWidth={8} />
  </g>
);
/** tira de boletos que sale de la ranura: cadena de `n` boletos que sigue los puntos dados por p(u) */
export const Tira: React.FC<{f: number; n: number; p: (u: number) => P2; w?: number; h?: number; vel?: number}> = ({f, n, p, w = 150, h = 84, vel = 0.5}) => (
  <g>{Array.from({length: n}, (_, i) => { const u = (i + ((f * vel) % 1)) / n, [x, y] = p(u), [a, b] = p(u + 0.01), g = (Math.atan2(b - y, a - x) * 180) / Math.PI - 90, k = (i - Math.floor(f * vel) + 300) % 3; return <g key={i} transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)})`}><rect x={-w / 2} y={-h / 2} width={w} height={h + 3} fill={[BOL, BOL2, BOL3][k]} stroke={T} strokeWidth={7} /><path d={`M${-w / 2 + 18},${-h * 0.18} H${w / 2 - 18} M${-w / 2 + 18},${h * 0.16} H${w * 0.12}`} stroke={tinte(BOL3, T, 0.42)} strokeWidth={8} /></g>; })}</g>
);
export const Humo: React.FC<{x: number; y: number; f: number; n?: number; r?: number; alto?: number; c?: string}> = ({x, y, f, n = 8, r = 40, alto = 360, c = '#8E97AE'}) => (
  <g>{Array.from({length: n}, (_, i) => { const u = (i / n + f * 0.022) % 1; return <circle key={i} cx={n1(x + Math.sin(f * 0.1 + i * 2) * 40 * u + (rnd(i) - 0.5) * 50)} cy={n1(y - u * alto)} r={n1(r * (0.5 + u * 1.3))} fill={tinte(c, '#FFFFFF', u * 0.5)} stroke={T} strokeWidth={n1(7 * (1 - u))} opacity={Math.round(Math.min(1, (1 - u) * 1.6) * 100) / 100} />; })}</g>
);

// ------------------------------------------------------------------ el muro de números
const comb = (h: number) => { const s = new Set<number>(); let i = 0; while (s.size < 6) s.add(1 + Math.floor(rnd(h * 7 + i++) * 43.99)); return [...s].sort((a, b) => a - b); };
export const MW = 180, MH = 128;
/** pared de boletos. `estado(i, j)` = 0 falta (negro) … 1 puesto; (ci, cj) = casilla que se pinta aparte con `hueco` */
export const Muro: React.FC<{x0?: number; y0?: number; cols?: number; filas?: number; estado?: (i: number, j: number) => number}> = ({x0 = -180, y0 = -90, cols = 8, filas = 17, estado = () => 1}) => (
  <g><rect x={x0 - 30} y={y0 - 30} width={cols * MW + 60} height={filas * MH + 60} fill={NEG} stroke={T} strokeWidth={10} />
    {Array.from({length: cols * filas}, (_, q) => { const i = q % cols, j = Math.floor(q / cols), k = estado(i, j); if (k <= 0) return null; const x = x0 + (i + 0.5) * MW, y = y0 + (j + 0.5) * MH, n = comb(q + 3), c = [BOL, BOL2, BOL3][(i * 2 + j) % 3]; return <g key={q} transform={`translate(${x} ${y}) scale(${n1(k * 1000)}e-3)`}><rect x={-MW / 2 + 6} y={-MH / 2 + 6} width={MW - 12} height={MH - 12} rx={8} fill={c} stroke={T} strokeWidth={6} /><g fontFamily="Arial, sans-serif" fontWeight={900} fontSize={38} textAnchor="middle" fill={tinte(T, c, 0.12)}>{n.map((v, m) => <text key={m} x={-52 + (m % 3) * 52} y={-8 + Math.floor(m / 3) * 46}>{v}</text>)}</g></g>; })}</g>
);

// ------------------------------------------------------------------ marcadores
/** barra de los números que faltan: negro = lo que falta */
export const Barra: React.FC<{x?: number; y: number; w?: number; k: number; t?: string; e?: number; rojo?: boolean}> = ({x = 540, y, w = 880, k, t = 'NÚMEROS QUE FALTAN', e = 1, rojo}) => (
  <g transform={`translate(${x} ${n1(y)}) scale(${n1(e * 1000)}e-3)`}><Dib o={9} q={[{d: `M${-w / 2},-44 H${w / 2} V44 H${-w / 2} Z`, c: BOL}]} /><rect x={-w / 2} y={-44} width={n1(w * k)} height={88} fill={rojo ? ROJO : NEG} /><path d={`M${n1(-w / 2 + w * k)},-44 V44`} stroke={T} strokeWidth={9} />{[1, 2, 3].map((i) => <path key={i} d={`M${-w / 2 + (w * i) / 4},-44 v20`} stroke={i / 4 < k ? '#fff' : T} strokeWidth={6} />)}<Texto x={0} y={-72} t={t} size={64} c="#fff" borde={17} /></g>
);
export const DIAS = ['MIÉ', 'JUE', 'VIE', 'SÁB'];
/** los cuatro días; `hoy` 0-3 */
export const Dias: React.FC<{x?: number; y: number; hoy: number; e?: number; late?: number}> = ({x = 540, y, hoy, e = 1, late = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${n1(e * 1000)}e-3)`}>{DIAS.map((d, i) => { const act = Math.floor(hoy) === i, k = act ? 1.12 + late * 0.06 : 1; return <g key={d} transform={`translate(${-330 + i * 220} 0) scale(${n1(k * 1000)}e-3)`}><Dib o={8} q={[{d: 'M-92,-58 H92 V58 H-92 Z', c: act ? ROJO : i < hoy ? '#9AA7C6' : '#fff'}]} /><Texto x={0} y={24} t={d} size={72} c={act ? '#fff' : T} borde={0} />{i < Math.floor(hoy) && <path d="M-78,-44 L78,44 M78,-44 L-78,44" stroke={ROJO} strokeWidth={15} strokeLinecap="round" />}</g>; })}</g>
);

// ------------------------------------------------------------------ el sorteo
export const Bola: React.FC<{x: number; y: number; r: number; n?: number | string; c?: string}> = ({x, y, r, n, c = '#fff'}) => <g><circle cx={n1(x)} cy={n1(y)} r={n1(r)} fill={c} stroke={T} strokeWidth={Math.max(5, r * 0.13)} /><path d={`M${n1(x - r * 0.55)},${n1(y - r * 0.3)} Q${n1(x - r * 0.35)},${n1(y - r * 0.68)} ${n1(x + r * 0.05)},${n1(y - r * 0.66)}`} stroke="#fff" strokeWidth={r * 0.14} fill="none" strokeLinecap="round" opacity={0.9} />{n !== undefined && <Texto x={x} y={y + r * 0.36} t={String(n)} size={r * 1.02} c={T} borde={0} />}</g>;
/** bombo de cristal con las bolas saltando. Origen = centro de la esfera */
export const Bombo: React.FC<{x: number; y: number; r?: number; f: number; vivo?: number}> = ({x, y, r = 300, f, vivo = 1}) => (
  <g transform={`translate(${x} ${y})`}>
    <Dib o={10} q={[{d: `M${-r * 0.62},${r * 0.84} H${r * 0.62} L${r * 0.84},${r * 1.5} H${-r * 0.84} Z`, c: ROJO}]} /><path d={`M${-r * 0.7},${r * 1.14} H${r * 0.7}`} stroke={AMAR} strokeWidth={22} />
    <circle r={r} fill="#DDF4FF" stroke={T} strokeWidth={12} />
    {Array.from({length: 26}, (_, i) => { const a = f * (0.09 + rnd(i) * 0.09) * vivo + i * 2.4, q = r * 0.82 * Math.sqrt(0.12 + 0.88 * Math.abs(Math.sin(f * 0.07 * vivo + i * 1.3))), yy = Math.sin(a) * q; return <Bola key={i} x={Math.cos(a) * q} y={vivo ? yy : Math.abs(yy)} r={r * 0.13} n={((i * 17 + 4) % 44) + 1} c={['#fff', AMAR, '#FF9C8F', '#9ADCF8'][i % 4]} />; })}
    <path d={`M${-r * 0.74},${-r * 0.3} Q${-r * 0.56},${-r * 0.78} ${-r * 0.1},${-r * 0.84}`} stroke="#fff" strokeWidth={24} fill="none" strokeLinecap="round" opacity={0.85} /><circle r={r} fill="none" stroke={T} strokeWidth={12} />
  </g>
);
export const Reloj: React.FC<{x: number; y: number; r: number; h: number; c?: string}> = ({x, y, r, h, c = '#fff'}) => <g transform={`translate(${x} ${y})`}><circle r={r} fill={c} stroke={T} strokeWidth={r * 0.12} />{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d={`M0,${n1(-r * 0.84)} v${n1(r * (i % 3 ? 0.1 : 0.18))}`} stroke={T} strokeWidth={r * 0.07} strokeLinecap="round" />)}<path transform={`rotate(${n1(h * 30)})`} d={`M0,0 V${n1(-r * 0.48)}`} stroke={T} strokeWidth={r * 0.12} strokeLinecap="round" /><path transform={`rotate(${n1(h * 360)})`} d={`M0,0 V${n1(-r * 0.72)}`} stroke={ROJO} strokeWidth={r * 0.08} strokeLinecap="round" /><circle r={r * 0.09} fill={T} /></g>;

// ------------------------------------------------------------------ Virginia
const VA: P2[] = [[-83.68, 36.6], [-81.68, 36.59], [-80, 36.54], [-78, 36.54], [-76, 36.55], [-75.87, 36.56], [-75.98, 36.92], [-76.3, 36.95], [-76.42, 37.02], [-76.3, 37.2], [-76.35, 37.55], [-76.25, 37.88], [-76.6, 38.12], [-77.0, 38.3], [-77.28, 38.4], [-77.05, 38.78], [-77.25, 39.03], [-77.5, 39.1], [-77.72, 39.32], [-78.35, 39.46], [-78.4, 39.17], [-78.87, 38.77], [-79.0, 38.8], [-79.3, 38.42], [-79.65, 38.58], [-80.3, 37.68], [-80.3, 37.5], [-81.22, 37.24], [-81.68, 37.2], [-81.97, 37.54], [-82.7, 37.1]];
const ORI: P2[] = [[-75.97, 37.13], [-75.6, 37.5], [-75.24, 38.03], [-75.62, 37.99], [-75.9, 37.55], [-76.03, 37.25]];
export const va = ([a, b]: P2): P2 => [540 + (a + 79.5) * 120, 860 - (b - 37.9) * 151];
export const DENTRO_VA: P2[] = (() => { const Q: P2[] = []; for (let i = 0; Q.length < 34 && i < 900; i++) { const p: P2 = [-83.4 + rnd(i) * 7.3, 36.66 + rnd(i + 500) * 2.5]; if (dentro(VA, p[0], p[1]) && dentro(VA, p[0] + 0.14, p[1] + 0.16) && dentro(VA, p[0] - 0.14, p[1]) && Q.every((q) => Math.hypot((q[0] - p[0]) * 0.8, (q[1] - p[1]) * 1.1) > 0.43)) Q.push(p); } return Q; })();
const MAR: P2[] = [[-74.6, 40.6], [-75.05, 38.45], [-75.24, 38.03], [-75.6, 37.5], [-75.97, 37.13], [-75.97, 36.9], [-75.87, 36.56], [-75.5, 35.3], [-76.6, 34.5], [-78, 33.8], [-79.4, 32], [-60, 30], [-60, 41]];
const BAHIA: P2[] = [[-75.9, 37.0], [-75.97, 36.9], [-76.3, 36.93], [-76.44, 37.02], [-76.3, 37.2], [-76.37, 37.55], [-76.27, 37.88], [-76.45, 38.4], [-76.5, 39.2], [-76.12, 39.4], [-76.2, 38.6], [-75.85, 38.0], [-75.92, 37.55], [-76.03, 37.25], [-75.97, 37.1]];
/** Virginia en su sitio: tierra de los vecinos apagada, el Atlántico a la derecha y la bahía de Chesapeake */
export const Virginia: React.FC<{c?: string}> = ({c = '#A9DB7C'}) => <g><rect x={-900} y={-900} width={2900} height={3800} fill="#E6E2CC" /><Dib o={9} q={[{d: lin(...MAR.map(va)) + ' Z', c: '#63B4D8'}, {d: lin(...BAHIA.map(va)) + ' Z', c: '#63B4D8'}]} /><Dib o={11} q={[{d: lin(...VA.map(va)) + ' Z', c}, {d: lin(...ORI.map(va)) + ' Z', c}]} /></g>;
/** tiendecita con toldo rojo. Origen = centro del suelo; ~150 de ancho */
export const Tienda: React.FC<{x: number; y: number; e?: number; luz?: number; t?: string}> = ({x, y, e = 1, luz = 1, t}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(e * 1000)}e-3)`}><Dib o={9} q={[{d: 'M-70,0 V-96 H70 V0 Z', c: tinte('#8E97AE', '#FFF3DC', luz)}]} /><rect x={-54} y={-58} width={56} height={38} fill={luz > 0.5 ? AMAR : '#4B567A'} stroke={T} strokeWidth={6} /><rect x={16} y={-62} width={38} height={62} fill="#2C8F90" stroke={T} strokeWidth={6} />
    <Dib o={8} q={[0, 1, 2, 3, 4, 5].map((i) => ({d: `M${-84 + i * 28},-122 h28 v34 q-14,18 -28,0 Z`, c: i % 2 ? '#fff' : ROJO}))} />{t && <g><Dib o={8} q={[{d: 'M-84,-186 H84 V-128 H-84 Z', c: '#fff'}]} /><Texto x={0} y={-142} t={t} size={46} c={T} borde={0} /></g>}</g>
);
/** edificio de oficinas; 190 de ancho */
export const Oficina: React.FC<{x: number; y: number; e?: number; t?: string}> = ({x, y, e = 1, t = 'OFICINAS'}) => (
  <g transform={`translate(${x} ${y}) scale(${n1(e * 1000)}e-3)`}><Dib o={9} q={[{d: 'M-98,0 V-330 H98 V0 Z', c: '#8EA3C4'}, {d: 'M-108,-330 H108 V-352 H-108 Z', c: '#C9D2E6'}]} />{[0, 1, 2, 3].map((r) => [0, 1, 2].map((i) => <rect key={`${r}${i}`} x={-76 + i * 54} y={-306 + r * 56} width={40} height={36} fill={(r + i) % 3 ? '#DDF0FB' : AMAR} stroke={T} strokeWidth={5} />))}<rect x={-26} y={-66} width={52} height={66} fill="#33608F" stroke={T} strokeWidth={7} />{t && <g><Dib o={8} q={[{d: 'M-112,-420 H112 V-360 H-112 Z', c: '#fff'}]} /><Texto x={0} y={-374} t={t} size={46} c={T} borde={0} /></g>}</g>
);
/** sello de tampón: rectángulo torcido con texto */
export const SelloT: React.FC<{x: number; y: number; t: string; c: string; e?: number; g?: number; s?: number; w?: number}> = ({x, y, t, c, e = 1, g = -12, s = 130, w = 620}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${g}) scale(${n1(e * 1000)}e-3)`}><rect x={-w / 2} y={-s * 0.78} width={w} height={s * 1.56} rx={20} fill="#FFFDF2" stroke={T} strokeWidth={34} /><rect x={-w / 2} y={-s * 0.78} width={w} height={s * 1.56} rx={20} fill="none" stroke={c} strokeWidth={18} /><Texto x={0} y={s * 0.36} t={t} size={s} c={c} borde={0} /></g>
);
/** el tampón de madera, con la mano */
export const Tampon: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 560}) => <g transform={`translate(${n1(x)} ${n1(y)})`}><Dib o={11} q={[{d: 'M-54,-330 Q-90,-430 0,-440 Q90,-430 54,-330 L44,-160 H-44 Z', c: '#C98A4A'}, {d: `M${-w / 2},-160 H${w / 2} V-20 H${-w / 2} Z`, c: '#A86B38'}, {d: `M${-w / 2 + 10},-20 H${w / 2 - 10} V10 H${-w / 2 + 10} Z`, c: ROJO}]} /></g>;
export const Entra: React.FC<{f: number; a: number; d?: number; x: number; y: number; children: React.ReactNode}> = ({f, a, d = 9, x, y, children}) => { const k = rebote(f, a, a + d); return k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${n1(k * 1000)}e-3)`}>{children}</g>; };
/** 2.500 personas de verdad: 50 × 50 muñequitos en tres tonos. Se calculan una vez; `ojos` solo hace falta de cerca */
export const MULTITUD = (x0: number, y0: number, dx: number, dy: number, r: number) => { const G = [0, 1, 2].map(() => ({cabezas: [] as string[], cuerpos: [] as string[], pelos: [] as string[], ojos: [] as string[]})); for (let j = 0; j < 50; j++) for (let i = 0; i < 50; i++) { const g = G[Math.floor(rnd(i * 53 + j * 17) * 2.99)], x = x0 + i * dx + (j % 2 ? dx * 0.4 : 0) + (rnd(i + j * 50) - 0.5) * dx * 0.2, y = y0 + j * dy; g.cabezas.push(circ(x, y, r)); g.cuerpos.push(`M${n1(x - r * 1.35)},${n1(y + r * 3.4)} q0,${n1(-r * 2.4)} ${n1(r * 1.35)},${n1(-r * 2.4)} t${n1(r * 1.35)},${n1(r * 2.4)} Z`); g.pelos.push(`M${n1(x - r)},${n1(y)} a${n1(r)},${n1(r)} 0 0 1 ${n1(r * 2)},0 q${n1(-r)},${n1(-r * 0.7)} ${n1(-r * 2)},0 Z`); if (Math.abs(i - 25) < 9 && j > 8 && j < 34) g.ojos.push(circ(x - r * 0.34, y + r * 0.22, r * 0.15) + circ(x + r * 0.34, y + r * 0.22, r * 0.15)); } return G.map((g) => ({cabezas: g.cabezas.join(' '), cuerpos: g.cuerpos.join(' '), pelos: g.pelos.join(' '), ojos: g.ojos.join(' ')})); };
export const limite = lim;
/** sombra suave detrás del subtítulo, para los planos llenos de piezas claras. Va fuera de la cámara */
export const Franja: React.FC<{o?: number}> = ({o = 0.62}) => <g><defs><linearGradient id="lofra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={T} stopOpacity={0} /><stop offset="0.3" stopColor={T} stopOpacity={o} /><stop offset="0.7" stopColor={T} stopOpacity={o} /><stop offset="1" stopColor={T} stopOpacity={0} /></linearGradient></defs><rect x={-20} y={1330} width={1120} height={330} fill="url(#lofra)" /></g>;
