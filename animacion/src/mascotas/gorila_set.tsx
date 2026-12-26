// Short 30: el niño que cayó al foso de los gorilas (Jersey, 31-ago-1986). El decorado: el foso visto de frente, siempre el mismo.
// Arriba, la gente tras la barandilla; en medio, el muro; abajo, el suelo. El niño es lo único rojo y Jambo, lo más oscuro.
// La cara de Jambo es siempre la misma: solo cambian las cejas y la mirada. Al principio da miedo; al final, no. Personas genéricas.
import React from 'react';
import {Abierta, Boca, Cabeza, Dib, Mano, Nube, Ojos, P2, T, circ, lin} from './piloto_planos';
import {dobla} from './hielo_set';
import {Medio, PropsCuerpo, Quien} from './niagara_set';
import {n1, rnd, tinte} from './pintura';

export const ROJO = '#EE4037', MURO = '#F6E6C6', CEMENTO = '#D5DBE8', HIERBA = '#8CCB6A', SUELO = 1300;
export const PELAJE = '#4B527C', PLATA = '#CBD3E8', CARA = '#9A90AE', HOCICO = '#B9AFC8';

// ------------------------------------------------------------------ gorila
export type Animo = 'duro' | 'calma' | 'susto' | 'tierno';
/** cabeza de frente, un poco hacia la izquierda; origen = entre los ojos; alto ≈ 330 */
export const CabezaG: React.FC<{x: number; y: number; e?: number; g?: number; animo?: Animo; mira?: P2; boca?: 'recta' | 'o' | 'dientes' | 'suave'; pelo?: string; parpado?: number; f?: number}> = ({x, y, e = 1, g = 0, animo = 'duro', mira = [-6, 8], boca = 'recta', pelo = PELAJE, parpado = 0}) => {
  const ceja = animo === 'duro' ? 'M-104,-50 Q-60,-52 -12,-22 Q30,-52 82,-48' : animo === 'susto' ? 'M-104,-58 Q-58,-96 -14,-66 Q32,-96 82,-54' : 'M-104,-34 Q-58,-78 -14,-50 Q32,-78 82,-32';
  const r = animo === 'susto' ? 25 : 20, oy = animo === 'duro' ? 0 : -4;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`} strokeLinecap="round" strokeLinejoin="round">
      <Dib q={[{d: circ(116, -4, 27), c: CARA}, {d: circ(-128, 0, 20), c: CARA}, {d: 'M-122,64 Q-150,-28 -112,-92 Q-70,-196 14,-196 Q104,-190 116,-84 Q134,8 108,84 Q58,150 -12,150 Q-92,150 -122,64 Z', c: pelo}]} />
      <path d="M-106,30 Q-116,-46 -66,-64 Q-14,-76 44,-64 Q92,-46 82,26 Q92,70 60,104 Q30,136 -14,136 Q-62,136 -90,104 Q-114,72 -106,30 Z" fill={CARA} />
      <path d="M-92,70 Q-92,26 -44,18 Q-12,12 22,18 Q68,26 68,72 Q62,128 -12,130 Q-86,128 -92,70 Z" fill={HOCICO} />
      {[-56, 32].map((q) => <g key={q}><circle cx={q} cy={oy - 8} r={r} fill="#fff" stroke={T} strokeWidth={7} /><circle cx={q + mira[0]} cy={oy - 8 + mira[1]} r={animo === 'susto' ? 8 : 10.5} fill={T} /><circle cx={q + mira[0] - 3} cy={oy - 12 + mira[1]} r={3.4} fill="#fff" />
        {parpado > 0 && <path d={`M${q - r - 2},${oy - 8} A${r + 2},${r + 2} 0 0 1 ${q + r + 2},${oy - 8} Z`} fill={CARA} stroke={T} strokeWidth={6} transform={`translate(0 ${n1(-6 + parpado * 10)})`} />}</g>)}
      <path d={ceja} stroke={T} strokeWidth={46} fill="none" /><path d={ceja} stroke={pelo} strokeWidth={31} fill="none" />
      <path d="M-50,44 Q-46,22 -28,26 Q-12,34 4,26 Q22,22 26,44" stroke={T} strokeWidth={7} fill="none" />{[-32, 8].map((q) => <ellipse key={q} cx={q} cy={43} rx={11} ry={8} fill={T} />)}
      {boca === 'recta' && <path d="M-60,94 Q-12,80 38,94" stroke={T} strokeWidth={9} fill="none" />}
      {boca === 'suave' && <path d="M-56,86 Q-12,108 34,86" stroke={T} strokeWidth={9} fill="none" />}
      {boca === 'o' && <ellipse cx={-12} cy={93} rx={19} ry={17} fill="#7A1F2C" stroke={T} strokeWidth={7} />}
      {boca === 'dientes' && <g><rect x={-60} y={72} width={96} height={38} rx={16} fill="#fff" stroke={T} strokeWidth={7} /><path d="M-36,74 V108 M-12,74 V108 M12,74 V108 M-58,91 H34" stroke={T} strokeWidth={5} /></g>}
    </g>
  );
};
/** la manaza: `abre` = dedos estirados (palma abajo); si no, el puño de andar */
export const Manaza: React.FC<{x: number; y: number; g?: number; e?: number; abre?: boolean; flex?: number}> = ({x, y, g = 0, e = 1, abre, flex = 0}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`}>
    {abre ? <Dib q={[{d: lin([-14, 18], [2, 50 + flex * 4]), c: '#7A7190', w: 30}, {d: circ(0, 0, 46), c: '#7A7190'}, ...[-34, -12, 11, 33].map((k, i) => ({d: `M${28},${k * 0.8} Q${72},${n1(k * 1.05 - 6)} ${n1(98 - Math.abs(i - 1.4) * 9)},${n1(k * 1.15 + 14 + flex * 14)}`, c: '#7A7190', w: 25}))]} />
      : <g><Dib q={[{d: 'M-50,-52 H46 Q62,-10 54,34 Q30,52 -6,48 Q-50,52 -62,24 Q-66,-20 -50,-52 Z', c: '#7A7190'}]} /><path d="M-38,14 V42 M-12,16 V46 M15,16 V46" stroke={T} strokeWidth={6} strokeLinecap="round" /></g>}
  </g>
);
export type PropsGorila = {f: number; x: number; y?: number; e?: number; flip?: 1 | -1; /** mano de este lado y del otro, desde el suelo bajo los hombros */ mano?: P2; manoL?: P2; abre?: boolean; gMano?: number; flex?: number; pies?: [P2, P2]; /** desplaza la cabeza y la gira */ cab?: [number, number, number]; animo?: Animo; mira?: P2; boca?: 'recta' | 'o' | 'dientes' | 'suave'; plata?: boolean; pelo?: string; parpado?: number; /** inclinación del cuerpo */ inc?: number; brazoDelante?: boolean; parte?: 'cuerpo' | 'brazo'; anda?: number};
/** gorila a cuatro patas de perfil, mira a la izquierda; origen = suelo bajo los hombros; alto ≈ 640 */
export const Gorila: React.FC<PropsGorila> = ({f, x, y = SUELO, e = 1, flip = 1, mano = [-60, 0], manoL = [70, 0], abre, gMano, flex, pies = [[395, 0], [500, 0]], cab = [0, 0, 0], animo, mira, boca, plata = true, pelo = PELAJE, parpado, inc = 0, parte, anda}) => {
  const os = tinte(pelo, T, 0.3), re = Math.sin(f * 0.16) * 4, w = anda === undefined ? null : anda * Math.PI * 2;
  const paso = (p: P2, k: number): P2 => (w === null ? p : [p[0] + Math.cos(w + k) * 70, p[1] - Math.max(0, Math.sin(w + k)) * 58]);
  const m = paso(mano, 0), ml = paso(manoL, Math.PI), pp: [P2, P2] = [paso(pies[0], Math.PI * 0.9), paso(pies[1], -0.1 * Math.PI)];
  const brazo = (h: P2, l: boolean) => { const a: P2 = [l ? 62 : 8, -352 + re], b: P2 = [h[0], h[1] - (abre && !l ? 0 : 44)], c = dobla(a, b, 196, 186, -1), ang = (Math.atan2(b[1] - c[1], b[0] - c[0]) * 180) / Math.PI, col = l ? os : pelo; return (
    <g><Dib q={[{d: lin(a, c, b), c: col, w: 112}, {d: lin(a, c), c: col, w: 132}]} />{abre && !l ? <Manaza x={b[0]} y={b[1]} g={gMano ?? ang} abre flex={flex} /> : <Manaza x={h[0]} y={h[1] - 44} />}</g>); };
  const pierna = (p: P2, l: boolean) => { const a: P2 = [l ? 452 : 408, -190], c = dobla(a, [p[0] + 18, p[1] - 58], 104, 104, 1), col = l ? os : pelo; return (
    <Dib q={[{d: lin(a, c, [p[0] + 18, p[1] - 50]), c: col, w: 122}, {d: `M${n1(p[0] - 78)},${n1(p[1] + 4)} Q${n1(p[0] - 86)},${n1(p[1] - 46)} ${n1(p[0] - 20)},${n1(p[1] - 50)} H${n1(p[0] + 58)} Q${n1(p[0] + 78)},${n1(p[1] - 20)} ${n1(p[0] + 64)},${n1(p[1] + 4)} Z`, c: '#7A7190'}]} />); };
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(flip * e * 1000)}e-3 ${e}) rotate(${n1(inc)})`}>
      {parte !== 'brazo' && <g>{brazo(ml, true)}{pierna(pp[1], true)}
        <Dib q={[{d: `M-112,-336 Q-104,${n1(-506 + re)} 52,${n1(-522 + re)} Q214,${n1(-514 + re)} 372,-416 Q540,-346 534,-206 Q520,-112 398,-124 Q220,-112 62,-148 Q-104,-172 -112,-336 Z`, c: pelo}]} />
        {plata && <path d={`M132,${n1(-512 + re)} Q262,-486 372,-412 Q532,-344 530,-214 Q470,-262 368,-286 Q196,-330 132,${n1(-512 + re)} Z`} fill={PLATA} />}
        {plata && <path d="M214,-396 l34,30 M300,-366 l34,28 M392,-330 l34,30" stroke="#A9B3CE" strokeWidth={9} strokeLinecap="round" />}
        {pierna(pp[0], false)}
        <CabezaG x={-122 + cab[0]} y={-462 + re + cab[1]} g={cab[2]} e={1.02} animo={animo} mira={mira} boca={boca} pelo={pelo} parpado={parpado} /></g>}
      {parte !== 'cuerpo' && brazo(m, false)}
    </g>
  );
};
/** cría abrazada: una bola con cara */
export const Cria: React.FC<{x: number; y: number; e?: number; g?: number}> = ({x, y, e = 1, g = 0}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e}) rotate(${n1(g)})`}><Dib q={[{d: 'M-70,40 Q-96,130 -10,176 Q92,180 98,90 Q96,20 60,20 Z', c: '#5D658F'}, {d: lin([-40, 80], [-96, 66], [-120, 24]), c: '#5D658F', w: 38}, {d: lin([60, 150], [30, 196], [-16, 198]), c: '#5D658F', w: 42}]} />
    <CabezaG x={6} y={-14} e={0.56} animo="tierno" boca="suave" mira={[-4, -6]} pelo="#5D658F" /></g>
);

