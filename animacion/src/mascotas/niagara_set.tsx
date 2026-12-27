// Short 27: el niño que cayó por el Niágara (9-jul-1960). El decorado: el borde de la catarata abierto en corte, siempre el mismo.
// El río corre hacia la derecha; a la derecha está el vacío. El niño es siempre lo naranja. Una idea por imagen, colores planos y contorno de tinta.
import React from 'react';
import {Abierta, Cabeza, Dib, Mano, Nube, P2, T, circ, lin} from './piloto_planos';
import {Gesto, dobla} from './hielo_set';
import {mez, n1, rnd, tinte} from './pintura';

export const NAR = '#FF7A2F';
export type Quien = {camisa: string; pantalon: string; piel: string; pelo: string; estilo: 'corto' | 'melena' | 'rizo'; sombrero?: boolean; /** pantalón largo y bota oscura (por defecto, corto y deportiva roja) */ largo?: boolean; /** manga larga */ manga?: boolean; zapato?: string; /** cabeza y torso */ cab?: number; h?: number; w?: number};
export const NINO: Quien = {camisa: '#FFFFFF', pantalon: '#3457B2', piel: '#F6CBA4', pelo: '#8A4B22', estilo: 'corto', cab: 1.16, h: 112, w: 58};
export const HERMANA: Quien = {camisa: '#E8579A', pantalon: '#39415F', piel: '#F6CBA4', pelo: '#8A4B22', estilo: 'melena', cab: 1, h: 140, w: 58};
export const HOMBRE: Quien = {camisa: '#2FA36B', pantalon: '#39415F', piel: '#D99C6E', pelo: '#33232A', estilo: 'corto', sombrero: true, cab: 1, h: 152, w: 68};

