// Contorno de tinta para escenas 3D (OutlineEffect: repinta las caras traseras engordadas en color tinta).
// Para excluir un material: userData = {outlineParameters: {visible: false}}.
import React from 'react';
import {useFrame, useThree} from '@react-three/fiber';
import {OutlineEffect} from 'three/examples/jsm/effects/OutlineEffect.js';

export const Contorno: React.FC<{grosor?: number}> = ({grosor = 0.004}) => {
  const {gl, scene, camera} = useThree();
  const efecto = React.useMemo(() => new OutlineEffect(gl, {defaultThickness: grosor, defaultColor: [0.05, 0.03, 0.02]}), [gl, grosor]);
  useFrame(() => { efecto.render(scene, camera); }, 1);
  return null;
};

