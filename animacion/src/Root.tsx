import React from 'react';
import {Composition, Still} from 'remotion';
import {Episodio, LineaTiempo, duracionEpisodio} from './Episodio';
import {Tinto} from './Tinto';
import lt01 from '../public/piloto-01/linea_tiempo.json';
import env01 from '../public/piloto-01/envolvente.json';

const lt = lt01 as unknown as LineaTiempo;

export const Root: React.FC = () => (
  <>
    <Composition
      id="Piloto01"
      component={Episodio}
      durationInFrames={duracionEpisodio(lt)}
      fps={lt.fps}
      width={1920}
      height={1080}
      defaultProps={{lt, envolvente: env01 as number[], voz: 'piloto-01/voz.wav'}}
    />
    <Still
      id="FichaTinto"
      width={1600}
      height={700}
      component={() => (
        <div style={{display: 'flex', background: '#F3E6C8', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'space-around'}}>
          {(['reposo', 'saludo', 'explica', 'asombro', 'triste'] as const).map((p, i) => (
            <div key={p} style={{width: 280, height: 385}}>
              <Tinto frame={20} boca={i % 2 ? 0.7 : 0} pose={p} />
            </div>
          ))}
        </div>
      )}
    />
  </>
);
