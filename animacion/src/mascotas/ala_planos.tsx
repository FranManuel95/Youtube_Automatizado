// Short 35: planos de las frases 1 a 10. El ala, el turista (amarillo), el piloto (morado), la ladera y el valle están en `ala_set.tsx`. Siempre vuelan hacia la izquierda.
import React from 'react';
import {Ala, AlaMini, AMA, ACERO, APEX, ARN, Arnes, BY, Brazo, Casco, Dib, Espalda, JEAN, Ladera, MORA, Mosqueton, PILOTO, Piernas, Planta, Rachas, Suelto, T, TURISTA, Triangulo, Valle, Vela, circ, lin, sueloL, swing} from './ala_set';
import type {P2} from './ala_set';
import {Persona, Ropa} from './hielo_set';
import {Bicho} from './hielo_planos';
import {Medio} from './niagara_set';
import {Golpe} from './piloto_escenas';
import {Cam} from './piloto_planos';
import {PLANOS_ALA_2} from './ala_planos2';
import {Pintado, PropsPlano, lim, mez, n1, rebote, tramo} from './pintura';

// ------------------------------------------------------------------ 1 · «¡No te sueltes!»
export const CAM0 = {x: 545, y: 1070, z: 1.0};
const F0: React.FC<PropsPlano> = ({f}) => { const g = 5 + Math.sin(f * 0.21) * 7; return (
  <Pintado><Cam x={CAM0.x} y={CAM0.y} z={CAM0.z + f * 0.003} r={Math.sin(f * 0.16) * 1.6}><Valle f={f} id="a0" vel={5} /><Ala f={f} coge={[690, 1010]} tur={{m: [356, BY], g, giro: 8, tiembla: 1.2}} /></Cam><Rachas f={f} ys={[300, 720, 1330]} /></Pintado>
); };

