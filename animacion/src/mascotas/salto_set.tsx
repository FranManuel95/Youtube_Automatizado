// Short 29: el artillero que saltó sin paracaídas (24-mar-1944). El decorado: la cola del avión abierta en corte, siempre la misma.
// El avión vuela hacia la izquierda; a la derecha está el vacío. El fuego llega siempre por la izquierda. Él es siempre lo amarillo.
// Nada de insignias ni marcas. Personas genéricas. Una idea por imagen, colores planos y contorno de tinta.
import React from 'react';
import {Abierta, Boca, Cabeza, Dib, Mano, Ojos, P2, T, circ, lin} from './piloto_planos';
import {dobla} from './hielo_set';
import {mez, n1, rnd, tinte} from './pintura';

export const AMA = '#FFD23C', NOCHE = '#2A3590';
// ------------------------------------------------------------------ personas
export type Q = {traje: string; bota: string; piel: string; pelo: string; tocado: 'casco' | 'gorra' | 'nada'; largo?: boolean};
export const EL: Q = {traje: AMA, bota: '#7A4238', piel: '#F6CBA4', pelo: '#8A4B22', tocado: 'casco'};
export const SOLD: Q = {traje: '#7D8F9E', bota: '#39415F', piel: '#F2BE96', pelo: '#C9883A', tocado: 'gorra', largo: true};
export const SOLD2: Q = {traje: '#8E9A84', bota: '#39415F', piel: '#D99C6E', pelo: '#33232A', tocado: 'gorra', largo: true};
/** hombros, cadera, manos y pies en coordenadas propias; mira a la izquierda. `codo`/`rod`: hacia qué lado dobla cada uno */
export type Pose = {sh: P2; hip: P2; manos: [P2, P2]; pies: [P2, P2]; codo?: [1 | -1, 1 | -1]; rod?: [1 | -1, 1 | -1]; giro?: number; bota?: [number, number]; /** separación de los hombros, para verlo de frente */ ancho?: number};
export type Gesto = {ojos?: Ojos; boca?: Boca; mira?: P2; suda?: boolean};
export const Casco: React.FC<{vacio?: boolean}> = ({vacio}) => (
  <g>{vacio && <Dib o={7} q={[{d: 'M-54,-34 Q-44,64 40,70 L40,-40 Z', c: '#4A2638'}]} />}<Dib o={7} q={[{d: 'M-60,-30 Q-64,-94 6,-94 Q82,-88 80,12 Q78,66 44,78 Q18,66 26,22 Q28,-18 8,-32 Q-24,-42 -60,-30 Z', c: '#A4552F'}]} /><circle cx={54} cy={16} r={21} fill="#5A2F2A" stroke={T} strokeWidth={7} />
    <path d="M-58,-52 Q0,-74 74,-34" stroke="#5A2F2A" strokeWidth={15} fill="none" />{[-30, 16].map((x) => <ellipse key={x} cx={x} cy={-63} rx={23} ry={16} fill="#A8EEFF" stroke={T} strokeWidth={7} />)}</g>
);
export const GorraS: React.FC<{c: string}> = ({c}) => (
  <g><Dib o={7} q={[{d: 'M-66,-36 Q-80,-104 4,-108 Q86,-104 74,-28 Q0,-56 -66,-36 Z', c}, {d: 'M-94,-20 Q-62,-50 4,-48 L-2,-32 Q-54,-32 -94,-20 Z', c: '#39415F'}]} /></g>
);
export const Cuerpo: React.FC<{f: number; x: number; y: number; e?: number; g?: number; flip?: 1 | -1; q?: Q; p: Pose; gesto?: Gesto; abiertas?: boolean; nieve?: boolean; luz?: string; parte?: 'atras' | 'delante'}> = ({f, x, y, e = 1, g = 0, flip = 1, q = EL, p, gesto = {}, abiertas, nieve, luz, parte}) => {
  const {sh, hip, manos, pies} = p, co = p.codo ?? [-1, -1], ro = p.rod ?? [1, 1], os = (c: string, k = 0.24) => tinte(c, T, k), dx = sh[0] - hip[0], dy = sh[1] - hip[1], h = Math.hypot(dx, dy) || 1, cab: P2 = [sh[0] + (dx / h) * 96 - 6, sh[1] + (dy / h) * 96];
  const traje = luz ? tinte(q.traje, luz, 0.25) : q.traje, piel = luz ? tinte(q.piel, luz, 0.22) : q.piel;
  const pierna = (i: 0 | 1) => { const a: P2 = [hip[0] + (i ? 16 : -10), hip[1]], k = dobla(a, pies[i], 100, 100, ro[i]), c = i ? os(traje) : traje, w = p.bota?.[i] ?? 0; return (
    <g key={i}><Dib q={[{d: lin(a, k, pies[i]), c, w: 58}]} /><g transform={`translate(${n1(pies[i][0])} ${n1(pies[i][1])}) rotate(${n1(w)})`}><Dib q={[{d: 'M30,-34 L32,24 H-52 Q-56,-8 -18,-16 L-26,-36 Z', c: i ? os(q.bota, 0.3) : q.bota}]} /></g></g>); };
  const brazo = (i: 0 | 1) => { const a: P2 = [sh[0] + (i ? 14 : -8) + (p.ancho ?? 0) * (i ? 1 : -1), sh[1] + 16], k = dobla(a, manos[i], 94, 94, co[i]), c = i ? os(traje) : traje, ang = (Math.atan2(manos[i][1] - k[1], manos[i][0] - k[0]) * 180) / Math.PI; return (
    <g key={i}><Dib q={[{d: lin(a, k, manos[i]), c, w: 46}]} />{abiertas ? <Abierta x={manos[i][0]} y={manos[i][1]} g={ang} piel={piel} /> : <Mano x={manos[i][0]} y={manos[i][1]} g={ang} piel={piel} e={1.02} />}</g>); };
  const ux = dx / h, uy = dy / h, en = (t: number, l: number): P2 => [mez(hip[0], sh[0], t) - uy * l, mez(hip[1], sh[1], t) + ux * l];
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${n1(flip * e * 1000)}e-3 ${e})`}>
      {parte !== 'delante' && <g>{brazo(1)}{pierna(1)}</g>}
      {parte !== 'atras' && <g>{!q.largo && pierna(0)}{q.largo && pierna(0)}
        <Dib q={[{d: lin(sh, hip), c: traje, w: 122}, ...(q.largo ? [{d: `M${n1(hip[0] - 62)},${n1(hip[1] - 20)} L${n1(hip[0] - 78)},${n1(hip[1] + 104)} H${n1(hip[0] + 78)} L${n1(hip[0] + 62)},${n1(hip[1] - 20)} Z`, c: traje}] : [])]} />
        <path d={lin(en(0.12, 58), en(0.12, -58))} stroke={os(q.bota, 0.1)} strokeWidth={20} /><path d={lin(en(0.18, 20), en(0.86, 20))} stroke={os(traje, 0.3)} strokeWidth={8} strokeLinecap="round" />
        <Dib o={7} q={[{d: lin(en(1.16, 40), en(1.16, -40)), c: q === EL ? '#FFF3DC' : os(traje, 0.15), w: 34}]} />
        <g transform={`translate(${n1(cab[0])} ${n1(cab[1])}) rotate(${n1((p.giro ?? 0) + Math.sin(f * 0.5) * 1.2)}) scale(1.08)`}><Cabeza x={0} y={0} piel={piel} pelo={q.pelo} estilo={q.tocado === 'nada' ? 'corto' : 'calvo'} ojos={gesto.ojos ?? 'susto'} boca={gesto.boca ?? 'dientes'} mira={gesto.mira} suda={gesto.suda} f={f} />{q.tocado === 'casco' && <Casco />}{q.tocado === 'gorra' && <GorraS c={q.traje} />}
          {nieve && <Dib o={6} q={[{d: 'M-56,-62 Q-40,-124 4,-108 Q40,-134 66,-86 Q80,-58 50,-62 Q20,-50 -8,-64 Q-34,-50 -56,-62 Z', c: '#FFFFFF'}, {d: circ(-52, 34, 13), c: '#FFFFFF'}, {d: circ(16, 44, 11), c: '#FFFFFF'}]} />}</g>
        {brazo(0)}</g>}
    </g>
  );
};

// ------------------------------------------------------------------ fuego
const CAPAS = [{c: '#F0382E', k: 0}, {c: '#FF7A1F', k: 0.3}, {c: '#FFC04A', k: 0.62}];
/** hoguera sobre una base horizontal */
export const Fuego: React.FC<{f: number; x: number; y: number; w: number; h: number; n?: number; s?: number; viento?: number}> = ({f, x, y, w, h, n = 5, s = 0, viento = 40}) => (
  <g>{CAPAS.map(({c, k}, j) => { const W = w * (1 - k * 0.7), H = h * (1 - k * 0.75), pts: string[] = [`M${n1(x - W / 2)},${y}`]; for (let i = 0; i < n; i++) { const a = x - W / 2 + (W * i) / n, b = a + W / n, m = (a + b) / 2, alt = H * (0.62 + 0.38 * Math.sin(((i + 0.5) / n) * Math.PI)) * (0.72 + 0.28 * Math.sin(f * 0.55 + i * 2.3 + s + j)); pts.push(`Q${n1(a - W / n * 0.25)},${n1(y - alt * 0.5)} ${n1(m + viento * (1 - k) + Math.sin(f * 0.4 + i + s) * 12)},${n1(y - alt)} Q${n1(b + W / n * 0.2)},${n1(y - alt * 0.45)} ${n1(b)},${n1(y - (i < n - 1 ? H * 0.22 : 0))}`); } const d = `${pts.join(' ')} Q${n1(x)},${n1(y + H * 0.16)} ${n1(x - W / 2)},${y} Z`; return j ? <path key={c} d={d} fill={c} /> : <Dib key={c} o={8} q={[{d, c}]} />; })}</g>
);
/** frente de llamas que avanza hacia la derecha por el pasillo, entre y0 e y1 */
export const Frente: React.FC<{f: number; x: number; y0?: number; y1?: number; otra?: number}> = ({f, x, y0 = 690, y1 = 1250, otra = 2}) => (
  <g>{CAPAS.map(({c}, j) => { const n = 6, X = x - j * 95, H = (y1 - y0) / n; let d = `M-3200,${y0} L${n1(X - 70)},${y0}`; for (let i = 0; i < n; i++) { const a = y0 + H * i, p = X + 30 + rnd(i * 3 + 1) * 120 + Math.sin(f * 0.6 + i * 1.9 + j) * 38; d += ` Q${n1(mez(X, p, 0.5))},${n1(a - 6)} ${n1(p)},${n1(a + H * 0.28 + Math.sin(f * 0.5 + i) * 10)} Q${n1(mez(X, p, 0.35))},${n1(a + H * 0.72)} ${n1(X - 74)},${n1(a + H)}`; } d += ` L-3200,${y1} Z`; return j ? <path key={c} d={d} fill={c} /> : <Dib key={c} o={9} q={[{d, c}]} />; })}{otra > 0 && <Frente f={f + 7} x={x - 520} y0={y0} y1={y1} otra={otra - 1} />}</g>
);
export const Pavesas: React.FC<{f: number; x: number; y: number; w?: number; h?: number; n?: number; v?: number}> = ({f, x, y, w = 500, h = 500, n = 12, v = 13}) => (
  <g>{Array.from({length: n}, (_, i) => { const u = (rnd(i + 4) + (f * v * (0.7 + rnd(i))) / 700) % 1; return <circle key={i} cx={n1(x + u * w)} cy={n1(y - rnd(i * 3) * h - u * 60 + Math.sin(f * 0.3 + i) * 14)} r={n1((5 + rnd(i + 8) * 8) * (1 - u * 0.6))} fill={i % 2 ? '#FFC04A' : '#FF7A1F'} />; })}</g>
);

// ------------------------------------------------------------------ cielo de noche: azul vivo, luna y nubes con luna
export const NubeN: React.FC<{x: number; y: number; e: number; c?: string}> = ({x, y, e, c = '#8D93EA'}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}><Dib o={7} q={[{d: 'M-150,40 Q-190,38 -182,2 Q-170,-32 -128,-24 Q-112,-78 -52,-66 Q-12,-112 46,-74 Q104,-84 118,-28 Q176,-34 180,8 Q184,40 148,40 Z', c}]} /><path d="M-118,-14 Q-96,-56 -50,-50 Q-8,-92 44,-58" stroke="#C9CCFF" strokeWidth={13} fill="none" strokeLinecap="round" /></g>
);
export const Noche: React.FC<{f: number; id: string; luna?: P2 | null; r?: number; nubes?: [number, number, number][]; vel?: number; a?: string; b?: string}> = ({f, id, luna = [850, 260], r = 96, nubes = [], vel = 20, a = '#2B44BE', b = '#93A0F4'}) => (
  <g><defs><linearGradient id={`${id}-n`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs><rect x={-100} y={-100} width={1280} height={2120} fill={`url(#${id}-n)`} />
    {Array.from({length: 16}, (_, i) => <circle key={i} cx={n1(rnd(i + 3) * 1080)} cy={n1(rnd(i * 5 + 2) * 1000)} r={n1(4 + rnd(i) * 4)} fill="#E9ECFF" />)}
    {luna && <g><circle cx={luna[0]} cy={luna[1]} r={r * 1.5} fill="#FFF6D0" opacity={0.16} /><Dib q={[{d: circ(luna[0], luna[1], r), c: '#FFF6D0'}]} /><circle cx={luna[0] - r * 0.3} cy={luna[1] - r * 0.2} r={r * 0.2} fill="#EBDDA6" /><circle cx={luna[0] + r * 0.34} cy={luna[1] + r * 0.32} r={r * 0.14} fill="#EBDDA6" /></g>}
    {nubes.map(([x, y, e], i) => <NubeN key={i} x={((x + 300 + f * vel * e) % 1700) - 310} y={y} e={e} />)}</g>
);
/** manto de nubes visto desde arriba, muy abajo */
export const Manto: React.FC<{f: number; y: number; v?: number; c?: string}> = ({f, y, v = 6, c = '#C3CBFF'}) => (
  <g><Dib o={7} q={[{d: `M-200,${y} H1300 V2100 H-200 Z`, c}, ...Array.from({length: 11}, (_, i) => ({d: circ(((i * 160 + f * v) % 1760) - 260, y + 6, 66 + rnd(i) * 46), c}))]} /><g stroke="#C9CCFF" strokeWidth={13} strokeLinecap="round" fill="none">{Array.from({length: 9}, (_, i) => <path key={i} d={`M${n1(((i * 220 + f * v) % 1760) - 260)},${n1(y + 70 + (i % 3) * 90)} q60,-34 120,0`} />)}</g></g>
);

