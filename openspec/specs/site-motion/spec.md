# site-motion Specification

## Purpose

Defines how pages animate: dependency-free reveals and scroll effects that never block first paint, fire at a consistent trigger line, stay smooth while scrolling and respect reduced motion.

## Requirements

### Requirement: Dependency-free motion
Pages SHALL animate without third-party animation libraries and SHALL animate only `transform` and `opacity`.

#### Scenario: Network panel
- **WHEN** the homepage loads
- **THEN** no request goes to cdnjs.cloudflare.com for GSAP or ScrollTrigger

### Requirement: Immediate first paint
The body SHALL NOT be hidden while scripts load, and content above the fold SHALL be visible without waiting for JavaScript.

#### Scenario: Slow script
- **WHEN** `motion.js` loads late or fails
- **THEN** the hero is visible at first paint and all reveal elements are visible after at most 1.5 s

### Requirement: Consistent reveal trigger
Reveal elements SHALL reveal once, when their top edge crosses 90 % of the viewport height, with the same rule on all breakpoints, and SHALL stay visible afterwards.

#### Scenario: Layout shift after load
- **WHEN** fonts or lazy images change the page height after load
- **THEN** sections further down still reveal when they enter the trigger line

#### Scenario: Scrolling back up
- **WHEN** the visitor scrolls back above a revealed section
- **THEN** the section stays visible

### Requirement: Smooth scrolling performance
Scroll-linked effects SHALL run as CSS scroll-driven animations or not at all, and decorative glow layers SHALL NOT use animated `filter: blur`.

#### Scenario: Scrolling the homepage
- **WHEN** the visitor scrolls the homepage
- **THEN** no JavaScript scroll listener runs and no blurred layer is repainted per frame

### Requirement: Motion respects user preference
With `prefers-reduced-motion: reduce`, pages SHALL show all content without transitions, keyframes or scroll-linked effects.

#### Scenario: Reduced motion
- **WHEN** the visitor has reduced motion enabled
- **THEN** every reveal element is visible immediately and nothing moves on scroll
