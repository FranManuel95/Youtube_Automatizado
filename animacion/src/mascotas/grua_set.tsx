// Short 31: el hombre atrapado en la grúa, sobre el incendio (Atlanta, 12-abr-1999). El decorado, siempre el mismo:
// la cabina a la izquierda, el brazo corto hacia la derecha, tres bloques de hormigón en la punta y, debajo, la fábrica ardiendo.
// Él es lo único azul de todo el vídeo; el acero es blanco para que se vea cómo se pone al rojo. Personas genéricas, sin marcas.
import React from 'react';
import {Tirado} from './gorila_set';
import {Ropa} from './hielo_set';
import {Medio, PropsCuerpo, Quien} from './niagara_set';
import {Cabeza, Dib, P2, T, circ, lin} from './piloto_planos';
import {mez, n1, rnd, tinte} from './pintura';

export const AZ = '#2F7BF0', AZ2 = '#2459C6', ACERO = '#F6F3FF', LADRILLO = '#C65A43', GRIS = '#B7BCD3', HOLLIN = '#5B5272', FUEGO = ['#F0402E', '#FF8A2B', '#FFD84A'], LIMA = '#D8F04A';
/** él: 49 años, mono azul, pelo ya gris */
export const EL: Quien = {camisa: AZ, pantalon: AZ2, piel: '#B97A50', pelo: '#6B6574', estilo: 'corto', cab: 1, h: 156, w: 68, largo: true};
export const ELR: Ropa = {abrigo: AZ, pantalon: AZ2, gorro: AZ, piel: EL.piel, pelo: EL.pelo};
export const BOMB: Quien = {camisa: '#3D4262', pantalon: '#3D4262', piel: '#F2BE96', pelo: '#7A3F22', estilo: 'corto', cab: 1, h: 156, w: 70, largo: true};
export const PILOTO: Quien = {camisa: '#6A4FA3', pantalon: '#39415F', piel: '#F6CBA4', pelo: '#8A4B22', estilo: 'melena', cab: 1, h: 150, w: 60, largo: true};

