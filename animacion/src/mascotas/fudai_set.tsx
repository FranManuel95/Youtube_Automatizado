// Short 36: la compuerta de Fudai (Iwate, Japón, 1933-2011). Dos decorados, siempre los mismos:
//  · `Frente`: desde el pueblo hacia el mar. Montes a los lados, el mar al fondo y, en medio, la compuerta que cierra el valle.
//  · `Corte`: el mismo sitio de lado. El mar, a la derecha; el muro, en medio; las casas, a la izquierda. 30 px = 1 m (casa 5 m, muro 15,5 m).
// El alcalde es lo único rojo, de joven y de viejo. Los bomberos, azul marino con franjas amarillas. Personas genéricas; nadie muerto a la vista.
import React from 'react';
import {Dib, P2, T, circ, lin} from './piloto_planos';
import {Quien} from './niagara_set';
import {Texto} from './piloto_escenas';
import {lim, mez, n1, rnd, tinte} from './pintura';

export const RJ = '#F0473E', AMAR = '#FFD23C', HORM = '#CDD3DF', HORM2 = '#A9B2C6', ACE = '#4C86AE', MARINO = '#2C3E70', MADERA = '#9A7053';
export const JOVEN: Quien = {camisa: RJ, pantalon: '#39415F', piel: '#F3C79C', pelo: '#221C2B', estilo: 'corto', largo: true, manga: true, zapato: '#6B4A3A', cab: 1.08, h: 146, w: 60};
export const ALCALDE: Quien = {...JOVEN, pelo: '#7C8396', zapato: '#2B2F45', cab: 1.06, h: 152, w: 66};
export const VIEJO: Quien = {...ALCALDE, pelo: '#F1F4FA'};
export const BOMB: Quien = {camisa: MARINO, pantalon: MARINO, piel: '#EDBE92', pelo: '#221C2B', estilo: 'corto', largo: true, manga: true, zapato: '#20263F', cab: 1.02, h: 150, w: 64};
export const BOMB2: Quien = {...BOMB, piel: '#F6D0A8', w: 60, h: 144};

export type Modo = 'noche' | 'barro' | 'dia' | 'tarde' | 'gris';
export type Pal = {c0: string; c1: string; mar: string; mar2: string; monte: string; monte2: string; suelo: string; suelo2: string; ola: [string, string, string]};
export const PAL: Record<Modo, Pal> = {
  noche: {c0: '#101C45', c1: '#4A6BA8', mar: '#2B5A98', mar2: '#1A3C74', monte: '#1C4458', monte2: '#143347', suelo: '#41557E', suelo2: '#5B72A0', ola: ['#3A7BC0', '#122B63', '#8FCBF0']},
  barro: {c0: '#7E92B8', c1: '#F4CDA8', mar: '#6C94B4', mar2: '#54789A', monte: '#567A74', monte2: '#46665F', suelo: '#94714F', suelo2: '#7C5C40', ola: ['#6C94B4', '#3C5C7C', '#BFD8E6']},
  dia: {c0: '#4DB2EE', c1: '#D3F1FB', mar: '#2F93D6', mar2: '#1F74B8', monte: '#41A06B', monte2: '#2F8259', suelo: '#A4D67E', suelo2: '#86C06A', ola: ['#4FB0E4', '#1F6BAE', '#C9F1FF']},
  tarde: {c0: '#6E7FC4', c1: '#FFC79A', mar: '#4E86C2', mar2: '#3A6AA6', monte: '#4B8A74', monte2: '#3A7065', suelo: '#B9C77E', suelo2: '#9BAE6C', ola: ['#4E86C2', '#2C5A98', '#CFE2F4']},
  gris: {c0: '#8499BA', c1: '#E1E9F0', mar: '#5788AC', mar2: '#406C90', monte: '#5E9080', monte2: '#4C776B', suelo: '#B4C7A2', suelo2: '#98AE8A', ola: ['#5A8DB0', '#2A5076', '#C4DDEA']},
};

