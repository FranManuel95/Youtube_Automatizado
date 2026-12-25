// Short 30: planos nuevos del guion v2 (sembrar y recoger). La mano y la boca del niño salen quietas con la regla («ni moverse… ni gritar»)
// y vuelven, con el mismo encuadre, cuando la rompe. El decorado y los personajes están en `gorila_set.tsx`.
import React from 'react';
import {Abierta, CUIDADOR, CabezaG, Foso, Gorila, MURO, Manaza, Medio, NENE, Nene, PELAJE, PLATA, PropsGorila, Publico, SANITARIO, SUELO, Sombra, Tirado} from './gorila_set';
import {Bicho} from './hielo_planos';
import {Golpe, Texto, temblor} from './piloto_escenas';
import {Cam, Dib, Mano, P2, T, circ, lin} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rebote, tinte, tramo} from './pintura';

const HEMBRA = '#666C94', JOVEN = '#565D86', OTRO = '#737AA2', CIELO = '#9ED8F7';
const Lleno: React.FC<{c: string}> = ({c}) => <rect x={-300} y={-300} width={1700} height={2600} fill={c} />;
const AMAR = '#FFD23C';

// ------------------------------------------------------------------ la regla
/** «más de cien kilos» va en rótulo: la voz no se para a explicarlo */
const Peso: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 4, 14); return (
  <Pintado><Lleno c={MURO} /><CabezaG x={560} y={960 + Math.sin(f * 0.15) * 6} e={3.0 + f * 0.004} g={-3} animo="duro" mira={[-9, 11]} />
    <g transform={`translate(540 330) scale(${k.toFixed(3)}) rotate(-3)`}><Texto x={0} y={0} t="+100 KG" size={210} c={AMAR} borde={34} /></g></Pintado>
); };
/** su mano en el cemento, enorme. `dedo` levanta el índice; `cierra` agarra */
const Manita: React.FC<{f: number; dedo?: number; cierra?: number; id: string; z?: number}> = ({dedo = 0, cierra = 0, id, z = 1}) => (
  <Cam x={540} y={960} z={z}>
    <Lleno c="#D5DBE8" /><g stroke="#B9C2D6" strokeWidth={12} strokeLinecap="round"><path d="M-40,560 h210 M700,470 h260 M120,1330 h170 M760,1390 h240" /></g>
    <defs><clipPath id={`${id}-s`}><rect x={-300} y={-300} width={1700} height={2600} /></clipPath></defs>
    <path d="M1400,-300 V700 Q980,760 760,560 Q520,430 470,120 Q440,-120 560,-300 Z" fill={T} opacity={0.16} />
    <ellipse cx={600} cy={1130} rx={520} ry={70} fill={T} opacity={0.16} />
    <Dib o={13} q={[{d: lin([1300, 930], [860, 960]), c: NENE.piel, w: 200}, {d: circ(700, 960, 168), c: NENE.piel}, {d: lin([690, 850], [560, 760 + cierra * 40], [500 + cierra * 60, 730 + cierra * 90]), c: NENE.piel, w: 84},
      ...[[870, 0], [945, 1], [1020, 2], [1090, 3]].map(([y, i]) => { const s = i === 0 ? dedo : 0, c = cierra * (i ? 1 : 0.8); return {d: lin([640, y], [480 + c * 30, y + (i - 1) * 8 - s * 120], [[300, 262, 270, 320][i] + c * 170, y + (i - 1) * 18 - s * 190 + c * 46]), c: NENE.piel, w: 78}; })]} />
    <Dib o={13} q={[{d: 'M1010,790 Q960,940 1030,1100 L1400,1130 V760 Z', c: NENE.camisa}]} /><path d="M1070,800 Q1030,940 1084,1092" stroke={tinte(NENE.camisa, T, 0.28)} strokeWidth={14} fill="none" />
  </Cam>
);
const ManoQuieta: React.FC<PropsPlano> = ({f}) => <Pintado><Manita f={f} id="h1" z={1 + f * 0.002} /><g transform={`translate(540 370) scale(${rebote(f, 0, 9).toFixed(3)})`}><Texto x={0} y={0} t="NI MOVERSE" size={138} borde={28} /></g></Pintado>;
/** el mismo encuadre: 36 fotogramas quieta… y un dedo se mueve */
const ManoMueve: React.FC<PropsPlano> = ({f}) => { const a = 41, d = rebote(f, a, a + 7) * (1 - tramo(f, a + 10, a + 16)); return <Pintado><Manita f={f} id="h2" z={1.04 + f * 0.0024} dedo={d} cierra={tramo(f, a + 18, a + 28) * 0.8} /></Pintado>; };
/** su boca, enorme. `abre` 0 cerrada · 1 el grito */
const Boquita: React.FC<{f: number; abre?: number}> = ({f, abre = 0}) => { const h = mez(0, 330, abre); return (
  <g><Lleno c={NENE.piel} /><ellipse cx={150} cy={1010} rx={150} ry={95} fill="#F0A98A" opacity={0.55} /><ellipse cx={930} cy={1010} rx={150} ry={95} fill="#F0A98A" opacity={0.55} />
    <path d="M440,760 Q452,846 540,832 Q628,846 640,760" stroke={T} strokeWidth={24} fill="none" strokeLinecap="round" />
    {abre > 0.02 ? <g><ellipse cx={540} cy={1130 + h * 0.2} rx={mez(210, 270, abre)} ry={n1(h)} fill="#7A1F2C" stroke={T} strokeWidth={24} /><ellipse cx={540} cy={1130 + h * 0.75} rx={150} ry={n1(h * 0.34)} fill="#FF7F7A" /><path d={`M${n1(540 - 190 * abre)},${n1(1130 - h * 0.52)} Q540,${n1(1130 - h * 0.86)} ${n1(540 + 190 * abre)},${n1(1130 - h * 0.52)} L${n1(540 + 170 * abre)},${n1(1130 - h * 0.34)} Q540,${n1(1130 - h * 0.6)} ${n1(540 - 170 * abre)},${n1(1130 - h * 0.34)} Z`} fill="#fff" stroke={T} strokeWidth={12} /></g>
      : <path d={`M330,${n1(1120 + Math.sin(f * 0.14) * 4)} Q540,1070 750,${n1(1128 + Math.sin(f * 0.14) * 4)}`} stroke={T} strokeWidth={26} fill="none" strokeLinecap="round" />}
  </g>); };
