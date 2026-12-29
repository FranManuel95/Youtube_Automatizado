// Short 35: el ala delta sin enganchar (Interlaken, Suiza, octubre de 2018). El decorado: un ala roja y blanca vista un poco de frente, siempre la misma, volando hacia la izquierda.
// El turista es lo único amarillo, y amarilla es también la cinta que debía sujetarlo: con el gancho suelto, balanceándose, en todos los planos. El piloto, morado.
// Nada copiado del vídeo original: ni encuadres ni ropa. Personas genéricas y sin nombres.
import React from 'react';
import {Abierta, Dib, Mano, Nube, P2, T, circ, lin} from './piloto_planos';
import {Gesto, dobla} from './hielo_set';
import {Medio, Quien} from './niagara_set';
import {lim, mez, n1, rnd, tinte} from './pintura';

export const AMA = '#FFD23C', AMA2 = '#E8A91E', ROJO = '#F0473E', MORA = '#7357C4', JEAN = '#3E5AA8', TUBO = '#D5DEF0', ARN = '#39415F', ACERO = '#EAF0FC';
export const TURISTA: Quien = {camisa: AMA, pantalon: JEAN, piel: '#F6CBA4', pelo: '#7A3F22', estilo: 'corto', largo: true, manga: true, zapato: '#6B3F2E', cab: 1.06, h: 146, w: 62};
export const PILOTO: Quien = {camisa: MORA, pantalon: '#2F3A78', piel: '#D99C6E', pelo: '#33232A', estilo: 'corto', largo: true, manga: true, zapato: '#4B567A', cab: 1.02, h: 150, w: 60};

// Volvió con otra empresa y otro piloto (KVIA/CNN, 2019): por eso el del final va de verde azulado.
export const PILOTO2: Quien = {...PILOTO, camisa: '#1FA08C', pantalon: '#2C4F5E', piel: '#F2BE96', pelo: '#C9883A'};

/** punto del mundo → coordenadas de una figura puesta en (x, y), girada `g` y a escala `e` */
export const aLoc = ([a, b]: P2, x: number, y: number, g: number, e: number): P2 => { const w = (-g * Math.PI) / 180, dx = (a - x) / e, dy = (b - y) / e; return [dx * Math.cos(w) - dy * Math.sin(w), dx * Math.sin(w) + dy * Math.cos(w)]; };
export const aMun = ([a, b]: P2, x: number, y: number, g: number, e: number): P2 => { const w = (g * Math.PI) / 180; return [x + e * (a * Math.cos(w) - b * Math.sin(w)), y + e * (a * Math.sin(w) + b * Math.cos(w))]; };