// ------------------------------------------------------------------ fuego, humo, chispas
const lenguas = (f: number, x0: number, x1: number, y: number, h: number, n: number, s: number, k: number, baja: number) => {
  const p = (x1 - x0) / n; let d = `M${n1(x0)},${n1(y + baja)} L${n1(x0)},${n1(y - h * k * 0.16)}`;
  for (let i = 0; i < n; i++) {
    const a = x0 + i * p, al = h * k * (0.6 + 0.46 * rnd(i * 3 + s) + 0.13 * Math.sin(f * 0.5 + i * 2.3 + s)), tx = a + p * (0.5 + 0.26 * Math.sin(f * 0.27 + i * 1.7 + s)), v = y - h * k * (0.17 + 0.05 * Math.sin(f * 0.33 + i));
    d += ` C${n1(a + p * 0.02)},${n1(y - al * 0.52)} ${n1(tx + p * 0.26)},${n1(y - al * 0.6)} ${n1(tx)},${n1(y - al)} C${n1(tx + p * 0.1)},${n1(y - al * 0.74)} ${n1(a + p * 1.14)},${n1(y - al * 0.5)} ${n1(a + p)},${n1(v)}`;
  }
  return d + ` L${n1(x1)},${n1(y + baja)} Z`;
};
/** una hilera de llamas: contorno de tinta y tres capas. `baja` = cuánto fuego macizo hay por debajo de `y` */
export const Llamas: React.FC<{f: number; x0: number; x1: number; y: number; h: number; n?: number; s?: number; baja?: number; o?: number}> = ({f, x0, x1, y, h, n = 7, s = 0, baja = 0, o = 9}) => (
  <g strokeLinejoin="round">{[1, 0.68, 0.38].map((k, i) => <path key={k} d={lenguas(f, x0, x1, y, h, n, s, k, baja)} fill={FUEGO[i]} stroke={i ? 'none' : T} strokeWidth={o} />)}
    {/* por dentro del fuego macizo, más lenguas: si no, queda una mancha amarilla lisa */}
    {baja > 250 && Array.from({length: Math.min(4, Math.floor(baja / (h * 0.62)))}, (_, j) => <g key={`m${j}`}>{[0.8, 0.52].map((k, i) => <path key={k} d={lenguas(f + j * 13, x0 - 60 * (j % 2), x1 + 60 * (j % 2), y + h * 0.62 * (j + 1), h, n, s + 11 + j * 5, k, i ? 0 : baja)} fill={i ? FUEGO[2] : FUEGO[1]} />)}</g>)}</g>
);
/** columna de humo que sube desde (x, y) */
export const Humo: React.FC<{f: number; x: number; y: number; alto?: number; r?: number; n?: number; c?: string; v?: number; dir?: number; o?: number}> = ({f, x, y, alto = 1700, r = 120, n = 9, c = HOLLIN, v = 0.0035, dir = 60, o = 8}) => {
  const q = Array.from({length: n}, (_, i) => { const u = (i / n + f * v) % 1; return {u, x: x + Math.sin(i * 2.1 + u * 4) * r * 0.55 + dir * u * 3, y: y - u * alto, r: r * (0.55 + u * 0.95)}; });
  return <g><Dib o={o} q={q.map((k) => ({d: circ(k.x, k.y, k.r), c}))} />{q.map((k, i) => <path key={i} d={`M${n1(k.x - k.r * 0.62)},${n1(k.y - k.r * 0.2)} Q${n1(k.x - k.r * 0.4)},${n1(k.y - k.r * 0.72)} ${n1(k.x + k.r * 0.1)},${n1(k.y - k.r * 0.7)}`} stroke={tinte(c, '#FFFFFF', 0.2)} strokeWidth={k.r * 0.13} fill="none" strokeLinecap="round" />)}</g>;
};
/** mar de fuego visto desde arriba: filas de llamas de verdad (las sueltas parecían hojas) */
export const MarFuego: React.FC<{f: number; humo?: boolean}> = ({f, humo = true}) => (
  <g><rect x={-900} y={-900} width={2900} height={3900} fill="#FF7A1F" />
    {Array.from({length: 11}, (_, i) => <g key={i}>{humo && i % 3 === 1 && <Dib o={8} q={[0, 1, 2].map((j) => ({d: circ((i % 2 ? -40 : 1010) + j * 90 - 90 + Math.sin(f * 0.05 + i) * 30, -500 + i * 290 + (j % 2) * 60, 120 + 14 * j), c: '#6B5F86'}))} />}<Llamas f={f + i * 17} x0={-520 - (i % 2) * 110} x1={1660 - (i % 2) * 110} y={-420 + i * 290} h={330} n={8} s={i * 7} baja={240} o={8} /></g>)}
  </g>
);
export const Chispas: React.FC<{f: number; x0?: number; x1?: number; y0?: number; y1?: number; n?: number; s?: number}> = ({f, x0 = -100, x1 = 1180, y0 = 1900, y1 = 0, n = 22, s = 0}) => (
  <g>{Array.from({length: n}, (_, i) => { const u = (rnd(i + s) + f * (0.006 + 0.007 * rnd(i + 9))) % 1; return <circle key={i} cx={n1(mez(x0, x1, rnd(i + 30 + s)) + Math.sin(f * 0.12 + i) * 24)} cy={n1(mez(y0, y1, u))} r={n1((5 + 6 * rnd(i + 4)) * (1 - u * 0.6))} fill={i % 3 ? '#FFD84A' : '#FF6A2E'} stroke={T} strokeWidth={3} />; })}</g>
);
export const Cielo: React.FC<{id: string; claro?: boolean}> = ({id, claro}) => (
  <g><defs><linearGradient id={`${id}-ci`} x1="0" y1="0" x2="0" y2="1">{(claro ? ['#7CCBF4', '#DDF4FE', '#FFF4D8'] : ['#FFF1C4', '#FFD07A', '#FF9B4C']).map((c, i) => <stop key={c} offset={i * 0.5} stopColor={c} />)}</linearGradient></defs>
    <rect x={-3000} y={-1400} width={7400} height={4600} fill={`url(#${id}-ci)`} /></g>
);