const BocaCerrada: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={540} y={960} z={1 + f * 0.002}><Boquita f={f} /></Cam><g transform={`translate(540 370) scale(${rebote(f, 0, 9).toFixed(3)})`}><Texto x={0} y={0} t="NI GRITAR" size={150} borde={28} /></g></Pintado>;
/** el grito: el mismo encuadre de la boca y, de golpe, abierta; luego se ve al niño entero */
const GritaBoca: React.FC<PropsPlano> = ({f}) => { const [tx, ty] = [Math.sin(f * 2.1) * 9, Math.cos(f * 2.7) * 9]; return <Pintado><g transform={`translate(${n1(tx)} ${n1(ty)})`}><Cam x={540} y={1060} z={1 + f * 0.006}><Boquita f={f} abre={rebote(f, 0, 6)} /></Cam></g></Pintado>; };

// ------------------------------------------------------------------ él la está cumpliendo
const Solo: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={560} y={mez(700, 800, tramo(f, 0, 44))} z={mez(0.86, 0.74, tramo(f, 0, 44))}><Foso f={f} id="h3" alto={420} arriba={<Publico f={f} y={330} e={0.82} xs={[-60, 160, 400, 640, 900, 1130]} />}>
    <Sombra x={860} y={1306} rx={300} /><Gorila f={f} x={760} e={0.84} mano={[-20, 0]} cab={[-10, 20, -8]} animo="duro" mira={[-9, 9]} /><Sombra x={390} y={1306} rx={190} /><Tirado f={f} x={390} e={0.84} /></Foso></Cam></Pintado>
);
/** «porque está inconsciente»: su cara; la sombra del gorila le pasa por encima */
const Incons: React.FC<PropsPlano> = ({f}) => { const x = mez(500, 120, tramo(f, 2, 44)); return (
  <Pintado><Cam x={250} y={1185} z={2.7 + f * 0.004}><Foso f={f} id="h4" liso><Sombra x={330} y={1306} rx={280} /><Tirado f={f} x={330} e={1.12} /><path d={`M${n1(x)},700 q-70,60 -60,190 q-30,120 60,200 q40,140 -10,320 q-30,300 -60,900 H900 V700 Z`} fill={T} opacity={0.26} /></Foso></Cam></Pintado>
); };
/** el párpado, a punto de abrirse */
const Parpado: React.FC<PropsPlano> = ({f}) => { const t = (a: number) => (f >= a && f < a + 6 ? Math.sin((f - a) * 2.4) * 12 : 0), d = t(12) + t(28) + t(34); return (
  <Pintado><Cam x={540} y={900} z={1 + f * 0.003}><Lleno c={NENE.piel} /><path d={`M150,560 Q520,${n1(380 + d * 0.6)} 900,560`} stroke={NENE.pelo} strokeWidth={62} fill="none" strokeLinecap="round" />
    <path d={`M170,${n1(760 + d)} Q540,${n1(560 + d)} 910,${n1(760 + d)}`} stroke={tinte(NENE.piel, T, 0.22)} strokeWidth={12} fill="none" strokeLinecap="round" />
    <path d={`M140,${n1(890 - d * 0.4)} Q540,${n1(1090 - d)} 940,${n1(890 - d * 0.4)}`} stroke={T} strokeWidth={28} fill="none" strokeLinecap="round" />
    <g stroke={T} strokeWidth={20} strokeLinecap="round">{[[250, 938, -26], [380, 976, -14], [540, 990, 0], [700, 976, 14], [830, 938, 26]].map(([x, y, i]) => <path key={x} d={`M${x},${n1(y - d * 0.8)} l${i},56`} />)}</g>
    <ellipse cx={130} cy={1230} rx={170} ry={110} fill="#F0A98A" opacity={0.5} /></Cam></Pintado>
); };
/** los ojos de él, y nada más */
const OjosG: React.FC<PropsPlano> = ({f}) => <Pintado><Lleno c={PELAJE} /><CabezaG x={610} y={990} e={5.6 + f * 0.006} animo="duro" mira={[-9, mez(3, 12, tramo(f, 8, 22))]} parpado={f > 30 && f < 35 ? 1.6 : 0} /></Pintado>;

