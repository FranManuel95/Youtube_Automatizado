// Piezas de atrezo reutilizables para los episodios con mascotas (estilo «cartoon» de tinta gruesa).
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import '@fontsource/inter/latin-900.css';
import '@fontsource/inter/latin-800.css';

export const TINTA = '#1B1530';
export const ROJO = '#E8213A';
export const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const pop = (f: number, en: number) => interpolate(f - en, [0, 5, 9], [0, 1.18, 1], cl);
const fuente = {fontFamily: 'Inter'} as const;

export const golpe = (f: number, en: number, fuerza = 1) => {
  const a = f - en;
  if (a < 0) return {s: 1, x: 0, y: 0};
  const e = Math.exp(-a / 5);
  return {s: 1 + 0.06 * fuerza * e, x: 14 * fuerza * e * Math.sin(a * 2.1), y: 10 * fuerza * e * Math.cos(a * 2.7)};
};

export const Fondo: React.FC<{color: string; noche: number; suelo: number}> = ({color, noche, suelo}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 35%, #ffffff66, transparent 62%), ${color}`}}>
      <svg viewBox="-540 -960 1080 1920" width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(0 -420) rotate(${f * 0.35})`} opacity={0.16}>
          {Array.from({length: 16}, (_, k) => (
            <path key={k} d="M 0 0 L -130 -1800 L 130 -1800 Z" fill="#fff" transform={`rotate(${k * 22.5})`} />
          ))}
        </g>
      </svg>
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(#00000020 3px, transparent 3.5px)', backgroundSize: '26px 26px',
        backgroundPosition: `${f * 0.6}px ${f * 0.6}px`}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: suelo + 5, bottom: 0, background: '#00000022'}} />
      <AbsoluteFill style={{background: '#1C1A44', opacity: noche * 0.88}}>
        <svg width={1080} height={1920}>
          <circle cx={820} cy={330} r={95} fill="#FFF3B0" />
          <circle cx={862} cy={300} r={92} fill="#1C1A44" />
          {[[150, 220], [330, 140], [560, 260], [260, 520], [700, 560], [960, 620], [430, 420]].map(([x, y], k) => (
            <circle key={k} cx={x} cy={y} r={5 + (k % 3) * 2} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 6 + k)} />
          ))}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Rotulo: React.FC<{t: string; f: number; en: number; y: number; size?: number; color?: string; rot?: number; fondo?: string}> = (
  {t, f, en, y, size = 92, color = TINTA, rot = -3, fondo = '#fff'}) => (
  <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', transform: `scale(${pop(f, en)}) rotate(${rot}deg)`}}>
    <span style={{...fuente, fontWeight: 900, fontSize: size, color, background: fondo, padding: '6px 30px',
      border: `8px solid ${TINTA}`, borderRadius: 22, boxShadow: `10px 10px 0 ${TINTA}`, letterSpacing: '-0.02em'}}>{t}</span>
  </div>
);

export const Sello: React.FC<{t: string; f: number; en: number; x?: number; y: number; size?: number; rot?: number; color?: string}> = (
  {t, f, en, x = 540, y, size = 120, rot = -12, color = ROJO}) => {
  const a = f - en;
  if (a < 0) return null;
  const s = interpolate(a, [0, 4, 8], [2.4, 0.92, 1], cl);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s}) rotate(${rot}deg)`,
      opacity: interpolate(a, [0, 3], [0, 1], cl), ...fuente, fontWeight: 900, fontSize: size, color,
      border: `12px solid ${color}`, borderRadius: 26, padding: '0 34px', whiteSpace: 'nowrap', background: '#ffffffcc'}}>{t}</div>
  );
};

