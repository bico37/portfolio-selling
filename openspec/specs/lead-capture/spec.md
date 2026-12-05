# lead-capture Specification

## Purpose

Defines how a visitor of bergmair-digital.at reaches and completes an enquiry, on every device, with as little friction as possible.

## Requirements

### Requirement: Enquiry CTA reachable on every viewport
The site SHALL show an enquiry call to action in the header on all viewport widths, and the homepage SHALL provide section navigation on mobile through an accessible menu toggle.

#### Scenario: Phone visitor on homepage
- **WHEN** the homepage is opened at 375×812
- **THEN** the header shows a visible link to `#kontakt` and a menu button with `aria-expanded` and `aria-controls`
- **AND** the primary hero CTA is visible without scrolling

#### Scenario: Phone visitor on a case study
- **WHEN** a case study is opened at 375 px width
- **THEN** the header shows a link to `/#kontakt`

### Requirement: Package selection carries into the form
Each package button SHALL preselect the matching option of the form's "Worum geht es?" select, and the options SHALL match the package names.

#### Scenario: Visitor chooses CMS Website
- **WHEN** the visitor activates "Jetzt anfragen" on the CMS Website card
- **THEN** the page scrolls to the form and the select shows "CMS Website"

### Requirement: Accessible, honest enquiry form
Every form control SHALL have a programmatically associated label and suitable `autocomplete`. The form SHALL offer an optional phone field. The note under the form SHALL describe processing truthfully and link to the Datenschutzerklärung.

#### Scenario: Screen reader user
- **WHEN** a screen reader focuses the name input
- **THEN** it announces "Ihr Name"

### Requirement: Direct contact alternatives
The contact section SHALL show e-mail and telephone as clickable `mailto:` and `tel:` links using the same data as the structured data.

#### Scenario: Visitor prefers calling
- **WHEN** the visitor taps the phone number on a phone
- **THEN** the dialer opens with +43 660 2512933

### Requirement: Useful confirmation page
The success page SHALL explain the next step, offer e-mail and phone fallback, link back to references, and not be indexed.

#### Scenario: Form sent
- **WHEN** the form is submitted successfully
- **THEN** the success page renders without raw Markdown and contains `<meta name="robots" content="noindex">`