// ------------------------------------------------------------------ piezas del pueblo
/** casa de tejado ancho; origen = centro del suelo; ancho ≈ 250·e, alto ≈ 190·e. `luz` = ventana encendida */
export const CasaJ: React.FC<{x: number; y: number; e?: number; c?: string; p?: string; luz?: boolean; g?: number; flip?: boolean}> = ({x, y, e = 1, c = '#55648F', p = '#D9BE9C', luz, g = 0, flip}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${n1((flip ? -1 : 1) * e * 1000)}e-3 ${n1(e * 1000)}e-3)`}>
    <Dib o={8} q={[{d: 'M-100,0 V-108 H100 V0 Z', c: p}, {d: 'M-146,-92 Q-96,-104 -62,-176 H62 Q96,-104 146,-92 L136,-74 H-136 Z', c}, {d: 'M-74,-186 H74 V-166 H-74 Z', c: tinte(c, T, 0.25)}]} />
    <path d="M-78,-86 L-44,-160 M-28,-86 L-16,-160 M28,-86 L16,-160 M78,-86 L44,-160" stroke={tinte(c, T, 0.28)} strokeWidth={8} strokeLinecap="round" />
    <path d="M-100,-54 H-62 M-100,0 H100" stroke={T} strokeWidth={6} />
    <rect x={-76} y={-58} width={66} height={38} fill={luz ? AMAR : '#EAF3FA'} stroke={T} strokeWidth={6} /><path d="M-43,-58 V-20 M-76,-39 H-10" stroke={T} strokeWidth={4} />
    <rect x={18} y={-66} width={58} height={66} fill={luz ? '#FFE9A8' : '#F6EFE0'} stroke={T} strokeWidth={6} /><path d="M47,-66 V0" stroke={T} strokeWidth={5} />
  </g>
);
/** barca de pesca; origen = línea de flotación */
export const Barca: React.FC<{x: number; y: number; e?: number; g?: number; c?: string}> = ({x, y, e = 1, g = 0, c = '#FFFFFF'}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`}><Dib o={8} q={[{d: 'M14,-60 V-196', c: '#8A5A3C', w: 13}, {d: 'M-40,-52 V-112 H54 V-52 Z', c: '#EAF3FA'}, {d: 'M-54,-122 H66 V-104 H-54 Z', c: '#4C86AE'}, {d: 'M-172,-74 Q-120,-46 -20,-50 H150 L128,24 H-104 Q-150,2 -172,-74 Z', c}]} /><path d="M-152,-34 Q-100,-14 -20,-16 H140" stroke="#2F6E9C" strokeWidth={14} fill="none" strokeLinecap="round" /><rect x={-22} y={-94} width={32} height={28} fill="#7CCBF2" stroke={T} strokeWidth={5} /></g>
);
/** pino de costa: tronco inclinado y copa en nubes. `parte` 0-1 = el tronco se quiebra */
export const PinoC: React.FC<{x: number; y: number; e?: number; c?: string; g?: number; parte?: number; s?: 1 | -1}> = ({x, y, e = 1, c = '#3E8F63', g = 0, parte = 0, s = 1}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${n1(s * e * 1000)}e-3 ${n1(e * 1000)}e-3)`}>
    <Dib o={8} q={[{d: 'M-26,0 Q-20,-90 -4,-168 L30,-162 Q22,-80 26,0 Z', c: '#8A5A3C'}]} />
    {parte > 0 && <path d="M-12,-176 L0,-206 L10,-172 L22,-200 L34,-164" fill="#F2D9A6" stroke={T} strokeWidth={7} strokeLinejoin="round" />}
    <g transform={`translate(12 -165) rotate(${n1(-parte * 74)})`}><Dib o={8} q={[{d: 'M-16,8 Q-4,-120 26,-230 L48,-224 Q30,-110 18,8 Z', c: '#8A5A3C'}, {d: 'M4,-110 L-70,-160 M16,-150 L96,-190', c: '#8A5A3C', w: 15},
      {d: circ(-86, -176, 52), c}, {d: circ(-30, -200, 48), c}, {d: circ(104, -206, 54), c}, {d: circ(52, -226, 44), c}, {d: circ(0, -282, 58), c}, {d: circ(70, -290, 56), c}, {d: circ(34, -330, 46), c}]} />
      <path d="M-104,-158 Q-70,-140 -30,-160 M80,-186 Q110,-172 138,-188 M0,-252 Q40,-236 84,-254" stroke={tinte(c, T, 0.28)} strokeWidth={11} fill="none" strokeLinecap="round" /></g>
  </g>
);
export const Gaviota: React.FC<{x: number; y: number; f: number; e?: number}> = ({x, y, f, e = 1}) => { const a = Math.sin(f * 0.35) * 20; return <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`} fill="none" strokeLinecap="round">{[T, '#fff'].map((c, i) => <path key={c} d={`M-54,${n1(-a)} Q-24,${n1(-24 - a * 0.3)} 0,0 Q24,${n1(-24 - a * 0.3)} 54,${n1(-a)}`} stroke={c} strokeWidth={i ? 11 : 25} />)}</g>; };
export const Nieve: React.FC<{f: number; n?: number}> = ({f, n = 34}) => <g fill="#FFFFFF">{Array.from({length: n}, (_, i) => { const u = (rnd(i) + f * (0.0035 + rnd(i + 9) * 0.004)) % 1; return <circle key={i} cx={n1(rnd(i + 3) * 1180 - 50 + Math.sin(f * 0.05 + i) * 26 - u * 90)} cy={n1(u * 2000 - 40)} r={n1(4 + rnd(i + 5) * 6)} opacity={0.85} />; })}</g>;
/** rótulo de tablón: madera clara, contorno y dos líneas */
export const Tablon: React.FC<{x: number; y: number; w: number; h?: number; t: string; t2?: string; s?: number; c?: string; e?: number; g?: number}> = ({x, y, w, h = 130, t, t2, s = 70, c = '#FFF3DC', e = 1, g = 0}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${n1(e * 1000)}e-3)`}><Dib o={9} q={[{d: `M${-w / 2 + 16},${-h / 2} H${w / 2 - 16} Q${w / 2},${-h / 2} ${w / 2},${-h / 2 + 16} V${h / 2 - 16} Q${w / 2},${h / 2} ${w / 2 - 16},${h / 2} H${-w / 2 + 16} Q${-w / 2},${h / 2} ${-w / 2},${h / 2 - 16} V${-h / 2 + 16} Q${-w / 2},${-h / 2} ${-w / 2 + 16},${-h / 2} Z`, c}]} /><Texto x={0} y={t2 ? -8 : s * 0.35} t={t} size={s} c={T} borde={0} />{t2 && <Texto x={0} y={s * 0.86} t={t2} size={s * 0.72} c={T} borde={0} />}</g>
);
export const Farol: React.FC<{x: number; y: number; g?: number; e?: number}> = ({x, y, g = 0, e = 1}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`}><path d="M0,0 V34" stroke={T} strokeWidth={9} /><Dib o={8} q={[{d: 'M-26,34 H26 V46 H-26 Z', c: '#5A3A4A'}, {d: 'M-30,46 Q-54,92 -30,140 H30 Q54,92 30,46 Z', c: '#FFD86B'}, {d: 'M-26,140 H26 V152 H-26 Z', c: '#5A3A4A'}]} /><path d="M-41,72 Q0,82 41,72 M-44,94 Q0,104 44,94 M-41,116 Q0,126 41,116" stroke="#E0A030" strokeWidth={5} fill="none" /></g>
);
export const Luz: React.FC<{id: string; x: number; y: number; r: number; o?: number; c?: string}> = ({id, x, y, r, o = 0.6, c = '#FFD86B'}) => <g><defs><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient></defs><circle cx={n1(x)} cy={n1(y)} r={r} fill={`url(#${id})`} /></g>;

