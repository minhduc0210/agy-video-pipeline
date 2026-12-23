import fs from 'fs';
import { chromium } from 'file:///D:/ep04_test_carbon_pro/node_modules/playwright-core/index.mjs';

const html = fs.readFileSync('D:/ep04_test_helium_free/ep04_blackhole_coin.html', 'utf8');
const svgTxt = fs.readFileSync('D:/ep04_test_helium_free/test_assets/Spaceman4.svg', 'utf8');
const fnMatch = html.match(/function drawSpaceman[\s\S]*?\n  \}/);
if (!fnMatch) throw new Error('drawSpaceman not found');

const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 500, height: 540 } });
await page.setContent('<canvas id="c" width="500" height="540"></canvas>');
await page.evaluate(async ({ fnCode, svgTxt }) => {
  const c = document.getElementById('c');
  const ctx = c.getContext('2d');
  const recolored = svgTxt.replace('<path id="path4217"', '<path id="path4217" fill="#A5D6BE" stroke="#58A697" stroke-width="4"');
  const img = new Image();
  img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(recolored)));
  await new Promise(r => img.onload = r);
  window.assets = { spaceman: img };
  window.g = ctx;
  window.PI = Math.PI; window.TAU = Math.PI * 2; window.sin = Math.sin; window.abs = Math.abs;
  window.withAlpha = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${(n>>16)&255},${(n>>8)&255},${n&255},${a})`; };
  window.gradLin = (x0, y0, x1, y1, cols) => { const gr = ctx.createLinearGradient(x0, y0, x1, y1); cols.forEach((c, i) => gr.addColorStop(i / Math.max(1, cols.length - 1), c)); return gr; };
  window.PAL = { hull: '#12547A', suit: '#58A697', mint: '#A5D6BE', visor: '#304B65', coral: '#FF5770', gold: '#FFD349', sky: '#78EBF9', foam: '#F2FFFA' };
  eval(fnCode);
  drawSpaceman(250, 480, 420, {});
}, { fnCode: fnMatch[0], svgTxt });

await page.locator('#c').screenshot({ path: 'd:/test-hyper/videos/ep04/batches/batch_03/assets/helium_spaceman_exact.png', omitBackground: true });
await browser.close();
console.log('Exported helium_spaceman_exact.png');