// ------------------------------------------------------------------ ropa y herrajes
export const Casco: React.FC<{c?: string; raya?: string}> = ({c = '#FFFFFF', raya}) => (
  <g><Dib o={7} q={[{d: 'M-68,-20 Q-76,-98 4,-100 Q82,-98 78,-2 Q78,20 62,24 L48,8 Q50,-14 18,-27 Q-30,-35 -68,-20 Z', c}]} />{raya && <path d="M-46,-74 Q4,-100 64,-58" stroke={raya} strokeWidth={15} fill="none" strokeLinecap="round" />}<path d="M58,22 Q42,56 4,60" stroke={T} strokeWidth={8} fill="none" strokeLinecap="round" /></g>
);
/** arnés sobre el torso; el aro, en el hombro de atrás: ahí debía ir el gancho */
export const Arnes: React.FC<{w: number; h: number; aro?: boolean; c?: string}> = ({w, h, aro, c = ARN}) => (
  <g strokeLinecap="round" fill="none"><path d={`M${n1(-w * 0.5)},-8 L${n1(-w * 0.5)},${h - 4} M${n1(w * 0.5)},-8 L${n1(w * 0.5)},${h - 4} M${-w + 6},${n1(h * 0.5)} Q0,${n1(h * 0.58)} ${w - 6},${n1(h * 0.5)}`} stroke={c} strokeWidth={15} />
    {aro && <g><path d={`M${n1(w * 0.5)},-8 L${n1(w * 0.86)},-34`} stroke={T} strokeWidth={24} /><path d={`M${n1(w * 0.5)},-8 L${n1(w * 0.86)},-34`} stroke={c} strokeWidth={13} /><circle cx={n1(w * 1.04)} cy={-46} r={15} stroke={T} strokeWidth={17} /><circle cx={n1(w * 1.04)} cy={-46} r={15} stroke={ACERO} strokeWidth={8} /></g>}</g>
);
/** mosquetón: cuelga de (0,0) hacia abajo; alto ≈ 96·e. `abre` 0-1 = el cierre */
export const Mosqueton: React.FC<{e?: number; abre?: number}> = ({e = 1, abre = 0}) => (
  <g transform={`scale(${e})`} fill="none" strokeLinecap="round" strokeLinejoin="round">{[T, ACERO].map((c, i) => <g key={c} stroke={c} strokeWidth={i ? 13 : 27}><path d="M22,30 Q22,2 0,2 Q-24,2 -24,32 V66 Q-24,94 2,94 Q24,94 24,72" /><path d="M22,30 V72" transform={`rotate(${n1(abre * 34)} 22 30)`} /></g>)}<path d="M-24,36 V62" stroke="#FFFFFF" strokeWidth={5} /></g>
);
/** la cinta amarilla con su gancho, colgando de (x, y); `a` = grados hacia atrás (derecha) */
export const Suelto: React.FC<{x: number; y: number; a: number; l?: number; e?: number}> = ({x, y, a, l = 150, e = 0.86}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(-a)})`}><Dib o={6} q={[{d: `M0,0 Q${n1(a * 0.25)},${n1(l * 0.5)} 0,${l}`, c: AMA, w: 17}]} /><g transform={`translate(0 ${l - 6}) rotate(${n1(a * 0.2)})`}><Mosqueton e={e} /></g></g>
);
export const swing = (f: number, k = 1) => 44 + (Math.sin(f * 0.34) * 15 + Math.sin(f * 0.83) * 6) * k;

// ------------------------------------------------------------------ el ala
const N: P2 = [492, 176], K: P2 = [566, 500], IZ: P2 = [-150, 462], DE: P2 = [1262, 430];
export const APEX: P2 = [566, 486], BY = 940, BX: P2 = [246, 886];
const lead = (t: number): P2 => { const p = t < 0 ? IZ : DE, k = Math.abs(t); return [mez(N[0], p[0], k), mez(N[1], p[1], k) - Math.sin(k * Math.PI) * 16]; };
const trail = (t: number, f: number): P2 => { const p = t < 0 ? IZ : DE, k = Math.abs(t); return [mez(K[0], p[0], k), mez(K[1], p[1], k) + Math.sin(k * Math.PI) * 24 + Math.sin(f * 1.3 + t * 9) * 5 * (k > 0.05 ? 1 : 0)]; };
const BANDAS: [number, number, string][] = [[-1, -0.74, ROJO], [-0.74, -0.52, '#FFFFFF'], [-0.52, -0.2, ROJO], [-0.2, 0.17, '#FFFFFF'], [0.17, 0.44, ROJO], [0.44, 0.64, '#FFFFFF'], [0.64, 1, ROJO]];
export const Vela: React.FC<{f: number}> = ({f}) => (
  <g>
    <g stroke={T} strokeWidth={5} opacity={0.75}><path d={`M534,206 V96 M534,98 L${n1(lead(-0.62)[0])},${n1(lead(-0.62)[1])} M534,98 L${n1(lead(0.6)[0])},${n1(lead(0.6)[1])}`} fill="none" /></g><Dib o={5} q={[{d: 'M534,214 V92', c: TUBO, w: 12}]} />
    <Dib o={9} q={BANDAS.map(([a, b, c]) => { const m = (a + b) / 2; return {d: `M${lead(a).map(n1)} L${lead(m).map(n1)} L${lead(b).map(n1)} L${trail(b, f).map(n1)} L${trail(m, f).map(n1)} L${trail(a, f).map(n1)} Z`, c}; })} />
    {/* sombra del borde de ataque y varillas */}
    <path d={`M${[-1, -0.6, -0.3, 0].map((t) => lead(t).map(n1).join(',')).join(' L')} L${[0.3, 0.6, 1].map((t) => lead(t).map(n1).join(',')).join(' L')}`} fill="none" stroke={tinte(ROJO, T, 0.34)} strokeWidth={20} strokeLinejoin="round" transform="translate(0 9)" />
    <g stroke={T} strokeWidth={4} opacity={0.4}>{[-0.86, -0.63, -0.42, -0.2, 0.17, 0.36, 0.54, 0.8].map((t) => <path key={t} d={lin(lead(t), trail(t, f))} />)}</g>
    <Dib o={5} q={[{d: lin(N, K, [640, 520]), c: TUBO, w: 14}]} />
  </g>
);
export const Triangulo: React.FC<{f?: number; ruedas?: boolean; giro?: number}> = ({ruedas = true, giro = 0}) => (
  <g><g stroke={T} strokeWidth={4} opacity={0.6}><path d={`${lin([BX[0], BY], lead(-0.5))} ${lin([BX[1], BY], lead(0.46))}`} /></g>
    <Dib o={6} q={[{d: lin(APEX, [BX[0], BY]), c: TUBO, w: 17}, {d: lin(APEX, [BX[1], BY]), c: TUBO, w: 17}]} />
    <Dib o={7} q={[{d: lin([BX[0] - 8, BY], [BX[1] + 8, BY]), c: '#5A668F', w: 22}]} /><path d={lin([BX[0] + 40, BY - 5], [BX[1] - 40, BY - 5])} stroke="#8E9AC0" strokeWidth={5} strokeLinecap="round" />
    {ruedas && BX.map((x) => <g key={x} transform={`translate(${x} ${BY}) rotate(${n1(giro)})`}><Dib o={6} q={[{d: circ(0, 0, 40), c: '#3A4270'}]} /><circle r={17} fill={TUBO} stroke={T} strokeWidth={5} /><path d="M-13,0 H13" stroke={T} strokeWidth={5} /></g>)}</g>
);

// ------------------------------------------------------------------ brazos y piernas sueltos
type PropsBrazo = {a: P2; b: P2; c: string; piel: string; l?: number; s?: 1 | -1; w?: number; parte?: 'brazo' | 'mano' | 'todo'; abierta?: boolean; g?: number; em?: number};
export const Brazo: React.FC<PropsBrazo> = ({a, b, c, piel, l = 86, s = 1, w = 42, parte = 'todo', abierta, g, em = 0.95}) => {
  const L = Math.max(l, Math.hypot(b[0] - a[0], b[1] - a[1]) / 2 + 1.5), q = dobla(a, b, L, L, s), an = g ?? (Math.atan2(b[1] - q[1], b[0] - q[0]) * 180) / Math.PI;
  return <g>{parte !== 'mano' && <Dib q={[{d: lin(a, q, b), c: piel, w: w * 0.8}, {d: lin(a, q, [mez(q[0], b[0], 0.76), mez(q[1], b[1], 0.76)]), c, w}]} />}{parte !== 'brazo' && (abierta ? <Abierta x={b[0]} y={b[1]} g={an} piel={piel} /> : <Mano x={b[0]} y={b[1]} g={an} piel={piel} e={em} />)}</g>;
};
/** piernas que cuelgan o que el aire echa hacia atrás (`v` 0-1); en coordenadas de la figura */
export const Piernas: React.FC<{f: number; q: Quien; v?: number; patalea?: number; quietas?: boolean}> = ({f, q, v = 0.6, patalea = 1, quietas}) => { const h = q.h ?? 150; return (
  <g>{[1, 0].map((i) => { const p = quietas ? 0 : Math.sin(f * 0.5 + i * 2.6) * 24 * patalea, sx = i ? 26 : -26, r: P2 = [sx * 1.1 + 34 * v + p * 0.5, h + 74 - 6 * v], t: P2 = [sx + 96 * v + p * 1.4, h + 146 - 34 * v - Math.abs(p) * 0.25], g = 34 * v + p * 0.5; return (
    <g key={i}><Dib q={[{d: lin([sx, h - 14], r, t), c: tinte(q.pantalon, T, i ? 0.24 : 0), w: 50}]} /><g transform={`translate(${n1(t[0])} ${n1(t[1])}) rotate(${n1(g)})`}><Dib q={[{d: 'M-50,28 Q-48,-2 -22,-8 H24 V30 Z', c: q.zapato ?? '#5A3A4A'}]} /></g></g>); })}</g>
); };

// ------------------------------------------------------------------ el turista y el piloto
const MANO_L: P2 = [-108, -136];
export const TE = 1.32, PE = 1.24;
/** centro de los hombros del turista cuando cuelga con la mano izquierda en `m` y el cuerpo girado `g` */
export const centro = (m: P2, g: number, e = TE): P2 => aMun([-MANO_L[0], -MANO_L[1]], m[0], m[1], g, e);
export type PropsTur = {f: number; /** mano izquierda, en la barra (mundo) */ m: P2; g?: number; e?: number; /** mano derecha (mundo); sin ella, el brazo se agita */ otra?: P2; abierta?: boolean; gesto?: Gesto; giro?: number; v?: number; patalea?: number; tiembla?: number; aro?: boolean; /** separa la mano izquierda de la barra */ suelta?: boolean; quietas?: boolean};
export const Turista: React.FC<PropsTur> = ({f, m, g = 0, e = TE, otra, abierta, gesto = {ojos: 'susto', boca: 'grito', mira: [4, -5]}, giro = 0, v = 0.6, patalea = 1, tiembla = 0, aro = true, suelta, quietas}) => {
  const [x, y] = centro(m, g, e), q = TURISTA, w = q.w!, h = q.h!, s: P2 = [w - 6, 14], b: P2 = otra ? aLoc(otra, x, y, g, e) : [w + 74 + Math.sin(f * 0.7) * 14, -70 + Math.cos(f * 0.6) * 22], tm = Math.sin(f * 2.3) * tiembla;
  const br: PropsBrazo = {a: s, b, c: q.camisa, piel: q.piel, s: -1, abierta: abierta ?? !otra};
  return (
    <g>
      <g transform={`translate(${n1(x + tm)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`}><Piernas f={f} q={q} v={v} patalea={patalea} quietas={quietas} /><Brazo {...br} parte="brazo" /></g>
      <Medio f={quietas ? 0 : f} x={x + tm} y={y} e={e} g={g} q={q} gesto={gesto} giro={giro} manos={[MANO_L, b]} sinBrazo={1} abiertas={suelta} pecho={<Arnes w={w} h={h} aro={aro} />} tocado={<Casco />} />
      <g transform={`translate(${n1(x + tm)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`}><Brazo {...br} parte="mano" /></g>
    </g>
  );
};
export type PropsPil = {f: number; q?: Quien; casco?: string; x?: number; y?: number; g?: number; gesto?: Gesto; giro?: number; /** manos en la barra (mundo): la de delante y la de detrás */ m0?: P2 | null; m1?: P2};
export const Piloto: React.FC<PropsPil> = ({f, q = PILOTO, casco = '#2F3A78', x = 612, y = 764, g = -80, gesto = {ojos: 'susto', boca: 'grito', mira: [-3, 8]}, giro = 62, m0 = [742, BY], m1 = [352, BY]}) => (
  <Medio f={f} x={x} y={y} e={PE} g={g} q={q} quietas piernas gesto={gesto} giro={giro} manos={[aLoc(m0 ?? [700, BY], x, y, g, PE), aLoc(m1, x, y, g, PE)]} sinBrazo={m0 ? undefined : 0} pecho={<Arnes w={60} h={150} c="#F3F5FC" />} tocado={<Casco c={casco} raya="#FFFFFF" />} />
);
export const hombroP = (x = 612, y = 764, g = -80): P2 => aMun([-52, 16], x, y, g, PE);
/** el punto del arnés del turista por donde lo coge el piloto */
export const asa = (m: P2, g = 0, e = TE): P2 => { const [x, y] = centro(m, g, e); return aMun([31, 16], x, y, g, e); };

export type PropsAla = {f: number; tur?: Omit<PropsTur, 'f'> | null; pil?: Omit<PropsPil, 'f' | 'm0'> | null; /** qué hace la mano libre del piloto: en la barra, en el arnés del turista, o buscándolo (punto) */ coge?: 'barra' | 'arnes' | P2; gancho?: 'suelto' | 'puesto' | 'no'; ang?: number; giro?: number; ruedas?: boolean; encima?: React.ReactNode};
export const Ala: React.FC<PropsAla> = ({f, tur = {m: [410, BY]}, pil = {}, coge = 'barra', gancho = 'suelto', ang, giro, ruedas = true, encima}) => {
  const px = pil?.x ?? 612, py = pil?.y ?? 764, pg = pil?.g ?? -80, lomo = aMun([62, 66], px, py, pg, PE), a = hombroP(px, py, pg), b: P2 | null = coge === 'barra' ? null : coge === 'arnes' ? (tur ? asa(tur.m, tur.g, tur.e) : null) : coge;
  const aro: P2 | null = tur ? (() => { const [x, y] = centro(tur.m, tur.g ?? 0, tur.e); return aMun([TURISTA.w! * 1.04, -46], x, y, tur.g ?? 0, tur.e ?? TE); })() : null;
  return (
    <g>
      <Vela f={f} />
      {pil && <Dib o={6} q={[{d: lin([APEX[0] + 14, APEX[1]], lomo), c: '#8E9AC0', w: 14}]} />}
      {pil && <Piloto f={f} {...pil} m0={b ? null : undefined} />}
      <Triangulo giro={giro} ruedas={ruedas} />
      {gancho === 'suelto' && <Suelto x={APEX[0] + 30} y={APEX[1] + 4} a={ang ?? swing(f)} />}
      {gancho === 'puesto' && aro && <g><Dib o={6} q={[{d: lin([APEX[0] - 6, APEX[1]], [aro[0], aro[1] - 84]), c: AMA, w: 17}]} /><g transform={`translate(${n1(aro[0])} ${n1(aro[1] - 86)})`}><Mosqueton e={0.86} /></g></g>}
      {tur && <Turista f={f} {...tur} />}
      {b && <Brazo a={a} b={b} c={PILOTO.camisa} piel={PILOTO.piel} l={118} s={-1} w={50} em={1.2} abierta={typeof coge !== 'string'} />}
      {encima}
    </g>
  );
};
/** el ala entera, diminuta, para los planos lejanos: contorno grueso y él como una mancha amarilla que cuelga. Ancho ≈ 520 */
export const AlaMini: React.FC<{f: number; colgado?: boolean; e?: number}> = ({f, colgado = true, e = 1}) => { const g = Math.sin(f * 0.2) * 12; return (
  <g transform={`scale(${e})`}>
    <Dib o={8} q={[{d: 'M-270,10 L-20,-74 L10,22 Q-130,2 -270,10 Z', c: ROJO}, {d: 'M280,-4 L-20,-74 L10,22 Q140,-4 280,-4 Z', c: ROJO}]} /><path d="M-150,-30 L-72,-56 L-50,16 Q-90,10 -132,8 Z M160,-32 L62,-55 L74,8 Q120,0 150,-2 Z" fill="#FFFFFF" />
    <path d="M6,16 L-78,132 H92 Z" fill="none" stroke={T} strokeWidth={15} strokeLinejoin="round" /><path d="M6,16 L-78,132 H92 Z" fill="none" stroke={TUBO} strokeWidth={5} strokeLinejoin="round" />
    <Dib o={7} q={[{d: 'M-4,84 L104,98', c: MORA, w: 32}, {d: 'M100,97 L146,104', c: '#2F3A78', w: 22}, {d: circ(-24, 78, 20), c: '#2F3A78'}]} />
    {colgado && <g transform={`translate(-36 132) rotate(${n1(g)})`}><Dib o={7} q={[{d: 'M0,0 L10,34', c: AMA, w: 16}, {d: 'M18,54 L20,92', c: AMA, w: 34}, {d: 'M18,104 L34,142 M26,104 L52,134', c: JEAN, w: 16}, {d: circ(20, 34, 19), c: '#FFFFFF'}, {d: 'M30,56 L50,30', c: AMA, w: 14}]} /></g>}
  </g>
); };

// ------------------------------------------------------------------ el valle, muy abajo: dos lagos y un pueblo en medio
export const VERDES = ['#8ED67E', '#71C46F', '#B2DE7E', '#5FB569', '#9ADB88'];
export const Casa: React.FC<{x: number; y: number; e: number; c?: string}> = ({x, y, e, c = '#A8553C'}) => <g transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(e * 1000)}e-3)`}><Dib o={7} q={[{d: 'M-34,0 V-34 H34 V0 Z', c: '#FFF7E8'}, {d: 'M-48,-30 L0,-72 L48,-30 Z', c}]} /><rect x={-10} y={-22} width={18} height={22} fill={ARN} /></g>;
export const Pinito: React.FC<{x: number; y: number; e: number; c?: string}> = ({x, y, e, c = '#2F8A5B'}) => <g transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(e * 1000)}e-3)`}><Dib o={7} q={[{d: 'M-6,0 V-20 H6 V0 Z', c: '#7A4E3A'}, {d: 'M-36,-14 L0,-104 L36,-14 Z', c}]} /></g>;
export const Bola: React.FC<{x: number; y: number; e: number; c?: string}> = ({x, y, e, c = '#F08A3C'}) => <g transform={`translate(${n1(x)} ${n1(y)}) scale(${n1(e * 1000)}e-3)`}><Dib o={7} q={[{d: 'M-6,0 V-30 H6 V0 Z', c: '#7A4E3A'}, {d: circ(0, -54, 34), c}]} /></g>;
const pico = (x: number, y: number, w: number, h: number, k: number): {cuerpo: string; nieve: string; sombra: string} => { const p: P2 = [x, y - h], a: P2 = [x - w, y], b: P2 = [x + w * 1.1, y], u = 0.42 + 0.1 * rnd(k), na: P2 = [mez(p[0], a[0], u), mez(p[1], a[1], u)], nb: P2 = [mez(p[0], b[0], u), mez(p[1], b[1], u)]; return {
  cuerpo: `M${lin(a, p, b).slice(1)} Z`, nieve: `${lin(na, p, nb)} L${n1(mez(nb[0], na[0], 0.28))},${n1(nb[1] - h * 0.07)} L${n1(mez(nb[0], na[0], 0.48))},${n1(nb[1] + h * 0.06)} L${n1(mez(nb[0], na[0], 0.72))},${n1(nb[1] - h * 0.06)} Z`, sombra: `${lin(p, b)} L${n1(x + w * 0.2)},${y} L${n1(x + w * 0.1)},${n1(y - h * 0.5)} Z`}; };
/** cielo, cordillera nevada y el fondo del valle desde `hy` hacia abajo. `lejos` 1 = muy alto (todo diminuto); 0,5 = más cerca */
export const Valle: React.FC<{f: number; id: string; hy?: number; vel?: number; lejos?: number; nubes?: [number, number, number][]; children?: React.ReactNode}> = ({f, id, hy = 880, vel = 1, lejos = 1, nubes = [[160, 560, 0.62], [1010, 640, 0.5]], children}) => {
  const c = f * vel, W = 2600, corre = (x: number, k: number) => ((((x + c * k) % W) + W) % W) - 760, esc = (y: number) => (0.24 + Math.pow(lim((y - hy) / 900, 0, 1.6), 0.9) * 0.92) / (0.5 + 0.5 * lejos);
  const filas = Array.from({length: 9}, (_, i) => [hy + 40 + 1500 * Math.pow(i / 9, 1.9), hy + 40 + 1500 * Math.pow((i + 1) / 9, 1.9)] as P2);
  return (
    <g>
      <defs><linearGradient id={`${id}-c`} gradientUnits="userSpaceOnUse" x1="0" y1={hy - 1300} x2="0" y2={hy}><stop offset="0" stopColor="#2B8FE0" /><stop offset="0.65" stopColor="#7CC8F4" /><stop offset="1" stopColor="#DDF4FC" /></linearGradient></defs>
      <rect x={-1600} y={-2200} width={4400} height={5200} fill={`url(#${id}-c)`} />
      {nubes.map(([x, y, e], i) => <Nube key={i} x={corre(x + 760, 0.7 * e)} y={y + hy - 880} e={e} />)}
      {/* cumbres nevadas */}
      <g transform={`translate(${n1(c * 0.12)} 0)`}>{[[-460, 520, 330, 1], [120, 420, 300, 2], [470, 380, 410, 3], [930, 460, 350, 4], [1420, 520, 390, 5], [-980, 520, 300, 6]].map(([x, w, h, k]) => { const p = pico(x, hy + 30, w, h, k); return <g key={k}><Dib o={6} q={[{d: p.cuerpo, c: '#8FA6D6'}]} /><path d={p.sombra} fill="#7A90C4" opacity={0.6} /><path d={p.nieve} fill="#FFFFFF" stroke={T} strokeWidth={5} strokeLinejoin="round" /></g>; })}</g>
      {/* laderas con bosque */}
      <g transform={`translate(${n1(c * 0.3)} 0)`}><Dib o={7} q={[{d: `M-1500,${hy + 50} L-1200,${hy - 60} L-700,${hy - 150} L-200,${hy - 40} L160,${hy + 24} L520,${hy + 34} L900,${hy - 10} L1240,${hy - 130} L1700,${hy - 60} L2400,${hy + 60} Z`, c: '#4C9E72'}]} />{Array.from({length: 26}, (_, i) => { const x = -1350 + i * 140 + rnd(i) * 60, y = hy + 34 - 30 * rnd(i + 9) - (Math.abs(x - 450) > 420 ? 46 * rnd(i + 4) : 0); return i % 4 === 1 ? <Bola key={i} x={x} y={y} e={0.36} c="#EF7B3A" /> : <Pinito key={i} x={x} y={y} e={0.4 + rnd(i) * 0.16} />; })}</g>
      {/* el fondo: prados en filas, con perspectiva */}
      <rect x={-1600} y={hy + 38} width={4400} height={3000} fill="#7FCF78" />
      {filas.map(([a, b], i) => { const w = 210 * (0.35 + i * 0.36), k = 0.3 + i * 0.16; return Array.from({length: Math.ceil(4200 / w)}, (_, j) => { const x = ((((j * w + c * k) % (Math.ceil(4200 / w) * w)) + Math.ceil(4200 / w) * w) % (Math.ceil(4200 / w) * w)) - 1500; return <path key={`${i}-${j}`} d={`M${n1(x)},${n1(a)} h${n1(w + 2)} l${n1(w * 0.12)},${n1(b - a + 2)} h${n1(-w - 2)} Z`} fill={VERDES[Math.floor(rnd(i * 31 + j) * 5)]} />; }); })}
      {/* los dos lagos y el río que los une */}
      <g transform={`translate(${n1(c * 0.42)} 0)`}><Dib o={6} q={[{d: `M-1500,${hy + 66} H60 Q220,${hy + 74} 200,${hy + 104} Q160,${hy + 150} -160,${hy + 172} H-1500 Z`, c: '#2FB4CB'}, {d: `M2700,${hy + 60} H960 Q820,${hy + 72} 850,${hy + 104} Q900,${hy + 146} 1200,${hy + 160} H2700 Z`, c: '#2FB4CB'}]} /><path d={`M198,${hy + 100} Q420,${hy + 76} 560,${hy + 108} T852,${hy + 98}`} stroke={T} strokeWidth={22} fill="none" /><path d={`M190,${hy + 100} Q420,${hy + 76} 560,${hy + 108} T860,${hy + 98}`} stroke="#2FB4CB" strokeWidth={11} fill="none" />
        <g stroke="#C6F2F8" strokeWidth={6} strokeLinecap="round">{[[-420, 92], [-120, 118], [40, 90], [-300, 144], [1020, 92], [1240, 122], [1420, 86]].map(([x, y], i) => <path key={i} d={`M${x + Math.sin(f * 0.1 + i) * 10},${hy + y} h${60 + (i % 3) * 30}`} />)}</g></g>
      {/* pueblo y arbolado */}
      {Array.from({length: 46}, (_, i) => { const y = hy + 128 + Math.pow(i / 46, 1.5) * 900, e = esc(y) * 0.8, k = 0.42 + ((y - hy) / 900) * 1.1, x = corre(rnd(i * 7 + 3) * W, k); return i % 5 < 2 ? <Casa key={i} x={x} y={y} e={e * 0.72} c={i % 2 ? '#A8553C' : '#8A4B3C'} /> : i % 5 === 2 ? <Bola key={i} x={x} y={y} e={e * 0.8} c={i % 2 ? '#EF7B3A' : '#D9583A'} /> : <Pinito key={i} x={x} y={y} e={e * 0.9} />; })}
      {children}
    </g>
  );
};
/** rayas de viento que siguen al que vuela: largas, blancas y pocas */
export const Rachas: React.FC<{f: number; ys: number[]; vel?: number; w?: number; o?: number; g?: number}> = ({f, ys, vel = 70, w = 9, o = 0.85, g = 0}) => <g transform={`rotate(${g} 540 960)`} strokeLinecap="round">{ys.map((y, i) => { const l = 200 + rnd(i * 3 + 1) * 260, x = ((rnd(i + 2) * 2000 + f * vel * (0.8 + rnd(i) * 0.4)) % 2000) - 600; return <path key={i} d={`M${n1(x)},${y} h${n1(l)}`} stroke="#FFFFFF" strokeWidth={w} opacity={o} />; })}</g>;

