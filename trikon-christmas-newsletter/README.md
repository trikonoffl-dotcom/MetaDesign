# Trikon Christmas newsletter (600px)

- `trikon-christmas-newsletter.html` – the email. Uses the three pictures in `images/`.
- `exports/` – full preview PNG (2x), and a zip of the email + images for upload.
- `source/design.html` + `node source/render.js` – rebuilds the pictures and preview.
- `assets/` – logo and cut-outs. `christmas-asset-prompts.json` – prompts used for the artwork.

Before sending: host `images/` (or import the zip) and check the unsubscribe tag (`{$unsubscribe}` is MailerLite's).

## Animated version
- `trikon-christmas-newsletter-animated.html` uses `images/hero.gif` and `images/village.gif`.
- `node source/animate.js [scale]` rebuilds the GIFs (needs ffmpeg). Default scale is 1.5; use 1 for smaller files.
- The first frame of each GIF is a complete picture, for apps that do not play GIFs.
