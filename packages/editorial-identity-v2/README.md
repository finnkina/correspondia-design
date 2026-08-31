# DESIGN-0007 Editorial Identity and Design System v2

Status: `DESIGN-CANDIDATE — READY FOR WEB-0011 CONSUMPTION`

Issue: [finnkina/correspondia-design#1](https://github.com/finnkina/correspondia-design/issues/1)

This package establishes the governed editorial-identity evolution of the Correspondia Design System. It proves a visual thesis of **contemporary intellectual institution × AI-native technology company** without migrating the production website.

## Identifier lineage

The repository already contains an earlier package named `DESIGN-0007` for design governance and certification. That authority is retained unchanged. This package uses the stable namespace `editorial-identity-v2` and records the collision rather than replacing history.

## Canonical decisions

- Display and reading: Source Serif 4, with Charter and Georgia fallbacks.
- Interface: Inter, with Source Sans 3, Aptos, and system fallbacks.
- Identity palette: warm ivory, charcoal, oxblood, warm stone, and muted grey-brown.
- Composition: typography, whitespace, thin rules, and editorial grids before cards.
- Operating loop: circular/elliptical on wide surfaces; semantic numbered sequence on narrow surfaces and in print when needed.
- Product boundary: shared identity and semantic foundations; denser sans-led operational product UI.

## Artifact index

- [Design thesis](DESIGN-0007-design-thesis.md)
- [Reference abstraction](DESIGN-0007-reference-abstraction.md)
- [Typography system](DESIGN-0007-typography-system.md)
- [Color system](DESIGN-0007-color-system.md)
- [Spacing and layout](DESIGN-0007-spacing-layout-system.md)
- [Component language](DESIGN-0007-component-language.md)
- [Operating-loop visual system](DESIGN-0007-operating-loop-visual-system.md)
- [Responsive specification](DESIGN-0007-responsive-design-spec.md)
- [Public/product boundary](DESIGN-0007-public-product-boundary.md)
- [Research and publication patterns](DESIGN-0007-research-publication-patterns.md)
- [Accessibility specification](DESIGN-0007-accessibility-spec.md)
- [Performance and font strategy](DESIGN-0007-performance-font-strategy.md)
- [Token migration map](DESIGN-0007-token-migration-map.md)
- [Component migration map](DESIGN-0007-component-migration-map.md)
- [Complete v2 specification](DESIGN-0007-design-system-v2-spec.md)
- [WEB-0011 handoff](DESIGN-0007-WEB-0011-handoff.md)
- [Website compatibility audit](DESIGN-0007-WEB-0011-impact-matrix.md)
- [Validation record](DESIGN-0007-validation-record.md)
- [Machine-readable tokens](tokens/editorial-v2.tokens.json)
- [Framework-neutral CSS](styles/editorial-v2.css)
- [Reusable render helpers](src/index.js)
- [Representative proof](proof/index.html)

## Scope boundary

This package authorizes WEB-0011 to consume the system. It does not migrate `correspondia-www`, redesign the authenticated workspace, or supersede human brand approval.
