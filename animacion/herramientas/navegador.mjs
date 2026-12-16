// Navegador para renderizar con Remotion. Orden: variable REMOTION_CHROME → Chromium preinstalado del entorno en la nube
// → null (Remotion descarga el suyo la primera vez; funciona igual en Windows, macOS y Linux).
import fs from 'node:fs';
const NUBE = '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
export const navegador = () => process.env.REMOTION_CHROME || (fs.existsSync(NUBE) ? NUBE : null);
