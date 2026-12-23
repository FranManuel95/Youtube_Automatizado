// Short 28: el tren sin maquinista (Ohio, 15-may-2001). El decorado: un tren de perfil que corre SIEMPRE hacia la derecha.
// El tren está quieto en el mundo y es el paisaje el que pasa: `s` = distancia recorrida. Suelo en y = G. Él es siempre lo naranja.
// Locomotora genérica, sin marca ni colores de ninguna compañía. Una idea por imagen, colores planos y contorno de tinta.
import React from 'react';
import {Gesto, Persona, Ropa} from './hielo_set';
import {CieloV, NAR, Quien} from './niagara_set';
import {Dib, P2, T, circ, lin} from './piloto_planos';
import {mez, n1, rnd, tinte} from './pintura';

export const G = 1400;
export const MALVA = '#6B4CB8', VERDEL = '#1FA08C', BAR = '#FFD23C', GRIS = '#4B567A';
export const EL: Ropa = {abrigo: NAR, pantalon: '#2F3A78', gorro: '#FFFFFF', piel: '#F2BE96', pelo: '#5A3A2A'};
export const MAQ: Ropa = {abrigo: '#5AA3E0', pantalon: '#39415F', gorro: '#FFFFFF', piel: '#D99C6E', pelo: '#33232A'};
export const EL_Q: Quien = {camisa: NAR, pantalon: '#2F3A78', piel: '#F2BE96', pelo: '#5A3A2A', estilo: 'corto', largo: true, cab: 1, h: 150, w: 68};
export const MAQ_Q: Quien = {camisa: '#5AA3E0', pantalon: '#39415F', piel: '#D99C6E', pelo: '#33232A', estilo: 'corto', largo: true, cab: 1, h: 150, w: 66};
export const Casco: React.FC<{c?: string}> = ({c = '#FFFFFF'}) => (
  <g transform="translate(2 -15) rotate(3)"><Dib o={7} q={[{d: 'M-66,-34 Q-66,-108 4,-110 Q76,-108 74,-28 Z', c}, {d: 'M-98,-24 Q-60,-46 -10,-44 L78,-34 Q82,-18 70,-16 L-90,-14 Z', c}]} /><path d="M-14,-106 Q-20,-76 -18,-48 M22,-106 Q30,-76 30,-44" stroke={tinte(c, T, 0.25)} strokeWidth={8} fill="none" strokeLinecap="round" /></g>
);
export const GorraM: React.FC = () => <g transform="translate(2 -10)"><Dib o={7} q={[{d: 'M-60,-40 Q-74,-102 4,-104 Q82,-100 68,-34 Q0,-58 -60,-40 Z', c: '#39415F'}, {d: 'M-96,-26 Q-60,-52 4,-50 L-4,-36 Q-52,-34 -96,-26 Z', c: '#39415F'}]} /></g>;
type PC = Omit<React.ComponentProps<typeof Persona>, 'ropa' | 'tocado'>;
/** el hombre de naranja: casco blanco y bandas claras */
export const Hombre: React.FC<PC> = (p) => <Persona flip={-1} {...p} ropa={EL} tocado={<Casco />} />;
export const Maquinista: React.FC<PC> = (p) => <Persona flip={-1} {...p} ropa={MAQ} tocado={<GorraM />} />;

