// Short 36: planos de las frases 12 a 21 (el 11 de marzo de 2011) y el cierre.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ALCALDE, AMAR, BOMB, BOMB2, Barca, Corte, Frente, HORM, HORM2, MARINO, Nieve, OlaFrente, OlaLado, PAL, PinoC, RJ, Tablon, VIEJO} from './fudai_set';
import {Persona, Ropa} from './hielo_set';
import {Gotas, Medio} from './niagara_set';
import {Golpe, Texto, temblor} from './piloto_escenas';
import {Cabeza, Cam, Dib, Mano, T, circ, lin} from './piloto_planos';
import {Corbata, Cuesta, CAM0, F0} from './fudai_planos';
import {Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tinte, tramo} from './pintura';

// ------------------------------------------------------------------ los bomberos
const CascoB: React.FC = () => <g><Dib o={7} q={[{d: 'M-70,-18 Q-76,-100 4,-102 Q82,-100 78,0 L70,40 L46,30 L52,-20 Q0,-42 -70,-18 Z', c: '#EDF1F8'}, {d: 'M-94,-16 Q-60,-42 2,-40 L62,-26 L58,-12 Q0,-30 -94,-16 Z', c: AMAR}]} /><circle cx={-22} cy={-68} r={13} fill={AMAR} stroke={T} strokeWidth={5} /></g>;
const Franjas: React.FC<{w: number; h: number}> = ({w, h}) => <g>{[0.42, 0.78].map((k) => <path key={k} d={`M${-w + 5},${n1(h * k)} Q0,${n1(h * k + 12)} ${w - 5},${n1(h * k)}`} stroke={AMAR} strokeWidth={15} fill="none" />)}<path d={`M0,4 V${h}`} stroke={T} strokeWidth={6} /></g>;
const R_B: Ropa = {abrigo: MARINO, pantalon: MARINO, gorro: '#fff', piel: BOMB.piel, pelo: BOMB.pelo}, R_B2: Ropa = {...R_B, piel: BOMB2.piel};
type PMed = Omit<React.ComponentProps<typeof Medio>, 'q'>;
const Bom: React.FC<PMed & {dos?: boolean}> = ({dos, ...p}) => { const q = dos ? BOMB2 : BOMB; return <Medio {...p} q={q} pecho={<Franjas w={q.w!} h={q.h!} />} tocado={<CascoB />} />; };

// ------------------------------------------------------------------ 12 · «Hasta marzo de dos mil once»
const Fecha: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0022}><Frente f={f} id="d1" modo="gris" muro={{puertas: 0}} />
    <g transform={`translate(540 330) scale(${n1(rebote(f, 4, 13) * 1000)}e-3)`}><Tablon x={0} y={0} w={760} h={250} t="11 DE MARZO" t2="2011" s={112} c="#FFF3DC" /></g></Cam><Nieve f={f} /></Pintado>
);

