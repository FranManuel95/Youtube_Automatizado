// Short 28 · primera mitad: el gancho, cómo se escapó el tren y todo lo que no lo paró. Decorado en `tren_set.tsx`; la segunda mitad, en `tren_final.tsx`.
// El tren va siempre hacia la derecha. Dos hombres distintos: el maquinista (azul, gorra) y el que salta (naranja, casco blanco).
import React from 'react';
import {Bicho} from './hielo_planos';
import {Gorra, Medio} from './niagara_set';
import {PLANOS_TREN_2} from './tren_final';
import {BarraGrande, Corriendo, FondoLoco, Puno} from './tren_piezas';
import {Asiento, BAR, BARRA_X, Casco, Chispas, EL, G, Hombre, Loco, MALVA, MAQ, MAQ_Q, Maquinista, Paisaje, Polvo, Rayas, Rombo, Rueda, Vagon, Vagones, ViaFrente, vx} from './tren_set';
import {Persona, Ropa} from './hielo_set';
import {Golpe, Texto, temblor} from './piloto_escenas';
import {Abierta, Cabeza, Cam, Dib, Mano, P2, T, circ, lin} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tinte, tramo} from './pintura';

export const VEL = 47; // paisaje por fotograma a toda velocidad
// ------------------------------------------------------------------ 1-3 · el gancho
export const CAM0 = {x: 250, y: 1040, z: 1.1};
const F_BASE = 600; // el bucle: el último fotograma del vídeo es F0 en F_BASE - 1
export const F0Escena: React.FC<{f: number; d?: number}> = ({f, d = 58}) => (
  <Paisaje id="t0" s={f * VEL} delante={<Corriendo f={f} d={d} />}><Vagones s={f * VEL} f={f} n={1} /><Loco id="l0" s={f * VEL} f={f} /></Paisaje>
);
const F0: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={CAM0.x + f * 0.5} y={CAM0.y} z={CAM0.z + f * 0.002} r={-3}><F0Escena f={f + F_BASE} d={58 - 16 * tramo(f, 0, 20)} /></Cam><Rayas f={f + 3} ys={[150, 1690, 1800]} /></Pintado>;
/** la cabina por dentro: la butaca vacía y la vía que viene */
const Vacia: React.FC<PropsPlano> = ({f}) => { const v = Math.sin(f * 1.9) * 4; return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.005} r={Math.sin(f * 0.7) * 0.8}><rect x={-200} y={-200} width={1500} height={2400} fill="#8FA3C4" />
    <defs><clipPath id="tv-clip"><path d="M50,330 H1030 V1010 H50 Z" /></clipPath></defs>
    <g clipPath="url(#tv-clip)"><ViaFrente id="tv" s={f * VEL} y={720} cx={660} /></g><path d="M50,330 H1030 V1010 H50 Z" fill="none" stroke={T} strokeWidth={18} strokeLinejoin="round" />
    <path d="M90,470 L210,350 M90,570 L300,350 M150,680 L460,350" stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.6} />
    <Dib o={12} q={[{d: 'M-100,1050 H1200 V1420 H-100 Z', c: '#5A668C'}]} />
    {[600, 730].map((x, i) => <g key={x}><circle cx={x} cy={1140} r={54} fill="#FFF3DC" stroke={T} strokeWidth={10} /><path d={`M${x},1140 l${n1(34 * Math.cos(-0.5 + i + Math.sin(f * 0.9 + i) * 0.12))},${n1(34 * Math.sin(-0.5 + i))}`} stroke="#E2483D" strokeWidth={9} strokeLinecap="round" /></g>)}
    <g transform={`translate(${n1(v)} 0)`}><Dib o={10} q={[{d: lin([800, 1130], [770, 960]), c: '#8E9AB8', w: 26}, {d: circ(768, 944, 38), c: '#E2483D'}, {d: lin([930, 1130], [950, 990]), c: '#8E9AB8', w: 26}, {d: circ(952, 976, 34), c: BAR}]} /></g>
    <Asiento x={330} y={1190} e={1.12} g={Math.sin(f * 0.28) * 5} /></Cam></Pintado>
); };
const Intento: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={360 + f * 0.6} y={1010} z={2 + f * 0.008} r={Math.sin(f * 0.6) * 1.4}><Paisaje id="t2" s={(f + 90) * VEL} delante={<Corriendo f={f + 90} d={64 - 26 * tramo(f, 14, 38)} />}><Loco id="l2" s={(f + 90) * VEL} f={f} /></Paisaje></Cam>
    {f > 12 && <g transform={`translate(540 330) scale(${rebote(f, 12, 21).toFixed(3)})`}><Texto x={0} y={0} t="UN INTENTO" size={150} c="#FFE75A" borde={26} g={-3} /></g>}</Pintado>
);
const Chispa1: React.FC<PropsPlano> = ({f, voz}) => { const cam = {x: 260, y: 1020, z: 1.05 + f * 0.003}, x = mez(-500, 1500, f / 34); return (
  <><Pintado><Cam {...cam}><Paisaje id="t3" s={900}><Vagones s={x} f={f} x={x} n={2} /><Loco id="l3" s={x} f={f} x={x} /></Paisaje></Cam><Rayas f={f} ys={[260, 520, 760]} vel={120} o={0.75} /></Pintado>
    <Bicho q="chispa" id="t3-ch" cam={cam} en={[120, 1450]} e={1.6} voz={voz} acciones={[{f: 0, accion: 'sorpresa', mira: [1, -0.4]}]} /></>
); };

