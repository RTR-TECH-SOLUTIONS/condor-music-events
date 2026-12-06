// Exportă sigla nouă în PNG, pentru rețele și pentru iconița site-ului. Rulare: node scripts/logo-png.cjs
// Folosește Playwright din cache-ul npx (PLAYWRIGHT=… ca să-l iei din altă parte) și fontul din node_modules.
const fs = require('fs');
const path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT || '/Users/mariorotaru/.npm/_npx/9833c18b2d85bc59/node_modules/playwright');

const root = path.resolve(__dirname, '..');
const semn = fs.readFileSync(path.join(root, 'src/components/Semn.astro'), 'utf8');
const svgSemn = semn
  .slice(semn.indexOf('<svg'), semn.indexOf('</svg>') + 6)
  .replace(/class:list=\{[^}]*\}\]?\}?/, 'class="semn"')
  .replace('id={id}', 'id="m"')
  .replace('mask={`url(#${id})`}', 'mask="url(#m)"');
const font = 'file://' + path.join(root, 'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-600-normal.woff2');
const out = path.join(root, '_material/logo-nou');
fs.mkdirSync(out, { recursive: true });

const AURIU = '#d4ae5f';
const variante = [
  // nume, fundal, culoarea numelui, culoarea semnului, culoarea „MUSIC EVENTS”, lățime, înălțime
  ['condor-logo-negru', '#000', '#f4efe6', AURIU, '#dcbc78', 1600, 1000],
  ['condor-logo-crem', '#f4efe6', '#15120e', '#b8913f', '#85621f', 1600, 1000],
  ['condor-logo-transparent-scris-negru', 'transparent', '#15120e', '#b8913f', '#85621f', 1600, 1000],
  ['condor-logo-transparent-scris-alb', 'transparent', '#f4efe6', AURIU, '#dcbc78', 1600, 1000],
  ['condor-avatar-negru', '#000', '#f4efe6', AURIU, '#dcbc78', 1080, 1080],
  ['condor-avatar-crem', '#f4efe6', '#15120e', '#b8913f', '#85621f', 1080, 1080],
];

const pagina = (bg, nume, semnC, sub, w, h, s) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:C;src:url(${font});font-weight:600}
html,body{margin:0;width:${w}px;height:${h}px;background:${bg}}
body{display:flex;align-items:center;justify-content:center}
.l{display:flex;flex-direction:column;align-items:center;font:600 ${21 * s}px/1 C;text-transform:uppercase}
.semn{display:block;width:${64 * s}px;color:${semnC};overflow:visible}
.n{margin-top:${5 * s}px;margin-right:-.14em;letter-spacing:.14em;color:${nume}}
.s{display:flex;white-space:nowrap;align-items:center;gap:${6 * s}px;margin-top:${4 * s}px;font-size:${8 * s}px;letter-spacing:.36em;color:${sub}}
.s:before,.s:after{content:'';width:1.9em;height:${Math.max(1, s * 0.6)}px;background:currentColor;opacity:.7}.s:after{margin-left:-.36em}
</style><div class="l">${svgSemn}<span class="n">Condor</span><span class="s">Music Events</span></div>`;

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  for (const [nume, bg, numeC, semnC, sub, w, h] of variante) {
    await p.setViewportSize({ width: w, height: h });
    const s = w === h ? 6.6 : 11;
    await p.setContent(pagina(bg, numeC, semnC, sub, w, h, s));
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(out, nume + '.png'), omitBackground: bg === 'transparent' });
  }
  // iconița: doar semnul, auriu pe crem (varianta aleasă de Florin)
  for (const [file, size] of [['public/favicon.png', 64], ['public/apple-touch-icon.png', 180]]) {
    await p.setViewportSize({ width: size, height: size });
    await p.setContent(`<!doctype html><style>html,body{margin:0;width:${size}px;height:${size}px;background:#f4efe6;display:flex;align-items:center;justify-content:center}.semn{width:${size * 0.96}px;color:#b8913f;display:block}</style>${svgSemn}`);
    await p.screenshot({ path: path.join(root, file) });
  }
  fs.writeFileSync(path.join(out, 'condor-semn.svg'), svgSemn.replace('<svg', `<svg xmlns="http://www.w3.org/2000/svg" style="color:${AURIU}"`));
  await b.close();
  console.log('gata:', fs.readdirSync(out).join(', '));
})();