// ------------------------------------------------------------------ se sienta, levanta la mano
/** se agacha poco a poco hasta quedar sentado: `k` 0-1 */
const Sienta: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 6, 40), b = 92 * k; return (
  <Pintado><Cam x={600} y={1010} z={1.12}><Foso f={f} id="h5" alto={560} arriba={<Publico f={f} y={470} e={0.92} boca="o" brazos={false} />}><Sombra x={870} y={1306} rx={430} /><Sombra x={330} y={1306} rx={270} />
    <Tirado f={f} x={330} e={1.16} /><Gorila f={f} x={mez(860, 800, k)} y={SUELO + b} e={1.16} mano={[-70, -b / 1.16]} manoL={[80, -b / 1.16]} pies={[[350 - 40 * k, -b / 1.16], [470 - 30 * k, -b / 1.16]]} cab={[-10 - 30 * k, 60 * k, -10 * k]} animo="duro" mira={[-10, 11]} /></Foso></Cam></Pintado>
); };
/** desde donde está el niño: el cielo, su cara y la mano que sube */
const Levanta: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 2, 34), y = mez(1720, 1010, k), e = mez(2.0, 2.7, k); return (
  <Pintado><Lleno c={CIELO} /><Dib q={[{d: 'M60,2100 Q40,1000 420,860 Q640,800 860,860 Q1120,1000 1110,2100 Z', c: PELAJE}]} /><CabezaG x={640} y={640} e={1.75} animo="duro" mira={[-7, 13]} />
    <g transform={`translate(${n1(mez(300, 340, k))} ${n1(y + Math.sin(f * 0.3) * 4)}) scale(${e.toFixed(3)}) rotate(-6)`}>
      <Dib o={6} q={[{d: lin([26, 60], [60, 400]), c: PELAJE, w: 128}, {d: 'M-78,-20 Q-86,92 0,104 Q92,96 84,-20 Q50,-56 0,-54 Q-52,-56 -78,-20 Z', c: '#7A7190'}, ...[-60, -20, 22, 62].map((x, i) => ({d: lin([x, -20], [x * 1.16, -120 - [0, 22, 20, -4][i]]), c: '#7A7190', w: 37})), {d: lin([70, 40], [124, -10], [134, -46]), c: '#7A7190', w: 37}]} />
      <path d="M-50,8 Q-10,-14 44,4 M-46,44 Q0,20 52,40" stroke="#5E5678" strokeWidth={7} fill="none" strokeLinecap="round" /></g></Pintado>
); };

