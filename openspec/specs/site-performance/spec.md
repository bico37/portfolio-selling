# site-performance Specification

## Purpose

Defines how assets are delivered so pages render fast on mobile and stay usable without JavaScript or with reduced motion.

## Requirements

### Requirement: No runtime CSS compilation
Pages SHALL load a prebuilt Tailwind stylesheet and SHALL NOT load `cdn.tailwindcss.com`.

#### Scenario: Network panel
- **WHEN** any page loads
- **THEN** no request goes to cdn.tailwindcss.com and the rendering matches the previous design

### Requirement: Content visible without JavaScript
The homepage SHALL be visible when JavaScript is disabled or fails.

#### Scenario: JavaScript disabled
- **WHEN** the homepage loads with JavaScript disabled
- **THEN** body content is visible

### Requirement: Efficient fonts and images
Self-hosted fonts SHALL be WOFF2, the main weights SHALL be preloaded, below-the-fold images SHALL be lazy-loaded, and LCP preload hints SHALL match the image `sizes`.

#### Scenario: Portrait image
- **WHEN** the homepage loads
- **THEN** the portrait image is not requested with high priority

### Requirement: Reduced motion respected
With `prefers-reduced-motion: reduce`, decorative looping animations and GSAP scroll animations SHALL be disabled and content SHALL be visible.

#### Scenario: Reduced motion user
- **WHEN** the homepage loads with reduced motion
- **THEN** the marquee, ping and glow animations do not run