// ------------------------------------------------------------------ paisaje
export const serie = (off: number, paso: number, x0: number, x1: number) => { const a = Math.floor((x0 + off) / paso), n = Math.ceil((x1 - x0) / paso) + 2; return Array.from({length: n}, (_, i) => ({k: a + i, x: (a + i) * paso - off})); };
export const Paisaje: React.FC<{id: string; s: number; tarde?: number; postes?: boolean; x0?: number; x1?: number; children?: React.ReactNode; delante?: React.ReactNode}> = ({id, s, tarde = 0, postes = true, x0 = -1500, x1 = 2600, children, delante}) => {
  const V = (a: string, b: string) => tinte(a, b, tarde * 0.7);
  return (
    <g>
      <CieloV id={id} tarde={tarde} nubes={serie(s * 0.05, 760, x0, x1).map(({k, x}) => [x, 170 + rnd(k) * 380, 0.6 + rnd(k + 3) * 0.5])} />
      <Dib o={7} q={[{d: `M${x0},1290 V1140 ${serie(s * 0.12, 420, x0, x1).map(({k, x}) => `Q${n1(x + 100)},${n1(1010 + rnd(k) * 90)} ${n1(x + 420)},1130`).join(' ')} V1290 Z`, c: V('#8FCB9E', '#7E86B8')}]} />
      <Dib o={8} q={[{d: `M${x0},1240 H${x1} V1300 H${x0} Z`, c: V('#3E9B5E', '#4B5F8E')}, ...serie(s * 0.35, 118, x0, x1).map(({k, x}) => ({d: circ(x, 1230 - rnd(k + 2) * 46, 56 + rnd(k) * 34), c: V('#3E9B5E', '#4B5F8E')}))]} />
      <Dib o={8} q={[{d: `M${x0},1290 H${x1} V3400 H${x0} Z`, c: V('#7CCB6E', '#7F8F9E')}]} />
      {postes && serie(s * 0.6, 980, x0, x1).map(({k, x}) => <g key={k} transform={`translate(${n1(x)} 0)`}><Dib o={7} q={[{d: 'M0,1310 V560', c: '#8A5A3C', w: 24}, {d: 'M-86,640 H86', c: '#8A5A3C', w: 18}]} /></g>)}
      {postes && <path d={`M${x0},640 H${x1}`} stroke={T} strokeWidth={5} opacity={0.7} />}
      {/* balasto, traviesas y carril */}
      <Dib o={9} q={[{d: `M${x0},${G + 78} L${x0},${G + 22} H${x1} V${G + 78} Z`, c: '#A79DB0'}]} />
      {serie(s, 132, x0, x1).map(({k, x}) => <g key={k}><rect x={n1(x)} y={G + 18} width={72} height={34} rx={6} fill="#7A4E36" stroke={T} strokeWidth={6} /><circle cx={n1(x + 100)} cy={G + 60} r={6} fill="#7F748A" /></g>)}
      {children}
      <Dib o={7} q={[{d: `M${x0},${G + 4} H${x1} V${G + 22} H${x0} Z`, c: '#D5DCEC'}]} />
      {serie(s * 1.15, 210, x0, x1).map(({k, x}) => <path key={k} d={`M${n1(x)},${n1(1560 + rnd(k) * 330)} l-14,-34 m14,34 l4,-44 m-4,44 l22,-32`} stroke={V('#4FA35C', '#5F6F84')} strokeWidth={9} strokeLinecap="round" fill="none" />)}
      {delante}
    </g>
  );
};
/** rayas de velocidad: van hacia atrás (izquierda) */
export const Rayas: React.FC<{f: number; ys: number[]; vel?: number; c?: string; o?: number}> = ({f, ys, vel = 95, c = '#fff', o = 0.9}) => (
  <g>{ys.map((y, i) => { const l = 200 + rnd(i * 3) * 230, x = 1200 - ((rnd(i + 2) * 1700 + f * vel * (0.8 + rnd(i) * 0.4)) % 1800); return <path key={i} d={`M${n1(x)},${y} h${n1(l)}`} stroke={c} strokeWidth={9} strokeLinecap="round" opacity={o} />; })}</g>
);
export const Polvo: React.FC<{x: number; y: number; f: number; n?: number; ancho?: number; r?: number; c?: string}> = ({x, y, f, n = 7, ancho = 260, r = 34, c = '#EFE6DC'}) => (
  <g>{Array.from({length: n}, (_, i) => { const u = (rnd(i) + f * 0.05) % 1; return <circle key={i} cx={n1(x - u * ancho)} cy={n1(y - u * 46 - rnd(i + 4) * 14)} r={n1(r * (0.4 + u))} fill={c} opacity={(1 - u) * 0.85} />; })}</g>
);