// ------------------------------------------------------------------ 13 · «Tiembla la tierra. Las compuertas bajan, pero una se atasca»
const Tiembla: React.FC<PropsPlano> = ({f}) => { const k = f < 3 ? 0 : 1, a = Math.sin(f * 2.4) * 15 * k, b = Math.cos(f * 2.9) * 12 * k; return (
  <Pintado><Cam x={210 + a} y={1170 + b} z={1.62} r={Math.sin(f * 1.9) * 1.1 * k}><Frente f={f} id="d2" modo="gris" muro={{puertas: 0}} tiembla={9 * k} />
    {Array.from({length: 10}, (_, i) => { const t = 5 + i * 2.4, u = f - t; return u < 0 ? null : <g key={i} transform={`translate(${n1(20 + (i % 4) * 130 + u * (rnd(i) - 0.4) * 9)} ${n1(1090 + (i % 3) * 90 + u * u * 1.5)}) rotate(${n1(u * 22)})`}><Dib o={6} q={[{d: 'M-24,-13 H24 V13 H-24 Z', c: '#55648F'}]} /></g>; })}
    <path d={`M-160,1690 l60,-46 l30,40 l64,-60 l26,46 l70,-70`} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - lim(f / 14)} stroke={T} strokeWidth={15} fill="none" strokeLinejoin="round" />
    <g transform="translate(70 1590) scale(.66)">{[[-70, '#7A62B8', 0], [70, '#E3A23C', 5]].map((v) => v as [number, string, number]).map(([x, c, q]) => <Persona key={x} f={f + q} x={x} y={0} flip={x < 0 ? -1 : 1} ropa={{abrigo: c, pantalon: '#4B5570', gorro: '#fff', piel: '#EDBE92', pelo: x < 0 ? '#5B4A5E' : '#221C2B'}} inc={-0.5} gesto={{ojos: 'susto', boca: 'grito', mira: [0, -6]}} manos={[[x - 60, -330], [x + 60, -330]]} />)}</g></Cam></Pintado>
); };
const Bajan: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 2, 26), [tx, ty] = temblor(f - 25, 14); return (
  <Pintado><Cam x={540 + tx} y={890 + ty} z={1.62 - f * 0.002}><Frente f={f} id="d3" modo="gris" muro={{puertas: k}} casas={4} encima={<g>{[290, 540, 790].map((x, i) => { const on = Math.floor(f / 5 + i) % 2; return <g key={x}><circle cx={x} cy={662} r={on ? 40 : 0} fill={AMAR} opacity={0.5} /><circle cx={x} cy={664} r={15} fill={on ? AMAR : '#A8842A'} stroke={T} strokeWidth={6} /></g>; })}</g>} />
    <Gotas x={540} y={1006} f={f - 25} n={12} v={0.7} /></Cam></Pintado>
); };
/** la puerta de la carretera, de cerca. `k` = 0 arriba, 1 cerrada; detrás, la carretera, el pinar y el mar. `raya` = lo que ya asoma de la ola en el horizonte */
const HU: [number, number, number, number] = [200, 880, 520, 1310]; // x0, x1, y0, y1 del hueco
const Puerta: React.FC<{f: number; id: string; k: number; g?: number; raya?: number; children?: React.ReactNode; dentro?: React.ReactNode}> = ({f, id, k, g = 0, raya = 0, children, dentro}) => { const [x0, x1, y0, y1] = HU, H = y1 - y0, p = PAL.gris, y = mez(y0 - H - 10, y0, k); return (
  <g><rect x={-900} y={-900} width={2900} height={2210} fill={HORM} /><path d="M-900,1310 H2000 V3000 H-900 Z" fill="#8E97AE" /><path d="M-900,1310 H2000" stroke={T} strokeWidth={10} /><path d="M520,1330 L470,3000 M560,1330 L610,3000" stroke="#fff" strokeWidth={14} strokeDasharray="90 70" opacity={0.7} />
    <path d="M-900,80 H2000 M-900,520 H200 M880,520 H2000 M-900,920 H200 M880,920 H2000 M-60,80 V520 M60,520 V920 M-40,920 V1310 M1010,520 V920 M980,80 V520 M1090,920 V1310" stroke={HORM2} strokeWidth={9} />
    <defs><clipPath id={`${id}-hu`}><rect x={x0} y={y0} width={x1 - x0} height={H} /></clipPath><linearGradient id={`${id}-hc`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={p.c0} /><stop offset="1" stopColor={p.c1} /></linearGradient></defs>
    <g clipPath={`url(#${id}-hu)`}><rect x={x0} y={y0} width={x1 - x0} height={H} fill={`url(#${id}-hc)`} /><rect x={x0} y={960} width={x1 - x0} height={400} fill={p.mar} stroke={T} strokeWidth={7} />
      {raya > 0 && <Dib o={6} q={Array.from({length: 22}, (_, i) => ({d: circ(x0 + i * 33, 962 - raya * 22 + Math.sin(f * 0.4 + i * 1.3) * 5, 12 + raya * 26 * (0.6 + rnd(i) * 0.7)), c: '#fff'}))} />}
      <path d={`M${x0},1080 H${x1} V1330 H${x0} Z`} fill={p.suelo} stroke={T} strokeWidth={7} /><path d="M505,1080 H575 L760,1330 H320 Z" fill="#8E97AE" stroke={T} strokeWidth={7} />
      {[[250, 1120, 0.62], [380, 1100, 0.46], [700, 1100, 0.46], [830, 1124, 0.62]].map(([x, yy, e], i) => <PinoC key={i} x={x} y={yy} e={e} s={i > 1 ? -1 : 1} g={Math.sin(f * 0.2 + i) * 1.6} />)}{dentro}
      <g transform={`rotate(${n1(g)} ${x1} ${n1(y)})`}><path d={`M${x0 - 10},${n1(y)} H${x1 + 10} V${n1(y + H)} H${x0 - 10} Z`} fill={AMAR} stroke={T} strokeWidth={12} />{[0.2, 0.4, 0.6, 0.8].map((q) => <path key={q} d={`M${x0},${n1(y + H * q)} H${x1}`} stroke="#C99A1C" strokeWidth={13} />)}<path d={`M${x0 - 6},${n1(y + H - 32)} H${x1 + 6}`} stroke={T} strokeWidth={52} /><path d={`M${x0 - 6},${n1(y + H - 32)} H${x1 + 6}`} stroke="#fff" strokeWidth={36} strokeDasharray="60 60" /></g></g>
    <path d={`M${x0},${y1} V${y0} H${x1} V${y1}`} fill="none" stroke={T} strokeWidth={62} /><path d={`M${x0},${y1} V${y0} H${x1} V${y1}`} fill="none" stroke="#6E7A96" strokeWidth={42} />{children}</g>
); };
const Atasca: React.FC<PropsPlano> = ({f}) => { const k = f < 14 ? mez(0.04, 0.52, Math.pow(f / 14, 1.5)) : 0.52 + Math.sin(f * 2.2) * 0.012 * lim(1 - (f - 14) / 14), g = f < 14 ? 0 : 5.5 * rebote(f, 14, 22), [tx, ty] = temblor(f - 14, 24); return (
  <Pintado><Cam x={540 + tx} y={930 + ty} z={1.04 + f * 0.002}><Puerta f={f} id="d4" k={k} g={g}>
    <Golpe x={236} y={870} f={f - 14} r={60} n={9} c={AMAR} /><g>{f >= 14 && f < 34 && Array.from({length: 12}, (_, i) => { const u = f - 14, a = -0.9 + rnd(i) * 2.2; return <path key={i} d={lin([236 + Math.cos(a) * u * 22, 870 + Math.sin(a) * u * 18 + u * u * 0.7], [236 + Math.cos(a) * (u * 22 + 30), 870 + Math.sin(a) * (u * 18 + 26) + u * u * 0.7])} stroke={i % 2 ? AMAR : '#FF9A3C'} strokeWidth={11} strokeLinecap="round" />; })}</g>
    {f >= 14 && <g transform={`translate(560 330) rotate(-5) scale(${n1(rebote(f, 14, 21) * 1000)}e-3)`}><Texto x={0} y={0} t="¡CLONC!" size={170} c={AMAR} borde={26} /></g>}</Puerta></Cam></Pintado>
); };

// ------------------------------------------------------------------ 14 · «¡Ahora no!»: por el hueco se ve el mar
const Hueco: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 44); return (
  <Pintado><Cam x={540} y={mez(1000, 1060, k)} z={mez(1.25, 2.2, k)}><Puerta f={f} id="d5" k={0.52} g={5.5} raya={0.15 + 0.5 * k} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 15 · «Unos bomberos suben a cerrarla a mano, con el mar en camino»
const Suben: React.FC<PropsPlano> = ({f}) => { const S = 0.62, pos = (d: number) => [mez(80, 760, lim((f * 7.4 + d) / 680, -0.4, 1.4)), 0] as const, yy = (x: number) => 1520 - (x - 60) * S; return (
  <Pintado><Cam x={mez(470, 560, lim(f / 50))} y={mez(1010, 900, lim(f / 50))} z={1.12} r={-1}><rect x={-900} y={-900} width={3000} height={4000} fill={PAL.gris.c1} /><rect x={-900} y={820} width={3000} height={2600} fill={PAL.gris.mar} stroke={T} strokeWidth={9} /><g stroke="#9CC0D8" strokeWidth={9} strokeLinecap="round">{Array.from({length: 14}, (_, i) => <path key={i} d={`M${n1(-400 + rnd(i) * 700)},${n1(870 + rnd(i + 6) * 700)} h70`} />)}</g>
    <Dib o={10} q={[{d: 'M250,3000 V-900 H2000 V3000 Z', c: HORM}]} /><path d="M250,300 H2000 M250,760 H2000 M250,1220 H2000 M560,-900 V300 M860,300 V760 M520,760 V1220" stroke={HORM2} strokeWidth={9} />
    <Dib o={9} q={[{d: 'M760,470 H980 V1000 H760 Z', c: '#6E7A96'}]} /><circle cx={800} cy={760} r={14} fill={AMAR} stroke={T} strokeWidth={6} /><g transform="translate(846 400)"><Dib o={8} q={[{d: 'M-140,-50 H140 V44 H-140 Z', c: '#FFF3DC'}]} /><Texto x={0} y={22} t="MANDOS" size={62} c={T} borde={0} /></g>
    {/* escalera metálica */}
    <Dib o={8} q={[{d: lin([-200, yy(-200) + 40], [740, yy(740) + 40], [1300, yy(740) + 40]), c: '#6E7A96', w: 26}, ...Array.from({length: 17}, (_, i) => ({d: `M${-190 + i * 56},${n1(yy(-190 + i * 56) + 8)} h62`, c: '#9AA7C6', w: 15}))]} />
    {[[260, R_B2, 0.4], [20, R_B, 0]].map(([d, r, a], i) => { const x = pos(d as number)[0], y = x > 740 ? yy(740) : yy(x); return <Persona key={i} f={f} x={x} y={y} flip={-1} ropa={r as Ropa} anda={f / 11 + (a as number)} inc={-0.45} gesto={{ojos: 'fuerza', boca: 'dientes', suda: true}} tocado={<CascoB />} manos={[[x + 96, (x + 96 > 740 ? yy(740) : yy(x + 96)) - 178], [x - 40 + Math.sin(f * 0.5 + i) * 40, y - 190]]} />; })}
    <Dib o={7} q={[{d: lin([-200, yy(-200) - 170], [740, yy(740) - 170], [1300, yy(740) - 170]), c: '#9AA7C6', w: 18}, ...[-60, 180, 420, 660, 900].map((x) => ({d: lin([x, yy(Math.min(x, 740)) + 26], [x, yy(Math.min(x, 740)) - 170]), c: '#9AA7C6', w: 14}))]} /></Cam><Nieve f={f} n={18} /></Pintado>
); };
const AMano: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 4, 24) + Math.sin(f * 1.6) * 0.02, an = mez(-20, 20, k), px = 820, py = 1330, L = 400, a = ((an - 90) * Math.PI) / 180, m: [number, number] = [px + Math.cos(a) * L, py + Math.sin(a) * L], X = 330, Y = 1170, E = 2.3, loc = ([u, v]: [number, number]): [number, number] => [-(u - X) / E, (v - Y) / E]; return (
  <Pintado><Cam x={540} y={960} z={1.03 + f * 0.002}><rect x={-600} y={-600} width={2400} height={3200} fill="#A9B4CB" /><path d="M-600,1330 H1800 V2800 H-600 Z" fill="#7F8AA6" stroke={T} strokeWidth={9} />
    <defs><clipPath id="am-v"><rect x={90} y={210} width={900} height={400} /></clipPath></defs><g clipPath="url(#am-v)"><rect x={90} y={210} width={900} height={400} fill={PAL.gris.c1} /><rect x={90} y={450} width={900} height={200} fill={PAL.gris.mar} stroke={T} strokeWidth={8} /><Dib o={7} q={Array.from({length: 26}, (_, i) => ({d: circ(80 + i * 37, 446 - f * 0.5 + Math.sin(f * 0.4 + i) * 6, 20 + f * 0.2 + rnd(i) * 18), c: '#fff'}))} /></g><path d="M90,210 H990 V610 H90 Z M390,210 V610 M690,210 V610" fill="none" stroke={T} strokeWidth={36} /><path d="M90,210 H990 V610 H90 Z M390,210 V610 M690,210 V610" fill="none" stroke="#E4E8F0" strokeWidth={20} />
    <Dib o={10} q={[{d: 'M560,1250 H1000 V1700 H560 Z', c: '#5E6B86'}]} /><Tablon x={780} y={1400} w={360} h={110} t="MANUAL" s={76} c={AMAR} /><circle cx={650} cy={1560} r={34} fill={k > 0.85 ? '#5FD08A' : '#F08A3C'} stroke={T} strokeWidth={9} />
    <Bom f={f} x={X} y={Y} e={E} flip={-1} piernas quietas gesto={{ojos: 'fuerza', boca: 'dientes', suda: true}} giro={10} manos={[loc([m[0] - 16, m[1] + 60]), loc([m[0] + 8, m[1] + 6])]} sinBrazo={0} />
    <Dib o={9} q={[{d: lin([px, py - 60], [m[0], m[1]]), c: '#D5DEF0', w: 34}, {d: circ(m[0], m[1] - 20, 40), c: '#2B2F45'}]} /><Dib o={9} q={[{d: lin([X + 60, Y + 40], [mez(X + 60, m[0], 0.5), mez(Y + 40, m[1], 0.5) + 70], [m[0] - 20, m[1] + 66]), c: MARINO, w: 96}]} /><g transform={`translate(${n1(m[0] - 8)} ${n1(m[1] + 62)}) scale(2.2)`}><Mano x={0} y={0} g={-40} piel={BOMB.piel} /></g></Cam></Pintado>
); };
const EnCamino: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.003}><rect x={-600} y={-600} width={2400} height={1600} fill={PAL.gris.c1} /><path d="M-600,-600 H1800 V420 Q900,520 540,440 T-600,480 Z" fill={PAL.gris.c0} opacity={0.7} /><rect x={-600} y={760} width={2400} height={2400} fill={PAL.gris.mar} stroke={T} strokeWidth={8} />
    <OlaFrente f={f} id="ec" y={mez(720, 560, lim(f / 42))} base={930} modo="gris" e={mez(0.42, 0.66, lim(f / 42))} garras={0.8} />
    <g stroke="#A9CADF" strokeWidth={10} strokeLinecap="round">{Array.from({length: 18}, (_, i) => <path key={i} d={`M${n1(rnd(i) * 1300 - 120)},${n1(980 + rnd(i + 6) * 380)} h${n1(60 + rnd(i) * 60)}`} />)}</g><Barca x={300 - f} y={1050 - f * 1.2} g={-14 + Math.sin(f * 0.2) * 5} e={0.62} c="#FFFFFF" /><Barca x={800 - f} y={1120 - f} g={10 + Math.sin(f * 0.22) * 5} e={0.5} />
    <path d="M-600,1380 Q540,1310 1800,1380 V3000 H-600 Z" fill={PAL.gris.suelo} stroke={T} strokeWidth={9} />{[[60, 1420, 1.05], [330, 1396, 0.86], [560, 1390, 0.8], [800, 1398, 0.88], [1040, 1426, 1.05]].map(([x, y, e], i) => <PinoC key={i} x={x} y={y} e={e * 0.8} s={i % 2 ? -1 : 1} g={Math.sin(f * 0.3 + i) * 2.5} />)}</Cam><Nieve f={f} n={18} /></Pintado>
);