export const Sombrero: React.FC<{c?: string; banda?: string}> = ({c = '#F2D38B', banda = '#E2483D'}) => (
  <g><Dib o={7} q={[{d: 'M-54,-46 Q-52,-112 4,-114 Q60,-112 62,-42 Z', c}, {d: 'M-108,-34 Q-60,-66 0,-62 Q66,-62 104,-26 Q60,-22 2,-34 Q-56,-42 -108,-34 Z', c}]} /><path d="M-54,-60 Q2,-78 62,-56" stroke={banda} strokeWidth={15} fill="none" /></g>
);
export const Gorra: React.FC<{c?: string}> = ({c = '#FFFFFF'}) => (
  <g><Dib o={7} q={[{d: 'M-62,-40 Q-78,-100 4,-104 Q82,-100 68,-34 Q0,-58 -62,-40 Z', c}, {d: 'M-88,-26 Q-58,-52 4,-50 L-4,-36 Q-50,-36 -88,-26 Z', c: '#1B2040'}]} /></g>
);
/** chaleco salvavidas; origen = centro de los hombros */
export const Chaleco: React.FC<{h?: number; w?: number}> = ({h = 128, w = 76}) => (
  <g>
    <Dib q={[{d: `M${-w},-4 Q${n1(-w - 13)},${n1(h * 0.5)} ${-w + 2},${h} Q0,${h + 16} ${w - 2},${h} Q${n1(w + 13)},${n1(h * 0.5)} ${w},-4 Q${n1(w * 0.72)},-34 ${n1(w * 0.36)},-26 L0,34 L${n1(-w * 0.36)},-26 Q${n1(-w * 0.72)},-34 ${-w},-4 Z`, c: NAR}]} />
    <path d={`M0,34 V${h + 6}`} stroke={T} strokeWidth={7} />
    <path d={`M${n1(-w * 0.62)},2 V${h - 4} M${n1(w * 0.62)},2 V${h - 4}`} stroke="#C9511A" strokeWidth={7} strokeLinecap="round" />
    {[0.5, 0.82].map((k) => <g key={k}><path d={`M${-w - 6},${n1(h * k)} Q0,${n1(h * k + 15)} ${w + 6},${n1(h * k)}`} stroke="#FFF3DC" strokeWidth={14} fill="none" /><rect x={-15} y={n1(h * k - 4)} width={30} height={23} rx={5} fill="#FFD23C" stroke={T} strokeWidth={5} /></g>)}
  </g>
);
/** media figura (o entera, flotando): origen = centro de los hombros. Mira a la izquierda; `flip` = -1, a la derecha */
export type PropsCuerpo = {f: number; x: number; y: number; e?: number; g?: number; flip?: 1 | -1; q: Quien; gesto?: Gesto; manos?: [P2, P2]; abiertas?: boolean; chaleco?: boolean; piernas?: boolean; giro?: number; sinSombrero?: boolean; manta?: string; /** brazo que se dibuja aparte (0 = el del lado al que mira) */ sinBrazo?: 0 | 1; /** de pie: las piernas no flotan */ quietas?: boolean; /** lo que lleva sobre el torso (arnés, bandas) y en la cabeza (casco) */ pecho?: React.ReactNode; tocado?: React.ReactNode};
export const Medio: React.FC<PropsCuerpo> = ({f, x, y, e = 1, g = 0, flip = 1, q, gesto = {}, manos = [[-128, -70], [120, -84]], abiertas = false, chaleco, piernas, giro = 0, sinSombrero, manta, sinBrazo, quietas, pecho, tocado}) => {
  const w = q.w ?? 64, h = q.h ?? 150, cab = q.cab ?? 1, L = h * 0.56, p = (k: number) => (quietas ? 0 : Math.sin(f * 0.55 + k) * 30);
  const brazo = (i: 0 | 1) => { const a: P2 = [(i ? 1 : -1) * (w - 6), 14], b = manos[i], c = dobla(a, b, L, L, i ? 1 : -1); return {a, b, c}; };
  const mano = (i: 0 | 1) => { const {b, c} = brazo(i), ang = (Math.atan2(b[1] - c[1], b[0] - c[0]) * 180) / Math.PI; return abiertas ? <Abierta x={b[0]} y={b[1]} g={ang} piel={q.piel} /> : <Mano x={b[0]} y={b[1]} g={ang} piel={q.piel} e={0.9} />; };
  const lados = [0, 1].filter((i) => i !== sinBrazo), brazos = lados.map((i) => { const {a, b, c} = brazo(i as 0 | 1), m: P2 = [mez(a[0], c[0], 0.86), mez(a[1], c[1], 0.86)]; return <g key={i}><Dib q={[{d: lin(a, c, b), c: q.piel, w: 34}, {d: q.manga ? lin(a, c, [mez(c[0], b[0], 0.72), mez(c[1], b[1], 0.72)]) : lin(a, m), c: tinte(q.camisa, '#1B2040', i ? 0 : 0.14), w: q.manga ? 42 : 46}]} /></g>; });
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${n1(flip * e * 1000)}e-3 ${e})`}>
      {piernas && [1, 0].map((i) => { const sx = i ? 24 : -24, r: P2 = [sx * 1.3 + p(i * 3) * 0.4, h + 78], t: P2 = [sx * 1.2 + p(i * 3) * 1.1, h + 150]; return <Dib key={i} q={[{d: lin([sx, h - 10], r, t), c: q.piel, w: 36}, {d: q.largo ? lin([sx, h - 14], r, [mez(r[0], t[0], 0.72), mez(r[1], t[1], 0.72)]) : lin([sx, h - 14], [mez(sx, r[0], 0.8), mez(h - 14, r[1], 0.8)]), c: tinte(q.pantalon, '#1B2040', i ? 0.25 : 0), w: 52}, {d: `M${n1(t[0] - 40)},${n1(t[1] + 22)} Q${n1(t[0] - 38)},${n1(t[1] - 6)} ${n1(t[0] - 16)},${n1(t[1] - 10)} H${n1(t[0] + 18)} V${n1(t[1] + 24)} Z`, c: q.zapato ?? (q.largo ? '#5A3A4A' : '#E2483D')}]} />; })}
      {!manta && brazos}
      <Dib q={[{d: `M${-w},4 Q0,-30 ${w},4 L${w - 8},${h} Q0,${h + 12} ${-w + 8},${h} Z`, c: q.camisa}]} />
      {!manta && lados.map((i) => { const {a, c} = brazo(i as 0 | 1), m: P2 = [mez(a[0], c[0], 0.3), mez(a[1], c[1], 0.3)]; return <path key={i} d={lin([a[0] * 0.8, a[1] + 4], m)} stroke={tinte(q.camisa, '#1B2040', i ? 0 : 0.14)} strokeWidth={44} strokeLinecap="round" />; })}
      {pecho}
      {chaleco && <Chaleco h={h * (q === NINO ? 1.16 : 0.92)} w={q === NINO ? w + 18 : w + 10} />}
      {chaleco && <Dib q={[{d: 'M-60,-6 Q-66,-46 -34,-44 L-14,2 Z', c: NAR}, {d: 'M60,-6 Q66,-46 34,-44 L14,2 Z', c: NAR}]} />}
      {/* arropado de pie: los hombros, el cuello del chaleco a la vista y los pies asomando por debajo */}
      {manta && <g><Dib q={[-1, 1].map((k) => ({d: `M${k * 46 - 34},${h + 150} Q${k * 46 - 34},${h + 118} ${k * 46 - 6},${h + 116} H${k * 46 + 24} V${h + 152} Z`, c: '#E2483D'}))} />
        <Dib q={[{d: `M${-w - 52},${h + 122} Q${-w - 62},30 -54,-20 L0,62 L56,-20 Q${w + 64},30 ${w + 54},${h + 122} Q0,${h + 146} ${-w - 52},${h + 122} Z`, c: manta}]} /><path d={`M0,62 Q-14,${h * 0.8} 8,${h + 126}`} stroke={T} strokeWidth={8} fill="none" /><path d={`M${-w - 48},${h + 84} Q0,${h + 110} ${w + 50},${h + 84}`} stroke="#FFF3DC" strokeWidth={15} fill="none" />
        <Mano x={-6} y={78} g={-100} piel={q.piel} e={0.9} /></g>}
      <g transform={`translate(-2 ${n1(-64 * cab - 14)}) rotate(${n1(giro + Math.sin(f * 0.5) * 1.5)}) scale(${cab})`}><Cabeza x={0} y={0} piel={q.piel} pelo={q.pelo} estilo={q.estilo} ojos={gesto.ojos ?? 'susto'} boca={gesto.boca ?? 'grito'} mira={gesto.mira} suda={gesto.suda} cierre={gesto.cierre} f={f} />{q.sombrero && !sinSombrero && <Sombrero />}{tocado}</g>
      {!manta && lados.map((i) => <g key={i}>{mano(i as 0 | 1)}</g>)}
    </g>
  );
};

// ------------------------------------------------------------------ agua
/** mata de espuma con un contorno común */
export const Espuma: React.FC<{x: number; y: number; f: number; n?: number; ancho?: number; r?: number; alto?: number; o?: number; semilla?: number}> = ({x, y, f, n = 7, ancho = 200, r = 30, alto = 20, o = 7, semilla = 0}) => (
  <Dib o={o} q={Array.from({length: n}, (_, i) => ({d: circ(x + (n > 1 ? (i / (n - 1) - 0.5) * ancho : 0), y - Math.abs(Math.sin(f * 0.32 + i * 1.7 + semilla)) * alto, r * (0.62 + rnd(i + semilla) * 0.6)), c: '#FFFFFF'}))} />
);
/** niebla: bolas claras sin contorno que suben */
export const Niebla: React.FC<{x: number; y: number; f: number; ancho?: number; alto?: number; n?: number; r?: number; o?: number; c?: string}> = ({x, y, f, ancho = 500, alto = 500, n = 12, r = 110, o = 0.75, c = '#EAF8FF'}) => (
  <g>{Array.from({length: n}, (_, i) => { const u = (rnd(i + 3) + f * 0.012 * (0.7 + rnd(i))) % 1; return <circle key={i} cx={n1(x + (rnd(i * 2 + 1) - 0.5) * ancho * (0.6 + u * 0.7) + Math.sin(f * 0.05 + i) * 16)} cy={n1(y - u * alto)} r={n1(r * (0.55 + 0.75 * u))} fill={c} opacity={o * Math.sin(u * Math.PI) } />; })}</g>
);
/** capa de oleaje hasta abajo, con cresta blanca */
export const Ola: React.FC<{f: number; y: number; c: string; amp?: number; largo?: number; vel?: number; fase?: number; linea?: number; x0?: number; x1?: number}> = ({f, y, c, amp = 16, largo = 260, vel = 5, fase = 0, linea = 9, x0 = -1600, x1 = 2900}) => {
  const p = Array.from({length: Math.round((x1 - x0) / 45) + 1}, (_, i) => { const x = x0 + i * 45, w = ((x - f * vel) / largo) * Math.PI * 2 + fase; return `${n1(x)},${n1(y + Math.sin(w) * amp + Math.sin(w * 2.3 + 1) * amp * 0.35)}`; });
  return <g><Dib o={8} q={[{d: `M${p.join(' L')} V3600 H${x0} Z`, c}]} /><path d={`M${p.join(' L')}`} transform="translate(0 16)" stroke="#FFFFFF" strokeWidth={linea} fill="none" strokeLinecap="round" strokeDasharray="120 70 50 90" strokeDashoffset={n1(f * vel * 0.4)} opacity={0.9} /></g>;
};
export const Gotas: React.FC<{x: number; y: number; f: number; n?: number; v?: number; dir?: number; semilla?: number}> = ({x, y, f, n = 14, v = 1, dir = 0, semilla = 0}) => f < 0 || f > 24 ? null : (
  <g>{Array.from({length: n}, (_, i) => { const a = -Math.PI * (0.16 + 0.68 * rnd(i + 11 + semilla)) + dir, w = (18 + rnd(i + 4 + semilla) * 20) * v, r = 9 + rnd(i + 7) * 14; return <Dib key={i} o={6} q={[{d: circ(x + Math.cos(a) * w * f, y + Math.sin(a) * w * f + 1.3 * f * f, r), c: i % 2 ? '#7CCBF2' : '#FFFFFF'}]} />; })}</g>
);

// ------------------------------------------------------------------ cielo y orillas
export const CieloV: React.FC<{id: string; tarde?: number; nubes?: [number, number, number][]}> = ({id, tarde = 0, nubes = []}) => (
  <g><defs><linearGradient id={`${id}-c`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1250"><stop offset="0" stopColor={tinte('#38A5E8', '#4A4F9E', tarde)} /><stop offset="1" stopColor={tinte('#C4ECFA', '#F6B08E', tarde)} /></linearGradient></defs><rect x={-2600} y={-1800} width={7000} height={5600} fill={`url(#${id}-c)`} />{nubes.map(([x, y, e], i) => <Nube key={i} x={x} y={y} e={e} />)}</g>
);
/** arboleda recortada */
export const Arboles: React.FC<{y: number; x0: number; x1: number; e?: number; c?: string}> = ({y, x0, x1, e = 1, c = '#3E9B5E'}) => { const n = Math.round((x1 - x0) / (120 * e)); return (
  <Dib o={8} q={[{d: `M${x0},${y - 20 * e} H${x1} V${y + 60} H${x0} Z`, c}, ...Array.from({length: n + 1}, (_, i) => ({d: circ(x0 + i * 120 * e, y - (34 + rnd(i + 2) * 44) * e, (58 + rnd(i) * 26) * e), c}))]} />
); };
export const Barandilla: React.FC<{x0: number; x1: number; y: number; alto?: number}> = ({x0, x1, y, alto = 150}) => (
  <Dib o={6} q={[...Array.from({length: Math.floor((x1 - x0) / 130) + 1}, (_, i) => ({d: lin([x0 + i * 130, y], [x0 + i * 130, y - alto]), c: '#7E8CAE', w: 15})), {d: lin([x0 - 10, y - alto], [x1 + 10, y - alto]), c: '#9AA7C6', w: 17}, {d: lin([x0 - 10, y - alto * 0.5], [x1 + 10, y - alto * 0.5]), c: '#9AA7C6', w: 12}]} />
);

