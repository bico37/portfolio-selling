## 1. Homepage conversion (index.html, app.js)

- [x] 1.1 Mobile header: menu toggle + compact CTA; nav `aria-label`; skip link
- [x] 1.2 Hero: local eyebrow, shorter copy, H1 fits 375 px, trust line under CTAs
- [x] 1.3 Hero mockup: Friseur Worbis screenshot, remove fake button and "Neue Anfragen" badge
- [x] 1.4 Pricing: `data-package` preselection, "Empfehlung" badge, contrast fixes
- [x] 1.5 Add "Ablauf" (4 steps) and FAQ (`<details>`) sections from existing facts
- [x] 1.6 Contact: labels/ids/autocomplete, optional phone field, aligned options, message hint, truthful privacy note, tel + mailto
- [x] 1.7 About: factual stat tiles; footer year
- [x] 1.8 SEO: title, description, ProfessionalService JSON-LD
- [x] 1.9 app.js: menu, preselection, reduced motion, visibility fallback; decorative emoji/SVG `aria-hidden`

## 2. Case studies and secondary pages

- [x] 2.1 Mobile header CTA on all case studies
- [x] 2.2 Fix LCP preload `imagesizes` to match `<img sizes>`
- [x] 2.3 Fitness concept: "Weitere Referenzen" block
- [x] 2.4 Success page: noindex, h1, no raw Markdown, next steps, fallbacks
- [x] 2.5 Legal pages: h1, `lang="de-AT"`, footer year
- [x] 2.6 robots.txt (allow success page so noindex is read), sitemap lastmod

## 3. Performance and delivery

- [x] 3.1 Tailwind v3 build config + compiled `assets/css/tailwind.css`; remove Play CDN from all pages
- [x] 3.2 Outfit fonts as WOFF2, preload 400 + 800
- [x] 3.3 Defer GSAP scripts; lazy portrait image
- [x] 3.4 vercel.json: redirects, clean URLs, security headers, font caching

## 4. Verification

- [x] 4.1 Visual comparison before/after at 375 px and 1440 px (home + one case study)
- [x] 4.2 Lighthouse mobile/desktop on local build; no console errors
- [x] 4.3 Keyboard + no-JS + reduced-motion checks; form preselection works
- [x] 4.4 `openspec validate improve-lead-conversion --strict`
