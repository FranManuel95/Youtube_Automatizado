// Short 30: planos. El decorado, Jambo y el niño están en `gorila_set.tsx`. Jambo llega siempre por la derecha; el niño está siempre a la izquierda.
import React from 'react';
import {Cria, CabezaG, Foso, Gorila, MURO, Manaza, Medio, NENE, Nene, Publico, ROJO, SUELO, Sombra, Tirado} from './gorila_set';
import {Golpe, Texto, temblor} from './piloto_escenas';
import {Cabeza, Cam, Dib, Mano, P2, T, circ, lin} from './piloto_planos';
import {Quien} from './niagara_set';
import {Pintado, PropsPlano, lim, mez, n1, rebote, tinte, tramo} from './pintura';

// ------------------------------------------------------------------ el gancho
const NX = 330, GX = 700;
/** Jambo encima del niño. `k` 0 = la mano en el aire; 1 = en su espalda */
export const Encima: React.FC<{f: number; id: string; k: number; tierno?: boolean; gente?: boolean}> = ({f, id, k, tierno, gente = true}) => { const m: P2 = [mez(-252, -290, k), mez(-176, -122, k)], g = {f, x: GX, e: 1.24, mano: m, abre: true, gMano: mez(158, 170, k), flex: k, cab: [-14, 6, mez(-4, -9, k)] as [number, number, number], animo: (tierno ? 'tierno' : 'duro') as 'duro', mira: [-9, 11] as P2, boca: (tierno ? 'suave' : 'recta') as 'recta'}; return (
  <Foso f={f} id={id} alto={560} arriba={gente && <Publico f={f} y={470} e={0.92} />}>
    <Sombra x={870} y={1306} rx={430} /><Sombra x={NX} y={1306} rx={300} />
    <Gorila {...g} parte="cuerpo" /><Tirado f={f} x={NX} e={1.3} /><Gorila {...g} parte="brazo" />
  </Foso>); };
const F0: React.FC<PropsPlano> = ({f}) => <Pintado><Cam x={536 - f * 0.5} y={930 + f * 0.6} z={1.02 + f * 0.0024}><Encima f={f} id="g0" k={0.6 * tramo(f, 2, 40)} /></Cam></Pintado>;
const Toca: React.FC<PropsPlano> = ({f, dur}) => <Pintado><Cam x={430} y={1080} z={1.5 + f * 0.0016}><Encima f={f} id="g1" k={mez(0.6, 1, tramo(f, 4, dur * 0.55))} gente={false} /></Cam></Pintado>;
const CaraNino: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={290} y={1150} z={2.15 + f * 0.005}><Foso f={f} id="g2" liso><Sombra x={NX} y={1306} rx={270} /><Tirado f={f} x={NX} e={1.12} /><Manaza x={mez(640, 480, tramo(f, 0, 40))} y={mez(900, 1040, tramo(f, 0, 40))} g={160} abre e={1.2} /></Foso></Cam></Pintado>
);
const CaraJambo: React.FC<PropsPlano> = ({f}) => (
  <Pintado><rect x={-100} y={-100} width={1280} height={2120} fill={MURO} /><CabezaG x={560} y={820 + Math.sin(f * 0.15) * 6} e={3.1 + f * 0.004} g={-3} animo="duro" mira={[-9, 11]} /></Pintado>
);
const EnMedio: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={600} y={950} z={0.86}><Foso f={f} id="g3" alto={560} arriba={<Publico f={f} y={470} e={0.92} />}>
    <Gorila f={f + 9} x={1250} e={0.84} plata={false} pelo="#6A6F93" animo="calma" mira={[-9, 3]} /><Sombra x={250} y={1306} rx={250} /><Tirado f={f} x={250} e={1.08} /><Sombra x={700} y={1312} rx={390} /><Gorila f={f} x={920} y={1312} e={0.98} flip={-1} animo="duro" mira={[-9, 0]} mano={[-90, 0]} manoL={[30, 0]} /></Foso></Cam></Pintado>
);
const Padre: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={500} y={1000} z={1.24 + f * 0.001}><Foso f={f} id="g4" liso><Sombra x={760} y={1306} rx={420} />{(() => { const g = {f, x: 640, e: 1.16, mano: [-172, -96] as P2, abre: true, gMano: 196, cab: [-6, 30, -10] as [number, number, number], animo: 'tierno' as const, mira: [-9, 12] as P2, boca: 'suave' as const}; return <g><Gorila {...g} parte="cuerpo" /><Cria x={306} y={1062} e={1.12} g={-4 + Math.sin(f * 0.2) * 3} /><Gorila {...g} parte="brazo" /></g>; })()}</Foso></Cam></Pintado>
);
const Grita: React.FC<PropsPlano> = ({f}) => (
  <Pintado><rect x={-100} y={-100} width={1280} height={2120} fill="#FFD23C" /><Nene f={f} x={540 + Math.sin(f * 1.9) * 6} y={1130} e={3.1} flip={-1} abiertas manos={[[-120, -30], [116, -40]]} gesto={{ojos: 'susto', boca: 'grito', mira: [-7, -8]}} /></Pintado>
);

/** aquel niño, hoy: la misma mano en la espalda que al principio */
const HOY: Quien = {...NENE, pantalon: '#39415F', cab: 1, h: 168, w: 70, largo: true}, HIJO: Quien = {...NENE, camisa: '#FFD23C', pelo: '#A4632C'};
const Hoy: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={520} y={1010} z={1.3 + f * 0.001}><Foso f={f} id="g5" alto={700}><Sombra x={520} y={1312} rx={270} />
    <Medio f={f} x={400} y={1092} e={0.96} q={HIJO} piernas quietas flip={-1} gesto={{ojos: 'feliz', boca: 'sonrisa'}} manos={[[-70, 96], [64, 96]]} />
    <Medio f={f} x={640} y={902} e={1.34} q={HOY} piernas quietas gesto={{ojos: 'feliz', boca: 'sonrisa'}} manos={[[-136, 158], [74, 170]]} /></Foso></Cam></Pintado>
);

export const PLANOS_GORILA: Record<string, React.FC<PropsPlano>> = {gor_f0: F0, gor_toca: Toca, gor_nino: CaraNino, gor_jambo: CaraJambo, gor_medio: EnMedio, gor_padre: Padre, gor_grita: Grita, gor_hoy: Hoy};
