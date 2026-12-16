// Demo del kit de herramientas (12 s): Elements oficiales de Remotion (fondo de papel, contador, marcador a mano,
// líneas de velocidad) + personaje vectorial Open Peeps que habla con la voz + Lottie (LottieFiles) + clip de Manim.
import {SpeedLines} from './speed-lines.element';
import {CircleMarker} from './circle-marker.element';
import {NumberCounter} from './number-counter.element';
import {PaperTexture} from './paper-texture.element';
import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {PersonajePeep} from '../short/PersonajePeep';
import {LottieArchivo} from '../short/LottieArchivo';
import env from '../../public/prueba-topo/envolvente.json';

export const KitDemo: React.FC = () => {
  const f = useCurrentFrame();
  const aparece = (a: number) => interpolate(f, [a, a + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <>
    <AbsoluteFill style={{background: '#F4EEE1'}} />
    <PaperTexture durationInFrames={360} name="Paper Texture" from={0} style={{position: 'absolute', opacity: 0.6}} />

    {/* 0-4 s: presentador + Tierra girando (Lottie) */}
    <Sequence from={0} durationInFrames={130} name="Tierra Lottie">
      <AbsoluteFill style={{alignItems: 'center', paddingTop: 170, opacity: aparece(0)}}>
        <LottieArchivo src="lottie/tierra.json" style={{width: 640, height: 640}} />
      </AbsoluteFill>
    </Sequence>
    <Sequence from={40} durationInFrames={45} name="Speed Lines">
      <SpeedLines color="#E0A030" durationInFrames={45} name="Speed Lines" from={0} style={{position: 'absolute', opacity: 0.8}} />
    </Sequence>
    <Sequence from={60} durationInFrames={60} name="Rayo">
      <LottieArchivo src="lottie/rayo.json" loop={false} style={{position: 'absolute', left: 700, top: 760, width: 300, height: 390}} />
    </Sequence>

    {/* 4-8 s: contador + frase con marcador a mano */}
    <Sequence from={130} durationInFrames={110} name="Number Counter">
      <NumberCounter valor={1670} sufijo=" km/h" color="#1d1a24" durationInFrames={110} name="Number Counter" from={0}
        style={{width: 1000, height: 200, position: 'absolute', translate: '40px 330px'}} />
    </Sequence>
    <Sequence from={150} durationInFrames={75} name="Circle Marker">
      <CircleMarker antes="¿Y si la Tierra " marcado="frenara" despues=" de golpe?" color="#C8452B" durationInFrames={75}
        name="Circle Marker" from={0} style={{width: 960, height: 220, position: 'absolute', translate: '60px 560px', textAlign: 'center'}} />
    </Sequence>

    {/* 8-12 s: clip de Manim (fondo transparente) + explosión Lottie */}
    <Sequence from={225} durationInFrames={135} name="Manim">
      <OffthreadVideo src={staticFile('manim/tierra_frena.webm')} transparent
        style={{position: 'absolute', left: 90, top: 150, width: 900, height: 900}} />
    </Sequence>
    <Sequence from={300} durationInFrames={30} name="Explosión">
      <LottieArchivo src="lottie/explosion.json" loop={false} style={{position: 'absolute', left: 140, top: 200, width: 800, height: 800}} />
    </Sequence>

    {/* personaje: pose y cara por marcas; boca con la envolvente de la voz */}
    <PersonajePeep envolvente={(env as number[]).slice(0, 210)} x={430} y={1900} alto={1050} tono="neutro"
      marcas={[{f: 0, cuerpo: 'RestingWB'}, {f: 42, cuerpo: 'PointingFingerWB'}, {f: 130, cuerpo: 'CrossedArmsWB'},
        {f: 225, cuerpo: 'EasingWB', cara: 'Awe'}, {f: 300, cara: 'ConcernedFear'}]} />
    <Audio src={staticFile('short-02/voz.wav')} endAt={210} />
  </>;
};
