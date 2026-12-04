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
js/cat.js           this direction only: draggable hero prints (GSAP Draggable + Inertia), split headlines
                    (SplitText), scroll-read essay, sample stickers, print trail in the closing section
js/album.js         The Cloud & Coat Album: page-turning photo album (pages in ALBUM, content.js)
js/main.js          entry
```

- Cat details (all CSS unless noted): paw cursor on mouse devices (filled over anything clickable), ears peeking over buttons on hover, link arrows that turn into a paw, paw separators, a walking-paws scroll cue, a peeling "Sample profile" sticker on kitten prints, and a trail of prints following the cursor in the closing section (faint over the copy; click the section for a burst). Reduced motion turns off the animated ones; drag stays available.
- Copy follows `/brand/messaging.md` (brand lines and where each is used).
- The Cloud & Coat Album: two-page spread on desktop, single page on mobile. Turn with the arrows, by clicking a page, with ← → when focused, or by swiping. Pages are sample content; edit `ALBUM` in `content.js`.
- Brand kit (see `/brand`): palette, Cormorant Garamond + Manrope, brand line and descriptor all follow `README_brand_spec.md`. Logos in `assets/brand/` are the kit's raster artwork with the ivory background removed. They are for light backgrounds only (the illustration does not invert), so the footer sits on Misty Blue. Replace with the vector master when it exists.
- Cropping: each image can have a focal point in `FOCUS` (content.js) so faces stay in frame; static images use an inline `object-position`. Default is slightly above centre.
- Photos are framed as prints (`.print` + `figcaption`; `.oat`, `.tilt-l`, `.tilt-r`, `.cap-r` modifiers).
- Any element with `data-enq="boarding|kitten"` opens the enquiry drawer; `data-kitten` preselects a profile.
- `data-reveal` fades content up once on scroll; `data-parallax="10"` drifts an image. Nothing is hidden without JS, and reduced motion turns all of it off.
- The form is front-end only (validation + confirmation). Wire it to a backend before launch.
- Kitten profiles are fictional sample content. Bracketed text (vet partners, address, contact) is a placeholder.
- Photos are Unsplash stand-ins. Replace with art-directed shots in `assets/images/` (webp) and update `index.html` / `IMG` in `content.js`.