// ------------------------------------------------------------------ la ola
/** cresta de espuma a lo largo de una curva: bolas blancas con un contorno común */
const cresta = (n: number, p: (u: number) => P2, r: number, s: number) => Array.from({length: n + 1}, (_, i) => { const [x, y] = p(i / n); return {d: circ(x + (rnd(i + s) - 0.5) * r * 0.5, y + (rnd(i * 2 + s) - 0.5) * r * 0.5, r * (0.62 + rnd(i * 3 + s) * 0.62)), c: '#FFFFFF'}; });
/** la ola de cara: una pared de agua con la cresta echándose encima. `y` = altura de la cresta en el centro */
export const OlaFrente: React.FC<{f: number; id: string; y: number; base?: number; x0?: number; x1?: number; modo?: Modo; e?: number; garras?: number}> = ({f, id, y, base = 1120, x0 = -460, x1 = 1540, modo = 'noche', e = 1, garras = 1}) => {
  const [a, b, l] = PAL[modo].ola, cr = (x: number) => y + (Math.sin(x * 0.0052 + f * 0.06) * 30 + Math.sin(x * 0.013 + f * 0.1) * 13) * e + Math.pow((x - 540) / 900, 2) * 70 * e, n = 26, N = Math.round((x1 - x0) / (76 * e));
  const P = Array.from({length: n + 1}, (_, i) => { const x = mez(x0, x1, i / n); return `${n1(x)},${n1(cr(x))}`; }).join(' L');
  return (
    <g>
      <defs><linearGradient id={`${id}-of`} gradientUnits="userSpaceOnUse" x1="0" y1={n1(y)} x2="0" y2={n1(base)}><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <path d={`M${P} L${x1},${base} H${x0} Z`} fill={`url(#${id}-of)`} stroke={T} strokeWidth={14} strokeLinejoin="round" />
      {/* el agua sube por la pared */}
      <g fill="none" strokeLinecap="round">{Array.from({length: Math.round((x1 - x0) / (92 * e))}, (_, i) => { const x = x0 + (i + 0.5) * 92 * e, c = (540 - x) * 0.1, y0 = cr(x) + (120 + rnd(i) * 40) * e; return <path key={i} d={`M${n1(x)},${n1(y0)} Q${n1(x + c * 0.2)},${n1(mez(y0, base, 0.5))} ${n1(x - c)},${n1(base + 30)}`} stroke={i % 2 ? l : tinte(a, l, 0.4)} strokeWidth={n1((8 + rnd(i + 3) * 12) * e)} strokeDasharray={`${n1(110 + rnd(i) * 90)} ${n1(50 + rnd(i + 6) * 50)}`} strokeDashoffset={n1(f * 13 + rnd(i) * 200)} opacity={0.75} />; })}</g>
      {/* sombra bajo la cresta y garras de espuma */}
      <path d={`M${P} L${x1},${n1(cr(x1) + 96 * e)} ${Array.from({length: n + 1}, (_, i) => { const x = mez(x1, x0, i / n); return `L${n1(x)},${n1(cr(x) + (92 + Math.sin(x * 0.03) * 16) * e)}`; }).join(' ')} Z`} fill={T} opacity={0.28} />
      {garras > 0 && <Dib o={7 * Math.max(0.7, e)} q={Array.from({length: N * 2}, (_, i) => { const x = x0 + (i + 0.5) * 38 * e, L = (18 + rnd(i + 2) * 70 + Math.sin(f * 0.24 + i * 1.9) * 12) * garras * e; return {d: circ(x + (540 - x) * 0.03, cr(x) + L, (44 - L / e * 0.24) * e), c: '#FFFFFF'}; })} />}
      <Dib o={8 * Math.max(0.7, e)} q={cresta(Math.round((x1 - x0) / (54 * e)), (u) => { const x = mez(x0, x1, u); return [x, cr(x) - 8 * e + Math.sin(f * 0.3 + u * 40) * 8 * e]; }, 46 * e, 4)} />
      {/* salpicaduras */}
      <g>{Array.from({length: Math.round(18 * garras)}, (_, i) => { const u = (rnd(i + 4) + f * 0.03) % 1, x = x0 + rnd(i * 5 + 1) * (x1 - x0); return <circle key={i} cx={n1(x + u * 40 - 20)} cy={n1(cr(x) - (40 + Math.sin(u * Math.PI) * 130) * e)} r={n1((5 + rnd(i) * 9) * e)} fill="#fff" stroke={T} strokeWidth={4 * e} />; })}</g>
    </g>
  );
};
/** la ola de lado, avanzando hacia la izquierda. (x, y) = pie de la ola, a ras de suelo; `h` = altura; `rompe` 0-1 = la cresta se curva */
export const OlaLado: React.FC<{f: number; id: string; x: number; y: number; h: number; modo?: Modo; cola?: number; rompe?: number; o?: number; espuma?: boolean}> = ({f, id, x, y, h, modo = 'noche', cola = 2600, rompe = 1, o = 1, espuma = true}) => {
  const [a, b, l] = PAL[modo].ola, v = Math.sin(f * 0.18) * 0.012, tip: P2 = [mez(230, 20, rompe), -h * (mez(0.98, 0.72, rompe) + v)], top: P2 = [430, -h * (1 + v)], p = (k: P2) => `${n1(k[0])},${n1(k[1])}`;
  const cara: P2 = [mez(150, 236, rompe), -h * 0.6], d = `M${cola},0 V${n1(-h * 0.56)} C${n1(1500)},${n1(-h * 0.62)} 900,${n1(-h * 0.98)} ${p(top)} C${n1(mez(340, 250, rompe))},${n1(-h * 1.04)} ${n1(mez(260, 80, rompe))},${n1(-h * 0.98)} ${p(tip)} C${n1(mez(190, 110, rompe))},${n1(-h * mez(0.9, 0.86, rompe))} ${n1(cara[0] - 20)},${n1(-h * 0.8)} ${p(cara)} C${n1(cara[0] + 20)},${n1(-h * 0.34)} 120,${n1(-h * 0.1)} -70,0 Z`;
  const bz = (u: number): P2 => { const q = 1 - u, c1: P2 = [mez(340, 250, rompe), -h * 1.04], c2: P2 = [mez(260, 80, rompe), -h * 0.98]; return [q ** 3 * top[0] + 3 * q * q * u * c1[0] + 3 * q * u * u * c2[0] + u ** 3 * tip[0], q ** 3 * top[1] + 3 * q * q * u * c1[1] + 3 * q * u * u * c2[1] + u ** 3 * tip[1]]; };
  return (
    <g transform={`translate(${n1(x)} ${n1(y)})`} opacity={o}>
      <defs><linearGradient id={`${id}-ol`} gradientUnits="userSpaceOnUse" x1="0" y1={n1(-h)} x2="0" y2="0"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <path d={d} fill={`url(#${id}-ol)`} stroke={T} strokeWidth={13} strokeLinejoin="round" />
      <g fill="none" strokeLinecap="round">{[0.14, 0.3, 0.46, 0.62, 0.78].map((k, i) => <path key={k} d={`M${n1(cara[0] + 40 + i * 70)},${n1(-h * (0.82 - k * 0.1))} C${n1(cara[0] + 66 + i * 90)},${n1(-h * 0.44)} ${n1(170 + i * 116)},${n1(-h * 0.16)} ${n1(40 + i * 170)},${n1(-h * 0.03)}`} stroke={i % 2 ? tinte(a, l, 0.45) : l} strokeWidth={n1(9 + (i % 3) * 5)} strokeDasharray="130 50 60 60" strokeDashoffset={n1(f * 15 + i * 60)} opacity={0.8} />)}
        <path d={`M760,${n1(-h * 0.7)} Q1200,${n1(-h * 0.5)} ${cola},${n1(-h * 0.44)} M900,${n1(-h * 0.46)} Q1400,${n1(-h * 0.32)} ${cola},${n1(-h * 0.28)}`} stroke={l} strokeWidth={11} strokeDasharray="160 90" strokeDashoffset={n1(f * 16)} opacity={0.6} /></g>
      {espuma && <g><Dib o={8} q={cresta(10, (u) => { const [q, w] = bz(u); return [q, w - 6 + Math.sin(f * 0.4 + u * 20) * 5]; }, 20 + h * 0.055, 7)} />
        <Dib o={8} q={Array.from({length: 7}, (_, i) => ({d: circ(-110 + i * 42 + Math.sin(f * 0.5 + i) * 8, -20 - Math.abs(Math.sin(f * 0.33 + i * 1.4)) * 26 - i * 3, 26 + rnd(i) * 22), c: '#FFFFFF'}))} />
        {Array.from({length: 9}, (_, i) => { const u = (rnd(i + 4) + f * 0.035) % 1; return <circle key={i} cx={n1(tip[0] + 40 - u * 170 * (0.5 + rnd(i)))} cy={n1(tip[1] - 40 - Math.sin(u * Math.PI) * 60 + u * u * 150)} r={n1(6 + rnd(i) * 9)} fill="#fff" stroke={T} strokeWidth={5} />; })}</g>}
    </g>
  );
};

