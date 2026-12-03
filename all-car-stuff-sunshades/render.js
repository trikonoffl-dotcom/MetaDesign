// Usage: node render.js [scale]   -> exports/flyer-1080x1350.png (and @2x)
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const scale = Number(process.argv[2] || 1);
  const out = process.argv[3] || path.join(__dirname, 'exports', scale === 1 ? 'all-car-stuff-sunshades-1080x1350.png' : `all-car-stuff-sunshades-${1080*scale}x${1350*scale}.png`);
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: scale });
  await p.goto('file://' + path.join(__dirname, 'flyer.html'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.locator('#flyer').screenshot({ path: out });
  await b.close();
  console.log(out);
})();
