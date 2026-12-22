// node source/animate.js [scale]  -> images/hero.gif, images/village.gif (seamless loops)
const { chromium } = require('playwright'); const { execFileSync } = require('child_process');
const path = require('path'), fs = require('fs'), os = require('os');
const root = path.join(__dirname, '..');
const LOOPS = { hero: { frames: 48, fps: 10 }, village: { frames: 64, fps: 10 } };

function setup() {
  const $ = s => document.querySelector(s), A = '../assets/';
  const img = (src, css) => { const i = new Image(); i.src = A + src; i.style.cssText = css; return i; };
  const hero = $('#hero'), vil = $('#village');
  // lights: steady wire + three groups of bulbs
  const l = hero.querySelector('[src$="lights.jpg"]'), css = l.style.cssText;
  const groups = [1, 2, 3].map(g => img(`lights-${g}.jpg`, css)); l.after(...groups); l.src = A + 'lights-wire.jpg';
  // Santa: body + waving hand
  const s = hero.querySelector('[src$="santa.png"]'); s.src = A + 'santa-body.png';
  const k = 270 / 1000, hand = img('santa-hand.png', `left:36px;top:${410 + 120 * k}px;width:${260 * k}px;transform-origin:${100 * k}px ${325 * k}px`);
  s.after(hand);
  // hanging ornaments
  const orn = ['orn3', 'orn4', 'orn7', 'orn1'].map(n => hero.querySelector(`[src$="${n}.png"]`));
  orn.forEach(o => o.style.transformOrigin = '50% -40px');
  // snow: each layer is a tile that falls exactly one tile per loop, so it repeats with no jump
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const snow = (sec, before, H, fade, specs) => {
    const c = document.createElement('div'); sec.insertBefore(c, before);
    c.style.cssText = `position:absolute;inset:0;height:${H}px;overflow:hidden;-webkit-mask-image:linear-gradient(transparent,#000 ${fade}px,#000 ${H - 40}px,transparent)`;
    return specs.flatMap(([tile, n, r]) => Array.from({ length: n }, () => {
      const x = rnd() * 600, y = rnd() * tile, ph = rnd() * 6.283, out = [];
      for (let k = -1; k * tile < H; k++) { const d = document.createElement('i');
        d.style.cssText = `position:absolute;width:${2 * r}px;height:${2 * r}px;border-radius:50%;background:#fff4e3;left:${x + (k * 137) % 90}px;top:${y + k * tile}px`;
        d.x0 = parseFloat(d.style.left); d.y0 = y + k * tile; c.append(d); out.push(d); }
      return { out, tile, ph }; }));
  };
  const flakes = { hero: snow(hero, hero.querySelector('.cut'), 780, 90, [[215, 5, 2.4], [150, 4, 1.5]]),
                   village: snow(vil, vil.children[0], 235, 60, [[235, 9, 2], [160, 6, 1.4]]) };
  const sleigh = vil.querySelector('[src$="sleigh.png"]'); sleigh.style.width = '270px'; sleigh.style.left = 0;
  const sin = v => Math.sin(v * 2 * Math.PI);
  const drift = (id, t) => flakes[id].forEach(f => f.out.forEach(d => {
    d.style.transform = `translate(${5 * Math.sin(t * 6.283 + f.ph)}px,${t * f.tile}px)`;
    // no snow over or behind the logo and headline
    if (id === 'hero' && d.x0 > 130 && d.x0 < 470) d.style.opacity = Math.min(1, Math.max(0, (d.y0 + t * f.tile - 350) / 40));
  }));
  window.pose = { hero(t) {
      groups.forEach((g, i) => g.style.opacity = .66 + .34 * Math.cos(2 * Math.PI * (2 * t - i / 3)));
      orn.forEach((o, i) => o.style.transform = `rotate(${2.6 * sin(t + i * .27)}deg)`);
      // two friendly waves, then a short rest
      const e = t < .72 ? Math.sin(Math.PI * t / .72) ** .6 : 0;
      hand.style.transform = `rotate(${11 * e * sin(t / .72 * 3)}deg)`;
      drift('hero', t);
    }, village(t) {
      // starts mid-flight, so apps that only show the first frame still get the full picture
      const p = (t + .5) % 1, x = -290 + p * 910;
      sleigh.style.transform = `translate(${x}px,${22 - 14 * p + 5 * sin(2 * t)}px) rotate(${1.5 * sin(2 * t + .25)}deg)`;
      drift('village', t);
    } };
  return Promise.all([...document.images].map(i => i.decode()));
}

(async () => {
  const scale = Number(process.argv[2] || 1.5), tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'trikon-'));
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 600, height: 900 }, deviceScaleFactor: scale });
  await p.goto('file://' + path.join(__dirname, 'design.html'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready); await p.evaluate(setup);
  for (const [id, { frames, fps }] of Object.entries(LOOPS)) {
    for (let f = 0; f < frames; f++) {
      await p.evaluate(([id, t]) => window.pose[id](t), [id, f / frames]);
      await p.locator('#' + id).screenshot({ path: path.join(tmp, `${id}-${String(f).padStart(3, '0')}.png`) });
    }
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(fps), '-i', path.join(tmp, id + '-%03d.png'), '-filter_complex',
      'split[a][b];[a]palettegen=max_colors=256:stats_mode=full[p];[b][p]paletteuse=dither=none:diff_mode=rectangle', '-loop', '0', path.join(root, 'images', id + '.gif')]);
    console.log(id, (fs.statSync(path.join(root, 'images', id + '.gif')).size / 1e6).toFixed(2) + ' MB');
  }
  await b.close(); if (process.argv[3]) console.log(tmp); else fs.rmSync(tmp, { recursive: true });
})();
