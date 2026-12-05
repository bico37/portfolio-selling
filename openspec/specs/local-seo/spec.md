# local-seo Specification

## Purpose

Defines metadata, structured data and URL rules so the site ranks for local Austrian web design searches.

## Requirements

### Requirement: Local intent in key metadata
The homepage title, meta description and visible hero eyebrow SHALL contain "Webdesign" and "Linz".

#### Scenario: Search snippet
- **WHEN** a crawler reads the homepage
- **THEN** the `<title>` starts with "Webdesign Linz"

### Requirement: Accurate structured data
The homepage JSON-LD SHALL describe a `ProfessionalService` with founder, logo, `sameAs`, address and telephone matching visible content, and SHALL NOT contain guessed coordinates.

#### Scenario: Rich result test
- **WHEN** the JSON-LD is parsed
- **THEN** it is valid JSON and contains no `geo` property

### Requirement: One URL per page
`/index.html` and trailing-slash variants SHALL redirect permanently to the canonical URL.

#### Scenario: Duplicate URL
- **WHEN** `/referenzen/friseur-worbis/` is requested
- **THEN** the response is a permanent redirect to `/referenzen/friseur-worbis`

### Requirement: Correct document outline on legal pages
Legal and success pages SHALL have exactly one `<h1>` and `lang="de-AT"`.

#### Scenario: Impressum
- **WHEN** the Impressum is parsed
- **THEN** its page heading is an `<h1>`