const Hoja: React.FC<{cabecera: string; dia: number | string; nombre?: string}> = ({cabecera, dia, nombre}) => (
  <div style={{width: 480, height: 540, background: '#fff', border: `10px solid ${TINTA}`, borderRadius: 26, overflow: 'hidden',
    boxShadow: `14px 14px 0 ${TINTA}`, ...fuente, textAlign: 'center', color: TINTA}}>
    <div style={{background: ROJO, color: '#fff', fontWeight: 900, fontSize: 58, padding: '18px 0', borderBottom: `10px solid ${TINTA}`}}>
      {cabecera}
    </div>
    <div style={{fontWeight: 900, fontSize: String(dia).length > 2 ? 170 : 280, lineHeight: '300px'}}>{dia}</div>
    <div style={{fontWeight: 800, fontSize: 62}}>{nombre}</div>
  </div>
);

export type HojaTaco = {f: number; dia: number | string; nombre?: string};
// taco de calendario: cada cambio de hoja arranca la anterior, que sale volando
export const Taco: React.FC<{f: number; cabecera: string; hojas: HojaTaco[]; y?: number; escala?: number}> = (
  {f, cabecera, hojas, y = 520, escala = 1}) => {
  let k = 0;
  hojas.forEach((h, j) => { if (h.f <= f) k = j; });
  const desde = Math.max(0, k - 3);
  return (
    <div style={{position: 'absolute', left: 540, top: y, transform: `translate(-50%, -50%) scale(${escala})`}}>
      <div style={{position: 'relative', width: 480, height: 540}}>
        <Hoja cabecera={cabecera} dia={hojas[k].dia} nombre={hojas[k].nombre} />
        {hojas.slice(desde, k).map((h, j) => {
          const a = f - hojas[desde + j + 1].f;
          const dir = (desde + j) % 2 ? 1 : -1;
          return (
            <div key={desde + j} style={{position: 'absolute', inset: 0, opacity: interpolate(a, [0, 14], [1, 0], cl),
              transform: `translate(${dir * a * 34}px, ${-a * 40 + a * a * 1.2}px) rotate(${dir * a * 9}deg)`}}>
              <Hoja cabecera={cabecera} dia={h.dia} nombre={h.nombre} />
            </div>
          );
        })}
        {[110, 240, 370].map((rx) => (
          <div key={rx} style={{position: 'absolute', left: rx - 14, top: -26, width: 28, height: 56, borderRadius: 14,
            background: '#9AA6B8', border: `6px solid ${TINTA}`}} />
        ))}
      </div>
    </div>
  );
};

export const Mes: React.FC<{f: number; en: number; titulo: string; dias: number; tachar?: [number, number]; tachaDesde: number;
  resaltar?: number[]; y?: number}> = ({f, en, titulo, dias, tachar, tachaDesde, resaltar = [], y = 530}) => (
  <div style={{position: 'absolute', left: 540, top: y, transform: `translate(-50%, -50%) scale(${pop(f, en)})`,
    width: 900, background: '#fff', border: `10px solid ${TINTA}`, borderRadius: 26, boxShadow: `14px 14px 0 ${TINTA}`, ...fuente}}>
    <div style={{background: ROJO, color: '#fff', fontWeight: 900, fontSize: 60, textAlign: 'center', padding: '12px 0',
      borderBottom: `10px solid ${TINTA}`}}>{titulo}</div>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', padding: 18, gap: 8}}>
      {Array.from({length: dias}, (_, k) => k + 1).map((d) => {
        const borrado = !!tachar && d >= tachar[0] && d <= tachar[1];
        const x = borrado ? interpolate(f - tachaDesde - (d - tachar![0]) * 5, [0, 5], [0, 1], cl) : 0;
        return (
          <div key={d} style={{position: 'relative', height: 92, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 900, fontSize: 54, color: borrado && x > 0.5 ? '#bbb' : TINTA,
            background: resaltar.includes(d) ? '#FFD23F' : 'transparent', borderRadius: 14}}>
            {d}
            {borrado && (
              <svg style={{position: 'absolute', inset: 0}} viewBox="0 0 100 92">
                <path d="M 18 14 L 82 78 M 82 14 L 18 78" stroke={ROJO} strokeWidth={12} strokeLinecap="round"
                  pathLength={1} strokeDasharray={1} strokeDashoffset={1 - x} fill="none" />
              </svg>
            )}
          </div>
        );
      })}
    </div>
  </div>
);

