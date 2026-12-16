// Zoom rápido con estela sobre el mapa de EE. UU. hasta el lugar del suceso (estado resaltado).
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {geoAlbersUsa, geoPath} from 'd3-geo';
import {feature} from 'topojson-client';
import usAtlas from 'us-atlas/states-10m.json';
import {C} from '../estilo';
import {AMBAR, H, Rotulo, TINTA, W, entre, suave} from './comun';

const estados = feature(usAtlas as any, (usAtlas as any).objects.states) as any;
const proy = geoAlbersUsa().fitSize([980, 640], estados);
const camino = geoPath(proy);

export const MapaEEUU: React.FC<{
  dur: number; lon?: number; lat?: number; estado?: string; rotulo?: string; sub?: string; zoom?: number;
}> = ({dur, lon = -71.0589, lat = 42.3601, estado = '25', rotulo = 'Boston, Massachusetts', sub, zoom = 7}) => {
  const f = useCurrentFrame();
  const P = proy([lon, lat]) as [number, number];
  const z = interpolate(f, [0, dur], [1, zoom], {extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)});
  const cx = interpolate(f, [0, dur * 0.6], [490, P[0]], {extrapolateRight: 'clamp', easing: suave});
  const cy = interpolate(f, [0, dur * 0.6], [320, P[1]], {extrapolateRight: 'clamp', easing: suave});
  const pulso = 1 + 0.25 * Math.sin(f / 4);
  const zSig = interpolate(f + 1, [0, dur], [1, zoom], {extrapolateRight: 'clamp', easing: Easing.in(Easing.cubic)});
  const estela = Math.min(6, (zSig - z) * 10);
  return (
    <AbsoluteFill style={{background: C.papel}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{filter: `blur(${estela.toFixed(1)}px)`}}>
        <g transform={`translate(${W / 2} ${H * 0.45}) scale(${z}) translate(${-cx} ${-cy})`}>
          {estados.features.map((s: any, k: number) => (
            <path key={k} d={camino(s) ?? ''} fill={s.id === estado ? '#E9D2A6' : C.papelOscuro}
              stroke={TINTA} strokeWidth={1.4 / z} />
          ))}
          <circle cx={P[0]} cy={P[1]} r={(9 * pulso) / Math.sqrt(z)} fill={AMBAR} stroke={TINTA} strokeWidth={2 / z} />
        </g>
      </svg>
      <Rotulo texto={rotulo} sub={sub} op={entre(f, 2, 8) * entre(f, dur - 8, dur, 1, 0)} y={260} />
    </AbsoluteFill>
  );
};