// ------------------------------------------------------------------ vienen los demás
const Polvo: React.FC<{x: number; y: number; f: number; n?: number; e?: number}> = ({x, y, f, n = 7, e = 1}) => f < 0 || f > 11 ? null : (
  <Dib o={7} q={Array.from({length: n}, (_, i) => ({d: circ(x + (i - (n - 1) / 2) * (30 + f * 2.2) * e, y - Math.sin((i / (n - 1)) * Math.PI) * f * 4 * e, (30 + (i % 3) * 9) * e * (1 - f / 17)), c: '#FFF6E2'}))} />
);
const Vienen: React.FC<PropsPlano> = ({f}) => { const w = f / 17; return (
  <Pintado><Cam x={620 - f * 1.2} y={1000} z={0.84}><Foso f={f} id="i1" alto={520} arriba={<Publico f={f} y={430} e={0.92} />}>
    <Gorila f={f + 5} x={1220 - f * 5} y={1276} e={0.86} plata={false} pelo={OTRO} animo="calma" mira={[-9, 5]} anda={w + 0.3} />
    <Gorila f={f + 11} x={800 - f * 5.6} y={1300} e={0.92} plata={false} pelo={JOVEN} animo="duro" mira={[-9, 5]} anda={w + 0.6} />
    <Sombra x={560 - f * 6} y={1346} rx={330} /><Gorila f={f} x={350 - f * 6} y={1340} e={1} plata={false} pelo={HEMBRA} animo="duro" mira={[-10, 7]} anda={w} /></Foso></Cam></Pintado>
); };
const Hembra: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 22); return (
  <Pintado><Cam x={450} y={1040} z={1.18 + f * 0.002}><Foso f={f} id="i2" alto={420} liso><Sombra x={250} y={1306} rx={260} /><Sombra x={960} y={1306} rx={360} />
    {(() => { const g: PropsGorila = {f, x: mez(860, 760, k), e: 1.14, plata: false, pelo: HEMBRA, animo: 'calma', mira: [-10, 11], mano: [mez(-150, -262, k), mez(-130, -176, k)], abre: true, gMano: 168, flex: 0.5, cab: [-20, 20, -7]}; return <g><Gorila {...g} parte="cuerpo" /><Tirado f={f} x={260} e={1.12} /><Gorila {...g} parte="brazo" /></g>; })()}</Foso></Cam></Pintado>
); };
/** él entra por la izquierda y la empuja con la mano abierta */
const Aparta: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 5, 13), [tx, ty] = temblor(f - 7, 20); return (
  <Pintado><g transform={`translate(${n1(tx)} ${n1(ty)})`}><Cam x={590} y={1010} z={1.02}><Foso f={f} id="i3" alto={520} arriba={<Publico f={f} y={430} e={0.92} />}>
    <Sombra x={1010} y={1300} rx={330} /><Gorila f={f} x={mez(920, 1010, k)} e={0.94} plata={false} pelo={HEMBRA} animo={f > 6 ? 'susto' : 'calma'} boca={f > 6 ? 'o' : 'recta'} mira={[-8, 0]} inc={8 * k} cab={[26 * k, -14 * k, 12 * k]} mano={[-20, -40 * k]} />
    <Sombra x={270} y={1312} rx={400} />{(() => { const g: PropsGorila = {f, x: mez(330, 400, k), y: 1306, e: 1.08, flip: -1, animo: 'duro', mira: [-10, 2], mano: [mez(-150, -330, k), mez(-200, -262, k)], abre: true, gMano: mez(210, 184, k), cab: [-14 * k, 10, -4]}; return <Gorila {...g} />; })()}
    <Tirado f={f} x={90} y={1336} e={1.04} /><Golpe x={800} y={1010} f={f - 7} r={60} n={8} /></Foso></Cam></g></Pintado>
); };
const Planta: React.FC<PropsPlano> = ({f}) => { const k = lim(f / 9), y = mez(-330, 0, k * k), [tx, ty] = temblor(f - 9, 30); return (
  <Pintado><g transform={`translate(${n1(tx)} ${n1(ty)})`}><Cam x={565} y={980} z={1.04 + f * 0.002}><Foso f={f} id="i4" alto={480} liso><Sombra x={620} y={1312} rx={mez(300, 440, k)} />
    <Gorila f={f} x={760} y={1300 + y} e={1.04} flip={-1} animo="duro" boca={f > 14 ? 'dientes' : 'recta'} mira={[-10, 2]} mano={[-90, 0]} manoL={[40, 0]} /><Polvo x={900} y={1312} f={f - 9} e={1.4} /><Polvo x={330} y={1312} f={f - 9} e={1.2} /><Tirado f={f} x={250} y={1350} e={1.08} /></Foso></Cam></g></Pintado>
); };
/** «entre el niño… y todos»: la cámara va del niño a los demás */
const Entre: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 16, 38); return (
  <Pintado><Cam x={mez(60, 1010, k)} y={mez(1080, 990, k)} z={mez(1.3, 0.8, k)}><Foso f={f} id="i5" alto={520} liso>
    <Gorila f={f + 5} x={1850} y={1280} e={0.84} plata={false} pelo={OTRO} animo="calma" mira={[-9, 4]} /><Gorila f={f + 11} x={1480} y={1300} e={0.9} plata={false} pelo={JOVEN} animo="duro" mira={[-9, 2]} /><Sombra x={1330} y={1336} rx={320} /><Gorila f={f + 3} x={1090} y={1332} e={0.94} plata={false} pelo={HEMBRA} animo="calma" mira={[-9, 0]} />
    <Sombra x={330} y={1312} rx={400} /><Gorila f={f} x={500} y={1312} e={1.1} flip={-1} animo="duro" mira={[-10, 0]} mano={[-90, 0]} manoL={[30, 0]} /><Sombra x={-30} y={1356} rx={260} o={0.14} /><Tirado f={f} x={-20} y={1352} e={1.12} /></Foso></Cam></Pintado>
); };
/** el único plano de Topo y Chispa: asomados a la barandilla, con la gente */
const c9 = {x: 540, y: 960, z: 1};
const Asoman: React.FC<PropsPlano> = ({f, voz}) => { const s = 1 - rebote(f, 0, 8), t = 1 - rebote(f, 3, 11); return (
  <><Pintado><g transform="translate(540 1820) scale(1.6) translate(-540 -620)"><Foso f={f} id="i6" arriba={<Publico f={f} y={330} e={0.82} xs={[235, 860]} brazos={false} boca="o" />} /></g></Pintado>
    <Bicho q="chispa" id="i6-c" cam={c9} en={[760, 1550 + t * 520]} e={1.2} voz={voz} acciones={[{f: 0, accion: 'triste', mira: [-0.3, 1]}]} />
    <Bicho q="topo" id="i6-t" cam={c9} en={[330, 1570 + s * 520]} e={1.3} voz={voz} acciones={[{f: 0, accion: 'piensa', mira: [0.3, 1]}]} />
    <Pintado><g stroke={T} strokeLinecap="round">{[-20, 160, 340, 520, 700, 880, 1060].map((x) => <path key={x} d={`M${x},1330 V1600`} strokeWidth={26} />)}<path d="M-60,1330 H1140" strokeWidth={66} /><path d="M-60,1330 H1140" strokeWidth={42} stroke="#fff" /></g><Dib o={10} q={[{d: 'M-60,1590 H1140 V2000 H-60 Z', c: MURO}, {d: 'M-60,1570 H1140 V1640 H-60 Z', c: '#FFF6E2'}]} /></Pintado></>
); };