// ------------------------------------------------------------------ rodaje
export const Rueda: React.FC<{x: number; y?: number; r?: number; s: number; c?: string}> = ({x, y, r = 66, s, c = '#8E9AB8'}) => (
  <g transform={`translate(${n1(x)} ${n1(y ?? -r + 4)}) rotate(${n1(((s / r) * 180) / Math.PI % 360)})`}><Dib o={7} q={[{d: circ(0, 0, r), c}]} /><circle r={r * 0.72} fill={tinte(c, T, 0.35)} />{[0, 45, 90, 135].map((a) => <path key={a} d={`M${-r * 0.72},0 H${r * 0.72}`} transform={`rotate(${a})`} stroke={c} strokeWidth={10} />)}<circle r={r * 0.24} fill="#E8EDF8" stroke={T} strokeWidth={6} /></g>
);
const Bogie: React.FC<{x: number; s: number; n?: number; paso?: number; r?: number}> = ({x, s, n = 3, paso = 168, r = 66}) => { const w = ((n - 1) * paso) / 2; return (
  <g transform={`translate(${x} 0)`}>{Array.from({length: n}, (_, i) => <Rueda key={i} x={i * paso - w} s={s} r={r} />)}<Dib o={7} q={[{d: `M${-w - 60},-124 H${w + 60} L${w + 34},-78 H${-w - 34} Z`, c: '#39415F'}]} />{Array.from({length: n}, (_, i) => <Dib key={i} o={6} q={[{d: `M${i * paso - w - 22},-104 h44 v52 h-44 Z`, c: '#5A668C'}]} />)}</g>
); };
export const Gancho: React.FC<{x: number; lado: 1 | -1; e?: number}> = ({x, lado, e = 1}) => (
  <g transform={`translate(${n1(x)} -178) scale(${lado * e} ${e})`}><Dib o={7} q={[{d: 'M-30,-20 H44 V20 H-30 Z', c: '#6F7B9C'}, {d: 'M40,-34 H84 Q104,-30 100,-6 L78,-4 V8 Q96,10 96,34 H44 Z', c: '#8E9AB8'}]} /></g>
);