// ------------------------------------------------------------------ el niño y la gente
export const NENE: Quien = {camisa: ROJO, pantalon: '#3457B2', piel: '#F6CBA4', pelo: '#8A4B22', estilo: 'corto', cab: 1.16, h: 104, w: 54};
export type Gesto = {ojos?: Ojos; boca?: Boca; mira?: P2; suda?: boolean};
/** tumbado boca abajo, la cabeza a la izquierda y la cara hacia nosotros; origen = centro de la espalda, y = suelo */
export const Tirado: React.FC<{f: number; x: number; y?: number; e?: number; gesto?: Gesto; alza?: number; /** otra persona, con pantalón largo y botas si q.largo */ q?: Quien}> = ({f, x, y = SUELO, e = 1, gesto = {ojos: 'cerrados', boca: 'floja'}, alza = 0, q = NENE}) => { const r = Math.sin(f * 0.14) * 2; return (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}>
    <Dib q={[{d: lin([84, -34], [152, -30], [214, -24]), c: q.piel, w: 34}, {d: q.largo ? lin([80, -38], [150, -30], [196, -26]) : lin([80, -38], [146, -34]), c: tinte(q.pantalon, T, 0.25), w: 50}, {d: 'M206,-46 H240 Q256,-20 246,2 H206 Z', c: q.largo ? '#4A3140' : '#FFFFFF'}]} />
    <Dib q={[{d: lin([84, -34], [138, -52], [186, -20]), c: q.piel, w: 34}, {d: q.largo ? lin([80, -38], [138, -52], [172, -30]) : lin([80, -38], [132, -48]), c: q.pantalon, w: 52}, {d: 'M178,-40 H212 Q230,-14 220,4 H178 Z', c: q.largo ? '#4A3140' : '#FFFFFF'}]} />
    <Dib q={[{d: `M-66,${n1(-14 - alza * 0.6)} Q-74,${n1(-82 - alza + r)} -20,${n1(-92 - alza * 0.7 + r)} Q50,${n1(-98 + r)} 104,-74 Q118,-30 98,-6 H-54 Z`, c: q.camisa}]} />
    <Dib q={[{d: lin([-44, -40 - alza * 0.7], [-120, -10], [-206, -12]), c: q.piel, w: 30}, {d: lin([-44, -40 - alza * 0.7], [-96, -20]), c: tinte(q.camisa, T, 0.12), w: 42}]} /><Mano x={-222} y={-14} g={180} piel={q.piel} e={0.74} />
    <g transform={`translate(-118 ${n1(-66 - alza)}) rotate(${n1(-38 + alza * 0.7)}) scale(1.08)`}><Cabeza x={0} y={0} piel={q.piel} pelo={q.pelo} estilo={q.estilo} ojos={gesto.ojos ?? 'cerrados'} boca={gesto.boca ?? 'floja'} mira={gesto.mira} suda={gesto.suda} f={f} /></g>
  </g>); };
