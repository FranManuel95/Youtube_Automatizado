// Short 32: planos de la primera mitad (la caída, la frontera y la preparación). El decorado y los personajes están en `globo_set.tsx`.
// El Este queda siempre a la izquierda y el Oeste a la derecha. Peter (amarillo) es quien manda en cada imagen.
import React from 'react';
import {ALTO, AMA, AMIGO, BOCA_Y, Base, Bosque, Caida, Cielo, Dib, Frontera, Globo, H11, H15, H5, HIERRO, HIERRO2, Llama, MAMA1, OCHO, PETER, Peter, Pino, RETAL, Suelo, T, Tela, Texto, circ, lin} from './globo_set';
import type {P2} from './globo_set';
import {PLANOS_GLOBO2} from './globo_planos2';
import {PLANOS_GLOBO3} from './globo_planos3';
import {Cam, Mano} from './piloto_planos';
import {Pintado, PropsPlano, lim, mez, n1, rebote, rnd, tinte, tramo} from './pintura';

const tiembla = (f: number, a = 3): P2 => [Math.sin(f * 1.9) * a, Math.cos(f * 2.3) * a];

// ------------------------------------------------------------------ 1 · el gancho (y el final)
/** los ocho en la plataforma, cayendo; encima, la tela floja; debajo, los árboles que suben */
export const Cayendo: React.FC<{f: number; id: string; humor?: 'cae' | 'feliz'; g?: number; suelo?: number}> = ({f, id, humor = 'cae', g = -9, suelo = 0}) => (
  <g><Cielo id={id} f={f} nubes={[[260, 480, 0.8], [1500, 1150, 0.7]]} vel={3} /><Caida f={f} xs={[30, 128, 962, 1058]} />
    <g transform={`translate(0 ${n1(-suelo)})`}><Bosque y={2130} e={0.9} s={3} c="#2A6F8E" /><Bosque y={2300} e={1.15} s={8} /></g>
    <Globo f={f} id={`${id}g`} x={560} y={1390} e={1.22} g={g + Math.sin(f * 0.35) * 2.5} floja={0.9} lado={0.05} humito gente={OCHO(humor, f)} neneG={{ojos: humor === 'cae' ? 'cerrados' : 'feliz', boca: humor === 'cae' ? 'grito' : 'sonrisa'}} />
  </g>
);
const F0: React.FC<PropsPlano> = ({f}) => { const [tx, ty] = tiembla(f, 3); return <Pintado><Cam x={540 + tx} y={960 + ty} z={1 + f * 0.0025}><Cayendo f={f} id="b0" suelo={f * 4} /></Cam></Pintado>; };

/** la portada: los ocho cayendo entre el ESTE (rojo) y el OESTE (verde) */
const Portada: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cielo id="bp" f={f} y1={1500} /><Caida f={f} xs={[40, 122, 968, 1046]} /><Dib o={12} q={[{d: 'M-60,1470 H540 V2100 H-60 Z', c: '#E2483D'}, {d: 'M540,1470 H1140 V2100 H540 Z', c: '#3FA06E'}]} />
    <Globo f={f} id="bpg" x={556} y={1420} e={1.12} g={-9} floja={0.8} lado={0.05} humito gente={OCHO('cae', f)} neneG={{ojos: 'cerrados', boca: 'grito'}} />
    <Texto x={250} y={1606} t="ESTE" size={130} c="#FFFFFF" borde={34} /><Texto x={806} y={1606} t="OESTE" size={130} c="#FFFFFF" borde={34} /></Pintado>
);

/** el cierre: la misma imagen, un instante antes; el último fotograma encaja con el primero */
const Final: React.FC<PropsPlano> = ({f, dur}) => { const [tx, ty] = tiembla(f, 3); return <Pintado><Cam x={540 + tx} y={960 + ty} z={1}><Cayendo f={f + 400} id="bz" suelo={(f - dur) * 4} /></Cam></Pintado>; };

