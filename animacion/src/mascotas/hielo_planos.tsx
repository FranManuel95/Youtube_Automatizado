// Short 26 · planos de exterior (el arroyo). El decorado está en `hielo_set.tsx`; los del hospital, en `hielo_hospital.tsx`.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DISENOS} from '../short/Muneco';
import {Arroyo, CHAQ, Cielo, CabezaElla, DOS, ESQ, Gente, MORADO, PANT, PELO, PIEL, Persona, ROJO, ROJO2, VERDE, agarre, pielFria} from './hielo_set';
import {Golpe, Texto, temblor} from './piloto_escenas';
import {Cabeza, Cam, Dib, Mano, P2, T, circ, lin} from './piloto_planos';
import {Mascota, Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tinte, tramo} from './pintura';

export const tironHielo = (f: number) => 34 * tramo(f, 8, 14) - 40 * tramo(f, 17, 28) + Math.sin(f * 0.9) * 3;
/** mascota puesta en un punto del mundo de `Cam` */
type C = {x: number; y: number; z: number};
export const Bicho: React.FC<{q: 'topo' | 'chispa' | 'bit'; id: string; cam: C; en: P2; e: number; ade?: number; acciones: React.ComponentProps<typeof Mascota>['acciones']; voz: PropsPlano['voz']}> = ({q, id, cam, en, e, ade = 14, acciones, voz}) => (
  <AbsoluteFill><Mascota ade={ade} diseno={DISENOS[q]} id={id} x={540 + (en[0] - cam.x) * cam.z} y={960 + (en[1] - cam.y) * cam.z} escala={e} acciones={acciones} {...(voz[q] ?? {})} /></AbsoluteFill>
);
const TIRAN: Gente[] = DOS;
/** el golpe, solo hacia arriba: así no le tapa la cara a ella */
const Choque: React.FC<{x: number; y: number; f: number; r?: number; n?: number}> = ({x, y, f, r = 80, n = 6}) => f < 0 || f > 8 ? null : (
  <g strokeLinecap="round">{Array.from({length: n}, (_, i) => { const w = -Math.PI * (0.04 + (0.92 * i) / (n - 1)), a = r + f * 14, b = a + 64 * (1 - f / 9); return [T, '#FFE75A'].map((q, j) => <path key={`${i}${j}`} d={lin([x + Math.cos(w) * a, y + Math.sin(w) * a], [x + Math.cos(w) * b, y + Math.sin(w) * b])} stroke={q} strokeWidth={j ? 13 : 27} />); })}</g>
);
/** trozos de hielo que saltan de un punto */
const Trozos: React.FC<{x: number; y: number; f: number; n?: number; v?: number}> = ({x, y, f, n = 9, v = 1}) => f < 0 || f > 30 ? null : (
  <g>{Array.from({length: n}, (_, i) => { const a = -Math.PI * (0.12 + 0.76 * rnd(i + 2)), w = (16 + rnd(i) * 17) * v, r = 13 + rnd(i + 5) * 17; return <g key={i} transform={`translate(${n1(x + Math.cos(a) * w * f)} ${n1(y + Math.sin(a) * w * f + 1.15 * f * f)}) rotate(${n1(f * (12 + rnd(i) * 20))})`}><Dib o={6} q={[{d: `M${-r},${-r * 0.5} L${r * 0.4},${-r} L${r},${r * 0.4} L${-r * 0.3},${r} Z`, c: i % 3 ? '#DDF6FF' : '#FFFFFF'}]} /></g>; })}</g>
);
const Salpica: React.FC<{x: number; y: number; f: number; n?: number}> = ({x, y, f, n = 14}) => f < 0 || f > 24 ? null : (
  <g>{Array.from({length: n}, (_, i) => { const a = -Math.PI * (0.16 + 0.68 * rnd(i + 11)), w = 18 + rnd(i + 4) * 20, r = 10 + rnd(i + 7) * 15; return <g key={i}><Dib o={6} q={[{d: circ(x + Math.cos(a) * w * f, y + Math.sin(a) * w * f + 1.3 * f * f, r), c: i % 2 ? '#7CCBF2' : '#E9FAFF'}]} /></g>; })}</g>
);
/** pala en vertical con la punta en (0,0). `tipo` nieve = hoja ancha de aluminio que se dobla (`d` 0-1); jardin = hoja estrecha de punta */
export const Pala: React.FC<{x: number; y: number; g?: number; d?: number; tipo?: 'nieve' | 'jardin'}> = ({x, y, g = 0, d = 0, tipo = 'nieve'}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)})`}>
    <Dib o={8} q={[{d: 'M0,-380 V-120', c: '#C98A4A', w: 20}, {d: 'M-34,-392 H34', c: '#F08A3C', w: 22}]} />
    {tipo === 'nieve' ? <g><Dib o={8} q={[{d: `M-66,-140 H66 L${n1(72 + d * 20)},-60 Q${n1(72 + d * 70)},${n1(-20 - d * 10)} ${n1(66 + d * 96)},${n1(-d * 62)} L${n1(-66 + d * 60)},${n1(d * 6)} Q${n1(-76 + d * 20)},-40 -72,-70 Z`, c: '#D5DEF0'}]} /><path d={`M-30,-122 L${n1(-30 + d * 30)},-26 M6,-122 L${n1(8 + d * 50)},-26 M40,-122 L${n1(42 + d * 60)},-34`} stroke="#8E9AB8" strokeWidth={9} fill="none" strokeLinecap="round" /></g>
      : <g><Dib o={8} q={[{d: 'M-44,-150 H44 L46,-66 Q34,-22 0,6 Q-34,-22 -46,-66 Z', c: '#7E8CAE'}]} /><path d="M0,-134 V-44" stroke="#C9D2E6" strokeWidth={12} strokeLinecap="round" /></g>}
  </g>
);
/** ella esquiando, de perfil hacia la izquierda; (0,0) = bajo los pies */
const Esquiadora: React.FC<{f: number; x: number; y: number; g: number; susto?: boolean}> = ({f, x, y, g, susto}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)})`}>
    <Dib o={8} q={[{d: 'M170,-10 H-200 Q-244,-12 -262,-48', c: tinte(ESQ, '#1B2040', 0.25), w: 20}]} />
    <Dib q={[{d: lin([44, -190], [-40, -128], [26, -40]), c: tinte(PANT, '#1B2040', 0.28), w: 54}]} />
    <Dib q={[{d: lin([-56, -322], [-6, -238], [-96, -214]), c: tinte(CHAQ, '#1B2040', 0.25), w: 40}, {d: lin([-100, -214], [70, -60]), c: '#5C6796', w: 10}]} />
    <Dib q={[{d: lin([36, -186], [-58, -112], [6, -34]), c: PANT, w: 60}, {d: 'M34,-66 L38,-8 H-52 Q-50,-36 -22,-44 L-18,-70 Z', c: '#F4F6FB'}]} />
    <Dib o={8} q={[{d: 'M190,0 H-190 Q-236,-2 -254,-40', c: ESQ, w: 22}]} />
    <Dib q={[{d: lin([-48, -318], [32, -196]), c: CHAQ, w: 104}]} />
    <Dib o={7} q={[0, 1, 2].map((i) => ({d: `M-62,${-452 + i * 24} Q20,${n1(-470 + i * 26 + Math.sin(f * 1.1 + i) * 12)} ${n1(66 - i * 10)},${n1(-438 + i * 26 + Math.sin(f * 1.1 + i + 1) * 18)}`, c: PELO, w: 24}))} />
    <Cabeza x={-86} y={-424} esc={1} giro={-g * 0.35 - 4} piel={PIEL} pelo={PELO} estilo="corto" ojos={susto ? 'susto' : 'feliz'} boca={susto ? 'grito' : 'sonrisa'} mira={[-7, 5]} f={f} />
    <Dib q={[{d: lin([-44, -318], [22, -238], [-74, -196]), c: CHAQ, w: 44}, {d: lin([-84, -200], [96, -34]), c: '#7E8CAE', w: 11}]} /><Mano x={-86} y={-198} g={170} piel={PIEL} />
  </g>
);