// ------------------------------------------------------------------ 2 · «Esto pasó de verdad: un turista vuela por primera vez en ala delta…»
const Lejos: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={960} z={1 + f * 0.0012}><Valle f={f} id="a1" vel={1.4} hy={1030} /><g transform={`translate(${n1(mez(720, 520, tramo(f, -10, 60)))} ${n1(690 + Math.sin(f * 0.13) * 10)}) rotate(${n1(-4 + Math.sin(f * 0.17) * 3)})`}><AlaMini f={f} e={1.05} /></g></Cam></Pintado>
);
const R_TUR: Ropa = {abrigo: AMA, pantalon: JEAN, gorro: '#FFFFFF', piel: TURISTA.piel, pelo: TURISTA.pelo}, R_PIL: Ropa = {abrigo: MORA, pantalon: PILOTO.pantalon, gorro: '#2F3A78', piel: PILOTO.piel, pelo: PILOTO.pelo};
/** los dos corriendo ladera abajo con el ala encima y el gancho de él suelto. `u` = pies en y */
export const Corren: React.FC<{f: number; x: number; y: number; e?: number; anda?: number; feliz?: boolean; giro?: number; gancho?: boolean}> = ({f, x, y, e = 1.12, anda, feliz = true, giro = -5, gancho = true}) => { const bo = anda === undefined ? 0 : -Math.abs(Math.sin(anda * 6.283)) * 8; return (
  <g transform={`translate(${n1(x)} ${n1(y)}) rotate(${giro}) scale(${e})`}>
    <g transform={`translate(${n1(-566 * 0.94)} ${n1(-1050 * 0.94 + bo)}) scale(.94)`}><Vela f={f} /><Triangulo /></g>
    <Persona f={f} x={92} y={0} ropa={R_PIL} anda={anda === undefined ? undefined : anda + 0.5} inc={anda === undefined ? 0 : -0.35} gesto={{ojos: 'calma', boca: 'leve'}} manos={[[150 - 180, -250 + bo], [196, -262 + bo]]} tocado={<Casco c="#2F3A78" raya="#FFFFFF" />} />
    <Persona f={f} x={-104} y={18} ropa={R_TUR} anda={anda} inc={anda === undefined ? 0 : -0.35} gesto={feliz ? {ojos: 'feliz', boca: 'sonrisa'} : {ojos: 'susto', boca: 'grito', mira: [-3, 5]}} manos={anda === undefined ? undefined : [[-214, -262 + bo], [40, -300 + bo]]} tocado={<Casco />} />
    {gancho && <Suelto x={-20} y={-536 + bo} a={16 + Math.sin(f * 0.5) * 20} l={120} e={0.8} />}
  </g>
); };
const Ladea: React.FC<PropsPlano> = ({f}) => { const b = -900 + f * 13; return (
  <Pintado><Cam x={540} y={960} z={1.04 + f * 0.001}><Valle f={f} id="a2" vel={0.6} hy={960} nubes={[[200, 420, 0.7], [1500, 560, 0.5]]} /><Ladera f={f} borde={b} /><Corren f={f} x={560} y={sueloL(560, b) + 40} anda={f / 17} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 3 · «y al piloto se le ha olvidado engancharlo»
/** media ladera, de cerca: los dos bajo el tubo del ala y la cinta amarilla colgando sola entre ellos */
export const DosCerca: React.FC<{f: number; id: string; cinta?: React.ReactNode; tur?: Partial<React.ComponentProps<typeof Medio>>; pil?: Partial<React.ComponentProps<typeof Medio>>; encima?: React.ReactNode}> = ({f, id, cinta, tur, pil, encima}) => (
  <g><Valle f={f} id={id} vel={0.3} hy={1010} nubes={[[300, 480, 0.7]]} /><Dib o={9} q={[{d: 'M-400,1690 L1600,1590 V2600 H-400 Z', c: '#7CCB6C'}]} />
    <Dib o={9} q={[{d: lin([706, -400], [560, 1740]), c: '#D5DEF0', w: 26}]} />{cinta}
    <Medio f={f} x={300} y={1000} e={2.0} q={TURISTA} flip={-1} piernas quietas gesto={{ojos: 'feliz', boca: 'sonrisa'}} manos={[[-88, 150], [84, 150]]} pecho={<Arnes w={62} h={146} aro />} tocado={<Casco />} {...tur} />
    <Medio f={f + 5} x={846} y={960} e={2.05} q={PILOTO} piernas quietas gesto={{ojos: 'calma', boca: 'sonrisa', mira: [-6, 1]}} manos={[[-88, 150], [80, 150]]} pecho={<Arnes w={60} h={150} c="#F3F5FC" />} tocado={<Casco c="#2F3A78" raya="#FFFFFF" />} {...pil} />{encima}</g>
);
const Pulgar: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 6, 15); return (
  <Pintado><Cam x={560} y={900} z={1.02 + f * 0.0014}><DosCerca f={f} id="a3" cinta={<Suelto x={500} y={210} a={6 + Math.sin(f * 0.26) * 13} l={300} e={1.7} />} pil={{sinBrazo: 0}}
    encima={<g transform={`translate(${n1(mez(690, 640, k))} ${n1(mez(1300, 1080, k))}) scale(2.05)`}><Brazo a={[56, -20]} b={[0, 0]} c={MORA} piel={PILOTO.piel} l={60} s={1} g={-90} em={1.1} /><Dib o={7} q={[{d: lin([-20, -18], [-24, mez(-20, -60, k)]), c: PILOTO.piel, w: 20}]} /></g>} /></Cam></Pintado>
); };
/** el gancho pasa una y otra vez junto al aro vacío, sin cerrarse en nada */
const Gancho: React.FC<PropsPlano> = ({f}) => { const a = Math.sin(f * 0.17 + 0.4) * 9 - 13; return (
  <Pintado><Cam x={540} y={960} z={1 + f * 0.003}><Valle f={f} id="a4" vel={0.3} hy={700} nubes={[[760, 300, 0.8]]} /><Espalda f={f} />
    <g transform={`translate(800 -260) rotate(${n1(-a)})`}><Dib o={11} q={[{d: 'M0,0 V1060', c: AMA, w: 62}, {d: 'M-46,1010 H46 V1080 H-46 Z', c: '#E8A91E'}]} /><g transform="translate(0 1074)"><Mosqueton e={3.1} abre={0.1 + 0.1 * Math.sin(f * 0.4)} /></g></g></Cam></Pintado>
); };

