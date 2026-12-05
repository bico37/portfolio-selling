## 1. P1 Motion engine (owner: worker engine)
- [ ] 1.1 Create `assets/css/motion.css` with reveal, hero, parallax, glow, hover, nav, failsafe and reduced-motion rules per design contract
- [ ] 1.2 Create `assets/js/motion.js` (reveal observer, groups, marquee pause, nav sentinel, reduced motion)
- [ ] 1.3 Remove GSAP animation code from `assets/js/app.js`, keep form, menu, package preselect and year logic
- [ ] 1.4 Remove obsolete keyframes from `assets/css/styles.css` (keep marquee)

## 2. P2 Homepage markup (owner: worker home)
- [x] 2.1 Remove body opacity gate and the GSAP/ScrollTrigger script tags; load motion.css and motion.js
- [x] 2.2 Mark hero items with `data-hero-item` and reveal targets with `data-reveal` / `data-reveal-group`
- [x] 2.3 Replace blurred glow layers with `mo-glow`; remove `animate-bounce`, `animate-ping`, `animate-glow`
- [x] 2.4 Add `mo-lift` to cards, `data-nav` to nav, reduce card `backdrop-blur`
- [x] 2.5 Rebuild `assets/css/tailwind.css` if Tailwind classes changed (rebuild deferred to integration)

## 3. P3 Case-study pages (owner: worker cases)
- [x] 3.1 Switch `cs-reveal` to `data-reveal` and load motion.css/motion.js on all `referenzen/*` pages; delete `assets/js/case-reveal.js` and its CSS
- [x] 3.2 Replace the Tailwind Play CDN on `referenzen/studioplan/index.html` with the compiled stylesheet and rebuild `assets/css/tailwind.css`

## 4. Integration (owner: orchestrator)
- [ ] 4.1 Browser check desktop and mobile: no console errors, reveals fire on entry, nothing hidden after scrolling back, no GSAP requests
- [ ] 4.2 Deploy to production and verify the live site
