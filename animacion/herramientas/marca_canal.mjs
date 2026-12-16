// Foto de perfil y banner del canal. Uso: node herramientas/marca_canal.mjs [carpeta_salida] ['{"nombre":"…","lema":"…"}']
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import {navegador} from './navegador.mjs';
const out = path.resolve(process.argv[2] ?? '../output/canal');
const props = process.argv[3] ? JSON.parse(process.argv[3]) : {};
fs.mkdirSync(out, {recursive: true});
const B = navegador() ?? undefined;
const serveUrl = await bundle({entryPoint: path.join(process.cwd(), 'src/index.ts')});
for (const [id, nombre] of [['AvatarCanal', 'foto_perfil.png'], ['BannerCanal', 'banner.png']]) {
  const composition = await selectComposition({serveUrl, id, inputProps: props, browserExecutable: B});
  await renderStill({composition, serveUrl, frame: 24, inputProps: props, output: path.join(out, nombre), browserExecutable: B});
  console.log('ok', path.join(out, nombre));
}