// ------------------------------------------------------------------ 4 · «Lo descubren los dos al despegar, cuando ya no hay suelo debajo»
const Despega: React.FC<PropsPlano> = ({f}) => { const S = 23, b = -420 + f * 34, k = lim((f - S) / 9), c = k * k; return (
  <Pintado><Cam x={540} y={mez(960, 1010, c)} z={1.04 - 0.1 * c}><Valle f={f} id="a5" vel={1 + 3 * c} hy={960} nubes={[[200, 420, 0.7], [1500, 560, 0.5]]} /><Ladera f={f} borde={b} />
    {f < S ? <Corren f={f} x={560} y={sueloL(560, b) + 40} anda={f / 13} />
      : <g transform={`translate(${n1(540 - 566 * 0.98)} ${n1(-20 - 40 * c)}) scale(.98)`}><Ala f={f} coge={[660, 1000]} pil={{gesto: {ojos: 'susto', boca: 'o', mira: [-2, 9]}}} tur={{m: [356, BY], g: mez(-46, 6, rebote(f, S, S + 15)), gesto: {ojos: 'susto', boca: f < S + 8 ? 'o' : 'grito', mira: [5, -7]}, giro: 8, patalea: 1.6}} /></g>}</Cam></Pintado>
); };
const SinSuelo: React.FC<PropsPlano> = ({f}) => { const b = 130 + f * 17; return (
  <Pintado><Cam x={560} y={1330} z={1.5 - f * 0.004}><Valle f={f} id="a6" vel={7} hy={760} lejos={mez(0.8, 1, tramo(f, 0, 48))} /><g transform={`translate(0 ${n1(150 + f * 5)})`}><Ladera f={f} borde={b} /></g><Ala f={f} coge={[690, 1010]} tur={{m: [356, BY], g: 6 + Math.sin(f * 0.3) * 8, patalea: 2, v: 0.35}} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 5 · «Se cuelga de la barra con una mano. Con la otra, agarra al piloto»
const UnaMano: React.FC<PropsPlano> = ({f}) => { const g = -4 + Math.sin(f * 0.19) * 17; return (
  <Pintado><Cam x={440} y={1080} z={1.55 + f * 0.002} r={Math.sin(f * 0.19) * 2}><Valle f={f} id="a7" vel={5} /><Ala f={f} pil={{gesto: {ojos: 'susto', boca: 'floja', mira: [-4, 8]}}} tur={{m: [356, BY], g, gesto: {ojos: 'fuerza', boca: 'dientes', suda: true}, giro: 6, patalea: 1.4, tiembla: 1}} /></Cam><Rachas f={f} ys={[260, 1250]} vel={95} w={12} /></Pintado>
); };
const CH: P2 = [676, 876];
const Agarra: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 5, 15), g = mez(-8, 9, k) + Math.sin(f * 0.2) * 2; return (
  <Pintado><Cam x={560} y={930} z={1.78 + f * 0.002}><Valle f={f} id="a8" vel={5} /><Ala f={f} pil={{gesto: {ojos: 'susto', boca: f < 16 ? 'grito' : 'dientes', mira: [-3, 9]}}} tur={{m: [356, BY], g, otra: [mez(640, CH[0], k), mez(1160, CH[1], k)], abierta: f < 13, gesto: {ojos: 'susto', boca: f < 15 ? 'grito' : 'dientes', mira: [7, -5]}, giro: 14}} /><Golpe x={CH[0]} y={CH[1]} f={f - 13} r={46} n={9} /></Cam></Pintado>
); };

// ------------------------------------------------------------------ 6 · «El piloto lo sujeta del arnés, y vuela con una sola mano»
export const AGA = {m: [356, BY] as P2, otra: CH};
const Sujeta: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 5, 15), g = 8 + Math.sin(f * 0.2) * 2; const as: P2 = [560, 1112]; return (
  <Pintado><Cam x={566} y={1040} z={2.35 + f * 0.004}><Valle f={f} id="a9" vel={5} /><Ala f={f} coge={f < 13 ? [mez(720, as[0], k), mez(900, as[1], k)] : 'arnes'} pil={{gesto: {ojos: 'fuerza', boca: 'dientes'}}} tur={{...AGA, g, gesto: {ojos: 'susto', boca: 'floja', mira: [8, 2]}, giro: 14}} /><Golpe x={as[0]} y={as[1]} f={f - 13} r={40} n={9} c={AMA} /></Cam></Pintado>
); };
const UnaSola: React.FC<PropsPlano> = ({f}) => { const r = Math.sin(f * 0.17) * 11; return (
  <Pintado><Cam x={560} y={1010} z={1.02} r={0}><Valle f={f} id="aa" vel={4} /><g transform={`rotate(${n1(r)} 566 700) translate(0 ${n1(Math.sin(f * 0.23) * 22)})`}><Ala f={f} coge="arnes" pil={{gesto: {ojos: 'fuerza', boca: 'dientes', suda: true}}} tur={{...AGA, g: 8 - r * 0.5, gesto: {ojos: 'susto', boca: 'floja', mira: [-4, 6]}, giro: 6}} /></g></Cam><Rachas f={f} ys={[340, 640, 1380]} g={-6} /></Pintado>
); };