// ------------------------------------------------------------------ la locomotora (origen: centro de la cabina, sobre el carril; morro a la derecha)
/** la barra delantera, la que él quiere agarrar (coordenadas de la locomotora) */
export const BARRA_X = 492, PISO = -360, COLA_L = -1650, MORRO = 640;
const Butaca: React.FC = () => <g><Dib o={7} q={[{d: 'M-78,-640 V-590 H40 V-640 Z', c: '#39415F'}, {d: 'M-100,-820 Q-104,-850 -76,-850 Q-52,-850 -50,-822 L-36,-640 H-86 Z', c: '#4B567A'}, {d: 'M-104,-884 h44 v30 h-44 Z', c: '#4B567A'}]} /></g>;
export type PropsLoco = {s: number; f: number; x?: number; c?: string; /** quién va dentro (coordenadas de la locomotora); nada = cabina vacía */ dentro?: React.ReactNode; humo?: number; tiembla?: number; id: string; boton?: boolean; largo?: boolean};
export const Loco: React.FC<PropsLoco> = ({s, f, x = 0, c = MALVA, dentro, humo = 1, tiembla = 1, id, boton = true}) => {
  const osc = c === MALVA ? '#4A3390' : tinte(c, T, 0.32), y = Math.sin(f * 1.7) * 2.4 * tiembla;
  const barra = (d: string, w = 17) => ({d, c: BAR, w});
  return (
    <g transform={`translate(${n1(x)} ${G})`}>
      {humo > 0 && <g>{Array.from({length: 9}, (_, i) => { const u = (rnd(i) + f * 0.028) % 1; return <circle key={i} cx={n1(-620 - u * 620 * humo)} cy={n1(-960 - u * 190 - Math.sin(i) * 20)} r={n1(36 + u * 92)} fill={i % 2 ? '#8C86A6' : '#A9A3BE'} opacity={(1 - u) * 0.8} />; })}</g>}
      <Bogie x={360} s={s} /><Bogie x={-1330} s={s} />
      <Dib o={8} q={[{d: 'M-1000,-300 H-60 L-90,-110 H-970 Z', c: '#5A668C'}]} />
      <Gancho x={MORRO - 6} lado={1} /><Gancho x={COLA_L + 6} lado={-1} />
      <g transform={`translate(0 ${n1(y)})`}>
        {/* capó largo */}
        <Dib o={9} q={[{d: 'M-660,-972 h110 v60 h-110 Z', c: '#5A668C'}, {d: 'M-1540,-880 Q-1540,-916 -1504,-916 H-200 V-350 H-1540 Z', c}]} />
        {[-1390, -1130].map((q) => <g key={q}><Dib o={7} q={[{d: `M${q - 90},-918 h180 v-26 h-180 Z`, c: '#5A668C'}]} /></g>)}
        <g stroke={osc} strokeWidth={12} strokeLinecap="round">{Array.from({length: 7}, (_, i) => <path key={i} d={`M${-1490},${-850 + i * 30} h250`} />)}</g>
        {[-1130, -930, -730, -530].map((q) => <path key={q} d={`M${q},-840 h150 v330 h-150 Z M${q + 116},-690 v40`} fill="none" stroke={osc} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" />)}
        <path d="M-1536,-440 H-200" stroke="#FFF3DC" strokeWidth={42} />
        {/* morro bajo */}
        <Dib o={9} q={[{d: 'M190,-742 H398 Q470,-736 476,-650 V-350 H190 Z', c}]} /><path d="M196,-440 H472" stroke="#FFF3DC" strokeWidth={42} /><path d="M240,-690 h130 v170 h-130 Z" fill="none" stroke={osc} strokeWidth={9} strokeLinejoin="round" />
        <Dib o={7} q={[{d: 'M458,-690 h30 v66 h-30 Z', c: '#FFF1A8'}]} />
        {/* cabina, con la ventana grande para que se vea si hay alguien */}
        <Dib o={10} q={[{d: 'M-238,-1084 Q0,-1118 238,-1084 V-1040 H-238 Z', c: osc}, {d: 'M-212,-1046 H212 V-350 H-212 Z', c}]} />
        <path d="M-206,-440 H206" stroke="#FFF3DC" strokeWidth={42} />
        <defs><clipPath id={`${id}-v`}><rect x={-160} y={-990} width={326} height={352} rx={22} /></clipPath></defs>
        <rect x={-160} y={-990} width={326} height={352} rx={22} fill="#CFEFFB" />
        <g clipPath={`url(#${id}-v)`}><path d="M-170,-720 H176 V-620 H-170 Z" fill="#8FA3C4" /><Butaca />{dentro}<Dib o={7} q={[{d: 'M84,-770 H190 V-600 H64 Z', c: '#6F7B9C'}, {d: 'M100,-776 L84,-826', c: '#E2483D', w: 15}, {d: 'M136,-776 L142,-818', c: T, w: 12}]} /><path d="M-140,-900 L-70,-990 M-140,-830 L-20,-990" stroke="#fff" strokeWidth={14} opacity={0.6} /></g>
        <rect x={-160} y={-990} width={326} height={352} rx={22} fill="none" stroke={T} strokeWidth={13} />
        {boton && <g><rect x={-404} y={-560} width={92} height={92} rx={14} fill="#FFF3DC" stroke={T} strokeWidth={8} /><circle cx={-358} cy={-514} r={27} fill="#E2483D" stroke={T} strokeWidth={8} /></g>}
        {/* bastidor, pasarela y barandillas */}
        <Dib o={9} q={[{d: `M${COLA_L},-362 H${MORRO} V-290 H${COLA_L} Z`, c: '#39415F'}]} />
        <Dib o={6} q={[...[-1500, -1270, -1040, -810, -580, -350].map((q) => barra(`M${q},-366 V-566`, 13)), barra('M-1500,-566 H-300 Q-262,-566 -262,-520 V-366', 13)]} />
        {/* escalones delanteros y las dos barras de subir */}
        <Dib o={8} q={[{d: `M${BARRA_X + 4},-300 H${MORRO - 8} V-96 H${BARRA_X + 26} Z`, c: '#39415F'}]} />
        {[-300, -206, -112].map((q) => <path key={q} d={`M${BARRA_X + 18},${q} H${MORRO - 20}`} stroke={BAR} strokeWidth={13} strokeLinecap="round" />)}
        <Dib o={7} q={[barra(`M${MORRO - 14},-130 V-590 Q${MORRO - 14},-616 ${MORRO - 40},-616 H${BARRA_X + 40}`), barra(`M${BARRA_X},-130 V-590 Q${BARRA_X},-622 ${BARRA_X + 34},-622`, 21)]} />
        <Dib o={7} q={[{d: 'M-1640,-130 V-566', c: BAR, w: 17}, {d: 'M-1552,-130 V-566', c: BAR, w: 17}]} />{[-300, -206, -112].map((q) => <path key={q} d={`M-1626,${q} H-1566`} stroke={BAR} strokeWidth={13} strokeLinecap="round" />)}
      </g>
    </g>
  );
};

// ------------------------------------------------------------------ vagones (760 de largo; origen = centro)
export const PASO_V = 850;
/** centro del vagón i contando desde la locomotora puesta en `x` */
export const vx = (i: number, x = 0) => x + COLA_L - 50 - 400 - i * PASO_V;
export const Rombo: React.FC<{x: number; y: number; e?: number}> = ({x, y, e = 1}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}><Dib o={9} q={[{d: 'M0,-96 L96,0 L0,96 L-96,0 Z', c: '#FFFFFF'}]} /><path d="M0,-78 L78,0 L0,78 L-78,0 Z" fill="none" stroke="#E2483D" strokeWidth={9} /><circle cy={-12} r={31} fill={T} /><rect x={-17} y={8} width={34} height={24} rx={6} fill={T} /><circle cx={-12} cy={-12} r={8} fill="#fff" /><circle cx={12} cy={-12} r={8} fill="#fff" /><path d="M-30,30 L30,54 M30,30 L-30,54" stroke={T} strokeWidth={10} strokeLinecap="round" /></g>
);
export const Vagon: React.FC<{x: number; s: number; q?: 'caja' | 'cisterna' | 'tolva'; c?: string; rombo?: boolean; f?: number}> = ({x, s, q = 'caja', c = '#C96F55', rombo, f = 0}) => { const osc = tinte(c, T, 0.3); return (
  <g transform={`translate(${n1(x)} ${n1(G + Math.sin(f * 1.5 + x) * 2)})`}>
    <Bogie x={-256} s={s} n={2} paso={150} r={58} /><Bogie x={256} s={s} n={2} paso={150} r={58} /><Gancho x={-392} lado={-1} /><Gancho x={392} lado={1} />
    <Dib o={9} q={[{d: 'M-400,-196 H400 V-150 H-400 Z', c: '#39415F'}]} />
    {q === 'caja' && <g><Dib o={9} q={[{d: 'M-392,-820 Q0,-846 392,-820 V-196 H-392 Z', c}]} /><g stroke={osc} strokeWidth={9} strokeLinecap="round">{[-310, -230, 230, 310].map((k) => <path key={k} d={`M${k},-770 V-240`} />)}</g><path d="M-150,-780 H150 V-230 H-150 Z M0,-780 V-230 M-40,-520 v60" fill="none" stroke={osc} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round" /></g>}
    {q === 'tolva' && <g><Dib o={9} q={[{d: 'M-392,-760 H392 V-430 L300,-196 H-300 L-392,-430 Z', c}]} /><g stroke={osc} strokeWidth={11}>{[-260, -130, 0, 130, 260].map((k) => <path key={k} d={`M${k},-750 V-210`} />)}</g></g>}
    {q === 'cisterna' && <g><Dib o={9} q={[{d: 'M-60,-760 h120 v70 h-120 Z', c: '#C9D2E6'}, {d: 'M-300,-706 H300 Q392,-700 392,-460 Q392,-216 300,-210 H-300 Q-392,-216 -392,-460 Q-392,-700 -300,-706 Z', c}]} /><path d="M-330,-620 Q0,-650 330,-620" stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.75} />{[-200, 200].map((k) => <path key={k} d={`M${k},-700 V-216`} stroke={osc} strokeWidth={9} />)}{rombo && <Rombo x={0} y={-452} e={1.35} />}</g>}
  </g>
); };
const COLORES = ['#C96F55', '#6E93B8', '#B8A25A', '#8A6F9C', '#5F9C86'];
/** cola de vagones detrás de la locomotora */
export const Vagones: React.FC<{s: number; f: number; x?: number; n?: number; desde?: number}> = ({s, f, x = 0, n = 2, desde = 0}) => <g>{Array.from({length: n}, (_, i) => { const k = i + desde; return <Vagon key={k} x={vx(k, x)} s={s} f={f} q={k % 3 === 1 ? 'tolva' : 'caja'} c={COLORES[((k % 5) + 5) % 5]} />; })}</g>;

// ------------------------------------------------------------------ por dentro: la cabina, mirando hacia delante
export const Asiento: React.FC<{x: number; y: number; e?: number; g?: number}> = ({x, y, e = 1, g = 0}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`}><Dib o={11} q={[{d: 'M-30,230 H30 V460 H-30 Z', c: '#5A668C'}, {d: 'M-190,120 Q-200,60 -160,60 H160 Q200,60 190,120 L170,240 H-170 Z', c: '#2F3A5F'}, {d: 'M-150,-190 Q-150,-260 -80,-262 H80 Q150,-260 150,-190 L164,110 Q0,150 -164,110 Z', c: '#4B567A'}, {d: 'M-90,-380 Q-90,-410 -60,-410 H60 Q90,-410 90,-380 V-280 H-90 Z', c: '#4B567A'}]} /><path d="M-96,-190 Q0,-214 96,-190 M-104,-60 Q0,-34 104,-60" stroke="#2F3A5F" strokeWidth={11} fill="none" strokeLinecap="round" /></g>
);
/** la vía vista desde la cabina, dentro de un rectángulo ya recortado */
export const ViaFrente: React.FC<{id: string; s: number; y?: number; cx?: number}> = ({id, s, y = 760, cx = 540}) => (
  <g><CieloV id={id} nubes={[[300, 460, 0.6], [830, 540, 0.45]]} /><Dib o={8} q={[{d: `M-600,${y} Q200,${y - 70} 540,${y - 6} T1700,${y} V2400 H-600 Z`, c: '#7CCB6E'}]} />
    {Array.from({length: 7}, (_, i) => { const u = ((i / 7 + s * 0.0016) % 1) ** 2.6; return [-1, 1].map((l) => <Dib key={`${i}${l}`} o={5 + 3 * u} q={[{d: circ(cx + l * (90 + u * 1500), y - 6 - u * 60, 14 + u * 230), c: '#3E9B5E'}]} />); })}
    <path d={`M${cx - 16},${y} H${cx + 16} L${cx + 620},2200 H${cx - 620} Z`} fill="#A79DB0" stroke={T} strokeWidth={8} />
    {Array.from({length: 10}, (_, i) => { const u = ((i / 10 + s * 0.002) % 1) ** 2.4, w = 14 + u * 520; return <rect key={i} x={n1(cx - w)} y={n1(y + u * 1300)} width={n1(w * 2)} height={n1(4 + u * 90)} rx={4} fill="#7A4E36" stroke={T} strokeWidth={n1(2 + u * 8)} />; })}
    {[-1, 1].map((l) => <path key={l} d={`M${cx + l * 7},${y} L${cx + l * 400},2200 L${cx + l * 470},2200 Z`} fill="#D5DCEC" stroke={T} strokeWidth={6} strokeLinejoin="round" />)}</g>
);
/** reloj de aguja: k 0-1, de verde a rojo. Sin cifras: las fuentes no coinciden en la velocidad máxima */
export const Aguja: React.FC<{x: number; y: number; r: number; k: number}> = ({x, y, r, k}) => { const p = (a: number, q: number): P2 => [Math.cos(((180 + a * 180) * Math.PI) / 180) * q, Math.sin(((180 + a * 180) * Math.PI) / 180) * q], arco = (a: number, b: number) => { const A = p(a, r * 0.76), B = p(b, r * 0.76); return `M${n1(A[0])},${n1(A[1])} A${n1(r * 0.76)},${n1(r * 0.76)} 0 0 1 ${n1(B[0])},${n1(B[1])}`; }, P = p(k, r * 0.72); return (
  <g transform={`translate(${n1(x)} ${n1(y)})`}><Dib o={r * 0.045} q={[{d: circ(0, 0, r), c: '#FFF3DC'}]} />{[['#3FB56B', 0, 0.36], ['#FFD23C', 0.36, 0.68], ['#E2483D', 0.68, 1]].map(([c, a, b]) => <path key={c as string} d={arco(a as number, b as number)} stroke={c as string} strokeWidth={r * 0.2} fill="none" />)}{Array.from({length: 9}, (_, i) => { const a = p(i / 8, r * 0.62), b = p(i / 8, r * 0.52); return <path key={i} d={lin(a, b)} stroke={T} strokeWidth={r * 0.03} strokeLinecap="round" />; })}<path d={lin([0, 0], P)} stroke={T} strokeWidth={r * 0.1} strokeLinecap="round" /><circle r={r * 0.13} fill={T} /></g>
); };
export const Chispas: React.FC<{x: number; y: number; f: number; n?: number; dir?: 1 | -1; v?: number}> = ({x, y, f, n = 12, dir = -1, v = 1}) => (
  <g strokeLinecap="round">{Array.from({length: n}, (_, i) => { const u = ((rnd(i) + f * (0.07 + rnd(i + 5) * 0.05)) % 1), a = 0.1 + rnd(i + 9) * 0.85, X = x + dir * Math.cos(a) * u * 380 * v, Y = y - Math.sin(a) * u * 330 * v + 260 * u * u * v, l = (1 - u) * 46; return <g key={i}><path d={`M${n1(X)},${n1(Y)} l${n1(dir * l)},${n1(-l * 0.4)}`} stroke={T} strokeWidth={21} opacity={u < 0.8 ? 1 : 0} /><path d={`M${n1(X)},${n1(Y)} l${n1(dir * l)},${n1(-l * 0.4)}`} stroke={i % 3 ? '#FFE75A' : '#FFFFFF'} strokeWidth={10} opacity={u < 0.8 ? 1 : 0} /></g>; })}</g>
);
export type {Gesto};
export {mez};