// ------------------------------------------------------------------ la compuerta, de cara. Origen = centro de la base; ancho 860, alto 270 (330 con la sala de máquinas)
export type PropsMuro = {id: string; x?: number; y?: number; e?: number; /** 0-1: cuánto se ha levantado */ alto?: number; /** 0 abiertas (arriba) - 1 cerradas */ puertas?: number; /** la de la carretera */ lateral?: number; fantasma?: boolean; f?: number; torcida?: number};
export const Muro: React.FC<PropsMuro> = ({id, x = 540, y = 1010, e = 1, alto = 1, puertas = 0, lateral = 0, fantasma, f = 0, torcida = 0}) => {
  if (fantasma) return <g transform={`translate(${x} ${y}) scale(${e})`}><defs><clipPath id={`${id}-fa`}><rect x={-700} y={n1(-360 * alto)} width={1400} height={420} /></clipPath></defs><g clipPath={`url(#${id}-fa)`}><path d="M-470,0 V-270 H-320 V-330 H320 V-270 H470 V0 Z" fill="#FFFFFF" opacity={0.42} /><path d="M-470,0 V-270 H-320 V-330 H320 V-270 H470 V0 M-320,-270 V0 M320,-270 V0 M-180,-330 V0 M-20,-330 V0 M150,-330 V0" fill="none" stroke={T} strokeWidth={17} strokeDasharray="34 22" strokeDashoffset={n1(-f * 1.6)} /><path d="M-470,0 V-270 H-320 V-330 H320 V-270 H470 V0" fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="34 22" strokeDashoffset={n1(-f * 1.6)} /></g></g>;
  const W = 116, xs = [-292, -136, 20, 176];
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}>
      <defs><clipPath id={`${id}-mu`}><rect x={-700} y={n1(-350 * alto)} width={1400} height={n1(350 * alto + 60)} /></clipPath>{xs.map((q, i) => <clipPath key={i} id={`${id}-v${i}`}><rect x={q} y={-262} width={W} height={262} /></clipPath>)}<clipPath id={`${id}-la`}><rect x={352} y={-120} width={92} height={120} /></clipPath></defs>
      <g clipPath={alto < 1 ? `url(#${id}-mu)` : undefined}>
        <Dib o={9} q={[{d: 'M-500,4 V-270 H500 V4 Z', c: HORM}, {d: 'M-338,4 V-270 H338 V4 Z', c: HORM}, {d: 'M-352,-262 H352 V-332 H-352 Z', c: '#E4E8F0'}]} />
        <path d="M-500,-180 H-338 M-500,-90 H-338 M338,-180 H500 M-420,-270 V-180 M-460,-180 V-90 M430,-270 V-180" stroke={HORM2} strokeWidth={7} />
        <path d="M-352,-262 H352" stroke={T} strokeWidth={8} />{[-290, -210, -134, -54, 22, 102, 178, 258].map((q) => <rect key={q} x={q} y={-314} width={44} height={30} rx={4} fill="#7CCBF2" stroke={T} strokeWidth={5} />)}
        {xs.map((q, i) => { const k = mez(-262, -138, puertas); return <g key={i}><rect x={q} y={-262} width={W} height={262} fill={tinte(HORM2, T, 0.18)} stroke={T} strokeWidth={8} /><rect x={q + 4} y={-134} width={W - 8} height={134} fill="#2B5E86" /><path d={`M${q + 4},-26 h${W - 8}`} stroke="#8FD0F0" strokeWidth={9} strokeDasharray="30 14" strokeDashoffset={n1(-f * 2)} />
          <g clipPath={`url(#${id}-v${i})`}><g transform={`translate(${q} ${n1(k)})`}><rect x={0} y={0} width={W} height={142} fill={ACE} stroke={T} strokeWidth={9} /><path d={`M8,38 H${W - 8} M8,74 H${W - 8} M8,110 H${W - 8}`} stroke={tinte(ACE, T, 0.35)} strokeWidth={9} /><path d={`M${W * 0.3},6 V138 M${W * 0.7},6 V138`} stroke={tinte(ACE, '#FFFFFF', 0.3)} strokeWidth={6} /></g></g><rect x={q} y={-262} width={W} height={262} fill="none" stroke={T} strokeWidth={8} /></g>; })}
        {/* la puerta de la carretera, al lado: la que se atascó */}
        <rect x={352} y={-120} width={92} height={124} fill="#5E6B86" stroke={T} strokeWidth={8} /><path d="M352,4 L372,-40 H424 L444,4 Z" fill="#8E97AE" /><g clipPath={`url(#${id}-la)`}><g transform={`translate(352 ${n1(mez(-222, -118, lateral))}) rotate(${n1(torcida)} 46 60)`}><rect x={-4} y={0} width={100} height={120} fill={AMAR} stroke={T} strokeWidth={8} /><path d="M4,40 H92 M4,78 H92" stroke="#C99A1C" strokeWidth={8} /></g></g><rect x={352} y={-120} width={92} height={124} fill="none" stroke={T} strokeWidth={8} />
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ de cara: el pueblo, el valle y el mar
const MONTE: P2[] = [[-900, 150], [-520, 300], [-260, 430], [-80, 590], [30, 760], [84, 900], [110, 1024]];
const Monte: React.FC<{c: string; c2: string}> = ({c, c2}) => { const bolas = MONTE.slice(0, -1).flatMap((p, i) => { const q = MONTE[i + 1], n = Math.max(2, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 84)); return Array.from({length: n}, (_, j) => ({d: circ(mez(p[0], q[0], j / n) - 26, mez(p[1], q[1], j / n) + 14, 44 + rnd(i * 7 + j) * 30), c})); }); return (
  <g><Dib o={9} q={[{d: `${lin(...MONTE)} L60,1200 H-900 Z`, c}, ...bolas]} /><g fill="none" stroke={c2} strokeWidth={15} strokeLinecap="round">{Array.from({length: 16}, (_, i) => { const x = -330 + rnd(i) * 370, y = mez(470, 1000, rnd(i + 7)) + Math.max(0, x + 200) * 0.9; return y > 1010 ? null : <path key={i} d={`M${n1(x - 34)},${n1(y)} q17,-26 34,0 q17,-26 34,0`} />; })}</g></g>
); };
export const CASAS: [number, number, number, string][] = [[196, 1092, 0.5, '#55648F'], [902, 1088, 0.5, '#5A7F7A'], [44, 1130, 0.64, '#6B6F9A'], [1046, 1126, 0.62, '#55648F'], [168, 1236, 0.86, '#5A7F7A'], [944, 1232, 0.84, '#6B6F9A'], [-40, 1330, 1.05, '#55648F'], [1132, 1330, 1.05, '#5A7F7A'], [110, 1476, 1.24, '#6B6F9A'], [1010, 1482, 1.24, '#55648F']];
export type PropsFrente = {f: number; id: string; modo?: Modo; muro?: Omit<PropsMuro, 'id' | 'f'> | null; ola?: number | null; olaE?: number; garras?: number; casas?: number; luces?: boolean; /** la raya de hasta dónde llegó el mar en 1896 */ marca?: number; /** sombra de la ola que vuelve (0-1) sobre el horizonte */ sombra?: number; rio?: boolean; detras?: React.ReactNode; encima?: React.ReactNode; children?: React.ReactNode; tiembla?: number; nubes?: boolean};
export const Frente: React.FC<PropsFrente> = ({f, id, modo = 'dia', muro, ola, olaE = 1, garras = 1, casas = 10, luces, marca = 0, sombra = 0, rio = true, detras, encima, children, tiembla = 0, nubes = true}) => {
  const p = PAL[modo], H = 640;
  return (
    <g>
      <defs><linearGradient id={`${id}-ci`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="760"><stop offset="0" stopColor={p.c0} /><stop offset="1" stopColor={p.c1} /></linearGradient><linearGradient id={`${id}-ma`} gradientUnits="userSpaceOnUse" x1="0" y1={H} x2="0" y2="1020"><stop offset="0" stopColor={p.mar} /><stop offset="1" stopColor={p.mar2} /></linearGradient></defs>
      <rect x={-1500} y={-1500} width={4100} height={2300} fill={`url(#${id}-ci)`} />
      {modo === 'noche' ? <g>{nubes && <circle cx={840} cy={250} r={64} fill="#FFF3C4" stroke={T} strokeWidth={8} />}<g fill="#E8F0FF">{Array.from({length: 26}, (_, i) => <circle key={i} cx={n1(rnd(i) * 1500 - 200)} cy={n1(rnd(i + 40) * 480 - 40)} r={n1(3 + rnd(i + 2) * 4)} opacity={0.4 + 0.6 * Math.abs(Math.sin(f * 0.07 + i))} />)}</g></g>
        : nubes && <g>{[[210, 260, 0.9], [860, 380, 0.7], [560, 130, 0.55]].map(([x, y, e], i) => <g key={i} transform={`translate(${n1(x + f * 0.25 * (i + 1))} ${y}) scale(${e})`}><path d="M-150,40 Q-190,38 -182,2 Q-170,-32 -128,-24 Q-112,-78 -52,-66 Q-12,-112 46,-74 Q104,-84 118,-28 Q176,-34 180,8 Q184,40 148,40 Z" fill={modo === 'gris' ? '#C9D4E2' : '#FFFFFF'} stroke={T} strokeWidth={9} strokeLinejoin="round" opacity={modo === 'gris' ? 0.9 : 1} /></g>)}</g>}
      <rect x={-1500} y={H} width={4100} height={500} fill={`url(#${id}-ma)`} /><path d={`M-1500,${H} H2600`} stroke={T} strokeWidth={8} />
      <g stroke={tinte(p.mar, '#FFFFFF', 0.55)} strokeWidth={7} strokeLinecap="round">{Array.from({length: 26}, (_, i) => { const y = H + 24 + Math.pow(rnd(i + 5), 1.3) * 330, w = 34 + (y - H) * 0.3; return <path key={i} d={`M${n1(((rnd(i) * 1500 + f * (0.4 + (y - H) * 0.004)) % 1500) - 210)},${n1(y)} h${n1(w)}`} opacity={0.75} />; })}</g>
      {sombra > 0 && <g opacity={0.26 + 0.1 * Math.sin(f * 0.12)}><path transform={`translate(560 ${H}) scale(${n1(-4.6 * sombra)} ${n1(2.9 * sombra)}) translate(0 -104)`} d="M-240,104 Q-150,-70 20,-74 Q104,-72 96,2 Q80,-34 36,-26 Q4,-16 22,30 Q38,86 120,104 Z" fill={T} /></g>}
      {detras}
      {typeof ola === 'number' && <OlaFrente f={f} id={id} y={ola} modo={modo} e={olaE} garras={garras} />}
      <Monte c={p.monte} c2={p.monte2} /><g transform="translate(1080 0) scale(-1 1)"><Monte c={p.monte} c2={p.monte2} /></g>
      <path d="M-1500,1010 H2600 V3200 H-1500 Z" fill={p.suelo} /><path d="M-1500,1010 H2600" stroke={T} strokeWidth={8} />
      {rio && <g><path d="M250,1010 H820 L980,3200 H60 Z" fill={tinte(p.mar, '#FFFFFF', 0.12)} stroke={T} strokeWidth={9} /><path d="M250,1010 L60,3200 M820,1010 L980,3200" stroke={HORM2} strokeWidth={26} /><g stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7}>{Array.from({length: 16}, (_, i) => { const u = (rnd(i) + f * 0.004) % 1, y = 1030 + u * u * 1100; return <path key={i} d={`M${n1(mez(300, 760, rnd(i + 9)) + (rnd(i + 9) - 0.5) * u * 260)},${n1(y)} h${n1(26 + u * 60)}`} />; })}</g></g>}
      {rio && <path d="M896,1010 H984 L1420,3200 H1080 Z" fill="#8E97AE" stroke={T} strokeWidth={8} />}
      {marca > 0 && <g><path d={`M${n1(540 - 470 * marca)},740 H${n1(540 + 470 * marca)}`} stroke={T} strokeWidth={17} strokeDasharray="30 22" /><path d={`M${n1(540 - 470 * marca)},740 H${n1(540 + 470 * marca)}`} stroke="#fff" strokeWidth={8} strokeDasharray="30 22" /></g>}
      {muro && <Muro id={id} f={f} {...muro} />}
      {encima}
      {CASAS.slice(0, casas).map(([x, y, e, c], i) => <CasaJ key={i} x={x + Math.sin(f * 2.1 + i) * tiembla} y={y} e={e} g={Math.sin(f * 1.7 + i * 2) * tiembla * 0.22} c={modo === 'noche' ? tinte(c, '#101C45', 0.35) : c} p={modo === 'noche' ? '#7F7A92' : '#E4CBA6'} luz={luces && i % 3 !== 1} flip={x > 540} />)}
      {children}
    </g>
  );
};