// ------------------------------------------------------------------ 7 · «Que aterricen ya…» (Topo, en off sobre él)
const Quiere: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={500} y={1030} z={2.7 + f * 0.005}><Valle f={f} id="ab" vel={4} /><Ala f={f} coge="arnes" pil={{gesto: {ojos: 'fuerza', boca: 'dientes'}}} tur={{...AGA, g: 8 + Math.sin(f * 0.2) * 2, gesto: {ojos: 'susto', boca: 'floja', mira: [mez(6, -4, tramo(f, 6, 14)), mez(-4, 9, tramo(f, 6, 14))], suda: true}, giro: mez(10, -4, tramo(f, 6, 16)), tiembla: 1.5}} /></Cam></Pintado>
);

// ------------------------------------------------------------------ 8 · «Lo intenta. Pero el viento los empuja hacia arriba» · 9 · «Cada vez más alto»
const Baja: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 0, 16); return (
  <Pintado><Cam x={540} y={960} z={1}><Valle f={f} id="ac" vel={5} lejos={mez(1, 0.75, k)} hy={mez(880, 760, k)} /><g transform={`translate(${n1(mez(150, 40, k))} ${n1(mez(60, 250, k))}) scale(.86) rotate(${n1(-15 * k)} 566 700)`}><Ala f={f} coge="arnes" pil={{gesto: {ojos: 'firme', boca: 'dientes', mira: [-6, 5]}}} tur={{...AGA, g: 8 + 9 * k, gesto: {ojos: 'fuerza', boca: 'dientes'}, giro: 6}} /></g></Cam><Rachas f={f} ys={[380, 900, 1360]} g={-14} vel={100} /></Pintado>
); };
/** soplo de aire que sube: tres curvas blancas gruesas con punta */
const Soplo: React.FC<{x: number; f: number; e?: number; fase?: number}> = ({x, f, e = 1, fase = 0}) => { const u = ((f * 0.045 + fase) % 1), y = mez(1900, 500, u), o = Math.sin(u * Math.PI); return <g transform={`translate(${n1(x)} ${n1(y)}) scale(${e})`} opacity={n1(o)} fill="none" strokeLinecap="round" strokeLinejoin="round">{[[T, 46], ['#FFFFFF', 28]].map(([c, w]) => <path key={c} d="M0,230 Q-46,120 0,20 T0,-190 M-58,-124 L0,-196 L60,-126" stroke={c as string} strokeWidth={w as number} />)}</g>; };
const Viento: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 2, 60), s = Math.sin(f * 0.9) * 7 * (1 - k); return (
  <Pintado><Cam x={540} y={960} z={1}><Valle f={f} id="ad" vel={2} hy={mez(760, 1080, k)} lejos={mez(0.72, 1.3, k)} />
    {[[190, 0.1, 1], [860, 0.55, 1.1], [420, 0.78, 0.8], [660, 0.32, 0.85]].map(([x, q, e], i) => <Soplo key={i} x={x} f={f} fase={q} e={e} />)}
    <g transform={`translate(${n1(270 + s)} ${n1(mez(820, 210, k))}) scale(.5) rotate(${n1(mez(-14, 9, tramo(f, 0, 14)) + Math.sin(f * 0.3) * 4)} 566 700)`}><Ala f={f} coge="arnes" tur={{...AGA, g: 8 + Math.sin(f * 0.3) * 9, gesto: {ojos: 'susto', boca: 'grito', mira: [-3, 8]}, patalea: 1.6}} /></g></Cam></Pintado>
); };
const CAMA = {x: 540, y: 960, z: 1};
const Alto: React.FC<PropsPlano> = ({f, voz}) => { const k = tramo(f, -8, 50); return (
  <><Pintado><Valle f={f} id="ae" vel={0.2} hy={1180} nubes={[[180, 700, 0.7], [860, 1010, 0.55], [540, 420, 0.4]]} /><g transform={`translate(${n1(mez(660, 610, k))} ${n1(mez(640, 330, k))}) rotate(${n1(Math.sin(f * 0.2) * 5)})`}><AlaMini f={f} e={mez(0.72, 0.4, k)} /></g>
    <Dib o={10} q={[{d: 'M-100,1420 Q300,1280 640,1330 T1200,1380 V2000 H-100 Z', c: '#6CC460'}]} /></Pintado>
    <Bicho q="topo" id="ae-t" cam={CAMA} en={[330, 1330]} e={0.62} acciones={[{f: 0, accion: 'asustado', mira: [0.3, -1]}]} voz={voz} /><Bicho q="chispa" id="ae-c" cam={CAMA} en={[700, 1340]} e={0.62} acciones={[{f: 0, accion: 'asustado', mira: [-0.3, -1]}]} voz={voz} /></>
); };