// ------------------------------------------------------------------ el valle visto en vertical, desde arriba
export const Planta: React.FC<{f: number; z?: number; g?: number; x?: number; y?: number}> = ({f, z = 1, g = 0, x = 540, y = 960}) => (
  <g><rect x={-1200} y={-1200} width={3600} height={4400} fill="#7FCF78" />
    <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${n1(z * 1000)}e-3)`}>
      {Array.from({length: 180}, (_, k) => { const i = k % 12, j = Math.floor(k / 12); return <path key={k} d={`M${i * 300 - 1800 + (j % 2) * 90},${j * 260 - 1950} h302 v262 h-302 Z`} fill={VERDES[Math.floor(rnd(k * 3 + 1) * 5)]} />; })}
      <path d="M-1900,-420 Q-900,-560 -300,-160 T700,220 T1900,80" stroke={T} strokeWidth={104} fill="none" /><path d="M-1900,-420 Q-900,-560 -300,-160 T700,220 T1900,80" stroke="#2FB4CB" strokeWidth={84} fill="none" /><path d="M-1900,-420 Q-900,-560 -300,-160 T700,220 T1900,80" stroke="#C6F2F8" strokeWidth={8} strokeDasharray="120 200" strokeDashoffset={n1(-f * 1.4)} fill="none" />
      <path d="M-260,-1900 Q-80,-900 -340,-120 T-120,900 T-420,1900" stroke={T} strokeWidth={50} fill="none" /><path d="M-260,-1900 Q-80,-900 -340,-120 T-120,900 T-420,1900" stroke="#F0E3C4" strokeWidth={34} fill="none" />
      {Array.from({length: 64}, (_, i) => { const a = rnd(i * 5 + 2) * 3000 - 1500, b = rnd(i * 3 + 7) * 3000 - 1500, t = i % 3; return t === 0 ? <g key={i} transform={`translate(${n1(a)} ${n1(b)}) rotate(${n1(rnd(i) * 180)})`}><Dib o={7} q={[{d: 'M-46,-30 H46 V30 H-46 Z', c: i % 2 ? '#B65C40' : '#8A4B3C'}]} /><path d="M-46,0 H46" stroke={T} strokeWidth={6} /></g> : <g key={i} transform={`translate(${n1(a)} ${n1(b)})`}><Dib o={7} q={[{d: circ(0, 0, 26 + rnd(i) * 14), c: t === 1 ? '#2F8A5B' : '#EF7B3A'}]} /></g>; })}
    </g></g>
);
// ------------------------------------------------------------------ la ladera del despegue y el prado del aterrizaje
/** hierba cuesta abajo hacia la izquierda que se acaba en `borde`; más allá, el valle. En `x`, el suelo está en `sueloL(x, borde)` */
export const sueloL = (x: number, borde: number) => 1290 - (x - borde) * 0.1;
export const Mata: React.FC<{x: number; y: number; e?: number; c?: string; g?: number}> = ({x, y, e = 1, c = '#4FA85E', g = 0}) => <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${n1(e * 1000)}e-3)`}><Dib o={6} q={[{d: 'M-34,0 Q-40,-34 -52,-50 Q-22,-40 -14,-14 Q-10,-54 4,-78 Q14,-46 14,-14 Q26,-40 50,-46 Q38,-26 34,0 Z', c}]} /></g>;
export const Ladera: React.FC<{f: number; borde: number; children?: React.ReactNode}> = ({borde: b, children}) => (
  <g><Dib o={9} q={[{d: `M${n1(b)},${1290} L${n1(b + 3400)},${n1(sueloL(b + 3400, b))} V3400 H${n1(b - 150)} Q${n1(b - 60)},2300 ${n1(b - 80)},1720 Q${n1(b - 84)},1420 ${n1(b)},1290 Z`, c: '#A98468'}]} />
    <Dib o={9} q={[{d: `M${n1(b - 20)},${1296} L${n1(b + 3400)},${n1(sueloL(b + 3400, b))} V${n1(sueloL(b + 3400, b) + 150)} L${n1(b + 700)},${n1(sueloL(b + 700, b) + 120)} Q${n1(b + 300)},${n1(1430)} ${n1(b + 60)},1392 Q${n1(b - 50)},1370 ${n1(b - 20)},1296 Z`, c: '#7CCB6C'}]} />
    {Array.from({length: 22}, (_, i) => { const x = b + 60 + i * 150 + rnd(i) * 70; return <Mata key={i} x={x} y={sueloL(x, b) + 26 + rnd(i + 3) * 60} e={0.6 + rnd(i) * 0.4} />; })}{children}</g>
);
/** prado de aterrizaje visto de lado: el suelo en y = 1300 y corre hacia la derecha `vel` px por fotograma */
export const PSUELO = 1300;
export const Prado: React.FC<{f: number; id: string; vel?: number; children?: React.ReactNode}> = ({f, id, vel = 30, children}) => { const c = f * vel, W = 2600; const co = (x: number, k: number) => ((((x + c * k) % W) + W) % W) - 760; return (
  <g><Valle f={f} id={id} hy={930} vel={vel * 0.16} lejos={0.7} />
    <Dib o={8} q={[{d: 'M-1500,1180 Q-600,1150 200,1172 T2600,1166 V3200 H-1500 Z', c: '#69BE66'}]} />{Array.from({length: 9}, (_, i) => <Bola key={i} x={co(i * 290, 0.45)} y={1182} e={0.95 + rnd(i) * 0.4} c={i % 3 === 0 ? '#EF7B3A' : i % 3 === 1 ? '#3F9C62' : '#D9583A'} />)}
    <Dib o={9} q={[{d: `M-1500,${PSUELO - 40} H2800 V3200 H-1500 Z`, c: '#8ADB72'}]} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${n1(co(i * 200 + 40, 1))},${1326 + (i % 4) * 90} h${120 + (i % 3) * 60}`} stroke="#6CC460" strokeWidth={15} strokeLinecap="round" />)}
    {Array.from({length: 15}, (_, i) => <Mata key={i} x={co(i * 173 + rnd(i) * 60, 1)} y={PSUELO - 24 + (i % 4) * 74} e={0.7 + (i % 4) * 0.28} c={i % 2 ? '#55AE5C' : '#4A9E55'} g={6} />)}{children}</g>
); };

// ------------------------------------------------------------------ detalles grandes
/** la mano en la barra, enorme. `abre` 0-4: cuántos dedos se han abierto (del meñique al índice); `cae` baja la mano entera; `res` 0-1: las yemas resbalan */
export const ManoBarra: React.FC<{f: number; y?: number; abre?: number; res?: number; cae?: number; tiembla?: number; x?: number}> = ({f, y = 820, abre = 0, res = 0, cae = 0, tiembla = 0, x = 540}) => {
  const t = Math.sin(f * 2.4) * tiembla, p = '#F6CBA4', o = '#E9B086', R = 62;
  return (
    <g>
      <g transform={`translate(${n1(x + t)} ${n1(cae)})`}>
        <Dib o={11} q={[{d: `M-70,${y + 250} L-30,${y + 1300}`, c: AMA, w: 290}, {d: `M-150,${y + 20} Q-176,${y + 190} -110,${y + 300} H96 Q176,${y + 190} 168,${y + 10} Q10,${y - 60} -150,${y + 20} Z`, c: p}]} />
        <path d={`M-216,${y + 330} Q-70,${y + 372} 78,${y + 330}`} stroke={T} strokeWidth={12} fill="none" /><path d={`M-214,${y + 366} Q-70,${y + 410} 82,${y + 366}`} stroke={AMA2} strokeWidth={30} fill="none" />
      </g>
      <Dib o={11} q={[{d: lin([-200, y], [1300, y]), c: '#5A668F', w: R * 2}]} /><path d={lin([-200, y - 30], [1300, y - 30])} stroke="#8E9AC0" strokeWidth={17} />
      <g transform={`translate(${n1(x + t)} ${n1(cae)})`}>
        {[126, 44, -38, -118].map((dx, i) => { const k = lim(abre - i), b: P2 = [dx, y - R - 14], a = mez(90, -74 - i * 5, k), L = (i === 0 ? 96 : i === 3 ? 122 : 138) * mez(1 - res * 0.55, 1.12, k), w = (a * Math.PI) / 180, m: P2 = [b[0] + Math.cos(w) * L * 0.5 + (k > 0 && k < 1 ? 22 : 0), b[1] + Math.sin(w) * L * 0.5], q: P2 = [b[0] + Math.cos(w) * L, b[1] + Math.sin(w) * L]; return (
          <g key={dx}><Dib o={11} q={[{d: lin(b, m, q), c: p, w: i === 0 ? 62 : 74}]} />{k < 0.5 && <path d={`M${n1(q[0] - 18)},${n1(q[1] + 2)} q18,20 36,0`} stroke={T} strokeWidth={7} fill="none" strokeLinecap="round" />}{k < 0.5 && <path d={`M${n1(b[0] - 20)},${n1(b[1] + 34)} q20,9 40,0`} stroke={o} strokeWidth={8} fill="none" strokeLinecap="round" />}</g>); })}
        <Dib o={11} q={[{d: lin([-150, y + 150], [mez(-70, -196, lim(abre / 4)), y + mez(98, 10, lim(abre / 4))]), c: p, w: 74}]} />
      </g>
    </g>
  );
};
/** la espalda del turista con el aro del arnés vacío, y su gancho al lado. `k` 0 = suelto, 1 = enganchado */
export const Espalda: React.FC<{f: number; y?: number}> = ({f, y = 0}) => { const b = Math.sin(f * 0.22) * 5; return (
  <g transform={`translate(0 ${n1(y + b)})`}>
    <Dib o={11} q={[{d: 'M262,690 H408 V860 H262 Z', c: TURISTA.piel}, {d: 'M196,700 Q176,500 336,488 Q490,500 474,700 Q336,752 196,700 Z', c: '#FFFFFF'}, {d: 'M-200,2300 L-150,1080 Q-120,860 120,820 Q340,770 560,820 Q800,860 830,1080 L880,2300 Z', c: AMA}]} />
    <path d="M214,640 Q336,690 458,640" stroke="#C9D6EC" strokeWidth={16} fill="none" strokeLinecap="round" /><g fill="none" strokeLinejoin="round">{[[T, 84], [ARN, 62]].map(([c, w]) => <path key={c} d="M70,840 L340,1290 L610,840 M340,1290 V2300 M-160,1640 H860" stroke={c as string} strokeWidth={w as number} />)}</g>
    <Dib o={10} q={[{d: 'M270,1210 H410 L380,1350 H300 Z', c: '#56608A'}]} />
    {[[T, 50], [ACERO, 28]].map(([c, w]) => <circle key={c} cx={340} cy={1150} r={66} fill="none" stroke={c as string} strokeWidth={w as number} />)}
  </g>
); };
export {Dib, Mano, Nube, T, circ, lin};
export type {P2};
