// Short 28 · segunda mitad: la otra locomotora, el salto y el porqué. Decorado en `tren_set.tsx`. La locomotora que persigue es la verde.
import React from 'react';
import {Bicho} from './hielo_planos';
import {Medio} from './niagara_set';
import {Aguja, BAR, BARRA_X, Chispas, EL, GorraM, Hombre, Loco, MAQ_Q, Paisaje, Polvo, Rayas, Rueda, VERDEL, Vagon, Vagones, serie} from './tren_set';
import {BarraGrande, Corriendo, FondoLoco, Puno} from './tren_piezas';
import {Globo, Golpe, Texto, temblor} from './piloto_escenas';
import {Cam, Dib, Mano, T, circ, lin} from './piloto_planos';
import {Pintado, PropsPlano, mez, n1, rebote, rnd, tinte, tramo} from './pintura';

const VEL = 47, LENTO = 17;
// ------------------------------------------------------------------ 12 · la otra locomotora
/** desde arriba: la cola del tren y la locomotora verde que se acerca por detrás */
const Persigue: React.FC<PropsPlano> = ({f}) => { const s = f * VEL, y = mez(1560, 900, tramo(f, 0, 50)) + Math.sin(f * 0.3) * 6, osc = tinte(VERDEL, T, 0.3); return (
  <Pintado><Cam x={540} y={960} z={1.02 + f * 0.002} r={-7}><rect x={-300} y={-300} width={1700} height={2600} fill="#7CCB6E" />
    {[...serie(-s, 260, -300, 2300)].map(({k, x}) => [0, 1].map((l) => <Dib key={`${k}${l}`} o={8} q={[{d: circ(l ? 930 + rnd(k) * 130 : 150 - rnd(k + 4) * 150, x, 74 + rnd(k + l) * 50), c: '#3E9B5E'}]} />))}
    <Dib o={10} q={[{d: 'M330,-300 H750 V2400 H330 Z', c: '#A79DB0'}]} />{serie(-s, 92, -300, 2300).map(({k, x}) => <rect key={k} x={362} y={x} width={356} height={38} rx={6} fill="#7A4E36" stroke={T} strokeWidth={6} />)}
    {[436, 644].map((x) => <Dib key={x} o={6} q={[{d: `M${x - 10},-300 h20 V2400 h-20 Z`, c: '#D5DCEC'}]} />)}
    {/* último vagón */}
    <Dib o={12} q={[{d: 'M524,520 h32 v70 h-32 Z', c: '#8E9AB8'}, {d: 'M370,-300 H710 V540 H370 Z', c: '#C96F55'}]} /><path d="M540,-300 V530 M380,-60 H700 M380,240 H700" stroke={tinte('#C96F55', T, 0.3)} strokeWidth={11} />{[406, 674].map((x) => <circle key={x} cx={x} cy={512} r={17} fill={f % 14 < 7 ? '#FF5A4E' : '#8E2A2A'} stroke={T} strokeWidth={7} />)}
    {/* locomotora verde */}
    <g transform={`translate(540 ${n1(y)})`}><Dib o={12} q={[{d: 'M-16,-300 h32 v60 h-32 Z', c: '#8E9AB8'}, {d: 'M-176,-250 H176 V1700 H-176 Z', c: '#39415F'}, {d: 'M-104,-190 Q-104,-226 -66,-226 H66 Q104,-226 104,-190 V60 H-104 Z', c: VERDEL}, {d: 'M-168,20 H168 V330 H-168 Z', c: osc}, {d: 'M-112,330 H112 V1700 H-112 Z', c: VERDEL}]} /><path d="M-150,54 H150" stroke="#CFEFFB" strokeWidth={34} strokeLinecap="round" />{[480, 720].map((q) => <g key={q}><circle cy={q} r={66} fill="#5A668C" stroke={T} strokeWidth={10} /><path d={`M-60,${q} H60 M0,${q - 60} V${q + 60}`} stroke={T} strokeWidth={8} transform={`rotate(${f * 31} 0 ${q})`} /></g>)}{[-58, 58].map((q) => <circle key={q} cx={q} cy={-204} r={17} fill="#FFF1A8" stroke={T} strokeWidth={7} />)}</g>
    <g stroke="#fff" strokeWidth={13} strokeLinecap="round">{[250, 300, 790, 846].map((x, i) => <path key={x} d={`M${x},${n1(((rnd(i) * 1900 + f * 90) % 2200) - 200)} v${190 + i * 40}`} opacity={0.85} />)}</g></Cam></Pintado>
); };
const PEG = 1100 - 1227; // la verde, enganchada al vagón centrado en x = 1100
const Alcanza: React.FC<PropsPlano> = ({f}) => { const s = f * VEL, x = mez(PEG - 330, PEG - 90, tramo(f, 0, 24)); return (
  <Pintado><Cam x={215} y={1020} z={0.86}><Paisaje id="u2" s={s}><Vagon x={1100} s={s} f={f} c="#C96F55" /><Loco id="ul2" s={s * 1.1} f={f} x={x} c={VERDEL} boton={false} dentro={<g transform="translate(-52 -700)"><Medio f={f} q={{...MAQ_Q, camisa: '#F0F3FA', piel: '#8A5636'}} x={0} y={0} e={0.9} flip={-1} sinBrazo={1} manos={[[-150, -60], [80, 80]]} gesto={{ojos: 'firme', boca: 'dientes', mira: [-8, 0]}} /></g>} /></Paisaje></Cam><Rayas f={f} ys={[140, 300, 1700]} vel={120} /></Pintado>
); };
const Engancha: React.FC<PropsPlano> = ({f}) => { const g = f - 10, s = f * VEL, x = mez(PEG - 86, PEG, tramo(f, 0, 10)) + (g >= 0 ? Math.sin(g * 1.9) * 9 * Math.exp(-g / 6) : 0), [tx, ty] = temblor(g, 20); return (
  <Pintado><Cam x={610 + tx} y={1150 + ty} z={2 + f * 0.004}><Paisaje id="u3" s={s} postes={false}><Vagon x={1100} s={s} f={f} c="#C96F55" /><Loco id="ul3" s={s} f={f} x={x} c={VERDEL} boton={false} /></Paisaje><Golpe x={606} y={1222} f={g} r={90} n={11} c="#FFE75A" /></Cam></Pintado>
); };
// ------------------------------------------------------------------ 13 · frena
const Frena: React.FC<PropsPlano> = ({f}) => { const s = f * 30, t = Math.sin(f * 2.2) * 4; return (
  <Pintado><rect width={1080} height={1920} fill={VERDEL} /><Dib o={14} q={[{d: 'M-100,-100 H1200 V330 H-100 Z', c: VERDEL}, {d: 'M-100,330 H1200 V500 H-100 Z', c: '#39415F'}]} /><rect y={500} width={1080} height={800} fill="#26304F" />
    {serie(s, 420, -300, 1500).map(({k, x}) => <path key={k} d={`M${n1(x)},640 h190`} stroke="#4B567A" strokeWidth={18} strokeLinecap="round" />)}
    <Dib o={14} q={[{d: 'M-60,1296 H1200 V1360 H-60 Z', c: '#D5DCEC'}, {d: 'M-60,1360 H1200 V2000 H-60 Z', c: '#A79DB0'}]} />{serie(s, 330, -300, 1500).map(({k, x}) => <rect key={k} x={n1(x)} y={1372} width={190} height={100} rx={14} fill="#7A4E36" stroke={T} strokeWidth={12} />)}
    <g transform={`translate(${n1(t)} 0)`}><Rueda x={560} y={950} r={344} s={s} c="#8E9AB8" /><g transform={`translate(${n1(-46 - 14 * tramo(f, 0, 5))} 0)`}><Dib o={14} q={[{d: 'M960,700 Q1000,950 940,1190 L1040,1230 Q1120,950 1056,660 Z', c: '#E2483D'}, {d: lin([1050, 940], [1300, 900]), c: '#5A668C', w: 60}]} /></g></g>
    <g transform="translate(560 1290) scale(2.5)"><Chispas x={0} y={0} f={f + 20} n={22} dir={-1} v={0.85} /></g><g transform="translate(925 1130) scale(1.7)"><Chispas x={0} y={0} f={f + 9} n={9} dir={1} v={0.7} /></g></Pintado>
); };
const Baja: React.FC<PropsPlano> = ({f}) => { const k = mez(0.93, 0.2, tramo(f, 14, 50)) + Math.sin(f * 1.3) * 0.012; return (
  <Pintado><FondoLoco f={f} v={mez(60, 16, tramo(f, 14, 50))} /><Aguja x={540} y={900} r={400} k={k} /><Texto x={540} y={1200} t="VELOCIDAD" size={62} c="#1B2040" borde={0} /></Pintado>
); };
// ------------------------------------------------------------------ 14-16 · un intento
const Lado: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 4, 52); return (
  <Pintado><Cam x={mez(120, 262, k)} y={1040} z={mez(0.92, 1.08, k)}><Paisaje id="u6" s={f * LENTO} tarde={0.45} delante={<Corriendo f={f} x={mez(-330, 206, k)} libre={1 - tramo(f, 44, 58)} d={70} paso={0.078} />}><Vagones s={f * LENTO} f={f} n={1} /><Loco id="ul6" s={f * LENTO} f={f} humo={0.6} /></Paisaje></Cam></Pintado>
); };
const Topo2: React.FC<PropsPlano> = ({f, voz}) => { const cam = {x: 430, y: 1010, z: 1.04 + f * 0.005}, s = f * LENTO; return (
  <><Pintado><Cam {...cam}><Paisaje id="u7" s={2100} tarde={0.45}><Vagones s={s} f={f} x={3000 + s} n={6} /></Paisaje></Cam></Pintado><Bicho q="topo" id="u7-t" cam={cam} en={[430, 1450]} e={1.65} voz={voz} acciones={[{f: 0, accion: 'piensa', mira: [0.5, 0.2]}]} /></>
); };
/** si falla: sus botas, a un palmo de las ruedas */
const Pies: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={250} y={1395} z={3.5} r={-3}><Paisaje id="u8" s={(f + 40) * LENTO} tarde={0.45} postes={false} delante={<Corriendo f={f + 40} x={206} d={50} paso={0.078} />}><Loco id="ul8" s={(f + 40) * LENTO} f={f} humo={0} /></Paisaje></Cam></Pintado>
);
const Agarra: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 7), [tx, ty] = temblor(f - 7, 18); return (
  <Pintado><g transform={`translate(${n1(tx)} ${n1(ty)})`}><FondoLoco f={f} v={18} /><g transform={`translate(${n1(mez(-420, 0, k))} ${n1(mez(150, 0, k))})`}><Puno y={840} piel={EL.piel} manga={EL.abrigo} barra={<g transform={`translate(${n1(-mez(-420, 0, k))} ${n1(-mez(150, 0, k))})`}><BarraGrande f={f} /></g>} /></g><Golpe x={540} y={840} f={f - 7} r={250} n={13} c="#FFE75A" /></g></Pintado>
); };
const Sube: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 13), s = f * LENTO, x = mez(330, 552, k), y = mez(1420, 1044, k); return (
  <Pintado><Cam x={360} y={mez(1010, 860, k)} z={1.14}><Paisaje id="u10" s={s} tarde={0.45} delante={<Hombre f={f} x={x} y={y} inc={mez(-0.6, -0.1, k)} anda={k < 1 ? 0.2 + f * 0.05 : undefined} gesto={{ojos: 'fuerza', boca: 'dientes'}} manos={[[mez(BARRA_X, 622, k), mez(960, 830, k)], [BARRA_X, mez(1090, 860, k)]]} />}><Vagones s={s} f={f} n={1} /><Loco id="ul10" s={s} f={f} humo={0.6} /></Paisaje></Cam></Pintado>
); };
/** panel de mandos plano: ranura vertical con su palanca. `k` 0 = abajo, 1 = arriba */
const Ranura: React.FC<{x: number; y0: number; y1: number; k: number; c: string; mano?: React.ReactNode}> = ({x, y0, y1, k, c, mano}) => { const y = mez(y1, y0, k); return (
  <g><rect x={x - 34} y={y0 - 40} width={68} height={y1 - y0 + 80} rx={34} fill="#26304F" stroke={T} strokeWidth={14} /><Dib o={14} q={[{d: `M${x - 128},${n1(y - 50)} H${x + 128} Q${x + 156},${n1(y - 50)} ${x + 156},${n1(y)} Q${x + 156},${n1(y + 50)} ${x + 128},${n1(y + 50)} H${x - 128} Q${x - 156},${n1(y + 50)} ${x - 156},${n1(y)} Q${x - 156},${n1(y - 50)} ${x - 128},${n1(y - 50)} Z`, c}]} /><path d={`M${x - 104},${n1(y - 18)} H${x + 70}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.6} />{mano}</g>
); };
const Panel: React.FC = () => <g><rect width={1080} height={1920} fill="#8FA3C4" /><Dib o={14} q={[{d: 'M70,210 H1010 Q1040,210 1040,240 V1700 H40 V240 Q40,210 70,210 Z', c: '#5A668C'}]} />{[[100, 270], [980, 270]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={18} fill="#8E9AB8" stroke={T} strokeWidth={8} />)}</g>;
const ManoP: React.FC<{x: number; y: number; piel: string; manga: string}> = ({x, y, piel, manga}) => <g><Dib o={14} q={[{d: lin([x + 40, y + 20], [x + 560, y + 620]), c: piel, w: 150}, {d: lin([x + 330, y + 360], [x + 700, y + 800]), c: manga, w: 220}]} /><g transform={`translate(${n1(x)} ${n1(y)}) scale(3.5)`}><Mano x={0} y={0} g={-104} piel={piel} /></g></g>;
const Apaga: React.FC<PropsPlano> = ({f}) => { const k = 1 - tramo(f, 5, 15), y = mez(1160, 560, k), fuera = f > 16; return (
  <Pintado><g transform={`translate(${n1(temblor(f - 15, 16)[0] + (fuera ? 0 : Math.sin(f * 2) * 4))} ${n1(temblor(f - 15, 16)[1])})`}><Panel /><Ranura x={360} y0={560} y1={1160} k={k} c="#E2483D" /><circle cx={790} cy={480} r={92} fill={fuera ? '#4B567A' : '#7CF08E'} stroke={T} strokeWidth={14} /><circle cx={762} cy={452} r={22} fill="#fff" opacity={fuera ? 0.25 : 0.8} /><Texto x={790} y={650} t="MOTOR" size={72} borde={16} /><ManoP x={420} y={y} piel={EL.piel} manga={EL.abrigo} /></g></Pintado>
); };
// ------------------------------------------------------------------ 17-18 · parado
const Parado: React.FC<PropsPlano> = ({f, voz}) => { const k = 1 - (1 - Math.min(1, f / 12)) ** 2, s = 200 + k * 90, cam = {x: 300, y: 985, z: 0.98 + f * 0.002}, b = Math.abs(Math.sin(f * 0.34)) * 26; return (
  <><Pintado><Cam {...cam}><Paisaje id="u12" s={s} tarde={0.45}><Vagones s={s} f={0} n={1} /><Loco id="ul12" s={s} f={0} humo={0} tiembla={0} /><Hombre f={f} x={400} y={1040 - b * 0.5} inc={0} giro={0} gesto={{ojos: 'feliz', boca: 'sonrisa'}} manos={[[520, 620 - b], [290, 620 - b]]} />
    {/* la barandilla, por delante de sus pies */}<Dib o={7} q={[{d: `M${BARRA_X},1270 V810 Q${BARRA_X},778 ${BARRA_X + 34},778`, c: BAR, w: 21}]} />{f < 26 && <Polvo x={330} y={1440} f={f + 6} n={9} ancho={520} r={52} />}</Paisaje></Cam></Pintado>
    <Bicho q="chispa" id="u12-c" cam={cam} en={[75, 1470 - b]} e={0.98} voz={voz} acciones={[{f: 0, accion: 'salta', mira: [0.8, -0.7]}]} /></>
); };
const Topo3: React.FC<PropsPlano> = ({f, voz}) => { const cam = {x: 180, y: 1000, z: 1.08 + f * 0.004}; return (
  <><Pintado><Cam {...cam}><Paisaje id="u13" s={290} tarde={0.45}><Vagones s={290} f={0} n={1} /><Loco id="ul13" s={290} f={0} humo={0} tiembla={0} /></Paisaje></Cam></Pintado><Bicho q="topo" id="u13-t" cam={cam} en={[200, 1450]} e={1.55} voz={voz} acciones={[{f: 0, accion: 'piensa', mira: [-0.3, -0.9]}]} /></>
); };
// ------------------------------------------------------------------ 19-20 · la palanca
const Marcha: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 8, 24), g = rebote(f, 30, 42); return (
  <Pintado><Cam x={14} y={670} z={2.3 + f * 0.003}><Paisaje id="u14" s={40 + f * 2}><Loco id="ul14" s={40 + f * 2} f={f} humo={0} tiembla={0.5} dentro={<g><Medio f={f} q={MAQ_Q} x={-44} y={-706} e={0.92} flip={-1} sinBrazo={1} manos={[[mez(-116, -146, k), mez(-90, -74, k)], [70, 90]]} gesto={{ojos: 'calma', boca: 'sonrisa', mira: [-6, 3]}} /><g transform={`translate(-42 ${-784}) scale(-0.92 0.92)`}><GorraM /></g></g>} /></Paisaje></Cam>
    {g > 0 && <Globo x={620} y={270} w={700} h={210} e={g} cola="M-190,80 L-90,80 L-170,190 Z"><Texto x={0} y={32} t="«FRENANDO»" size={96} c="#2E9E5B" borde={0} /></Globo>}</Pintado>
); };
/** el selector que faltó mover: sigue en MOTOR; FRENO, vacío */
const Palanca: React.FC<PropsPlano> = ({f}) => { const p = f % 16 < 10; return (
  <Pintado><Cam x={540 + 0} y={mez(900, 960, tramo(f, 0, 14))} z={mez(1.2, 1.02, tramo(f, 0, 14))}><Panel /><Ranura x={330} y0={540} y1={1160} k={1} c="#E2483D" /><Texto x={740} y={582} t="MOTOR" size={118} c="#FF8A7A" borde={22} />
    <g opacity={p ? 1 : 0.35}><path d="M202,1110 H458 Q486,1110 486,1160 Q486,1210 458,1210 H202 Q174,1210 174,1160 Q174,1110 202,1110 Z" fill="none" stroke="#7CF08E" strokeWidth={13} strokeDasharray="34 24" strokeLinecap="round" /></g><Texto x={740} y={1202} t="FRENO" size={118} c="#7CF08E" borde={22} />
    {f > 10 && <g transform={`translate(330 ${n1(850 + Math.sin(f * 0.5) * 26)})`}><Dib o={13} q={[{d: 'M-26,-130 H26 V20 H78 L0,124 L-78,20 H-26 Z', c: BAR}]} /></g>}</Cam></Pintado>
); };
const Potencia: React.FC<PropsPlano> = ({f}) => { const k = 0.55 + 0.42 * rebote(f, 2, 14); return (
  <Pintado><g transform={`translate(${n1(Math.sin(f * 2.1) * 7 * tramo(f, 4, 12))} ${n1(Math.cos(f * 2.7) * 6 * tramo(f, 4, 12))})`}><rect x={-40} y={-40} width={1160} height={2000} fill="#E2483D" /><g opacity={0.35}>{Array.from({length: 16}, (_, i) => <path key={i} d="M540,860 L340,-900 L560,-900 Z" fill="#FF8A5C" transform={`rotate(${i * 22.5 + f * 1.6} 540 860)`} />)}</g><Aguja x={540} y={860} r={390} k={k} /><Texto x={540} y={1160} t="POTENCIA" size={66} c="#1B2040" borde={0} />
    {f > 12 && <g transform={`translate(540 360) scale(${rebote(f, 12, 20).toFixed(3)}) rotate(-3)`}><Texto x={0} y={0} t="AL MÁXIMO" size={150} c="#FFE75A" borde={26} /></g>}</g></Pintado>
); };

export const PLANOS_TREN_2: Record<string, React.FC<PropsPlano>> = {
  tren_persigue: Persigue, tren_alcanza: Alcanza, tren_engancha: Engancha, tren_frena: Frena, tren_baja: Baja, tren_lado: Lado, tren_topo2: Topo2, tren_pies: Pies, tren_agarra: Agarra, tren_sube: Sube, tren_apaga: Apaga,
  tren_parado: Parado, tren_topo3: Topo3, tren_marcha: Marcha, tren_palanca: Palanca, tren_potencia: Potencia,
};