// ------------------------------------------------------------------ 10 · «Él mira abajo una sola vez, y piensa: hasta aquí he llegado»
const Mira: React.FC<PropsPlano> = ({f}) => { const k = tramo(f, 4, 16); return (
  <Pintado><Cam x={480} y={1040} z={2.5 + f * 0.006}><Valle f={f} id="af" vel={3} lejos={1.3} hy={960} /><Ala f={f} coge="arnes" pil={{gesto: {ojos: 'fuerza', boca: 'dientes'}}} tur={{...AGA, g: 8, gesto: {ojos: 'susto', boca: 'floja', mira: [mez(-5, -7, k), mez(-4, 10, k)], suda: true}, giro: mez(10, -16, k)}} /></Cam></Pintado>
); };
const Abajo: React.FC<PropsPlano> = ({f}) => { const w = Math.sin(f * 0.3); return (
  <Pintado><Planta f={f} z={0.62 - f * 0.003} g={-14 + f * 0.7} x={520} y={820} />
    {[[600, 1], [430, 0]].map(([x, i]) => <g key={x} transform={`translate(${n1(x + w * 34 * (i ? 1 : -0.7))} 0)`}><Dib o={11} q={[{d: lin([x > 500 ? 60 : -60, 2050], [0, 1420], [x > 500 ? -6 : 8, 1180]), c: i ? '#33498C' : JEAN, w: 150}, {d: 'M-86,1200 Q-96,1010 -62,900 Q0,850 62,900 Q96,1010 86,1200 Q0,1240 -86,1200 Z', c: TURISTA.zapato!}]} /><path d="M-46,1120 H46 M-46,1064 H46 M-42,1008 H42" stroke="#F3E3C6" strokeWidth={13} strokeLinecap="round" /></g>)}</Pintado>
); };
const Piensa: React.FC<PropsPlano> = ({f}) => { const c = tramo(f, 28, 40); return (
  <Pintado><Cam x={474} y={1046} z={2.75 + f * 0.007}><Valle f={f} id="ag" vel={2} lejos={1.3} hy={960} /><Ala f={f * 0.6} coge="arnes" pil={{gesto: {ojos: 'fuerza', boca: 'dientes'}}} tur={{...AGA, g: 8, gesto: {ojos: 'sueno', cierre: mez(0.2, 1, c), boca: 'floja', mira: [-6, 8]}, giro: mez(-16, -8, c)}} /></Cam></Pintado>
); };

export const PLANOS_ALA: Record<string, React.FC<PropsPlano>> = {...PLANOS_ALA_2, ala_f0: F0, ala_lejos: Lejos, ala_ladera: Ladea, ala_pulgar: Pulgar, ala_gancho: Gancho, ala_despega: Despega, ala_sinsuelo: SinSuelo, ala_unamano: UnaMano, ala_agarra: Agarra, ala_sujeta: Sujeta, ala_unasola: UnaSola, ala_quiere: Quiere, ala_baja: Baja, ala_viento: Viento, ala_alto: Alto, ala_mira: Mira, ala_abajo: Abajo, ala_piensa: Piensa};
export {ACERO, APEX, ARN, Piernas, circ, swing};