type SinQ = Omit<PropsCuerpo, 'q'>;
export const Nene: React.FC<SinQ> = (p) => <Medio {...p} q={NENE} />;
const PUB: Quien[] = [
  {camisa: '#F5C93B', pantalon: '#39415F', piel: '#F2BE96', pelo: '#7A3F22', estilo: 'melena', cab: 1, h: 150, w: 60},
  {camisa: '#2FA36B', pantalon: '#39415F', piel: '#D99C6E', pelo: '#33232A', estilo: 'corto', cab: 1, h: 160, w: 66},
  {camisa: '#8D6BC8', pantalon: '#39415F', piel: '#8A5636', pelo: '#241A22', estilo: 'rizo', cab: 1, h: 150, w: 62},
  {camisa: '#3FA9D6', pantalon: '#39415F', piel: '#F6CBA4', pelo: '#C9883A', estilo: 'melena', cab: 1, h: 150, w: 60},
];
export const SANITARIO: Quien = {camisa: '#2F6FD0', pantalon: '#2A3560', piel: '#F2BE96', pelo: '#5A3324', estilo: 'corto', cab: 1, h: 156, w: 68, largo: true};
export const CUIDADOR: Quien = {camisa: '#3E8E54', pantalon: '#6B5A3A', piel: '#D99C6E', pelo: '#33232A', estilo: 'corto', cab: 1, h: 160, w: 68, largo: true};
/** la gente asomada; `y` = hombros. Cada uno grita a su ritmo */
export const Publico: React.FC<{f: number; y: number; xs?: number[]; e?: number; boca?: Boca; ojos?: Ojos; brazos?: boolean}> = ({f, y, xs = [110, 380, 700, 960], e = 1, boca, ojos = 'susto', brazos = true}) => (
  <g>{xs.map((x, i) => { const q = PUB[i % 4], b = Math.sin(f * 0.6 + i * 1.7) * 9; return <Medio key={i} f={f + i * 7} x={x} y={y + b * 0.6} e={e} q={q} flip={x < 540 ? -1 : 1} gesto={{ojos, boca: boca ?? ((f + i * 5) % 14 < 9 ? 'grito' : 'o'), mira: [-5, 8]}} abiertas manos={brazos && i % 2 ? [[-96, -86 + b], [92, -80 - b]] : [[-104, 40 + b], [74, -40 - b]]} />; })}</g>
);

