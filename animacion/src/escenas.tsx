// Las 18 escenas del piloto. Cada escena recibe su fotograma local (f), su
// duración (dur) y m(palabra): fotograma local en el que el narrador dice esa palabra.
import React from 'react';
import {Easing} from 'remotion';
import {C, FUENTE_TITULO, FUENTE_TEXTO, TRAZO} from './estilo';
import {Pose} from './Tinto';
import {
  Barco,
  Carro,
  Cielo,
  Edificio,
  Mar,
  Nubes,
  OlaMelaza,
  Periodico,
  Persona,
  Rotulo,
  Suelo,
  Tanque,
  Tarjeta,
  TrenElevado,
  entre,
  rnd,
} from './piezas';

export type PropsEscena = {f: number; dur: number; m: (palabra: string, n?: number) => number};
export type Escena = {
  Dibujo: React.FC<PropsEscena>;
  tintoDesde?: (p: PropsEscena) => number; // fotograma local en que entra Tinto
  tinto: {modo: 'centro' | 'esquina' | 'izquierda' | 'oculto'; pose: Pose};
  camara?: {zoom: [number, number]; x?: [number, number]; y?: [number, number]; temblor?: (p: PropsEscena) => number};
};

const SUELO = 860;

// ---------- fondos compuestos ----------
const Calle: React.FC<{f: number; tarde?: number; luz?: boolean}> = ({f, tarde = 0, luz}) => (
  <>
    <Cielo color={tarde ? C.cieloTarde : C.cielo} />
    <Nubes f={f} />
    <Edificio x={-120} base={SUELO} w={340} h={520} semilla={1} luz={luz} />
    <Edificio x={240} base={SUELO} w={260} h={420} color={C.ladrilloOscuro} semilla={2} luz={luz} />
    <Edificio x={1380} base={SUELO} w={300} h={470} color={C.ladrilloOscuro} semilla={3} luz={luz} />
    <Edificio x={1700} base={SUELO} w={340} h={560} semilla={4} luz={luz} />
    <Suelo y={SUELO} />
  </>
);

const Estanteria: React.FC<{f: number}> = ({f}) => (
  <>
    <rect x={-400} y={-400} width={2720} height={1900} fill={C.papelOscuro} />
    {Array.from({length: 4}).map((_, fila) => (
      <g key={fila}>
        <rect x={-100} y={130 + fila * 210} width={2120} height={22} fill={C.melazaClara} stroke={C.tinta} strokeWidth={TRAZO} />
        {Array.from({length: 22}).map((__, i) => {
          const h = 120 + rnd(fila * 40 + i) * 50;
          const colores = [C.ladrillo, C.mar, C.mostaza, C.verde, C.tinto, C.piedra];
          return (
            <rect
              key={i}
              x={-60 + i * 96}
              y={130 + fila * 210 - h}
              width={78}
              height={h}
              rx={6}
              fill={colores[Math.floor(rnd(fila * 9 + i * 3) * colores.length)]}
              stroke={C.tinta}
              strokeWidth={4}
            />
          );
        })}
      </g>
    ))}
    <rect x={-400} y={900} width={2720} height={400} fill={C.melazaClara} stroke={C.tinta} strokeWidth={TRAZO} />
    <g transform={`translate(1500 ${560 + Math.sin(f / 30) * 6})`}>
      <path d="M0 0 L60 -120 L120 0 Z" fill={C.mostaza} stroke={C.tinta} strokeWidth={TRAZO} />
      <circle cx={60} cy={10} r={90} fill={C.mostaza} opacity={0.15} />
    </g>
  </>
);

