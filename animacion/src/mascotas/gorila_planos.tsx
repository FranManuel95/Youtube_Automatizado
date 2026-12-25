// Short 30: planos. El decorado, Jambo y el niño están en `gorila_set.tsx`. Jambo llega siempre por la derecha; el niño está siempre a la izquierda.
import React from 'react';
import {Cria, CabezaG, Foso, Gorila, MURO, Manaza, Medio, NENE, Nene, Publico, ROJO, SUELO, Sombra, Tirado} from './gorila_set';
import {Golpe, Texto, temblor} from './piloto_escenas';
import {Cabeza, Cam, Dib, Mano, P2, T, circ, lin} from './piloto_planos';
import {PLANOS_GORILA2} from './gorila_planos2';
import {Quien} from './niagara_set';
import {Pintado, PropsPlano, lim, mez, n1, rebote, tinte, tramo} from './pintura';

// ------------------------------------------------------------------ el gancho
const NX = 330, GX = 700;
/** Jambo encima del niño. `k` 0 = la mano en el aire; 1 = en su espalda */
export const Encima: React.FC<{f: number; id: string; k: number; tierno?: boolean; gente?: boolean; liso?: boolean}> = ({f, id, k, tierno, gente = true, liso}) => { const m: P2 = [mez(-208, -196, k), mez(-196, -128, k)], g = {f, x: GX, e: 1.24, mano: m, abre: true, gMano: mez(158, 170, k), flex: k, cab: [-14, 6, mez(-4, -9, k)] as [number, number, number], animo: (tierno ? 'tierno' : 'duro') as 'duro', mira: [-9, 11] as P2, boca: (tierno ? 'suave' : 'recta') as 'recta'}; return (
  <Foso f={f} id={id} alto={560} liso={liso} arriba={gente && <Publico f={f} y={470} e={0.92} />}>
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
  <Pintado><Cam x={610} y={960} z={0.92 + f * 0.002}><Foso f={f} id="g3" alto={560} arriba={<Publico f={f} y={470} e={0.92} />}>
    <Sombra x={250} y={1306} rx={250} /><Tirado f={f} x={250} e={1.08} /><Sombra x={700} y={1312} rx={390} /><Gorila f={f} x={920} y={1312} e={0.98} flip={-1} animo="duro" mira={[-9, 0]} mano={[-90, 0]} manoL={[30, 0]} /></Foso></Cam></Pintado>
);
const Padre: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={500} y={1000} z={1.24 + f * 0.001}><Foso f={f} id="g4" liso><Sombra x={760} y={1306} rx={420} />{(() => { const g = {f, x: 640, e: 1.16, mano: [-172, -96] as P2, abre: true, gMano: 196, cab: [-6, 30, -10] as [number, number, number], animo: 'tierno' as const, mira: [-9, 12] as P2, boca: 'suave' as const}; return <g><Gorila {...g} parte="cuerpo" />{f >= 24 && <Cria x={306} y={mez(1330, 1062, rebote(f, 24, 36))} e={1.12 * Math.max(0.02, tramo(f, 24, 30))} g={-4 + Math.sin(f * 0.2) * 3} />}<Gorila {...g} parte="brazo" /></g>; })()}</Foso></Cam></Pintado>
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

/** sentado a su lado, mirándolo: la carota a un palmo de la suya. Casi no se mueve nada; solo respira */
const Mira: React.FC<PropsPlano> = ({f}) => { const r = Math.sin(f * 0.13) * 5; return (
  <Pintado><Cam x={420 + f * 0.1} y={1060} z={1.62 + f * 0.0026}><Foso f={f} id="g6" liso><Sombra x={600} y={1306} rx={560} o={0.28} /><Gorila f={f} x={860} e={1.3} cab={[-86, 176 + r, -14]} inc={0} animo="duro" mira={[-10, 12]} parpado={f % 74 > 68 ? 1.6 : 0} mano={[-10, 0]} /><Tirado f={f} x={330} e={1.12} /></Foso></Cam></Pintado>
); };
/** el ojo se abre y dentro está él */
const Ojo: React.FC<PropsPlano> = ({f}) => { const k = rebote(f, 6, 14), h = mez(6, 330, k); return (
  <Pintado><rect x={-100} y={-100} width={1280} height={2120} fill={NENE.piel} />
    <defs><clipPath id="g7o"><ellipse cx={540} cy={900} rx={400} ry={n1(h)} /></clipPath></defs>
    <ellipse cx={540} cy={900} rx={400} ry={n1(h)} fill="#FFFFFF" />
    <g clipPath="url(#g7o)"><circle cx={540} cy={890} r={252} fill="#7A4A2B" stroke={T} strokeWidth={14} /><circle cx={540} cy={890} r={196} fill="#1B2040" /><CabezaG x={552} y={908} e={0.92} animo="duro" mira={[-3, 8]} pelo="#5D658F" /><circle cx={410} cy={760} r={38} fill="#fff" /></g>
    <ellipse cx={540} cy={900} rx={400} ry={n1(h)} fill="none" stroke={T} strokeWidth={26} />
    <path d={`M150,${n1(560 - k * 90)} Q520,${n1(380 - k * 120)} 900,${n1(560 - k * 60)}`} stroke={NENE.pelo} strokeWidth={62} fill="none" strokeLinecap="round" /></Pintado>
); };
/** aquel niño, hoy: su hijo duerme y él le pone la mano en la espalda. Misma postura y mismo sitio que el fotograma 0 (corte por parecido) */
const Duerme: React.FC<PropsPlano> = ({f}) => (
  <Pintado><Cam x={540} y={930} z={1.02 + f * 0.0012}><rect x={-300} y={-300} width={1700} height={2600} fill="#4A5BB0" />
    <g><rect x={90} y={250} width={330} height={400} rx={22} fill="#26337C" stroke={T} strokeWidth={12} /><circle cx={300} cy={380} r={56} fill="#FFF3C4" /><path d="M255,250 V650 M90,450 H420" stroke={T} strokeWidth={10} /></g>
    <Medio f={f} x={720} y={880} e={1.7} q={HOY} sinBrazo={0} gesto={{ojos: 'calma', boca: 'leve', mira: [-8, 8]}} manos={[[-172, 128], [70, 150]]} giro={-12} />
    <Dib q={[{d: 'M-60,1250 H1140 V1500 H-60 Z', c: '#F4F0FF'}, {d: 'M20,1290 Q30,1170 190,1180 Q330,1186 330,1290 Z', c: '#FFFFFF'}]} />
    <Tirado f={f} x={330} y={1300} e={1.3} gesto={{ojos: 'cerrados', boca: 'leve'}} />
    <Dib q={[{d: 'M430,1330 Q430,1190 560,1196 H1140 V1560 H400 Z', c: '#FFD23C'}]} /><path d="M452,1262 H1140" stroke="#E0A91E" strokeWidth={16} />
    {(() => { const a: P2 = [632, 912], b: P2 = [396, 1164 + Math.sin(f * 0.14) * 3], c: P2 = [470, 1010]; return <g><Dib q={[{d: lin(a, c, b), c: NENE.piel, w: 58}, {d: lin(a, [mez(a[0], c[0], 0.86), mez(a[1], c[1], 0.86)]), c: ROJO, w: 80}]} /><Mano x={b[0]} y={b[1]} g={122} piel={NENE.piel} e={1.55} /></g>; })()}
    <rect x={-300} y={1480} width={1700} height={900} fill="#7C5AA8" stroke={T} strokeWidth={10} /></Cam></Pintado>
);

const Final: React.FC<PropsPlano> = ({f, dur}) => <F0 f={Math.min(8, Math.max(0, dur - 1 - f) * 0.3)} dur={dur} voz={{}} />;
/** para la portada: el mismo instante, sin gente y con sitio arriba para el texto */
const Portada: React.FC<PropsPlano> = () => <Pintado><Cam x={560} y={690} z={0.98}><Encima f={3} id="gp" k={0.35} gente={false} liso /></Cam></Pintado>;

export const PLANOS_GORILA: Record<string, React.FC<PropsPlano>> = {...PLANOS_GORILA2, gor_f0: F0, gor_toca: Toca, gor_nino: CaraNino, gor_jambo: CaraJambo, gor_medio: EnMedio, gor_padre: Padre, gor_grita: Grita, gor_hoy: Hoy, gor_mira: Mira, gor_ojo: Ojo, gor_duerme: Duerme, gor_final: Final, gor_portada: Portada};