// ------------------------------------------------------------------ 4-5 · cómo se fue solo
/** palanca de cambio de agujas; k 0-1 = de un lado al otro */
const Cambio: React.FC<{x: number; k: number}> = ({x, k}) => { const a = mez(-38, 38, k) * (Math.PI / 180), P: P2 = [x + Math.sin(a) * 250, 1440 - Math.cos(a) * 250]; return (
  <g><Dib o={8} q={[{d: `M${x - 90},1430 H${x + 90} V1466 H${x - 90} Z`, c: '#7A4E36'}, {d: `M${x - 34},1376 H${x + 34} V1434 H${x - 34} Z`, c: '#6F7B9C'}, {d: lin([x, 1400], P), c: '#8E9AB8', w: 22}, {d: circ(P[0], P[1], 24), c: '#E2483D'}]} /></g>
); };
export const puntaCambio = (x: number, k: number): P2 => { const a = mez(-38, 38, k) * (Math.PI / 180); return [x + Math.sin(a) * 236, 1440 - Math.cos(a) * 236]; };
const AgujaCambio: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 10, 26), m = puntaCambio(560, k), x = 120 + f * 3; return (
  <Pintado><Cam x={430 + f * 0.6} y={1050} z={1.18 + f * 0.003}><Paisaje id="t4" s={300} delante={<g><Cambio x={560} k={k} /><Maquinista f={f} x={mez(330, 392, k)} y={1470} inc={mez(-0.15, 0.4, k)} gesto={{ojos: 'fuerza', boca: 'dientes', mira: [-6, 6]}} manos={[m, [m[0] - 22, m[1] + 40]]} /></g>}><Vagones s={x} f={f} x={x} n={1} /><Loco id="l4" s={x} f={f} x={x} humo={0.5} tiembla={0.6} /></Paisaje></Cam></Pintado>
); };
const Solo: React.FC<PropsPlano> = ({f}) => { const x = 60 + 7 * f + 0.34 * f * f, g = f > 12; return (
  <Pintado><Cam x={mez(430, 560, tramo(f, 6, 46))} y={mez(1010, 960, tramo(f, 6, 46))} z={mez(1.08, 0.98, tramo(f, 6, 46))}><Paisaje id="t5" s={300} delante={<g><Cambio x={560 - 330} k={1} /><Maquinista f={f} x={330} y={1470} flip={g ? -1 : 1} inc={g ? 0.35 : 0} giro={g ? 4 : 0} gesto={{ojos: 'susto', boca: g ? 'grito' : 'o', mira: [-8, -4]}} manos={g ? [[540, 1040 + Math.sin(f * 0.8) * 10], [250, 1180]] : [[216, 1240], [400, 1230]]} /></g>}><Vagones s={x} f={f} x={x} n={3} /><Loco id="l5" s={x} f={f} x={x} /></Paisaje></Cam></Pintado>
); };
const Corre: React.FC<PropsPlano> = ({f}) => { const v = 26, k = tramo(f, 6, 22), pil = f >= 20; return (
  <Pintado><Cam x={330} y={1030} z={1.08 + f * 0.004}><Paisaje id="t6" s={f * v} delante={<g><Polvo x={200} y={1476} f={f} /><Maquinista f={f} x={mez(20, 268, k)} y={1450} inc={-0.5} giro={-6} anda={f * 0.09} gesto={{ojos: 'fuerza', boca: 'grito', mira: [-8, -3]}} manos={[pil ? [BARRA_X, 1010] : [mez(200, BARRA_X, k), mez(1080, 1010, k)], [mez(-60, 190, k), 1200]]} /></g>}><Vagones s={f * v} f={f} n={1} /><Loco id="l6" s={f * v} f={f} /></Paisaje><Golpe x={BARRA_X} y={1010} f={f - 20} r={50} n={8} c="#FFE75A" /></Cam></Pintado>
); };
const Resbala: React.FC<PropsPlano> = ({f}) => { const k = lim((f - 3) / 15) ** 1.5, y = mez(700, 1330, k), suelta = f >= 17; return (
  <Pintado><g transform={`translate(${n1(Math.sin(f * 1.7) * 7)} 0)`}><FondoLoco f={f} />{suelta ? <g><BarraGrande f={f} mojada /><g transform={`translate(${n1(330 - (f - 17) * 46)} ${n1(1330 + (f - 17) * 30)}) scale(4.2)`}><Dib o={4} q={[{d: lin([-10, 6], [-190, 110]), c: MAQ.piel, w: 40}]} /><Abierta x={0} y={0} g={-34} piel={MAQ.piel} /></g></g> : <Puno y={y} piel={MAQ.piel} manga={MAQ.abrigo} barra={<BarraGrande f={f} mojada />} />}
    {k > 0.05 && !suelta && <g stroke="#fff" strokeWidth={15} strokeLinecap="round">{[-210, -150, 150, 210].map((d, i) => <path key={d} d={`M${540 + d},${n1(y - 260)} v${n1(-90 - 170 * k * (0.6 + rnd(i)))}`} />)}</g>}
    {f > 4 && Array.from({length: 9}, (_, i) => { const u = ((f * 0.09 + rnd(i)) % 1); return <Dib key={i} o={7} q={[{d: circ(540 + (rnd(i + 3) - 0.5) * 900 * (0.25 + u), y - 90 - u * (160 + rnd(i + 8) * 420) + 460 * u * u, 13 + rnd(i + 6) * 14), c: '#8FE0FF'}]} />; })}</g></Pintado>
); };
const Cae: React.FC<PropsPlano> = ({f}) => { const u = f, x = 330 - 6 * u, y = 1410 + Math.min(0, -190 + u * 20), parado = f > 17; return (
  <Pintado><Cam x={400} y={1040} z={1.12}><Paisaje id="t8" s={300 + f * 3} delante={<g><Polvo x={x + 130} y={1470} f={f * 1.6} n={9} ancho={330} r={48} />
    <Medio f={f} q={MAQ_Q} x={x} y={y} e={1.02} g={parado ? -96 + Math.sin(f) * 2 : -40 - u * 26} flip={-1} piernas manos={[[-120, -50], [116, 30]]} abiertas gesto={{ojos: parado ? 'fuerza' : 'susto', boca: parado ? 'dientes' : 'grito'}} /></g>}><Vagones s={f * 30} f={f} x={820 + f * 30} n={3} /><Loco id="l8" s={f * 30} f={f} x={820 + f * 30} /></Paisaje><Golpe x={250} y={1420} f={f - 7} r={90} n={9} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 6-7 · 47 vagones
const ruta = (() => { const p: P2[] = []; for (let i = 0; i <= 900; i++) { const y = 2050 - i * 2.75, a = ((2050 - y) / 760) * Math.PI; p.push([540 + Math.sin(a) * 355, y]); } const l = [0]; for (let i = 1; i < p.length; i++) l.push(l[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return {p, l}; })();
const enRuta = (d: number): {x: number; y: number; g: number} | null => { const {p, l} = ruta; if (d < 0 || d >= l[l.length - 1]) return null; let i = 1; while (l[i] < d) i++; const k = (d - l[i - 1]) / (l[i] - l[i - 1]), a = p[i - 1], b = p[i]; return {x: mez(a[0], b[0], k), y: mez(a[1], b[1], k), g: (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI}; };
/** desde el aire: la locomotora y sus 47 vagones, contados */
const Entero: React.FC<PropsPlano> = ({f}) => { const cab = 2930 + f * 6, n = Math.round(47 * tramo(f, 2, 30)); return (
  <Pintado><rect width={1080} height={1920} fill="#7CCB6E" />
    {[[-60, 300, '#A6DB7C'], [610, 560, '#F2D98B'], [-80, 1010, '#E8C878'], [640, 1330, '#A6DB7C']].map(([x, y, c], i) => <Dib key={i} o={7} q={[{d: `M${x},${y} l440,-60 l60,300 l-470,70 Z`, c: c as string}]} />)}
    {Array.from({length: 16}, (_, i) => <Dib key={i} o={7} q={[{d: circ(((i * 397) % 1080), 60 + i * 118, 34 + rnd(i) * 22), c: '#3E9B5E'}]} />)}
    <path d={lin(...ruta.p)} stroke={T} strokeWidth={74} fill="none" /><path d={lin(...ruta.p)} stroke="#C9BFCF" strokeWidth={60} fill="none" /><path d={lin(...ruta.p)} stroke="#7A4E36" strokeWidth={46} strokeDasharray="9 15" fill="none" />
    {Array.from({length: 48}, (_, i) => { const q = enRuta(cab - i * 57); if (!q || i > n) return null; const tox = i === 19 || i === 20, c = i === 0 ? MALVA : tox ? '#FFFFFF' : ['#C96F55', '#6E93B8', '#B8A25A', '#8A6F9C', '#5F9C86'][i % 5]; return <g key={i} transform={`translate(${n1(q.x)} ${n1(q.y)}) rotate(${n1(q.g)})`}><rect x={-25} y={-22} width={50} height={44} rx={tox ? 20 : 7} fill={c} stroke={T} strokeWidth={8} />{i === 0 ? <rect x={-4} y={-13} width={15} height={26} rx={4} fill="#CFEFFB" stroke={T} strokeWidth={5} /> : <path d="M-13,0 H13" stroke={T} strokeWidth={5} opacity={0.4} />}</g>; })}
    <g transform={`translate(540 960) scale(${rebote(f, 3, 12).toFixed(3)})`}><Texto x={0} y={0} t={`${n}`} size={330} c="#FFE75A" borde={34} /><Texto x={0} y={112} t="VAGONES" size={104} borde={22} /></g></Pintado>
); };
const Toxico: React.FC<PropsPlano> = ({f}) => { const x = 40 - f * 2.2; return (
  <Pintado><Cam x={400} y={1010} z={mez(0.72, 0.98, tramo(f, 18, 52))}><Paisaje id="t10" s={f * VEL}><Vagon x={x - 850} s={f * VEL} f={f} c="#6E93B8" /><Vagon x={x} s={f * VEL} f={f} q="cisterna" c="#F4F6FB" rombo /><Vagon x={x + 850} s={f * VEL} f={f} q="cisterna" c="#F4F6FB" rombo /><Vagon x={x + 1700} s={f * VEL} f={f} c="#C96F55" /></Paisaje></Cam><Rayas f={f} ys={[190, 420, 1720]} /></Pintado>
); };
const Topo1: React.FC<PropsPlano> = ({f, voz}) => { const cam = {x: 420, y: 1010, z: 1.02 + f * 0.004}; return (
  <><Pintado><Cam {...cam}><Paisaje id="t11" s={1200}><Vagones s={f * VEL} f={f} x={3300 + f * VEL} n={6} /></Paisaje></Cam><Rayas f={f} ys={[250, 560, 900]} vel={120} o={0.6} /></Pintado>
    <Bicho q="topo" id="t11-t" cam={cam} en={[420, 1450]} e={1.65} voz={voz} acciones={[{f: 0, accion: 'sorpresa', mira: [-0.6, -0.5]}]} /></>
); };

// ------------------------------------------------------------------ 8-10 · nada lo para
/** descarrilador portátil: una cuña que se pone encima del carril */
const Trampa: React.FC = () => <g><Dib o={5} q={[{d: 'M-84,0 L-30,-54 H54 L84,-12 V20 H-84 Z', c: BAR}, {d: 'M-60,14 h30 v38 h-30 Z M34,14 h30 v38 h-30 Z', c: '#E2483D'}]} /><path d="M-40,-20 L-10,-46 M0,-12 L34,-46" stroke={T} strokeWidth={12} strokeLinecap="round" /></g>;
const PonTrampa: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 4, 17), y = mez(-330, 0, k), quita = tramo(f, 25, 38), my = y - 64 - quita * 420; return (
  <Pintado><Cam x={540 + temblor(f - 17, 7)[0]} y={1260 + temblor(f - 17, 7)[1]} z={2.1 + f * 0.004}><Paisaje id="t12" s={520} postes={false} x0={-300} x1={1500}>{null}</Paisaje>
    <g transform={`translate(540 ${n1(1400 + y)})`}><Trampa /></g>
    {[-1, 1].map((s) => <g key={s}><Dib o={8} q={[{d: lin([540 + s * 190, my + 1400 - 330], [540 + s * 62, my + 1402]), c: '#B97A50', w: 40}, {d: lin([540 + s * 230, my + 1400 - 420], [540 + s * 128, my + 1400 - 170]), c: '#1FA08C', w: 60}]} /><Mano x={540 + s * 60} y={my + 1408} g={s > 0 ? 112 : 68} piel="#B97A50" e={1.15} /></g>)}
    <Golpe x={540} y={1370} f={f - 17} r={70} n={9} c="#FFE75A" /></Cam></Pintado>
); };
const Aparta: React.FC<PropsPlano> = ({f}) => { const x = mez(-900, 300, f / 9), g = f - 7, [tx, ty] = temblor(g, 16); return (
  <Pintado><Cam x={560 + tx} y={1210 + ty} z={1.5}><Paisaje id="t13" s={520} postes={false} x0={-300} x1={1700}>
    {g >= 0 && null}<Loco id="l13" s={x} f={f} x={x - 560} humo={0} /></Paisaje>
    {g < 0 ? <g transform="translate(540 1400)"><Trampa /></g> : <g transform={`translate(${n1(560 + g * 24)} ${n1(1390 - g * 52 + g * g * 1.55)}) rotate(${n1(g * 27)}) scale(1.25)`}><Trampa /></g>}
    {g >= 0 && g < 16 && <Chispas x={560} y={1390} f={g + 4} dir={1} n={14} v={1.1} />}<Golpe x={560} y={1370} f={g} r={90} n={11} c="#FFE75A" /></Cam></Pintado>
); };
const POLI: Ropa = {abrigo: '#2B4C9B', pantalon: '#26304F', gorro: '#FFFFFF', piel: '#F6CBA4', pelo: '#33232A'};
const Policia: React.FC<PropsPlano> = ({f}) => { const t = [14, 21, 28].map((q) => f - q), d = t.filter((q) => q >= 0 && q < 5).length ? 1 : 0, x = 700 + f * 44, m: P2 = [372 - d * 10, 1086 - d * 16]; return (
  <Pintado><Cam x={330} y={1030} z={1.18 + f * 0.003}><Paisaje id="t14" s={800} delante={<g><Persona f={f} x={170} y={1470} flip={-1} inc={0.12} ropa={POLI} tocado={<Gorra c="#2B4C9B" />} gesto={{ojos: 'firme', boca: 'floja', mira: [-8, -3]}} manos={[m, [m[0] - 26, m[1] + 24]]} />
    <g transform={`translate(${n1(m[0])} ${n1(m[1])}) rotate(${-9 - d * 12})`}><Dib o={6} q={[{d: 'M-8,-46 H92 V-18 H22 L14,20 H-14 Z', c: '#39415F'}]} />{d > 0 && <g transform="translate(120 -32)"><Dib o={6} q={[{d: 'M0,0 L36,-34 L42,-10 L96,-16 L50,8 L78,36 L34,24 L8,40 Z', c: '#FFE75A'}]} /></g>}</g></g>}><Vagones s={x} f={f} x={x} n={3} /><Loco id="l14" s={x} f={f} x={x} /></Paisaje></Cam></Pintado>
); };
/** el botón de apagado, de cerca: chispazos alrededor y el tren, como si nada */
const Boton: React.FC<PropsPlano> = ({f}) => { const t = [3, 9, 16], [tx, ty] = temblor(Math.min(...t.map((q) => (f - q < 0 ? 99 : f - q))), 13), P: P2[] = [[250, 640], [850, 520], [820, 1190]], sale = tramo(f, 34, 56); return (
  <Pintado><FondoLoco f={f} v={60} /><g transform={`translate(${n1(tx)} ${n1(ty + Math.sin(f * 1.8) * 3)}) `}><g transform={`translate(540 860) scale(${n1((1 - sale * 0.12) * 100)}e-2)`}><Dib o={17} q={[{d: 'M-270,-270 H270 Q300,-270 300,-240 V240 Q300,270 270,270 H-270 Q-300,270 -300,240 V-240 Q-300,-270 -270,-270 Z', c: '#FFF3DC'}]} /><Dib o={16} q={[{d: circ(0, 0, 178), c: '#A82C2C'}, {d: circ(0, -16, 160), c: '#E2483D'}]} /><path d="M-96,-88 Q-50,-138 10,-140" stroke="#FFB3A8" strokeWidth={24} strokeLinecap="round" fill="none" /></g>
    {t.map((q, i) => <Golpe key={q} x={P[i][0]} y={P[i][1]} f={f - q} r={60} n={9} c="#FFE75A" />)}</g>
    <g transform="translate(540 400)"><Texto x={0} y={0} t="APAGADO" size={126 * rebote(f, 0, 8)} borde={22} /></g>
    {f > 39 && <g transform={`translate(540 1330) scale(${rebote(f, 39, 48).toFixed(3)})`}><Texto x={0} y={0} t="NADA" size={210} c="#FFE75A" borde={28} g={-4} /></g>}</Pintado>
); };
/** camioneta de perfil hacia la derecha; origen = suelo, centro */
const Camioneta: React.FC<{x: number; y: number; s: number; f: number; children?: React.ReactNode}> = ({x, y, s, f, children}) => (
  <g transform={`translate(${n1(x)} ${n1(y + Math.sin(f * 1.1) * 4)})`}><Dib o={10} q={[{d: 'M-60,-250 L-10,-486 Q0,-516 34,-516 H214 Q240,-516 256,-490 L336,-300 V-250 Z', c: '#F4F6FB'}]} /><path d="M20,-290 L44,-462 H196 L268,-290 Z" fill="#BFE8F7" stroke={T} strokeWidth={9} strokeLinejoin="round" />{children}
    <Dib o={10} q={[{d: 'M-470,-300 H-60 L330,-300 Q500,-290 520,-220 V-100 H-470 Z', c: '#F4F6FB'}]} /><path d="M-466,-190 H516" stroke="#3FB56B" strokeWidth={26} /><path d="M20,-296 V-108 M280,-296 V-108 M50,-240 h44" stroke={T} strokeWidth={8} strokeLinecap="round" /><Dib o={7} q={[{d: 'M496,-250 h26 v52 h-26 Z', c: '#FFF1A8'}]} />
    {[-290, 330].map((q) => <g key={q}><path d={`M${q - 104},-96 a104,104 0 0 1 208,0 Z`} fill={T} /><Rueda x={q} y={-72} r={76} s={s} c="#6F7B9C" /></g>)}</g>
);
const Rapido: React.FC<PropsPlano> = ({f}) => { const n = Math.sin(f * 0.62) * tramo(f, 12, 18), s = (f + 30) * VEL; return (
  <Pintado><Cam x={222 + f * 0.4} y={1165} z={1.12 + f * 0.002}><Paisaje id="t16" s={s} delante={<g><Polvo x={-60} y={1530} f={f} n={9} ancho={420} r={46} /><Camioneta x={200 + Math.sin(f * 0.1) * 14} y={1560} s={s} f={f}>
    <defs><clipPath id="t16-v"><path d="M20,-296 L44,-462 H196 L268,-296 Z M-200,-900 H500 V-462 H-200 Z" /></clipPath></defs><g clipPath="url(#t16-v)"><Dib q={[{d: 'M62,-240 Q64,-340 134,-346 Q208,-340 212,-240 Z', c: EL.abrigo}]} /></g></Camioneta></g>}><Vagones s={s} f={f} x={700} n={3} /><Loco id="l16" s={s} f={f} x={700} /></Paisaje>
    <g transform={`translate(${n1(200 + Math.sin(f * 0.1) * 14 + 132 + n * 9)} ${n1(1560 - 392 + Math.sin(f * 1.1) * 4)}) scale(-0.72 0.72)`}><g transform={`scale(${n1((1 - Math.abs(n) * 0.14) * 100)}e-2 1)`}><Cabeza x={0} y={0} giro={n * 5} piel={EL.piel} pelo={EL.pelo} estilo="corto" ojos={f > 12 ? 'cerrados' : 'firme'} boca="floja" mira={[-8, -4]} f={f} /><Casco /></g></g></Cam><Rayas f={f} ys={[170, 340, 1800]} vel={130} /></Pintado>
); };
const Chispa2: React.FC<PropsPlano> = ({f, voz}) => { const cam = {x: 500, y: 1010, z: 1.08 + f * 0.004}, s = f * VEL; return (
  <><Pintado><Cam {...cam}><Paisaje id="t17" s={1500}><Vagones s={s} f={f} x={4200 + s} n={8} /></Paisaje></Cam><Rayas f={f} ys={[230, 470, 700]} vel={130} o={0.7} /></Pintado>
    <Bicho q="chispa" id="t17-c" cam={cam} en={[500, 1450]} e={1.65} voz={voz} acciones={[{f: 0, accion: 'sorpresa', mira: [0, 0]}]} /></>
); };
export const Bucle: React.FC<PropsPlano> = ({f, dur}) => { const ff = F_BASE + f - dur, k = tramo(f, 10, 44); return (
  <Pintado><Cam x={mez(0, CAM0.x, k)} y={mez(G - 835, CAM0.y, k)} z={mez(2.5, CAM0.z, k)} r={-3 * k}><F0Escena f={ff} d={mez(84, 58, tramo(f, 34, dur))} /></Cam></Pintado>
); };
/** la portada: el gancho, con él grande y sin nada que estorbe al texto de arriba */
const Portada: React.FC<PropsPlano> = () => <Pintado><Cam x={330} y={988} z={1.5} r={-4}><Paisaje id="tp" s={760 * VEL + 330} postes={false} delante={<Corriendo f={634} d={52} x={226} gesto={{ojos: 'susto', boca: 'grito', suda: true, mira: [-9, -4]}} />}><Vagones s={9} f={0} n={1} /><Loco id="lp" s={9} f={0} /></Paisaje></Cam><Rayas f={9} ys={[1120, 1300, 1700, 1800]} /></Pintado>;
export {Rombo, vx};

export const PLANOS_TREN: Record<string, React.FC<PropsPlano>> = {
  tren_f0: F0, tren_vacia: Vacia, tren_intento: Intento, tren_chispa: Chispa1, tren_aguja: AgujaCambio, tren_solo: Solo, tren_corre: Corre, tren_resbala: Resbala, tren_cae: Cae,
  tren_entero: Entero, tren_toxico: Toxico, tren_topo: Topo1, tren_trampa: PonTrampa, tren_aparta: Aparta, tren_policia: Policia, tren_boton: Boton, tren_rapido: Rapido, tren_chispa2: Chispa2, tren_final: Bucle, tren_portada: Portada, ...PLANOS_TREN_2,
};
