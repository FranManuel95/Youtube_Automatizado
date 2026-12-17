// Hoja de muestra de la biblioteca de gags (src/short/gags.tsx): una celda por gag, todas en su momento más claro en el
// fotograma 60. Still: npx remotion still <bundle> GagsMuestra out.png --frame=60
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {DISENOS, Muneco} from '../short/Muneco';
import {DUR_GAG, Gag} from '../short/gags';

const MUESTRA: [Gag, 'chispa' | 'topo' | 'bit', number, string?][] = [
  ['tortita', 'topo', 8], ['carbonizado', 'topo', 30], ['congelado', 'topo', 30], ['chicle', 'topo', 26], ['disparado', 'topo', 40],
  ['flan', 'topo', 6], ['globo', 'topo', 22], ['alma', 'topo', 30], ['sin_casco', 'topo', 12], ['incrustado', 'topo', 20, 'chatarra'],
  ['mandibula', 'topo', 20], ['escondido', 'topo', 30], ['abollado', 'topo', 20], ['hundido', 'topo', 30], ['vuela_paraguas', 'topo', 40],
  ['enredado', 'topo', 30], ['pegado', 'topo', 20], ['error404', 'bit', 10], ['antena_chispas', 'bit', 10], ['erizada', 'chispa', 10],
  ['ojos_tapados', 'chispa', 28],
];
export const MUESTRA_COLS = 7, CELDA_W = 432, CELDA_H = 600;
const FONDO: Record<string, string> = {chispa: '#FFD23F', topo: '#FF9F43', bit: '#1FD1A5'};

export const GagsMuestra: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#20183A'}}>
      {MUESTRA.map(([gag, q, show, objeto], i) => {
        const a = f - 60 + show;
        const col = i % MUESTRA_COLS, fila = Math.floor(i / MUESTRA_COLS);
        const s = CELDA_W / 1080;
        return (
          <div key={gag} style={{position: 'absolute', left: col * CELDA_W, top: fila * CELDA_H, width: CELDA_W, height: CELDA_H, overflow: 'hidden',
            background: FONDO[q], outline: '4px solid #20183A'}}>
            <div style={{position: 'absolute', left: 0, top: -560 * s, width: 1080, height: 1920, transform: `scale(${s})`, transformOrigin: '0 0'}}>
              <Muneco diseno={DISENOS[q]} id={`g${i}`} x={540} y={1700} escala={1} espejo={q === 'bit'}
                gag={a >= 0 && a < DUR_GAG[gag] ? {gag, a, dur: DUR_GAG[gag], objeto} : undefined} />
            </div>
            <div style={{position: 'absolute', left: 10, top: 8, font: '800 30px sans-serif', color: '#fff', textShadow: '0 0 6px #000, 0 0 3px #000'}}>
              {gag} · a={a}</div>
          </div>);
      })}
    </AbsoluteFill>
  );
};
