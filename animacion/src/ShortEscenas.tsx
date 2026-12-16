// Plantilla genérica de Short: la secuencia de escenas, sus props y sus instantes salen de escenas.json
// (anclas a frases/palabras de la locución; ver short/anclas.ts). El sonido lee el mismo JSON
// (herramientas/sonido_escenas.py), así imagen y audio nunca se desincronizan.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import {C} from './estilo';
import {Ancla, esAncla, fotograma} from './short/anclas';
import {Fundido, Grano, Hervor, Hoja, Vineta} from './short/acabado';
import {REGISTRO} from './short/registro';
import {GuiasZonaSegura, PalabrasShort, SubtitulosPalabra} from './short/Subtitulos';
import type {LineaTiempoShort} from './ShortMapa';

export type EscenaGuion = {
  id: string; de: Ancla; a?: Ancla; entrada?: 'hoja' | 'corte' | 'fundido' | 'hervor'; lado?: number;
  props?: Record<string, unknown>; nota?: string;
};
export type GuionEscenas = {cola: number; claves?: string[]; escenas: EscenaGuion[]; datos?: Record<string, unknown>};

export type PropsShortEscenas = {
  lt: LineaTiempoShort; palabras?: PalabrasShort; guion: GuionEscenas; voz: string; guias?: boolean;
};

export const duracionEscenas = (lt: LineaTiempoShort, guion: GuionEscenas, fps: number) => Math.ceil((lt.duracion + guion.cola) * fps);

export const ShortEscenas: React.FC<PropsShortEscenas> = ({lt, palabras, guion, voz, guias}) => {
  const {fps, durationInFrames} = useVideoConfig();
  const total = lt.duracion + guion.cola;
  const F = (a: Ancla) => fotograma(a, lt.frases, palabras, total, fps);
  let ladoHoja = 1;
  const piezas = guion.escenas.map((e, k) => {
    const de = Math.max(0, F(e.de));
    const sig = guion.escenas[k + 1];
    const a = Math.min(durationInFrames, e.a ? F(e.a) : sig ? F(sig.de) : durationInFrames);
    const dur = Math.max(1, a - de);
    const props: Record<string, unknown> = {dur, desde: de}; // desde: fotograma global de inicio (boca con la voz)
    // anclas → fotograma local de la escena (también dentro de listas, p. ej. gestos); '@x' → guion.datos.x
    const resolver = (v: unknown): unknown => {
      if (esAncla(v)) return F(v) - de;
      if (typeof v === 'string' && v.startsWith('@')) return guion.datos?.[v.slice(1)];
      if (Array.isArray(v)) return v.map(resolver);
      if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolver(x)]));
      return v;
    };
    Object.entries(e.props ?? {}).forEach(([clave, v]) => { props[clave] = resolver(v); });
    const Comp = REGISTRO[e.id];
    if (!Comp) throw new Error(`escena desconocida: ${e.id}`);
    let nodo = <Comp {...props} />;
    if (e.entrada === 'hoja') {
      const lado = e.lado ?? ladoHoja;
      ladoHoja = -lado;
      nodo = <Hoja lado={lado} dur={dur} entra={5}>{nodo}</Hoja>;
    } else if (e.entrada === 'fundido') nodo = <Fundido dur={dur}>{nodo}</Fundido>;
    else if (e.entrada === 'hervor') nodo = <AbsoluteFill style={{filter: 'url(#hervor)'}}>{nodo}</AbsoluteFill>;
    return <Sequence key={k} from={de} durationInFrames={dur} name={e.id}>{nodo}</Sequence>;
  });
  return (
    <AbsoluteFill style={{background: C.papel}}>
      <Hervor />
      {piezas}
      <Vineta />
      <Grano />
      <SubtitulosPalabra frases={lt.frases} palabras={palabras} claves={guion.claves} />
      {guias && <GuiasZonaSegura />}
      <Audio src={staticFile(voz)} />
    </AbsoluteFill>
  );
};
