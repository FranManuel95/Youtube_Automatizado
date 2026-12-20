// Inserto del vaso boca abajo en 3D (Short 23): una mano con esqueleto empuja un vaso de cristal invertido dentro
// de una pecera de agua; el agua apenas entra y el aire se queda dentro. Sombreado plano + contorno de tinta.
import React, {useMemo} from 'react';
import {Easing, interpolate} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {ManoEn, rampaToon} from './Mano3D';
import {Contorno} from './contorno';

const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const SIN_CONTORNO = {outlineParameters: {visible: false}};

// perfil del vaso (boca abajo: la boca en y=0, el culo arriba en y=ALTO)
const ALTO = 0.15, R_BOCA = 0.058, R_CULO = 0.048, GROSOR = 0.004;
const perfil = () => {
  const p: THREE.Vector2[] = [];
  p.push(new THREE.Vector2(R_BOCA, 0), new THREE.Vector2(R_CULO, ALTO), new THREE.Vector2(0.0001, ALTO));
  p.push(new THREE.Vector2(0.0001, ALTO - 0.012), new THREE.Vector2(R_CULO - GROSOR, ALTO - 0.012), new THREE.Vector2(R_BOCA - GROSOR, 0.002));
  return p;
};

const Camara: React.FC<{pos: THREE.Vector3; mira: THREE.Vector3}> = ({pos, mira}) => {
  const {camera} = useThree();
  camera.position.copy(pos);
  camera.lookAt(mira);
  (camera as THREE.PerspectiveCamera).fov = 36;
  camera.updateProjectionMatrix();
  return null;
};

const Escena: React.FC<{f: number; t: number}> = ({f, t}) => {
  const {scene} = useThree();
  scene.background = useMemo(() => new THREE.Color('#F3E6CC'), []);
  const baja = interpolate(t, [0, 40], [0, 1], {...cl, easing: Easing.inOut(Easing.cubic)});
  const boca = THREE.MathUtils.lerp(0.05, -0.125, baja); // altura de la boca del vaso (la superficie está en y=0)
  const dentro = Math.min(0, boca + 0.004 + 0.02 * Math.max(0, -boca) / 0.125); // nivel del agua dentro: apenas sube
  const ola = (x: number) => Math.sin(f / 6 + x * 40) * 0.002 * (0.4 + baja);
  const lathe = useMemo(() => new THREE.LatheGeometry(perfil(), 64), []);
  const cristal = useMemo(() => new THREE.MeshToonMaterial({color: '#F4FCFF', emissive: '#6F8E99', transparent: true, opacity: 0.28, gradientMap: rampaToon(), depthWrite: false, side: THREE.DoubleSide}), []);
  const agua = useMemo(() => {
    const m = new THREE.MeshToonMaterial({color: '#2F93CB', transparent: true, opacity: 0.72, gradientMap: rampaToon(), depthWrite: false});
    m.userData = SIN_CONTORNO;
    return m;
  }, []);
  const aire = useMemo(() => {
    const m = new THREE.MeshBasicMaterial({color: '#F4FBFF', transparent: true, opacity: 0.9, depthWrite: false});
    m.userData = SIN_CONTORNO;
    return m;
  }, []);
  // la mano agarra el vaso cerca del culo (queda fuera del agua)
  const agarre = V(R_CULO + 0.004, boca + ALTO * 0.78, 0);
  const presion = baja > 0 && baja < 1 ? 0.15 : 0.05;
  return (
    <>
      <Camara pos={V(-0.03, 0.12, 0.85)} mira={V(0.02, -0.06, 0)} />
      <ambientLight intensity={1.6} color="#FFF4E0" />
      <directionalLight position={[0.6, 1.2, 0.9]} intensity={2.2} color="#FFFFFF" />
      <directionalLight position={[-0.8, 0.3, -0.4]} intensity={0.6} color="#BFE3FF" />
      {/* la pared y la mesa */}
      <mesh position={[0, 0.2, -0.45]}><planeGeometry args={[3, 2]} /><meshToonMaterial color="#EFD9B4" gradientMap={rampaToon()} /></mesh>
      <mesh position={[0, -0.36, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[3, 2]} /><meshToonMaterial color="#B98C5E" gradientMap={rampaToon()} /></mesh>
      {/* la pecera: cristal y agua */}
      <mesh position={[0, -0.155, 0]}><boxGeometry args={[0.52, 0.41, 0.3]} /><meshToonMaterial color="#E6F6FB" transparent opacity={0.18} depthWrite={false} gradientMap={rampaToon()} /></mesh>
      <mesh position={[0, -0.18, 0]} material={agua} renderOrder={1}><boxGeometry args={[0.5, 0.36, 0.28]} /></mesh>
      <mesh position={[0, ola(0), 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
        <planeGeometry args={[0.5, 0.28, 24, 1]} />
        <meshBasicMaterial color="#BFE6F5" transparent opacity={0.55} depthWrite={false} userData={SIN_CONTORNO} />
      </mesh>
      {/* el aire atrapado dentro del vaso (por debajo de la superficie) */}
      {boca + ALTO > dentro && boca < 0 ? (
        <mesh position={[0, (Math.min(0, boca + ALTO - 0.012) + dentro) / 2, 0]} material={aire} renderOrder={3}>
          <cylinderGeometry args={[R_CULO - GROSOR, R_BOCA - GROSOR, Math.max(0.001, Math.min(0, boca + ALTO - 0.012) - dentro), 48]} />
        </mesh>) : null}
      {/* la línea del agua dentro del vaso */}
      {boca < 0 ? (
        <mesh position={[0, dentro + ola(1), 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={4}>
          <circleGeometry args={[R_BOCA - GROSOR - 0.002, 48]} />
          <meshBasicMaterial color="#7CC3E2" transparent opacity={0.9} depthWrite={false} userData={SIN_CONTORNO} />
        </mesh>) : null}
      {/* el vaso */}
      <mesh geometry={lathe} material={cristal} position={[0, boca, 0]} renderOrder={5} />
      <mesh position={[-0.03, boca + ALTO * 0.55, R_BOCA - 0.006]} rotation={[0, 0, 0.06]} renderOrder={6}>
        <planeGeometry args={[0.008, ALTO * 0.7]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.75} depthWrite={false} userData={SIN_CONTORNO} />
      </mesh>
      {/* la mano agarra el vaso por el lado derecho: el pulgar por delante, los dedos rodeándolo por detrás
          (se ven a través del cristal); el antebrazo sube hacia la derecha, fuera de cuadro */}
      <mesh position={agarre.clone().add(V(0.2, 0.2, -0.02))} quaternion={new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), V(0.62, 0.78, -0.05).normalize())}>
        <cylinderGeometry args={[0.04, 0.046, 0.36, 24]} /><meshToonMaterial color="#2F6E9B" gradientMap={rampaToon()} />
      </mesh>
      <ManoEn lado="right" color="#E7B48C" escala={1.08}
        muneca={agarre.clone().add(V(0.032, 0.015, 0.055))}
        palma={V(-1, -0.1, 0)} dedos={V(-0.25, -0.15, -1)}
        pose={{dedos: [0.55 + presion, 0.6 + presion, 0.62 + presion, 0.66 + presion], pulgar: 0.55, oposicion: 0.7}} />
    </>
  );
};

export const Vaso3D: React.FC<{f: number; t: number}> = (p) => (
  <ThreeCanvas width={1080} height={1920} style={{position: 'absolute', inset: 0}} gl={{antialias: true}}>
    <Escena {...p} />
    <Contorno grosor={0.003} />
  </ThreeCanvas>
);
