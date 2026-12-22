import fs from 'fs';
import path from 'path';
import { chromium } from 'file:///D:/ep04_test_carbon_pro/node_modules/playwright-core/index.mjs';

const dir = 'D:/ep04_test_carbon_pro/test_assets';
const files = fs.readdirSync(dir).filter(f => f.startsWith('spaceman_') && f.endsWith('.svg')).sort();
const cards = files.map(f => {
  const svg = fs.readFileSync(path.join(dir, f), 'utf8');
  return `<div style="background:#0f172a;border:1px solid #334155;border-radius:8px;padding:6px;text-align:center">${svg}<div style="color:#e2e8f0;font:12px monospace;margin-top:4px">${f.replace('spaceman_','').replace('.svg','')}</div></div>`;
}).join('');
const html = `<html><body style="margin:0;background:#020617;padding:16px;display:grid;grid-template-columns:repeat(5,220px);gap:12px">${cards}</body></html>`;
const browser = await chromium.launch({ channel: 'msedge', headless: true });
const page = await browser.newPage({ viewport: { width: 1180, height: 1140 } });
await page.setContent(html);
await page.screenshot({ path: 'D:/test-hyper/videos/ep04/carbon_20_poses_verify.png' });
await browser.close();
console.log('Verified sheet saved:', files.length, 'poses');