// ------------------------------------------------------------------ el borde, en corte
const FONDO = 300;
/** curva del borde: d = profundidad (0 superficie, 300 lecho) */
const curva = (d: number): [P2, P2, P2, P2] => [[440 - d * 0.2, 900 + d], [660 - d * 0.35, 900 + d], [850 - d * 0.78, 1010 + d * 0.75], [862 - d * 0.78, 1520]];
/** punto de la superficie en el borde (t 0-1) y su inclinación en grados; t < 0 = río arriba */
export const enBorde = (t: number, d = 0): {x: number; y: number; g: number} => {
  if (t <= 0) return {x: 440 + t * 660, y: 900 + d, g: 0};
  const [a, b, c, e] = curva(d), u = 1 - t, p = (k: 0 | 1) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * e[k], v = (k: 0 | 1) => 3 * u * u * (b[k] - a[k]) + 6 * u * t * (c[k] - b[k]) + 3 * t * t * (e[k] - c[k]);
  return {x: p(0), y: p(1), g: (Math.atan2(v(1), v(0)) * 180) / Math.PI};
};
const hilo = (d: number, base: number, inv = false) => { const [a, b, c, e] = curva(d); return inv ? `L${n1(e[0] + 8)},${base} L${n1(e[0])},${n1(e[1])} C${n1(c[0])},${n1(c[1])} ${n1(b[0])},${n1(b[1])} ${n1(a[0])},${n1(a[1])} L-2600,${n1(900 + d)}` : `M-2600,${n1(900 + d)} L${n1(a[0])},${n1(a[1])} C${n1(b[0])},${n1(b[1])} ${n1(c[0])},${n1(c[1])} ${n1(e[0])},${n1(e[1])} L${n1(e[0] + 8)},${base}`; };
export const BarcoMini: React.FC<{x: number; y: number; e: number}> = ({x, y, e}) => (
  <g transform={`translate(${x} ${y}) scale(${e})`}><Dib o={10} q={[{d: 'M-300,-60 Q-250,20 -210,40 H230 Q256,-10 250,-60 Z', c: '#2B4C9B'}, {d: 'M-120,-170 H200 V-60 H-120 Z', c: '#FFFFFF'}]} /><path d="M-90,-116 H170" stroke="#7CCBF2" strokeWidth={44} strokeDasharray="60 26" /></g>
);
export type PropsCatarata = {f: number; id: string; vel?: number; base?: number; orilla?: boolean; tarde?: number; detras?: React.ReactNode; dentro?: React.ReactNode; encima?: React.ReactNode; rapidos?: number; barco?: boolean; nubes?: [number, number, number][]; quieta?: number};
export const Catarata: React.FC<PropsCatarata> = ({f, id, vel = 24, base = 3400, orilla, tarde = 0, detras, dentro, encima, rapidos = 0, barco = true, nubes = [[960, 520, 0.7], [210, 360, 0.9]]}) => (
  <g>
    <CieloV id={id} tarde={tarde} nubes={nubes} />
    <defs>
      <linearGradient id={`${id}-a`} gradientUnits="userSpaceOnUse" x1="0" y1="900" x2="0" y2="1240"><stop offset="0" stopColor={tinte('#3DB4E8', '#4E86C6', tarde)} /><stop offset="1" stopColor={tinte('#1B6DB4', '#2C4C94', tarde)} /></linearGradient>
      <linearGradient id={`${id}-s`} gradientUnits="userSpaceOnUse" x1="520" y1="0" x2="760" y2="0"><stop offset="0" stopColor="#8FD9F6" stopOpacity={0} /><stop offset="1" stopColor={tinte('#8FD9F6', '#A9B7E4', tarde)} /></linearGradient>
      <linearGradient id={`${id}-l`} gradientUnits="userSpaceOnUse" x1="0" y1="1260" x2="0" y2="1900"><stop offset="0" stopColor="#5CBFD2" /><stop offset="1" stopColor="#1F7FA8" /></linearGradient>
    </defs>
    {/* el otro lado, muy abajo y muy lejos */}
    <Dib o={7} q={[{d: 'M560,1066 L1000,1052 L1500,1062 L2700,1046 V1300 H560 Z', c: '#A48FA0'}]} /><path d="M560,1130 H2700 M560,1196 H2700" stroke="#8C7689" strokeWidth={11} strokeDasharray="220 60" /><Dib o={7} q={[{d: 'M560,1050 Q900,1022 1240,1042 T2000,1034 T2700,1040 V1084 H560 Z', c: '#5DB374'}]} />
    <Dib o={7} q={[{d: 'M560,1262 H2700 V3600 H560 Z', c: `url(#${id}-l)`}]} /><g stroke="#C9F1F8" strokeWidth={6} strokeLinecap="round">{Array.from({length: 14}, (_, i) => <path key={i} d={`M${n1(880 + ((rnd(i) * 700 + f * 1.2) % 700))},${n1(1300 + i * 44)} h${n1(30 + rnd(i + 5) * 60)}`} />)}</g>
    {barco && <BarcoMini x={990} y={1322} e={0.2} />}
    {/* orilla */}
    {orilla ? <g><Arboles y={700} x0={-2500} x1={330} e={1.25} c="#358C57" /><Dib o={9} q={[{d: 'M-2600,846 H452 Q486,850 492,890 V960 H-2600 Z', c: '#8F7C86'}, {d: 'M-2600,820 Q-1000,806 440,822 Q486,826 484,850 H-2600 Z', c: '#6CC47E'}]} /></g>
      : <g><Arboles y={880} x0={-2500} x1={300} e={0.62} c="#58AE78" /></g>}
    {detras}
    {/* roca en corte y agua */}
    <Dib o={10} q={[{d: `${hilo(FONDO, base)} H-2600 Z`, c: tinte('#7A5F74', '#51466F', tarde)}]} />
    <g stroke={tinte('#5F4860', '#3F3760', tarde)} strokeWidth={13} strokeLinecap="round">{Array.from({length: 26}, (_, i) => { const y = 1290 + Math.floor(i / 5) * 118, x = -900 + (i % 5) * 320 + (Math.floor(i / 5) % 2) * 130; return x + 190 < 590 ? <path key={i} d={`M${x},${y} h${n1(120 + rnd(i) * 80)}`} /> : null; })}</g>
    <Dib o={9} q={[{d: `${hilo(0, base)} ${hilo(FONDO, base, true)} Z`, c: `url(#${id}-a)`}]} />
    <path d={`${hilo(4, base)} ${hilo(FONDO - 4, base, true)} Z`} fill={`url(#${id}-s)`} />
    {/* hilos de agua: corren río abajo y caen */}
    <g fill="none" strokeLinecap="round" stroke="#FFFFFF">{[44, 88, 132, 176, 220, 264].map((d, i) => <path key={d} d={hilo(d, base)} strokeWidth={i % 2 ? 8 : 12} opacity={0.85 - i * 0.07} strokeDasharray={['90 130', '50 170', '120 190', '60 150', '100 210', '70 180'][i]} strokeDashoffset={n1(-f * vel * (1 - i * 0.05) - i * 77)} />)}</g>
    {dentro}
    {/* agua por delante de quien nada, y la superficie */}
    <path d={`${hilo(10, base)} ${hilo(FONDO, base, true)} Z`} fill="#8FE3FF" opacity={0.2} />
    <path d={hilo(9, base)} fill="none" stroke="#FFFFFF" strokeWidth={13} strokeLinecap="round" strokeDasharray="170 46 60 40" strokeDashoffset={n1(-f * vel)} />
    {rapidos > 0 && Array.from({length: 9}, (_, i) => { const x = -1500 + i * 235 + rnd(i) * 60; return x > 430 ? null : <Espuma key={i} x={x} y={908} f={f} n={5} ancho={130 * rapidos} r={26 * rapidos} alto={26} semilla={i * 4} />; })}
    {encima}
  </g>
);

