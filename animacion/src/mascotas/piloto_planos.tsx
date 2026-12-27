// Short 25: el piloto que quedó colgando fuera del avión (Birmingham-Málaga, 10-jun-1990). Planos por nombre para «pintados».
// Regla de estos dibujos: UNA idea por imagen. Colores planos, contorno limpio (como las mascotas) y el avión abierto en corte,
// siempre el mismo y mirando a la izquierda: el espectador sabe en todo momento quién está fuera, quién lo agarra y quién conduce.
// Personas genéricas, avión sin marca. Nada de sangre.
import React from 'react';
import {Pintado, PropsPlano, lim, mez, n1, rnd, tinte, tramo} from './pintura';

export const T = '#1B2040'; // tinta
export type P2 = [number, number];
type Pz = {d: string; c: string; w?: number};
/** piezas con un contorno común: primero toda la tinta y luego los colores. `w` = trazo grueso (brazos, piernas); sin `w` = forma rellena */
export const Dib: React.FC<{q: Pz[]; o?: number}> = ({q, o = 8}) => (
  <g strokeLinecap="round" strokeLinejoin="round">
    {q.map((k, i) => <path key={`t${i}`} d={k.d} fill={k.w ? 'none' : T} stroke={T} strokeWidth={(k.w ?? 0) + 2 * o} />)}
    {q.map((k, i) => <path key={`c${i}`} d={k.d} fill={k.w ? 'none' : k.c} stroke={k.w ? k.c : 'none'} strokeWidth={k.w ?? 0} />)}
  </g>
);
export const lin = (...p: P2[]) => `M${p.map(([x, y]) => `${n1(x)},${n1(y)}`).join(' L')}`;
export const cur = (a: P2, c: P2, b: P2) => `M${n1(a[0])},${n1(a[1])} Q${n1(c[0])},${n1(c[1])} ${n1(b[0])},${n1(b[1])}`;
export const circ = (x: number, y: number, r: number) => `M${n1(x - r)},${n1(y)} a${r},${r} 0 1 0 ${2 * r},0 a${r},${r} 0 1 0 ${-2 * r},0 Z`;