export const Contador: React.FC<{f: number; en: number; dur: number; hasta: number; etiqueta: string; y: number; color?: string}> = (
  {f, en, dur, hasta, etiqueta, y, color = TINTA}) => {
  const v = Math.round(interpolate(f - en, [0, Math.max(1, dur)], [0, hasta], {...cl, easing: (t) => 1 - Math.pow(1 - t, 3)}));
  return (
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', ...fuente, color, transform: `scale(${pop(f, en)})`}}>
      <div style={{fontWeight: 900, fontSize: 210, lineHeight: '210px', textShadow: '8px 8px 0 #fff'}}>{v.toLocaleString('es-ES')}</div>
      <div style={{fontWeight: 900, fontSize: 64}}>{etiqueta}</div>
    </div>
  );
};

export const Reloj: React.FC<{f: number; en: number; texto: string; minutos: number; y?: number}> = ({f, en, texto, minutos, y = 470}) => {
  const a = f - en;
  const ang = (Math.PI * 2 * minutos) / 60;
  return (
    <div style={{position: 'absolute', left: 540, top: y, transform: `translate(-50%, -50%) scale(${pop(f, en)})`}}>
      <svg width={460} height={460} viewBox="-230 -230 460 460">
        <circle r={200} fill="#fff" stroke={TINTA} strokeWidth={14} />
        {Array.from({length: 12}, (_, k) => (
          <line key={k} x1={0} y1={-170} x2={0} y2={-150} stroke={TINTA} strokeWidth={10} transform={`rotate(${k * 30})`} />
        ))}
        <path d={`M 0 0 L 0 -170 A 170 170 0 ${minutos > 30 ? 1 : 0} 1 ${170 * Math.sin(ang)} ${-170 * Math.cos(ang)} Z`}
          fill={ROJO} opacity={interpolate(a, [10, 30], [0, 0.55], cl)} />
        <line x1={0} y1={0} x2={0} y2={-160} stroke={TINTA} strokeWidth={12} strokeLinecap="round"
          transform={`rotate(${interpolate(a, [10, 30], [0, minutos * 6], cl)})`} />
        <line x1={0} y1={0} x2={0} y2={-100} stroke={TINTA} strokeWidth={16} strokeLinecap="round" />
        <circle r={16} fill={TINTA} />
      </svg>
      <div style={{textAlign: 'center', ...fuente, fontWeight: 900, fontSize: 92, color: ROJO, marginTop: -10, whiteSpace: 'nowrap',
        textShadow: '6px 6px 0 #fff'}}>{texto}</div>
    </div>
  );
};

export const Cartel: React.FC<{t: string; x: number; y: number; f: number; en: number; cae?: number; rot?: number}> = ({t, x, y, f, en, cae, rot = 0}) => {
  if (f < en) return null;
  const caida = cae !== undefined ? Math.max(0, f - cae) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y + caida * caida * 1.4, opacity: interpolate(caida, [10, 22], [1, 0], cl),
      transform: `translate(-50%, -50%) scale(${pop(f, en)}) rotate(${rot + 6 * Math.sin((f + x) / 5) + caida * 3}deg)`}}>
      <div style={{width: 360, padding: '22px 18px', background: '#FFF6DF', border: `8px solid ${TINTA}`, borderRadius: 12,
        ...fuente, fontWeight: 900, fontSize: 50, textAlign: 'center', color: TINTA, lineHeight: 1.05}}>{t}</div>
      <div style={{width: 22, height: 200, background: '#A8743B', border: `6px solid ${TINTA}`, margin: '0 auto'}} />
    </div>
  );
};