// ------------------------------------------------------------------ acero
/** viga de celosía de `a` a `b`; `w`/`w2` anchos en cada punta (distintos = perspectiva); `calor` = [color, sitio 0-1][] a lo largo */
export const Viga: React.FC<{a: P2; b: P2; w: number; w2?: number; n: number; g?: number; o?: number; c?: string; id?: string; calor?: [string, number][]}> = ({a, b, w, w2 = w, n, g = 18, o = 8, c = ACERO, id, calor}) => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], p = w === w2 ? 1 : 1.55;
  const pt = (i: number, s: number): P2 => { const t = 1 - Math.pow(1 - i / n, p), m = (mez(w, w2, t) / 2) * s; return [a[0] + u[0] * L * t - u[1] * m, a[1] + u[1] * L * t + u[0] * m]; };
  let d = lin(pt(0, -1), pt(n, -1)) + lin(pt(0, 1), pt(n, 1));
  for (let i = 0; i <= n; i++) { d += lin(pt(i, -1), pt(i, 1)); if (i < n) d += lin(pt(i, i % 2 ? -1 : 1), pt(i + 1, i % 2 ? 1 : -1)); }
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {calor && <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]}>{calor.map(([k, s]) => <stop key={`${k}${s}`} offset={s} stopColor={k} />)}</linearGradient></defs>}
      <path d={d} stroke={T} strokeWidth={g + 2 * o} /><path d={d} stroke={calor ? `url(#${id})` : c} strokeWidth={g} />
    </g>
  );
};
/** el acero al rojo desde la base (k = 0-1, cuánto ha subido) */
export const alRojo = (k: number): [string, number][] => [['#FFD84A', 0], ['#FF5A2E', Math.max(0.001, k * 0.4)], ['#FF9B7A', Math.max(0.002, k * 0.75)], [ACERO, Math.max(0.003, Math.min(1, k))]];

// ------------------------------------------------------------------ cabina: origen = centro del suelo; 400 × 470
export const Cabina: React.FC<{f: number; e?: number; x: number; y: number; arde?: number; dentro?: React.ReactNode; delante?: React.ReactNode}> = ({f, x, y, e = 1, arde = 0, dentro, delante}) => { const c = tinte('#FFFFFF', '#6A5670', arde * 0.75), r = tinte('#E2483D', '#4A3140', arde * 0.7); return (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}>
    {arde > 0 && <Llamas f={f} x0={-190} x1={190} y={-440} h={330 * arde} n={4} s={3} />}
    <Dib o={9} q={[{d: 'M-200,-430 Q-200,-470 -160,-470 H160 Q200,-470 200,-430 V0 H-200 Z', c}]} />
    <Dib o={7} q={[{d: 'M-224,-486 H224 V-452 H-224 Z', c: r}]} />
    <path d="M-154,-412 H154 V-150 H-154 Z" fill={arde > 0.3 ? '#FF8A2B' : '#443A62'} stroke={T} strokeWidth={9} strokeLinejoin="round" />
    {arde > 0.3 && <g><clipPath id={`cab${Math.round(x)}${Math.round(y)}`}><rect x={-150} y={-408} width={300} height={254} /></clipPath><g clipPath={`url(#cab${Math.round(x)}${Math.round(y)})`}><Llamas f={f} x0={-170} x1={170} y={-140} h={300} n={3} s={8} o={7} /></g></g>}
    {dentro}
    <Dib o={9} q={[{d: 'M-200,-150 H200 V0 H-200 Z', c}]} /><path d="M-196,-62 H196" stroke={r} strokeWidth={34} />
    <Dib o={7} q={[{d: 'M-176,-166 H176 V-140 H-176 Z', c: GRIS}]} />
    {delante}
  </g>
); };

