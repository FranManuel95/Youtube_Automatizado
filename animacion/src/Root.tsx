import React from 'react';
import {Composition, Still} from 'remotion';
import {PruebaManos, PruebaPasillo3D, PruebaVaso3D} from './mascotas/tres/PruebaManos';
import {Episodio, LineaTiempo, duracionEpisodio} from './Episodio';
import {Tinto} from './Tinto';
import lt01 from '../public/piloto-01/linea_tiempo.json';
import env01 from '../public/piloto-01/envolvente.json';

import {ShortMapa, duracionShort, LineaTiempoShort, MetaMapa} from './ShortMapa';
import ltShort01 from '../public/short-01/linea_tiempo.json';
import metaShort01 from '../public/short-01/mapa_meta.json';
import palabrasShort01 from '../public/short-01/palabras.json';
import type {PalabrasShort} from './short/Subtitulos';
import {GuionEscenas, ShortEscenas, duracionEscenas} from './ShortEscenas';
import ltShort02 from '../public/short-02/linea_tiempo.json';
import palabrasShort02 from '../public/short-02/palabras.json';
import escenasShort02 from '../public/short-02/escenas.json';
import valleShort02 from '../public/short-02/valle.json';
import {Audio, staticFile} from 'remotion';
import {Presentador} from './short/Presentador';
import type {Rig} from './short/Marioneta';
import rigTopo from '../public/personajes/topo/rig.json';
import envPrueba from '../public/prueba-topo/envolvente.json';
import {KitDemo} from './demo/KitDemo';
import {Casting} from './demo/Casting';
import {EpisodioMascotas, metadatosMascotas} from './mascotas/EpisodioMascotas';
import {GagsMuestra} from './mascotas/GagsMuestra';
import {VM_W, VestuarioMuestra, altoVestuarioMuestra} from './mascotas/VestuarioMuestra';
import {CAT_COLS, CAT_W, Catalogo, CatalogoElementos, CatalogoPersonajes, ELE_COLS, ELE_W, ITEMS_PERSONAJES, altoHoja, altoHojaElementos, durCatalogo} from './mascotas/Catalogo';
import {AvatarCanal, BannerCanal, MARCA_DEFECTO} from './canal/Marca';
import {DUR_PINTURA, MuestraPintura} from './mascotas/sau_pintura';
import {PlanoPintado} from './mascotas/planos_pintados';
import {PresentadorPoses, RigPoses} from './short/PresentadorPoses';
import rigProfesor from '../public/personajes/profesor/rig_poses.json';

// Prueba de la marioneta: el topo «dice» los primeros 7 s de la voz del Short 02 sobre un fondo generado
const PruebaTopo: React.FC = () => (
  <>
    <Presentador dur={210} envolvente={envPrueba as number[]} rig={rigTopo as unknown as Rig} dir="personajes/topo"
      fondo={{src: 'prueba-topo/gen/madriguera.png', ancho: 768, alto: 1344}} lado="centro"
      gestos={[{f: 20, gesto: 'saluda'}, {f: 55, gesto: 'explica'}, {f: 110, gesto: 'senala'}, {f: 150, gesto: 'levanta'}, {f: 185, gesto: 'reposo'}]} />
    <Audio src={staticFile('short-02/voz.wav')} />
  </>
);

// Prueba de las poses dibujadas (ControlNet, semilla 7): mismo audio, cambio de pose por cortes y bocas por envolvente
const PruebaPoses: React.FC = () => (
  <>
    <PresentadorPoses dur={210} envolvente={envPrueba as number[]} rig={rigProfesor as unknown as RigPoses} dir="personajes/profesor"
      fondo={{src: 'prueba-topo/gen/madriguera.png', ancho: 768, alto: 1344, zoom: [1.26, 1.32], x: [110, 85]}} lado="centro"
      poses={[{f: 0, pose: 'reposo'}, {f: 38, pose: 'exclama'}, {f: 80, pose: 'presenta'}, {f: 122, pose: 'levanta'}, {f: 168, pose: 'reposo'}]} />
    <Audio src={staticFile('short-02/voz.wav')} />
  </>
);

const lt = lt01 as unknown as LineaTiempo;
const ltS1 = ltShort01 as unknown as LineaTiempoShort;
const ltS2 = ltShort02 as unknown as LineaTiempoShort;
const guionS2 = {...(escenasShort02 as unknown as GuionEscenas), datos: {valle: valleShort02}};

