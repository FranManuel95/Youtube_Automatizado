// Hoja de muestra del sistema de vestuario (short/vestuario.tsx + mascotas/vestuario_episodio.tsx): trajes, accesorios,
// estados, pantallas de Bit, luz y estudio vestido. Still: node herramientas/hoja_contactos.mjs VestuarioMuestra "60" out.png 0.5 1
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Accion, DISENOS, Muneco} from '../short/Muneco';
import {ACCESORIOS, AccesorioMano, ESTADOS, Estado, MODOS_PANTALLA, ModoPantalla, TRAJES_COMPLETOS, VestActivo} from '../short/vestuario';
import {Fondo} from './piezas';
import {Alarma, EstudioVestido, LuzAgua, LuzSelva, OscuridadFocos, TemaEstudio} from './vestuario_episodio';

type Q = 'chispa' | 'topo' | 'bit';
const FONDO: Record<Q, string> = {chispa: '#FFD23F', topo: '#FF9F43', bit: '#1FD1A5'};
export const VM_W = 3240;
const TIT = 90;

// celda: recorte [x0, x0+vw] × [y0, y0+vh] del lienzo virtual 1080×1920, escalado a w de ancho
const Celda: React.FC<{left: number; top: number; w: number; x0?: number; y0: number; vw?: number; vh: number; fondo: string; titulo: string;
  children: React.ReactNode}> = ({left, top, w, x0 = 0, y0, vw = 1080, vh, fondo, titulo, children}) => {
  const s = w / vw;
  return (
    <div style={{position: 'absolute', left, top, width: w, height: vh * s + 54, overflow: 'hidden', background: fondo, outline: '5px solid #20183A'}}>
      <div style={{position: 'absolute', left: -x0 * s, top: 54 - y0 * s, width: 1080, height: 1920, transform: `scale(${s})`, transformOrigin: '0 0'}}>{children}</div>
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 54, background: '#20183A', color: '#fff', font: '800 34px Arial, sans-serif',
        display: 'flex', alignItems: 'center', paddingLeft: 14}}>{titulo}</div>
    </div>);
};
const Titulo: React.FC<{top: number; t: string}> = ({top, t}) => (
  <div style={{position: 'absolute', left: 0, top, width: VM_W, height: TIT, background: '#FF4D6D', color: '#fff', font: '900 60px Arial Black, Arial, sans-serif',
    display: 'flex', alignItems: 'center', paddingLeft: 30, letterSpacing: 2}}>{t}</div>
);
const M: React.FC<{q: Q; id: string; x: number; y?: number; e?: number; v?: VestActivo; acc?: Accion; espejo?: boolean}> = ({q, id, x, y = 1760, e = 0.62, v, acc, espejo}) => (
  <Muneco diseno={DISENOS[q]} id={id} x={x} y={y} escala={e} vestuario={v} acciones={acc ? [{f: 0, accion: acc}] : []} espejo={espejo} />
);
const POSE_ACC: Partial<Record<AccesorioMano, Accion>> = {linterna: 'senala', lupa: 'senala', llave: 'senala', brujula: 'senala', walkie: 'levanta',
  paraguas: 'levanta', bandera: 'levanta', antorcha: 'levanta', nota: 'presenta', mapa: 'presenta'};
const QUIEN_EST: Record<Estado, Q> = {barro: 'chispa', tiznado: 'topo', mojado: 'chispa', roto: 'topo', cansado: 'topo', barba: 'topo',
  hojas: 'chispa', despeinado: 'chispa', sudor: 'bit', frio: 'chispa', quemado: 'chispa'};
const TRAJE_EST: Partial<Record<Estado, string>> = {roto: 'explorador', tiznado: 'minero', barro: 'explorador', mojado: 'chubasquero', frio: 'invierno'};
const VALOR: Record<ModoPantalla, [number?, string?]> = {gps: [undefined, 'SELVA'], brujula: [135], radar: [undefined, 'BUSCANDO'], co2: [85], dias: [17],
  senal: [3, 'SEÑAL'], fenix: [undefined, 'FÉNIX'], texto: [undefined, '¡SOS!'], bateria: [100]};

export const altoVestuarioMuestra = () => 7480;

