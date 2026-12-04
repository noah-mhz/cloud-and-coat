# Cloud & Coat — homepage references

Three directions for the Cloud & Coat homepage (premium cat boarding + kitten placement), in the same static structure as the concept folders in noah-mhz/noah-portfolio: plain HTML, CSS custom properties, ES modules, bundled fonts, no Tailwind or build step.

| Folder | Direction |
|---|---|
| `01-cloud-slate/` | Cloud white, mist and slate. Original Cloud & Coat copy. |
| `02-ivory-charcoal/` | Ivory, charcoal, olive and clay (the brief's palette). |
| `03-maroon-gold/` | Maroon and champagne gold. Split hero, framed portrait. |

`brand/` holds the client's brand kit (spec, logo lockups, palette board) and the messaging guide (`messaging.md`). `01-cloud-slate` is the direction aligned to it.

All three share the same class vocabulary and JS (`render.js`, `motion.js`, `main.js` are identical copies), so sections can be moved between directions. Each `styles.css` = that variant's tokens + the shared layout + its overrides.

## Run locally

```
python3 -m http.server 8000
```

Open http://localhost:8000 and pick a direction. A server is needed (ES modules don't run from file://). Any static host works too (Cloudflare Pages, Netlify, GitHub Pages): no build step, deploy the folder as-is.

Kitten profiles are sample content; vet partners, address and contacts are placeholders. Photos are Unsplash stand-ins.
