// Short 27 · segunda mitad: la caída, el barco de turistas, el rescate y el final. Mismos personajes y mismo sentido que `niagara_planos.tsx`:
// el niño siempre a la izquierda del barco. Barco genérico, sin nombre.
import React from 'react';
import {Bicho} from './hielo_planos';
import {Catarata, Chaleco, CieloV, Espuma, Gorra, Gotas, HERMANA, HOMBRE, Medio, NINO, Niebla, Ola, Quien, Sombrero, enBorde} from './niagara_set';
import {CAM0, F0Escena, Nino, Rio, auxilio} from './niagara_planos';
import {Golpe, Texto, temblor} from './piloto_escenas';
import {Cabeza, Cam, Dib, Mano, P2, T, circ, cur, lin} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tinte, tramo} from './pintura';

const TRIPU: Quien = {camisa: '#F4F6FB', pantalon: '#26305C', piel: '#E9B48A', pelo: '#241A22', estilo: 'corto', cab: 1, h: 160, w: 72};
/** el telón de agua, de frente: hilos que suben al ritmo de la caída */
const Telon: React.FC<{f: number; vel: number; id: string}> = ({f, vel, id}) => (
  <g><defs><linearGradient id={`${id}-t`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#4FB9EA" /><stop offset="0.5" stopColor="#8FDCF8" /><stop offset="1" stopColor="#4FB9EA" /></linearGradient></defs><rect x={-600} y={-600} width={2400} height={3400} fill={`url(#${id}-t)`} />
    <g strokeLinecap="round">{Array.from({length: 26}, (_, i) => { const h = 180 + rnd(i) * 420, y = ((rnd(i + 9) * 2900 - f * vel * (0.75 + rnd(i + 3) * 0.5)) % 2900 + 2900) % 2900 - 600; return <path key={i} d={`M${n1(-60 + i * 48)},${n1(y)} v${n1(h)}`} stroke={i % 3 ? '#FFFFFF' : '#2C92D0'} strokeWidth={i % 3 ? 12 : 20} opacity={i % 3 ? 0.85 : 0.4} />; })}</g></g>
);

// ------------------------------------------------------------------ 12-13 · la caída
const Caida: React.FC<PropsPlano> = ({f}) => { const m = mez(3, 52, Math.pow(lim(f / 38), 1.25)), px = 58, y = (v: number) => 960 + (v - m) * px; return (
  <Pintado><Telon f={f} vel={70} id="b1" />
    {/* regla: los metros pasan de largo */}
    <Dib o={9} q={[{d: `M36,${n1(y(-3))} H268 V${n1(y(53))} H36 Z`, c: '#FFE75A'}]} />{Array.from({length: 51}, (_, i) => <path key={i} d={`M268,${n1(y(i))} h${i % 10 ? -28 : -52}`} stroke={T} strokeWidth={i % 10 ? 7 : 13} strokeLinecap="round" />)}
    {[0, 10, 20, 30, 40, 50].map((v) => <Texto key={v} x={122} y={y(v) + 38} t={`${v}`} size={106} c={T} borde={0} />)}
    <g transform={`translate(${n1(700 + Math.sin(f * 0.3) * 14)} ${n1(900 + Math.sin(f * 0.22) * 30)}) rotate(${n1(-20 + f * 8.5)})`}><Nino f={f} x={0} y={-80} e={1.32} flip={-1} piernas manos={auxilio(f * 1.4)} abiertas gesto={{ojos: 'susto', boca: 'grito', mira: [-5, 6]}} /></g>
    {[0, 1, 2, 3].map((i) => { const u = ((f * 1.7 + i * 11) % 34) / 34; return <Dib key={i} o={6} q={[{d: circ(520 + rnd(i + 2) * 480, 1250 - u * 1100, 14 + rnd(i) * 14), c: '#FFFFFF'}]} />; })}</Pintado>
); };
const PIEDRAS: [string, string][] = [['M560,1640 L596,1130 L742,930 L930,1010 L1010,1330 L1060,1640 Z', '#8B7186'], ['M-90,1660 L-40,1290 L120,1110 L300,1180 L372,1420 L420,1660 Z', '#7A5F74'], ['M330,1720 L390,1500 L520,1430 L640,1520 L690,1720 Z', '#9A8296']];
/** el pie de la catarata: rocas enormes y niebla */
const Pie: React.FC<{f: number; id: string; children?: React.ReactNode}> = ({f, id, children}) => (
  <g><g transform="translate(0 -300)"><Telon f={-f} vel={34} id={id} /></g><Niebla x={540} y={1700} f={f} ancho={1200} alto={900} n={14} r={150} o={0.85} />
    <Dib o={13} q={[{d: PIEDRAS[0][0], c: PIEDRAS[0][1]}]} /><path d="M742,930 L770,1120 L700,1330 M770,1120 L930,1240 M596,1130 L742,930" stroke="#5F4860" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M620,1130 L744,964 L900,1026" stroke="#D8C8D4" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <Dib o={13} q={[{d: PIEDRAS[1][0], c: PIEDRAS[1][1]}]} /><path d="M120,1110 L150,1290 L70,1480 M150,1290 L300,1370" stroke="#5F4860" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-14,1300 L122,1144 L276,1196" stroke="#C6B2C2" strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {children}
    <Dib o={13} q={[{d: PIEDRAS[2][0], c: PIEDRAS[2][1]}]} /><path d="M412,1512 L520,1462 L612,1534" stroke="#D8C8D4" strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <Ola f={f} y={1640} c="#2A95BE" amp={22} vel={7} largo={240} />{[120, 520, 900].map((x, i) => <Espuma key={x} x={x + Math.sin(f * 0.2 + i) * 24} y={1650} f={f} n={7} ancho={270} r={48} alto={44} semilla={i * 6} />)}</g>
);
const Rocas: React.FC<PropsPlano> = ({f}) => { const e = rebote(f, 25, 36), [tx, ty] = temblor(f - 10, 20); return (
  <Pintado><Cam x={540 + tx} y={mez(820, 960, tramo(f, 0, 14)) + ty} z={1 + f * 0.0014}><Pie f={f} id="b2">{f < 12 && <g transform={`translate(470 ${n1(120 + f * 118)}) rotate(${f * 26}) scale(0.42)`}><Nino f={f} x={0} y={-80} flip={-1} piernas manos={auxilio(f)} abiertas /></g>}<Gotas x={474} y={1500} f={f - 11} n={18} v={1.5} /></Pie>
    {/* silueta de una casa, para comparar */}
    {e > 0 && <g transform={`translate(792 1590) scale(${e.toFixed(3)})`} strokeLinejoin="round" strokeLinecap="round">{[[T, 34], ['#FFFFFF', 14]].map(([c, w]) => <path key={c} d="M-170,0 V-330 H170 V0 M-226,-316 L0,-540 L226,-316 M-46,0 V-150 H46 V0 M-124,-262 H-52 V-196 H-124 Z M52,-262 H124 V-196 H52 Z" stroke={c as string} strokeWidth={w as number} fill="none" />)}</g>}</Cam></Pintado>
); };
const TopoAbajo: React.FC<PropsPlano> = ({f, voz}) => { const cam = {x: 470, y: 1270, z: 1.42 + f * 0.0024}; return (
  <><Pintado><Cam {...cam}><Pie f={f} id="b3" /></Cam></Pintado>
    <Bicho q="topo" id="b3-t" cam={cam} en={[514, 1442]} e={1.34} voz={voz} acciones={[{f: 0, accion: 'piensa', mira: [-0.4, 0.8]}, {f: 46, accion: 'triste', mira: [0, 0.4]}]} />
    <Pintado><Cam {...cam}><Niebla x={760} y={1720} f={f} ancho={420} alto={420} n={8} r={90} o={0.7} /><Niebla x={220} y={1720} f={f + 30} ancho={300} alto={380} n={7} r={84} o={0.7} /></Cam></Pintado></>
); };

// ------------------------------------------------------------------ 14 · el barco de turistas
/** turista con chubasquero; mira a la izquierda. (0,0) = centro de los hombros */
const Turista: React.FC<{f: number; x: number; y: number; e?: number; c?: string; piel?: string; senala?: number; gesto?: React.ComponentProps<typeof Medio>['gesto']}> = ({f, x, y, e = 1, c = '#4C7FD6', piel = '#F2BE96', senala = 0, gesto = {}}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}>
    <Dib q={[{d: 'M-66,10 Q0,-34 66,10 L88,190 H-88 Z', c}, {d: circ(8, -78, 88), c}]} /><path d="M0,0 V180" stroke={tinte(c, '#1B2040', 0.35)} strokeWidth={9} />
    <Cabeza x={-6} y={-72} piel={piel} pelo={c} estilo="calvo" ojos={gesto.ojos ?? 'calma'} boca={gesto.boca ?? 'o'} mira={gesto.mira ?? [-7, 3]} f={f} />
    <path d="M-58,-114 Q-20,-150 26,-136 Q74,-116 74,-62 Q72,-14 44,8" stroke={T} strokeWidth={40} fill="none" strokeLinecap="round" /><path d="M-58,-114 Q-20,-150 26,-136 Q74,-116 74,-62 Q72,-14 44,8" stroke={c} strokeWidth={25} fill="none" strokeLinecap="round" />
    {senala > 0 && <g><Dib q={[{d: lin([-40, 40], [mez(-60, -190, senala), mez(120, 16, senala)]), c: tinte(c, '#FFFFFF', 0.12), w: 44}]} /><Dib o={7} q={[{d: lin([mez(-70, -206, senala), mez(130, 14, senala)], [mez(-80, -262, senala), mez(150, 12, senala)]), c: piel, w: 17}, {d: circ(mez(-66, -206, senala), mez(126, 15, senala), 22), c: piel}]} /></g>}
  </g>
);
/** barco de pasajeros: proa a la izquierda; origen = línea de agua */
const Vapor: React.FC<{f: number; x: number; y: number; e?: number; gente?: React.ReactNode; arriba?: boolean}> = ({f, x, y, e = 1, gente, arriba = true}) => (
  <g transform={`translate(${n1(x)} ${n1(y + Math.sin(f * 0.16) * 6)}) rotate(${n1(Math.sin(f * 0.13) * 1)}) scale(${e})`}>
    {arriba && <Dib o={11} q={[{d: 'M396,-640 H500 V-430 H396 Z', c: '#E2483D'}, {d: 'M384,-660 H512 V-610 H384 Z', c: T}]} />}
    <Dib o={11} q={[{d: 'M40,-430 H640 V-130 H40 Z', c: '#FFFFFF'}, {d: 'M0,-462 H680 V-420 H0 Z', c: '#D5DEF0'}]} />{[110, 240, 370, 500].map((q) => <g key={q}><rect x={q} y={-356} width={94} height={104} rx={14} fill="#7CCBF2" stroke={T} strokeWidth={10} /><path d={`M${q + 20},-280 l34,-50`} stroke="#FFFFFF" strokeWidth={11} strokeLinecap="round" /></g>)}
    {gente}
    <Dib o={11} q={[{d: 'M-700,-196 H680 V-150 Q676,40 600,110 H-500 Q-640,40 -700,-196 Z', c: '#2B4C9B'}, {d: 'M-714,-214 H684 V-160 H-700 Z', c: '#FFFFFF'}]} /><path d="M-600,-30 Q0,-16 650,-30" stroke="#E2483D" strokeWidth={24} fill="none" />
    {[-380, -180, 20, 220, 420].map((q) => <circle key={q} cx={q} cy={-92} r={25} fill="#7CCBF2" stroke={T} strokeWidth={10} />)}
  </g>
);
const Turistas: React.FC<{f: number; senala?: number; susto?: boolean}> = ({f, senala = 0, susto}) => (
  <g><Turista f={f + 7} x={-60} y={-350} c="#6F9BE3" piel="#B97A50" gesto={{ojos: susto ? 'susto' : 'feliz', boca: susto ? 'o' : 'sonrisa'}} /><Turista f={f} x={-250} y={-344} c="#4C7FD6" gesto={{ojos: susto ? 'susto' : 'feliz', boca: susto ? 'o' : 'sonrisa'}} /><Turista f={f + 3} x={-450} y={-338} c="#6F9BE3" piel="#D99C6E" senala={senala} gesto={{ojos: 'susto', boca: susto ? 'grito' : 'o'}} /></g>
);
/** el lago al pie de la catarata, con el telón de agua al fondo a la izquierda */
const Poza: React.FC<{f: number; id: string; y?: number; children?: React.ReactNode; niebla?: number}> = ({f, id, y = 1060, children, niebla = 1}) => (
  <g><CieloV id={id} nubes={[[820, 260, 0.9]]} />
    <g transform="translate(0 -20)">{[470, 580, 690, 800, 910, 1020, 1130, 1240].map((x, i) => <Dib key={x} o={8} q={[{d: circ(x, 392 + i * 17, 56 + (i % 3) * 12), c: '#5DB374'}]} />)}</g>
    <Dib o={10} q={[{d: `M340,${y} V330 L460,356 L760,430 L1500,540 V${y} Z`, c: '#A48FA0'}]} /><path d="M520,560 L1300,650 M500,720 L1300,780 M520,880 H1300" stroke="#8C7689" strokeWidth={13} strokeDasharray="170 70" strokeLinecap="round" />
    <Dib o={10} q={[{d: `M-900,300 H330 Q404,312 408,392 L430,${y} H-900 Z`, c: '#3FB0E6'}]} /><g strokeLinecap="round">{Array.from({length: 17}, (_, i) => { const h = 150 + rnd(i + 4) * 190; return <path key={i} d={`M${n1(-150 + i * 33)},${n1(345 + ((rnd(i) * 700 + f * 24) % 700))} v${n1(h)}`} stroke={i % 3 ? '#FFFFFF' : '#9BE2FA'} strokeWidth={i % 3 ? 13 : 24} />; })}<path d="M-900,322 H322 Q384,332 388,400" stroke="#FFFFFF" strokeWidth={13} fill="none" strokeDasharray="120 40" strokeDashoffset={n1(-f * 14)} /></g>
    <Niebla x={180} y={y} f={f} ancho={680} alto={460} n={12} r={120 * niebla} o={0.85} />
    <Ola f={f} y={y - 40} c="#4DB4D2" amp={9} vel={3} largo={210} linea={6} />
    {children}</g>
);
const Delante: React.FC<{f: number; y?: number}> = ({f, y = 1060}) => <g><Ola f={f} y={y + 90} c="#2A95BE" amp={15} vel={4} fase={1} /><Ola f={f} y={y + 270} c="#2380AC" amp={19} vel={5} largo={330} fase={2.4} /><Ola f={f} y={y + 480} c="#1C6A95" amp={22} vel={6} largo={420} fase={4} /></g>;
const Barco: React.FC<PropsPlano> = ({f}) => { const s = tramo(f, 30, 38); return (
  <Pintado><Cam x={mez(620, 540, tramo(f, 22, 40))} y={940} z={mez(0.94, 1.06, tramo(f, 22, 40))}><Poza f={f} id="b4"><Vapor f={f} x={900 - f * 1.2} y={1130} e={0.94} gente={<Turistas f={f} senala={s} susto={f > 28} />} /></Poza><Delante f={f} y={1080} />
    {f > 30 && <g><Nino f={f} x={232} y={1286 + Math.sin(f * 0.3) * 6} e={0.62} g={-20} flip={-1} manos={[[-70, 60], [70, 60]]} gesto={{ojos: 'cerrados', boca: 'floja'}} /><Espuma x={232} y={1322} f={f} n={6} ancho={160} r={23} /></g>}</Cam></Pintado>
); };
/** lo que se ve por los prismáticos */
const Naranja: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 3, 18), bx = mez(690, 540, k) + Math.sin(f * 0.21) * 12, by = 960 + Math.cos(f * 0.17) * 12, oy = Math.sin(f * 0.26) * 14; return (
  <Pintado><defs><mask id="b5-m"><rect width={1080} height={1920} fill="#fff" /><circle cx={330} cy={860} r={330} fill="#000" /><circle cx={750} cy={860} r={330} fill="#000" /></mask></defs>
    <Cam x={1080 - bx} y={by} z={1.72}><Poza f={f} id="b5" y={820} niebla={1.1} /><g transform="translate(0 -240)"><Ola f={f} y={1130} c="#2A95BE" amp={15} vel={4} /></g>
      <g transform={`translate(540 ${n1(906 + oy)}) rotate(${n1(-8 + Math.sin(f * 0.2) * 5)})`}><Dib q={[{d: circ(0, -62, 66), c: NINO.pelo}, {d: circ(-58, -48, 15), c: NINO.piel}, {d: circ(58, -48, 15), c: NINO.piel}]} /><Chaleco h={134} w={84} /></g>
      <Ola f={f} y={1010} c="#2380AC" amp={15} vel={5} fase={2} largo={300} /><Espuma x={540} y={1016 + oy * 0.5} f={f} n={8} ancho={300} r={28} /></Cam>
    <rect width={1080} height={1920} fill="#141830" mask="url(#b5-m)" /><g fill="none" stroke="#3A4270" strokeWidth={14}><path d="M540,606 A330,330 0 1 0 540,1114 A330,330 0 1 0 540,606 Z" /></g>
    <Golpe x={540} y={860} f={f - 20} r={190} n={12} c="#FFE75A" /></Pintado>
); };