// ------------------------------------------------------------------ 1-4 · el gancho y la bolsa de aire
const CAM0: C = {x: 604, y: 950, z: 0.95};
const F0: React.FC<PropsPlano> = ({f}) => { const [tx, ty] = temblor(f - 13, 12); return (
  <Pintado><Cam x={CAM0.x + tx} y={CAM0.y + ty} z={CAM0.z + f * 0.0016}><Arroyo f={f} id="h0" s={tironHielo(f)} gente={TIRAN} ella={{gesto: {ojos: 'susto', boca: f % 12 < 7 ? 'grito' : 'o', mira: [-4, -5]}}} /></Cam></Pintado>
); };
const CaraHielo: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={300} y={985} z={2.4 + f * 0.012} r={Math.sin(f * 1.4) * 0.5}><Arroyo f={f} id="h1" liso s={0} gente={[]} ella={{gesto: {ojos: 'susto', boca: f % 11 < 6 ? 'grito' : 'o', mira: f < 13 ? [-7, -5] : [5, -4]}}} /></Cam></Pintado>
);
const Tiran: React.FC<PropsPlano> = ({f}) => { const s = 46 * tramo(f, 1, 7) - 74 * tramo(f, 10, 22) + 40 * tramo(f, 25, 31) - 40 * tramo(f, 33, 43) + Math.sin(f * 1.3) * 3; return (
  <Pintado><Cam x={716} y={738} z={1.12 + f * 0.0015}><Arroyo f={f} id="h2" s={s} gente={TIRAN.map((g, i) => ({...g, gesto: {suda: true, boca: f > 12 && f < 24 ? (i ? 'o' : 'grito') : 'dientes', ojos: f > 14 && f < 24 ? 'susto' : 'fuerza'}}))} /></Cam></Pintado>
); };
const Respira: React.FC<PropsPlano> = ({f, voz}) => { const cam = {x: 268, y: 880, z: 1.56 + f * 0.003}; return (
  <><Pintado><Cam {...cam}><Arroyo f={f} id="h3" gente={[TIRAN[1]]} ella={{gesto: {ojos: 'susto', boca: 'o', mira: [-8, -4]}}} /></Cam></Pintado>
    <Bicho q="chispa" id="h3-ch" cam={cam} en={[150, 846]} e={1.12} voz={voz} acciones={[{f: 0, accion: 'sorpresa', mira: [0.5, 1]}, {f: 13, accion: 'piensa', mira: [0.5, 1]}]} /></>
); };
const Bolsa: React.FC<PropsPlano> = ({f}) => { const k = Math.sin(f * 0.42) * 0.5 + 0.5, e = rebote(f, 17, 26); return (
  <Pintado><Cam x={282} y={962} z={mez(2.3, 2.9, tramo(f, 0, 14)) + f * 0.002}>
    <Arroyo f={f} id="h4" liso gente={[]} aire={0.35 + k * 0.65} ella={{mano: 0, gesto: {ojos: 'calma', boca: f % 16 < 9 ? 'o' : 'floja', mira: [-5, -4]}}} />
    {[0, 1].map((i) => { const u = ((f + i * 8) % 16) / 16; return <path key={i} d={`M${n1(312 + u * 62)},${n1(978 - u * 26 + i * 8)} q12,-9 24,0 t24,0`} stroke="#4FB0EA" strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(u * Math.PI)} />; })}
  </Cam>{e > 0 && <g transform={`translate(700 455) scale(${e.toFixed(3)})`}><Texto x={0} y={0} t="AIRE" size={210} c="#FFE75A" borde={26} g={-4} /><g transform={`translate(${n1(-20 + k * 6)} ${n1(60 + k * 14)})`}><Dib o={9} q={[{d: 'M0,170 L-74,84 H-28 V0 H28 V84 H74 Z', c: '#FFE75A'}]} /></g></g>}</Pintado>
); };

