// Imagen del canal: foto de perfil (800×800) y banner (2560×1440) con las mascotas.
// Se renderizan como fotogramas sueltos: node herramientas/marca_canal.mjs [salida] '{"nombre":"…"}'
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {DISENOS, MarcaAccion, Muneco} from '../short/Muneco';
import {ROJO, TINTA} from '../mascotas/piezas';

export type PropsMarca = {nombre: string; lema: string; serie: string};
export const MARCA_DEFECTO: PropsMarca = {nombre: 'BIP, YA PASÓ', lema: '¿Qué pasaría si…? Ya pasó.', serie: 'Historias reales increíbles · animadas'};

const fuente = {fontFamily: 'Inter'} as const;
const saluda: MarcaAccion[] = [{f: 0, accion: 'saluda'}];
const presenta: MarcaAccion[] = [{f: 0, accion: 'presenta'}];
const sorpresa: MarcaAccion[] = [{f: 0, accion: 'piensa'}];

// Rayos de cómic desde un punto: fondo con energía sin ruido
const Rayos: React.FC<{cx: number; cy: number; r: number; n?: number; a?: string; b?: string}> = ({cx, cy, r, n = 24, a = '#FFD23F', b = '#FFC300'}) => (
  <svg style={{position: 'absolute', inset: 0}} width="100%" height="100%">
    <circle cx={cx} cy={cy} r={r} fill={b} />
    {Array.from({length: n}, (_, i) => {
      const t0 = (i / n) * Math.PI * 2, t1 = ((i + 0.5) / n) * Math.PI * 2;
      return <path key={i} d={`M${cx},${cy} L${cx + r * Math.cos(t0)},${cy + r * Math.sin(t0)} L${cx + r * Math.cos(t1)},${cy + r * Math.sin(t1)} Z`} fill={a} />;
    })}
  </svg>
);

export const AvatarCanal: React.FC<PropsMarca> = () => (
  <AbsoluteFill style={{background: '#FFC300', overflow: 'hidden'}}>
    <Rayos cx={400} cy={400} r={800} />
    {/* Bit grande, encuadrado de cintura para arriba: se lee bien en el círculo pequeño */}
    <Muneco diseno={DISENOS.bit} id="avbit" acciones={saluda} x={380} y={1010} escala={1.4} />
  </AbsoluteFill>
);

export const BannerCanal: React.FC<PropsMarca> = ({nombre, lema, serie}) => (
  // Zona segura en todos los dispositivos: 1546×423 centrada (x 507-2053, y 508-931)
  <AbsoluteFill style={{background: TINTA, overflow: 'hidden'}}>
    <Rayos cx={1280} cy={720} r={1600} n={36} a="#2A2148" b={TINTA} />
    <Muneco diseno={DISENOS.chispa} id="bnch" acciones={saluda} x={650} y={925} escala={0.55} />
    <Muneco diseno={DISENOS.bit} id="bnbi" acciones={presenta} x={800} y={925} escala={0.3} />
    <Muneco diseno={DISENOS.topo} id="bnto" acciones={sorpresa} x={1945} y={925} escala={0.55} espejo />
    <div style={{position: 'absolute', left: 0, right: 0, top: 545, textAlign: 'center', ...fuente}}>
      <div style={{display: 'inline-block', fontWeight: 900, fontSize: 118, lineHeight: 1, color: TINTA, background: '#FFC300',
        padding: '18px 50px', border: `12px solid #fff`, borderRadius: 34, transform: 'rotate(-2deg)', boxShadow: `14px 14px 0 ${ROJO}`,
        letterSpacing: '-0.02em'}}>{nombre}</div>
      <div style={{marginTop: 40, fontWeight: 900, fontSize: 52, color: '#fff'}}>{lema}</div>
      <div style={{marginTop: 10, fontWeight: 700, fontSize: 36, color: '#C9C2E8'}}>{serie}</div>
    </div>
  </AbsoluteFill>
);