// ------------------------------------------------------------------ cabezas (miran a la izquierda, radio 64)
export type Ojos = 'susto' | 'fuerza' | 'cerrados' | 'calma' | 'feliz' | 'firme' | 'sueno'; export type Boca = 'dientes' | 'grito' | 'floja' | 'o' | 'sonrisa' | 'leve';
/** ojo con el párpado a medio bajar: k = 0 abierto, 1 cerrado */
const Parpado: React.FC<{q: number; k: number; piel: string; mira: P2}> = ({q, k, piel, mira}) => { const r = 19, l = -r + 2 * r * k, w = Math.sqrt(Math.max(1, r * r - l * l)); return (
  <g><circle cx={q} cy={-5} r={r} fill="#fff" stroke={T} strokeWidth={6} /><circle cx={q + mira[0]} cy={-5 + Math.max(mira[1], l * 0.55 + 3)} r={8} fill={T} />
    <path d={`M${n1(q - w)},${n1(-5 + l)} A${r},${r} 0 ${l > 0 ? 1 : 0} 1 ${n1(q + w)},${n1(-5 + l)} Z`} fill={tinte(piel, T, 0.14)} stroke={T} strokeWidth={6} strokeLinejoin="round" /></g>
); };
export const Cabeza: React.FC<{x: number; y: number; esc?: number; giro?: number; piel: string; pelo: string; estilo: 'corto' | 'melena' | 'viento' | 'calvo' | 'rizo'; ojos: Ojos; boca: Boca; f: number; cascos?: boolean; suda?: boolean; mira?: P2; /** con ojos «sueno»: cuánto han bajado los párpados (0-1) */ cierre?: number}> = (
  {x, y, esc = 1, giro = 0, piel, pelo, estilo, ojos, boca, f, cascos, suda, mira = [-5, 0], cierre = 0.5}) => {
  const v = (k: number) => Math.sin(f * 1.5 - k * 1.1) * 12;
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(giro)}) scale(${esc})`} strokeLinecap="round" strokeLinejoin="round">
      {estilo === 'melena' && <Dib q={[{d: 'M-20,-70 Q80,-90 82,0 Q88,70 60,92 Q30,86 24,40 Z', c: pelo}]} />}
      {estilo === 'viento' && <Dib q={[{d: `M-44,-50 Q-30,-78 -10,-84 L${n1(4 + v(0) * 0.5)},${n1(-150)} L22,-92 L${n1(44 + v(1) * 0.6)},-166 L46,-84 L${n1(86 + v(2) * 0.6)},-138 L70,-40 Q40,-66 -44,-50 Z`, c: pelo}]} />}
      <Dib q={[{d: circ(46, 6, 16), c: piel}, {d: circ(0, 0, 64), c: piel}]} />
      {estilo !== 'viento' && estilo !== 'calvo' && <Dib o={7} q={[{d: estilo === 'rizo' ? 'M-52,-34 Q-66,-78 -30,-84 Q-10,-108 18,-90 Q56,-96 62,-58 Q82,-34 60,-4 Q50,-34 30,-38 Q-8,-30 -52,-34 Z' : 'M-56,-30 Q-54,-82 4,-82 Q70,-80 68,2 Q56,-8 50,-34 Q0,-24 -56,-30 Z', c: pelo}]} />}
      {estilo === 'viento' && <path d="M-52,-34 Q-36,-58 6,-58 Q44,-56 58,-26" stroke={pelo} strokeWidth={22} fill="none" />}
      {[-38, 6].map((q, i) => (
        <g key={q}>
          {ojos === 'susto' && <g><circle cx={q} cy={-6} r={19} fill="#fff" stroke={T} strokeWidth={6} /><circle cx={q + mira[0]} cy={-6 + mira[1]} r={8} fill={T} /></g>}
          {ojos === 'fuerza' && <path d={i ? `M${q + 15},-19 L${q - 9},-6 L${q + 15},7` : `M${q - 13},-19 L${q + 9},-6 L${q - 13},7`} stroke={T} strokeWidth={8} fill="none" />}
          {(ojos === 'calma' || ojos === 'firme') && <g><circle cx={q} cy={-4} r={16} fill="#fff" stroke={T} strokeWidth={6} /><circle cx={q + mira[0]} cy={-4 + mira[1]} r={8} fill={T} /></g>}
          {ojos === 'sueno' && (cierre > 0.93 ? <path d={`M${q - 17},-3 q17,15 34,0`} stroke={T} strokeWidth={8} fill="none" /> : <Parpado q={q} k={cierre} piel={piel} mira={mira} />)}
          {ojos === 'feliz' && <path d={`M${q - 15},2 q15,-22 30,0`} stroke={T} strokeWidth={9} fill="none" />}
          {ojos === 'cerrados' && <path d={`M${q - 14},-8 q14,14 28,0`} stroke={T} strokeWidth={8} fill="none" />}
        </g>
      ))}
      {ojos === 'firme' && <path d="M-60,-38 L-26,-26 M-10,-26 L26,-38" stroke={T} strokeWidth={10} />}
      {ojos === 'susto' && <path d="M-56,-32 L-28,-40 M-6,-40 L24,-32" stroke={T} strokeWidth={8} />}
      {ojos === 'fuerza' && <path d="M-56,-36 L-28,-28 M-8,-28 L22,-36" stroke={T} strokeWidth={9} />}
      {boca === 'dientes' && <g><rect x={-46} y={22} width={58} height={26} rx={10} fill="#fff" stroke={T} strokeWidth={6} /><path d="M-27,24 V46 M-8,24 V46" stroke={T} strokeWidth={4} /></g>}
      {boca === 'grito' && <g><ellipse cx={-17} cy={35} rx={19} ry={20} fill="#7A1F2C" stroke={T} strokeWidth={6} /><ellipse cx={-17} cy={45} rx={10} ry={6} fill="#FF7F7A" /></g>}
      {boca === 'o' && <circle cx={-17} cy={33} r={10} fill="#7A1F2C" stroke={T} strokeWidth={5} />}
      {boca === 'sonrisa' && <g><path d="M-46,20 Q-18,30 14,18 Q8,58 -18,58 Q-42,56 -46,20 Z" fill="#7A1F2C" stroke={T} strokeWidth={6} /><path d="M-41,26 Q-18,34 9,25 L6,36 Q-18,42 -37,37 Z" fill="#fff" /></g>}
      {boca === 'leve' && <path d="M-40,28 Q-18,46 6,26" stroke={T} strokeWidth={8} fill="none" />}
      {boca === 'floja' && <path d="M-36,36 Q-18,26 2,38" stroke={T} strokeWidth={8} fill="none" />}
      {cascos && <g><path d="M-6,-80 Q62,-84 60,-6" stroke={T} strokeWidth={12} fill="none" /><rect x={40} y={-16} width={32} height={46} rx={14} fill="#E2483D" stroke={T} strokeWidth={7} /><path d="M52,30 Q36,64 -2,54" stroke={T} strokeWidth={7} fill="none" /><circle cx={-6} cy={53} r={8} fill={T} /></g>}
      {suda && [0, 1].map((i) => { const q = ((f + i * 11) % 22) / 22; return <path key={i} d={`M${n1(60 + q * 46)},${n1(-60 - i * 26 + q * 44)} q-11,18 0,24 q11,-6 0,-24 Z`} fill="#8FE0FF" stroke={T} strokeWidth={4} opacity={1 - q * 0.6} />; })}
    </g>
  );
};
export const Mano: React.FC<{x: number; y: number; g?: number; piel: string; e?: number}> = ({x, y, g = 0, piel, e = 1}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${g}) scale(${e})`}><Dib o={7} q={[{d: 'M-24,-24 H16 Q28,-22 28,0 Q28,24 14,25 H-22 Q-32,0 -24,-24 Z', c: piel}]} /><path d="M2,-10 H24 M2,4 H25" stroke={T} strokeWidth={4.5} strokeLinecap="round" /></g>
);
export const Abierta: React.FC<{x: number; y: number; g: number; piel: string}> = ({x, y, g, piel}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)})`}><Dib o={7} q={[{d: circ(0, 0, 21), c: piel}, {d: 'M8,-10 L42,-27', c: piel, w: 13}, {d: 'M12,0 L50,-3', c: piel, w: 13}, {d: 'M8,10 L42,23', c: piel, w: 13}, {d: 'M-6,-12 L2,-38', c: piel, w: 13}]} /></g>
);

// ------------------------------------------------------------------ cielo
export const Nube: React.FC<{x: number; y: number; e: number}> = ({x, y, e}) => (
  <g transform={`translate(${n1(x)} ${y}) scale(${e})`}><Dib o={7} q={[{d: 'M-150,40 Q-190,38 -182,2 Q-170,-32 -128,-24 Q-112,-78 -52,-66 Q-12,-112 46,-74 Q104,-84 118,-28 Q176,-34 180,8 Q184,40 148,40 Z', c: '#FFFFFF'}]} /><path d="M-140,24 Q0,4 150,22" stroke="#CFE4F7" strokeWidth={15} fill="none" strokeLinecap="round" /></g>
);
export const Aire: React.FC<{f: number; id: string; nubes?: [number, number, number][]; vel?: number}> = ({f, id, nubes = [[200, 230, 0.8], [1100, 420, 0.6], [700, 1730, 1.15]], vel = 26}) => (
  <g>
    <defs><linearGradient id={`${id}-cielo`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1E7FD0" /><stop offset="0.6" stopColor="#5CB8EE" /><stop offset="1" stopColor="#B9E6FA" /></linearGradient></defs>
    <rect x={-100} y={-100} width={1280} height={2120} fill={`url(#${id}-cielo)`} />
    {nubes.map(([x, y, e], i) => <Nube key={i} x={((x + 260 + f * vel * e) % 1620) - 270} y={y} e={e} />)}
  </g>
);
/** rayas de viento limpias: pocas y todas hacia la derecha */
export const Viento: React.FC<{f: number; ys: number[]; vel?: number}> = ({f, ys, vel = 105}) => (
  <g>{ys.map((y, i) => { const l = 220 + rnd(i * 3) * 240, x = ((rnd(i + 2) * 1700 + f * vel * (0.8 + rnd(i) * 0.4)) % 1700) - 520; return <path key={i} d={`M${n1(x)},${y} h${n1(l)}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.9} />; })}</g>
);

// ------------------------------------------------------------------ el avión en corte (mundo: morro en x = 30, suelo en y = 1440)
const FILA = 226, N_FILAS = 11;
const PASAJE: {piel: string; pelo: string; estilo: 'corto' | 'melena' | 'calvo' | 'rizo'; ropa: string; boca: Boca}[] = [
  {piel: '#F2BE96', pelo: '#7A3F22', estilo: 'melena', ropa: '#E2483D', boca: 'grito'}, {piel: '#8E5A3C', pelo: '#2A1E22', estilo: 'corto', ropa: '#F7C548', boca: 'o'},
  {piel: '#F6CBA4', pelo: '#E8E3DA', estilo: 'rizo', ropa: '#8D6BC8', boca: 'dientes'}, {piel: '#D99C6E', pelo: '#33232A', estilo: 'calvo', ropa: '#3E9E78', boca: 'grito'},
  {piel: '#F2BE96', pelo: '#E09A35', estilo: 'melena', ropa: '#3E76C4', boca: 'o'}, {piel: '#B97A50', pelo: '#241A22', estilo: 'rizo', ropa: '#F08A3C', boca: 'grito'}];
type PropsAvion = {f: number; id: string; /** 0 = morro cerrado; 1 = abierto y se ve al copiloto */ morro: number; /** hasta qué x llega el corte */ hasta: number; tira?: number; inconsciente?: boolean;
  /** dónde está el piloto: colgando fuera (por defecto), en su asiento con el cristal puesto, o no está */ piloto?: 'fuera' | 'sentado' | 'no'; cristal?: number | null; cop?: Cop | null; aux?: Aux[]; mandos?: boolean;
  /** dónde agarran las manos, medido desde el pie */ mano?: P2; /** giro de cada pierna al patalear [la de delante, la de detrás] */ pat?: P2; ruedas?: boolean; vacio?: boolean};
type Cop = {ojos?: Ojos; boca?: Boca; mira?: P2; giro?: number; oreja?: boolean; suda?: boolean};
/** un auxiliar: `dx` lo aparta hacia la cola, `llega` 0 = brazos estirados, 1 = agarrado; `hielo` 0-1 sube por los brazos */
export type Aux = {dx?: number; llega?: number; piel?: string; pelo?: string; estilo?: 'corto' | 'rizo'; hielo?: number; ojos?: Ojos; boca?: Boca; asiento?: boolean; suelto?: boolean};
// Según el informe, el primer auxiliar lo cogió por la cintura y el segundo (AUX2) aguantó las piernas hasta aterrizar: por eso AUX2 es el del gancho.
export const AUX2: Aux = {piel: '#B97A50', pelo: '#241A22', estilo: 'rizo'};
export const Avion: React.FC<PropsAvion> = ({f, id, morro, hasta, tira = 0, inconsciente, piloto = 'fuera', cristal = null, cop = {}, aux = [AUX2], mandos = true, mano = [-62, -44], pat = [0, 0], ruedas, vacio}) => {
  const tem = (a: number) => Math.sin(f * 2.2 + a) * 3, bz = Math.sin(f * 1.25), bz2 = Math.sin(f * 1.55 + 1.1);
  const m = (a: P2, b: P2) => `${n1(mez(a[0], b[0], morro))},${n1(mez(a[1], b[1], morro))}`;
  const dentro = `M240,1090 L490,826 L520,858 L${n1(hasta)},858 V1440 L${m([452, 1440], [268, 1440])} L${m([452, 1215], [84, 1262])} L${m([300, 1112], [150, 1172])} Z`;
  // el piloto: cadera en el hueco del parabrisas, cuerpo fuera, piernas dentro. `tira` = lo que se escurre hacia fuera
  const c: P2 = [418 - tira * 0.5, 902 - tira * 0.6], h: P2 = [560 + tira * 0.25 + tem(1), 640 - tira * 0.5 + tem(2)], k: P2 = [h[0] + 118, h[1] - 62];
  const gira = (g: number): P2 => { const w = (g * Math.PI) / 180, dx = 272 - tira * 0.5, dy = 216 - tira * 0.1; return [c[0] + dx * Math.cos(w) - dy * Math.sin(w), c[1] + dx * Math.sin(w) + dy * Math.cos(w)]; };
  const pie = gira(pat[0]), pieB = gira(pat[1]);
  const rod = (p: P2, g: number): P2 => [(c[0] + p[0]) / 2 + Math.abs(g) * 1.5, (c[1] + p[1]) / 2 - Math.abs(g) * 2.1];
  // cada auxiliar: pies clavados, cuerpo echado hacia atrás
  const pose = (a: Aux) => {
    const dx = a.dx ?? 0, k = a.llega ?? 1, paso = dx ? Math.sin(f * 0.95) : 0, hb: P2 = [886 - tira * 0.55 * k + tem(4) * 0.6 + dx, 1086 - tira * 0.1 - Math.abs(paso) * 12], cd: P2 = [812 - tira * 0.2 * k + dx, 1262 - Math.abs(paso) * 8];
    const mn: P2 = [mez(hb[0] - 206, pie[0] + mano[0], k), mez(hb[1] - 26, pie[1] + mano[1], k)], h = a.hielo ?? 0, piel = a.piel ?? '#F2BE96';
    return {dx, paso, hb, cd, mn, h, piel, dedos: tinte(piel, '#8ED4F6', h * 0.85)};
  };
  const Detras = (a: Aux) => { const {dx, paso, hb, cd, mn, h} = pose(a); return (
    <g>
      {a.asiento && <Dib q={[{d: 'M930,1000 Q990,980 1006,1030 L986,1300 H1000 V1352 H820 V1300 H912 Z', c: '#5C6796'}, {d: 'M880,1352 H930 V1446 H880 Z', c: '#8E9AB8'}]} />}
      <Dib q={[{d: lin([cd[0] + 14, cd[1]], [cd[0] - 6 + paso * 40, 1352], [726 + dx - paso * 70, 1420]), c: '#2F3A78', w: 58}]} /><g transform={`translate(${n1(dx - paso * 70)} 0)`}><Dib q={[{d: 'M740,1396 L742,1440 H664 Q664,1410 700,1404 Z', c: '#5A2F2A'}]} /></g>
      <Dib q={[{d: cur([hb[0] - 10, hb[1] - 14], [hb[0] - 110, hb[1] - 26], [mn[0] + 4, mn[1] - 40]), c: tinte('#E4E9F4', '#7CCBF2', h), w: 40}]} />
    </g>); };
  const Delante = (a: Aux) => { const {dx, paso, hb, cd, mn, h, piel, dedos} = pose(a), A: P2 = [hb[0] - 4, hb[1] + 14], B: P2 = [hb[0] - 96, hb[1] + 84], C: P2 = [mn[0] + 30, mn[1] + 34]; return (
    <g>
      <Dib q={[{d: lin([cd[0], cd[1]], [cd[0] - 128 - paso * 40, 1330], [622 + dx + paso * 70, 1404]), c: '#3F4C98', w: 62}, {d: `M${n1(cd[0] - 62)},${n1(cd[1] + 22)} L${n1(hb[0] - 66)},${n1(hb[1] - 26)} Q${n1(hb[0] - 10)},${n1(hb[1] - 66)} ${n1(hb[0] + 52)},${n1(hb[1] - 12)} L${n1(cd[0] + 62)},${n1(cd[1] + 40)} Z`, c: '#1FA08C'}]} /><g transform={`translate(${n1(dx + paso * 70)} 0)`}><Dib q={[{d: 'M644,1386 L636,1438 H562 Q560,1406 598,1398 Z', c: '#7A4238'}]} /></g>
      {a.asiento && <Dib o={6} q={[{d: lin([hb[0] + 44, hb[1] - 14], [cd[0] - 50, cd[1] + 14]), c: '#FFD25A', w: 22}, {d: lin([cd[0] - 58, cd[1] + 14], [cd[0] + 60, cd[1] + 32]), c: '#FFD25A', w: 22}]} />}
      <Cabeza x={hb[0] + 14} y={hb[1] - 116} esc={1.06} giro={10 + bz * 2} piel={tinte(piel, '#BFE3F5', h * 0.35)} pelo={a.pelo ?? '#8A3E1E'} estilo={a.estilo ?? 'corto'} ojos={a.ojos ?? 'fuerza'} boca={a.boca ?? 'dientes'} suda={!h && !a.ojos} f={f} />
      <Dib q={[{d: cur(A, B, C), c: tinte('#FFFFFF', '#9FE0FF', h), w: 44}]} />
      {h > 0 && [0.12, 0.3, 0.48, 0.66, 0.84].map((u, i) => { const v = 1 - u, e = lim(h * 2.2 - (1 - u) * 1.3), x = v * v * A[0] + 2 * v * u * B[0] + u * u * C[0], y = v * v * A[1] + 2 * v * u * B[1] + u * u * C[1]; return e <= 0 ? null : (
        <g key={i} transform={`translate(${n1(x)} ${n1(y)})`}><g transform={`translate(0 20) scale(1 ${e.toFixed(2)})`}><Dib o={5} q={[{d: `M-13,0 H13 L${i % 2 ? 3 : -2},${i % 2 ? 40 : 56} Z`, c: '#EAFBFF'}]} /></g><path d="M0,-16 V14 M-13,-9 L13,7 M-13,7 L13,-9" stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={e} /></g>); })}
      <Mano x={mn[0] + 2} y={mn[1] - 30} g={140} piel={dedos} e={1.12} /><Mano x={mn[0] + 18} y={mn[1] + 26} g={215} piel={dedos} e={1.2} />
    </g>); };
  const cor = Array.from({length: 8}, (_, i) => { const u = i / 7; return [h[0] + 34 + u * 236, h[1] - 44 - u * 150 + Math.sin(f * 1.4 - u * 6) * 26 * u] as P2; });
  return (
    <g>
      <defs><clipPath id={`${id}-dentro`}><path d={dentro} /></clipPath><clipPath id={`${id}-casco`}><path d="M30,1250 C40,1190 130,1130 240,1090 L490,826 Q540,815 620,815 L3700,815 Q4300,820 4760,960 Q4800,985 4760,1010 Q4300,1560 3300,1620 L700,1620 C420,1620 60,1400 30,1250 Z" /></clipPath></defs>
      {/* cola y ala de detrás */}
      <Dib o={12} q={[{d: 'M3960,840 L4420,250 L4720,250 L4640,960 Z', c: '#E2483D'}]} />
      {/* fuselaje */}
      <g clipPath={`url(#${id}-casco)`}><rect x={0} y={780} width={4900} height={900} fill="#FFB938" /><path d="M0,1470 Q2400,1500 4900,1300 V1700 H0 Z" fill="#FFF1D6" /><path d="M0,1470 Q2400,1500 4900,1300" stroke="#E2483D" strokeWidth={34} fill="none" /></g>
      {Array.from({length: 13}, (_, i) => <rect key={i} x={1190 + i * FILA} y={980} width={78} height={104} rx={36} fill="#2B4C86" stroke={T} strokeWidth={9} />)}
      {/* interior */}
      <g clipPath={`url(#${id}-dentro)`}>
        <rect x={60} y={780} width={4000} height={700} fill="#FFE7BF" />
        <rect x={60} y={780} width={990} height={700} fill="#F9D59C" />
        <rect x={60} y={1428} width={4000} height={40} fill="#8A5A44" />
        <path d="M640,930 H1010" stroke="#E8BC7C" strokeWidth={14} />
        {/* mandos: el auxiliar apoya los pies ahí */}
        {mandos && <Dib q={[{d: 'M470,1240 H580 Q604,1240 604,1264 V1450 H430 Z', c: '#4A5688'}]} />}
        {mandos && [[500, 1290], [548, 1290], [500, 1336], [548, 1336]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={13} fill={(f + i * 4) % 14 < 7 ? '#FF5A48' : '#FFD25A'} stroke={T} strokeWidth={5} />)}
        {/* copiloto, solo a los mandos */}
        {morro > 0 && cop && <g>
        <Dib q={[{d: 'M432,1180 Q470,1170 474,1210 L462,1450 H396 Z', c: '#5C6796'}]} />
        <Dib q={[{d: lin([392, 1400], [300, 1404], [262, 1446]), c: '#2C3560', w: 46}, {d: 'M356,1214 Q400,1192 432,1222 L430,1410 H352 Q338,1300 356,1214 Z', c: '#FFFFFF'}]} />
        <Dib q={[{d: 'M206,1296 Q188,1330 206,1364', c: '#39415F', w: 18}, {d: 'M206,1330 L160,1346', c: '#39415F', w: 16}]} />
        <Dib q={[{d: lin([394, 1244], [318, 1330], [226, 1326 + tem(3)]), c: '#FFFFFF', w: 32}]} /><Mano x={218} y={1326 + tem(3)} g={180} piel="#C98A5E" e={0.8} />
        <Cabeza x={372 + tem(5)} y={1146} esc={0.86} giro={(cop.giro ?? -4) + bz * 2} piel="#C98A5E" pelo="#2A1E22" estilo="corto" ojos={cop.ojos ?? 'susto'} boca={cop.boca ?? 'dientes'} cascos suda={cop.suda ?? true} f={f} mira={cop.mira ?? [-8, -3]} />
        {cop.oreja && <g><Dib q={[{d: lin([412, 1250], [488, 1236], [444, 1172 + tem(2)]), c: '#FFFFFF', w: 32}]} /><Mano x={432} y={1158 + tem(2)} g={236} piel="#C98A5E" e={0.86} /></g>}
        </g>}
        {/* el piloto en su sitio, antes de que salte el cristal (tapa al copiloto, que va a su lado) */}
        {piloto === 'sentado' && <g>
          <Dib q={[{d: 'M474,1168 Q516,1158 520,1200 L508,1450 H430 Z', c: '#6C78AC'}]} />
          <Dib q={[{d: lin([432, 1396], [330, 1400], [284, 1446]), c: '#3A4686', w: 54}, {d: 'M384,1206 Q436,1178 478,1214 L474,1414 H382 Q364,1300 384,1206 Z', c: '#FFFFFF'}]} />
          <Dib o={6} q={[{d: 'M386,1212 L370,1296 L386,1318 L404,1294 L404,1212 Z', c: '#E2483D'}]} />
          <Dib q={[{d: 'M212,1290 Q192,1328 212,1366', c: '#39415F', w: 20}, {d: 'M212,1328 L160,1346', c: '#39415F', w: 18}]} />
          <Dib q={[{d: lin([436, 1244], [350, 1338], [236, 1326]), c: '#FFFFFF', w: 38}]} /><Mano x={226} y={1326} g={180} piel="#F2BE96" e={0.94} />
          <g transform="translate(440 1222) rotate(24)"><rect x={-34} y={-15} width={62} height={30} rx={7} fill="#26305C" stroke={T} strokeWidth={6} />{[-20, -5, 10].map((x) => <rect key={x} x={x} y={-11} width={7} height={22} fill="#FFD25A" />)}</g>
          <Cabeza x={400} y={1130 + Math.sin(f * 0.25) * 3} esc={1} giro={Math.sin(f * 0.25) * 2} piel="#F2BE96" pelo="#C9883A" estilo="corto" ojos={cristal && cristal > 0.5 ? 'susto' : 'calma'} boca={cristal && cristal > 0.5 ? 'o' : 'sonrisa'} mira={cristal && cristal > 0.5 ? [-6, -8] : [-6, 0]} f={f} />
        </g>}
        {/* mamparo */}
        <rect x={1044} y={840} width={44} height={620} fill="#D9A866" stroke={T} strokeWidth={9} />
        {/* pasaje */}
        {!vacio && Array.from({length: N_FILAS}, (_, i) => {
          const q = PASAJE[(i * 5 + 1) % 6], x = 1236 + i * FILA, y = 1128 + Math.sin(f * 1.7 + i * 1.9) * 7;
          return (
            <g key={i}>
              <rect x={x - 76} y={930} width={70} height={92} rx={32} fill="#8FD0F2" stroke={T} strokeWidth={8} />
              <Dib q={[{d: `M${x + 40},1090 Q${x + 104},1080 ${x + 100},1130 L${x + 84},1440 H${x - 40} V1376 H${x + 28} Z`, c: '#3E9FA8'}]} />
              <Dib q={[{d: lin([x + 14, 1366], [x - 74, 1370], [x - 84, 1446]), c: '#3A4470', w: 44}, {d: `M${x - 34},1204 Q${x + 8},1180 ${x + 44},1206 L${x + 42},1384 H${x - 34} Z`, c: q.ropa}]} />
              <Dib q={[{d: lin([x + 6, 1230], [x - 36, 1290], [x - 92, 1244 + Math.sin(f * 1.7 + i) * 5]), c: q.ropa, w: 32}]} /><Mano x={x - 98} y={1238 + Math.sin(f * 1.7 + i) * 5} g={200} piel={q.piel} e={0.74} />
              <Cabeza x={x} y={y} esc={0.88} piel={q.piel} pelo={q.pelo} estilo={q.estilo} ojos="susto" boca={q.boca} f={f} mira={[-9, -2]} />
            </g>
          );
        })}
      </g>
      <path d={dentro.replace('M240,1090 L490,826 L520,858', 'M520,858')} fill="none" stroke={T} strokeWidth={11} strokeLinejoin="round" />
      {/* contorno del avión, abierto donde estaba el parabrisas */}
      <path d="M490,826 Q540,815 620,815 L3700,815 Q4300,820 4760,960 Q4800,985 4760,1010 Q4300,1560 3300,1620 L700,1620 C420,1620 60,1400 30,1250 C40,1190 130,1130 240,1090" fill="none" stroke={T} strokeWidth={17} strokeLinejoin="round" strokeLinecap="round" />
      <Dib o={7} q={[{d: 'M224,1098 L262,1058', c: '#8E9AB8', w: 20}, {d: 'M470,848 L506,822', c: '#8E9AB8', w: 20}]} />
      {/* el parabrisas en su sitio: `cristal` = cuánto tiembla (0-1) */}
      {cristal !== null && <g transform={`translate(${n1(-cristal * 10 + Math.sin(f * 2.9) * cristal * 9)} ${n1(-cristal * 10 + Math.cos(f * 2.3) * cristal * 9)})`}><Dib o={9} q={[{d: 'M232,1098 L484,832', c: '#8E9AB8', w: 40}]} /><path d="M250,1079 L466,851" stroke="#D3F3FF" strokeWidth={22} strokeLinecap="round" /><path d="M300,1018 L356,959" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g>}
      {ruedas && <g>{[[720, 1600, 1812, 58], [2560, 1610, 1796, 74]].map(([x, a, y, q]) => <g key={x}><Dib o={11} q={[{d: lin([x, a], [x, y]), c: '#8E9AB8', w: 34}]} /><circle cx={x} cy={y} r={q} fill="#39415F" stroke={T} strokeWidth={16} /><circle cx={x} cy={y} r={q * 0.4} fill="#C9D2E6" /><path d={`M${x},${y} L${n1(x + Math.cos(-f) * q * 0.8)},${n1(y + Math.sin(-f) * q * 0.8)}`} stroke="#C9D2E6" strokeWidth={9} /></g>)}</g>}
      {/* ala y motor, por delante */}
      <Dib o={12} q={[{d: 'M2060,1500 L2760,1500 L3560,2060 Q3560,2110 3400,2104 Z', c: '#FFD98C'}, {d: 'M1900,1640 Q1900,1580 1980,1580 H2380 Q2440,1660 2380,1740 H1980 Q1900,1740 1900,1680 Z', c: '#E2483D'}]} /><ellipse cx={1936} cy={1660} rx={30} ry={66} fill={T} />

      {/* ---- auxiliares por detrás, piernas del piloto (dentro) y auxiliares por delante ---- */}
      {aux.filter((a) => a.suelto).map((a, i) => <g key={i}>{Detras(a)}{Delante(a)}</g>)}
      {aux.filter((a) => !a.suelto).map((a, i) => <g key={i}>{Detras(a)}</g>)}
      {piloto === 'fuera' && <g>
      <Dib q={[{d: lin([c[0] + 6, c[1] + 40], rod([pieB[0] - 26, pieB[1] + 40], pat[1]), [pieB[0] - 26, pieB[1] + 22]), c: '#26305C', w: 62}]} /><g transform={`translate(${n1(pieB[0])} ${n1(pieB[1])}) rotate(${n1(pat[1] * 1.6)})`}><Dib q={[{d: 'M-44,48 L-8,6 L52,30 Q60,60 6,74 Z', c: '#4B2B2A'}]} /></g>
      <Dib q={[{d: lin([c[0], c[1]], rod(pie, pat[0]), [pie[0], pie[1]]), c: '#3A4686', w: 66}]} /><g transform={`translate(${n1(pie[0])} ${n1(pie[1])}) rotate(${n1(pat[0] * 1.6)})`}><Dib q={[{d: 'M-18,30 L26,-24 L92,-6 Q104,28 40,48 Z', c: '#6A3A32'}]} /></g>
      </g>}
      {aux.filter((a) => !a.suelto).map((a, i) => <g key={i}>{Delante(a)}</g>)}

      {/* ---- el piloto, medio cuerpo fuera ---- */}
      {piloto === 'fuera' && <g>
      <Dib q={[{d: cur([h[0] + 10, h[1] + 6], [h[0] + 120, h[1] + 70 + bz * 14], [h[0] + 232, h[1] + 40 + bz * 26]), c: '#E4E9F4', w: 48}]} /><Abierta x={h[0] + 252} y={h[1] + 38 + bz * 27} g={-4 + bz * 14} piel="#E9B189" />
      <Dib q={[{d: `M${cor.map(([x, y], i) => `${n1(x)},${n1(y - 9 - i * 2)}`).join(' L')} L${cor.slice().reverse().map(([x, y], i) => `${n1(x)},${n1(y + 9 + (7 - i) * 2)}`).join(' L')} Z`, c: '#E2483D'}]} />
      <Dib q={[{d: `M${n1(c[0] - 62)},${n1(c[1] - 10)} C${n1(c[0] - 40)},${n1(c[1] - 130 + bz * 6)} ${n1(h[0] - 120)},${n1(h[1] - 10 - bz2 * 7)} ${n1(h[0] - 40)},${n1(h[1] - 66)} Q${n1(h[0] + 34)},${n1(h[1] - 84)} ${n1(h[0] + 52)},${n1(h[1] - 20)} Q${n1(h[0] + 56)},${n1(h[1] + 46)} ${n1(h[0] - 6)},${n1(h[1] + 78)} C${n1(h[0] - 60)},${n1(h[1] + 130)} ${n1(c[0] + 90)},${n1(c[1] - 70)} ${n1(c[0] + 62)},${n1(c[1] + 26)} Z`, c: '#FFFFFF'}]} />
      <path d={`M${n1(c[0] - 6)},${n1(c[1] - 92)} q${n1(30 + bz * 6)},10 48,42 M${n1(c[0] + 44)},${n1(c[1] - 164)} q${n1(28 + bz2 * 6)},12 44,44`} stroke="#A9B6D6" strokeWidth={9} fill="none" strokeLinecap="round" />
      <Dib o={7} q={[{d: lin([c[0] - 58, c[1] - 8], [c[0] + 58, c[1] + 26]), c: '#6A3A32', w: 26}]} /><rect x={-15} y={-15} width={30} height={30} rx={5} fill="#FFD25A" stroke={T} strokeWidth={6} transform={`translate(${n1(c[0])} ${n1(c[1] + 9)}) rotate(16)`} />
      <Cabeza x={k[0]} y={k[1]} esc={1.28} giro={58 + bz * 4} piel="#F2BE96" pelo="#C9883A" estilo="viento" ojos={inconsciente ? 'cerrados' : 'susto'} boca={inconsciente ? 'floja' : 'grito'} mira={[-3, 6]} f={f} />
      <Dib q={[{d: cur([h[0] - 10, h[1] - 26], [h[0] + 10, h[1] - 170 - bz2 * 12], [h[0] + 120, h[1] - 234 - bz2 * 20]), c: '#FFFFFF', w: 50}]} /><Abierta x={h[0] + 138} y={h[1] - 244 - bz2 * 21} g={-34 + bz2 * 14} piel="#F2BE96" />
      <g transform={`translate(${n1(h[0] - 12)} ${n1(h[1] - 40)}) rotate(-24)`}><rect x={-34} y={-18} width={68} height={36} rx={8} fill="#26305C" stroke={T} strokeWidth={6} />{[-18, -2, 14].map((x) => <rect key={x} x={x} y={-14} width={8} height={28} fill="#FFD25A" />)}</g>
      </g>}
    </g>
  );
};
export const Cam: React.FC<{x: number; y: number; z: number; r?: number; children: React.ReactNode}> = ({x, y, z, r = 0, children}) => <g transform={`translate(540 960) rotate(${r.toFixed(2)}) scale(${z.toFixed(4)}) translate(${n1(-x)} ${n1(-y)})`}>{children}</g>;
/** el parabrisas que se lleva el aire: cruza por detrás del piloto y se va */
const Cristal: React.FC<{f: number}> = ({f}) => { const u = f / 24; return u > 1.2 ? null : (
  <g transform={`translate(${n1(150 + 1080 * u * u + 160 * u)} ${n1(742 - 760 * u + 120 * u * u)}) rotate(${n1(-46 + f * 9)}) scale(1.05)`}>
    <Dib o={9} q={[{d: 'M-112,-66 L96,-74 L118,62 L-92,74 Z', c: '#8E9AB8'}]} /><path d="M-90,-46 L80,-53 L97,44 L-74,53 Z" fill="#D3F3FF" stroke={T} strokeWidth={6} strokeLinejoin="round" /><path d="M-52,34 L-10,-34 M-16,34 L18,-22" stroke="#fff" strokeWidth={13} strokeLinecap="round" />
  </g>); };
export const tirones = (f: number) => 46 * tramo(f, 10, 15) - 34 * tramo(f, 17, 26) + Math.sin(f * 0.9) * 4;

// ------------------------------------------------------------------ planos
/** 0 · fotograma 0: medio cuerpo fuera y uno que tira de las piernas */
const Fuera: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Aire f={f} id="v0" nubes={[[860, 250, 0.85], [120, 470, 0.55]]} /><Viento f={f} ys={[170, 380, 700]} /><Cristal f={f} />
    <Cam x={552} y={930} z={1.1 + f * 0.0012} r={4 + Math.sin(f * 1.9) * 0.4}><Avion f={f} id="a0" morro={0} hasta={1500} tira={tirones(f)} /></Cam></Pintado>
);
/** 1 · la cara y el uniforme: es el piloto */
const Cara: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Aire f={f} id="v1" nubes={[[300, 300, 1.1]]} vel={44} /><Viento f={f} ys={[260, 520, 1500, 1690]} vel={150} />
    <Cam x={650} y={600} z={2.0 + f * 0.006} r={-8 + Math.sin(f * 2.1) * 0.8}><Avion f={f} id="a1" morro={0} hasta={1500} tira={10} /></Cam></Pintado>
);
/** 2 · la cámara se aleja y el corte se abre: hay un avión lleno detrás */
const Entero: React.FC<PropsPlano> = ({f}) => {
  const k = tramo(f, 0, 20);
  return (
    <Pintado><Aire f={f} id="v2" nubes={[[200, 260, 0.6], [900, 430, 0.45], [500, 1560, 0.7], [1200, 1760, 0.9]]} /><Viento f={f} ys={[330, 620, 1420]} />
      <Cam x={mez(552, 1720, k)} y={mez(930, 1180, k)} z={Math.exp(mez(Math.log(1.1), Math.log(0.315), k)) * (1 - f * 0.0004)} r={mez(4, 9, k)}><Avion f={f} id="a2" morro={0} hasta={mez(1200, 3520, tramo(f, 6, 24))} tira={8} /></Cam></Pintado>
  );
};
/** 3 · ¿quién conduce? el morro se abre y aparece el copiloto */
const Copiloto: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Aire f={f} id="v3" nubes={[[250, 260, 0.9]]} /><Viento f={f} ys={[200, 420, 1700]} />
    <Cam x={mez(330, 366, tramo(f, 8, 40))} y={mez(1160, 1196, tramo(f, 8, 40))} z={mez(1.5, 1.86, tramo(f, 22, 96))} r={2 + Math.sin(f * 1.9) * 0.4}><Avion f={f} id="a3" morro={tramo(f, 25, 35)} hasta={1500} tira={8} /></Cam></Pintado>
);
/** 4 · barrido por el pasaje: todos miran hacia delante */
const Pasaje: React.FC<PropsPlano> = ({f, dur}) => { const k = f / dur; return (
  <Pintado><Aire f={f} id="v4" /><Cam x={mez(1250, 2350, k)} y={1180} z={1.32} r={2}><Avion f={f} id="a4" morro={0} hasta={3600} tira={8} /></Cam></Pintado>
); };

export const PLANOS_PILOTO: Record<string, React.FC<PropsPlano>> = {piloto_fuera: Fuera, piloto_cara: Cara, piloto_entero: Entero, piloto_copiloto: Copiloto, piloto_pasaje: Pasaje};