// ------------------------------------------------------------------ 16 · «La cierran, y entonces oyen partirse los árboles»
const Cierra: React.FC<PropsPlano> = ({f}) => { const k = f < 8 ? mez(0.52, 1, Math.pow(f / 8, 2)) : 1, [tx, ty] = temblor(f - 8, 30); return (
  <Pintado><Cam x={540 + tx} y={940 + ty} z={1.06}><Puerta f={f} id="e1" k={k} g={5.5 * (1 - lim(f / 7))}><g>{f >= 8 && [-1, 1].map((s) => [0, 1, 2].map((i) => <circle key={`${s}${i}`} cx={n1(540 + s * (150 + i * 110 + (f - 8) * 12))} cy={n1(1316 - i * 14 - (f - 8) * 2)} r={n1((60 - i * 10) * lim(1.3 - (f - 8) / 18))} fill="#F3F6FB" stroke={T} strokeWidth={8} />))}</g><Golpe x={540} y={1300} f={f - 8} r={190} n={11} /></Puerta></Cam></Pintado>
); };
const Crac: React.FC<PropsPlano> = ({f}) => { const g = f > 7, c = (i: number) => rebote(f, 5 + i * 8, 11 + i * 8); return (
  <Pintado><Cam x={540} y={960} z={1.04 + f * 0.003}><rect x={-600} y={-600} width={2400} height={3200} fill="#A9B4CB" /><path d="M-600,1330 H1800 V2800 H-600 Z" fill="#7F8AA6" stroke={T} strokeWidth={9} /><path d="M-600,60 H1800 M-600,600 H1800 M200,60 V600 M900,60 V600 M560,600 V1330" stroke="#8E9AB5" strokeWidth={10} />
    <Bom f={f} x={780} y={1260} e={2.75} dos flip={g ? -1 : 1} quietas piernas gesto={{ojos: 'susto', boca: g ? 'o' : 'floja', mira: [-8, -2]}} manos={[[-80, 150], [80, 150]]} />
    <Bom f={f + 5} x={300} y={1200} e={2.9} flip={-1} quietas piernas gesto={{ojos: 'susto', boca: g ? 'grito' : 'floja', mira: [-8, -2]}} manos={[[-80, 150], [80, 150]]} />
    {[[700, 330, -8, 140], [330, 520, 6, 116]].map(([x, y, r, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${n1(c(i) * 1000)}e-3)`}><Texto x={0} y={0} t="¡CRAC!" size={s} c="#fff" borde={26} /></g>)}</Cam></Pintado>
); };
const Arboles: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.05 + f * 0.003} r={Math.sin(f * 1.3) * 0.6}><rect x={-600} y={-600} width={2400} height={2000} fill={PAL.gris.c1} /><path d="M-600,-600 H1800 V300 Q900,400 540,320 T-600,360 Z" fill={PAL.gris.c0} opacity={0.7} />
    <OlaFrente f={f} id="ar" y={mez(700, 380, lim(f / 40))} base={1400} modo="gris" e={mez(0.95, 1.3, lim(f / 40))} />
    <path d="M-600,1310 H1800 V3000 H-600 Z" fill={PAL.gris.suelo} stroke={T} strokeWidth={9} />
    {[[880, 1330, 2], [120, 1330, 8], [640, 1360, 14], [360, 1390, 20], [1010, 1410, 26]].map(([x, y, t], i) => { const u = lim((f - t) / 9); return <g key={i}><PinoC x={x} y={y} e={1.55 + i * 0.06} s={i % 2 ? 1 : -1} g={u > 0 ? 0 : Math.sin(f * 0.7 + i) * 3} parte={u * u} /><Golpe x={x} y={y - 270} f={f - t} r={40} n={7} c="#F2D9A6" /></g>; })}
    <Dib o={9} q={Array.from({length: 15}, (_, i) => ({d: circ(-60 + i * 88 + Math.sin(f * 0.5 + i) * 12, mez(1420, 1360, lim(f / 40)) - Math.abs(Math.sin(f * 0.3 + i * 1.4)) * 50, mez(20, 78, lim(f / 40)) * (0.7 + rnd(i) * 0.5)), c: '#fff'}))} />
    <Tablon x={540} y={250} w={400} h={170} t="15:27" s={128} c="#FFF3DC" /></Cam></Pintado>
);

// ------------------------------------------------------------------ 17 · «¡La ola! ¡Al coche!»
export const Coche: React.FC<{f: number; x: number; y: number; e?: number; caras?: boolean; corre?: boolean; g?: number}> = ({f, x, y, e = 1, caras, corre, g = 0}) => (
  <g transform={`translate(${n1(x)} ${n1(y + (corre ? Math.sin(f * 1.7) * 6 : 0))}) rotate(${n1(g)}) scale(${e})`}>
    <Dib o={9} q={[{d: 'M-250,-60 L-236,-130 Q-226,-146 -196,-148 L-140,-152 L-84,-246 Q-76,-258 -58,-258 H206 Q230,-258 232,-236 L236,-60 Z', c: '#FFFFFF'}]} /><path d="M-120,-152 L-68,-234 H44 V-152 Z M66,-152 V-234 H204 L208,-152 Z" fill="#BFE3F5" stroke={T} strokeWidth={8} strokeLinejoin="round" />
    {caras && <g><defs><clipPath id="co-v"><path d="M-120,-152 L-68,-234 H44 V-152 Z M66,-152 V-234 H204 L208,-152 Z" /></clipPath></defs><g clipPath="url(#co-v)"><g transform="translate(-22 -176) scale(-.62 .62)"><Cabeza x={0} y={0} piel={BOMB.piel} pelo={BOMB.pelo} estilo="corto" ojos="susto" boca="grito" f={f} mira={[-6, -2]} /><CascoB /></g><g transform="translate(134 -176) scale(-.62 .62)"><Cabeza x={0} y={0} piel={BOMB2.piel} pelo={BOMB2.pelo} estilo="corto" ojos="susto" boca="dientes" f={f} mira={[-7, -3]} /><CascoB /></g></g></g>}
    <path d="M-243,-104 H236" stroke={AMAR} strokeWidth={24} /><path d="M-246,-72 H236" stroke={T} strokeWidth={6} /><Dib o={6} q={[{d: 'M20,-262 H96 V-288 H20 Z', c: Math.floor(f / 4) % 2 ? '#7CCBF2' : '#2F6EB0'}]} /><circle cx={-226} cy={-118} r={13} fill={AMAR} stroke={T} strokeWidth={5} />
    {[-150, 146].map((w) => <g key={w} transform={`translate(${w} -46) rotate(${n1(corre ? -f * 31 : 0)})`}><Dib o={8} q={[{d: circ(0, 0, 46), c: '#2B2F45'}]} /><circle r={22} fill="#D5DEF0" stroke={T} strokeWidth={6} /><path d="M-18,0 H18 M0,-18 V18" stroke={T} strokeWidth={6} /></g>)}
  </g>
);
const AlCoche: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={mez(560, 500, lim(f / 50))} y={960} z={1.06 + f * 0.001} r={Math.sin(f * 0.6) * 0.5}><Frente f={f} id="g1" modo="gris" rio={false} casas={0} muro={{puertas: 1, lateral: 1, e: 1.5, y: 1060}} ola={mez(560, 360, lim(f / 46))} olaE={1.2} />
    <path d="M-600,1300 Q540,1250 1800,1300 V3000 H-600 Z" fill="#8E97AE" stroke={T} strokeWidth={9} /><Coche f={f} x={150} y={1500} e={1.35} />
    <Persona f={f} x={1080 - f * 12.5} y={1470} ropa={R_B2} anda={f / 7.5} inc={-0.5} gesto={{ojos: 'susto', boca: 'grito', mira: [-6, 0]}} tocado={<CascoB />} manos={[[980 - f * 12.5, 1180], [1160 - f * 12.5, 1230]]} />
    <Persona f={f} x={850 - f * 11.5} y={1540} ropa={R_B} anda={f / 7.5 + 0.4} inc={-0.5} gesto={{ojos: 'susto', boca: 'grito', mira: [-6, 0]}} tocado={<CascoB />} manos={[[740 - f * 11.5, 1230], [930 - f * 11.5, 1300]]} /></Cam><Nieve f={f} n={16} /></Pintado>
);

// ------------------------------------------------------------------ 18 · «Escapan por segundos. Pero la ola es más alta que el muro»
const Escapan: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.04} r={-1 + Math.sin(f * 0.9) * 0.6}><rect x={-600} y={-600} width={2400} height={2200} fill={PAL.gris.c1} /><path d="M-600,-600 H1800 V360 Q900,460 540,380 T-600,420 Z" fill={PAL.gris.c0} opacity={0.7} />
    <g>{Array.from({length: 7}, (_, i) => { const x = ((i * 330 + f * 26) % 2310) - 500; return <PinoC key={i} x={x} y={1240} e={0.9 + rnd(i) * 0.3} s={i % 2 ? 1 : -1} g={-4} />; })}</g>
    <path d="M-600,1230 H1800 V3000 H-600 Z" fill={PAL.gris.suelo} stroke={T} strokeWidth={9} />
    <OlaLado f={f} id="es" x={mez(1000, 640, lim(f / 40))} y={1480} h={mez(760, 940, lim(f / 40))} modo="gris" />
    <path d="M-600,1400 H1800 V1640 H-600 Z" fill="#7F8AA6" stroke={T} strokeWidth={9} /><path d="M-600,1520 H1800" stroke="#fff" strokeWidth={14} strokeDasharray="120 90" strokeDashoffset={n1(-f * 42)} />
    <Dib o={9} q={Array.from({length: 9}, (_, i) => ({d: circ(mez(900, 620, lim(f / 40)) + i * 70 + Math.sin(f * 0.6 + i) * 12, 1470 - Math.abs(Math.sin(f * 0.4 + i)) * 50, 60 + rnd(i) * 36), c: '#fff'}))} />
    <g stroke="#fff" strokeWidth={15} strokeLinecap="round">{[1040, 1180, 1330].map((y, i) => <path key={y} d={`M${n1(1000 - ((f * 60 + i * 300) % 1300))},${y} h170`} opacity={0.8} />)}</g>
    <Coche f={f} x={mez(470, 340, lim(f / 40))} y={1500} e={1.42} caras corre g={-1.5} /></Cam></Pintado>
);
const MasAlta: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 50); return (
  <Pintado><Cam x={540} y={mez(940, 830, k)} z={mez(1.18, 1.1, k)} r={Math.sin(f * 0.8) * 0.4}><Frente f={f} id="g2" modo="gris" muro={{puertas: 1, lateral: 1}} ola={mez(700, 330, k)} olaE={mez(0.9, 1.25, k)} casas={8} /></Cam><Nieve f={f} n={14} /></Pintado>
); };

// ------------------------------------------------------------------ 19 · «Pasa por encima, y se para antes de la primera casa»
const Encima: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 12), p = PAL.gris.ola; return (
  <Pintado><Cam x={540 + Math.sin(f * 2.2) * 5} y={900} z={1.45}><Frente f={f} id="g3" modo="gris" muro={{puertas: 1, lateral: 1}} ola={mez(500, 430, k)} olaE={1.1} casas={4} encima={<g>
    <Dib o={9} q={Array.from({length: 11}, (_, i) => { const x = 20 + i * 104 + (rnd(i) - 0.5) * 40, h = lim(k * 1.5 - rnd(i) * 0.4), top = i > 1 && i < 9 ? 680 : 742; return {d: `M${n1(x)},${top - 26} Q${n1(x + 6)},${n1(mez(top, 1020, h * 0.5))} ${n1(x + (rnd(i + 5) - 0.5) * 30)},${n1(mez(top, 1030, h))}`, c: i % 3 ? p[0] : tinte(p[0], '#FFFFFF', 0.35), w: 78}; })} />
    <g stroke="#fff" strokeWidth={13} strokeLinecap="round" fill="none">{Array.from({length: 18}, (_, i) => { const x = 40 + i * 60, u = ((f * 0.09 + rnd(i)) % 1); return <path key={i} d={`M${x},${n1(mez(700, 960, u))} v${n1(40 + rnd(i) * 50)}`} opacity={0.85} />; })}</g>
    <Dib o={9} q={[...Array.from({length: 27}, (_, i) => { const x = -40 + i * 45; return {d: circ(x + (rnd(i) - 0.5) * 26, (x > 150 && x < 930 ? 664 : 730) + (rnd(i + 9) - 0.5) * 34 + Math.sin(f * 0.5 + i) * 8, 24 + rnd(i + 3) * 36), c: '#fff'}; }), ...Array.from({length: 24}, (_, i) => ({d: circ(-20 + i * 48, 1040 - Math.abs(Math.sin(f * 0.4 + i * 1.3)) * 52 - rnd(i) * 30, (30 + rnd(i + 4) * 46) * k), c: '#fff'}))]} /></g>} />
    </Cam></Pintado>
); };
const SePara: React.FC<PropsPlano> = ({f}) => { const k = 1 - Math.pow(1 - lim(f / 34), 3), le = mez(520, 176, k) + 26 * tramo(f, 38, 54), z = mez(1.12, 1.7, tramo(f, 8, 44)); return (
  <Pintado><Cam x={mez(330, 130, tramo(f, 4, 44))} y={mez(1060, 1130, tramo(f, 8, 44))} z={z}><Corte f={f} id="g4" modo="gris" ola={{x: 700, h: mez(560, 500, k), rompe: 0.2}} pasa={mez(1, 0.62, k)} lengua={le} casas={[[-40, '#55648F'], [-330, '#5A7F7A'], [-600, '#6B6F9A']]} encima={<g>
    <Dib o={6} q={[{d: 'M92,1300 L86,1262 H128 L122,1300 Z', c: '#C96F4A'}, {d: 'M106,1262 V1226 M106,1246 Q92,1240 88,1222 M106,1240 Q122,1234 126,1218', c: '#3E8F63', w: 7}, {d: circ(106, 1216, 11), c: '#FF9AB8'}]} /><rect x={-1400} y={1290} width={1} height={1} fill="none" /></g>} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 20 · «Solo falta un vecino, que había salido a ver su barco»
const Bici: React.FC<{x: number; y: number; e?: number}> = ({x, y, e = 1}) => <g transform={`translate(${x} ${y}) scale(${e})`} fill="none" strokeLinecap="round" strokeLinejoin="round">{[-104, 104].map((q) => <g key={q}><circle cx={q} cy={-66} r={62} stroke={T} strokeWidth={26} /><circle cx={q} cy={-66} r={62} stroke="#8D97B0" strokeWidth={9} /></g>)}{[T, '#4F9A7F'].map((c, i) => <path key={c} d="M-104,-66 L-62,-170 H52 L-4,-66 H-104 M-62,-170 L-4,-66 M104,-66 L52,-170 L44,-206 L84,-216 M-62,-170 L-70,-196" stroke={c} strokeWidth={i ? 13 : 29} />)}<path d="M-100,-200 H-42" stroke={T} strokeWidth={24} /></g>;
const Muelle: React.FC<{f: number; id: string; marea?: number; children?: React.ReactNode; barca?: boolean; raya?: number}> = ({f, id, children, barca, raya = 0}) => (
  <g><rect x={-600} y={-600} width={2400} height={1500} fill={PAL.gris.c1} /><path d="M-600,-600 H1800 V320 Q900,420 540,340 T-600,380 Z" fill={PAL.gris.c0} opacity={0.7} /><rect x={-600} y={800} width={2400} height={2400} fill={PAL.gris.mar} stroke={T} strokeWidth={9} />
    {raya > 0 && <Dib o={6} q={Array.from({length: 36}, (_, i) => ({d: circ(-60 + i * 36, 800 - raya * 14 + Math.sin(f * 0.4 + i * 1.3) * 5, 10 + raya * 20 * (0.6 + rnd(i) * 0.7)), c: '#fff'}))} />}
    <g stroke="#A9CADF" strokeWidth={9} strokeLinecap="round">{Array.from({length: 20}, (_, i) => <path key={i} d={`M${n1(((rnd(i) * 1500 + f * 0.8) % 1500) - 200)},${n1(850 + rnd(i + 6) * 400)} h${n1(50 + rnd(i) * 60)}`} />)}</g>
    {barca && <Barca x={760} y={1190 + Math.sin(f * 0.16) * 9} g={Math.sin(f * 0.13) * 4} e={1.5} />}
    <Dib o={10} q={[{d: 'M-600,1290 H1800 V1420 H-600 Z', c: '#C3CBDB'}, {d: 'M-600,1420 H1800 V3000 H-600 Z', c: HORM2}, {d: 'M560,1290 V1236 H620 V1290 Z', c: '#5E6B86'}, {d: 'M544,1236 H636 V1214 H544 Z', c: '#5E6B86'}]} />
    <path d={barca ? 'M590,1224 Q600,1190 640,1150' : `M590,1224 Q660,1262 700,1300 Q716,1360 ${n1(706 + Math.sin(f * 0.15) * 8)},1430`} fill="none" stroke={T} strokeWidth={20} strokeLinecap="round" /><path d={barca ? 'M590,1224 Q600,1190 640,1150' : `M590,1224 Q660,1262 700,1300 Q716,1360 ${n1(706 + Math.sin(f * 0.15) * 8)},1430`} fill="none" stroke="#E8D3A8" strokeWidth={9} strokeLinecap="round" />{children}</g>
);
const Falta: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={500} y={960} z={1.08 + f * 0.002}><Muelle f={f} id="h1"><Bici x={270} y={1330} e={1.35} /></Muelle></Cam><Nieve f={f} n={16} /></Pintado>;
const Vecino: React.FC<PropsPlano> = ({f}) => { const x = mez(300, 520, lim(f / 50)); return (
  <Pintado><Cam x={540} y={960} z={1.1 - f * 0.0012}><Muelle f={f} id="h2" barca raya={0.3 + f * 0.012}><Bici x={120} y={1330} e={1.35} /><Persona f={f} x={x} y={1330} flip={-1} ropa={{abrigo: '#6F9A6A', pantalon: '#4B5570', gorro: '#fff', piel: '#EDBE92', pelo: '#C9CEDC'}} anda={f / 24} inc={-0.15} gesto={{ojos: 'calma', boca: 'floja', mira: [-5, 1]}} tocado={<Dib o={7} q={[{d: 'M-60,-34 Q-66,-94 4,-96 Q74,-94 68,-26 Q0,-50 -60,-34 Z', c: '#3F5F8E'}, {d: 'M-96,-22 Q-60,-46 0,-44 L-4,-30 Q-50,-30 -96,-22 Z', c: '#2F4870'}]} />} /></Muelle></Cam><Nieve f={f} n={16} /></Pintado>
); };

// ------------------------------------------------------------------ 21 · «Al jubilarse, el alcalde había dicho: al final, lo entenderán»
const Flores: React.FC<{x: number; y: number; e?: number; g?: number}> = ({x, y, e = 1, g = 0}) => <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${g}) scale(${e})`}><Dib o={7} q={[{d: 'M-10,96 L-34,-10 M0,100 L2,-24 M10,96 L38,-8', c: '#3E8F63', w: 11}, {d: circ(-42, -26, 30), c: '#fff'}, {d: circ(4, -52, 32), c: '#FFE9A8'}, {d: circ(46, -22, 30), c: '#fff'}, {d: 'M-30,40 H30 L16,104 H-16 Z', c: '#BFD8E6'}]} />{[[-42, -26], [4, -52], [46, -22]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={10} fill="#E0A030" />)}</g>;
const Despide: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.0026}><rect x={-600} y={-600} width={2400} height={3400} fill="#8A4F63" />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${-560 + i * 180},-600 Q${-530 + i * 180},600 ${-560 + i * 180},2600`} stroke="#6E3C50" strokeWidth={34} fill="none" />)}
    <Tablon x={540} y={300} w={430} h={190} t="1987" s={150} c="#FFF3DC" />
    <Medio f={f * 0.5} x={540} y={1090} e={2.9} q={VIEJO} quietas pecho={<Corbata />} gesto={{ojos: f > 34 ? 'cerrados' : 'calma', boca: f % 11 < 6 ? 'leve' : 'o', mira: [-4, 2]}} manos={[[-70, 128], [66, 120]]} /><Flores x={744} y={1330} e={1.9} g={10} />
    <Dib o={9} q={[{d: 'M330,1180 L300,1700', c: '#5E6B86', w: 20}, {d: 'M296,1090 Q296,1040 336,1040 Q376,1040 376,1090 V1140 Q376,1190 336,1190 Q296,1190 296,1140 Z', c: '#D5DEF0'}]} />
    {/* los que escuchan, de espaldas */}
    <Dib o={10} q={[[40, 1690, '#5B4A5E'], [300, 1740, '#221C2B'], [560, 1720, '#8A8FA2'], [800, 1746, '#221C2B'], [1040, 1690, '#4A3A34']].flatMap(([x, y, c]) => [{d: circ(x as number, (y as number) + Math.sin(f * 0.1 + (x as number)) * 4, 104), c: c as string}, {d: `M${(x as number) - 150},2100 Q${(x as number) - 140},1800 ${x},1796 Q${(x as number) + 140},1800 ${(x as number) + 150},2100 Z`, c: tinte(c as string, '#4C6FA0', 0.5)}])} /></Cam></Pintado>
);
const VEC2 = [{camisa: '#3F8F7C', pelo: '#A9AFBF', piel: '#EDBE92'}, {camisa: '#7A62B8', pelo: '#B9A9B4', piel: '#F6D0A8'}, {camisa: '#E3A23C', pelo: '#E3E7F0', piel: '#F3C79C'}].map((q) => ({...ALCALDE, ...q}));
/** los mismos tres que protestaban, veinticinco años más viejos, con flores ante su piedra (AP: tras el tsunami los vecinos fueron a su tumba) */
const Entienden: React.FC<PropsPlano> = ({f}) => { const b = 12 * tramo(f, 8, 24); return (
  <Pintado><Cam x={540} y={960} z={1.03 + f * 0.0022}><Frente f={f} id="k1" modo="dia" muro={{puertas: 0}} casas={6} rio={false} />
    <path d="M-600,1260 Q540,1190 1700,1260 V3000 H-600 Z" fill={PAL.dia.suelo2} stroke={T} strokeWidth={9} />
    <Dib o={10} q={[{d: 'M400,1270 V1200 H680 V1270 Z', c: '#8D97B0'}, {d: 'M440,1206 L448,860 Q470,800 540,796 Q612,800 632,860 L640,1206 Z', c: '#C3CBDB'}]} /><path d="M470,1150 L476,880 Q490,834 530,828" stroke="#E4E9F2" strokeWidth={13} fill="none" strokeLinecap="round" /><Texto x={540} y={960} t="1997" size={74} c="#6E7A96" borde={0} /><path d="M500,1010 V1120 M540,1010 V1140 M580,1010 V1120" stroke="#9AA5BC" strokeWidth={11} strokeLinecap="round" />
    <Flores x={440} y={1270} e={1.1} g={-8} /><Flores x={640} y={1275} e={1.1} g={8} /><Flores x={540} y={1300} e={1.25} />
    <Dib o={6} q={[{d: 'M506,1352 L470,1410 M574,1352 L610,1410', c: RJ, w: 16}, {d: 'M496,1336 H584 V1362 H496 Z', c: RJ}]} />
    {[[164, 1250, 1.5, 0, -1], [806, 1190, 1.32, 1, 1], [952, 1290, 1.5, 2, 1]].map(([x, y, e, q, s]) => <Medio key={q} f={0} x={x} y={y} e={e} q={q === 2 ? {...VEC2[q], estilo: 'melena'} : VEC2[q]} flip={s as 1 | -1} piernas quietas giro={-b * 1.4} g={-b * 0.4 * s} gesto={{ojos: 'cerrados', boca: 'floja'}} manos={[[-40, 96], [-20, 104]]} />)}</Cam></Pintado>
); };
/** cierre: el sitio exacto del fotograma 0, de día y con el muro; el viejo se funde con el joven y vuelve la noche (bucle) */
const Bucle: React.FC<PropsPlano> = ({f, dur, voz}) => { const n = tramo(f, dur - 14, dur - 1); return (
  <><Pintado><Cam x={CAM0.x} y={CAM0.y} z={CAM0.z}><Frente f={f} id="k2" modo="dia" muro={{puertas: 0}} casas={6} rio={false} /><Cuesta c={PAL.dia.suelo} c2={PAL.dia.suelo2} />
    <Medio f={f * 0.4} x={530} y={1030} e={1.72} q={VIEJO} piernas quietas pecho={<Corbata />} gesto={{ojos: 'feliz', boca: 'leve'}} manos={[[-92, 128], [128, -46]]} abiertas /></Cam></Pintado>
    {n > 0 && <AbsoluteFill style={{opacity: n}}><F0 f={0} dur={40} voz={voz} /></AbsoluteFill>}</>
); };

/** portada: él, tranquilo, delante de su muro; por encima se curva la ola. Arriba queda sitio para el texto */
const Portada: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={585} z={1.22}><Frente f={f} id="po" modo="noche" luces nubes={false} muro={{puertas: 1, lateral: 1}} casas={6} detras={<OlaLado f={f} id="pw" x={240} y={1130} h={700} modo="noche" />} />
    <Medio f={2} x={530} y={1120} e={1.62} q={ALCALDE} piernas quietas pecho={<Corbata />} gesto={{ojos: 'calma', boca: 'leve', mira: [4, -7]}} manos={[[-92, 128], [126, -66]]} abiertas /></Cam></Pintado>
);

export const PLANOS_FUDAI_2: Record<string, React.FC<PropsPlano>> = {fu_fecha: Fecha, fu_tiembla: Tiembla, fu_bajan: Bajan, fu_atasca: Atasca, fu_hueco: Hueco, fu_suben: Suben, fu_amano: AMano, fu_encamino: EnCamino, fu_cierra: Cierra, fu_crac: Crac, fu_arboles: Arboles,
  fu_alcoche: AlCoche, fu_escapan: Escapan, fu_masalta: MasAlta, fu_encima: Encima, fu_separa: SePara, fu_falta: Falta, fu_vecino: Vecino, fu_despide: Despide, fu_entienden: Entienden, fu_bucle: Bucle, fu_portada: Portada};
