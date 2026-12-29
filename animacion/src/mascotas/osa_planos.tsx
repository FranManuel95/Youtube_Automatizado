// Short 34: planos de las frases 1 a 10. El bosque, la osa y él están en `osa_set.tsx`. Él, siempre a la izquierda; la osa llega siempre por la derecha.
import React from 'react';
import {AZUL, Aliento, Bosque, CabezaF, Dib, FondoO, HOMBRE, Hombre, Mata, NubeS, Osa, OsaFrente, Osezno, P2, Pino, Polvo, PropsOsa, PropsTumbado, Roto, SPRAY, SUELO, Sombra, T, Tierra, Tumbado, circ, lin, pinoC} from './osa_set';
import {Persona, Ropa} from './hielo_set';
import {Golpe, Texto, temblor} from './piloto_escenas';
import {Cam} from './piloto_planos';
import {PLANOS_OSA_2} from './osa_planos2';
import {Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tinte, tramo} from './pintura';

// ------------------------------------------------------------------ piezas compartidas
const OE = 1.26, TE = 1.42;
/** punto de la boca de la osa en las coordenadas de `Tumbado`, para que el brazo acabe entre los dientes */
export const enBoca = (cab: [number, number, number], ox: number, ex: number, u = 0.86): P2 => { const a = (cab[2] * Math.PI) / 180, px = -196 * u * 1.12, py = 40 * 1.12, wx = ox + (cab[0] + px * Math.cos(a) - py * Math.sin(a)) * OE, wy = SUELO + (cab[1] + px * Math.sin(a) + py * Math.cos(a)) * OE; return [(wx - ex) / TE, (wy - SUELO - 14) / TE]; };
export type PropsEncima = {f: number; id: string; d?: number; osa?: Partial<PropsOsa>; el?: Partial<PropsTumbado>; X?: number; dx?: number; liso?: boolean; muerde?: boolean; crias?: boolean; detras?: React.ReactNode; children?: React.ReactNode};
/** la osa encima de él: el cuerpo detrás, él en medio y la cabeza con la pata de delante por encima. `muerde` = lleva la manga entre los dientes */
export const Encima: React.FC<PropsEncima> = ({f, id, d = 1, osa = {}, el = {}, X = 400, dx = 0, liso, muerde, crias, detras, children}) => {
  const o: PropsOsa = {f, x: X + 330 + dx, e: OE, cab: [-236, -330, -26], mancha: true, pies: [[-104, 26], [40, -30], [470, 10], [560, -14]], ...osa}, mano = muerde ? enBoca(o.cab!, o.x, X) : undefined;
  return <Bosque f={f} id={id} d={d} liso={liso}>{detras}{crias && <g><Osezno f={f} x={1330} y={1292} cab={[-150, -430, 0]} mancha={false} /><Osezno f={f + 20} x={1560} y={1304} cab={[-150, -400, 6]} /></g>}<Sombra x={X + 560 + dx} rx={560} o={0.26} /><Osa {...o} parte="cuerpo" /><Tumbado f={f} x={X} e={TE} roto mano={mano} {...el} /><Osa {...o} parte="cabeza" />{children}</Bosque>;
};
const ROPA: Ropa = {abrigo: AZUL, pantalon: HOMBRE.pantalon, gorro: AZUL, piel: HOMBRE.piel, pelo: HOMBRE.pelo};
/** él de cuerpo entero, andando hacia la izquierda; `x`, `y` = pies; alto ≈ 505·e */
export const Andante: React.FC<{f: number; x: number; y?: number; e?: number; anda?: number; flip?: 1 | -1; roto?: boolean; gesto?: {ojos?: 'susto' | 'calma' | 'fuerza' | 'firme' | 'cerrados'; boca?: 'o' | 'floja' | 'leve' | 'dientes' | 'grito'; mira?: P2; suda?: boolean}; giro?: number; inc?: number; manos?: [P2, P2]}> = ({f, x, y = SUELO, e = 1, anda, flip = 1, roto, gesto = {ojos: 'calma', boca: 'leve'}, giro = 0, inc = -0.24, manos}) => {
  const w = (anda ?? 0) * Math.PI * 2, by = anda === undefined ? 0 : -Math.abs(Math.sin(w)) * 12, hx = 74 * inc, m: [P2, P2] = manos ?? (anda === undefined ? [[hx - 30, -150], [hx + 46, -152]] : [[hx - 92 * Math.cos(w), -232 + by], [hx + 92 * Math.cos(w), -232 + by]]);
  return (
    <g transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(flip * e * 1000)}e-3 ${e})`}>
      <Dib q={[{d: `M${n1(hx + 14)},${n1(-368 + by)} Q${n1(hx + 118)},${n1(-392 + by)} ${n1(hx + 130)},${n1(-300 + by)} Q${n1(hx + 134)},${n1(-212 + by)} ${n1(hx + 60)},${n1(-198 + by)} L${n1(hx)},${n1(-210 + by)} Z`, c: '#F6C76A'}]} />
      <Persona f={f} x={0} y={0} ropa={ROPA} anda={anda} inc={inc} gesto={gesto} giro={giro} manos={m} tocado={roto ? <Tierra /> : <g />} />
      {roto && <g><Roto x={(hx + m[0][0]) / 2 + 20} y={(-338 + m[0][1]) / 2 + by * 0.5 - 14} g={70} e={0.8} /><Roto x={mez(hx, m[0][0], 0.82) + 8} y={mez(-338, m[0][1], 0.82)} g={100} e={0.72} /></g>}
    </g>
  );
};
/** travelling con él al paso: el suelo corre a la velocidad de los pies */
export const Paseo: React.FC<{f: number; id: string; v: number; e: number; d?: number; x?: number; roto?: boolean; gesto?: React.ComponentProps<typeof Andante>['gesto']; giro?: number; detras?: React.ReactNode; inc?: number}> = ({f, id, v, e, d = 0, x = 460, roto, gesto, giro, detras, inc}) => <Bosque f={f} id={id} d={d} corre={f * v}>{detras}<Sombra x={x} rx={150 * e} /><Andante f={f} x={x} y={SUELO + 40} e={e} anda={(f * v) / (392 * e)} roto={roto} gesto={gesto} giro={giro} inc={inc} /></Bosque>;

// ------------------------------------------------------------------ 1 · «¡No hagas ruido!»
export const CAM0 = {x: 522, y: 905, z: 1.04};
const F0: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={CAM0.x - f * 0.6} y={CAM0.y + f * 0.9} z={CAM0.z + f * 0.0036}><Encima f={f} id="o0" osa={{abre: 15 + Math.sin(f * 0.3) * 4, cab: [-236, mez(-352, -322, tramo(f, 0, 30)), -26], oreja: -8 * tramo(f, 14, 20)}} el={{gesto: {ojos: 'susto', boca: 'floja', mira: [6, -7]}, tiembla: 1.4}} /></Cam></Pintado>;

// ------------------------------------------------------------------ 2 · «Esto pasó de verdad: un hombre va solo por el monte y una osa con crías se le echa encima»
const Solo: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={560 - f * 0.4} y={900} z={0.86 + f * 0.0008}><Paseo f={f} id="o1" v={7} e={0.92} x={600} />
    <Pino x={-170 + f * 3.4} y={1760} e={2.8} c={pinoC(0.25)} o={11} /><Pino x={1180 + f * 3.4} y={1780} e={3.0} c={pinoC(0.25)} o={11} /></Cam></Pintado>
);
const Crias: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 7, 18); return (
  <Pintado><Cam x={650} y={985} z={0.98 + f * 0.002}><Bosque f={f} id="o2" hueco={[0, 1000]}><Sombra x={960} rx={480} />
    <Osa f={f} x={720} e={1.1} cab={[-206, mez(-250, -520, k), mez(-34, 2, k)]} animo={f < 10 ? 'curioso' : 'alerta'} mira={[-8, 1]} oreja={-10 * k} />
    <Osezno f={f} x={960} y={1350} e={1.12} cab={[-150, mez(-300, -430, k), 0]} mira={[-8, 1]} /><Osezno f={f + 9} x={420} y={1396} e={1.16} cab={[-150, mez(-280, -440, rebote(f, 11, 21)), 0]} mira={[-8, 1]} /></Bosque></Cam></Pintado>
); };
const Carga: React.FC<PropsPlano> = ({f, dur}) => { const u = Math.pow(lim(f / (dur - 2)), 1.7), e = mez(0.62, 2.5, u); return (
  <Pintado><Cam x={540 + Math.sin(f * 1.7) * 12 * u} y={960 + Math.cos(f * 2.1) * 12 * u} z={1}><Bosque f={f} id="o3" hueco={[180, 820]}><Sombra x={540} y={mez(1306, 1720, u)} rx={260 * e} />
    <OsaFrente f={f} x={540} y={mez(1306, 1880, u)} e={e} boca={0.35 + 0.65 * u} galope={f / 13} cy={u * 40} />
    {[0, 1, 2].map((i) => <Polvo key={i} x={540 + (i - 1) * 260 * e} y={mez(1310, 1800, u)} f={(f * 1.3 + i * 5) % 16} e={0.9 * e} />)}</Bosque></Cam></Pintado>
); };

// ------------------------------------------------------------------ 3 · «El espray para osos no la ha frenado»
const Bote: React.FC<{x: number; y: number; e?: number; g?: number}> = ({x, y, e = 1, g = 0}) => <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`}><Dib q={[{d: 'M-24,-62 H24 Q30,-62 30,-52 V54 Q30,64 20,64 H-20 Q-30,64 -30,54 V-52 Q-30,-62 -24,-62 Z', c: '#FFFFFF'}, {d: 'M-14,-92 H34 V-66 H-14 Z', c: '#3A4270'}]} /><rect x={-30} y={-26} width={60} height={44} fill="#E2483D" /></g>;
const Espray: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 2, 24), c = f < 28 ? 0 : tramo(f, 24, 42); return (
  <Pintado><Cam x={560} y={960} z={1.02 + f * 0.001}><Bosque f={f} id="o4" hueco={[200, 1100]}>
    <Sombra x={990} rx={330} /><Osa f={f} x={mez(1240, 980, tramo(f, 0, 40))} anda={f / 15} e={0.98} cab={[-216, -400, -8]} abre={18} />
    <NubeS x={mez(660, 800, k)} y={870} k={0.18 + 0.72 * k} f={f} o={0.95} />
    {[0, 1, 2].map((i) => <path key={i} d={lin([548, 806 + (i - 1) * 8], [mez(560, 760, k), 806 + (i - 1) * 90 * k])} stroke={SPRAY} strokeWidth={26} strokeLinecap="round" />)}
    <Hombre f={f} x={226} y={912} e={1.5} flip={-1} g={-3 + c * 8} piernas quietas gesto={{ojos: f < 26 ? 'fuerza' : 'susto', boca: f < 26 ? 'dientes' : 'grito', mira: [-6, 0]}} manos={[[-168, -22], [-140, 24]]} /><Bote x={504} y={866} g={6} e={1.1} /></Bosque></Cam></Pintado>
); };
const Atraviesa: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 1, 13), [tx, ty] = temblor(f - 3, 20); return (
  <Pintado><rect x={-100} y={-100} width={1280} height={2120} fill={SPRAY} />{Array.from({length: 16}, (_, i) => <circle key={i} cx={n1(rnd(i) * 1080)} cy={n1(rnd(i + 20) * 1920)} r={n1(130 + rnd(i + 5) * 170)} fill={i % 2 ? '#FFB866' : '#F2852A'} opacity={0.75} />)}
    <g transform={`translate(${n1(tx)} ${n1(ty)})`}><CabezaF x={540} y={mez(900, 830, k)} e={mez(1.2, 3.05, k) + f * 0.012} boca={0.2 + 0.8 * tramo(f, 2, 10)} mancha g={Math.sin(f * 0.5) * 3} /></g>
    <Dib q={[[-40, 1500, 210], [170, 1640, 200], [420, 1730, 180], [700, 1730, 190], [930, 1620, 210], [1120, 1480, 200], [-60, 360, 170], [90, 180, 160], [1010, 200, 170], [1130, 400, 160]].map(([x, y, r], i) => ({d: circ(x + (x < 540 ? -1 : 1) * k * 60, y + Math.sin(f * 0.2 + i) * 10, r), c: i % 2 ? SPRAY : '#FFB866'}))} /></Pintado>
); };