// ------------------------------------------------------------------ se despierta
/** él oye algo detrás: primero se le van los ojos; luego, la cabeza */
const Nota: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 8, 13), h = rebote(f, 18, 28); return (
  <Pintado><Lleno c={MURO} /><CabezaG x={mez(620, 540, h)} y={930 + h * 60} e={3.2 + f * 0.004} g={mez(5, -9, h)} animo="duro" mira={[mez(9, -11, k), mez(0, 12, k)]} /></Pintado>
); };
const Congela: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 0, 7); return <Pintado><Lleno c={AMAR} /><CabezaG x={560} y={960 - k * 40} e={mez(4.1, 3.2, k)} g={-2 + (f > 8 ? Math.sin(f * 2.6) * 1.2 : 0)} animo="susto" boca="o" mira={[-4, 9]} /></Pintado>; };
const Corre: React.FC<PropsPlano> = ({f}) => { const s = Math.max(0, f - 14), x = 610 + s * s * 0.62 + s * 5, [tx, ty] = temblor(f - 16, 14); return (
  <Pintado><g transform={`translate(${n1(tx)} ${n1(ty)})`}><Cam x={540} y={1000} z={0.96}><Foso f={f} id="j1" alto={520} arriba={<Publico f={f} y={430} e={0.92} />}><Sombra x={210} y={1306} rx={240} /><Tirado f={f} x={210} e={1.12} alza={46} gesto={{ojos: 'susto', boca: 'grito', mira: [7, -4]}} />
    {f < 60 && <g><Sombra x={x - 60} y={1316} rx={360} /><Gorila f={f} x={x + 200} y={1312 - Math.abs(Math.sin(s * 0.42)) * 40} e={1.04} flip={-1} animo="susto" boca="dientes" mira={s ? [-8, 0] : [8, 6]} inc={s ? Math.sin(s * 0.42) * 5 : -4} anda={s ? s / 9 : undefined} /></g>}
    {[14, 22, 30].map((a) => <Polvo key={a} x={420 + (a - 14) * 22} y={1312} f={f - a} e={1.5} />)}</Foso></Cam></g></Pintado>
); };
/** la caseta: hueco oscuro detrás de ellos y pared delante, para que entren de verdad */
const Hueco: React.FC = () => <Dib o={10} q={[{d: 'M690,1240 V840 Q690,700 830,700 H1500 V1240 Z', c: '#2B3157'}]} />;
const Caseta: React.FC<{x?: number}> = ({x = 850}) => <g><Dib o={10} q={[{d: `M${x},1340 V640 H2100 V1340 Z`, c: '#C98F5A'}, {d: `M640,700 L700,560 H2100 V700 Z`, c: '#8D5A3A'}]} /><g stroke="#A97243" strokeWidth={10} strokeLinecap="round">{[800, 900, 1000, 1100, 1200].map((y, i) => <path key={y} d={`M${x + 40 + (i % 2) * 60},${y} h150 M${x + 260 - (i % 2) * 40},${y} h120`} />)}</g></g>;
const Dentro: React.FC<PropsPlano> = ({f}) => { const w = f / 13; return (
  <Pintado><Cam x={560} y={1000} z={1.0}><Foso f={f} id="j2" alto={420} liso><Hueco />
    <Gorila f={f} x={730 + f * 9} y={1296} e={0.76} flip={-1} plata={false} pelo={OTRO} animo="calma" mira={[-9, 2]} anda={w} /><Gorila f={f + 7} x={400 + f * 9.6} y={1312} e={0.84} flip={-1} plata={false} pelo={HEMBRA} animo="calma" mira={[-9, 2]} anda={w + 0.4} />
    <Gorila f={f + 3} x={-60 + f * 11} y={1330} e={1.04} flip={-1} animo="duro" mira={[-9, 2]} anda={w + 0.7} /><Caseta /></Foso></Cam></Pintado>
); };
const Fuera: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 14, 24); return (
  <Pintado><Cam x={450 - f * 0.4} y={1030} z={1.12 + f * 0.003}><Foso f={f} id="j3" alto={420} liso><Sombra x={790} y={1306} rx={360} /><Gorila f={f} x={mez(760, 690, tramo(f, 24, 44))} e={1.1} plata={false} pelo={JOVEN} animo="duro" mira={[mez(8, -10, k), mez(0, 9, k)]} cab={[-8 * k, 14 * k, mez(6, -8, k)]} mano={[-60, 0]} />
    <Sombra x={200} y={1306} rx={210} /><Tirado f={f} x={200} e={1.02} alza={40} gesto={{ojos: 'susto', boca: 'o', mira: [7, -5]}} /></Foso></Cam></Pintado>
); };
// ------------------------------------------------------------------ bajan a por él
const Palo: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 2, 12), v = Math.sin(f * 0.5) * 10 * k, hx = 520, hy = 1060; return (
  <Pintado><Cam x={590} y={1000} z={1.08 + f * 0.002}><Foso f={f} id="j4" alto={480} liso><Sombra x={1000} y={1300} rx={330} /><Gorila f={f} x={mez(900, 990, k)} e={1.02} plata={false} pelo={JOVEN} animo={k > 0.4 ? 'susto' : 'duro'} boca={k > 0.4 ? 'dientes' : 'recta'} mira={[-10, 4]} inc={6 * k} cab={[24 * k, -10 * k, 8 * k]} mano={[-10, -30 * k]} />
    <Sombra x={350} y={1316} rx={190} /><Medio f={f} x={350} y={864} e={1.32} q={CUIDADOR} flip={-1} piernas quietas gesto={{ojos: 'firme', boca: 'dientes', mira: [-7, 2]}} manos={[[-(hx - 350) / 1.32, (hy - 864 + v) / 1.32], [-52, 176]]} sinBrazo={undefined} />
    <Dib q={[{d: lin([330, 1150], [hx, hy + v], [mez(700, 800, k), 965 + v * 2.2]), c: '#B0713C', w: 24}]} /><Mano x={hx} y={hy + v} g={-24} piel={CUIDADOR.piel} e={1.2} /><Mano x={418} y={1106} g={-24} piel={CUIDADOR.piel} e={1.2} /></Foso></Cam></Pintado>
); };
/** el de la ambulancia con el niño en brazos; `e` 1 = plano medio */
const EnBrazos: React.FC<{f: number; x: number; y: number; e: number; gesto?: React.ComponentProps<typeof Medio>['gesto']; nene?: React.ComponentProps<typeof Medio>['gesto']; piernas?: boolean}> = ({f, x, y, e, gesto, nene, piernas}) => (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}><Medio f={f} x={0} y={0} q={SANITARIO} flip={-1} gesto={gesto ?? {ojos: 'firme', boca: 'dientes', mira: [-6, -4]}} manos={[[-60, 150], [60, 150]]} piernas={piernas} />
    <Nene f={f} x={58} y={122} e={0.74} g={-9} flip={1} piernas quietas gesto={nene ?? {ojos: 'susto', boca: 'floja', mira: [-6, 0]}} manos={[[-88, -46], [64, 70]]} />
    <Dib q={[{d: lin([-66, 30], [-78, 150], [72, 196]), c: SANITARIO.piel, w: 34}, {d: lin([-66, 30], [-78, 140], [-26, 166]), c: SANITARIO.camisa, w: 46}]} /><Mano x={92} y={200} g={14} piel={SANITARIO.piel} e={0.9} /></g>
);
const Coge: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 0, 12); return (
  <Pintado><Cam x={540} y={1000} z={1.04 + f * 0.003}><Foso f={f} id="j5" alto={480} liso><Sombra x={540} y={1316} rx={270} /><EnBrazos f={f} x={540} y={mez(1010, 800, k)} e={1.5} piernas /></Foso></Cam></Pintado>
); };
const Suben: React.FC<PropsPlano> = ({f}) => { const y = mez(1010, 640, tramo(f, 0, 38)), x = 540 + Math.sin(f * 0.2) * 12; return (
  <Pintado><Cam x={540} y={960} z={1}><Foso f={f} id="j6" alto={470} arriba={<Publico f={f} y={380} e={0.95} xs={[90, 320, 760, 990]} ojos="feliz" boca="sonrisa" />}><Dib q={[{d: lin([540, 330], [x, y - 120]), c: '#F5C93B', w: 14}]} /><EnBrazos f={f} x={x} y={y} e={1.02} piernas gesto={{ojos: 'firme', boca: 'sonrisa', mira: [-4, -8]}} /><Dib q={[{d: lin([x, y - 150], [x - 74, y + 16]), c: '#F5C93B', w: 12}, {d: lin([x, y - 150], [x + 74, y + 16]), c: '#F5C93B', w: 12}]} /></Foso></Cam></Pintado>
); };
const Vivo: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 0, 9); return (
  <Pintado><Lleno c={CIELO} /><Publico f={f * 1.2} y={720} e={1.35} xs={[60, 330, 750, 1020]} ojos="feliz" boca="sonrisa" /><g transform={`translate(540 ${n1(mez(1700, 1010, k))}) scale(${(2.35 + f * 0.005).toFixed(3)})`}><EnBrazos f={f} x={0} y={0} e={1} gesto={{ojos: 'feliz', boca: 'sonrisa'}} nene={{ojos: 'calma', boca: 'leve', mira: [-5, 3]}} /></g></Pintado>
); };
// ------------------------------------------------------------------ ¿y por qué?
const Lejos: React.FC<PropsPlano> = ({f}) => { const k = 0.35 + 0.65 * rebote(f, 3, 15); return (
  <Pintado><Cam x={560} y={960} z={1.02 + f * 0.0016}><Lleno c="#C98F5A" /><g stroke="#A97243" strokeWidth={12} strokeLinecap="round">{[320, 520, 720, 920, 1120, 1320, 1520].map((y, i) => <path key={y} d={`M${-40 + (i % 2) * 90},${y} h190 M${880 + (i % 2) * 50},${y} h200`} />)}</g>
    <Dib o={13} q={[{d: 'M240,1560 V760 Q240,420 560,420 Q880,420 880,760 V1560 Z', c: '#2B3157'}]} /><defs><clipPath id="j7"><path d="M240,1560 V760 Q240,420 560,420 Q880,420 880,760 V1560 Z" /></clipPath></defs>
    <g clipPath="url(#j7)"><CabezaG x={mez(1010, 660, k)} y={960} e={1.75} g={-5} animo="calma" mira={[-10, 6]} parpado={f % 60 > 40 && f % 60 < 45 ? 1.6 : 0} /></g><Dib o={13} q={[{d: 'M-300,1560 H1400 V2300 H-300 Z', c: '#8CCB6A'}]} /></Cam></Pintado>
); };
/** el mismo retrato que «+100 KG», y ya no da miedo: solo cambian las cejas y la boca */
const Calma: React.FC<PropsPlano> = ({f}) => <Pintado><Lleno c={MURO} /><CabezaG x={560} y={960 + Math.sin(f * 0.13) * 6} e={3.0 + f * 0.004} g={-3} animo={f < 9 ? 'duro' : 'calma'} boca={f < 14 ? 'recta' : 'suave'} mira={[-9, 11]} parpado={f > 6 && f < 11 ? 1.6 : 0} /></Pintado>;

export const PLANOS_GORILA2: Record<string, React.FC<PropsPlano>> = {gor_peso: Peso, gor_manoq: ManoQuieta, gor_manom: ManoMueve, gor_bocaq: BocaCerrada, gor_bocag: GritaBoca, gor_solo: Solo, gor_incons: Incons, gor_parpado: Parpado, gor_ojosg: OjosG, gor_sienta: Sienta, gor_levanta: Levanta, gor_vienen: Vienen, gor_hembra: Hembra, gor_aparta: Aparta, gor_planta: Planta, gor_entre: Entre, gor_asoman: Asoman, gor_nota: Nota, gor_congela: Congela, gor_corre: Corre, gor_dentro: Dentro, gor_fuera: Fuera, gor_palo: Palo, gor_coge: Coge, gor_suben: Suben, gor_vivo: Vivo, gor_lejos: Lejos, gor_calma: Calma};