export const VestuarioMuestra: React.FC = () => {
  const f = useCurrentFrame();
  let y = 0;
  const bloques: React.ReactNode[] = [];
  // ---- trajes: 22 × 3 mascotas ----
  bloques.push(<Titulo key="t1" top={y} t={`TRAJES (${TRAJES_COMPLETOS.length}) · capas cabeza / cuerpo / espalda / frente, siguen a las 3 formas`} />);
  y += TIT;
  const CW = 540, VH = 820, Y0 = 1000, CH = VH * (CW / 1080) + 54;
  TRAJES_COMPLETOS.forEach((t, i) => {
    const col = i % 6, fila = Math.floor(i / 6);
    bloques.push(
      <Celda key={t} left={col * CW} top={y + fila * CH} w={CW} y0={Y0} vh={VH} fondo={['#FFD23F', '#FF9F43', '#1FD1A5'][(i + fila) % 3]} titulo={t}>
        <M q="chispa" id={`tc${i}`} x={190} v={{traje: t}} acc="saluda" />
        <M q="topo" id={`tt${i}`} x={540} v={{traje: t, lampara: t === 'minero'}} />
        <M q="bit" id={`tb${i}`} x={890} v={{traje: t}} espejo />
      </Celda>);
  });
  y += Math.ceil(TRAJES_COMPLETOS.length / 6) * CH + 20;
  // ---- accesorios ----
  bloques.push(<Titulo key="t2" top={y} t={`ACCESORIOS DE MANO (${ACCESORIOS.length}) · «mano» / «manoI»`} />);
  y += TIT;
  const AW = 360, AVH = 1000, AY0 = 820, AH = AVH * (AW / 720) + 54;
  ACCESORIOS.forEach((a, i) => {
    const col = i % 9, fila = Math.floor(i / 9);
    const q: Q = (['chispa', 'topo', 'bit'] as Q[])[i % 3];
    bloques.push(
      <Celda key={a} left={col * AW} top={y + fila * AH} w={AW} x0={180} vw={720} y0={AY0} vh={AVH} fondo={FONDO[q]} titulo={a}>
        <M q={q} id={`ac${i}`} x={500} e={0.75} v={{mano: a}} acc={POSE_ACC[a]} />
      </Celda>);
  });
  y += 2 * AH + 20;
  // ---- estados ----
  bloques.push(<Titulo key="t3" top={y} t={`ESTADOS (${ESTADOS.length}) · combinables, 0-1, se funden en el tiempo`} />);
  y += TIT;
  ESTADOS.forEach((e, i) => {
    const col = i % 9, fila = Math.floor(i / 9);
    const q = QUIEN_EST[e];
    bloques.push(
      <Celda key={e} left={col * AW} top={y + fila * AH} w={AW} x0={180} vw={720} y0={AY0} vh={AVH} fondo={FONDO[q]} titulo={e}>
        <M q={q} id={`es${i}`} x={540} e={0.75} v={{estados: {[e]: 1}, traje: TRAJE_EST[e]}} />
      </Celda>);
  });
  // combinado: el superviviente (día 10 en la selva)
  bloques.push(
    <Celda key="comb" left={2 * AW} top={y + AH} w={AW * 3} x0={0} vw={1080} y0={1230} vh={500} fondo="#3F7F2E" titulo="combinados: náufrago de la selva · minero día 17">
      <M q="topo" id="cb1" x={300} y={1720} e={0.7} v={{traje: 'explorador', mano: 'baston', estados: {barro: 0.8, roto: 0.8, hojas: 1, barba: 0.9, cansado: 0.7, sudor: 0.8, despeinado: 0.8}}} />
      <M q="chispa" id="cb2" x={760} y={1720} e={0.7} v={{traje: 'minero', lampara: true, mano: 'walkie', estados: {tiznado: 0.9, cansado: 0.6, barba: 0.6}}} />
    </Celda>);
  y += 2 * AH + 20;
  // ---- pantallas de Bit ----
  bloques.push(<Titulo key="t4" top={y} t={`PANTALLAS DE BIT (${MODOS_PANTALLA.length}) · «pantallas» (la boca sigue hablando)`} />);
  y += TIT;
  MODOS_PANTALLA.forEach((m, i) => {
    bloques.push(
      <Celda key={m} left={i * AW} top={y} w={AW} x0={180} vw={720} y0={1000} vh={820} fondo="#1FD1A5" titulo={m}>
        <M q="bit" id={`pb${i}`} x={540} e={0.95} v={{pantalla: {modo: m, valor: VALOR[m][0], texto: VALOR[m][1], a: 40 + f, dur: 45}}} />
      </Celda>);
  });
  y += 820 * (AW / 720) + 54 + 20;
  // ---- luz ----
  bloques.push(<Titulo key="t5" top={y} t="LUZ · oscuro con haces (linterna y lámpara de casco) · alarma · selva · agua" />);
  y += TIT;
  const LW = 810, LVH = 1400, LY0 = 520, LH = LVH * (LW / 1080) + 54;
  bloques.push(
    <Celda key="osc" left={0} top={y} w={LW} y0={LY0} vh={LVH} fondo="#FF9F43" titulo="oscuro + lámpara + linterna">
      <Fondo color="#FF9F43" noche={0} suelo={1760} /><EstudioVestido tema="mina" f={f} suelo={1760} />
      <M q="chispa" id="lo1" x={330} e={0.7} v={{traje: 'minero', mano: 'linterna', estados: {tiznado: 0.5}}} acc="senala" espejo />
      <M q="topo" id="lo2" x={610} e={0.7} v={{traje: 'minero', lampara: true, estados: {tiznado: 0.8}}} />
      <M q="bit" id="lo3" x={860} e={0.7} v={{pantalla: {modo: 'co2', valor: 85, a: 60, dur: 45}}} espejo />
      <OscuridadFocos f={f} op={1} ids={['lo1', 'lo2', 'lo3']} escala={{lo1: 0.7, lo2: 0.7, lo3: 0.7}} mascotas={[{x: 330, y: 1500, r: 230}, {x: 610, y: 1500, r: 230}, {x: 860, y: 1500, r: 230}]} />
    </Celda>);
  ([['alarma', 'nave', 'astronauta', '#1FD1A5'], ['selva', 'selva', 'explorador', '#FFD23F'], ['agua', 'mar', 'buzo', '#2EC4F1']] as const).forEach(([tipo, tema, traje, c], k) => {
    bloques.push(
      <Celda key={tipo} left={(k + 1) * LW} top={y} w={LW} y0={LY0} vh={LVH} fondo={c} titulo={`${tipo} (+ estudio ${tema})`}>
        <Fondo color={c} noche={0} suelo={1760} /><EstudioVestido tema={tema as TemaEstudio} f={f} suelo={1760} />
        <M q="chispa" id={`l${k}1`} x={260} e={0.7} v={{traje, estados: tipo === 'selva' ? {sudor: 1, hojas: 0.6} : tipo === 'agua' ? {mojado: 1} : {}}} acc={tipo === 'alarma' ? 'sorpresa' : undefined} />
        <M q="topo" id={`l${k}2`} x={560} e={0.7} v={{traje}} />
        <M q="bit" id={`l${k}3`} x={850} e={0.7} v={{traje, pantalla: tipo === 'alarma' ? {modo: 'co2', valor: 90, a: 60, dur: 45} : tipo === 'selva' ? {modo: 'gps', texto: 'SELVA', a: 60, dur: 90} : {modo: 'senal', valor: 2, a: 60, dur: 45}}} espejo />
        {tipo === 'alarma' ? <Alarma f={f + 14} op={1} /> : tipo === 'selva' ? <LuzSelva f={f} op={1} /> : <LuzAgua f={f} op={1} />}
      </Celda>);
  });
  y += LH + 20;
  // ---- estudio vestido ----
  bloques.push(<Titulo key="t6" top={y} t="ESTUDIO VESTIDO (fotograma 0) · selva · nave · mina · mar · nieve · desierto" />);
  y += TIT;
  (['selva', 'nave', 'mina', 'mar', 'nieve', 'desierto'] as TemaEstudio[]).forEach((t, k) => {
    const c = ['#FFD23F', '#1FD1A5', '#FF9F43', '#2EC4F1', '#B8A6FF', '#FF9F43'][k];
    bloques.push(
      <Celda key={`ev${t}`} left={k * 540} top={y} w={540} y0={0} vh={1920} fondo={c} titulo={t}>
        <Fondo color={c} noche={0} suelo={1555} /><EstudioVestido tema={t} f={f} suelo={1555} />
        <M q="chispa" id={`ev${k}`} x={300} y={1555} e={0.8} />
        <M q="topo" id={`ew${k}`} x={760} y={1555} e={0.8} />
      </Celda>);
  });
  return <AbsoluteFill style={{background: '#20183A'}}>{bloques}</AbsoluteFill>;
};