// ------------------------------------------------------------------ el avión en corte (cola en x ≈ 470; suelo en y = 1240)
export const BOCA: P2 = [600, 1250]; // el borde donde pisa
export const Mochila: React.FC<{x: number; y: number; e?: number; f?: number; arde?: boolean; quemada?: boolean}> = ({x, y, e = 1, f = 0, arde, quemada}) => { const c = quemada ? '#4A3A44' : '#F4F0E2', d = quemada ? '#2C2430' : '#C9B98E'; return (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}>
    <Dib q={[{d: 'M-62,-92 Q-70,-140 -30,-140 M62,-92 Q70,-140 30,-140', c: '#8A5A44', w: 18}, {d: quemada ? 'M-96,-70 Q-90,-104 -52,-94 L-24,-72 L4,-98 Q60,-108 94,-76 L88,-20 L102,10 L92,72 Q50,104 12,84 L-18,98 L-50,82 Q-100,92 -98,56 L-84,10 Z' : 'M-98,-66 Q-98,-98 -62,-98 H62 Q98,-98 98,-66 V62 Q98,94 62,94 H-62 Q-98,94 -98,62 Z', c}]} />
    <path d="M-92,-20 H92 M0,-90 V88" stroke={d} strokeWidth={16} /><rect x={-24} y={-40} width={48} height={40} rx={8} fill={quemada ? '#6B5A50' : '#E2483D'} stroke={T} strokeWidth={8} />
    {quemada && <g><path d="M-60,40 q30,-26 58,4 M26,46 q20,-18 44,2 M-70,-50 l26,14" stroke="#1B1622" strokeWidth={12} fill="none" strokeLinecap="round" /><circle cx={-54} cy={62} r={13} fill="#FFF3DC" stroke={T} strokeWidth={6} /></g>}
    {arde && <g><Fuego f={f} x={-14} y={98} w={250} h={260} n={4} viento={26} /><Fuego f={f + 9} x={52} y={100} w={130} h={130} n={2} s={3} viento={14} /></g>}
  </g>); };