// ------------------------------------------------------------------ el foso
const Arbol: React.FC<{x: number; y: number; e: number; c?: string}> = ({x, y, e, c = '#4FAE63'}) => <g transform={`translate(${x} ${y}) scale(${e})`}><Dib q={[{d: 'M-16,0 V-90 H16 V0 Z', c: '#A4683C'}, {d: circ(-52, -130, 62), c}, {d: circ(54, -126, 58), c}, {d: circ(0, -190, 76), c}]} /></g>;
/** muro de y=alto a y=1230; encima, la barandilla y `arriba`; delante del muro, `children` */
export const Foso: React.FC<{f: number; id: string; alto?: number; arriba?: React.ReactNode; children?: React.ReactNode; liso?: boolean; delante?: React.ReactNode}> = ({f, id, alto = 620, arriba, children, liso, delante}) => (
  <g>
    <defs><linearGradient id={`${id}-ci`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6CC5F4" /><stop offset="1" stopColor="#D5F1FE" /></linearGradient></defs>
    <rect x={-900} y={-700} width={2900} height={alto + 760} fill={`url(#${id}-ci)`} />
    {!liso && <g><Nube x={210 + f * 0.6} y={alto - 440} e={0.62} /><Nube x={900 + f * 0.4} y={alto - 520} e={0.5} />{[-560, -170, 210, 560, 900, 1280, 1660].map((x, i) => <Arbol key={x} x={x} y={alto + 10} e={1.05 + rnd(i + 3) * 0.35} c={i % 2 ? '#4FAE63' : '#66BE6E'} />)}</g>}
    {arriba}
    <g stroke={T} strokeLinecap="round">{Array.from({length: 23}, (_, i) => <path key={i} d={`M${-860 + i * 124},${alto - 122} V${alto}`} strokeWidth={16} />)}<path d={`M-900,${alto - 122} H2000`} strokeWidth={34} /><path d={`M-900,${alto - 122} H2000`} strokeWidth={19} stroke="#FFFFFF" /></g>
    <rect x={-900} y={alto} width={2900} height={SUELO - alto} fill={MURO} />
    <g stroke="#E3CDA0" strokeWidth={9} strokeLinecap="round">{Array.from({length: 26}, (_, i) => { const x = -840 + rnd(i) * 2700, y = alto + 90 + rnd(i + 40) * (SUELO - alto - 190); return <path key={i} d={`M${n1(x)},${n1(y)} h${n1(60 + rnd(i + 9) * 70)}`} />; })}</g>
    <path d={`M-900,${alto + 18} H2000`} stroke={T} strokeWidth={52} /><path d={`M-900,${alto + 18} H2000`} stroke="#FFF6E2" strokeWidth={36} />
    <rect x={-900} y={SUELO - 70} width={2900} height={900} fill={CEMENTO} /><path d={`M-900,${SUELO - 70} H2000`} stroke={T} strokeWidth={8} />
    <path d={`M-900,${SUELO + 72} Q-500,${SUELO + 46} -100,${SUELO + 66} T700,${SUELO + 60} T1500,${SUELO + 64} T2000,${SUELO + 60} V2600 H-900 Z`} fill={HIERBA} stroke={T} strokeWidth={8} />
    <g stroke="#6BB04C" strokeWidth={10} strokeLinecap="round">{Array.from({length: 22}, (_, i) => { const x = -800 + i * 124 + rnd(i) * 60, y = SUELO + 130 + rnd(i + 5) * 420; return <path key={i} d={`M${n1(x)},${n1(y)} l-9,-26 M${n1(x + 13)},${n1(y)} l7,-30`} />; })}</g>
    {children}{delante}
  </g>
);
export const Sombra: React.FC<{x: number; y?: number; rx: number; o?: number}> = ({x, y = SUELO, rx, o = 0.2}) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.1 + 8} fill={T} opacity={o} />;
export {Abierta, Medio};