// ------------------------------------------------------------------ 2 · «Dos familias. Un globo cosido en casa. Y se acabó el gas.»
/** recorrido por las caras, muy cerca */
const Familias: React.FC<PropsPlano> = ({f, dur}) => { const k = tramo(f, 0, dur), [tx, ty] = tiembla(f, 3); return (
  <Pintado><Cam x={mez(400, 720, k) + tx} y={1050 + ty} z={2.05} r={-4}><Cielo id="b1" /><Caida f={f} xs={[250, 480, 640, 900]} o={0.5} /><Globo f={f} id="b1g" x={560} y={1390} e={1.22} floja={0.9} humito gente={OCHO('cae', f)} neneG={{ojos: 'cerrados', boca: 'grito'}} /></Cam></Pintado>
); };
/** los retales, de cerca: sábana de flores, rayas, lunares; las puntadas tiran */
const RetalesC: React.FC<PropsPlano> = ({f}) => { const S = 520, t = f * 0.9, abre = 26 * tramo(f, 8, 34); return (
  <Pintado><rect width={1080} height={1920} fill={T} /><g transform={`translate(${n1(Math.sin(f * 0.6) * 9 - 60)} ${n1(-260 - t * 2)}) rotate(-7 540 960)`}>
    {Array.from({length: 15}, (_, i) => { const a = (i % 3) * S - 160, b = Math.floor(i / 3) * S - 200, c = [RETAL[1], RETAL[3], RETAL[0], RETAL[2], RETAL[4], RETAL[5]][(i * 5 + 1) % 6], abr = i === 7 ? abre : 0, q = i % 4; return (
      <g key={i}><path d={`M${a + 8},${b + 8} Q${a + S / 2},${b + 8 + 14 * Math.sin(f * 0.5 + i)} ${a + S - 8 - abr},${b + 8} V${b + S - 8} H${a + 8} Z`} fill={c} stroke={T} strokeWidth={9} strokeLinejoin="round" />
        {q === 1 && [0, 1, 2, 3, 4].map((j) => <path key={j} d={`M${a + 60 + j * 100},${b + 22} V${b + S - 22}`} stroke="#FFFFFF" strokeWidth={26} opacity={0.75} />)}
        {q === 2 && Array.from({length: 9}, (_, j) => { const x = a + 100 + (j % 3) * 160, y = b + 100 + Math.floor(j / 3) * 160; return <g key={j}>{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx={x + Math.cos(k * 1.257) * 24} cy={y + Math.sin(k * 1.257) * 24} r={17} fill="#FFFFFF" />)}<circle cx={x} cy={y} r={13} fill="#E8579A" /></g>; })}
        {q === 3 && Array.from({length: 16}, (_, j) => <circle key={j} cx={a + 80 + (j % 4) * 120} cy={b + 80 + Math.floor(j / 4) * 120} r={22} fill="#FFFFFF" opacity={0.85} />)}
        <g stroke="#FFF9E6" strokeWidth={11} strokeLinecap="round">{Array.from({length: 7}, (_, j) => { const y = b + 46 + j * 72; return <path key={j} d={i === 7 && Math.abs(j - 3) < 2 && f > 16 + j ? `M${n1(a + S - 40 - abr)},${y - 12} l-20,-16 M${a + S + 26},${y + 14} l18,18` : `M${n1(a + S - 30 - abr)},${y - 12} L${a + S + 24},${y + 14}`} />; })}{Array.from({length: 7}, (_, j) => <path key={`h${j}`} d={`M${a + 46 + j * 72},${b + S - 26} l22,48`} />)}</g>
      </g>); })}</g></Pintado>
); };
/** el quemador: la llama da dos tosidos y se apaga; la mano de Peter abre la llave a tope y no sale nada */
const Gas: React.FC<PropsPlano> = ({f}) => { const v = f < 7 ? 1 - f * 0.06 : f < 11 ? 0.22 : f < 17 ? 0.62 : f < 21 ? 0.14 : f < 25 ? 0.34 : 0; return (
  <Pintado><Cam x={540} y={960} z={1.02}><Cielo id="b3" /><g transform="translate(540 40)"><path d="M-900,-300 H900 V120 Q0,330 -900,120 Z" fill={tinte('#4A3568', '#B8586A', v)} stroke={T} strokeWidth={12} /></g>
    <Llama f={f} x={540} y={960} h={620 * v} w={250} o={12} />{f > 20 && <Dib o={9} q={Array.from({length: 6}, (_, i) => { const u = (i / 6 + f * 0.024) % 1; return {d: circ(540 + Math.sin(u * 5 + i) * 60, 920 - u * 640, 30 + u * 46), c: '#C9CCFF'}; })} />}
    <Dib o={12} q={[{d: 'M430,960 H650 L610,1060 H470 Z', c: HIERRO2}, {d: 'M474,1050 H606 V1960 H474 Z', c: HIERRO}]} /><Dib o={10} q={[{d: 'M606,1392 H730 V1448 H606 Z', c: HIERRO}]} />
    <g transform={`rotate(${n1(-34 + 78 * tramo(f, 2, 10) + (f > 14 ? Math.sin(f * 1.7) * 9 : 0))} 730 1420)`}><Dib o={11} q={[{d: 'M700,1240 H760 V1600 H700 Z', c: '#E2483D'}, {d: circ(730, 1420, 48), c: '#E2483D'}]} /></g>
    <Dib o={12} q={[{d: lin([1240, 1720], [850, 1450]), c: AMA, w: 190}, {d: lin([850, 1450], [812, 1424]), c: PETER.piel, w: 128}]} /><g transform="translate(752 1410) scale(3.1)"><Mano x={0} y={0} g={186} piel={PETER.piel} /></g></Cam></Pintado>
); };