// ------------------------------------------------------------------ la fábrica, abajo
/** nave de ladrillo con ventanas en arco; `y` = tejado; `fuego` = alto de las llamas (0 = apagada) */
export const Fabrica: React.FC<{f: number; x0: number; x1: number; y: number; alto: number; fuego: number; e?: number; s?: number; chimenea?: number}> = ({f, x0, x1, y, alto, fuego, e = 1, s = 0, chimenea}) => {
  const p = 150 * e, nx = Math.floor((x1 - x0 - 40 * e) / p), ny = Math.max(1, Math.floor((alto - 40 * e) / (190 * e))), mx = (x1 - x0 - nx * p) / 2, viva = fuego > 60;
  return (
    <g>
      {chimenea !== undefined && <g><Dib o={8 * e} q={[{d: `M${chimenea - 44 * e},${y + 20} L${chimenea - 32 * e},${y - 560 * e} H${chimenea + 32 * e} L${chimenea + 44 * e},${y + 20} Z`, c: tinte(LADRILLO, T, 0.12)}, {d: `M${chimenea - 46 * e},${y - 596 * e} H${chimenea + 46 * e} V${y - 552 * e} H${chimenea - 46 * e} Z`, c: '#E9D8C6'}]} /></g>}
      {fuego > 0 && <Llamas f={f} x0={x0 + 14} x1={x1 - 14} y={y + 26} h={fuego} n={Math.max(2, Math.round((x1 - x0) / (190 * e)))} s={s} o={9 * e} />}
      <Dib o={9 * e} q={[{d: `M${x0},${y} H${x1} V${y + alto} H${x0} Z`, c: LADRILLO}, {d: `M${x0 - 16 * e},${y - 14 * e} H${x1 + 16 * e} V${y + 20 * e} H${x0 - 16 * e} Z`, c: '#E9D8C6'}]} />
      {Array.from({length: nx * ny}, (_, i) => { const a = x0 + mx + (i % nx) * p + p * 0.24, b = y + 62 * e + Math.floor(i / nx) * 190 * e, w = p * 0.52, h = 118 * e, on = viva || (fuego > 0 && i === 1), l = 0.75 + 0.25 * Math.sin(f * 0.5 + i * 2.4); return (
        <g key={i}><path d={`M${n1(a)},${n1(b + h)} V${n1(b + w * 0.4)} Q${n1(a + w / 2)},${n1(b - w * 0.3)} ${n1(a + w)},${n1(b + w * 0.4)} V${n1(b + h)} Z`} fill={on ? '#FFD84A' : '#443A62'} stroke={T} strokeWidth={7 * e} strokeLinejoin="round" />
          {on && <path d={`M${n1(a + w * 0.14)},${n1(b + h - 4 * e)} Q${n1(a + w * 0.1)},${n1(b + h * (1 - 0.5 * l))} ${n1(a + w * (0.4 + 0.1 * Math.sin(f * 0.4 + i)))},${n1(b + h * (1 - 0.86 * l))} Q${n1(a + w * 0.95)},${n1(b + h * (1 - 0.45 * l))} ${n1(a + w * 0.84)},${n1(b + h - 4 * e)} Z`} fill="#FF6A2E" />}</g>); })}
    </g>
  );
};