// ------------------------------------------------------------------ 4 · «Se tumba boca abajo y se tapa la nuca»
const Tumba: React.FC<PropsPlano> = ({f}) => { const k = lim(f / 9), cae = k * k; return (
  <Pintado><Cam x={508} y={1010} z={1.04}><Bosque f={f} id="o6" hueco={[500, 1100]}>
    <Sombra x={mez(1500, 1090, tramo(f, 0, 32))} rx={360} /><Osa f={f} x={mez(1420, 1010, tramo(f, 0, 32))} anda={f / 15} e={1.1} mancha cab={[-216, -390, -8]} abre={20} />
    <Sombra x={400} rx={320 * k} />
    {f < 9 ? <Hombre f={f} x={mez(420, 280, cae)} y={mez(880, 1190, cae)} e={1.42} g={mez(-10, -78, cae)} piernas quietas gesto={{ojos: 'susto', boca: 'grito', mira: [6, 0]}} manos={[[-110, -90], [-20, -110]]} />
      : <Tumbado f={f} x={400} e={TE} nuca={0} gesto={{ojos: 'fuerza', boca: 'dientes'}} />}
    <Polvo x={250} y={1345} f={f - 9} e={1} n={7} /></Bosque></Cam></Pintado>
); };
const Nuca: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 2, 12), v = tramo(f, 10, 30); return (
  <Pintado><Cam x={250} y={1150} z={2.1 + f * 0.003}><Encima f={f} id="o7" d={0} dx={mez(760, 150, v)} osa={{cab: [-236, mez(-420, -370, v), -18], abre: 14, pies: [[-60, 26], [60, -30], [470, 10], [560, -14]]}} el={{roto: false, nuca: k, gesto: {ojos: f < 14 ? 'fuerza' : 'susto', boca: f < 14 ? 'dientes' : 'floja', mira: [6, -6]}, tiembla: 1}} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 5 · «La osa le muerde los brazos… hasta que, de pronto, se va»
const tira = (f: number, a: number) => Math.sin(f * 0.75) * a;
const Muerde: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 6), cab: [number, number, number] = [-236 + tira(f, 26) * k, mez(-430, -330, k) - Math.abs(tira(f, 16)) * k, -26 + tira(f, 5) * k]; return (
  <Pintado><Cam x={520} y={980 + k * 12} z={1.16}><Encima f={f} id="o8" d={0} osa={{cab, abre: 9, animo: 'duro'}} muerde={f > 4} el={{roto: f > 8, gesto: {ojos: 'fuerza', boca: 'dientes'}, tiembla: 3 * k, giro: tira(f, 3)}}><Golpe x={236} y={1040} f={f - 5} r={60} n={9} c="#FFD23C" /></Encima></Cam></Pintado>
); };
const Dolor: React.FC<PropsPlano> = ({f}) => { const cab: [number, number, number] = [-236 + tira(f, 24), -330 - Math.abs(tira(f, 14)), -26 + tira(f, 5)]; return (
  <Pintado><Cam x={232} y={1140} z={2.2 + f * 0.004}><Encima f={f} id="o9" d={0} osa={{cab, abre: 9}} muerde el={{gesto: {ojos: 'fuerza', boca: f % 22 < 13 ? 'dientes' : 'grito', suda: true}, tiembla: 3, giro: tira(f, 3)}} /></Cam></Pintado>
); };
const SeVa: React.FC<PropsPlano> = ({f, dur}) => { const u = lim(f / dur); return (
  <Pintado><Cam x={650} y={985} z={0.8}><Bosque f={f} id="oa" hueco={[820, 1500]}>
    <Sombra x={mez(760, 1160, u)} rx={350} /><Osa f={f} x={mez(940, 1360, u)} e={0.98} flip={-1} mancha anda={f / 30} cab={[-206, -420, -4]} animo="curioso" />
    <Sombra x={330} rx={310} /><Tumbado f={f} x={330} e={1.3} roto gesto={{ojos: 'cerrados', boca: 'floja'}} />
    <Osezno f={f} x={mez(1000, 1420, u)} y={1400} e={1.2} flip={-1} anda={f / 13} cab={[-150, -400, 0]} /><Osezno f={f} x={mez(760, 1210, u)} y={1424} e={1.2} flip={-1} anda={f / 13 + 0.4} cab={[-150, -400, 0]} /></Bosque></Cam></Pintado>
); };

