# All Car Stuff – Sunshades flyer (4:5)

- `flyer.html` – the design (1080 × 1350). Colours sampled from the Universal Seat Covers reference.
- `assets/` – logo (from Brand-Logos), real product cut-outs from allcarstuff.com.au
  (SharkSkin Custom Sunshade: reflective face + black backing), originals in `website-originals/`.
- `lovart-prompts.json` – prompts for the hero photo.
- `exports/` – rendered PNGs.

## Add the Lovart hero
1. Generate `hero_A_exterior` (recommended) at 2160 × 1040.
2. Save it as `assets/hero.jpg`.
3. Run `node render.js 2` → `exports/all-car-stuff-sunshades-2160x2700.png` (`node render.js 1` for 1080 × 1350).

Without `hero.jpg`, the flyer falls back to a sunlit sky gradient (current export).
