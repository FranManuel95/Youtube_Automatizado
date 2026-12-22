// Piezas de atrezo reutilizables para los episodios con mascotas (estilo «cartoon» de tinta gruesa).
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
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

export const Fondo: React.FC<{color: string; noche: number; suelo: number; escenarios?: {tipo: TipoEscenario; op: number}[]}> = (
  {color, noche, suelo, escenarios = []}) => {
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
      {escenarios.map((e, k) => <Escenario key={k} tipo={e.tipo} op={e.op} suelo={suelo} />)}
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

export type TipoEscenario = 'roma' | 'templo' | 'muralla' | 'pueblo' | 'campo';
// Silueta de contexto detrás de las mascotas (sombra del color de fondo, vale para cualquier turno). Base en y = suelo.
export const Escenario: React.FC<{tipo: TipoEscenario; op: number; suelo: number}> = ({tipo, op, suelo}) => {
  const f = useCurrentFrame();
  const c = '#00000026';
  let d: React.ReactNode = null;
  if (tipo === 'roma') d = (<g fill={c}>
    <rect x={300} y={-430} width={480} height={430} />
    <path d="M 340 -430 Q 540 -760 740 -430 Z" /><rect x={520} y={-800} width={40} height={90} /><circle cx={540} cy={-815} r={22} />
    {Array.from({length: 9}, (_, k) => <rect key={k} x={20 + k * 30} y={-260} width={16} height={260} />)}
    {Array.from({length: 9}, (_, k) => <rect key={`d${k}`} x={800 + k * 30} y={-260} width={16} height={260} />)}
    <rect x={0} y={-280} width={300} height={24} /><rect x={780} y={-280} width={300} height={24} /></g>);
  if (tipo === 'templo') d = (<g fill={c}>
    <path d="M 160 -560 L 540 -760 L 920 -560 Z" /><rect x={180} y={-560} width={720} height={40} />
    {Array.from({length: 8}, (_, k) => <rect key={k} x={200 + k * 92} y={-520} width={46} height={500} rx={8} />)}
    <rect x={150} y={-30} width={780} height={30} /></g>);
  if (tipo === 'muralla') d = (<g fill={c}>
    <rect x={0} y={-300} width={1080} height={300} />
    {Array.from({length: 22}, (_, k) => <rect key={k} x={k * 50} y={-340} width={30} height={42} />)}
    {[90, 540, 990].map((x) => <g key={x}><rect x={x - 80} y={-470} width={160} height={470} rx={70} />
      {[-60, -20, 20].map((dx) => <rect key={dx} x={x + dx} y={-510} width={32} height={44} />)}</g>)}
    <path d="M 500 0 L 500 -150 Q 540 -210 580 -150 L 580 0 Z" fill="#00000030" /></g>);
  if (tipo === 'pueblo') d = (<g fill={c}>
    {[[0, 330, 150], [140, 260, 130], [700, 300, 160], [860, 360, 140], [990, 280, 120]].map(([x, h, w], k) => (
      <path key={k} d={`M ${x} 0 L ${x} ${-h} L ${x + w / 2} ${-h - 90} L ${x + w} ${-h} L ${x + w} 0 Z`} />))}
    <rect x={500} y={-520} width={90} height={520} /><path d="M 490 -520 L 545 -720 L 600 -520 Z" />
    <rect x={430} y={-300} width={230} height={300} />
    {[[60, -230], [200, -170], [760, -200], [910, -250]].map(([x, y], k) => <rect key={`v${k}`} x={x} y={y} width={36} height={46} fill="#ffffff22" />)}</g>);
  if (tipo === 'campo') d = (<g fill={c}>
    <path d="M 0 0 L 0 -180 Q 270 -320 540 -200 Q 810 -80 1080 -240 L 1080 0 Z" />
    <circle cx={850} cy={-480 + Math.sin(f / 30) * 4} r={60} fill="#ffffff30" /></g>);
  return <svg width={1080} height={1920} style={{position: 'absolute', inset: 0, opacity: op}}><g transform={`translate(0 ${suelo + 6})`}>{d}</g></svg>;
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
// contorno + halo oscuro difuso: el subtítulo se lee sobre lluvia, niebla y fondos oscuros sin tapar el plano con una caja
const SOMBRA_FUERTE = `${CONTORNO}, 0 0 16px rgba(5,8,12,0.95), 0 0 30px rgba(5,8,12,0.8), 0 6px 40px rgba(5,8,12,0.7)`;
// palabras: [ini, fin] en segundos (opcional). Con ellas cada palabra aparece justo cuando se dice; sin ellas, el
// tiempo de la frase se reparte por longitud de palabra.
/** parte una frase en trozos: tras . … ? ! siempre y tras coma si ya hay cuerpo; lo que aún pase de `max` letras se reparte
 *  en partes iguales (sin palabras sueltas al final). Devuelve el número de trozo de cada palabra. */
const trocear = (ws: string[], max: number): number[] => {
  const partes: string[][] = [[]];
  ws.forEach((p, k) => {
    const u = partes[partes.length - 1]; u.push(p);
    if (k < ws.length - 1 && (/[.…?!]$/.test(p) || (/[,:;]$/.test(p) && u.join(' ').length > 16))) partes.push([]);
  });
  let n = -1;
  return partes.flatMap((u) => {
    const total = u.join(' ').length, cuantos = Math.ceil(total / max), base = n + 1; let largo = 0; n += cuantos;
    return u.map((p) => { const c = Math.min(cuantos - 1, Math.floor(((largo + p.length / 2) / total) * cuantos)); largo += p.length + 1; return base + c; });
  });
};
export const Subtitulo: React.FC<{f: number; texto: string; quien: string; color: string; f0: number; f1: number; y: number;
  palabras?: [number, number][]; sombra?: boolean; corte?: number}> = ({f, texto, quien, color, f0, f1, y, palabras, sombra, corte}) => {
  const ws = texto.split(' ');
  const pesos = ws.map((p) => p.length + 2);
  const tot = pesos.reduce((a, b) => a + b, 0);
  let acc = 0;
  const u = (f - f0) / Math.max(1, f1 - f0);
  const exacto = palabras && palabras.length === ws.length;
  // con `corte` solo se ve el trozo que se está diciendo (hace falta el tiempo de cada palabra)
  const trozo = corte && exacto ? trocear(ws, corte) : null;
  const actual = trozo ? trozo[palabras!.reduce((u, p, k) => (f >= p[0] * 30 - 2 ? k : u), 0)] : 0;
  return (
    <div style={{position: 'absolute', top: y, left: 50, right: 50, textAlign: 'center', ...fuente, fontWeight: 900,
      letterSpacing: '0.03em', wordSpacing: '0.08em', fontSize: trozo ? 66 : 58, lineHeight: 1.25, color: '#fff', textShadow: sombra ? SOMBRA_FUERTE : CONTORNO}}>
      {quien && <><span style={{display: 'inline-block', background: color, color: '#fff', textShadow: 'none', fontSize: 38,
        padding: '2px 18px', borderRadius: 12, border: `5px solid ${TINTA}`, marginBottom: 8}}>{quien.toUpperCase()}</span>
      <br /></>}
      {ws.map((p, k) => {
        if (trozo && trozo[k] !== actual) return null;
        let on: boolean, activa: boolean, a = 99;
        if (exacto) {
          const ini = palabras![k][0] * 30 - 2, fin = palabras![k][1] * 30;
          on = f >= ini; activa = on && f < Math.max(fin, ini + 5); a = f - ini;
        } else {
          const ini = acc / tot; acc += pesos[k];
          on = u >= ini; activa = on && u < acc / tot + 0.05;
        }
        const s = interpolate(a, [0, 3, 6], [0.6, 1.12, 1], cl);
        return <span key={k} style={{display: 'inline-block', opacity: on ? 1 : 0, transform: `scale(${s})`,
          color: activa ? '#FFE14D' : '#fff', marginRight: '0.28em'}}>{p}</span>;
      })}
    </div>
  );
};

// Efectos de cómic sobre la cabeza de una mascota. (x, cab) = centro de la cabeza en pantalla; esc = escala de la mascota.
export const Efecto: React.FC<{tipo: 'gota' | 'vena' | 'estrellas' | 'rayos' | 'signo'; f: number; en: number; x: number; cab: number;
  esc: number; texto?: string; color?: string}> = ({tipo, f, en, x, cab, esc, texto, color}) => {
  const a = f - en;
  const p = pop(f, en);
  const k = esc / 0.62; // tamaño relativo a la escala base
  if (tipo === 'gota') {
    const caida = (a % 40) / 40;
    return (
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(${x + 120 * k} ${cab - 110 * k + caida * 60 * k}) scale(${p * k})`} opacity={1 - Math.max(0, caida - 0.75) * 4}>
          <path d="M 0 -48 C 18 -18 30 0 30 16 C 30 34 16 46 0 46 C -16 46 -30 34 -30 16 C -30 0 -18 -18 0 -48 Z"
            fill={color ?? '#7FD8FF'} stroke={TINTA} strokeWidth={7} />
          <ellipse cx={-10} cy={12} rx={6} ry={10} fill="#fff" opacity={0.8} />
        </g>
      </svg>);
  }
  if (tipo === 'vena') {
    const late = 1 + 0.15 * Math.max(0, Math.sin(a * 0.6));
    return (
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(${x - 105 * k} ${cab - 150 * k}) scale(${p * late * k}) rotate(-15)`} fill="none" strokeLinecap="round">
          {[0, 90, 180, 270].map((r) => (
            <path key={r} d="M 10 -40 Q 8 -14 36 -10" transform={`rotate(${r})`} stroke={TINTA} strokeWidth={22} />))}
          {[0, 90, 180, 270].map((r) => (
            <path key={r} d="M 10 -40 Q 8 -14 36 -10" transform={`rotate(${r})`} stroke={color ?? ROJO} strokeWidth={11} />))}
        </g>
      </svg>);
  }
  if (tipo === 'estrellas') {
    return (
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {[0, 1, 2, 3].map((n) => {
          const ang = a * 0.18 + (n * Math.PI) / 2;
          const sx = x + Math.cos(ang) * 150 * k, sy = cab - 190 * k + Math.sin(ang) * 40 * k;
          const delante = Math.sin(ang) > 0;
          return (
            <g key={n} transform={`translate(${sx} ${sy}) scale(${p * k * (delante ? 1 : 0.75)}) rotate(${a * 6})`} opacity={delante ? 1 : 0.7}>
              <path d="M 0 -34 L 10 -10 L 34 -10 L 15 6 L 22 32 L 0 17 L -22 32 L -15 6 L -34 -10 L -10 -10 Z"
                fill={color ?? '#FFE14D'} stroke={TINTA} strokeWidth={6} strokeLinejoin="round" />
            </g>);
        })}
      </svg>);
  }
  if (tipo === 'rayos') {
    return (
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        {Array.from({length: 7}, (_, n) => {
          const ang = (-150 + n * 20) * Math.PI / 180;
          const r0 = 230 * k + 12 * Math.sin(a * 0.9 + n), r1 = r0 + 70 * k * p;
          return <line key={n} x1={x + Math.cos(ang) * r0} y1={cab + Math.sin(ang) * r0} x2={x + Math.cos(ang) * r1}
            y2={cab + Math.sin(ang) * r1} stroke={color ?? TINTA} strokeWidth={12} strokeLinecap="round" />;
        })}
      </svg>);
  }
  // signo: «?», «!», «!?»… flotando sobre la cabeza
  return (
    <div style={{position: 'absolute', left: x - 150, width: 300, top: cab - 330 * k + Math.sin(a / 5) * 8, textAlign: 'center',
      transform: `scale(${p}) rotate(${Math.sin(a / 7) * 8}deg)`, ...fuente, fontWeight: 900, fontSize: 130 * k,
      color: color ?? '#FFE14D', textShadow: CONTORNO}}>{texto ?? '?'}</div>
  );
};

// Imagen de archivo enmarcada que entra girando, con un zoom lento (Ken Burns) y el crédito en el pie.
export const Cuadro: React.FC<{src: string; credito: string; f: number; en: number; x: number; y: number; ancho: number; alto: number;
  rot?: number; marco?: 'oro' | 'papel'; titulo?: string}> = ({src, credito, f, en, x, y, ancho, alto, rot = -4, marco = 'oro', titulo}) => {
  const a = f - en;
  const s = interpolate(a, [0, 6, 11], [0.2, 1.08, 1], cl);
  const giro = interpolate(a, [0, 8], [rot - 25, rot], cl) + Math.sin(a / 20) * 1.2;
  const kb = 1 + a * 0.0012;
  const borde = marco === 'oro'
    ? {background: 'linear-gradient(135deg, #F6D365, #B8860B 45%, #FFE9A8 60%, #A0730B)', padding: 18}
    : {background: '#F4E9D0', padding: 12};
  return (
    <div style={{position: 'absolute', left: x - ancho / 2, top: y, width: ancho, transform: `scale(${s}) rotate(${giro}deg)`}}>
      {titulo && <div style={{...fuente, fontWeight: 900, fontSize: 44, textAlign: 'center', color: '#fff', textShadow: CONTORNO,
        marginBottom: 10}}>{titulo}</div>}
      <div style={{...borde, border: `7px solid ${TINTA}`, borderRadius: 10, boxShadow: `12px 12px 0 ${TINTA}`}}>
        <div style={{width: '100%', height: alto, overflow: 'hidden', border: `4px solid ${TINTA}`}}>
          <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%',
            transform: `scale(${kb})`, filter: marco === 'papel' ? 'sepia(0.25) contrast(1.05)' : 'none'}} />
        </div>
      </div>
      <div style={{...fuente, fontWeight: 800, fontSize: 21, color: '#fff', background: '#1B1530cc', borderRadius: 8,
        padding: '3px 10px', marginTop: 8, textAlign: 'center'}}>{credito}</div>
    </div>
  );
};