// ------------------------------------------------------------------ la grúa entera, de lejos. Origen = pie de la torre; ALTO hasta el brazo
export const ALTO = 1250;
export const GruaLejos: React.FC<{f: number; id: string; x?: number; y?: number; e?: number; giro?: number; calor?: number; arde?: number; el?: 'cabina' | 'punta' | null; gesto?: PropsCuerpo['gesto']; sinCabina?: boolean; gancho?: React.ReactNode}> = ({f, id, x = 0, y = 0, e = 1, giro = 0, calor = 0, arde = 0, el = 'cabina', gesto, gancho}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e}) rotate(${n1(giro)})`}>
    <Dib o={6} q={[{d: lin([0, -ALTO - 60], [0, -ALTO - 420]), c: ACERO, w: 26}, {d: lin([-560, -ALTO - 90], [0, -ALTO - 410], [380, -ALTO - 90]), c: '#3A3F5C', w: 3}]} />
    <Viga id={`${id}-m`} a={[0, 0]} b={[0, -ALTO + 6]} w={112} n={11} g={14} o={7} calor={calor > 0 ? alRojo(calor) : undefined} />
    <Viga a={[30, -ALTO - 40]} b={[-720, -ALTO - 40]} w={74} n={9} g={12} o={7} /><Viga a={[-30, -ALTO - 40]} b={[440, -ALTO - 40]} w={74} n={6} g={12} o={7} />
    {gancho ?? <Dib o={5} q={[{d: lin([-470, -ALTO], [-470, -ALTO + 230]), c: '#3A3F5C', w: 4}, {d: `M-488,${-ALTO + 226} h36 v34 h-36 Z`, c: '#FFD23C'}]} />}
    <Dib o={7} q={[0, 1].map((i) => ({d: `M${330 + i * 62},${-ALTO - 100} h54 v170 h-54 Z`, c: i ? GRIS : tinte(GRIS, T, 0.12)}))} />
    <Cabina f={f} x={0} y={-ALTO - 76} e={0.52} arde={arde} dentro={el === 'cabina' && <Medio f={f} x={0} y={-196} e={0.98} q={EL} gesto={gesto ?? {ojos: 'susto', boca: 'grito', mira: [-3, 9]}} manos={[[-104, 66], [104, 66]]} />} />
    {el === 'punta' && <Medio f={f} x={384} y={-ALTO - 214} e={0.56} q={EL} piernas quietas gesto={gesto ?? {ojos: 'susto', boca: 'grito', mira: [-3, 9]}} abiertas manos={[[-110, -90 + Math.sin(f * 0.6) * 24], [110, -90 - Math.sin(f * 0.6) * 24]]} />}
  </g>
);

// ------------------------------------------------------------------ el brazo, de cerca. Se pisa en y = BY; la punta está en x = FIN; encima de los bloques, y = TOP
export const BY = 1180, FIN = 820, TOP = BY - 64;
export type PropsBrazo = {f: number; id: string; detras?: React.ReactNode; children?: React.ReactNode; delante?: React.ReactNode; /** alto del fuego que asoma por abajo */ fuego?: number; humo?: boolean; cabina?: number | null; dentro?: React.ReactNode; claro?: boolean; chispas?: number; barra?: boolean};
export const Brazo: React.FC<PropsBrazo> = ({f, id, detras, children, delante, fuego = 430, humo = true, cabina = 1, dentro, claro, chispas = 20, barra = true}) => (
  <g>
    <Cielo id={id} claro={claro} />
    {humo && <g><Humo f={f} x={-1180} y={2000} r={170} alto={2300} /><Humo f={f + 90} x={140} y={2000} r={120} alto={2100} n={8} c="#75698E" /><Humo f={f + 40} x={1190} y={2100} r={190} alto={2500} /></g>}
    {detras}
    <Llamas f={f + 7} x0={-1900} x1={2700} y={1960} h={fuego * 1.1} n={19} s={5} baja={900} />
    <Viga a={[-1040, BY + 150]} b={[-1040, 2700]} w={230} w2={150} n={9} g={26} o={9} />
    <Dib o={7} q={[{d: lin([-840, BY - 560], [-1040, BY - 1300], [-1240, BY - 560]), c: ACERO, w: 24}, {d: lin([-1040, BY - 1290], [FIN - 260, BY - 40]), c: '#3A3F5C', w: 5}]} />
    {barra && <Dib o={6} q={[...Array.from({length: 7}, (_, i) => ({d: lin([-660 + i * 176, BY], [-660 + i * 176, BY - 136]), c: '#FFD23C', w: 13})), {d: lin([-660, BY - 136], [396, BY - 136]), c: '#FFD23C', w: 15}]} />}
    <Viga a={[-2100, BY + 88]} b={[FIN - 26, BY + 88]} w={128} n={17} g={22} o={9} />
    <Dib o={8} q={[{d: `M-2100,${BY} H${FIN} V${BY + 28} H-2100 Z`, c: '#DAD7EC'}]} />
    <Dib o={9} q={[0, 1, 2].map((i) => ({d: `M${FIN - 330 + i * 112},${TOP} h102 v330 h-102 Z`, c: i === 1 ? GRIS : tinte(GRIS, T, 0.1)}))} />
    <g stroke={tinte(GRIS, T, 0.28)} strokeWidth={8} strokeLinecap="round">{[0, 1, 2].map((i) => <path key={i} d={`M${FIN - 304 + i * 112},${TOP + 60} h30 M${FIN - 280 + i * 112},${TOP + 190} h34`} />)}</g>
    {cabina !== null && <Cabina f={f} x={-1040} y={BY} e={1.22} arde={cabina} dentro={dentro} />}
    {children}
    <Llamas f={f} x0={-2000} x1={2900} y={2080} h={fuego} n={16} s={1} baja={900} />
    {chispas > 0 && <Chispas f={f} n={chispas} x0={-300} x1={1500} />}
    {delante}
  </g>
);
/** él, tumbado encima de los bloques */
export const Tumbado: React.FC<Omit<React.ComponentProps<typeof Tirado>, 'q'> & {flip?: 1 | -1}> = ({x, flip = 1, ...p}) => <g transform={`translate(${n1(x)} 0) scale(${flip} 1)`}><Tirado y={TOP} {...p} x={0} q={EL} /></g>;

// ------------------------------------------------------------------ helicópteros y bombero
/** mira a la izquierda; origen = centro del fuselaje; ≈ 700 de largo. El cable sale de (0, 128) */
export const Heli: React.FC<{f: number; x: number; y: number; e?: number; g?: number; flip?: 1 | -1; c: string; franja: string; piloto?: Quien; gesto?: PropsCuerpo['gesto']; ayudante?: boolean}> = ({f, x, y, e = 1, g = 0, flip = 1, c, franja, piloto = PILOTO, gesto = {}, ayudante}) => { const w = Math.cos(f * 1.9); return (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(flip * e * 1000)}e-3 ${e}) rotate(${n1(g)})`}>
    <Dib o={8} q={[{d: 'M396,-62 L438,-168 H486 L470,-26 H400 Z', c: franja}, {d: 'M-196,18 Q-192,-96 -56,-104 H96 Q156,-102 190,-52 L452,-66 V-28 L196,40 Q154,92 62,94 H-88 Q-190,92 -196,18 Z', c}, {d: lin([-132, 96], [-150, 134]), c: '#3A3F5C', w: 12}, {d: lin([78, 96], [92, 134]), c: '#3A3F5C', w: 12}, {d: lin([-222, 122], [-200, 138], [150, 138]), c: '#3A3F5C', w: 14}, {d: lin([10, -104], [10, -146]), c: '#3A3F5C', w: 24}]} />
    <path d="M-190,34 Q-60,52 192,12 L446,-44" stroke={franja} strokeWidth={24} fill="none" />
    <path d="M-184,4 Q-180,-86 -58,-92 L-44,-92 V14 H-184 Z" fill="#D8F5FF" stroke={T} strokeWidth={8} strokeLinejoin="round" />
    <clipPath id={`hel${Math.round(e * 100)}${c.slice(1)}`}><path d="M-184,-120 H-44 V14 H-184 Z" /></clipPath>
    <g clipPath={`url(#hel${Math.round(e * 100)}${c.slice(1)})`}><Cabeza x={-98} y={-28} esc={0.56} piel={piloto.piel} pelo={piloto.pelo} estilo={piloto.estilo} ojos={gesto.ojos ?? 'firme'} boca={gesto.boca ?? 'floja'} mira={gesto.mira} f={f} cascos /></g>
    <path d="M-26,-86 H82 V44 H-26 Z" fill="#443A62" stroke={T} strokeWidth={8} strokeLinejoin="round" />
    {ayudante && <Medio f={f} x={30} y={12} e={0.46} q={{...BOMB, camisa: '#E9D8C6'}} gesto={{ojos: 'firme', boca: 'o', mira: [-5, 8]}} manos={[[-70, 90], [70, 80]]} />}
    <g transform="translate(464 -112)"><circle r={66} fill="#FFFFFF" opacity={0.45} /><path d={lin([-62 * Math.cos(f * 2.3), -62 * Math.sin(f * 2.3)], [62 * Math.cos(f * 2.3), 62 * Math.sin(f * 2.3)])} stroke={T} strokeWidth={11} strokeLinecap="round" /></g>
    <ellipse cx={10} cy={-152} rx={470} ry={20} fill="#FFFFFF" opacity={0.5} /><path d={lin([10 - 460 * w, -152], [10 + 460 * w, -152])} stroke={T} strokeWidth={15} strokeLinecap="round" /><circle cx={10} cy={-152} r={16} fill={T} />
  </g>
); };
export const POLI = {c: '#FFFFFF', franja: '#3A3F5C'}, FOREST = {c: '#4DA562', franja: '#FFD23C'};
export const CascoB: React.FC = () => (
  <g><Dib o={7} q={[{d: 'M-60,-36 Q-62,-110 4,-114 Q70,-110 68,-32 Z', c: '#FFD23C'}, {d: 'M-100,-20 Q-56,-50 2,-48 Q70,-46 122,2 Q64,-18 2,-24 Q-56,-30 -100,-20 Z', c: '#FFD23C'}, {d: 'M-34,-98 L-4,-104 L0,-56 L-30,-52 Z', c: '#E2483D'}]} /><path d="M20,-108 Q46,-88 50,-48" stroke="#D9A51F" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
);
/** correas del arnés sobre el pecho, con la anilla */
export const Arnes: React.FC<{c?: string; w?: number; h?: number}> = ({c = '#FFD23C', w = 66, h = 152}) => (
  <g><Dib o={5} q={[{d: lin([-w * 0.62, -4], [-w * 0.34, h * 0.56], [-w * 0.6, h - 4]), c, w: 15}, {d: lin([w * 0.62, -4], [w * 0.34, h * 0.56], [w * 0.6, h - 4]), c, w: 15}, {d: lin([-w * 0.5, h * 0.5], [w * 0.5, h * 0.5]), c, w: 17}]} /><circle cx={0} cy={h * 0.42} r={15} fill="none" stroke={T} strokeWidth={17} /><circle cx={0} cy={h * 0.42} r={15} fill="none" stroke="#FFFFFF" strokeWidth={7} /></g>
);
const Bandas: React.FC = () => <g fill="none" stroke={LIMA} strokeWidth={19}><path d="M-66,118 Q0,132 66,118" /></g>;
type SinQ = Omit<PropsCuerpo, 'q'>;
export const Bombero: React.FC<SinQ> = (p) => <Medio {...p} q={BOMB} tocado={<CascoB />} pecho={<g><Bandas /><Arnes c="#E2483D" /></g>} />;
export const Hombre: React.FC<SinQ & {arnes?: boolean}> = ({arnes, ...p}) => <Medio {...p} q={EL} pecho={arnes ? <Arnes /> : undefined} />;
export const CASCOS = <g><path d="M-6,-80 Q62,-84 60,-6" stroke={T} strokeWidth={14} fill="none" /><rect x={38} y={-18} width={36} height={50} rx={14} fill="#FFD23C" stroke={T} strokeWidth={7} /><path d="M52,32 Q36,66 -2,56" stroke={T} strokeWidth={7} fill="none" /><circle cx={-6} cy={55} r={9} fill={T} /></g>;
/** los dos colgados del mismo cable; la anilla queda 190 por encima del origen, sobre las cabezas */
export const Par: React.FC<{f: number; x: number; y: number; e?: number; g?: number; alegre?: boolean; patas?: boolean; hasta?: P2}> = ({f, x, y, e = 1, g = 0, alegre, patas, hasta}) => { const w = Math.sin(f * 0.6) * 12, a = (g * Math.PI) / 180, an: P2 = [x + 190 * e * Math.sin(a), y - 190 * e * Math.cos(a)]; return (
  <g>{hasta && <Cable a={hasta} b={an} />}<g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`}>
    <Cable a={[0, -190]} b={[-62, 150]} /><Cable a={[0, -190]} b={[74, 140]} />
    <circle cy={-190} r={17} fill="none" stroke={T} strokeWidth={20} /><circle cy={-190} r={17} fill="none" stroke="#FFFFFF" strokeWidth={9} />
    <Bombero f={f} x={74} y={86} piernas quietas={patas} gesto={{ojos: alegre ? 'feliz' : 'firme', boca: alegre ? 'sonrisa' : 'dientes', mira: [-6, 0]}} manos={[[-150, 104], [86, 150]]} />
    <Hombre f={f + 9} x={-62} y={104} piernas quietas={patas} arnes flip={-1} abiertas={alegre} gesto={{ojos: alegre ? 'feliz' : 'susto', boca: alegre ? 'sonrisa' : 'dientes', mira: [-6, 8]}} manos={[[-128, 64], alegre ? [108, -112 + w] : [80, 150]]} />
    <Dib o={6} q={[{d: lin([-56, 170], [40, 196]), c: BOMB.camisa, w: 36}]} />
  </g></g>
); };
export const Cable: React.FC<{a: P2; b: P2; w?: number}> = ({a, b, w = 7}) => <g strokeLinecap="round"><path d={lin(a, b)} stroke={T} strokeWidth={w + 6} /><path d={lin(a, b)} stroke="#FFFFFF" strokeWidth={w - 2} /></g>;