export const Helice: React.FC<{x: number; y: number; f: number; e?: number}> = ({x, y, f, e = 1}) => <g transform={`translate(${x} ${y}) scale(${e})`}><ellipse rx={26} ry={210} fill="#D9DEFF" opacity={0.45} /><path d={`M0,${n1(-200 * Math.cos(f * 1.9))} L0,${n1(200 * Math.cos(f * 1.9))}`} stroke={T} strokeWidth={22} strokeLinecap="round" /><circle r={30} fill="#E2483D" stroke={T} strokeWidth={9} /></g>;
const DENTRO = 'M-3000,706 L478,790 L520,1236 L-3000,1300 Z';
export const Cola: React.FC<{f: number; id: string; /** hasta dónde llega el fuego */ fuego?: number; entero?: boolean; corte?: number; dentro?: React.ReactNode; fuera?: React.ReactNode}> = ({f, id, fuego = -20, entero, corte = -1700, dentro, fuera}) => (
  <g>
    <defs><clipPath id={`${id}-in`}><path d={DENTRO.replace(/-3000/g, String(corte))} /></clipPath></defs>
    {/* deriva y plano de cola, por detrás */}
    <Dib o={12} q={[{d: 'M60,800 Q70,430 200,372 Q340,330 392,440 Q430,560 410,800 Z', c: '#E2483D'}, {d: 'M-140,800 L-20,700 H470 L440,800 Z', c: '#7C8CD8'}]} /><path d="M250,392 Q300,560 286,760" stroke={T} strokeWidth={9} fill="none" />
    {entero && <Dib o={14} q={[{d: 'M-2300,840 L-2100,330 L-1660,300 L-1500,840 Z', c: '#6A79C4'}]} />}
    {/* casco */}
    <Dib o={13} q={[{d: entero ? 'M-3560,1010 Q-3540,800 -3230,760 L-3080,640 Q-2960,590 -2780,640 L-2640,700 Q-1000,640 470,742 L522,790 L560,1240 L480,1296 Q-1400,1470 -3000,1420 Q-3520,1340 -3560,1010 Z' : 'M-3000,650 Q-1000,640 470,742 L522,790 L560,1240 L480,1296 Q-1400,1470 -3000,1420 Z', c: '#A9B8F0'}]} />
    <path d="M-3300,1330 Q-1400,1420 500,1262" stroke="#6A79C4" strokeWidth={36} fill="none" />
    {entero && <g><Dib o={10} q={[{d: 'M-3240,770 L-3080,650 Q-2960,600 -2780,650 L-2660,706 Z', c: '#A8EEFF'}, {d: 'M-3560,1010 Q-3552,900 -3440,830 L-3400,1160 Q-3540,1150 -3560,1010 Z', c: '#A8EEFF'}]} /><path d="M-3080,650 V716 M-2920,626 V712 M-2780,650 V708" stroke={T} strokeWidth={10} />{Array.from({length: 5}, (_, i) => <rect key={i} x={-2500 + i * 170} y={880} width={86} height={86} rx={40} fill="#2B4C86" stroke={T} strokeWidth={11} />)}</g>}
    {/* por dentro */}
    <g clipPath={`url(#${id}-in)`}><rect x={-3000} y={600} width={3600} height={800} fill="#7A3358" />
      {Array.from({length: 16}, (_, i) => <path key={i} d={`M${400 - i * 150},680 V1250`} stroke="#9A4A70" strokeWidth={24} />)}
      <path d="M-3000,1262 H600" stroke="#C98A4A" strokeWidth={70} /><path d="M-3000,1226 H600" stroke={T} strokeWidth={9} />
      {dentro}<Frente f={f} x={fuego} /><Pavesas f={f} x={fuego} y={1190} w={440} h={420} /></g>
    <path d={DENTRO.replace(/-3000/g, String(corte))} fill="none" stroke={T} strokeWidth={12} strokeLinejoin="round" />
    {/* la torreta, abierta: visera arriba y repisa abajo */}
    <Dib o={10} q={[{d: 'M462,742 Q560,716 646,790 L622,832 Q560,790 474,802 Z', c: '#A8EEFF'}, {d: 'M470,1238 H660 Q684,1240 668,1272 Q580,1330 474,1300 Z', c: '#7C8CD8'}]} /><path d="M548,740 L540,794" stroke={T} strokeWidth={9} />
    {entero && <g><Dib o={14} q={[{d: 'M-2360,1120 L-1500,1120 L-700,2120 Q-720,2190 -900,2180 Z', c: '#7C8CD8'}, {d: 'M-2560,1240 Q-2560,1160 -2460,1160 H-1960 Q-1900,1250 -1960,1340 H-2460 Q-2560,1340 -2560,1240 Z', c: '#A9B8F0'}, {d: 'M-2140,1720 Q-2140,1650 -2050,1650 H-1580 Q-1520,1730 -1580,1810 H-2050 Q-2140,1810 -2140,1720 Z', c: '#A9B8F0'}]} /><Helice x={-2580} y={1250} f={f} /><Helice x={-2160} y={1730} f={f + 3} /><Fuego f={f} x={-1700} y={1190} w={760} h={420} n={6} viento={260} /></g>}
    {fuera}
  </g>
);
/** él, encogido en el borde, agarrado a la visera y a la repisa. Mira al vacío (derecha); `miraFuego` lo vuelve hacia dentro */
export const EnBorde: React.FC<{f: number; gesto?: Gesto; miraFuego?: boolean; resbala?: number; suelta?: number; luz?: string}> = ({f, gesto = {}, miraFuego, resbala = 0, suelta = 0, luz}) => { const t = Math.sin(f * 1.7) * 2.5, fl = miraFuego ? 1 : -1;
  const m = (x: number, y: number): P2 => [(x - 560) * fl, y - 1240];
  return <Cuerpo f={f} x={560 + t * 0.4} y={1240 + t} flip={fl} luz={luz} gesto={gesto} p={miraFuego
    ? {sh: m(574, 1000), hip: m(548, 1130), manos: [m(486, 1010), m(634, 806)], pies: [m(620, 1226), m(536, 1224)], codo: [-1, 1], rod: [-1, 1], giro: -4}
    : {sh: m(668, 960), hip: m(604, 1100), manos: [m(560 - suelta * 20, 1130 + resbala * 10), m(560, 812 - suelta * 20)], pies: [m(690 + resbala * 40, 1226 + resbala * 62), m(566, 1224)], codo: [1, 1], rod: [1, 1], bota: [resbala * -30, 0], giro: -10}} />; };