// ------------------------------------------------------------------ 6 · «Que no vuelva…» (Topo, en off sobre él)
const UnOjo: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={226} y={1186} z={2.6 + f * 0.004}><Bosque f={f} id="ob"><Sombra x={400} rx={360} /><Tumbado f={f} x={400} e={TE} roto gesto={{ojos: 'sueno', cierre: mez(1, 0.12, tramo(f, 8, 18)), boca: 'floja', mira: [mez(-6, 8, tramo(f, 22, 30)), -3]}} tiembla={0.7} /></Bosque></Cam></Pintado>
);

// ------------------------------------------------------------------ 7 · «Se levanta. El coche está a casi cinco kilómetros»
const Levanta: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 14); return (
  <Pintado><Cam x={530} y={900} z={1.36}><Bosque f={f} id="oc"><Hombre f={f} roto x={mez(440, 500, k)} y={mez(1400, 860, k) + Math.sin(f * 0.5) * 5} e={1.72} g={mez(-30, -4, k)} flip={-1} piernas quietas gesto={{ojos: 'susto', boca: f % 16 < 9 ? 'o' : 'floja', mira: [-7, 0], suda: true}} manos={[[-128, 78], [-104, 34]]} /></Bosque></Cam></Pintado>
); };
/** el sendero visto desde arriba, de donde está él a donde está el coche */
const VIA: P2[] = [[250, 590], [520, 640], [800, 690], [830, 830], [560, 880], [290, 930], [260, 1070], [500, 1130], [740, 1170], [830, 1290]];
const via = () => VIA.slice(1).reduce((s, p, i) => { const a = VIA[Math.max(0, i - 1)], b = VIA[i], d = VIA[Math.min(VIA.length - 1, i + 2)]; return `${s} C${n1(b[0] + (p[0] - a[0]) / 6)},${n1(b[1] + (p[1] - a[1]) / 6)} ${n1(p[0] - (d[0] - b[0]) / 6)},${n1(p[1] - (d[1] - b[1]) / 6)} ${p[0]},${p[1]}`; }, `M${VIA[0][0]},${VIA[0][1]}`);
const Mapa: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 6, 48), d = via(); return (
  <Pintado><rect x={-100} y={-100} width={1280} height={2120} fill="#6FBF86" />
    {Array.from({length: 74}, (_, i) => { const x = rnd(i) * 1120 - 20, y = 330 + (i / 74) * 1500; const cerca = VIA.some(([a, b], j) => { const [c, e] = VIA[Math.max(0, j - 1)]; return [0, 0.25, 0.5, 0.75].some((u) => Math.hypot(mez(c, a, u) - x, mez(e, b, u) - y + 60) < 118); }); return cerca || (x < 420 && y < 640) ? null : <Pino key={i} x={x} y={y} e={0.32 + rnd(i + 3) * 0.12} c={pinoC(0, i % 2 ? 0 : 1)} o={13} />; })}
    <path d={d} stroke={T} strokeWidth={74} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke="#F3DAAA" strokeWidth={56} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke="#E2483D" strokeWidth={17} fill="none" strokeLinecap="round" pathLength={100} strokeDasharray={`${n1(k * 100)} 200`} />
    <g transform={`translate(830 1300) scale(${n1((0.6 + 0.4 * rebote(f, 40, 50)) * 1000)}e-3)`}><CocheMini /></g>
    <g transform="translate(240 604) scale(0.44)"><Andante f={f} x={0} y={0} roto gesto={{ojos: 'susto', boca: 'o', mira: [5, 5]}} flip={-1} /></g>
    <Texto x={560} y={318} t="CASI 5 KM" size={mez(60, 148, rebote(f, 12, 22))} c="#FFD23C" borde={30} /></Pintado>
); };
/** todoterreno de perfil, morro a la izquierda; origen = centro a ras de suelo; ≈ 330 de ancho */
export const CocheMini: React.FC<{giro?: number; c?: string}> = ({giro = 0, c = '#FFFFFF'}) => <g><Dib q={[{d: 'M-160,-34 V-88 Q-158,-104 -138,-106 L-84,-112 L-44,-172 Q-36,-184 -20,-184 H120 Q142,-184 146,-164 L160,-100 V-34 Z', c}]} /><path d="M-66,-114 L-30,-166 H34 V-114 Z M52,-114 V-166 H118 L134,-114 Z" fill="#46508A" stroke={T} strokeWidth={7} strokeLinejoin="round" /><path d="M-158,-60 H158" stroke={tinte(c, T, 0.22)} strokeWidth={12} />{[-96, 98].map((x) => <g key={x} transform={`translate(${x} -34) rotate(${n1(giro)})`}><Dib q={[{d: circ(0, 0, 40), c: '#3A4270'}]} /><circle r={18} fill="#C9D2E8" /><path d="M-14,0 H14" stroke={T} strokeWidth={6} /></g>)}<rect x={-168} y={-88} width={20} height={22} rx={6} fill="#FFD23C" stroke={T} strokeWidth={6} /></g>;