// ------------------------------------------------------------------ 3-4 · la bomba: a este lado, la cárcel; y no saben de qué lado van a caer
const Borde: React.FC<PropsPlano> = ({f, dur}) => { const k = f / dur; return (
  <Pintado><Cam x={540} y={960} z={1.02}><Cielo id="b4" luna={[880, 250]} f={f} /><Frontera f={f} x={560} y={1180} e={0.82} rojo={tramo(f, 8, 22)} focos={[-132 + 16 * Math.sin(f * 0.06), 0]} />
    <Globo f={f} id="b4g" fino x={mez(500, 530, k)} y={mez(730, 850, k)} e={0.36} g={-7 + Math.sin(f * 0.2) * 4} floja={0.8} humito gente={OCHO('cae', f)} /></Cam></Pintado>
); };
const Carcel: React.FC<PropsPlano> = ({f}) => { const y = mez(-1500, 0, lim(f / 7)), [tx, ty] = f > 7 && f < 15 ? tiembla(f, 9) : [0, 0]; return (
  <Pintado><rect width={1080} height={1920} fill="#A8352F" /><path d="M150,1500 H930 L1080,1920 H0 Z" fill="#7E2530" /><path d="M700,250 h210 v230 h-210 Z" fill="#8C9AF2" stroke={T} strokeWidth={12} /><path d="M752,250 v230 M806,250 v230 M860,250 v230" stroke={T} strokeWidth={14} />
    <Peter f={f} x={540} y={960} e={2.1} piernas quietas gesto={{ojos: 'susto', boca: 'floja', mira: [-4, 4]}} giro={-3} manos={[[-128, 40], [128, 40]]} />
    <g transform={`translate(${n1(tx)} ${n1(y + ty)})`}><Dib o={13} q={[...[90, 271, 452, 633, 814, 995].map((x) => ({d: lin([x, -200], [x, 2100]), c: '#5E6796', w: 46})), {d: lin([-60, 330], [1140, 330]), c: '#5E6796', w: 58}, {d: lin([-60, 1560], [1140, 1560]), c: '#5E6796', w: 58}]} />
      {f > 6 && [271, 814].map((x, i) => <Dib key={x} o={10} q={[0, 1, 2, 3].map((j) => ({d: lin([x - 52, 974 + j * 36], [x + 50, 970 + j * 36 + (i ? 3 : -3)]), c: PETER.piel, w: 32}))} />)}</g></Pintado>
); };
/** lo que ven: las punteras asomando al borde y, debajo, nada */
const Abismo: React.FC<PropsPlano> = ({f}) => { const [tx, ty] = tiembla(f, 5); return (
  <Pintado><defs><radialGradient id="b5r"><stop offset="0" stopColor="#0E1440" /><stop offset="0.6" stopColor="#1B2670" /><stop offset="1" stopColor="#2F42B0" /></radialGradient></defs><rect width={1080} height={1920} fill="url(#b5r)" />
    {[0, 1, 2, 3].map((i) => { const u = (i / 4 + f * 0.022) % 1, r = mez(60, 900, u * u); return <circle key={i} cx={540} cy={900} r={r} fill="none" stroke="#6F80E6" strokeWidth={5 + 22 * u} opacity={u * 0.5} />; })}
    <Texto x={540} y={1010} t="?" size={mez(360, 470, tramo(f, 0, 30))} c="#FFFFFF" borde={44} g={Math.sin(f * 0.2) * 7} />
    <g transform={`translate(${n1(tx)} ${n1(ty)})`}><Dib o={13} q={[{d: 'M-200,1600 H1300 V2200 H-200 Z', c: HIERRO}, {d: 'M-200,1600 H1300 V1660 H-200 Z', c: '#C9D0E6'}]} />
      {[[150, AMIGO.pantalon, '#7A4238'], [306, AMIGO.pantalon, '#7A4238'], [612, PETER.pantalon, '#5A3A4A'], [778, PETER.pantalon, '#5A3A4A'], [980, '#6B78A8', '#F4EBD6']].map(([x, p, b], i) => <g key={i} transform={`translate(${Number(x)} ${1560 - (i % 2) * 22}) rotate(${i % 2 ? 7 : -7})`}><Dib o={11} q={[{d: 'M-54,190 Q-76,60 -50,0 Q-30,-46 4,-46 Q42,-44 56,4 Q76,66 54,190 Z', c: String(b)}]} /><path d="M-26,78 L28,96 M28,78 L-26,96 M-26,116 L28,134 M28,116 L-26,134" stroke="#FFF9E6" strokeWidth={8} strokeLinecap="round" /><Dib o={11} q={[{d: 'M-84,420 L-72,160 Q0,140 72,160 L84,420 Z', c: String(p)}]} /></g>)}</g></Pintado>
); };
const Mira: React.FC<PropsPlano> = ({f}) => { const [tx, ty] = tiembla(f, 4); return (
  <Pintado><Cielo id="b6" /><Caida f={f} xs={[70, 220, 900, 1010]} o={0.7} /><g transform={`translate(${n1(tx)} ${n1(ty)})`}><Peter f={f} x={540} y={1350} e={3.7 + f * 0.006} gesto={{ojos: 'susto', boca: 'floja', mira: [f < 14 ? -8 : 7, 9], suda: true}} giro={f < 14 ? -5 : 5} manos={[[-190, 140], [190, 140]]} /></g></Pintado>
); };

export const PLANOS_GLOBO: Record<string, React.FC<PropsPlano>> = {glo_f0: F0, glo_portada: Portada, glo_final: Final, glo_familias: Familias, glo_retales: RetalesC, glo_gas: Gas, glo_borde: Borde, glo_carcel: Carcel, glo_abismo: Abismo, glo_mira: Mira, ...PLANOS_GLOBO2, ...PLANOS_GLOBO3};
export {ALTO, BOCA_Y, Base, H15, H5, HIERRO, MAMA1, Pino, Suelo, Tela, rebote, rnd};
