/* Génère les 7 CV en PDF (A4) et leurs aperçus PNG dans public/cv/.
   Usage :  node cv/build-cv.mjs        (Chrome ou Edge doit être installé) */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { TEMPLATES } from './templates.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const outHtml = join(here, 'out');
const outPublic = resolve(here, '..', 'public', 'cv');
mkdirSync(outHtml, { recursive: true });
mkdirSync(outPublic, { recursive: true });

const browsers = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
];
const browser = browsers.find((b) => existsSync(b));
if (!browser) throw new Error('Chrome ou Edge introuvable');

const run = (args) => execFileSync(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', ...args], { stdio: 'ignore' });

for (const t of TEMPLATES) {
  const html = join(outHtml, `cv-${t.id}.html`);
  writeFileSync(html, t.fn());
  const url = pathToFileURL(html).href;
  const pdf = join(outPublic, `cv-${t.id}.pdf`);
  run(['--no-pdf-header-footer', `--print-to-pdf=${pdf}`, url]);
  // Aperçu : première page aux trois quarts de la résolution (595 × 842 px)
  run(['--window-size=794,1123', '--force-device-scale-factor=0.75', `--screenshot=${join(outPublic, `cv-${t.id}.png`)}`, url]);
  console.log('✓', t.label);
}

// Le bouton « Télécharger mon CV » du portfolio sert la version ATS
copyFileSync(join(outPublic, 'cv-ats.pdf'), resolve(here, '..', 'public', 'cv-saif-eddine-bouallegui.pdf'));

// Numéro de version ajouté aux liens (?v=…) : force les navigateurs et le CDN
// à recharger les nouveaux PDF et aperçus au lieu de servir l'ancienne copie en cache.
const version = new Date().toISOString().replace(/\D/g, '').slice(0, 12);
writeFileSync(
  resolve(here, '..', 'src', 'cvVersion.js'),
  `// Généré par cv/build-cv.mjs — ne pas modifier à la main\nexport const CV_VERSION = '${version}';\n`
);
console.log('Terminé →', outPublic, '· version', version);
