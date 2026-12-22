# Trikon Christmas newsletter (600px)

- `trikon-christmas-newsletter.html` – the email. Uses the three pictures in `images/`.
- `exports/` – full preview PNG (2x), and a zip of the email + images for upload.
- `source/design.html` + `node source/render.js` – rebuilds the pictures and preview.
- `assets/` – logo and cut-outs. `christmas-asset-prompts.json` – prompts used for the artwork.

Before sending: host `images/` (or import the zip) and check the unsubscribe tag (`{$unsubscribe}` is MailerLite's).