// ------------------------------------------------------------------ 5 · cómo cayó
const Esquia: React.FC<PropsPlano> = ({f}) => { const b = Math.sin(f * 0.7) * 7, k = tramo(f, 23, 30); return (
  <Pintado><g transform={`translate(${n1(f * 7 - 60)} 120)`}><Cielo id="h5" /><rect x={-1600} y={840} width={5200} height={900} fill="#5E8FCB" /></g>
    <g transform={`rotate(-13 540 1180)`}>
      <Dib o={11} q={[{d: `M-500,1180 ${Array.from({length: 26}, (_, i) => `Q${-500 + i * 90 + 45},${n1(1180 - rnd(i) * 26)} ${-410 + i * 90},1180`).join(' ')} V2900 H-500 Z`, c: '#EEF7FF'}]} /><path d="M-500,1330 Q200,1300 700,1350 T1900,1330 V2900 H-500 Z" fill="#CFE5F7" />
      {Array.from({length: 16}, (_, i) => { const x = ((rnd(i) * 1900 + f * 46) % 1900) - 400, y = 1270 + rnd(i + 3) * 640; return <path key={i} d={`M${n1(x)},${n1(y)} h${n1(90 + rnd(i + 5) * 170)}`} stroke="#FFFFFF" strokeWidth={15} strokeLinecap="round" />; })}
      {Array.from({length: 12}, (_, i) => { const u = ((f * 1.6 + i * 2.4) % 14) / 14; return <circle key={i} cx={n1(690 + u * 380)} cy={n1(1160 - Math.sin(u * 2.6) * (60 + rnd(i) * 150))} r={n1(30 * (1 - u) + 7)} fill="#FFFFFF" stroke={T} strokeWidth={5} />; })}
      <Esquiadora f={f} x={mez(640, 560, f / 30)} y={1172 + b - k * 60} g={b * 0.4 - k * 26} susto={f > 20} />
      {f > 17 && <g transform={`translate(${n1(-60 + (f - 17) * 40)} 1180)`}><Dib o={9} q={[{d: 'M-90,20 L-60,-50 L-6,-74 L56,-40 L88,20 Z', c: '#6C7AA8'}]} /></g>}
      <Golpe x={400} y={1130} f={f - 24} r={60} c="#FFE75A" />
    </g></Pintado>
); };
const Cae: React.FC<PropsPlano> = ({f}) => { const u = f / 9, g = f - 9, [tx, ty] = temblor(g, 30), k = tramo(f, 12, 30); return (
  <Pintado><Cam x={mez(690, 560, k) + tx} y={mez(720, 930, k) + ty} z={mez(0.92, 1.16, k) + f * 0.001}>
    <Arroyo f={f} id="h6" agujero={g >= 0} gente={[]} s={g < 0 ? 0 : 190 * (1 - rebote(g, 0, 16))} ella={g < 0 ? null : {gesto: {ojos: g < 5 ? 'cerrados' : 'susto', boca: 'grito', mira: [-6, -5]}, mano: tramo(g, 9, 16)}} />
    {g < 0 && <Esquiadora f={f} x={mez(1130, 830, u)} y={mez(430, 690, u * u)} g={mez(-34, -128, u)} susto />}
    <Salpica x={665} y={870} f={g} n={18} /><Trozos x={665} y={850} f={g} n={12} v={1.1} /><Golpe x={665} y={850} f={g} r={120} n={12} />
  </Cam></Pintado>
); };

