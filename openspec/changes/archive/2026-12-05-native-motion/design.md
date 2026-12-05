## Concept: "native motion"

Motion is a quiet layer on top of a page that is fully usable without it. The browser does the work: CSS transitions/animations on `transform` and `opacity` only, `IntersectionObserver` for "is it on screen", scroll-driven CSS animations for anything tied to scroll position. No animation library, no scroll listeners, no layout reads in scroll handlers.

## Contract (shared by all packages)

### Bootstrapping
- Every page keeps the inline `<script>document.documentElement.classList.add('js')</script>` in `<head>`. No `body { opacity: 0 }` gate anywhere.
- Every page loads `/assets/css/motion.css` (after tailwind.css) and `/assets/js/motion.js` with `defer`.
- `motion.js` adds `motion-ready` to `<html>` when it has started. `motion.css` contains a failsafe: if `motion-ready` is missing, hidden reveal elements become visible after 1.5 s via a CSS animation (`animation: mo-failsafe 0s 1.5s forwards`).
- `prefers-reduced-motion: reduce`: `motion.css` shows everything, no transitions, no keyframes; `motion.js` reveals everything at once and does not start observers.

### Reveal attributes
- `data-reveal` on an element = reveal once when it enters the viewport. Values: `""`/`up` (translateY 24px to 0 + fade), `fade` (fade only), `scale` (scale .96 to 1 + fade), `left` (translateX -24px), `right` (translateX 24px).
- Hidden state applies only under `html.js` and only while the element lacks `.is-in`.
- Visible state class: `is-in`. Never removed again (no reverse).
- `data-reveal-group` on a parent: its `[data-reveal]` descendants get `--mo-i` (0,1,2,…) set by JS; CSS delay = `calc(var(--mo-i, 0) * 70ms)`, capped at 6 steps (max 420 ms).
- Trigger line: one IntersectionObserver, `rootMargin: '0px 0px -10% 0px'`, `threshold: 0`. Same on all breakpoints. Elements already in the viewport at start reveal in the first frame without transition delay > 0.
- Durations: 600 ms, easing `cubic-bezier(.2,.7,.2,1)`. Distance 24px desktop, 16px below 768px.
- `will-change` only during the transition (set via `.is-in` transition, removed by `transitionend`), never permanently.

### Hero
- `data-hero-item` on hero badge, h1, lead text, CTA row, mockup. Pure CSS keyframe `mo-hero-in` (translateY 16px + opacity from .001), stagger via `style="--mo-i:N"`, runs on page load without JS. The h1 animates translate only (no opacity), so LCP is not delayed.
- No split text.

### Scroll-linked (progressive enhancement)
- `data-parallax="slow|fast"`: inside `@supports (animation-timeline: view())` a keyframe moves `translate` by ±40px/±80px over `animation-timeline: view()`. Without support: static. Only on non-blurred elements.
- Hero mockup may get `data-hero-scroll`: scale 1 to .96 and slight fade while the hero scrolls out (`animation-timeline: scroll()`/`view()`), same `@supports` guard.

### Decorative layers
- Background glows: elements with class `mo-glow` (plus position/size utilities) render a static `radial-gradient` (no `filter: blur`). They do not animate.
- `.marquee-container` keeps the CSS marquee; JS adds `is-paused` (animation-play-state: paused) while it is off screen.
- No `animate-bounce`, `animate-ping`, `animate-glow` on the homepage.

### Hover
- Class `mo-lift` on cards: inside `@media (hover: hover) and (pointer: fine)` a 200 ms transform `translateY(-4px)` plus border/shadow change on hover. No JS tilt.

### Nav
- `motion.js` toggles `is-scrolled` on `nav[data-nav]` via an IntersectionObserver on a 1px sentinel at the top of `<body>` (`#mo-top`, created by JS). CSS in `motion.css` styles `nav[data-nav].is-scrolled` (stronger background/shadow). No scroll listeners.

## File ownership
- P1 engine: `assets/js/motion.js`, `assets/css/motion.css`, `assets/js/app.js`, `assets/css/styles.css`.
- P2 homepage: `index.html`, `assets/css/tailwind.css` rebuild if classes change.
- P3 case studies: `referenzen/*/index.html`, `assets/js/case-reveal.js`, `assets/css/case-study.css`, `pages/*.html` (only if they load animation code).

## Decisions
- GSAP dropped: its value here was scroll-triggered fades, which IntersectionObserver + CSS do with zero download and live geometry.
- Scroll-driven CSS animations run off the main thread in Chromium and Safari 26+; Firefox gets static parallax, which is acceptable.
- Lenis/smooth scroll rejected: it hijacks native scrolling and adds input latency.
