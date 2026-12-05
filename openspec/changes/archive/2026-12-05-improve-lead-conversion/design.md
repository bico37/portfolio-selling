## Context

Static HTML site (no build), deployed by Vercel from `main`. Tailwind classes are compiled in the browser by the Play CDN; GSAP + ScrollTrigger animate the homepage. One person runs the business, so changes must stay maintainable by hand.

## Goals / Non-Goals

**Goals:** fewer steps to an enquiry on mobile, trust from real work and clear process, local SEO signals, faster first render, WCAG fixes that do not change the look.

**Non-Goals:** redesign, new framework or bundler, new marketing claims, testimonials, legal text rewrite (Datenschutz gaps are reported, not drafted), production deploy.

## Decisions

- **Compile Tailwind with the v3 CLI and commit the output.** Same major version as the CDN (3.4.17), so utilities render identically. Output `assets/css/tailwind.css` is linked where the CDN script was, last in `<head>`, to keep today's cascade (CDN styles were injected last). No `package.json` with a `build` script, so Vercel keeps serving the folder as static files. Alternative (keep CDN) rejected: 123 KB JS and ~1.6 s render delay on mobile.
- **Keep the fade-in, add fallbacks.** `body{opacity:0}` stays only when JS runs (`.js` class set inline); a `<noscript>` style and a 2.5 s timeout guarantee visibility.
- **Package preselection via `data-package`** on CTA links, handled in `app.js`; no new library.
- **Mobile menu as button + panel** toggled by `app.js`, closed on link click and Escape.
- **FAQ with `<details>`**: works without JS, keyboard accessible.
- **Hero mockup image**: reuse `assets/img/referenzen/friseur-worbis/hero-960.webp`; no new asset.
- **vercel.json**: `cleanUrls`, `trailingSlash: false`, redirect `/index.html` → `/`, basic security headers, long cache only for fonts.
- **Contrast**: small grey text moves from slate-500/600 to slate-400. Orange CTA gradient stays (brand); noted as remaining AA gap.

## Risks / Trade-offs

- Compiled CSS can miss classes added later by hand → documented rebuild command; the config scans all HTML and JS.
- `cleanUrls` changes `/pages/impressum.html` to `/pages/impressum` with a redirect; old links keep working through the 308.
- Showing the phone number visibly is a business choice; it is already public in the structured data.
