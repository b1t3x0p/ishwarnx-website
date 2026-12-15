# Ishwar NX — The Design Studio (Vijayawada)

Static website for **Ishwar NX — The Design Studio & The Wedding Studio**, men's wedding and festive wear showroom on Besant Road, Opposite Jaihind Theatre, Governor Peta, Vijayawada, Andhra Pradesh 520002.

## Stack & Structure

Zero-build static site built with semantic HTML5, modern CSS3, and vanilla JavaScript:

- `index.html` — Single-page layout, accessibility landmarks, JSON-LD `ClothingStore` schema, and WhatsApp enquiry form
- `styles.css` — Brand design system (`Playfair Display` + `Manrope`, Crimson Royal `#C90E29`, Signature Gold `#EAAB1E`, Obsidian `#0B080A`, Warm Ivory `#F5F0E6`), responsive layouts, and lightbox styling
- `app.js` — Live IST store hours, horizontal collections strip, searchable category photo gallery (`31` outfits across `5` categories), video switcher (`5` store videos), focus-trapped lightbox, and WhatsApp message builder
- `assets/` — Optimized WebP outfit photos (`assets/lookbook/`), showroom/craft photography (`assets/editorial/`), and 720p MP4 reels (`assets/video/`)

## Local Preview

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173/`.