// ------------------------------------------------------------------ de lado: 30 px = 1 m
export const SU = 1300, TOPE = SU - 465, MX = 560; // suelo, borde del muro (15,5 m) y su cara de tierra
export type PropsCorte = {f: number; id: string; modo?: Modo; muro?: boolean; /** pie de la ola y altura en px */ ola?: {x: number; h: number; rompe?: number; o?: number} | null; casas?: [number, string][]; caen?: number; mar?: number; regla?: number; detras?: React.ReactNode; encima?: React.ReactNode; /** agua que pasa por encima: 0-1 el chorro; `lengua` = hasta qué x llega */ pasa?: number; lengua?: number; retira?: number; luces?: boolean; nivel?: number};
export const CASAS_C: [number, string][] = [[-20, '#55648F'], [-290, '#5A7F7A'], [-560, '#6B6F9A'], [-830, '#55648F']];
export const Corte: React.FC<PropsCorte> = ({f, id, modo = 'dia', muro = true, ola, casas = CASAS_C, caen = 0, mar = MX + 90, regla = 0, detras, encima, pasa = 0, lengua = 420, luces, nivel = 1236}) => {
  const p = PAL[modo], surf = (y: number, x0: number) => `M${x0},3000 V${y} ${Array.from({length: 40}, (_, i) => `L${n1(x0 + i * 70)},${n1(y + Math.sin(i * 0.9 + f * 0.12) * 7)}`).join(' ')} V3000 Z`;
  return (
    <g>
      <defs><linearGradient id={`${id}-ci`} gradientUnits="userSpaceOnUse" x1="0" y1="100" x2="0" y2="1150"><stop offset="0" stopColor={p.c0} /><stop offset="1" stopColor={p.c1} /></linearGradient><linearGradient id={`${id}-ma`} gradientUnits="userSpaceOnUse" x1="0" y1="1200" x2="0" y2="1700"><stop offset="0" stopColor={p.mar} /><stop offset="1" stopColor={p.mar2} /></linearGradient></defs>
      <rect x={-2600} y={-1500} width={6200} height={4600} fill={`url(#${id}-ci)`} />
      {modo === 'noche' ? <g><circle cx={-150} cy={560} r={56} fill="#FFF3C4" stroke={T} strokeWidth={8} /><g fill="#E8F0FF">{Array.from({length: 30}, (_, i) => <circle key={i} cx={n1(rnd(i) * 2200 - 700)} cy={n1(rnd(i + 40) * 640)} r={n1(3 + rnd(i + 2) * 4)} opacity={0.4 + 0.6 * Math.abs(Math.sin(f * 0.07 + i))} />)}</g></g>
        : [[60, 330, 0.8], [760, 250, 0.65], [-500, 380, 0.9]].map(([x, y, e], i) => <path key={i} transform={`translate(${n1(x + f * 0.4)} ${y}) scale(${e})`} d="M-150,40 Q-190,38 -182,2 Q-170,-32 -128,-24 Q-112,-78 -52,-66 Q-12,-112 46,-74 Q104,-84 118,-28 Q176,-34 180,8 Q184,40 148,40 Z" fill={modo === 'gris' ? '#C9D4E2' : '#fff'} stroke={T} strokeWidth={9} />)}
      {/* monte del fondo */}
      <Dib o={8} q={[{d: 'M-2600,1320 V700 Q-1700,520 -1100,760 T-200,800 T420,1010 T900,1190 L980,1320 Z', c: tinte(p.monte, p.c1, 0.3)}]} />
      <Dib o={8} q={[{d: 'M-2600,1320 V930 Q-1800,850 -1300,1000 T-400,1040 T260,1180 T560,1320 Z', c: p.monte}]} />
      {detras}
      {/* el mar */}
      <path d={surf(nivel, mar)} fill={`url(#${id}-ma)`} stroke={T} strokeWidth={9} /><g stroke={tinte(p.mar, '#FFFFFF', 0.5)} strokeWidth={8} strokeLinecap="round">{Array.from({length: 20}, (_, i) => <path key={i} d={`M${n1(mar + 40 + ((rnd(i) * 1500 - f * 1.4 + 3000) % 1500))},${n1(nivel + 50 + rnd(i + 8) * 420)} h${n1(40 + rnd(i) * 60)}`} />)}</g>
      {ola && <OlaLado f={f} id={id} x={ola.x} y={SU} h={ola.h} rompe={ola.rompe} o={ola.o} modo={modo} />}
      {/* tierra: hasta la orilla */}
      <path d={`M-2600,3000 V${SU} H${muro ? MX + 90 : 720} Q${muro ? MX + 200 : 900},${SU + 40} ${muro ? MX + 330 : 1060},${SU + 190} L1500,3000 Z`} fill={p.suelo} stroke={T} strokeWidth={9} strokeLinejoin="round" /><path d={`M-2600,${SU + 46} H${muro ? MX + 60 : 700} Q${muro ? MX + 180 : 870},${SU + 92} ${muro ? MX + 290 : 1010},${SU + 230} L1420,3000 H-2600 Z`} fill={p.suelo2} />
      <g stroke={tinte(p.suelo2, T, 0.25)} strokeWidth={12} strokeLinecap="round">{Array.from({length: 26}, (_, i) => { const x = -1500 + i * 86 + rnd(i) * 50, y = SU + 110 + rnd(i + 3) * 300; return x > MX - 20 ? null : <path key={i} d={`M${n1(x)},${n1(y)} l-12,-30 M${n1(x + 16)},${n1(y)} l6,-36 M${n1(x + 32)},${n1(y)} l14,-28`} />; })}</g>
      {casas.map(([x, c], i) => { const k = lim(caen * 1.5 - (casas.length - 1 - i) * 0 - (i === 0 ? 0 : i * 0.42)); return <CasaJ key={x} x={x - 120 * k} y={SU - 70 * Math.sin(k * Math.PI * 0.8)} e={0.8} g={-34 * k} c={modo === 'noche' ? tinte(c, '#101C45', 0.3) : c} p={modo === 'noche' ? '#8A849C' : '#E4CBA6'} luz={luces} />; })}
      {pasa > 0 && <g>
        <Dib o={9} q={[{d: `M${MX + 90},${TOPE - 96 * pasa} Q${MX + 20},${TOPE - 88 * pasa} ${MX - 40},${TOPE - 10} Q${MX - 150},${TOPE + 160} ${MX - 170},${SU} H${MX + 4} V${TOPE} H${MX + 90} Z`, c: p.ola[0]}, {d: `M${MX - 60},${SU - 120 * pasa} Q${mez(MX, lengua, 0.6)},${n1(SU - 96 * pasa)} ${n1(lengua)},${SU} H${MX} Z`, c: p.ola[0]}]} />
        <g stroke={p.ola[2]} strokeWidth={11} fill="none" strokeLinecap="round" strokeDasharray="90 40" strokeDashoffset={n1(-f * 22)}><path d={`M${MX + 60},${TOPE - 60 * pasa} Q${MX - 90},${TOPE + 40} ${MX - 120},${SU - 30}`} /><path d={`M${MX + 20},${TOPE - 30 * pasa} Q${MX - 46},${TOPE + 90} ${MX - 62},${SU - 30}`} /></g>
        <Dib o={8} q={[...Array.from({length: 8}, (_, i) => ({d: circ(MX - 220 + i * 28 + Math.sin(f * 0.6 + i) * 10, SU - 40 - Math.abs(Math.sin(f * 0.4 + i * 1.3)) * 44, 28 + rnd(i) * 24), c: '#fff'})), ...Array.from({length: 5}, (_, i) => ({d: circ(lengua + i * 30 + Math.sin(f * 0.3 + i) * 5, SU - 14 - i * 6, 20 + rnd(i + 3) * 12), c: '#fff'}))]} /></g>}
      {muro && <g><Dib o={9} q={[{d: `M${MX - 34},${SU + 60} L${MX},${SU - 150} V${TOPE} H${MX + 90} V${SU - 150} L${MX + 150},${SU + 60} Z`, c: HORM}, {d: `M${MX - 26},${TOPE} V${TOPE - 76} H${MX + 116} V${TOPE} Z`, c: '#E4E8F0'}]} /><rect x={MX + 4} y={TOPE - 54} width={36} height={30} fill="#7CCBF2" stroke={T} strokeWidth={5} /><rect x={MX + 56} y={TOPE - 54} width={36} height={30} fill="#7CCBF2" stroke={T} strokeWidth={5} /><path d={`M${MX + 6},${TOPE + 110} H${MX + 84} M${MX + 6},${TOPE + 220} H${MX + 84} M${MX + 6},${TOPE + 330} H${MX + 84}`} stroke={HORM2} strokeWidth={7} /></g>}
      {regla > 0 && <g><path d={`M-600,${TOPE + 15} H${n1(mez(-600, 1500, regla))}`} stroke={T} strokeWidth={17} strokeDasharray="30 22" /><path d={`M-600,${TOPE + 15} H${n1(mez(-600, 1500, regla))}`} stroke="#fff" strokeWidth={8} strokeDasharray="30 22" /></g>}
      {encima}
    </g>
  );
};