export const Root: React.FC = () => (
  <>
    <Composition id="MuestraPintura" component={MuestraPintura} durationInFrames={DUR_PINTURA} fps={30} width={1080} height={1920} defaultProps={{limpio: false}} />
    {/* un plano pintado suelto, para mirarlo con foto2d.mjs: props {plano, dur} */}
    <Composition id="PlanoPintado" component={PlanoPintado} durationInFrames={240} fps={30} width={1080} height={1920} defaultProps={{plano: 'sau_niebla', dur: 120}} />
    <Composition
      id="Short01Mapa"
      component={ShortMapa}
      durationInFrames={duracionShort(ltS1, 30)}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{lt: ltS1, meta: metaShort01 as unknown as MetaMapa, palabras: palabrasShort01 as PalabrasShort, guias: false, voz: 'short-01/voz.wav',
        mapa: 'short-01/mapa_base.png', ilustracion: 'short-01/ilustracion_gancho.mp4'}}
    />
    <Composition
      id="Short02StFrancis"
      component={ShortEscenas}
      durationInFrames={duracionEscenas(ltS2, guionS2, 30)}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{lt: ltS2, palabras: palabrasShort02 as PalabrasShort, guion: guionS2, voz: 'short-02/voz.wav', guias: false}}
    />
    <Composition
      id="Piloto01"
      component={Episodio}
      durationInFrames={duracionEpisodio(lt)}
      fps={lt.fps}
      width={1920}
      height={1080}
      defaultProps={{lt, envolvente: env01 as number[], voz: 'piloto-01/voz.wav'}}
    />
    <Still
      id="FichaTinto"
      width={1600}
      height={700}
      component={() => (
        <div style={{display: 'flex', background: '#F3E6C8', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'space-around'}}>
          {(['reposo', 'saludo', 'explica', 'asombro', 'triste'] as const).map((p, i) => (
            <div key={p} style={{width: 280, height: 385}}>
              <Tinto frame={20} boca={i % 2 ? 0.7 : 0} pose={p} />
            </div>
          ))}
        </div>
      )}
    />
    <Composition id="PruebaManos" component={PruebaManos} defaultProps={{signo: 1}} durationInFrames={60} fps={30} width={1080} height={1920} />
    <Composition id="PruebaPasillo3D" component={PruebaPasillo3D} durationInFrames={130} fps={30} width={1080} height={1920} />
    <Composition id="PruebaVaso3D" component={PruebaVaso3D} durationInFrames={90} fps={30} width={1080} height={1920} />
    <Composition id="PruebaTopo" component={PruebaTopo} durationInFrames={210} fps={30} width={1080} height={1920} />
    <Composition id="Casting" component={Casting} durationInFrames={480} fps={30} width={1080} height={1920} />
    {/* plantilla de episodios con mascotas: --props='{"episodio":"short-04"}' (lee public/<episodio>/episodio.json) */}
    <Composition id="Mascotas" component={EpisodioMascotas} calculateMetadata={metadatosMascotas}
      defaultProps={{episodio: 'short-03'}} durationInFrames={300} fps={30} width={1080} height={1920} />
    <Composition id="VestuarioMuestra" component={VestuarioMuestra} durationInFrames={120} fps={30} width={VM_W} height={altoVestuarioMuestra()} />
    <Composition id="GagsMuestra" component={GagsMuestra} durationInFrames={150} fps={30} width={3024} height={1800} />
    <Composition id="Catalogo" component={Catalogo} durationInFrames={durCatalogo()} fps={30} width={1080} height={1920} />
    <Composition id="CatalogoPersonajes" component={CatalogoPersonajes} durationInFrames={120} fps={30} width={CAT_COLS * CAT_W} height={altoHoja(ITEMS_PERSONAJES.length)} />
    <Composition id="CatalogoElementos" component={CatalogoElementos} durationInFrames={120} fps={30} width={ELE_COLS * ELE_W} height={altoHojaElementos()} />
    <Composition id="KitDemo" component={KitDemo} durationInFrames={360} fps={30} width={1080} height={1920} />
    <Composition id="PruebaPoses" component={PruebaPoses} durationInFrames={210} fps={30} width={1080} height={1920} />
    {/* imagen del canal: node herramientas/marca_canal.mjs */}
    <Composition id="AvatarCanal" component={AvatarCanal} defaultProps={MARCA_DEFECTO} durationInFrames={30} fps={30} width={800} height={800} />
    <Composition id="BannerCanal" component={BannerCanal} defaultProps={MARCA_DEFECTO} durationInFrames={30} fps={30} width={2560} height={1440} />
  </>
);