/** él cayendo, de cara al suelo, brazos y piernas abiertos (cuerpo entero de frente) */
export const Cayendo: React.FC<{f: number; x: number; y: number; e?: number; g?: number; gesto?: Gesto}> = ({f, x, y, e = 1, g = 0, gesto = {ojos: 'susto', boca: 'grito'}}) => { const w = (k: number) => Math.sin(f * 0.9 + k) * 16; return (
  <Cuerpo f={f} x={x} y={y} e={e} g={g} abiertas gesto={gesto} p={{sh: [0, -60], hip: [0, 90], manos: [[-172, -150 + w(0)], [176, -146 + w(1)]], pies: [[-110, 236 + w(2)], [124, 230 + w(3)]], codo: [1, -1], rod: [1, -1], bota: [34, -120], ancho: 54}} />
); };

// ------------------------------------------------------------------ bosque y nieve
export const Pino: React.FC<{x: number; y: number; e: number; c?: string; sin?: number}> = ({x, y, e, c = '#2F9A86', sin = 9}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}><Dib q={[{d: 'M0,0 V-120', c: '#7A4A3A', w: 44}]} />{[0, 1, 2, 3].filter((i) => i !== sin).map((i) => { const W = 190 - i * 40, Y = -70 - i * 130; return <g key={i}><Dib q={[{d: `M${-W},${Y} Q${-W * 0.5},${Y + 26} 0,${Y + 10} Q${W * 0.5},${Y + 26} ${W},${Y} L0,${Y - 210} Z`, c: tinte(c, T, 0.16 - i * 0.05)}]} /><Dib o={5} q={[{d: `M${n1(-W * 0.52)},${Y - 98} L0,${Y - 208} L${n1(W * 0.52)},${Y - 98} Q${n1(W * 0.3)},${Y - 74} ${n1(W * 0.16)},${Y - 104} Q0,${Y - 70} ${n1(-W * 0.18)},${Y - 106} Q${n1(-W * 0.36)},${Y - 74} ${n1(-W * 0.52)},${Y - 98} Z`, c: '#FFFFFF'}]} /></g>; })}</g>
);
/** nieve en corte: superficie en y = 1000, grosor hasta 1370, tierra debajo. `hoyo` abre el hueco de la caída */
export const Nieve: React.FC<{hoyo?: boolean; children?: React.ReactNode; tapa?: React.ReactNode}> = ({hoyo, children, tapa}) => (
  <g><Dib o={9} q={[{d: 'M-1500,1340 H2600 V3000 H-1500 Z', c: '#7A4A5E'}]} /><path d="M-1500,1470 H2600" stroke="#5E3650" strokeWidth={13} strokeDasharray="90 70 40 120" /><path d="M-1500,1570 H2600" stroke="#5E3650" strokeWidth={13} strokeDasharray="50 160 110 90" />
    <Dib o={9} q={[{d: hoyo ? 'M-1500,1000 Q-300,960 120,994 Q180,996 196,1050 Q214,1262 300,1286 H800 Q880,1260 890,1050 Q904,996 970,992 Q1500,970 2600,1000 V1356 Q1500,1392 540,1360 Q-400,1330 -1500,1366 Z' : 'M-1500,1000 Q-300,960 540,990 Q1500,970 2600,1000 V1356 Q1500,1392 540,1360 Q-400,1330 -1500,1366 Z', c: '#F4F7FF'}]} />
    <g fill="#CBD5F6">{Array.from({length: 26}, (_, i) => { const x = -700 + i * 100 + rnd(i) * 50; return hoyo && x > 170 && x < 910 ? null : <circle key={i} cx={n1(x)} cy={n1(1070 + rnd(i + 5) * 220)} r={n1(9 + rnd(i + 2) * 9)} />; })}</g>{children}{tapa}</g>
);
/** él tumbado boca arriba en el hoyo, cabeza a la izquierda. `a`, `b`: cuánto levanta cada brazo; `c`: la pierna */
export const Tumbado: React.FC<{f: number; a?: number; b?: number; c?: number; gesto?: Gesto; nieve?: boolean}> = ({f, a = 0, b = 0, c = 0, gesto = {ojos: 'cerrados', boca: 'floja'}, nieve = true}) => (
  <Cuerpo f={f} x={540} y={1216} g={-90} flip={-1} abiertas nieve={nieve} gesto={gesto} p={{sh: [0, -70], hip: [0, 80], manos: [[mez(-20, -186, a), mez(76, -60, a)], [mez(26, -178, b), mez(96, 30, b)]], pies: [[mez(-14, -110, c), mez(268, 226, c)], [16, 270]], codo: [1, 1], rod: [1, 1]}} />
);
export const Copos: React.FC<{f: number; n?: number; vy?: number}> = ({f, n = 26, vy = 5}) => <g>{Array.from({length: n}, (_, i) => <circle key={i} cx={n1(rnd(i) * 1080 + Math.sin(f * 0.07 + i) * 26)} cy={n1((rnd(i + 9) * 2000 + f * vy * (0.6 + rnd(i + 2))) % 1960 - 20)} r={n1(5 + rnd(i + 4) * 8)} fill="#FFFFFF" opacity={0.9} />)}</g>;
export const Polvareda: React.FC<{x: number; y: number; f: number; e?: number; n?: number}> = ({x, y, f, e = 1, n = 14}) => f < 0 || f > 26 ? null : <Dib o={7} q={Array.from({length: n}, (_, i) => { const a = -Math.PI * (0.04 + (0.92 * i) / (n - 1)), w = (30 + rnd(i) * 26) * e, r = (34 + rnd(i + 3) * 44) * e * Math.max(0, 1 - f / 27); return {d: circ(x + Math.cos(a) * w * Math.sqrt(f) * 2.4, y + Math.sin(a) * w * Math.sqrt(f) * 2.6 + f * f * 0.5, r), c: '#FFFFFF'}; })} />;
/** el avión entero y pequeño, para los planos lejanos */
/** (x, y) = dónde queda él, en el borde de la cola */
export const AvionLejos: React.FC<{f: number; id: string; x: number; y: number; e: number; g?: number; humo?: number; fuera?: React.ReactNode}> = ({f, id, x, y, e, g = 0, humo = 1, fuera}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${g}) scale(${e}) translate(-600 -1040)`}><Cola f={f} id={id} entero fuego={-120} fuera={fuera} />
    {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={n1(720 + i * 330 + ((f * 34) % 330))} cy={n1(980 - i * 40 + Math.sin(f * 0.3 + i) * 30)} r={130 + i * 26} fill="#4A4596" opacity={(0.6 - i * 0.1) * humo} />)}</g>
);
