// Personaje vectorial dibujado a mano (Open Peeps, CC0, vía react-peeps MIT). Cambia de pose y de cara por marcas,
// y mientras habla alterna caras de boca cerrada / media / abierta según los picos de la voz (como PresentadorPoses).
// Al ser vectorial por piezas, nada se recorta: pose y cara son piezas del mismo dibujo.
import React from 'react';
import Peep from 'react-peeps';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {bocaDe} from './PresentadorPoses';

type Cara = React.ComponentProps<typeof Peep>['face'];
type Cuerpo = React.ComponentProps<typeof Peep>['body'];
export type MarcaPeep = {f: number; cuerpo?: Cuerpo; cara?: Cara};
// juegos de caras para hablar: [cerrada, media, abierta]
const HABLA: Record<string, [Cara, Cara, Cara]> = {
  neutro: ['Calm', 'Smile', 'Explaining'],
  alegre: ['SmileNM', 'Smile', 'SmileTeeth'],
  asombro: ['Concerned', 'Awe', 'Awe'],
};

export const PersonajePeep: React.FC<{
  desde?: number; envolvente?: number[]; marcas?: MarcaPeep[]; cuerpo?: Cuerpo; tono?: keyof typeof HABLA;
  pelo?: React.ComponentProps<typeof Peep>['hair']; gafas?: React.ComponentProps<typeof Peep>['accessory'];
  barba?: React.ComponentProps<typeof Peep>['facialHair']; tinta?: string; relleno?: string; alto?: number;
  plano?: 'entero' | 'busto';
  x?: number; y?: number; espejo?: boolean; entra?: boolean;
}> = ({desde = 0, envolvente = [], marcas = [], cuerpo = 'RestingWB', tono = 'neutro', pelo = 'GrayShort',
  gafas = 'GlassRoundThick', barba = 'None', tinta = '#1d1a24', relleno = '#ffffff', alto = 1500, plano = 'entero', x = 540, y = 1920,
  espejo = false, entra = true}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  let c: Cuerpo = cuerpo;
  let caraFija: Cara | undefined;
  let inicio = -100;
  for (const m of [...marcas].sort((a, b) => a.f - b.f)) if (m.f <= f) {
    if (m.cuerpo) { c = m.cuerpo; inicio = m.f; }
    caraFija = m.cara;
  }
  const g = desde + f;
  const habla = envolvente.length > 0 && (envolvente[g] ?? 0) + (envolvente[g + 3] ?? 0) + (envolvente[g - 3] ?? 0) > 0.2;
  const boca = bocaDe(envolvente, g);
  const cara: Cara = habla ? HABLA[tono][boca === 'cerrada' ? 0 : boca === 'media' ? 1 : 2] : (caraFija ?? HABLA[tono][0]);
  // parpadeo cada ~3,3 s (en silencio, para no pisar la boca)
  const parpadea = !habla && g % 100 >= 96;
  const pop = interpolate(f - inicio, [0, 3, 8], [0.95, 1.03, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const resp = 1 + 0.01 * Math.sin((g / fps) * Math.PI * 0.8);
  const salto = entra ? spring({frame: f, fps, config: {damping: 13, stiffness: 130}}) : 1;
  // la librería encuadra por defecto un busto (850x1200); el cuerpo entero de pie ocupa ~1460x2760 (mano que señala incluida)
  const vb = plano === 'entero' ? {x: '-80', y: '-40', width: '1460', height: '2760'} : {x: '0', y: '0', width: '850', height: '1200'};
  const ancho = (alto * Number(vb.width)) / Number(vb.height);
  return (
    <div style={{position: 'absolute', left: x - ancho / 2, top: y - alto + (1 - salto) * 700, width: ancho, height: alto,
      transformOrigin: '50% 100%', transform: `scaleX(${(espejo ? -1 : 1) * pop}) scaleY(${pop * resp})`}}>
      <Peep style={{width: ancho, height: alto}} viewBox={vb} body={c} face={parpadea ? 'EyesClosed' : cara} hair={pelo} accessory={gafas}
        facialHair={barba} strokeColor={tinta} backgroundColor={relleno} />
    </div>
  );
};
