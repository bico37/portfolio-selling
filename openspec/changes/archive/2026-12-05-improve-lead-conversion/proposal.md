## Why

Bergmair.Digital exists to win web design projects from Austrian SMEs. The site looks premium, but an audit of the live site (2026-10-19, identical to `main`) found friction that plausibly costs enquiries:

- On a 375 px phone the header shows only the logo: no navigation and no call to action. The first CTA sits at y≈833 px, below the fold, under a 5-line paragraph. The contact form starts ~9,850 px down with no persistent way to reach it.
- The hero mockup shows a fake "Produkt ansehen" button and a bouncing "Neue Anfragen – Steigend 📈" badge. That reads as a results claim the site cannot back up, while real client work only appears three screens later.
- Package buttons all jump to one form whose "Worum geht es?" options do not match the package names, so the visitor has to repeat their choice. The form has no phone field, unlabelled inputs, and a privacy line ("Keine Weitergabe an Dritte") that contradicts the use of Formspree.
- No phone number anywhere visible, although it is in the structured data and Austrian SME owners often prefer calling.
- No answer to the usual buying questions (process, running costs, who maintains content, hosting) before the form.
- Local SEO: title and H1 do not mention "Webdesign" or "Linz"; JSON-LD geo points to Linz city centre instead of the business address; `/index.html` and trailing-slash URLs are served as duplicates.
- Performance: every page loads the Tailwind Play CDN (123 KB compressed, runtime CSS generation, not meant for production) and hides `<body>` (`opacity: 0`) until JavaScript runs. Fonts are TTF. The below-the-fold portrait has `fetchpriority="high"`. Without JavaScript the homepage stays invisible.
- Accessibility: form labels not associated, no `prefers-reduced-motion` handling for the marquee/bounce/ping/GSAP animations.

## What Changes

- Mobile header gets a menu toggle and a compact "Anfrage" CTA; hero copy is tightened so the primary CTA is visible above the fold on phones; H1 no longer overflows at 375 px.
- Hero mockup shows a real reference (Friseur Worbis screenshot) instead of a placeholder; the misleading "Neue Anfragen steigend" badge is replaced by a factual statement.
- New compact "Ablauf" (4 steps) and "Häufige Fragen" sections built only from facts already stated on the site.
- Contact: package buttons preselect the matching option; options aligned with the packages; optional phone field; better message guidance; correct privacy note linking the Datenschutzerklärung; visible phone + e-mail alternatives; labels and `autocomplete` fixed.
- Local SEO: title/description/hero eyebrow mention Webdesign + Linz; JSON-LD becomes `ProfessionalService` with founder, logo, `sameAs`, OÖ/AT area served, no guessed geo; `vercel.json` redirects duplicates and adds basic security headers; sitemap dates updated.
- Performance: Tailwind compiled to a static CSS file (same v3 utilities), Play CDN removed from all pages, fonts converted to WOFF2 with preload, scripts deferred, invisible-body fallback for no-JS, portrait lazy-loaded.
- Case studies and success page: clear end-of-page CTA path back to the enquiry form (details per audit).
- Small honesty fixes: "BELIEBT" badge becomes "Empfehlung", footer year current.

Non-goals: redesign, new colour scheme, new frameworks, testimonials, invented numbers, blog, booking tool, production deployment.

## Capabilities

### New Capabilities
- `lead-capture`: How a visitor reaches and completes an enquiry (header CTA, package preselection, form fields, contact alternatives, privacy note).
- `trust-content`: What the homepage shows to build trust (real work above the fold, process, FAQ, no unbacked claims).
- `local-seo`: Metadata, structured data and URL hygiene for Austrian local search.
- `site-performance`: Asset delivery rules (compiled CSS, fonts, scripts, images, no-JS visibility, reduced motion).

### Modified Capabilities
- none (no existing specs)

## Impact

- `index.html`, `assets/js/app.js`, `assets/css/styles.css`, `assets/css/fonts.css`, `assets/fonts/*` (new WOFF2), new `assets/css/tailwind.css` + `tailwind/` build input, `referenzen/*/index.html`, `pages/*.html`, `sitemap.xml`, new `vercel.json`.
- Third-party requests drop by one (cdn.tailwindcss.com). Formspree, GSAP (cdnjs), GoatCounter and Vercel Analytics stay.
- Generated CSS must be rebuilt when Tailwind classes change (`npx tailwindcss@3.4.17 -c tailwind/tailwind.config.js -i tailwind/input.css -o assets/css/tailwind.css --minify`).