// ------------------------------------------------------------------ la barca
/** barca de aluminio, proa a la derecha. Origen = centro, a la altura del agua */
export const Barca: React.FC<{f: number; x: number; y: number; g?: number; e?: number; motor?: boolean; helice?: number; children?: React.ReactNode; remos?: React.ReactNode}> = ({x, y, g = 0, e = 1, motor = true, children, remos}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`}>
    <Dib q={[{d: 'M-352,-70 Q0,-108 430,-122 L380,-50 H-340 Z', c: '#6F7B9C'}]} />
    {motor && <g><Dib o={7} q={[{d: 'M-398,-30 V96', c: '#4B567A', w: 24}, {d: 'M-440,-190 H-366 Q-350,-190 -350,-168 V-96 H-448 V-176 Q-448,-190 -440,-190 Z', c: '#E2483D'}, {d: lin([-360, -140], [-286, -166]), c: '#4B567A', w: 14}]} /><path d="M-436,-140 H-364" stroke="#FFFFFF" strokeWidth={11} /></g>}
    {children}
    <Dib o={9} q={[{d: 'M-362,-74 Q30,-58 350,-84 Q402,-90 436,-124 Q428,0 300,66 H-300 Q-352,60 -362,-74 Z', c: '#CBD5E8'}]} />
    <path d="M-350,-30 Q40,-14 372,-52" stroke="#8E9AB8" strokeWidth={10} fill="none" /><path d="M-330,24 Q0,36 330,14" stroke="#E2483D" strokeWidth={18} fill="none" strokeLinecap="round" />
    {remos}
  </g>
);
export {Dib, circ, lin, T};
