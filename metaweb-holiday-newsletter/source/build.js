// node source/build.js [still]  -> images/*.jpg and seamless loops images/hero.gif, images/closing.gif
const { chromium } = require('playwright'), { execFileSync } = require('child_process'), path = require('path'), fs = require('fs'), os = require('os');
const root = path.join(__dirname, '..'), out = n => path.join(root, 'images', n);
(async () => {
  const b = await chromium.launch(), url = 'file://' + path.join(__dirname, 'design.html');
  const open = async s => { const p = await b.newPage({ viewport: { width: 600, height: 900 }, deviceScaleFactor: s }); await p.goto(url, { waitUntil: 'networkidle' });
    await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.decode()));
      let seed = 11; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647, dots = {};
      const add = (box, n, X, Y) => Array.from({ length: n }, () => { const d = document.createElement('i'), w = 2 + r() * 2.4; d.className = 'dot';
        d.style.cssText = `left:${X[0] + r() * X[1]}px;top:${Y[0] + r() * Y[1]}px;width:${w}px;height:${w}px`; d.ph = r(); d.n = 1 + (r() * 2 | 0); box.append(d); return d; });
      const hb = document.createElement('div'); document.querySelector('#hero .fade').after(hb);
      dots.hero = add(hb, 20, [20, 560], [90, 370]); dots.closing = add(document.querySelector('#stars'), 16, [16, 568], [80, 110]);
      const S = v => Math.sin(v * 2 * Math.PI), $ = i => document.getElementById(i), tw = (k, t) => dots[k].forEach(d => d.style.opacity = (.55 + .45 * S(d.n * t + d.ph)).toFixed(2));
      window.pose = { hero(t) { tw('hero', t);
          $('bauble').style.transform = `translateY(${(6 * S(t)).toFixed(2)}px) rotate(${(1.6 * S(t + .25)).toFixed(2)}deg)`;
          $('star').style.transform = `translateY(${7 * S(t + .4)}px) rotate(${6 * S(t + .1)}deg)`; $('flake').style.transform = `translateY(${7 * S(t + .7)}px) rotate(${8 * S(t + .5)}deg)`;
          const q = Math.min(1, Math.max(0, (t - .3) / .4)); $('sweep').style.transform = `translateX(${-200 + 860 * q}px) skewX(-18deg)`; },
        closing(t) { tw('closing', t); } }; pose.hero(0); pose.closing(0); });
    return p; };
  const p = await open(2);
  for (const n of ['hero', 'gift', 'search', 'website', 'voice', 'closing']) await p.locator('#' + n).screenshot({ path: out(n + '.jpg'), type: 'jpeg', quality: 88 });
  if (process.argv[2] !== 'still') { const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mw-'));
    for (const [id, frames, scale, fps] of [['hero', 32, 1.25, 8], ['closing', 24, 1.5, 8]]) { const q = await open(scale);
      for (let f = 0; f < frames; f++) { await q.evaluate(([i, t]) => pose[i](t), [id, f / frames]); await q.locator('#' + id).screenshot({ path: path.join(tmp, `${id}-${String(f).padStart(3, '0')}.png`) }); }
      execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '' + fps, '-i', path.join(tmp, id + '-%03d.png'), '-filter_complex', 'split[a][b];[a]palettegen=max_colors=256:stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle', '-loop', '0', out(id + '.gif')]);
      console.log(id, (fs.statSync(out(id + '.gif')).size / 1e6).toFixed(2) + ' MB'); }
    fs.rmSync(tmp, { recursive: true }); }
  await b.close();
})();
