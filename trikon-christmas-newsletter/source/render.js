// node source/render.js  -> images/*.jpg (2x artwork slices) and the full preview PNGs
const { chromium } = require('playwright'); const path = require('path');
(async () => {
  const root = path.join(__dirname, '..'), b = await chromium.launch();
  const open = async (f, vp, s) => { const p = await b.newPage({ viewport: vp, deviceScaleFactor: s });
    await p.goto('file://' + path.join(root, f), { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready); return p; };
  const d = await open('source/design.html', { width: 600, height: 900 }, 2);
  for (const id of ['hero', 'wish', 'village'])
    await d.locator('#' + id).screenshot({ path: path.join(root, 'images', id + '.jpg'), type: 'jpeg', quality: 86 });
  const e = await open('trikon-christmas-newsletter.html', { width: 600, height: 900 }, 2);
  await e.screenshot({ path: path.join(root, 'exports/trikon-christmas-newsletter-600.png'), fullPage: true });
  if (process.argv[2]) { const m = await open('trikon-christmas-newsletter.html', { width: 375, height: 800 }, 2);
    await m.screenshot({ path: process.argv[2], fullPage: true });
    console.log('mobile overflow', await m.evaluate(() => document.documentElement.scrollWidth)); }
  await b.close();
})();