// ------------------------------------------------------------------ 15-17 · vivo
const Vivo: React.FC<PropsPlano> = ({f}) => { const s = rebote(f, 0, 9), tos = f > 9 && f < 24; return (
  <Pintado><Cam x={520} y={850} z={1.62 + f * 0.006}><Poza f={f} id="b6" y={760} niebla={0.8} /><g transform="translate(0 -300)"><Ola f={f} y={1180} c="#2A95BE" amp={14} vel={4} /></g>
    <Nino f={f} x={560} y={mez(1180, 930, s) + Math.sin(f * 0.4) * 6} e={1.45} g={tos ? Math.sin(f * 1.6) * 4 : 0} manos={[[-104, 6], [104, -4]]} gesto={{ojos: f < 6 ? 'cerrados' : tos ? 'fuerza' : 'susto', boca: tos ? 'o' : 'grito', mira: [-3, -3]}} />
    {tos && Array.from({length: 7}, (_, i) => { const u = ((f - 9 + i * 2.1) % 13) / 13; return <Dib key={i} o={6} q={[{d: circ(530 - u * 250, 850 - u * 90 + u * u * 230, 17 - u * 6), c: '#9FE3FA'}]} />; })}
    <Ola f={f} y={1010} c="#2380AC" amp={15} vel={5} fase={2} largo={300} /><Espuma x={560} y={1014} f={f} n={9} ancho={400} r={32} /><Gotas x={560} y={1000} f={f} n={18} v={1.2} /></Cam></Pintado>
); };
const Flotador: React.FC<{x: number; y: number; g?: number; e?: number; plano?: number}> = ({x, y, g = 0, e = 1, plano = 0.45}) => { const el = (a: number, b: number) => { const p = (w: number): P2 => [Math.cos(w) * 92, Math.sin(w) * 92 * plano]; return `M${p(a).map(n1).join(',')} A92,${n1(92 * plano)} 0 0 1 ${p(b).map(n1).join(',')}`; }; return (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(g)}) scale(${e})`}><Dib o={9} q={[{d: `${el(0, Math.PI)} ${el(Math.PI, Math.PI * 2)}`, c: '#FFFFFF', w: 40}]} />{[0, 1, 2, 3].map((i) => <path key={i} d={el(i * 1.571 + 0.4, i * 1.571 + 1.05)} stroke="#E2483D" strokeWidth={40} fill="none" />)}</g>
); };
const parabola = (a: P2, b: P2, alto: number, u: number): P2 => [mez(a[0], b[0], u), mez(a[1], b[1], u) - Math.sin(u * Math.PI) * alto];
const Lanza: React.FC<PropsPlano> = ({f}) => { const u = lim((f - 16) / 37), a: P2 = [600, 700], b: P2 = [438, 1160], p = parabola(a, b, 330, u), suelto = f >= 16, cae = u >= 1, r = tramo(f, 4, 14) - tramo(f, 15, 20); return (
  <Pintado><Cam x={560} y={940} z={1.0 + f * 0.001}><Poza f={f} id="b7"><Vapor f={f} x={1180} y={1130} e={0.94} arriba={false} gente={<g><Turista f={f} x={-280} y={-344} c="#6F9BE3" gesto={{ojos: 'susto', boca: 'o'}} />
      <g transform="translate(-480 -350)"><Medio f={f} q={TRIPU} x={0} y={0} manos={[[mez(-90, -150, tramo(f, 14, 20)), mez(-40, -60, tramo(f, 14, 20)) - r * 60], [104, 80]]} gesto={{ojos: 'fuerza', boca: 'dientes'}} /><g transform="translate(-2 -78)"><Gorra /></g></g></g>} /></Poza>
      {suelto ? <g><path d={cur([590, 780], [mez(590, p[0], 0.5), Math.max(780, p[1]) + 40], p)} stroke={T} strokeWidth={17} fill="none" /><path d={cur([590, 780], [mez(590, p[0], 0.5), Math.max(780, p[1]) + 40], p)} stroke="#F2D38B" strokeWidth={8} fill="none" /></g> : null}
      <Flotador x={suelto ? p[0] : 590 + r * 12} y={suelto ? p[1] : 700 - r * 40} g={suelto && !cae ? f * 16 : 0} plano={cae ? 0.36 : 0.8} />
      <Ola f={f} y={1160} c="#2A95BE" amp={15} vel={4} fase={1} />
      <Nino f={f} x={160} y={1200 + Math.sin(f * 0.3) * 8} e={0.94} flip={-1} manos={auxilio(f)} abiertas gesto={{ojos: 'susto', boca: 'grito', mira: [-8, -4]}} /><Espuma x={160} y={1256} f={f} n={7} ancho={220} r={27} />
      <Gotas x={440} y={1170} f={f - 53} n={10} v={0.8} />
      <g transform="translate(0 100)"><Ola f={f} y={1170} c="#2380AC" amp={19} vel={5} largo={330} fase={2.4} /><Ola f={f} y={1390} c="#1C6A95" amp={22} vel={6} largo={420} fase={4} /></g></Cam></Pintado>
); };
/** primer plano del niño en el agua; el flotador cae en `en` en el fotograma `t` */
const EnAgua: React.FC<{f: number; id: string; t: number; en: P2; bien?: boolean}> = ({f, id, t, en, bien}) => { const u = lim((f - t + 15) / 15), p = parabola([1160, 260], en, 260, u), cae = f >= t, abraza = bien ? tramo(f, t, t + 7) : 0, y = 960 + Math.sin(f * 0.35) * 8; const soga: P2 = [1300, 520]; return (
  <Pintado><Cam x={540} y={900} z={1.12 + f * 0.002}><Poza f={f} id={id} y={800} niebla={0.8} /><g transform="translate(0 -260)"><Ola f={f} y={1180} c="#2A95BE" amp={14} vel={4} /></g>
    {u > 0 && [T, '#F2D38B'].map((c, i) => <path key={c} d={cur(soga, [mez(soga[0], p[0], 0.45), mez(soga[1], p[1], 0.8) + 60], p)} stroke={c} strokeWidth={i ? 9 : 20} fill="none" />)}
    {bien && cae && <path d={`M${en[0] - 118},${en[1]} A118,42 0 0 1 ${en[0] + 118},${en[1]}`} stroke={T} strokeWidth={66} fill="none" />}{bien && cae && <path d={`M${en[0] - 118},${en[1]} A118,42 0 0 1 ${en[0] + 118},${en[1]}`} stroke="#FFFFFF" strokeWidth={48} fill="none" />}
    <Nino f={f} x={430} y={y} e={1.35} flip={-1} manos={bien && cae ? [[mez(-104, -96, abraza), mez(-90, 62, abraza)], [mez(104, 96, abraza), mez(-90, 64, abraza)]] : cae && !bien ? [[-118, -10], [90, 30]] : auxilio(f)} abiertas={abraza < 0.5} gesto={bien && cae ? {ojos: 'feliz', boca: 'sonrisa'} : {ojos: 'susto', boca: cae ? 'o' : 'grito', mira: cae ? [-8, 4] : [-6, -8]}} />
    {!(bien && cae) && u > 0 && <Flotador x={p[0]} y={p[1]} g={cae ? 0 : f * 17} e={1.28} plano={cae ? 0.36 : 0.8} />}
    <Ola f={f} y={1066} c="#2380AC" amp={15} vel={5} fase={2} largo={300} /><Espuma x={430} y={1066} f={f} n={8} ancho={320} r={30} />
    {bien && cae && <g transform={`translate(${en[0]} ${n1(en[1] + Math.sin(f * 0.35) * 8)})`}><Dib o={9} q={[{d: 'M-118,0 A118,42 0 0 0 118,0', c: '#FFFFFF', w: 48}]} /><path d="M-84,30 Q-60,40 -34,41 M40,41 Q66,39 88,28" stroke="#E2483D" strokeWidth={48} fill="none" /><Mano x={-128} y={0} g={-150} piel={NINO.piel} e={1.2} /><Mano x={128} y={0} g={-30} piel={NINO.piel} e={1.2} /></g>}
    <Gotas x={p[0]} y={p[1] + 20} f={f - t} n={15} /><Golpe x={en[0]} y={en[1] - 40} f={bien ? f - t : -1} r={230} n={12} c="#FFE75A" /></Cam></Pintado>
); };
const Falla: React.FC<PropsPlano> = ({f}) => <EnAgua f={f} id="b8" t={20} en={[836, 1030]} />;
const Tercera: React.FC<PropsPlano> = ({f}) => <EnAgua f={f} id="b9" t={28} en={[430, 1036]} bien />;
const Cubierta: React.FC<{f: number; id: string; children?: React.ReactNode}> = ({f, id, children}) => (
  <g><CieloV id={id} nubes={[[230, 330, 0.9], [860, 250, 0.7]]} /><Dib o={10} q={[{d: 'M-400,760 Q200,720 700,744 T1700,730 V1100 H-400 Z', c: '#A48FA0'}]} /><Niebla x={820} y={900} f={f} ancho={420} alto={300} n={8} r={90} o={0.9} /><Ola f={f} y={900} c="#2A95BE" amp={10} vel={3} />
    <Dib o={9} q={[...[-60, 190, 440, 690, 940, 1190].map((x) => ({d: `M${x},840 V1330`, c: '#FFFFFF', w: 26})), {d: 'M-300,840 H1500', c: '#FFFFFF', w: 34}, {d: 'M-300,1010 H1500', c: '#D5DEF0', w: 20}, {d: 'M-300,1170 H1500', c: '#D5DEF0', w: 20}]} />
    <Dib o={11} q={[{d: 'M-400,1330 H1600 V2600 H-400 Z', c: '#C98A4A'}]} /><path d="M-400,1450 H1600 M-400,1590 H1600 M-400,1750 H1600" stroke="#8F5A2C" strokeWidth={10} />{children}</g>
);
/** marinero de cuerpo entero sobre la cubierta */
const Marinero: React.FC<{f: number; x: number; y: number; e: number; gesto: React.ComponentProps<typeof Medio>['gesto']}> = ({f, x, y, e, gesto}) => (
  <g transform={`translate(${x} ${y}) scale(${e})`}><Dib q={[-1, 1].flatMap((k) => [{d: lin([k * 30, 140], [k * 34, 330]), c: TRIPU.pantalon, w: 58}, {d: `M${k * 34 - 50},358 Q${k * 34 - 48},326 ${k * 34 - 18},324 H${k * 34 + 28} V360 Z`, c: '#241A22'}])} /><Medio f={f} q={TRIPU} x={0} y={0} manos={[[-104, 84], [96, 96]]} gesto={gesto} /><g transform="translate(-2 -78)"><Gorra /></g></g>
);
const Traga: React.FC<PropsPlano> = ({f}) => { const c = f > 8 && f < 46, L = lim((f - 8) / 9) * (1 - lim((f - 40) / 7)), s = Math.min(f, 46); return (
  <Pintado><Cam x={520} y={960} z={1.02 + f * 0.0016}><Cubierta f={f} id="b10">
    <Marinero f={f} x={846} y={960} e={1.26} gesto={{ojos: 'susto', boca: c ? 'grito' : 'o', mira: [-8, 4]}} />
    <Medio f={f} q={NINO} chaleco x={500} y={1052} e={1.62} manta="#8D6BC8" gesto={{ojos: c ? 'cerrados' : 'susto', boca: c ? 'o' : 'floja'}} giro={c ? 10 : 0} />
    {/* el chorro */}
    {L > 0.02 && [[T, 74], ['#5CC6F0', 54], ['#E9FAFF', 16]].map(([q, w]) => <path key={q} d={`M462,950 Q${n1(462 - 190 * L)},${n1(840 - 40 * L)} ${n1(462 - 306 * L)},${n1(950 + 508 * L * L)}`} stroke={q as string} strokeWidth={w as number} fill="none" strokeLinecap="round" strokeDasharray={q === '#E9FAFF' ? '50 34' : undefined} strokeDashoffset={-f * 26} />)}
    {f > 16 && <g><Dib o={9} q={[{d: `M${n1(156 - s * 2.2)},1462 Q156,1430 ${n1(156 + s * 2.6)},1462 Q156,1510 ${n1(156 - s * 2.2)},1462 Z`, c: '#7CCBF2'}]} /><Gotas x={156} y={1450} f={(f - 16) % 13} n={7} v={0.55} /></g>}
  </Cubierta></Cam></Pintado>
); };
const Agua: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 20, 29); return (
  <Pintado><Cam x={480} y={910} z={1.5 + f * 0.004}><Cubierta f={f} id="b11"><Golpe x={262} y={940} f={f - 26} r={150} n={11} c="#FFE75A" />
    <Medio f={f} q={NINO} chaleco x={510} y={1052} e={1.62} manta="#8D6BC8" gesto={{ojos: f > 22 ? 'feliz' : 'calma', boca: f > 22 ? 'sonrisa' : 'floja', mira: [f > 14 ? -7 : 0, 3]}} giro={f > 22 ? -5 : 0} />
    <g transform={`translate(${n1(mez(20, 262, k))} ${n1(mez(1130, 960, k))})`}><Dib o={11} q={[{d: lin([-60, 80], [-420, 330]), c: TRIPU.camisa, w: 96}, {d: lin([-20, 52], [-130, 130]), c: TRIPU.piel, w: 60}]} />
      <Dib o={10} q={[{d: 'M-62,-120 H74 L56,96 H-44 Z', c: '#E9FAFF'}]} /><path d="M-54,-60 H66 L52,88 H-40 Z" fill="#4FB9EA" /><path d="M-54,-60 H66" stroke="#FFFFFF" strokeWidth={11} /><path d="M-34,-92 L-24,40" stroke="#FFFFFF" strokeWidth={12} strokeLinecap="round" />
      <Dib o={10} q={[{d: lin([-46, 0], [34, -8]), c: TRIPU.piel, w: 34}, {d: lin([-50, 40], [30, 34]), c: TRIPU.piel, w: 34}, {d: lin([-46, 78], [22, 74]), c: TRIPU.piel, w: 32}]} /></g>
    </Cubierta></Cam></Pintado>
); };

// ------------------------------------------------------------------ 18-20 · el último chaleco
const Calma: React.FC<{f: number; id: string; children?: React.ReactNode; delante?: React.ReactNode}> = ({f, id, children, delante}) => (
  <Rio f={f * 0.6} id={id} tarde={0.72} vel={3} amp={8} y={980} bruma={0.7} nubes={[[250, 420, 0.9]]}>{children}{delante}</Rio>
);
const SombreroAgua: React.FC<{f: number; x: number; y: number; e: number}> = ({f, x, y, e}) => (
  <g transform={`translate(${n1(x)} ${n1(y + Math.sin(f * 0.13) * 7)}) rotate(${n1(Math.sin(f * 0.1) * 4)}) scale(${e})`}><ellipse cx={2} cy={-22} rx={170} ry={26} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.6} /><Sombrero /></g>
);
const TopoSerio: React.FC<PropsPlano> = ({f, voz}) => { const cam = {x: 540, y: 960, z: 1.06 + f * 0.0014}; return (
  <><Pintado><Cam {...cam}><Calma f={f} id="b12" /><SombreroAgua f={f} x={826 + f * 0.5} y={1190} e={1.25} />
    <Dib o={10} q={[{d: 'M-400,1246 H590 V1300 H-400 Z', c: '#C98A4A'}, {d: 'M60,1300 V1900 M440,1300 V1900', c: '#8F5A2C', w: 50}]} /><path d="M130,1250 V1298 M330,1250 V1298" stroke="#8F5A2C" strokeWidth={9} /></Cam></Pintado>
    <Bicho q="topo" id="b12-t" cam={cam} en={[336, 1236]} e={1.26} voz={voz} acciones={[{f: 0, accion: 'triste', mira: [0.8, 0.5]}]} /></>
); };
const Solo: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={560} y={1010} z={1.5 + f * 0.004}><Calma f={f + 40} id="b13" /><SombreroAgua f={f + 40} x={580 + f * 0.5} y={1090} e={1.5} /></Cam></Pintado>
);
const Hermana: React.FC<PropsPlano> = ({f}) => { const baja = tramo(f, 18, 40); return (
  <Pintado><Cam x={540} y={870} z={mez(1.1, 1.36, f / 84)}><Calma f={f} id="b14" />
    <Dib o={10} q={[{d: 'M-700,1290 Q200,1236 1800,1280 V2700 H-700 Z', c: '#4B8F72'}]} />
    <Medio f={f * 0.4} q={HERMANA} chaleco x={540} y={940} e={1.7} manos={[[-60, 104], [60, 104]]} gesto={{ojos: f % 60 > 54 || f > 74 ? 'cerrados' : 'calma', boca: 'floja', mira: [-2, mez(2, 9, baja)]}} giro={mez(0, -5, baja)} />
    <g transform="translate(540 1206) scale(1.45)"><Sombrero /></g><Mano x={410} y={1156} g={20} piel={HERMANA.piel} e={1.35} /><Mano x={678} y={1160} g={160} piel={HERMANA.piel} e={1.35} />
    {f > 34 && <path d={`M${n1(496)},${n1(mez(836, 912, lim((f - 34) / 32)))} q-15,24 0,32 q15,-8 0,-32 Z`} fill="#8FE0FF" stroke={T} strokeWidth={6} />}</Cam></Pintado>
); };
/** esa mañana: se lo abrocha él mismo (las fuentes solo dicen que se lo hacían llevar) */
const Muelle: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 4, 24), clic = f - 28, m = mez(96, 24, k), my = mez(20, 74, k) + (clic >= 0 && clic < 4 ? 5 : 0); return (
  <Pintado><Cam x={570} y={890} z={1.3 + f * 0.003}><Rio f={f} id="b15" y={960} nubes={[[330, 330, 0.8]]} />
    <Dib o={10} q={[{d: 'M-500,1236 H1700 V1310 H-500 Z', c: '#D9A15B'}, {d: 'M-500,1310 H1700 V2600 H-500 Z', c: '#A86C38'}]} /><path d="M40,1240 V1306 M300,1240 V1306 M560,1240 V1306 M820,1240 V1306" stroke="#8F5A2C" strokeWidth={10} />
    <Medio f={f} q={HOMBRE} x={320} y={950} e={1.4} flip={-1} manos={[[-92, 104], [88, 110]]} gesto={{ojos: 'feliz', boca: 'sonrisa'}} giro={5} />
    <Nino f={f} x={700} y={990} e={1.5} manos={[[-m, my], [m, my + 8]]} gesto={{ojos: clic > 0 ? 'feliz' : 'calma', boca: 'sonrisa', mira: [-2, 8]}} giro={clic > 0 ? 0 : -5} />
    <Golpe x={700} y={1100} f={clic} r={44} n={10} c="#FFE75A" /></Cam></Pintado>
); };
/** del primer plano al encuadre exacto del fotograma 0 */
const Final: React.FC<PropsPlano> = ({f, dur}) => { const k = tramo(f, 12, dur - 4), q = Math.max(0, dur - 1 - f), p = enBorde(0.2); return (
  <Pintado><Cam x={mez(p.x - 70, CAM0.x, k)} y={mez(p.y - 150, CAM0.y, k)} z={Math.exp(mez(Math.log(2.3), Math.log(CAM0.z), k))}><F0Escena f={-q} /></Cam></Pintado>
); };
const Portada: React.FC<PropsPlano> = () => (
  <Pintado><Cam x={612} y={566} z={1.06}><Catarata f={6} id="bp" rapidos={1} nubes={[]} barco={false} dentro={<Nino f={0} x={516} y={842} e={1.86} g={-27} flip={-1} piernas manos={[[-108, -80], [104, -96]]} abiertas gesto={{ojos: 'susto', boca: 'grito', mira: [-7, 7]}} />}
    encima={<g><Espuma x={360} y={940} f={3} n={6} ancho={230} r={40} /><Espuma x={716} y={990} f={3} n={4} ancho={120} r={32} semilla={5} /></g>} /></Cam></Pintado>
);
export const PLANOS_ABAJO: Record<string, React.FC<PropsPlano>> = {nia_caida: Caida, nia_rocas: Rocas, nia_topo: TopoAbajo, nia_barco: Barco, nia_naranja: Naranja, nia_vivo: Vivo, nia_lanza: Lanza, nia_falla: Falla, nia_tercera: Tercera, nia_traga: Traga, nia_agua: Agua,
  nia_topo2: TopoSerio, nia_solo: Solo, nia_hermana: Hermana, nia_muelle: Muelle, nia_final: Final, nia_portada: Portada};
