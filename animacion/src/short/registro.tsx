// Catálogo de escenas que puede usar escenas.json (id → componente). Cada componente recibe {dur, ...props}.
// Al crear una escena nueva: añadirla aquí y a .claude/skills/short-animado-pro/references/escenas.md.
import React from 'react';
import {CorteCalendario, CorteConstruccion, CorteGoteo, CorteInfo, CorteRemaches} from './Cortes';
import {CorteBomba, CorteFirma, CorteFrio, CorteJuicio, CorteMoraleja, OlaFinal} from './CortesFinal';
import {FotoArchivo} from './FotoArchivo';
import {MapaEEUU} from './MapaEEUU';
import {CorteAltura, CorteFuga, CorteRecrecido, CorteRoca, GanchoPresa} from './presa/Presa';
import {CorteBalanza, CorteCita, CortePortapapeles, CorteRotura, MoralejaPresa} from './presa/Desenlace';
import {MapaValle} from './presa/MapaValle';
import {Valle3D} from './presa/Valle3D';
import {Presentador} from './Presentador';
import {PresentadorPoses} from './PresentadorPoses';
import {LottieArchivo} from './LottieArchivo';
import {PersonajePeep} from './PersonajePeep';
import {Muneco} from './Muneco';

export const REGISTRO: Record<string, React.FC<any>> = {
  // genéricas
  MapaEEUU, FotoArchivo, Presentador, PresentadorPoses, LottieArchivo, PersonajePeep, Muneco, CorteCalendario, CorteFirma, CorteMoraleja, OlaFinal,
  // Short 01 (melaza)
  CorteInfo, CorteConstruccion, CorteGoteo, CorteRemaches, CorteFrio, CorteBomba, CorteJuicio,
  // Short 02 (St. Francis)
  GanchoPresa, MapaValle, Valle3D, CorteAltura, CorteRecrecido, CorteRoca, CorteFuga, CortePortapapeles, CorteRotura,
  CorteCita, CorteBalanza, MoralejaPresa,
};
