// node source/build.js [still]  -> images/*.jpg and seamless loops images/hero.gif, images/closing.gif
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), path = require('path'), fs = require('fs'), os = require('os');
const root = path.join(__dirname, '..'), out = n => path.join(root, 'images', n);
(async () => {
  const b = await chromium.launch(), url = 'file://' + path.join(__dirname, 'design.html');
  const open = async s => { const p = await b.newPage({ viewport: { width: 600, height: 900 }, deviceScaleFactor: s }); await p.goto(url, { waitUntil: 'networkidle' });
    await p.evaluate(async () => { await document.fonts.load('40px Pac'); await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode()));
      let seed = 11; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647, $ = i => document.getElementById(i), S = v => Math.sin(v * 2 * Math.PI);
      const snow = (id, n, H, a, z) => Array.from({ length: n }, () => { const d = document.createElement('i'), w = a + r() * z; d.className = 'snow'; d.style.cssText = `width:${w}px;height:${w}px;opacity:${.6 + r() * .4}`; $(id).append(d); return { d, x: r() * 600, y: r(), p: r(), H }; });
      const fall = (L, t) => L.forEach(f => f.d.style.transform = `translate(${f.x + 8 * S(t + f.p)}px,${((f.y + t) % 1) * (f.H + 20) - 10}px)`);
      const lights = [[33,72],[68,96],[107,53],[140,85],[172,69],[200,42],[243,48],[273,66],[345,66],[395,63],[416,52],[466,86],[500,55],[520,110],[553,70],[587,108],[30,135],[63,150],[545,148],[577,158]].map(([x, y]) => { const d = document.createElement('i'); d.className = 'dot'; d.style.cssText = `left:${x - 12}px;top:${y - 12}px;width:24px;height:24px`; d.ph = r(); $('lights').append(d); return d; });
      const a = snow('snowback', 26, 700, 2, 2.4), c = snow('snowfront', 9, 670, 4, 3), e = snow('snowclose', 22, 480, 2, 3.4);
      const sweep = (id, t, w) => { const q = Math.min(1, Math.max(0, (t - .3) / .4)); $(id).style.transform = `translateX(${-200 + (w + 300) * q}px) skewX(-18deg)`; };
      window.pose = { hero(t) { fall(a, t); fall(c, t); lights.forEach(d => d.style.opacity = (.5 + .5 * S(t + d.ph)).toFixed(2));
          $('santa').style.transform = `translate(${(5 * S(t + .25)).toFixed(2)}px,${(9 * S(t)).toFixed(2)}px) rotate(${(1.4 * S(t + .15)).toFixed(2)}deg)`; sweep('sweep', t, 540); },
        closing(t) { fall(e, t); $('santa2').style.transform = `rotate(${(1.3 * S(t)).toFixed(2)}deg)`; sweep('sweep2', t, 290); } }; pose.hero(0); pose.closing(0); });
    return p; };
  const p = await open(2);
  for (const n of ['hero', 'gift', 'heading', 'search', 'website', 'ads', 'voice', 'video', 'closing']) await p.locator('#' + n).screenshot({ path: out(n + '.jpg'), type: 'jpeg', quality: 86 });
  if (process.argv[2] !== 'still') { const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mw-'));
    await Promise.all([['hero', 24, 1.25, 8], ['closing', 20, 1.25, 7]].map(async ([id, frames, scale, fps]) => { const q = await open(scale);
      for (let f = 0; f < frames; f++) { await q.evaluate(([i, t]) => pose[i](t), [id, f / frames]); await q.locator('#' + id).screenshot({ path: path.join(tmp, `${id}-${String(f).padStart(3, '0')}.png`) }); }
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '' + fps, '-i', path.join(tmp, id + '-%03d.png'), '-filter_complex', 'split[a][b];[a]palettegen=max_colors=256:stats_mode=full[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle', '-loop', '0', out(id + '.gif')]);
      console.log(id, (fs.statSync(out(id + '.gif')).size / 1e6).toFixed(2) + ' MB'); }));
    fs.rmSync(tmp, { recursive: true }); }
  await b.close();
})();