const Carpeta: React.FC<{x: number; y: number; abre: number; titulo: string; escala?: number}> = ({x, y, abre, titulo, escala = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${escala})`}>
    <rect x={-300} y={-200} width={600} height={400} rx={14} fill={C.mostaza} stroke={C.tinta} strokeWidth={TRAZO} />
    <rect x={-300} y={-232} width={200} height={44} rx={10} fill={C.mostaza} stroke={C.tinta} strokeWidth={TRAZO} />
    <g transform={`translate(0 -200) scale(1 ${Math.max(0.001, 1 - abre * 1.6)}) translate(0 200)`}>
      <rect x={-300} y={-200} width={600} height={400} rx={14} fill="#EBC067" stroke={C.tinta} strokeWidth={TRAZO} />
      <text x={0} y={-60} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontSize={34} fill={C.tintaSuave}>
        EXPEDIENTE
      </text>
      <text x={0} y={20} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={60} fill={C.tinta}>
        {titulo}
      </text>
      <rect x={-130} y={70} width={260} height={70} rx={8} fill="none" stroke={C.rojo} strokeWidth={6} transform="rotate(-6)" />
      <text x={0} y={120} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={40} fill={C.rojo} transform="rotate(-6)">
        PEGAJOSO
      </text>
    </g>
  </g>
);

const Titulo: React.FC<{f: number; inicio: number; lineas: string[]; y?: number}> = ({f, inicio, lineas, y = 220}) => {
  const a = entre(f, inicio, inicio + 18, 0, 1, Easing.out(Easing.back(1.4)));
  if (a <= 0) return null;
  return (
    <g transform={`translate(960 ${y}) scale(${a})`}>
      {lineas.map((l, i) => (
        <g key={i}>
          <text x={6} y={i * 104 + 6} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={96} fill={C.tinta} opacity={0.3}>
            {l}
          </text>
          <text x={0} y={i * 104} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={96} fill={i === 1 ? C.melaza : C.tinta} stroke={C.papel} strokeWidth={3} paintOrder="stroke">
            {l}
          </text>
        </g>
      ))}
    </g>
  );
};

const transeuntes = (f: number, n: number, avance = 1) =>
  Array.from({length: n}).map((_, i) => {
    const dir = i % 2 ? 1 : -1;
    const x = (((i * 260 + f * 2.2 * avance * dir) % 2200) + 2200) % 2200 - 140;
    return <Persona key={i} x={x} y={SUELO + 60 + (i % 3) * 24} f={f + i * 9} dir={dir} nino={i % 4 === 1} color={[C.tintaSuave, C.mar, C.verde, C.ladrilloOscuro][i % 4]} />;
  });

// ---------- escenas ----------
export const ESCENAS: Record<number, Escena> = {
  1: {
    tinto: {modo: 'centro', pose: 'saludo'},
    tintoDesde: ({m}) => m('Hola') - 6,
    camara: {zoom: [1.0, 1.06]},
    Dibujo: ({f, m}) => {
      const ola = entre(f, 0, 110);
      const abre = entre(f, m('carpeta') + 10, m('carpeta') + 40);
      return (
        <>
          <Estanteria f={f} />
          {f < m('Hola') + 10 && (
            <g opacity={1 - entre(f, m('Hola') - 10, m('Hola') + 10)}>
              <Cielo />
              <Suelo y={SUELO} />
              <Persona x={1100} y={SUELO + 40} f={f} anda={false} escala={1.4} brazos={f > 70 ? 'arriba' : 'normal'} />
              <OlaMelaza f={f} avance={ola * 0.32} altura={360} suelo={SUELO + 10} />
            </g>
          )}
          {f > m('Hola') && <Carpeta x={1420} y={560} abre={abre} titulo="BOSTON, 1919" escala={0.8} />}
          <Titulo f={f} inicio={m('ola', 3)} lineas={['LA OLA DE MELAZA', 'QUE ARRASÓ', 'BOSTON']} y={250} />
        </>
      );
    },
  },
  2: {
    tinto: {modo: 'esquina', pose: 'explica'},
    camara: {zoom: [1.05, 1.0], x: [-20, 20]},
    Dibujo: ({f, m}) => (
      <>
        <Calle f={f} />
        <Mar y={760} f={f} />
        <rect x={500} y={740} width={880} height={130} fill={C.piedra} stroke={C.tinta} strokeWidth={TRAZO} />
        <Barco x={980} y={720} f={f} escala={0.8} />
        <Suelo y={SUELO} />
        <Carro x={((f * 3) % 2600) - 300} y={SUELO + 70} f={f} />
        {transeuntes(f, 7)}
        <Rotulo f={f} texto="Boston, 15 de enero de 1919" sub="North End, junto al puerto" />
        <g transform={`translate(1600 ${220 - entre(f, m('templado') - 10, m('templado') + 10) * 40})`} opacity={entre(f, m('templado') - 10, m('templado') + 10)}>
          <circle r={70} fill={C.mostaza} stroke={C.tinta} strokeWidth={TRAZO} />
          {Array.from({length: 10}).map((_, i) => (
            <line key={i} x1={0} y1={-90} x2={0} y2={-120} stroke={C.mostaza} strokeWidth={8} strokeLinecap="round" transform={`rotate(${i * 36 + f})`} />
          ))}
        </g>
      </>
    ),
  },
  3: {
    tinto: {modo: 'esquina', pose: 'asombro'},
    camara: {zoom: [1.0, 1.08], y: [40, 0]},
    Dibujo: ({f, m}) => {
      const crece = entre(f, 0, 40, 0, 1, Easing.out(Easing.back(1.2)));
      const piscinas = entre(f, m('olímpicas') - 30, m('olímpicas'));
      return (
        <>
          <Cielo />
          <Nubes f={f} />
          <Edificio x={1180} base={SUELO} w={230} h={520} pisos={5} semilla={5} />
          <Suelo y={SUELO} />
          <g transform={`translate(0 ${(1 - crece) * 600})`}>
            <Tanque x={620} base={SUELO} w={460} h={520} corte={f > m('dentro')} nivel={entre(f, m('dentro'), m('dentro') + 40)} />
          </g>
          {/* cota */}
          <g opacity={entre(f, m('quince') - 6, m('quince') + 6)}>
            <line x1={560} y1={SUELO} x2={560} y2={SUELO - 520} stroke={C.rojo} strokeWidth={6} />
            <line x1={540} y1={SUELO - 520} x2={580} y2={SUELO - 520} stroke={C.rojo} strokeWidth={6} />
            <line x1={540} y1={SUELO} x2={580} y2={SUELO} stroke={C.rojo} strokeWidth={6} />
            <text x={530} y={SUELO - 250} textAnchor="end" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={64} fill={C.rojo}>
              ~15 m
            </text>
          </g>
          <Tarjeta x={1300} y={120} f={f} inicio={m('ocho')} grande="8,7 M litros" texto="de melaza en el tanque" color={C.melaza} ancho={560} />
          <g opacity={piscinas}>
            {[0, 1, 2].map((i) => (
              <g key={i} transform={`translate(${1360 + i * 180} ${440 + (1 - piscinas) * 60})`}>
                <rect x={0} y={0} width={150} height={70} rx={6} fill={C.melaza} stroke={C.tinta} strokeWidth={4} />
                <line x1={10} y1={24} x2={140} y2={24} stroke={C.melazaBrillo} strokeWidth={3} />
                <line x1={10} y1={46} x2={140} y2={46} stroke={C.melazaBrillo} strokeWidth={3} />
              </g>
            ))}
            <text x={1620} y={580} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontSize={34} fill={C.tinta}>
              más de 3 piscinas olímpicas
            </text>
          </g>
          <Rotulo f={f} texto="Commercial Street" sub="un tanque de acero gigantesco" />
        </>
      );
    },
  },
  4: {
    tinto: {modo: 'esquina', pose: 'explica'},
    camara: {zoom: [1.0, 1.04]},
    Dibujo: ({f, m}) => {
      const pasos = [
        {t: m('melaza'), txt: 'Melaza', color: C.melaza, icono: 'barril'},
        {t: m('alcohol'), txt: 'Alcohol industrial', color: C.mar, icono: 'botella'},
        {t: m('munición'), txt: 'Munición', color: C.ladrillo, icono: 'bala'},
      ];
      return (
        <>
          <rect x={-400} y={-400} width={2720} height={1900} fill={C.papel} />
          <Rotulo f={f} texto="¿Para qué tanta melaza?" />
          {pasos.map((p, i) => {
            const a = entre(f, p.t - 8, p.t + 10, 0, 1, Easing.out(Easing.back(1.6)));
            const cx = 400 + i * 560;
            return (
              <g key={i}>
                {i > 0 && (
                  <path d={`M${cx - 400} 540 L${cx - 160} 540`} stroke={C.tinta} strokeWidth={10} strokeLinecap="round" strokeDasharray="300" strokeDashoffset={300 * (1 - a)} markerEnd="" />
                )}
                <g transform={`translate(${cx} 540) scale(${a})`}>
                  <circle r={150} fill={C.blanco} stroke={C.tinta} strokeWidth={TRAZO} />
                  {p.icono === 'barril' && (
                    <g>
                      <rect x={-60} y={-80} width={120} height={160} rx={30} fill={p.color} stroke={C.tinta} strokeWidth={TRAZO} />
                      <line x1={-60} y1={-30} x2={60} y2={-30} stroke={C.tinta} strokeWidth={5} />
                      <line x1={-60} y1={30} x2={60} y2={30} stroke={C.tinta} strokeWidth={5} />
                    </g>
                  )}
                  {p.icono === 'botella' && (
                    <g>
                      <rect x={-45} y={-40} width={90} height={120} rx={14} fill={p.color} stroke={C.tinta} strokeWidth={TRAZO} />
                      <rect x={-16} y={-90} width={32} height={55} fill={p.color} stroke={C.tinta} strokeWidth={TRAZO} />
                      <rect x={-30} y={0} width={60} height={40} fill={C.blanco} stroke={C.tinta} strokeWidth={3} />
                    </g>
                  )}
                  {p.icono === 'bala' && (
                    <g>
                      <path d="M-30 80 L-30 -20 Q0 -100 30 -20 L30 80 Z" fill={C.mostaza} stroke={C.tinta} strokeWidth={TRAZO} />
                      <rect x={-36} y={40} width={72} height={40} fill={p.color} stroke={C.tinta} strokeWidth={TRAZO} />
                    </g>
                  )}
                  <text y={220} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={800} fontSize={46} fill={C.tinta}>
                    {p.txt}
                  </text>
                </g>
              </g>
            );
          })}
          <g opacity={entre(f, m('galletas') - 6, m('galletas') + 6) * (1 - entre(f, m('fermentada') - 10, m('fermentada')))}>
            <circle cx={960} cy={300} r={90} fill={C.mostaza} stroke={C.tinta} strokeWidth={TRAZO} />
            {[0, 1, 2, 3].map((i) => (
              <circle key={i} cx={930 + (i % 2) * 60} cy={270 + Math.floor(i / 2) * 60} r={10} fill={C.melaza} />
            ))}
            <line x1={860} y1={200} x2={1060} y2={400} stroke={C.rojo} strokeWidth={16} strokeLinecap="round" />
          </g>
        </>
      );
    },
  },
  5: {
    tinto: {modo: 'esquina', pose: 'explica'},
    camara: {zoom: [1.0, 1.05]},
    Dibujo: ({f, m}) => {
      const cal = entre(f, 0, 20);
      return (
        <>
          <rect x={-400} y={-400} width={2720} height={1900} fill={C.papelOscuro} />
          <g transform={`translate(420 480) scale(${cal}) rotate(-5)`}>
            <rect x={-220} y={-240} width={440} height={480} rx={18} fill={C.blanco} stroke={C.tinta} strokeWidth={TRAZO} />
            <rect x={-220} y={-240} width={440} height={110} rx={18} fill={C.rojo} stroke={C.tinta} strokeWidth={TRAZO} />
            <text y={-165} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={56} fill={C.blanco}>
              CONSTRUIDO
            </text>
            <text y={60} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={150} fill={C.tinta}>
              1915
            </text>
            <text y={160} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontSize={36} fill={C.tintaSuave}>
              con muchas prisas
            </text>
          </g>
          {f > m('probó') - 4 && (
            <g transform={`translate(420 760) rotate(-8) scale(${entre(f, m('probó') - 4, m('probó') + 8, 2, 1)})`} opacity={entre(f, m('probó') - 4, m('probó') + 4)}>
              <rect x={-250} y={-50} width={500} height={100} rx={10} fill="none" stroke={C.rojo} strokeWidth={8} />
              <text y={22} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={56} fill={C.rojo}>
                SIN PROBAR
              </text>
            </g>
          )}
          <Periodico x={1300} y={480} f={f} inicio={m('Seca') - 6} cabecera="THE DAILY ARCHIVE" fecha="16 de enero de 1919" titular={['APROBADA', 'LA LEY SECA']} giro={5} />
          <Tarjeta x={560} y={30} f={f} inicio={m('siguiente')} grande="Al día siguiente" texto="se ratificó la prohibición" color={C.mar} ancho={640} />
        </>
      );
    },
  },
  6: {
    tinto: {modo: 'esquina', pose: 'reposo'},
    camara: {zoom: [1.05, 1.15], x: [0, -80]},
    Dibujo: ({f, m}) => {
      const pinta = entre(f, m('pintar'), m('pintar') + 50);
      return (
        <>
          <Cielo />
          <Nubes f={f} />
          <Suelo y={SUELO} />
          <Tanque x={700} base={SUELO} w={460} h={520} goteo={f} color={pinta > 0 ? C.melazaClara : C.acero} />
          {/* pintura cubriendo */}
          {pinta > 0 && pinta < 1 && <rect x={700} y={SUELO - 520} width={460} height={520 * (1 - pinta)} fill={C.acero} stroke={C.tinta} strokeWidth={3} />}
          {pinta > 0 && pinta < 1 && (
            <g transform={`translate(${720 + ((f * 18) % 420)} ${SUELO - 520 * (1 - pinta)})`}>
              <rect x={-14} y={-60} width={28} height={70} rx={6} fill={C.melazaClara} stroke={C.tinta} strokeWidth={4} />
              <rect x={-6} y={-130} width={12} height={70} fill={C.mostaza} stroke={C.tinta} strokeWidth={3} />
            </g>
          )}
          {/* vecinos con cubos */}
          <g opacity={entre(f, m('cubos') - 20, m('cubos'))}>
            <Persona x={1260} y={SUELO + 60} f={f} anda={false} />
            <rect x={1290} y={SUELO + 10} width={44} height={44} rx={4} fill={C.acero} stroke={C.tinta} strokeWidth={4} />
            <Persona x={560} y={SUELO + 70} f={f} anda={false} nino dir={-1} />
          </g>
          <g opacity={entre(f, m('resuelto') - 4, m('resuelto') + 4)} transform="translate(1500 300) rotate(8)">
            <rect x={-200} y={-60} width={400} height={120} rx={14} fill={C.blanco} stroke={C.tinta} strokeWidth={TRAZO} />
            <text y={20} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={52} fill={C.verde}>
              ¿«RESUELTO»?
            </text>
          </g>
          <Rotulo f={f} texto="El tanque goteaba" />
        </>
      );
    },
  },
  7: {
    tinto: {modo: 'esquina', pose: 'asombro'},
    camara: {zoom: [1.0, 1.12], temblor: ({f, m}) => entre(f, m('remaches') - 10, m('remaches')) * 10 + entre(f, m('abre') - 6, m('abre')) * 18},
    Dibujo: ({f, m}) => {
      const t0 = m('remaches');
      return (
        <>
          <Cielo />
          <Suelo y={SUELO} />
          <Tanque x={720} base={SUELO} w={460} h={520} color={C.melazaClara} remaches={entre(f, t0, m('abre') + 10)} grieta={entre(f, m('tiembla') - 10, m('abre'))} />
          <g transform="translate(240 260)" opacity={entre(f, m('ametralladora') - 10, m('ametralladora'))}>
            {['¡RA', 'TA', 'TA', 'TA!'].map((t, i) => (
              <text key={i} x={i * 110} y={Math.sin(f / 2 + i) * 14} fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={70} fill={C.rojo} stroke={C.tinta} strokeWidth={3} paintOrder="stroke">
                {t}
              </text>
            ))}
          </g>
          <g transform="translate(1500 220)" opacity={entre(f, 0, 12)}>
            <circle r={110} fill={C.blanco} stroke={C.tinta} strokeWidth={TRAZO} />
            <line x1={0} y1={0} x2={0} y2={-80} stroke={C.tinta} strokeWidth={8} strokeLinecap="round" />
            <line x1={0} y1={0} x2={-50} y2={34} stroke={C.tinta} strokeWidth={8} strokeLinecap="round" />
            <text y={170} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={800} fontSize={44} fill={C.tinta}>
              12:30
            </text>
          </g>
        </>
      );
    },
  },
  8: {
    tinto: {modo: 'oculto', pose: 'asombro'},
    camara: {zoom: [1.15, 1.0], temblor: ({f}) => 6 * (1 - entre(f, 0, 80))},
    Dibujo: ({f, m, dur}) => {
      const av = entre(f, 0, dur * 0.85, 0, 0.9, Easing.out(Easing.quad));
      return (
        <>
          <Calle f={f} />
          <Persona x={1500 - entre(f, 0, dur) * 300} y={SUELO + 70} f={f * 2} dir={-1} />
          <Persona x={1700 - entre(f, 0, dur) * 340} y={SUELO + 90} f={f * 2 + 5} dir={-1} nino />
          <OlaMelaza f={f} avance={av} altura={entre(f, 0, 40) * 520} suelo={SUELO + 120} origen={-300} />
          <Tarjeta x={1300} y={110} f={f} inicio={m('cuatro')} grande="4 a 12 m" texto="altura estimada de la ola" color={C.melaza} />
          <Tarjeta x={1300} y={330} f={f} inicio={m('cuarenta')} grande="40-55 km/h" texto="velocidad estimada" color={C.rojo} />
        </>
      );
    },
  },
  9: {
    tinto: {modo: 'oculto', pose: 'triste'},
    camara: {zoom: [1.0, 1.08], x: [40, -40]},
    Dibujo: ({f, m}) => {
      const dobla = entre(f, m('dobla') - 6, m('dobla') + 30);
      return (
        <>
          <Cielo color={C.cieloTarde} />
          <Edificio x={1300} base={SUELO} w={300} h={420} semilla={7} />
          <g transform={`rotate(${entre(f, m('arranca') - 4, m('arranca') + 30) * 16} 400 ${SUELO})`}>
            <Edificio x={200} base={SUELO} w={300} h={440} color={C.ladrilloOscuro} semilla={8} />
          </g>
          <TrenElevado y={360} doblado={dobla} />
          <Suelo y={SUELO} />
          <rect x={-400} y={SUELO - 60} width={2720} height={400} fill={C.melaza} stroke={C.tinta} strokeWidth={TRAZO} />
          <g transform={`translate(${900 + entre(f, m('carros') - 10, m('carros') + 60) * 400} ${SUELO - 40}) rotate(${entre(f, m('carros'), m('carros') + 60) * 40})`}>
            <Carro x={0} y={0} f={0} anda={false} escala={0.8} />
          </g>
          {/* placas de acero volando */}
          {[0, 1, 2].map((i) => {
            const t = entre(f, m('cuchillas') - 20 + i * 6, m('cuchillas') + 30 + i * 6);
            return t > 0 && t < 1 ? (
              <rect key={i} x={200 + t * 1600} y={300 + i * 140 - Math.sin(t * Math.PI) * 200} width={160} height={30} fill={C.acero} stroke={C.tinta} strokeWidth={4} transform={`rotate(${t * 720} ${280 + t * 1600} ${315 + i * 140})`} />
            ) : null;
          })}
        </>
      );
    },
  },
  10: {
    tinto: {modo: 'esquina', pose: 'triste'},
    camara: {zoom: [1.0, 1.03]},
    Dibujo: ({f, m}) => (
      <>
        <rect x={-400} y={-400} width={2720} height={1900} fill={C.tinta} />
        <g opacity={entre(f, 0, 30)}>
          {Array.from({length: 21}).map((_, i) => (
            <g key={i} transform={`translate(${470 + (i % 7) * 165} ${300 + Math.floor(i / 7) * 150})`} opacity={entre(f, m('veintiuna') - 10 + i * 2, m('veintiuna') + i * 2)}>
              <path d="M0 -40 C -22 -10, -22 20, 0 40 C 22 20, 22 -10, 0 -40 Z" fill={C.papel} opacity={0.9} />
            </g>
          ))}
        </g>
        <text x={960} y={820} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={90} fill={C.papel} opacity={entre(f, m('veintiuna'), m('veintiuna') + 14)}>
          21 fallecidos
        </text>
        <text x={960} y={910} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontSize={48} fill={C.mostaza} opacity={entre(f, m('ciento'), m('ciento') + 14)}>
          unas 150 personas heridas
        </text>
      </>
    ),
  },
  11: {
    tinto: {modo: 'esquina', pose: 'triste'},
    camara: {zoom: [1.05, 1.12]},
    Dibujo: ({f, m}) => {
      const hunde = entre(f, m('hunden') - 20, m('hunden') + 40) * 40;
      return (
        <>
          <Cielo color={C.cieloTarde} />
          <Edificio x={1400} base={SUELO - 60} w={340} h={400} semilla={9} />
          <Barco x={300} y={640} f={f} escala={0.9} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(0 ${hunde * (i % 2 ? 1 : 0.6)})`}>
              <Persona x={520 + i * 220} y={SUELO + 40} f={f + i * 10} anda escala={1.1} color={[C.mar, C.tinto, C.ladrillo, C.mar, C.verde][i]} brazos={i % 2 ? 'arriba' : 'normal'} />
            </g>
          ))}
          <rect x={-400} y={SUELO - 70} width={2720} height={500} fill={C.melaza} stroke={C.tinta} strokeWidth={TRAZO} />
          {Array.from({length: 10}).map((_, i) => (
            <ellipse key={i} cx={100 + i * 190} cy={SUELO - 60 + Math.sin(f / 9 + i) * 4} rx={60} ry={10} fill={C.melazaBrillo} opacity={0.5} />
          ))}
          <Tarjeta x={1260} y={110} f={f} inicio={m('pegamento') - 10} grande="Como pegamento" texto="cuanto más te mueves, más te hundes" color={C.melaza} ancho={620} />
        </>
      );
    },
  },
  12: {
    tinto: {modo: 'izquierda', pose: 'explica'},
    camara: {zoom: [1.0, 1.04]},
    Dibujo: ({f, m}) => {
      const temp = entre(f, m('frío') - 10, m('frío') + 60);
      const barras = entre(f, m('tres') - 10, m('tres') + 20);
      const solido = entre(f, m('sólida') - 20, m('sólida') + 30);
      return (
        <>
          <rect x={-400} y={-400} width={2720} height={1900} fill={C.papel} />
          {/* cuaderno de laboratorio */}
          {Array.from({length: 18}).map((_, i) => (
            <line key={i} x1={-400} y1={60 + i * 60} x2={2320} y2={60 + i * 60} stroke={C.mar} strokeWidth={2} opacity={0.25} />
          ))}
          <Tarjeta x={620} y={90} f={f} inicio={m('dos')} grande="2016" texto="experimentos en Harvard" color={C.mar} />
          {/* termómetro */}
          <g transform="translate(820 560)">
            <rect x={-30} y={-220} width={60} height={380} rx={30} fill={C.blanco} stroke={C.tinta} strokeWidth={TRAZO} />
            <circle cx={0} cy={180} r={55} fill={C.rojo} stroke={C.tinta} strokeWidth={TRAZO} />
            <rect x={-14} y={-200 + 300 * (0.4 + temp * 0.5)} width={28} height={340 - 300 * (0.4 + temp * 0.5)} fill={C.rojo} />
            <text x={60} y={-140} fontFamily={FUENTE_TITULO} fontWeight={800} fontSize={44} fill={C.tinta}>
              10 °C
            </text>
            <text x={60} y={110} fontFamily={FUENTE_TITULO} fontWeight={800} fontSize={44} fill={C.mar}>
              0 °C
            </text>
          </g>
          {/* barras de espesor */}
          <g transform="translate(1200 820)">
            <rect x={0} y={-140 * barras} width={150} height={140 * barras} fill={C.melazaBrillo} stroke={C.tinta} strokeWidth={TRAZO} />
            <rect x={220} y={-420 * barras} width={150} height={420 * barras} fill={C.melaza} stroke={C.tinta} strokeWidth={TRAZO} />
            <text x={75} y={50} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={800} fontSize={38} fill={C.tinta}>
              10 °C
            </text>
            <text x={295} y={50} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={800} fontSize={38} fill={C.tinta}>
              0 °C
            </text>
            <text x={420} y={-300} fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={110} fill={C.melaza} opacity={barras}>
              ×3
            </text>
            <text x={185} y={110} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontSize={34} fill={C.tintaSuave}>
              espesor (viscosidad)
            </text>
          </g>
          {/* río que se solidifica */}
          <g opacity={entre(f, m('río') - 10, m('río'))} transform="translate(0 0)">
            <path
              d={`M1150 170 Q1400 ${200 + Math.sin(f / (6 + solido * 60)) * 20 * (1 - solido)} 1840 170`}
              stroke={C.melaza}
              strokeWidth={40 + solido * 20}
              fill="none"
              strokeLinecap="round"
            />
            <text x={1500} y={260} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontSize={32} fill={C.tinta}>
              {solido > 0.5 ? 'casi sólida' : 'corre como un río'}
            </text>
          </g>
        </>
      );
    },
  },
  13: {
    tinto: {modo: 'esquina', pose: 'reposo'},
    camara: {zoom: [1.0, 1.06], x: [0, -60]},
    Dibujo: ({f, m}) => {
      const limpio = entre(f, 0, m('meses'));
      return (
        <>
          <Cielo />
          <Edificio x={1300} base={SUELO} w={320} h={460} semilla={11} />
          <Mar y={700} f={f} color={limpio > 0 ? C.melazaClara : C.mar} />
          <Barco x={380} y={680} f={f} escala={1} />
          {/* manguera */}
          <path d={`M460 600 Q 800 ${360 + Math.sin(f / 4) * 10} 1180 ${780 + Math.sin(f / 5) * 8}`} stroke={C.blanco} strokeWidth={22} fill="none" strokeLinecap="round" opacity={0.85} />
          <Suelo y={SUELO} />
          <rect x={900} y={SUELO - 30} width={900 * (1 - limpio * 0.8)} height={60} fill={C.melaza} stroke={C.tinta} strokeWidth={4} />
          <Persona x={1500} y={SUELO + 70} f={f} anda={false} />
          <Tarjeta x={1260} y={110} f={f} inicio={m('semanas')} grande="Semanas" texto="de limpieza con agua de mar y arena" color={C.mar} ancho={620} />
          <g opacity={entre(f, m('oliendo') - 10, m('oliendo') + 6)}>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${600 + i * 70} 520 q-20 -40 0 -80 q20 -40 0 -80`} stroke={C.melazaClara} strokeWidth={8} fill="none" opacity={0.6} transform={`translate(0 ${-((f + i * 20) % 60)})`} />
            ))}
          </g>
        </>
      );
    },
  },
  14: {
    tinto: {modo: 'esquina', pose: 'reposo'},
    camara: {zoom: [1.0, 1.07]},
    Dibujo: ({f, m}) => (
      <>
        <rect x={-400} y={-400} width={2720} height={1900} fill={C.papelOscuro} />
        <Periodico x={880} y={520} f={f} inicio={8} cabecera="THE DAILY ARCHIVE" fecha="enero de 1919" titular={['¿UNA BOMBA', 'ANARQUISTA?']} />
        <g transform={`translate(1500 300) scale(${entre(f, m('bomba') - 6, m('bomba') + 10, 0, 1, Easing.out(Easing.back(2)))})`}>
          <circle r={90} fill={C.tinta} />
          <path d="M40 -70 Q80 -130 120 -110" stroke={C.melazaClara} strokeWidth={8} fill="none" />
          <circle cx={122} cy={-112} r={14 + Math.sin(f) * 4} fill={C.mostaza} />
          <text y={200} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={64} fill={C.rojo}>
            ?
          </text>
        </g>
      </>
    ),
  },
  15: {
    tinto: {modo: 'esquina', pose: 'explica'},
    camara: {zoom: [1.0, 1.05]},
    Dibujo: ({f, m}) => {
      const mazo = entre(f, m('clara') - 8, m('clara'), 0, 1, Easing.in(Easing.quad));
      return (
        <>
          <rect x={-400} y={-400} width={2720} height={1900} fill={C.papel} />
          {/* tribunal */}
          <path d="M260 420 L760 260 L1260 420 Z" fill={C.piedra} stroke={C.tinta} strokeWidth={TRAZO} />
          {Array.from({length: 6}).map((_, i) => (
            <rect key={i} x={320 + i * 165} y={440} width={60} height={360} fill={C.blanco} stroke={C.tinta} strokeWidth={TRAZO} />
          ))}
          <rect x={240} y={800} width={1040} height={60} fill={C.piedra} stroke={C.tinta} strokeWidth={TRAZO} />
          <Tarjeta x={1340} y={90} f={f} inicio={m('ciento')} grande="119" texto="demandantes" color={C.mar} ancho={460} />
          <Tarjeta x={1340} y={310} f={f} inicio={m('cinco')} grande="+5 años" texto="de juicio" color={C.mostaza} ancho={460} />
          <Tarjeta x={1340} y={530} f={f} inicio={m('millón')} grande="~1 M$" texto="pagados por la empresa" color={C.verde} ancho={460} />
          <g opacity={entre(f, m('bomba') - 6, m('bomba') + 6)} transform="translate(760 620) rotate(-6)">
            <rect x={-300} y={-60} width={600} height={120} rx={12} fill={C.blanco} stroke={C.rojo} strokeWidth={8} />
            <text y={22} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={56} fill={C.rojo}>
              NO HUBO BOMBA
            </text>
          </g>
          <g transform={`translate(760 330) rotate(${-40 + mazo * 40} 60 0)`}>
            <rect x={-10} y={-30} width={150} height={60} rx={10} fill={C.melazaClara} stroke={C.tinta} strokeWidth={TRAZO} />
            <rect x={60} y={20} width={20} height={150} fill={C.melazaClara} stroke={C.tinta} strokeWidth={4} />
          </g>
        </>
      );
    },
  },
  16: {
    tinto: {modo: 'esquina', pose: 'saludo'},
    camara: {zoom: [1.0, 1.06]},
    Dibujo: ({f, m}) => {
      const sello = entre(f, m('firmaran') - 6, m('firmaran') + 6, 0, 1, Easing.out(Easing.back(2)));
      return (
        <>
          <rect x={-400} y={-400} width={2720} height={1900} fill="#2F5E86" />
          {Array.from({length: 40}).map((_, i) => (
            <line key={i} x1={-400 + i * 70} y1={-400} x2={-400 + i * 70} y2={1500} stroke={C.blanco} strokeWidth={1.5} opacity={0.15} />
          ))}
          {Array.from({length: 24}).map((_, i) => (
            <line key={i} x1={-400} y1={i * 60} x2={2320} y2={i * 60} stroke={C.blanco} strokeWidth={1.5} opacity={0.15} />
          ))}
          <g stroke={C.blanco} strokeWidth={4} fill="none" opacity={entre(f, 0, 40)}>
            <rect x={560} y={260} width={480} height={540} strokeDasharray="2000" strokeDashoffset={2000 * (1 - entre(f, 0, 60))} />
            <line x1={560} y1={380} x2={1040} y2={380} />
            <line x1={560} y1={500} x2={1040} y2={500} />
            <line x1={560} y1={620} x2={1040} y2={620} />
            <line x1={500} y1={260} x2={500} y2={800} />
            <text x={470} y={540} fill={C.blanco} stroke="none" fontFamily={FUENTE_TEXTO} fontSize={30} transform="rotate(-90 470 540)">
              cálculos de carga
            </text>
          </g>
          <g transform={`translate(1350 560) scale(${sello}) rotate(-10)`} opacity={sello}>
            <circle r={150} fill="none" stroke={C.rojo} strokeWidth={12} />
            <circle r={120} fill="none" stroke={C.rojo} strokeWidth={4} />
            <text y={-20} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={40} fill={C.rojo}>
              REVISADO
            </text>
            <text y={34} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={800} fontSize={30} fill={C.rojo}>
              INGENIERO
            </text>
          </g>
          <Rotulo f={f} texto="El legado" sub="normas más estrictas en Massachusetts" />
        </>
      );
    },
  },
  17: {
    tinto: {modo: 'esquina', pose: 'reposo'},
    camara: {zoom: [1.08, 1.0]},
    Dibujo: ({f, m}) => (
      <>
        <Cielo />
        <Nubes f={f} />
        <Mar y={720} f={f} />
        <rect x={-400} y={780} width={2720} height={400} fill={C.verde} stroke={C.tinta} strokeWidth={TRAZO} />
        {/* columpios */}
        <g transform="translate(700 780)">
          <line x1={-120} y1={0} x2={-60} y2={-200} stroke={C.ladrillo} strokeWidth={12} />
          <line x1={120} y1={0} x2={60} y2={-200} stroke={C.ladrillo} strokeWidth={12} />
          <line x1={-70} y1={-200} x2={70} y2={-200} stroke={C.ladrillo} strokeWidth={12} />
          <g transform={`rotate(${Math.sin(f / 14) * 20} 0 -200)`}>
            <line x1={-20} y1={-200} x2={-20} y2={-60} stroke={C.tinta} strokeWidth={4} />
            <line x1={20} y1={-200} x2={20} y2={-60} stroke={C.tinta} strokeWidth={4} />
            <rect x={-30} y={-62} width={60} height={12} fill={C.mostaza} stroke={C.tinta} strokeWidth={3} />
          </g>
        </g>
        <Persona x={1000} y={900} f={f} nino />
        <Persona x={1150} y={920} f={f + 8} nino dir={-1} />
        <g transform={`translate(1450 640) scale(${entre(f, m('placa') - 8, m('placa') + 8, 0, 1, Easing.out(Easing.back(1.5)))})`}>
          <rect x={-200} y={-80} width={400} height={160} rx={12} fill={C.mostaza} stroke={C.tinta} strokeWidth={TRAZO} />
          <text y={-10} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontWeight={700} fontSize={30} fill={C.tinta}>
            GREAT MOLASSES FLOOD
          </text>
          <text y={40} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontSize={26} fill={C.tinta}>
            15 de enero de 1919
          </text>
        </g>
        <Rotulo f={f} texto="Hoy" sub="un parque junto al puerto" />
      </>
    ),
  },
  18: {
    tinto: {modo: 'centro', pose: 'saludo'},
    camara: {zoom: [1.06, 1.0]},
    Dibujo: ({f, m, dur}) => (
      <>
        <Estanteria f={f} />
        <Carpeta x={1420} y={560} abre={1 - entre(f, m('archivo') - 10, m('archivo') + 20)} titulo="BOSTON, 1919" escala={0.8} />
        <g opacity={entre(f, dur - 90, dur - 60)}>
          <rect x={460} y={110} width={1000} height={180} rx={20} fill={C.papel} stroke={C.tinta} strokeWidth={TRAZO} />
          <text x={960} y={200} textAnchor="middle" fontFamily={FUENTE_TITULO} fontWeight={900} fontSize={88} fill={C.tinta}>
            TINTA Y TIEMPO
          </text>
          <text x={960} y={260} textAnchor="middle" fontFamily={FUENTE_TEXTO} fontSize={40} fill={C.tintaSuave}>
            historias raras que pasaron de verdad
          </text>
        </g>
      </>
    ),
  },
};