// ------------------------------------------------------------------ 8 · «Baja deprisa, pero a los pocos minutos algo sale justo detrás de él»
const Baja: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={480} y={1010} z={1.02}><Paseo f={f} id="od" v={24} e={1.36} d={0.35} roto gesto={{ojos: 'susto', boca: f % 14 < 8 ? 'o' : 'dientes', mira: [f > 14 ? 7 : -5, 0], suda: true}} giro={f > 14 ? 8 : 0} inc={-0.4} /></Cam></Pintado>;
const Botas: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={480} y={1236} z={2.15}><Paseo f={f + 8} id="oe" v={24} e={1.36} d={0.6} roto inc={-0.4} detras={<Mata x={900 - f * 2} y={1270} e={1.3} c={pinoC(0.6)} mueve={f > 14 ? Math.sin(f * 1.6) * 10 : 0} />} /></Cam></Pintado>;
const Detras: React.FC<PropsPlano> = ({f}) => { const s = rebote(f, 14, 34), ve = f > 44; return (
  <Pintado><Cam x={560} y={930} z={1.02 + f * 0.0012}><Bosque f={f} id="of" d={1} hueco={[520, 1300]} matas={false}>
    <clipPath id="of-mata"><rect x={300} y={-200} width={1200} height={1480} /></clipPath>
    <g clipPath="url(#of-mata)"><g style={{filter: 'brightness(0.34) saturate(0.7)'}}><OsaFrente f={f} x={800} y={mez(1640, 1290, s)} e={1.02} boca={0} animo="duro" cy={Math.sin(f * 0.16) * 6} /></g></g>
    {s > 0.5 && [-66, 66].map((k) => <circle key={k} cx={800 + k * 1.14} cy={mez(1640, 1290, s) + (-420 - 46 * 1.12 + Math.sin(f * 0.16) * 6) * 1.02 + 5} r={15} fill="#FFE75A" />)}
    {[610, 830, 1050].map((x, i) => <Mata key={x} x={x} y={1290 + (i % 2) * 22} e={1.5} c={pinoC(1, i === 1 ? 1 : 0)} mueve={f > 6 ? Math.sin(f * 1.5 + i) * 12 * (1 - tramo(f, 34, 46)) : 0} />)}
    <Hombre f={f} roto x={268} y={930 + (ve ? 0 : -Math.abs(Math.sin(f * 0.32)) * 16)} e={1.62} piernas quietas gesto={ve ? {ojos: 'susto', boca: 'o', mira: [9, 0]} : {ojos: 'calma', boca: 'floja', mira: [-7, 0], suda: true}} giro={ve ? 5 : -3} manos={ve ? [[-96, 40], [92, 44]] : [[-104, 70 + Math.sin(f * 0.32) * 26], [96, 74 - Math.sin(f * 0.32) * 26]]} /></Bosque></Cam></Pintado>
); };

