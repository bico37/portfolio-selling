# trust-content Specification

## Purpose

Defines what the homepage shows to earn trust from Austrian SME decision makers without invented proof.

## Requirements

### Requirement: No unbacked claims
The site SHALL NOT display results, popularity or testimonial signals that are not backed by verifiable facts.

#### Scenario: Hero mockup
- **WHEN** the hero renders
- **THEN** no element claims rising enquiries or similar results, and no fake interactive button is rendered

#### Scenario: Pricing highlight
- **WHEN** the recommended package is highlighted
- **THEN** the badge expresses a recommendation, not popularity

### Requirement: Real work above the fold
The hero mockup SHALL show a screenshot of a real reference project instead of placeholder content.

#### Scenario: Desktop visitor
- **WHEN** the homepage loads at 1440 px
- **THEN** the browser mockup shows the Friseur Worbis website screenshot with descriptive alt text

### Requirement: Process and FAQ
The homepage SHALL explain the project process in four steps and answer common buying questions, using only facts already stated on the site (pricing notes, packages, contact promise).

#### Scenario: Visitor unsure about running costs
- **WHEN** the visitor opens the FAQ entry about running costs
- **THEN** it states that domain, hosting and maintenance are billed separately, as in the pricing note

### Requirement: Case studies are not dead ends
Every case study SHALL link to the enquiry form and to the other case studies.

#### Scenario: End of fitness concept study
- **WHEN** the visitor reaches the end of the fitness concept page
- **THEN** links to the other references are shown
