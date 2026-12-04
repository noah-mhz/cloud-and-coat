# Cloud & Coat — homepage reference 01-cloud-slate

Cloud white & slate — the original Cloud & Coat direction (A softer place for every kind of cat). Full-bleed daylight hero, Cloud/Coat concept split, 6-part boarding lookbook, 4 sample kittens.

Static, no build: HTML + CSS + ES modules. GSAP, ScrollTrigger and Lenis from jsDelivr; fonts (Cormorant Garamond + Manrope) bundled in `assets/fonts`.
Serve with `python3 -m http.server` and open `index.html` (ES modules don't run from file://).

```
index.html          page structure and static copy
css/fonts.css       @font-face (variable woff2)
css/styles.css      tokens in :root, then shared layout, then this variant's overrides
js/content.js       EDIT HERE: images, boarding features, kitten profiles, standards, FAQs
js/render.js        builds the lookbook index, kitten cards, standards, FAQ and form options
js/motion.js        Lenis ↔ ScrollTrigger, nav, lookbook switcher, FAQ, enquiry drawer, reveals
js/main.js          entry
```

- Any element with `data-enq="boarding|kitten"` opens the enquiry drawer; `data-kitten` preselects a profile.
- `data-reveal` fades content up once on scroll; `data-parallax="10"` drifts an image. Nothing is hidden without JS, and reduced motion turns all of it off.
- The form is front-end only (validation + confirmation). Wire it to a backend before launch.
- Kitten profiles are fictional sample content. Bracketed text (vet partners, address, contact) is a placeholder.
- Photos are Unsplash stand-ins. Replace with art-directed shots in `assets/images/` (webp) and update `index.html` / `IMG` in `content.js`.