// ------------------------------------------------------------------ 9 · «Es la misma osa»
const Misma: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 0, 14); return (
  <Pintado><FondoO /><CabezaF x={540} y={900 + Math.sin(f * 0.2) * 6} e={mez(2.3, 2.95, k) + f * 0.006} mancha animo="duro" mira={[0, 7]} oreja={-6} />
    <Aliento x={430} y={1160} f={f} e={2} dx={-6} dy={5} /><Aliento x={650} y={1160} f={f + 4} e={2} dx={6} dy={5} />
    <Mata x={mez(330, 40, k)} y={1800} e={3.6} c={pinoC(1)} mueve={Math.sin(f * 0.9) * 5 * (1 - tramo(f, 12, 24))} /><Mata x={mez(760, 1060, k)} y={1810} e={3.8} c={pinoC(1, 1)} mueve={Math.sin(f * 0.9 + 1) * 5 * (1 - tramo(f, 12, 24))} /></Pintado>
); };
// ------------------------------------------------------------------ 10 · «¡Otra vez no!» (Chispa, en off sobre él)
const OtraVez: React.FC<PropsPlano> = ({f}) => (
  <Pintado><FondoO c="#5E8FA8" c2="#3D6480" /><g strokeLinecap="round">{Array.from({length: 14}, (_, i) => { const a = (i / 14) * Math.PI * 2 + 0.2, r = 760 + rnd(i) * 80; return <path key={i} d={lin([540 + Math.cos(a) * r, 860 + Math.sin(a) * r], [540 + Math.cos(a) * 1500, 860 + Math.sin(a) * 1500])} stroke="#CFE7F2" strokeWidth={34} opacity={0.8} />; })}</g>
    <Hombre f={f} roto x={520 + Math.sin(f * 1.9) * 6} y={1330} e={3.5 + f * 0.008} gesto={{ojos: 'susto', boca: f < 5 ? 'o' : 'grito', mira: [mez(-6, 9, tramo(f, 0, 6)), 1], suda: true}} giro={mez(-6, 9, tramo(f, 0, 6))} abiertas manos={[[-124, -10], [118, -24]]} /></Pintado>
);

export const PLANOS_OSA: Record<string, React.FC<PropsPlano>> = {...PLANOS_OSA_2, osa_f0: F0, osa_solo: Solo, osa_crias: Crias, osa_carga: Carga, osa_espray: Espray, osa_atraviesa: Atraviesa, osa_tumba: Tumba, osa_nuca: Nuca, osa_muerde: Muerde, osa_dolor: Dolor, osa_seva: SeVa, osa_ojo: UnOjo, osa_levanta: Levanta, osa_mapa: Mapa, osa_baja: Baja, osa_botas: Botas, osa_detras: Detras, osa_misma: Misma, osa_otravez: OtraVez};