export const Bocadillo: React.FC<{t: string; x: number; y: number; f: number; en: number; color?: string}> = (
  {t, x, y, f, en, color = '#fff'}) => (
  <div style={{position: 'absolute', left: Math.min(Math.max(x, 260), 820), top: y,
    transform: `translate(-50%, -100%) scale(${pop(f, en)}) rotate(${Math.sin(f / 3) * 2}deg)`, transformOrigin: '50% 100%'}}>
    <div style={{background: color, border: `8px solid ${TINTA}`, borderRadius: 40, padding: '14px 34px', ...fuente,
      fontWeight: 900, fontSize: 70, color: color === '#fff' ? TINTA : '#fff', whiteSpace: 'nowrap'}}>{t}</div>
    <svg width={60} height={50} style={{display: 'block', margin: '-8px auto 0'}}>
      <path d="M 8 0 L 30 44 L 52 0" fill={color} stroke={TINTA} strokeWidth={8} strokeLinejoin="round" />
    </svg>
  </div>
);

export const Tarjeta: React.FC<{f: number; en: number; titulo: string; filas: {t: string; en: number; color?: string}[]; y?: number}> = (
  {f, en, titulo, filas, y = 540}) => (
  <div style={{position: 'absolute', left: 540, top: y, transform: `translate(-50%, -50%) scale(${pop(f, en)}) rotate(-2deg)`,
    width: 900, background: '#fff', border: `10px solid ${TINTA}`, borderRadius: 26, boxShadow: `14px 14px 0 ${TINTA}`,
    ...fuente, color: TINTA, textAlign: 'center', padding: '26px 24px'}}>
    <div style={{fontWeight: 900, fontSize: 66, marginBottom: 12}}>{titulo}</div>
    {filas.map((r) => (
      <div key={r.t} style={{fontWeight: 900, fontSize: 76, color: r.color ?? TINTA, opacity: interpolate(f - r.en, [0, 4], [0, 1], cl),
        transform: `scale(${pop(f, r.en) || 0.001})`, margin: '10px 0'}}>{r.t}</div>
    ))}
  </div>
);

export const Zzz: React.FC<{f: number; en: number; x: number; y: number; color?: string}> = ({f, en, x, y, color = TINTA}) => (
  <div style={{position: 'absolute', left: x, top: y, ...fuente, fontWeight: 900, fontSize: 90, color,
    opacity: interpolate(f - en, [0, 10], [0, 1], cl), transform: `translateY(${-(f - en) * 2}px) rotate(-10deg)`}}>
    Z<span style={{fontSize: 70}}>z</span><span style={{fontSize: 52}}>z</span>
  </div>
);

// subtítulos palabra a palabra con contorno (textShadow en 16 direcciones: el text-stroke grueso empasta las letras)
const CONTORNO = [...Array(16)].map((_, k) => `${(6 * Math.cos((k * Math.PI) / 8)).toFixed(1)}px ${(6 * Math.sin((k * Math.PI) / 8)).toFixed(1)}px 0 ${TINTA}`)
  .join(', ') + `, 0 10px 0 ${TINTA}`;
export const Subtitulo: React.FC<{f: number; texto: string; quien: string; color: string; f0: number; f1: number; y: number}> = (
  {f, texto, quien, color, f0, f1, y}) => {
  const palabras = texto.split(' ');
  const pesos = palabras.map((p) => p.length + 2);
  const tot = pesos.reduce((a, b) => a + b, 0);
  let acc = 0;
  const u = (f - f0) / Math.max(1, f1 - f0);
  return (
    <div style={{position: 'absolute', top: y, left: 50, right: 50, textAlign: 'center', ...fuente, fontWeight: 900,
      letterSpacing: '0.03em', wordSpacing: '0.08em', fontSize: 58, lineHeight: 1.25, color: '#fff', textShadow: CONTORNO}}>
      <span style={{display: 'inline-block', background: color, color: '#fff', textShadow: 'none', fontSize: 38,
        padding: '2px 18px', borderRadius: 12, border: `5px solid ${TINTA}`, marginBottom: 8}}>{quien.toUpperCase()}</span>
      <br />
      {palabras.map((p, k) => {
        const ini = acc / tot; acc += pesos[k];
        const on = u >= ini;
        return <span key={k} style={{opacity: on ? 1 : 0, color: on && u < acc / tot + 0.05 ? '#FFE14D' : '#fff'}}>{p} </span>;
      })}
    </div>
  );
};
