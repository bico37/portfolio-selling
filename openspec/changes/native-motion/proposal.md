## Why

The site's motion feels laggy and reveals fire at the wrong moment.

Root causes found in the audit (Dec 2026):
- `assets/js/app.js` (1300 lines) drives everything with GSAP + ScrollTrigger from cdnjs. The whole `body` stays at `opacity: 0` until those scripts load (fallback 2.5 s), so first paint waits on a third-party CDN.
- ScrollTrigger measures trigger positions once at init, before web fonts, lazy images and the Studioplan video change the layout. Later sections then reveal too early or too late.
- `toggleActions: 'play none none reverse'` hides content again when scrolling back up, and desktop and mobile use different start lines (75–95 %).
- Large `blur-[100px]`/`blur-3xl` layers are moved with `scrub` parallax and an endless `animate-glow` / `animate-bounce` / `animate-ping` run on top. Each frame repaints huge blurred areas, which drops frames on laptops and phones.
- Split text wraps every hero word in an `inline-block` span with permanent `will-change`, creating many layers.
- Many cards use `backdrop-blur`, which is expensive over scrolling content.
- `referenzen/studioplan/index.html` still uses the Tailwind Play CDN (runtime CSS compilation).

## What Changes

- Replace GSAP/ScrollTrigger with a small dependency-free motion layer: CSS transitions for reveals, one `IntersectionObserver` (live geometry, so no stale trigger positions), CSS scroll-driven animations (`animation-timeline: view()`) for parallax as progressive enhancement.
- Reveals play once, from one shared trigger line on all breakpoints; content above the fold is never hidden.
- Remove the body fade gate; the page paints immediately. The hero intro is a short pure-CSS entrance.
- Replace animated blur layers by static radial gradients; remove endless decorative animations except the marquee, which pauses when off screen.
- Hover effects (lift/tilt) become CSS only and run only on devices with a fine pointer.
- Case-study pages use the same motion layer; Studioplan moves to the compiled Tailwind stylesheet.
- `prefers-reduced-motion: reduce` turns all motion off.

## Impact

- Code: `assets/js/app.js` (animation part removed, form/menu kept), new `assets/js/motion.js`, new `assets/css/motion.css`, `assets/css/styles.css`, `index.html`, `referenzen/*/index.html`, `assets/js/case-reveal.js` (removed), `assets/css/case-study.css`, `assets/css/tailwind.css` (rebuild).
- No external script requests for animation anymore (-2 cdnjs requests, about 70 KB JS).
- Specs: new capability `site-motion`.
