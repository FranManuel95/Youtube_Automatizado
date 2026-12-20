// Composición de prueba para calibrar la mano 3D (eje y signo de flexión, cel shading y contorno).
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {Contorno} from './contorno';
import {Mano3D} from './Mano3D';

export const PruebaManos: React.FC<{signo?: number; cam?: [number, number, number]; lado?: string}> = ({signo = 1, cam = [0.35, 0, 0.02], lado}) => {
  (globalThis as any).__lado = lado;
  const f = useCurrentFrame();
  const c = Math.min(1, f / 30);
  return (
    <AbsoluteFill style={{background: '#2a3440'}}>
      <ThreeCanvas width={1080} height={1920} camera={{position: cam, fov: 40, near: 0.01, far: 10}}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[1, 1, 1]} intensity={2} />
        <Camara />
        <Mano3D lado={(globalThis as any).__lado ?? "right"} color="#E8B23A" signo={signo} pose={{dedos: [c, c, c, c], pulgar: c}} />
        <mesh position={[0.12, -0.03, 0.02]}><sphereGeometry args={[0.01]} /><meshBasicMaterial color="red" /></mesh>
        <Contorno />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
const Camara: React.FC = () => {
  const {camera} = useThree();
  camera.lookAt(0.03, -0.03, 0.02);
  return null;
};

// prueba del pasillo 3D: props tm0/ta0 = fotograma en que la luz encuentra la mano / la mano agarra
import {Pasillo3D} from './Pasillo3D';
export const PruebaPasillo3D: React.FC<{tm0?: number; ta0?: number; cam?: number[]}> = ({tm0 = 30, ta0 = 70, cam}) => {
  (globalThis as any).__cam = cam;
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: '#000'}}><Pasillo3D f={f} tm={f - tm0} ta={f - ta0} /></AbsoluteFill>;
};

import {Vaso3D} from './Vaso3D';
export const PruebaVaso3D: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background: '#000'}}><Vaso3D f={f} t={f - 10} /></AbsoluteFill>;
};
