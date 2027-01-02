// Registro de planos pintados: el episodio los pide por nombre en «pintados» ([{t, plano}]) y aquí se busca quién los dibuja.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {PropsPlano} from './pintura';
import {PLANOS_PILOTO} from './piloto_planos';
import {PLANOS_PILOTO_2} from './piloto_escenas';
import {PLANOS_HIELO} from './hielo_planos';
import {PLANOS_HOSPITAL} from './hielo_hospital';
import {PLANOS_NIAGARA} from './niagara_planos';
import {PLANOS_SALTO} from './salto_planos';
import {PLANOS_GORILA} from './gorila_planos';
import {PLANOS_GRUA} from './grua_planos';
import {PLANOS_GLOBO} from './globo_planos';
import {PLANOS_ARENAS_1} from './arenas_planos';
import {PLANOS_ARENAS_2} from './arenas_planos2';
import {PLANOS_ARENAS_3} from './arenas_planos3';
import {PLANOS_ARENAS_4} from './arenas_planos4';
import {PLANOS_ALA} from './ala_planos';
import {PLANOS_FUDAI} from './fudai_planos';
import {PLANOS_FUDAI_2} from './fudai_planos2';
import {PLANOS_LOTERIA} from './loteria_planos';
import {PLANOS_LOTERIA2} from './loteria_planos2';
import {PLANOS_OSA} from './osa_planos';
import {PLANOS_SAU} from './sau_planos';
import {PLANOS_TREN} from './tren_planos';

export const PLANOS: Record<string, React.FC<PropsPlano>> = {...PLANOS_LOTERIA, ...PLANOS_LOTERIA2, ...PLANOS_FUDAI, ...PLANOS_FUDAI_2, ...PLANOS_ALA, ...PLANOS_OSA, ...PLANOS_ARENAS_1, ...PLANOS_ARENAS_2, ...PLANOS_ARENAS_3, ...PLANOS_ARENAS_4, ...PLANOS_SAU, ...PLANOS_PILOTO, ...PLANOS_PILOTO_2, ...PLANOS_HIELO, ...PLANOS_HOSPITAL, ...PLANOS_NIAGARA, ...PLANOS_TREN, ...PLANOS_SALTO, ...PLANOS_GORILA, ...PLANOS_GRUA, ...PLANOS_GLOBO};

export const PlanoPintado: React.FC<{plano: string; dur: number; voz?: PropsPlano['voz']}> = ({plano, dur, voz = {}}) => {
  const f = useCurrentFrame();
  const C = PLANOS[plano];
  if (!C) throw new Error(`plano pintado desconocido: ${plano}`);
  return <C f={f} dur={dur} voz={voz} />;
};