// ------------------------------------------------------------------ 6 · la agarran, tiran y no pueden
const Agarran: React.FC<PropsPlano> = ({f}) => { const L1 = 17, L2 = 25, d1 = 620 * (1 - lim(f / L1)), d2 = 800 * (1 - lim(f / L2)), s = -96 * tramo(f, 0, 21) + 66 * rebote(f, L2 - 1, L2 + 14) + Math.sin(f * 1.1) * (f > L2 ? 4 : 0), g = agarre(s), [tx, ty] = temblor(f - L2, 14); return (
  <Pintado><Cam x={690 + tx} y={752 + ty} z={1.12 + f * 0.0016}>
    <Arroyo f={f} id="h7" s={s} gente={[{ropa: VERDE, lado: 'd', dx: d1, k: tramo(f, L1 - 5, L1), anda: f < L1 ? -d1 / 400 : undefined, inc: f < L1 ? -0.35 : 0.8, gesto: f < L1 ? {ojos: 'susto', boca: 'grito'} : {suda: true}}, {ropa: MORADO, lado: 'i', dx: -d2, k: tramo(f, L2 - 5, L2), anda: f < L2 ? -d2 / 400 : undefined, inc: f < L2 ? -0.35 : 0.8, gesto: f < L2 ? {ojos: 'susto', boca: 'grito'} : {suda: true}}]} ella={{gesto: {ojos: 'susto', boca: 'grito'}}} />
    <Golpe x={g.d[1][0]} y={560} f={f - L1} r={80} c="#FFE75A" /><Golpe x={g.i[1][0]} y={530} f={f - L2} r={80} c="#FFE75A" /></Cam></Pintado>
); };
const Corriente: React.FC<PropsPlano> = ({f}) => { const s = 62 * tramo(f, 0, 9) - 118 * tramo(f, 13, 36) + Math.sin(f * 1.5) * 4; return (
  <Pintado><Cam x={612} y={990} z={1.02 + f * 0.0012}><Arroyo f={f} id="h8" s={s} vel={30} flechas={tramo(f, 8, 14)} gente={TIRAN.map((q) => ({...q, gesto: {suda: true, boca: f > 16 ? 'grito' : 'dientes', ojos: f > 18 && f % 20 < 12 ? 'susto' : 'fuerza'}}))} ella={{gesto: {ojos: 'susto', boca: 'grito', mira: [6, -4]}}} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 7 · llega ayuda, y la pala se dobla
const Ayuda: React.FC<PropsPlano> = ({f}) => { const x = (a: number, b: number, l: number) => mez(a, b, lim(f / l)), x1 = x(1960, 1390, 32), x2 = x(2220, 1640, 36); return (
  <Pintado><Cam x={1290 - f} y={700} z={1.14}><Arroyo f={f} id="h9" s={-20 + Math.sin(f) * 3} gente={[{...TIRAN[0], gesto: {ojos: 'susto', boca: 'grito', mira: [5, 0]}}]} encima={<g>
    <Persona f={f + 4} x={x2} ropa={ROJO2} anda={-(x2 - 1640) / 390} inc={-0.35} gesto={{ojos: 'susto', boca: 'grito'}} />
    <Persona f={f} x={x1} ropa={ROJO} anda={-(x1 - 1390) / 390} inc={-0.35} manos={[[x1 - 104, 584], [x1 + 10, 548]]} gesto={{ojos: 'susto', boca: 'grito'}} parte="cuerpo" />
    <Pala x={x1 - 292} y={646} g={72} /><Persona f={f} x={x1} ropa={ROJO} anda={-(x1 - 1390) / 390} inc={-0.35} manos={[[x1 - 104, 584], [x1 + 10, 548]]} parte="brazos" /></g>} /></Cam></Pintado>
); };
const GOLPES = [7, 21, 35];
const golpeo = (f: number, g: number[], alto: number) => { const p = g.find((q) => f <= q) ?? null; const prev = g.filter((q) => f > q).pop(); if (p === null) return prev !== undefined ? -alto * 0.25 * tramo(f, prev + 1, prev + 8) : 0; const a = prev ?? p - 14, u = lim((f - a) / (p - a)); return -alto * (u < 0.62 ? Math.sin((u / 0.62) * Math.PI / 2) : 1 - Math.pow((u - 0.62) / 0.38, 2)); };
const Dobla: React.FC<PropsPlano> = ({f}) => { const y = golpeo(f, GOLPES, 120), ult = GOLPES.filter((q) => f >= q).pop() ?? -99, d = tramo(f, 34, 38), [tx, ty] = temblor(f - ult, 12), h: [P2, P2] = [[176, 610 + y], [170, 520 + y]]; return (
  <Pintado><Cam x={262 + tx} y={800 + ty} z={1.2 + f * 0.0015}>
    <Arroyo f={f} id="h10" s={-20 + Math.sin(f) * 3} gente={[TIRAN[1]]} ella={{frio: 0.2, gesto: {ojos: f - ult < 6 ? 'cerrados' : 'susto', boca: 'o', mira: [-7, -3]}}} encima={<g>
      <Persona f={f} x={-26} flip={-1} ropa={ROJO} manos={h} inc={-0.2} gesto={f > 37 ? {ojos: 'susto', boca: 'o', mira: [-6, 7]} : {ojos: 'fuerza', boca: 'dientes'}} parte="cuerpo" />
      <Pala x={176} y={846 + y} d={d} g={-3} /><Persona f={f} x={-26} flip={-1} ropa={ROJO} manos={h} inc={-0.2} parte="brazos" />
      <Choque x={180} y={842} f={f - ult} r={84} /><Trozos x={180} y={836} f={f - ult} n={4} v={0.6} />
      <g strokeLinecap="round" opacity={tramo(f, 24, 30)}><path d="M516,872 V974 M494,890 L516,868 L538,890 M494,956 L516,978 L538,956" stroke={T} strokeWidth={24} fill="none" /><path d="M516,872 V974 M494,890 L516,868 L538,890 M494,956 L516,978 L538,956" stroke="#E2483D" strokeWidth={11} fill="none" /></g></g>} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 8-9 · cuánto aguanta
const TopoHielo: React.FC<PropsPlano> = ({f, voz}) => { const cam = {x: 312, y: 900, z: 1.5 + f * 0.002}; return (
  <><Pintado><Cam {...cam}><Arroyo f={f} id="h11" tarde={0.35} gente={[{...TIRAN[1], gesto: {ojos: 'cerrados', boca: 'dientes', suda: true}}]} s={Math.sin(f * 0.8) * 3} ella={{frio: 0.45, gesto: {ojos: 'calma', boca: 'floja', mira: [-6, -3]}}} /></Cam></Pintado>
    <Bicho q="topo" id="h11-t" cam={cam} en={[168, 846]} e={1.3} voz={voz} acciones={[{f: 0, accion: 'piensa', mira: [0.6, 1]}]} /></>
); };
const Cuarenta: React.FC<PropsPlano> = ({f}) => { const m = Math.round(40 * tramo(f, 2, 30)), a = m * 6, h = 0.45 + 0.4 * tramo(f, 0, 40), e = 1 + 0.12 * (1 - lim((f - 30) / 6)) * (f >= 30 ? 1 : 0); return (
  <Pintado><Cam x={286} y={985} z={2.3 + f * 0.004}><Arroyo f={f} id="h12" liso tarde={0.35 + f * 0.006} gente={[]} ella={{frio: h, mano: 1 - tramo(f, 26, 44) * 0.25, gesto: {ojos: f > 38 || (f > 22 && f < 27) ? 'cerrados' : 'calma', boca: 'floja', mira: [-4, 0]}}} /></Cam>
    <g transform="translate(236 330)"><Dib o={11} q={[{d: circ(0, 0, 128), c: '#FFFFFF'}]} /><path d={a <= 0 ? '' : `M0,0 V-108 A108,108 0 ${a > 180 ? 1 : 0} 1 ${n1(Math.sin((a * Math.PI) / 180) * 108)},${n1(-Math.cos((a * Math.PI) / 180) * 108)} Z`} fill="#7CCBF2" />{Array.from({length: 12}, (_, i) => <path key={i} d="M0,-112 V-94" transform={`rotate(${i * 30})`} stroke={T} strokeWidth={8} strokeLinecap="round" />)}<path d="M0,16 V-88" transform={`rotate(${a})`} stroke="#E2483D" strokeWidth={14} strokeLinecap="round" /><circle r={13} fill={T} /></g>
    <g transform={`translate(718 392) scale(${e.toFixed(3)})`}><Texto x={0} y={0} t={`${m} MIN`} size={168} borde={24} /></g></Pintado>
); };
const LATIDOS: [number, number][] = [[2, 0.34], [14, 0.28], [28, 0.16]];
const Para: React.FC<PropsPlano> = ({f}) => { const e = 1 + LATIDOS.reduce((q, [a, v]) => q + (f >= a ? v * Math.exp(-(f - a) / 3) * Math.sin(Math.min(1, (f - a + 1) / 3) * Math.PI * 0.6) : 0), 0), p = tramo(f, 32, 40); return (
  <Pintado><Cam x={mez(420, 404, p)} y={1075} z={1.86 + f * 0.003}><Arroyo f={f * (1 - p * 0.2)} id="h13" liso tarde={0.65} vel={11} s={-10 * p} gente={[]} ella={{frio: 0.85, corazon: e * mez(1.25, 1.1, p), parado: p, mano: 0.75 * (1 - tramo(f, 38, 54)), gesto: {ojos: 'cerrados', boca: 'floja'}, giro: -58 - 14 * tramo(f, 38, 54)}} /></Cam>
    <rect x={0} y={0} width={1080} height={1920} fill="#0E1B4A" opacity={0.3 * p} /></Pintado>
); };

// ------------------------------------------------------------------ 10 · rompen el hielo, más abajo
const PUNTA = [9, 24, 41];
const Rompe: React.FC<PropsPlano> = ({f}) => { const y = golpeo(f, PUNTA, 150), roto = f >= 41, ult = PUNTA.filter((q) => f >= q).pop() ?? -99, [tx, ty] = temblor(f - ult, roto ? 30 : 12), hy = roto ? 60 : y, h: [P2, P2] = [[-62, 600 + hy], [-66, 510 + hy]]; return (
  <Pintado><Cam x={14 + tx} y={826 + ty} z={1.24 + f * 0.0016}>
    <Arroyo f={f} id="h14" tarde={0.5} s={-14} gente={[]} hueco={roto ? 1 : 0} ella={{frio: 0.9, mano: 0, gesto: {ojos: 'cerrados', boca: 'floja'}, giro: -72}} encima={<g>
      <Persona f={f} x={-262} flip={-1} ropa={ROJO2} manos={h} inc={-0.2} gesto={{ojos: 'fuerza', boca: roto ? 'grito' : 'dientes'}} parte="cuerpo" />
      <Pala x={-60} y={(roto ? 906 : 846 + y)} tipo="jardin" /><Persona f={f} x={-262} flip={-1} ropa={ROJO2} manos={h} inc={-0.2} parte="brazos" />
      {!roto && ult > 0 && <path d={ult === 9 ? 'M-60,858 L-40,900 L-70,930' : 'M-60,858 L-40,900 L-70,930 L-50,976 M-40,900 L20,924 M-60,872 L-130,908 L-140,950'} stroke={T} strokeWidth={9} fill="none" strokeLinejoin="round" strokeLinecap="round" />}
      <Choque x={-60} y={850} f={f - ult} r={roto ? 130 : 84} n={roto ? 9 : 6} /><Trozos x={-60} y={840} f={f - ult} n={roto ? 16 : 5} v={roto ? 1.1 : 0.7} />{roto && <Salpica x={-60} y={880} f={f - 41} n={8} />}</g>} /></Cam></Pintado>
); };
const Sacan: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 15), dy = 150 * (1 - k), S: P2 = [-96, 700 + dy], H: P2 = [-150, 604 + dy], hz: P2 = [-226, 724 + dy], hd: P2 = [6, 716 + dy], manga = tinte(CHAQ, '#8FB7D8', 0.3); return (
  <Pintado><Cam x={-80} y={800} z={1.1 + f * 0.002}><Arroyo f={f} id="h15" tarde={0.5} ella={null} gente={[]} hueco={1} agujero={false} bolsa={false} encima={<g>
    <Persona f={f} x={-400} flip={-1} ropa={ROJO} manos={[hz, [hz[0] + 40, hz[1] + 50]]} inc={0.8} gesto={{ojos: 'fuerza', boca: 'dientes', suda: true}} parte="cuerpo" /><Persona f={f + 6} x={236} ropa={ROJO2} manos={[hd, [hd[0] - 44, hd[1] + 60]]} inc={0.8} gesto={{ojos: 'fuerza', boca: 'dientes', suda: true}} parte="cuerpo" />
    <clipPath id="h15-recorte"><rect x={-800} y={-200} width={1600} height={1160} /></clipPath>
    <g clipPath="url(#h15-recorte)"><Dib q={[{d: lin([-40, 920 + dy], [-22, 1300]), c: PANT, w: 74}, {d: lin(S, [-46, 900 + dy]), c: manga, w: 112}]} />
      <Dib q={[{d: lin([S[0] - 24, S[1]], [S[0] - 70, S[1] + 60], hz), c: manga, w: 44}, {d: lin([S[0] + 34, S[1] - 6], [S[0] + 86, S[1] + 50], hd), c: manga, w: 44}]} /><CabezaElla f={0} x={H[0]} y={H[1]} g={-6} frio={0.9} suelto={0} gesto={{ojos: 'cerrados', boca: 'floja'}} /></g>
    <path d="M-184,958 q30,-14 60,0 t60,0 t60,0 t60,0" stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" />
    {Array.from({length: 7}, (_, i) => { const u = ((f + i * 4) % 14) / 14; return <path key={i} d={`M${n1(-150 + i * 34)},${n1(800 + dy + u * 140)} q-8,16 0,20 q8,-4 0,-20 Z`} fill="#9FE0FF" stroke={T} strokeWidth={4} opacity={1 - u} />; })}
    <Persona f={f} x={-400} flip={-1} ropa={ROJO} manos={[hz, [hz[0] + 40, hz[1] + 50]]} inc={0.8} parte="brazos" /><Persona f={f + 6} x={236} ropa={ROJO2} manos={[hd, [hd[0] - 44, hd[1] + 60]]} inc={0.8} parte="brazos" /></g>} /></Cam></Pintado>
); };
const Camilla: React.FC<PropsPlano> = ({f, voz}) => { const cam = {x: 470, y: 1010, z: 1.0 + f * 0.002}; return (
  <><Pintado><Cam {...cam}><g transform="translate(0 210)"><Cielo id="h16" tarde={0.6} /></g>
    <Dib o={11} q={[{d: 'M-900,1075 Q-300,1040 300,1066 T1500,1058 T2600,1070 V2600 H-900 Z', c: '#D5E8F8'}]} />{[[120, 1420, 300], [620, 1540, 360], [-60, 1640, 260], [760, 1370, 180]].map(([x, y, w], i) => <path key={i} d={`M${x},${y} h${w}`} stroke="#F4FAFF" strokeWidth={15} strokeLinecap="round" />)}
    {/* trineo de rescate */}
    <ellipse cx={420} cy={1330} rx={430} ry={30} fill="#A9C6E4" />
    <Dib o={9} q={[{d: 'M10,1200 H800 Q880,1200 892,1130 Q912,1316 800,1316 H90 Q10,1316 10,1200 Z', c: '#E2483D'}, {d: 'M60,1330 H820', c: '#7E8CAE', w: 16}]} />
    <Dib q={[{d: 'M54,1130 Q56,1096 104,1098 H236 V1204 H54 Z', c: '#FFFFFF'}]} />
    <CabezaElla f={0} x={186} y={1080} g={-70} frio={0.95} suelto={0} gesto={{ojos: 'cerrados', boca: 'floja'}} />
    <Dib q={[{d: 'M256,1206 Q250,1106 330,1092 Q470,1060 600,1110 Q700,1086 776,1104 Q822,1120 816,1206 Z', c: '#FFD23C'}]} /><path d="M400,1092 V1204 M610,1112 V1204" stroke="#E2483D" strokeWidth={26} />
  </Cam></Pintado>
    <Bicho q="topo" id="h16-t" cam={cam} en={[806, 1410]} e={1.06} ade={24} voz={voz} acciones={[{f: 0, accion: 'piensa', mira: [-0.9, 0.2]}]} /></>
); };

// ------------------------------------------------------------------ 18-19 · el amigo, y la vuelta al principio
const Amigo: React.FC<PropsPlano> = ({f, voz}) => { const cam = {x: 734, y: 720, z: 1.2 + f * 0.002}; return (
  <><Pintado><Cam {...cam}><Arroyo f={f} id="h17" s={Math.sin(f * 0.9) * 4} gente={[{...TIRAN[0], gesto: {ojos: 'fuerza', boca: 'dientes', suda: true}}]} /></Cam></Pintado>
    <Bicho q="topo" id="h17-t" cam={cam} en={[492, 846]} e={1.06} ade={24} voz={voz} acciones={[{f: 0, accion: 'piensa', mira: [1, -0.3]}]} /></>
); };
/** acaba exactamente en el encuadre y la pose del fotograma 0 */
const Final: React.FC<PropsPlano> = ({f, dur}) => { const k = tramo(f, 4, dur - 3), q = Math.max(0, dur - 1 - f); return (
  <Pintado><Cam x={mez(860, CAM0.x, k)} y={mez(590, CAM0.y, k)} z={Math.exp(mez(Math.log(1.9), Math.log(CAM0.z), k))}><Arroyo f={-q} id="h18" s={tironHielo(0) + Math.sin(q * 0.35) * 14 * lim(q / 10)} gente={TIRAN} ella={{gesto: {ojos: 'susto', boca: 'grito', mira: [-4, -5]}}} /></Cam></Pintado>
); };

export {pielFria};
/** portada: la imagen del gancho, bajada para dejar el cielo al texto (regla 11) */
const Portada: React.FC<PropsPlano> = () => (
  <Pintado><Cam x={634} y={506} z={0.97}><Arroyo f={8} id="h30" s={34} gente={TIRAN} ella={{gesto: {ojos: 'susto', boca: 'grito', mira: [-4, -5]}}} /></Cam></Pintado>
);
export const PLANOS_HIELO: Record<string, React.FC<PropsPlano>> = {hielo_portada: Portada, hielo_f0: F0, hielo_cara: CaraHielo, hielo_tiran: Tiran, hielo_respira: Respira, hielo_bolsa: Bolsa, hielo_esquia: Esquia, hielo_cae: Cae, hielo_agarran: Agarran, hielo_corriente: Corriente,
  hielo_ayuda: Ayuda, hielo_pala: Dobla, hielo_topo: TopoHielo, hielo_cuarenta: Cuarenta, hielo_para: Para, hielo_rompe: Rompe, hielo_sacan: Sacan, hielo_camilla: Camilla, hielo_amigo: Amigo, hielo_final: Final};
