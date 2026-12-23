// Short 26 · planos del hospital. Un solo cuarto (`Sala`), ella siempre con la cabeza a la izquierda, igual que bajo el hielo.
// La sangre va por tubos de colores (azul = fría, rojo = caliente): se entiende el circuito y no hay nada desagradable.
import React from 'react';
import {Bicho} from './hielo_planos';
import {CabezaElla, CHAQ, Corazon, ESQ, Gesto, PELO, PIEL, Persona, Ropa, VERDE, pielFria} from './hielo_set';
import {Golpe, Texto} from './piloto_escenas';
import {Cabeza, Cam, Dib, Mano, P2, T, circ, lin} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tinte, tramo} from './pintura';

const MEDICO: Ropa = {abrigo: '#FFFFFF', pantalon: '#1FA08C', gorro: '#fff', piel: '#F2BE96', pelo: '#8A94AA'};
const COLEGA: Ropa = {abrigo: '#FFFFFF', pantalon: '#3E76C4', gorro: '#fff', piel: '#B97A50', pelo: '#2A1E22', estilo: 'melena'};
const ELLA: Ropa = {abrigo: CHAQ, pantalon: '#3E76C4', gorro: '#fff', piel: PIEL, pelo: PELO, estilo: 'melena'};
const Sala: React.FC<{tono?: string; y?: number}> = ({tono = '#8FD0CB', y = 1240}) => (
  <g><rect x={-800} y={-800} width={2800} height={2200} fill={tono} /><rect x={-800} y={y - 330} width={2800} height={26} fill={tinte(tono, '#FFFFFF', 0.45)} /><rect x={-800} y={y - 304} width={2800} height={400} fill={tinte(tono, '#1B2040', 0.12)} />
    <rect x={-800} y={y} width={2800} height={1500} fill={tinte(tono, '#1B2040', 0.55)} /><path d={`M-800,${y} H2000`} stroke={T} strokeWidth={10} /></g>
);
/** cama con ella tapada; (0,0) = esquina de arriba a la izquierda del colchón. `sabana` = hasta dónde llega la sábana (x) */
const Cama: React.FC<{f: number; x: number; y: number; frio: number; gesto?: Gesto; sabana?: number}> = ({f, x, y, frio, gesto = {ojos: 'cerrados', boca: 'floja'}, sabana = 250}) => (
  <g transform={`translate(${n1(x)} ${n1(y)})`}>
    <Dib o={9} q={[{d: 'M70,130 V330 M800,130 V330', c: '#7E8CAE', w: 24}, {d: circ(70, 344, 26), c: '#39415F'}, {d: circ(800, 344, 26), c: '#39415F'}, {d: 'M0,60 H880 V136 H0 Z', c: '#C9D2E6'}]} />
    <Dib q={[{d: 'M14,-14 Q18,-62 66,-60 H214 Q244,-58 240,-14 V62 H14 Z', c: '#FFFFFF'}]} />
    <Dib q={[{d: 'M236,8 Q270,-66 340,-60 L700,-44 Q800,-40 850,10 V62 H236 Z', c: pielFria(frio)}]} />
    <CabezaElla f={0} x={146} y={-70} g={-74} frio={frio} suelto={0} gesto={gesto} />
    <Dib q={[{d: `M${n1(sabana)},66 Q${n1(sabana - 8)},-60 ${n1(sabana + 70)},-84 Q${n1(Math.max(sabana + 180, 470))},-104 640,-68 Q740,-100 806,-80 Q862,-40 866,66 Z`, c: '#F4F6FB'}]} /><path d={`M${n1(sabana + 46)},60 Q${n1(sabana + 40)},-40 ${n1(sabana + 84)},-78 M640,-60 Q620,0 640,60`} stroke="#B9C8E4" strokeWidth={13} fill="none" strokeLinecap="round" />
  </g>
);
/** monitor: la línea sale por la derecha; `late` = fotogramas de cada latido */
const Monitor: React.FC<{f: number; x: number; y: number; w: number; h: number; late?: number[]}> = ({f, x, y, w, h, late = []}) => {
  const vivo = late.some((a) => f >= a), V = 21, x0 = -w / 2 + 40, x1 = w / 2 - 40, cab = f * V, pts: string[] = [];
  const alt = (u: number) => late.reduce((q, a) => { const d = u - a * V; return d < 0 || d > 200 ? q : q + (d < 40 ? -26 * Math.sin((d / 40) * Math.PI) : d < 70 ? ((d - 40) / 30) * 50 : d < 105 ? 50 - ((d - 70) / 35) * 260 : d < 145 ? -210 + ((d - 105) / 40) * 300 : 90 - ((d - 145) / 55) * 90); }, 0);
  for (let u = x0; u <= x1; u += 7) pts.push(`${u},${n1(alt(cab - (x1 - u)) * (h / 520))}`);
  return (
    <g transform={`translate(${n1(x)} ${n1(y)})`}><Dib o={12} q={[{d: `M${-w / 2 + 40},${-h / 2 - 30} H${w / 2 - 40} Q${w / 2 + 30},${-h / 2 - 30} ${w / 2 + 30},${-h / 2 + 40} V${h / 2 - 40} Q${w / 2 + 30},${h / 2 + 30} ${w / 2 - 40},${h / 2 + 30} H${-w / 2 + 40} Q${-w / 2 - 30},${h / 2 + 30} ${-w / 2 - 30},${h / 2 - 40} V${-h / 2 + 40} Q${-w / 2 - 30},${-h / 2 - 30} ${-w / 2 + 40},${-h / 2 - 30} Z`, c: '#E9EEF8'}]} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill="#0E2A3F" stroke={T} strokeWidth={10} /><g stroke="#1D4660" strokeWidth={5}>{[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${(i * w) / 6},${-h / 2 + 12} V${h / 2 - 12}`} />)}{[-1, 0, 1].map((i) => <path key={i} d={`M${-w / 2 + 12},${(i * h) / 4} H${w / 2 - 12}`} />)}</g>
      <polyline points={pts.join(' ')} fill="none" stroke={vivo ? '#5CFF9B' : '#7FE0B0'} strokeWidth={17} strokeLinejoin="round" strokeLinecap="round" /></g>
  );
};
const latido = (f: number, l: number[]) => 1 + l.reduce((q, a) => q + (f >= a ? 0.34 * Math.exp(-(f - a) / 3.4) : 0), 0);

// ------------------------------------------------------------------ 12 · sin pulso y a 13,7 °C
const Plana: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1.0 + f * 0.0025}><Sala tono="#7FB6CC" />
    <Monitor f={f} x={540} y={560} w={780} h={470} /><Dib q={[{d: 'M500,830 H580 V930 H500 Z', c: '#C9D2E6'}]} />
    <g transform="translate(760 470)"><Corazon x={0} y={0} e={1.15} parado={1} /></g><Cama f={f} x={100} y={1130} frio={0.95} /></Cam></Pintado>
);
const TERMO_A = -330, TERMO_B = 250;
/** termómetro: 0-40 °C repartidos en el tubo */
const Termo: React.FC<{x: number; y: number; e?: number; t: number; meta?: number}> = ({x, y, e = 1, t, meta = 0}) => { const Y = (q: number) => mez(TERMO_B, TERMO_A, q / 42), c = tinte('#3E9FE8', '#FF4B3E', lim((t - 13) / 22)); return (
  <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`}><Dib o={12} q={[{d: `M-62,300 V${TERMO_A - 20} Q-62,${TERMO_A - 84} 0,${TERMO_A - 84} Q62,${TERMO_A - 84} 62,${TERMO_A - 20} V300 A112,112 0 1 1 -62,300 Z`, c: '#F7FBFF'}]} />
    <path d={`M0,390 V${n1(Y(t))}`} stroke={c} strokeWidth={56} strokeLinecap="round" /><circle cx={0} cy={392} r={84} fill={c} /><path d="M-40,366 Q-34,340 -8,334" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.8} />
    {[0, 10, 20, 30, 40].map((q) => <path key={q} d={`M62,${n1(Y(q))} H28`} stroke={T} strokeWidth={10} strokeLinecap="round" />)}
    {meta > 0 && <g opacity={meta}><path d={`M-100,${n1(Y(37))} H100`} stroke={T} strokeWidth={26} strokeLinecap="round" /><path d={`M-100,${n1(Y(37))} H100`} stroke="#FFE75A" strokeWidth={12} strokeLinecap="round" /></g>}
  </g>
); };
const Grados: React.FC<PropsPlano> = ({f}) => { const t = mez(37, 13.7, tramo(f, 2, 23)), e = 1 + (f >= 23 ? 0.16 * (1 - lim((f - 23) / 7)) : 0); return (
  <Pintado><rect x={0} y={0} width={1080} height={1920} fill={tinte('#F7B98A', '#2A6FB8', tramo(f, 2, 23))} />
    {Array.from({length: 16}, (_, i) => { const k = tramo(f, 8, 26), x = 60 + rnd(i) * 960, y = ((rnd(i + 4) * 1900 + f * (5 + rnd(i) * 7)) % 1960) - 20, q = 24 + rnd(i + 7) * 24; return <path key={i} d="M0,-1 V1 M-0.87,-0.5 L0.87,0.5 M-0.87,0.5 L0.87,-0.5" transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1(f * 2 + i * 20)}) scale(${n1(q)})`} stroke="#FFFFFF" strokeWidth={9 / q} strokeLinecap="round" opacity={0.75 * k} />; })}
    <Termo x={270} y={760} e={1.35} t={t} meta={1} /><Texto x={690} y={470} t="NORMAL" size={76} c="#FFE75A" borde={18} /><Texto x={690} y={560} t="37 °C" size={96} c="#FFE75A" borde={18} />
    <g transform={`translate(722 1000) scale(${e.toFixed(3)})`}><Texto x={0} y={0} t={`${t.toFixed(1).replace('.', ',')}`} size={240} borde={32} /><Texto x={0} y={170} t="GRADOS" size={104} borde={22} /></g></Pintado>
); };

// ------------------------------------------------------------------ 13 · el médico
const MedicoPara: React.FC<PropsPlano> = ({f}) => { const llega = tramo(f, 5, 15), g = f - 16, sab = mez(mez(330, 190, tramo(f, 0, 15)), 330, tramo(f, 24, 40)), k = tramo(f, 34, 58), x0 = 120, mano: P2 = [x0 + sab + 34, 1066]; const dx = -420 * (1 - llega), md: [P2, P2] = [[mez(x0 + 60, mano[0] - 24, llega), mez(960, mano[1] - 40, llega)], [mez(x0 + 20, mano[0] - 56, llega), mez(960, mano[1] - 76, llega)]]; return (
  <Pintado><Cam x={mez(440, 385, k)} y={mez(1000, 960, k)} z={mez(1.14, 1.34, k) + f * 0.0006}><Sala tono="#8FD0CB" />
    <Persona f={f} x={x0 + 590} y={1286} ropa={COLEGA} bata manos={[[mano[0] + 14, mano[1]], [mano[0] + 70, mano[1] + 22]]} inc={-0.35} gesto={g < 0 ? {ojos: 'cerrados', boca: 'floja'} : {ojos: 'susto', boca: 'o', mira: [-7, -3]}} parte="cuerpo" />
    <Persona f={f + 3} x={x0 - 40 + dx} y={1286} flip={-1} ropa={MEDICO} bata manos={md} inc={-0.1} anda={llega < 1 ? f / 14 : undefined} gesto={{ojos: 'firme', boca: f % 9 < 5 ? 'grito' : 'floja', mira: [-7, 3]}} parte="cuerpo" />
    <Cama f={f} x={x0} y={1130} frio={0.95} sabana={sab} />
    <Persona f={f} x={x0 + 590} y={1286} ropa={COLEGA} bata manos={[[mano[0] + 14, mano[1]], [mano[0] + 70, mano[1] + 22]]} inc={-0.35} parte="brazos" /><Persona f={f + 3} x={x0 - 40 + dx} y={1286} flip={-1} ropa={MEDICO} bata manos={md} inc={-0.1} parte="brazos" />
    <Golpe x={mano[0]} y={mano[1] - 40} f={g} r={70} c="#FFE75A" /></Cam></Pintado>
); };
const Caliente: React.FC<PropsPlano> = ({f}) => { const e = rebote(f, 23, 33), t = 13.7 + Math.sin(f * 0.5) * 0.3, fl = tramo(f, 8, 26); return (
  <Pintado><Sala tono="#8FD0CB" y={1500} />
    {/* médico de medio cuerpo, señala la meta */}
    <g transform={`translate(330 ${n1(1010 + Math.sin(f * 0.3) * 3)}) scale(1.95)`}><g transform="scale(-1 1)">
      <Dib o={6} q={[{d: 'M-120,420 L-108,130 Q-60,84 6,82 Q80,86 116,140 L128,420 Z', c: '#FFFFFF'}, {d: 'M-44,90 L-10,190 L22,88 Z', c: '#1FA08C'}]} /><path d="M-10,190 V420 M-52,88 Q-70,170 -46,232" stroke={T} strokeWidth={5} fill="none" /><circle cx={-46} cy={240} r={13} fill="#C9D2E6" stroke={T} strokeWidth={5} />
      <Cabeza x={0} y={0} esc={1.06} giro={-2 + Math.sin(f * 0.7) * 2} piel={MEDICO.piel} pelo={MEDICO.pelo} estilo="corto" ojos="firme" mira={[-7, -5]} boca={f % 10 < 6 ? 'grito' : 'floja'} f={f} />
      <Dib o={6} q={[{d: lin([-84, 160], [-150, 96], [-176, mez(60, -84, tramo(f, 4, 14))]), c: '#FFFFFF', w: 46}]} /><Mano x={-178} y={mez(48, -104, tramo(f, 4, 14))} g={-70} piel={MEDICO.piel} /></g></g>
    <Termo x={850} y={880} e={1.05} t={t} meta={1} />
    {/* lo que falta por calentar */}
    <g opacity={fl}>{[0, 1, 2].map((i) => { const u = ((f + i * 8) % 24) / 24; return <path key={i} d="M-34,18 L0,-18 L34,18" transform={`translate(850 ${n1(900 - u * 340)})`} stroke="#FF7A2F" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(u * Math.PI)} />; })}</g>
    {e > 0 && <g transform={`translate(800 370) scale(${e.toFixed(3)})`}><Texto x={0} y={0} t="37 °C" size={150} c="#FFE75A" borde={26} /></g>}</Pintado>
); };

// ------------------------------------------------------------------ 14-15 · la sangre fuera, caliente y de vuelta… y late
const FRIA = '#3E8FE8', CAL = '#FF4B3E';
const Tubo: React.FC<{d: string; c: string; k: number; f: number}> = ({d, c, k, f}) => k <= 0 ? null : (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} pathLength={1} strokeDasharray={`${k} 2`} stroke={T} strokeWidth={50} /><path d={d} pathLength={1} strokeDasharray={`${k} 2`} stroke={c} strokeWidth={32} />{k >= 1 && <path d={d} stroke="#FFFFFF" strokeWidth={9} strokeDasharray="30 74" strokeDashoffset={-f * 11} opacity={0.75} />}</g>
);
const Sangre: React.FC<PropsPlano & {cerca?: [number, number, number]}> = ({f, cerca}) => { const a = tramo(f, 3, 26), q = tramo(f, 34, 52), b = tramo(f, 66, 88), fr = mez(0.95, 0.3, tramo(f, 80, 99)), cx = mez(mez(420, 700, tramo(f, 12, 34)), 520, tramo(f, 62, 84)), cy = mez(mez(1010, 780, tramo(f, 12, 34)), 930, tramo(f, 62, 84)), z = mez(mez(1.45, 1.42, tramo(f, 12, 34)), 1.0, tramo(f, 62, 84)); return (
  <Pintado><Cam x={cerca ? cerca[0] : cx} y={cerca ? cerca[1] : cy} z={cerca ? cerca[2] : z}><Sala tono="#8FD0CB" />
    <Cama f={f} x={90} y={1130} frio={fr} sabana={300} />
    <Tubo d="M430,1050 C420,900 400,700 470,640 S560,620 600,620" c={FRIA} k={a} f={f} />
    <Tubo d="M900,840 C900,960 860,980 760,960 S600,930 580,1046" c={CAL} k={b} f={f} />
    {/* la máquina: calienta y bombea */}
    <Dib o={11} q={[{d: 'M640,480 H960 Q1000,480 1000,520 V830 Q1000,870 960,870 H640 Q600,870 600,830 V520 Q600,480 640,480 Z', c: '#F4F6FB'}]} /><rect x={640} y={522} width={320} height={236} rx={26} fill={tinte('#1E3F6E', '#7A1F2C', q)} stroke={T} strokeWidth={9} />
    <path d="M672,640 q24,-90 48,0 t48,0 t48,0 t48,0 t48,0" fill="none" stroke={T} strokeWidth={44} strokeLinecap="round" /><path d="M672,640 q24,-90 48,0 t48,0 t48,0 t48,0 t48,0" fill="none" stroke={tinte(FRIA, q > 0.5 && f % 10 < 5 ? '#FFA23C' : CAL, q)} strokeWidth={26} strokeLinecap="round" />
    <circle cx={690} cy={812} r={24} fill={q > 0.5 ? CAL : '#7389A8'} stroke={T} strokeWidth={8} /><rect x={748} y={790} width={200} height={44} rx={14} fill="#1E3F6E" stroke={T} strokeWidth={8} /><rect x={756} y={798} width={n1(184 * q)} height={28} rx={9} fill="#FFA23C" />
    {q > 0.3 && [0, 1, 2].map((i) => { const u = ((f + i * 7) % 21) / 21; return <path key={i} d="M0,0 q-16,-22 0,-44 t0,-44" transform={`translate(${710 + i * 90} ${n1(462 - u * 60)})`} stroke="#FF7A2F" strokeWidth={15} fill="none" strokeLinecap="round" opacity={Math.sin(u * Math.PI)} />; })}
  </Cam></Pintado>
); };
/** la misma máquina, de cerca: la roja entra y a ella le vuelve el color */
const Vuelve: React.FC<PropsPlano> = ({f}) => <Sangre f={64 + f} dur={100} voz={{}} cerca={[452, 985, 1.52 + f * 0.003]} />;
const LATE = [2, 16, 30, 44];
const Late: React.FC<PropsPlano> = ({f, voz}) => { const e = latido(f, LATE), g = f - 2; return (
  <><Pintado><Cam x={540} y={960} z={1.03 + (e - 1) * 0.09}><Sala tono={tinte('#7FB6CC', '#FFC97A', tramo(f, 1, 6))} />
    <Monitor f={f} x={540} y={560} w={780} h={470} late={LATE.map((q) => q - 5)} /><Dib q={[{d: 'M500,830 H580 V930 H500 Z', c: '#C9D2E6'}]} />
    <Corazon x={776} y={474} e={1.15 * e} parado={f < 2 ? 1 : 0} /><Cama f={f} x={100} y={1130} frio={0.25} /><Golpe x={776} y={468} f={g} r={104} n={11} c="#FFE75A" /></Cam></Pintado>
    <Bicho q="chispa" id="h26-ch" cam={{x: 540, y: 960, z: 1}} en={[812, 1560]} e={0.96} ade={32} voz={voz} acciones={[{f: 0, accion: 'salta', mira: [-0.6, -1]}, {f: 20, accion: 'salta', mira: [-0.6, -1]}]} /></>
); };

// ------------------------------------------------------------------ 16 · el frío le protegió el cerebro
const Cerebro: React.FC<PropsPlano> = ({f}) => { const p = tramo(f, 40, 54), e = 1 + 0.03 * Math.sin(f * 0.35); return (
  <Pintado><rect x={0} y={0} width={1080} height={1920} fill={tinte('#1D4C96', '#1B6FB8', p)} />
    <g transform={`translate(540 960) scale(${(1 + f * 0.0012).toFixed(4)}) translate(-540 -960)`}>
      {/* el frío que ataca */}
      {Array.from({length: 14}, (_, i) => { const w = (i / 14) * Math.PI * 2 + 0.2, d = mez(980, 560, tramo(f, 0, 30)) + Math.sin(f * 0.3 + i) * 12 + p * 60, x = 540 + Math.cos(w) * d * 0.86, y = 900 + Math.sin(w) * d; return <g key={i} transform={`translate(${n1(x)} ${n1(y)}) rotate(${n1((w * 180) / Math.PI + 180)})`}><Dib o={9} q={[{d: 'M150,0 L-20,-46 L-70,0 L-20,46 Z', c: i % 2 ? '#BFE9FA' : '#EAFBFF'}]} /></g>; })}
      <Dib o={13} q={[{d: 'M150,2000 Q170,1420 440,1360 H680 Q950,1420 970,2000 Z', c: tinte(CHAQ, '#8FB7D8', 0.3)}, {d: 'M470,1150 H650 V1370 Q560,1440 470,1370 Z', c: tinte(pielFria(0.75), '#1B2040', 0.14)}]} />
      <Dib o={13} q={[{d: 'M300,700 Q150,760 156,1040 Q150,1300 240,1360 Q360,1380 400,1240 H720 Q760,1380 880,1360 Q970,1300 964,1040 Q970,760 820,700 Z', c: tinte(PELO, '#CFE0EE', 0.4)}]} />
      <g transform="translate(560 900) scale(4.7)"><Dib o={2.6} q={[{d: circ(0, 0, 64), c: pielFria(0.75)}]} />{[-30, 14].map((x) => <path key={x} d={`M${x - 13},14 q13,12 26,0`} stroke={T} strokeWidth={5} fill="none" strokeLinecap="round" />)}<path d="M-22,44 Q-8,38 8,44" stroke={T} strokeWidth={5} fill="none" strokeLinecap="round" /></g>
      {/* la ventana al cerebro */}
      <Dib o={13} q={[{d: 'M268,870 Q250,610 560,590 Q870,610 852,870 Q700,936 560,930 Q420,936 268,870 Z', c: tinte('#5C7FC0', '#BFF0FF', p)}]} />
      <g transform={`translate(560 768) scale(${n1(e * 100)}) scale(0.01)`}><Dib o={11} q={[{d: 'M-206,64 Q-250,-10 -186,-52 Q-172,-116 -98,-112 Q-50,-150 0,-120 Q50,-150 98,-112 Q172,-116 186,-52 Q250,-10 206,64 Q150,122 84,96 Q40,124 0,100 Q-40,124 -84,96 Q-150,122 -206,64 Z', c: tinte('#C98AA8', '#FF9DB8', p)}]} />
        <path d="M0,-112 V94 M-150,-40 Q-110,-70 -80,-34 Q-60,0 -110,14 M-60,-84 Q-30,-60 -46,-20 M-160,44 Q-120,20 -80,58 M-40,50 Q-24,20 -44,8 M150,-40 Q110,-70 80,-34 Q60,0 110,14 M60,-84 Q30,-60 46,-20 M160,44 Q120,20 80,58 M40,50 Q24,20 44,8" stroke={tinte('#8A4E70', '#C2456E', p)} strokeWidth={12} fill="none" strokeLinecap="round" /></g>
      {/* escudo */}
      {p > 0 && <g opacity={p}><path d="M268,870 Q250,610 560,590 Q870,610 852,870 Q700,936 560,930 Q420,936 268,870 Z" fill="none" stroke="#FFFFFF" strokeWidth={26} strokeLinejoin="round" /><path d="M330,720 Q370,650 440,632" stroke="#FFFFFF" strokeWidth={22} strokeLinecap="round" fill="none" /></g>}
    </g><Golpe x={560} y={760} f={f - 46} r={330} n={14} c="#BFF0FF" /></Pintado>
); };

// ------------------------------------------------------------------ 17 · antes nadie; después de ella, ocho más
const GENTE: {piel: string; pelo: string; estilo: 'corto' | 'melena' | 'rizo' | 'calvo'; ropa: string}[] = [
  {piel: '#D99C6E', pelo: '#33232A', estilo: 'corto', ropa: '#3E9E78'}, {piel: '#F6CBA4', pelo: '#C9883A', estilo: 'rizo', ropa: '#8D6BC8'}, {piel: '#F2BE96', pelo: '#7A3F22', estilo: 'melena', ropa: '#E2483D'},
  {piel: '#8E5A3C', pelo: '#2A1E22', estilo: 'corto', ropa: '#F7C548'}, {piel: PIEL, pelo: PELO, estilo: 'melena', ropa: CHAQ}, {piel: '#F6CBA4', pelo: '#E8E3DA', estilo: 'calvo', ropa: '#3E76C4'},
  {piel: '#B97A50', pelo: '#241A22', estilo: 'rizo', ropa: '#C93A72'}, {piel: '#F2BE96', pelo: '#8A3E1E', estilo: 'corto', ropa: '#1FA08C'}, {piel: '#F6CBA4', pelo: '#B05A2A', estilo: 'melena', ropa: '#F08A3C'}];
const Ficha: React.FC<{f: number; i: number; k: number}> = ({f, i, k}) => { const q = GENTE[i], x = 210 + (i % 3) * 330, y = 640 + Math.floor(i / 3) * 290, on = k > 0.5, c = (a: string) => (on ? a : tinte(a, '#5E6C94', 0.86)), e = 1 + 0.18 * Math.sin(lim(k) * Math.PI); return (
  <g transform={`translate(${x} ${y}) scale(${(e * 0.92).toFixed(3)})`}><Dib o={9} q={[{d: 'M-116,-150 H116 Q146,-150 146,-120 V120 Q146,150 116,150 H-116 Q-146,150 -146,120 V-120 Q-146,-150 -116,-150 Z', c: on ? (i === 4 ? '#FFE75A' : '#D6F2FF') : '#3A4775'}]} />
    <clipPath id={`h28-${i}`}><rect x={-141} y={-145} width={282} height={290} rx={26} /></clipPath><g clipPath={`url(#h28-${i})`}><Dib q={[{d: 'M-104,170 Q-100,62 -30,58 H34 Q104,62 108,170 Z', c: c(q.ropa)}]} /><Cabeza x={0} y={-20 + (on ? Math.sin(f * 0.5 + i) * 4 : 0)} esc={1.12} piel={c(q.piel)} pelo={c(q.pelo)} estilo={q.estilo} ojos={on ? 'feliz' : 'cerrados'} boca={on ? 'sonrisa' : 'floja'} f={f} /></g></g>
); };
const Tablero: React.FC<{f: number; k: (i: number) => number}> = ({f, k}) => <g>{GENTE.map((_, i) => <Ficha key={i} f={f} i={i} k={k(i)} />)}</g>;
const Nadie: React.FC<PropsPlano> = ({f}) => (
  <Pintado><rect x={0} y={0} width={1080} height={1920} fill="#24305E" /><g transform={`translate(540 930) scale(${(1 + f * 0.0014).toFixed(4)}) translate(-540 -930)`}><Tablero f={f} k={() => 0} /></g>
    <Texto x={540} y={250} t="ALLÍ, ANTES DE 1999" size={74} c="#C9D8F5" borde={18} /><g transform={`translate(540 400) scale(${rebote(f, 5, 15).toFixed(3)})`}><Texto x={0} y={0} t="0 SUPERVIVIENTES" size={102} borde={24} /></g></Pintado>
);
const ORDEN = [1, 3, 5, 7, 0, 2, 6, 8];
const Ocho: React.FC<PropsPlano> = ({f}) => { const z = mez(2.5, 1, tramo(f, 24, 40)), k = (i: number) => (i === 4 ? tramo(f, 1, 7) : tramo(f, 40 + ORDEN.indexOf(i) * 2.6, 45 + ORDEN.indexOf(i) * 2.6)), n = GENTE.filter((_, i) => i !== 4 && k(i) > 0.5).length; return (
  <Pintado><rect x={0} y={0} width={1080} height={1920} fill={tinte('#24305E', '#1B6FB8', tramo(f, 24, 60))} /><g transform={`translate(540 930) scale(${z.toFixed(4)}) translate(-540 -930)`}><Tablero f={f} k={k} /></g>
    {n > 0 && <g transform={`translate(540 400) scale(${(1 + (n < 8 ? 0.05 : 0.12 * (1 - lim((f - 64) / 6)))).toFixed(3)})`}><Texto x={0} y={0} t={`ELLA + ${n}`} size={160} c="#FFE75A" borde={28} /></g>}</Pintado>
); };

// ------------------------------------------------------------------ 19 · los dos, con bata
const Batas: React.FC<PropsPlano> = ({f}) => { const g = f - 16, bata = g >= 0, d = 760 * (1 - tramo(f, 46, 66)), anda = f > 44 && f < 66 ? -d / 392 : undefined; return (
  <Pintado><Cam x={mez(400, 540, tramo(f, 42, 62))} y={mez(1010, 1040, tramo(f, 42, 62))} z={mez(1.6, 1.32, tramo(f, 42, 62)) + f * 0.0006}><Sala tono={bata ? '#8FD0CB' : '#9BDCF7'} y={1330} />
    <Dib o={9} q={[{d: 'M270,570 H690 V710 H270 Z', c: '#FFFFFF'}]} /><Texto x={480} y={668} t="HOSPITAL" size={76} c="#E2483D" borde={0} />
    <Dib o={8} q={[{d: 'M224,1366 V826 Q224,780 244,762 Q264,780 264,826 V1366 Z', c: ESQ}]} />
    <Persona f={f} x={400} y={1366} flip={1} ropa={{...VERDE}} bata={bata} inc={0.05} manos={[[254, 1040], [416, 1200]]} gesto={{ojos: f > 60 || (bata && f < 40) ? 'feliz' : 'calma', boca: 'sonrisa', mira: [-6, 0]}} />
    <Persona f={f + 5} x={700 + d} y={1366} ropa={ELLA} bata inc={0.05} anda={anda} gesto={{ojos: 'feliz', boca: 'sonrisa'}} />
    {bata && <g><path d="M362,1012 Q352,1084 396,1088 Q440,1086 446,1012" stroke={T} strokeWidth={11} fill="none" strokeLinecap="round" /><circle cx={396} cy={1102} r={17} fill="#C9D2E6" stroke={T} strokeWidth={7} /></g>}
    <Golpe x={390} y={1100} f={g} r={190} n={13} c="#FFE75A" /></Cam></Pintado>
); };
export const PLANOS_HOSPITAL: Record<string, React.FC<PropsPlano>> = {hosp_plana: Plana, hosp_grados: Grados, hosp_medico: MedicoPara, hosp_caliente: Caliente, hosp_sangre: Sangre, hosp_vuelve: Vuelve, hosp_late: Late, hosp_cerebro: Cerebro, hosp_nadie: Nadie, hosp_ocho: Ocho, hosp_batas: Batas};
