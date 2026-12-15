// Hoja de contactos: renderiza fotogramas sueltos de una composición (un solo bundle) y los une en una cuadrícula.
// Uso: node herramientas/hoja_contactos.mjs COMPOSICION "f1,f2,..." SALIDA.jpg [escala=0.25] [columnas=6] [props-json]
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const [id, lista, salida, escala = '0.25', cols = '6', props = '{}'] = process.argv.slice(2);
const B = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const serveUrl = await bundle({entryPoint: path.join(process.cwd(), 'src/index.ts')});
const inputProps = JSON.parse(props);
const comp = await selectComposition({serveUrl, id, browserExecutable: B, inputProps});
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hoja-'));
const frames = lista.split(',').map(Number);
for (const [k, frame] of frames.entries()) {
  await renderStill({composition: comp, serveUrl, frame, inputProps, output: path.join(tmp, `${String(k).padStart(3, '0')}.png`),
    browserExecutable: B, scale: Number(escala), chromiumOptions: {gl: process.env.GL ?? null}});
}
execFileSync('python3', ['-c', `
import sys,glob
from PIL import Image, ImageDraw
fs=sorted(glob.glob(sys.argv[1]+'/*.png')); fr=sys.argv[3].split(','); c=int(sys.argv[4])
ims=[Image.open(f).convert('RGB') for f in fs]; w,h=ims[0].size; r=(len(ims)+c-1)//c
hoja=Image.new('RGB',(c*w,r*(h+24)),'white'); d=ImageDraw.Draw(hoja)
for k,im in enumerate(ims):
    x,y=(k%c)*w,(k//c)*(h+24); hoja.paste(im,(x,y+24)); d.text((x+4,y+4),'f'+fr[k]+' ('+str(round(int(fr[k])/30,2))+'s)',fill='black')
hoja.save(sys.argv[2],quality=88)
`, tmp, salida, lista, cols]);
fs.rmSync(tmp, {recursive: true});
console.log('ok', salida, frames.length);
