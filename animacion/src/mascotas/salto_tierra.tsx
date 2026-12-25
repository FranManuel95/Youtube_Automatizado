// Short 29 · segunda parte: vivo, prisionero y con el paracaídas quemado como prueba. Decorado en `salto_set.tsx`.
// Los soldados son genéricos (sin insignias). Los que murieron no se dibujan: solo sus cascos, que se quedan en sombra.
import React from 'react';
import {Golpe, Texto, temblor} from './piloto_escenas';
import {Abierta, Cam, Dib, Mano, P2, T, circ, lin} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rebote, tinte, tramo} from './pintura';
import {AMA, Casco, Cayendo, Copos, Cuerpo, EL, Gesto, Mochila, Nieve, Noche, Pino, Pose, Q, SOLD, SOLD2} from './salto_set';
import {F0Salto} from './salto_planos';

const PIE: Pose = {sh: [0, -330], hip: [0, -190], manos: [[-60, -180], [66, -180]], pies: [[-26, -24], [30, -24]], codo: [-1, -1], rod: [1, 1]};
const Alba: React.FC<{f: number; id: string}> = ({f, id}) => <Noche f={f} id={id} luna={[860, 250]} a="#3553CC" b="#A9BEF8" />;
const PinosF: React.FC = () => <g><Pino x={-60} y={1000} e={1.05} c="#4E86B8" /><Pino x={300} y={1000} e={0.8} c="#4E86B8" /><Pino x={800} y={1000} e={0.86} c="#4E86B8" /><Pino x={1130} y={1000} e={1.1} c="#4E86B8" /></g>;
/** de pie, mira hacia arriba: allí arriba arde una luz */
const Mira: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Alba f={f} id="t0" /><g transform={`translate(${n1(250 - f * 1.6)} ${n1(330 + f * 0.5)}) rotate(6)`}><Dib o={7} q={[{d: 'M-70,0 Q-60,-16 60,-12 L74,-40 L86,-40 L82,8 Q0,18 -70,0 Z M-20,0 L30,40 L48,40 L20,0 Z', c: '#A9B8F0'}]} /><circle cx={30} cy={-8} r={13} fill="#FF7A1F" />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={96 + i * 44} cy={-10 - i * 5} r={18 + i * 6} fill="#4A4596" opacity={0.6 - i * 0.08} />)}</g>
    <Cam x={540} y={760} z={1.2 + f * 0.001}><PinosF /><Nieve /><Cuerpo f={f} x={560} y={1010} nieve gesto={{ojos: 'susto', boca: 'o', mira: [-8, -9]}} p={{...PIE, giro: 14, manos: [[-50, -180], [-168, -430]], codo: [-1, 1]}} /></Cam><Copos f={f} n={16} /></Pintado>
);
const Cojea: React.FC<PropsPlano> = ({f}) => { const g = f - 12, [tx, ty] = temblor(g, 14), s = Math.max(0, f - 22), h = s > 0 ? Math.abs(Math.sin(s * 0.3)) * 46 : 0, k = tramo(f, 2, 11); return (
  <Pintado><Alba f={f} id="t1" /><Cam x={540 + tx} y={810 + ty} z={1.34}><PinosF /><Nieve />
    <Cuerpo f={f} x={600 - s * 5} y={1010 - h} nieve abiertas gesto={{ojos: g > 0 && g < 14 ? 'fuerza' : 'susto', boca: g > 0 && g < 14 ? 'grito' : 'dientes', mira: [-4, 9]}} p={g < 0 ? {...PIE, pies: [[mez(-26, -110, k), -24 - Math.sin(k * 3.1) * 50], [30, -24]], manos: [[-120, -250], [120, -250]]} : {sh: [-14, -326], hip: [0, -196], manos: [[-96, -150], [136, -330]], pies: [[-86, -78], [22, -24]], codo: [-1, 1], rod: [1, 1], bota: [22, 0], giro: -6}} />
    <Golpe x={490} y={990} f={g} r={76} n={8} c="#FFE75A" /></Cam>{g > 0 && <g transform={`translate(270 560) scale(${rebote(f, 12, 21).toFixed(3)})`}><Texto x={0} y={0} t="¡AY!" size={170} c="#FFE75A" borde={24} g={-9} /></g>}</Pintado>
); };
const Haz: React.FC<{x: number; y: number; a: P2; b: P2}> = ({x, y, a, b}) => <path d={`M${x},${y} L${a[0]},${a[1]} L${b[0]},${b[1]} Z`} fill="#FFF2A8" opacity={0.42} />;
const Captura: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 0, 9); return (
  <Pintado><Alba f={f} id="t2" /><Cam x={540} y={800} z={1.08 + f * 0.002}><PinosF /><Nieve />
    <Haz x={290} y={800} a={[760, 560]} b={[830, 1010]} /><Haz x={430} y={775} a={[720, 620]} b={[860, 1040]} />
    <Cuerpo f={f} x={810} y={1010} abiertas nieve gesto={{ojos: 'susto', boca: 'o', mira: [-9, 0]}} p={{...PIE, manos: [[-168, -440], [168, -440]], codo: [1, -1], ancho: 46}} />
    {[{x: 150, q: SOLD2, e: 0.98}, {x: 300, q: SOLD, e: 1.04}].map(({x, q, e}, i) => <g key={x}><Cuerpo f={f + i * 7} x={mez(x - 380, x, k)} y={1010} e={e} flip={-1} q={q} gesto={{ojos: 'firme', boca: 'dientes', mira: [-6, 0]}} p={{...PIE, manos: [[-112, -226], [60, -190]]}} /><g transform={`translate(${n1(mez(x - 380, x, k) + 122 * e)} ${n1(1010 - 226 * e)})`}><Dib o={7} q={[{d: 'M-26,-15 H30 L52,-28 V28 L30,15 H-26 Z', c: '#39415F'}]} /></g></g>)}</Cam></Pintado>
); };
const Sala: React.FC = () => <g><rect width={1080} height={1920} fill="#2F8F94" /><path d="M0,1060 H1080" stroke="#24747A" strokeWidth={90} /><Dib o={9} q={[{d: 'M-40,1370 H1120 V2000 H-40 Z', c: '#A8683F'}]} /></g>;
/** lo cuenta con las manos; dos que no se lo tragan */
const NadieCree: React.FC<PropsPlano> = ({f}) => { const c = (f % 26) / 26, y = mez(-360, -180, c), firme: Gesto = {ojos: 'firme', boca: 'floja', mira: [7, 0]}; return (
  <Pintado><Sala /><g transform={`translate(330 330) scale(${rebote(f, 0, 9).toFixed(3)})`}><Dib o={10} q={[{d: 'M-20,150 L60,150 L10,300 Z', c: '#FFFFFF'}, {d: 'M-220,-190 H220 Q270,-190 270,-140 V130 Q270,180 220,180 H-220 Q-270,180 -270,130 V-140 Q-270,-190 -220,-190 Z', c: '#FFFFFF'}]} />
      <g transform="translate(-60 -110) scale(1.25)"><Dib o={6} q={[{d: 'M-90,0 Q-80,-20 60,-14 L78,-48 L92,-48 L88,8 Q0,20 -90,0 Z', c: '#A9B8F0'}]} /><circle cx={40} cy={-12} r={12} fill="#FF7A1F" /></g><g transform={`translate(110 ${n1(mez(-70, 90, c))}) scale(0.27)`}><Cayendo f={f} x={0} y={0} g={20} /></g></g>
    <Cam x={540} y={1100} z={1}><Cuerpo f={f} x={230} y={1560} e={1.35} flip={-1} abiertas gesto={{ojos: 'susto', boca: f % 9 < 5 ? 'grito' : 'o', mira: [-6, -3]}} p={{...PIE, manos: [[-150, y], [-120, -330]], codo: [-1, -1]}} />
      {[{x: 910, q: SOLD2, d: 0}, {x: 715, q: SOLD, d: 1}].map(({x, q, d}) => <Cuerpo key={x} f={f} x={x} y={1560} e={d ? 1.38 : 1.3} q={q} gesto={{...firme, mira: [-7, 0]}} p={{...PIE, manos: [[58, -262], [-58, -236]], codo: [-1, 1], giro: Math.sin(f * 0.45 + d) * 8}} />)}</Cam></Pintado>
); };
/** la cola del avión, clavada en la nieve */
const Resto: React.FC<{x: number; y: number; e?: number}> = ({x, y, e = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${e}) rotate(-22)`}><Dib o={12} q={[{d: 'M-60,-330 Q-50,-640 60,-690 Q190,-720 230,-610 Q256,-500 240,-330 Z', c: '#A8423C'}, {d: 'M-430,-300 Q0,-400 330,-330 L360,-60 L290,40 L200,-20 L90,60 L-20,-10 L-160,70 L-430,60 Z', c: '#7F8BC0'}]} /><path d="M-300,-210 Q0,-290 250,-240 L262,-90 L-300,-70 Z" fill="#33294A" stroke={T} strokeWidth={11} strokeLinejoin="round" /><path d="M-160,-240 V-80 M-20,-262 V-84 M120,-262 V-86" stroke="#7A4A6A" strokeWidth={20} /></g>
);
const Restos: React.FC<PropsPlano> = ({f}) => { const c = Math.sin(f * 0.5); return (
  <Pintado><rect width={1080} height={1920} fill="#8FD0F2" /><Cam x={540} y={760} z={1.1 + f * 0.0015}><PinosF /><Resto x={620} y={1050} e={1.15} /><Nieve />
    <Cuerpo f={f} x={270} y={1010} flip={-1} q={SOLD} gesto={{ojos: 'firme', boca: 'dientes', mira: [-6, 8]}} p={{sh: [-96, -300], hip: [0, -190], manos: [[-190 + c * 18, -130 + c * 26], [-150 - c * 14, -110 - c * 26]], pies: [[-50, -24], [56, -24]], giro: -14}} />
    <Cuerpo f={f + 5} x={820} y={1010} q={SOLD2} gesto={{ojos: 'firme', boca: 'dientes', mira: [-6, 8]}} p={{sh: [-86, -306], hip: [0, -190], manos: [[-170 - c * 18, -120 - c * 26], [-130 + c * 14, -106 + c * 26]], pies: [[-46, -24], [56, -24]], giro: -12}} />
    {[0, 1, 2, 3].map((i) => <Dib key={i} o={5} q={[{d: circ(470 + i * 60 + c * 10, 980 - Math.abs(Math.sin(f * 0.5 + i)) * 46, 13), c: '#FFFFFF'}]} />)}</Cam></Pintado>
); };
const Halla: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 4, 15); return (
  <Pintado><rect width={1080} height={1920} fill="#8FD0F2" /><Dib o={12} q={[{d: 'M-40,1330 Q520,1230 1120,1330 V2000 H-40 Z', c: '#F4F7FF'}]} />
    <g transform={`translate(540 ${n1(mez(1500, 830, k))}) rotate(${n1(Math.sin(f * 0.3) * 3)})`}><Mochila x={0} y={0} e={2.7} quemada />{[-1, 1].map((s) => <g key={s}><Dib o={13} q={[{d: lin([s * 520, 760], [s * 300, 150]), c: s < 0 ? SOLD.traje : SOLD2.traje, w: 170}]} /><g transform={`translate(${s * 258} 60) scale(${s * -3.1} 3.1)`}><Mano x={0} y={0} g={-52} piel={s < 0 ? SOLD.piel : SOLD2.piel} /></g></g>)}</g>
    <Dib o={12} q={[{d: `M-40,${n1(1540)} Q200,1440 420,1520 T820,1500 T1120,1560 V2000 H-40 Z`, c: '#FFFFFF'}]} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={470 + i * 52 + Math.sin(f * 0.2 + i) * 14} cy={n1(500 - ((f * 5 + i * 60) % 260))} r={22 + i * 5} fill="#7E7A94" opacity={0.55} />)}</Pintado>
); };
const Pasma: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Sala /><Cam x={540} y={1100} z={1 + f * 0.003}>
    <Cuerpo f={f} x={190} y={1560} e={1.34} flip={-1} gesto={{ojos: 'feliz', boca: 'sonrisa'}} p={{...PIE, manos: [[-46, -262], [46, -236]], codo: [-1, 1], giro: 6}} />
    <Mochila x={510} y={1210} e={1.1} quemada /><Dib o={10} q={[{d: 'M330,1310 H700 V1356 H330 Z M380,1356 H420 V1560 H380 Z M610,1356 H650 V1560 H610 Z', c: '#C98A4A'}]} />
    {[{x: 930, q: SOLD2, e: 1.26}, {x: 780, q: SOLD, e: 1.36}].map(({x, q, e}, i) => <Cuerpo key={x} f={f} x={x} y={1560} e={e} q={q} gesto={{ojos: 'susto', boca: 'grito', mira: [-8, 6]}} p={{...PIE, manos: [i ? [-70, -196] : [-60, -180], [64, -180]], giro: -4}} />)}<Golpe x={510} y={1200} f={f - 2} r={150} c="#FFE75A" /></Cam></Pintado>
);
/** siete cascos en fila; cuatro se quedan en sombra */
const Fila: React.FC<{f: number; k: number}> = ({f, k}) => (
  <g><defs><linearGradient id="tard" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A4FA8" /><stop offset="0.62" stopColor="#F48A6E" /><stop offset="1" stopColor="#FFC98A" /></linearGradient></defs><rect width={1080} height={1920} fill="url(#tard)" /><circle cx={540} cy={1000} r={210} fill="#FFE7A8" /><Dib o={8} q={[{d: 'M-40,1090 Q300,1030 560,1070 T1120,1060 V2000 H-40 Z', c: '#C9B8EE'}]} />
    <Dib o={11} q={[{d: 'M130,720 V1420 M950,720 V1420', c: '#8A5444', w: 44}, {d: 'M70,800 H1010 V850 H70 Z', c: '#A8683F'}, {d: 'M30,1150 H1050 V1200 H30 Z', c: '#A8683F'}]} />
    {[[260, 0], [540, 0], [820, 0], [150, 1], [410, 1], [670, 1], [930, 1]].map(([x, b]) => <g key={`${x}${b}`} transform={`translate(${x} ${b ? 1076 : 726}) scale(1.36)`}><Casco vacio />{b > 0 && k > 0 && <g opacity={k}><Dib o={7} q={[{d: 'M-60,-30 Q-64,-94 6,-94 Q82,-88 80,12 Q78,66 44,78 Q-44,64 -60,-30 Z', c: '#5A4A92'}]} /></g>}</g>)}</g>
);
/** «¿Y los demás?», en off: él, con su casco en la mano, ante los siete */
const SIN: Q = {...EL, tocado: 'nada'};
const Demas: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={600} y={930} z={1.16 + f * 0.0004}><Fila f={f} k={0} /></Cam>
    <Cuerpo f={f} x={250} y={1900} e={3 + f * 0.004} flip={-1} q={SIN} gesto={{ojos: 'calma', boca: 'floja', mira: [-8, -2]}} p={{sh: [0, -250], hip: [10, -90], manos: [[-66, -128], [-30, -110]], pies: [[-26, 60], [30, 60]], codo: [1, 1], giro: 7}} />
    <Dib o={9} q={[{d: 'M-60,1400 Q260,1350 560,1388 T1140,1370 V2000 H-60 Z', c: '#C9B8EE'}]} /></Pintado>
);
const Siete: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={540} y={1000} z={1 + f * 0.0012}><Fila f={f} k={tramo(f, 22, 40)} /></Cam></Pintado>;
const Papel: React.FC<{sello: number}> = ({sello}) => (
  <g><Dib o={12} q={[{d: 'M-250,-330 H250 V330 H-250 Z', c: '#FFF6E0'}]} /><g stroke="#8E9AB8" strokeWidth={17} strokeLinecap="round"><path d="M-180,-240 H70 M-180,-170 H180 M-180,-106 H180 M-180,-42 H140 M-180,22 H180" /></g><path d="M-180,210 q30,-70 56,-6 t52,-10 t56,2 t40,-14" stroke="#2B4C9B" strokeWidth={14} fill="none" strokeLinecap="round" />
    {sello > 0 && <g transform="translate(130 190) rotate(-14)"><circle r={78} fill="none" stroke="#E2483D" strokeWidth={17} /><path d="M-36,2 L-8,32 L42,-32" stroke="#E2483D" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}</g>
);
/** el papel lo firmaron tres presos británicos (RAF Museum): manga azul de la RAF, no la del soldado enemigo */
const RAF = '#3F63B0';
const Firma: React.FC<PropsPlano> = ({f}) => { const g = f - 19, y = g < 0 ? mez(-420, 0, tramo(f, 11, 19)) : -420 * tramo(f, 25, 36), [tx, ty] = temblor(g, 16); return (
  <Pintado><rect width={1080} height={1920} fill="#A8683F" /><path d="M0,420 H1080 M0,980 H1080 M0,1560 H1080" stroke="#8A5444" strokeWidth={15} /><Cam x={540 + tx} y={960 + ty} z={1.04}><g transform="translate(500 940) rotate(-5) scale(1.35)"><Papel sello={g >= 0 ? 1 : 0} /></g>
    <g transform={`translate(${n1(712 + y * -0.5)} ${n1(1170 + y)})`}><Dib o={13} q={[{d: lin([420, -420], [70, -170]), c: RAF, w: 180}]} /><Dib o={12} q={[{d: 'M-34,-190 H34 L40,-40 H-40 Z', c: '#C98A4A'}, {d: 'M-96,-44 H96 V8 H-96 Z', c: '#39415F'}]} /><g transform="translate(20 -156) scale(3.2)"><Mano x={0} y={0} g={196} piel={SOLD.piel} /></g></g><Golpe x={690} y={1180} f={g} r={140} c="#FFE75A" /></Cam></Pintado>
); };
const Ensena: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 0, 10); return (
  <Pintado><rect width={1080} height={1920} fill="#38A5E8" /><path d="M0,1500 H1080 V1920 H0 Z" fill="#F4F7FF" /><Cam x={540} y={1110} z={1 + f * 0.002}><Cuerpo f={f} x={640} y={1850} e={2.1} parte="atras" p={{...PIE, manos: [[-130, -400], [120, -420]]}} /><Cuerpo f={f} x={640} y={1850} e={2.1} parte="delante" gesto={{ojos: 'feliz', boca: 'sonrisa'}} p={{...PIE, manos: [[-100, -250], [120, -420]], giro: 5}} />
    <g transform={`translate(290 ${n1(mez(1600, 1270, k))}) rotate(${n1(-8 + Math.sin(f * 0.3) * 2)}) scale(0.82)`}><Papel sello={1} /></g><g transform={`translate(420 ${n1(mez(1700, 1330, k))}) scale(2.1)`}><Mano x={0} y={0} g={186} piel={EL.piel} /></g></Cam></Pintado>
); };
const Final: React.FC<PropsPlano> = ({f, dur}) => <Pintado><F0Salto f={Math.min(8, Math.max(0, dur - 1 - f) * 0.3)} id="tf" /></Pintado>;
export const PLANOS_TIERRA: Record<string, React.FC<PropsPlano>> = {sal_mira: Mira, sal_cojea: Cojea, sal_captura: Captura, sal_nadie: NadieCree, sal_restos: Restos, sal_halla: Halla, sal_pasma: Pasma, sal_demas: Demas, sal_siete: Siete, sal_firma: Firma, sal_ensena: Ensena, sal_final: Final};
