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
  const cristal = useMemo(() => Object.assign(new THREE.MeshBasicMaterial({color: '#E8F7FC', transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide}), {userData: SIN_CONTORNO}), []);
  const agua = useMemo(() => {
    const m = new THREE.MeshToonMaterial({color: '#2E8FCC', transparent: true, opacity: 0.82, gradientMap: rampaToon(), depthWrite: false});
    m.userData = SIN_CONTORNO;
    return m;
  }, []);
  const aire = useMemo(() => {
    const m = new THREE.MeshBasicMaterial({color: '#FFFFFF', transparent: true, opacity: 0.88, depthWrite: false, depthTest: false});
    m.userData = SIN_CONTORNO;
    return m;
  }, []);
  // la mano agarra el vaso cerca del culo (queda fuera del agua)
  const munecaH = V(0.004, boca + ALTO + 0.038, -0.05); // la muñeca, encima y detrás del culo del vaso
  const presion = baja > 0 && baja < 1 ? 0.15 : 0.05;
  return (
    <>
      <Camara pos={V(0, 0.15, 1.0)} mira={V(0, -0.02, 0)} />
      <ambientLight intensity={1.6} color="#FFF4E0" />
      <directionalLight position={[0.6, 1.2, 0.9]} intensity={2.2} color="#FFFFFF" />
      <directionalLight position={[-0.8, 0.3, -0.4]} intensity={0.6} color="#BFE3FF" />
      {/* la pared y la mesa */}
      <mesh position={[0, 0.2, -0.45]}><planeGeometry args={[3, 2]} /><meshToonMaterial color="#EFD9B4" gradientMap={rampaToon()} /></mesh>
      <mesh position={[0, -0.36, 0]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[3, 2]} /><meshToonMaterial color="#B98C5E" gradientMap={rampaToon()} /></mesh>
      {/* la pecera: cristal y agua */}
      <mesh position={[0, -0.155, 0]}><boxGeometry args={[0.52, 0.41, 0.3]} /><meshBasicMaterial color="#E6F6FB" transparent opacity={0.12} depthWrite={false} userData={SIN_CONTORNO} /></mesh>
      <mesh position={[0, -0.18, 0]} material={agua} renderOrder={1}><boxGeometry args={[0.5, 0.36, 0.28]} /></mesh>
      <mesh position={[0, ola(0), 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={2}>
        <planeGeometry args={[0.5, 0.28, 24, 1]} />
        <meshBasicMaterial color="#BFE6F5" transparent opacity={0.55} depthWrite={false} userData={SIN_CONTORNO} />
      </mesh>
      {/* el aire atrapado dentro del vaso (por debajo de la superficie) */}
      {boca + ALTO > dentro && boca < 0 ? (
        <mesh position={[0, (Math.min(0, boca + ALTO - 0.012) + dentro) / 2, 0]} material={aire} renderOrder={7}>
          <cylinderGeometry args={[R_CULO - GROSOR, R_BOCA - GROSOR, Math.max(0.001, Math.min(0, boca + ALTO - 0.012) - dentro), 48]} />
        </mesh>) : null}
      {/* la línea del agua dentro del vaso */}
      {boca < 0 ? (
        <mesh position={[0, dentro + ola(1), 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={8}>
          <circleGeometry args={[R_BOCA - GROSOR - 0.002, 48]} />
          <meshBasicMaterial color="#7CC3E2" transparent opacity={0.9} depthWrite={false} userData={SIN_CONTORNO} />
        </mesh>) : null}
      {/* el vaso */}
      <mesh geometry={lathe} material={cristal} position={[0, boca, 0]} renderOrder={9} />
      <mesh position={[-0.03, boca + ALTO * 0.55, R_BOCA - 0.006]} rotation={[0, 0, 0.06]} renderOrder={10}>
        <planeGeometry args={[0.008, ALTO * 0.7]} />
        <meshBasicMaterial color="#FFFFFF" transparent opacity={0.75} depthWrite={false} userData={SIN_CONTORNO} />
      </mesh>
      {/* la mano sujeta el vaso desde arriba: la palma sobre el culo, los dedos bajan por delante y lo empujan
          hacia el agua; el antebrazo sube hacia atrás, fuera de cuadro */}
      <mesh position={munecaH.clone().add(V(0.03, 0.16, -0.17))} quaternion={new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), V(0.15, 0.68, -0.72).normalize())}>
        <cylinderGeometry args={[0.04, 0.047, 0.4, 24]} /><meshToonMaterial color="#2F6E9B" gradientMap={rampaToon()} />
      </mesh>
      <ManoEn lado="right" color="#E7B48C" escala={1.08} muneca={munecaH}
        palma={V(0, -1, 0.12)} dedos={V(0.05, -0.3, 1)}
        pose={{dedos: [0.5 + presion, 0.55 + presion, 0.58 + presion, 0.62 + presion], pulgar: 0.5, oposicion: 0.3, abre: 0.5}} />
    </>
  );
};

// rótulos: aparecen cuando el vaso ya está dentro (posiciones medidas sobre el encuadre de la cámara)
const Rotulo: React.FC<{x: number; y: number; texto: string; fondo: string; tinta: string; op: number}> = ({x, y, texto, fondo, tinta, op}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * op})`, opacity: op,
    background: fondo, color: tinta, border: '6px solid #1B1531', borderRadius: 22, padding: '6px 26px',
    fontFamily: 'Inter', fontWeight: 900, fontSize: 60}}>{texto}</div>
);

export const Vaso3D: React.FC<{f: number; t: number}> = (p) => {
  const op = interpolate(p.t, [44, 56], [0, 1], cl);
  return (
    <>
      <ThreeCanvas width={1080} height={1920} style={{position: 'absolute', inset: 0}} gl={{antialias: true}}>
        <Escena {...p} />
        <Contorno grosor={0.003} />
      </ThreeCanvas>
      {op > 0 ? (
        <>
          <Rotulo x={540} y={1150} texto="AIRE" fondo="#FFE75A" tinta="#1B1531" op={op} />
          <Rotulo x={830} y={1500} texto="AGUA" fondo="#FFFFFF" tinta="#2F6E9B" op={op} />
        </>) : null}
    </>
  );
};
