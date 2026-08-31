# Component Language

## Governing rule

Components should reveal hierarchy, relationship, action, or semantic containment. They should not exist merely to make a page look designed.

| Component | v2 treatment | Avoid |
| --- | --- | --- |
| Button | Rectangular, 4px radius, 48px minimum height; oxblood primary, ruled secondary, text tertiary. | Pills, gradients, oversized shadows. |
| Link | Underline offset or directional rule; accent on hover/focus; descriptive text. | Button styling for ordinary navigation. |
| Navigation | Wordmark, restrained sans labels, thin boundary, compact active rule. | Floating rounded nav container. |
| Dropdown | Elevated surface, 1px rule, 4px radius, visible keyboard state. | Decorative mega-menu cards. |
| Mobile drawer | Full-height canvas, clear close control, large text links, focus containment. | Partial translucent sheet with hidden context. |
| Hero | Unboxed text-led opening; optional wide meaningful visual. | Split card hero, abstract gradient, feature badges. |
| Section header | Serif statement plus concise sans provenance or context. | Repeated eyebrow-title-description template on every section. |
| Feature item | Number/rule/title/copy in editorial columns. | Generic icon tile grid. |
| Card | Only for an independently selectable or reusable object. 1px rule, 4px radius, no default shadow. | Nested cards and uniform page-section cards. |
| Research/article | Provenance label, serif title, abstract, author/date, citation action. | SaaS content-card image treatment. |
| Book | Cover as the object, serif title, author, edition/reader action. | Decorative lifestyle mockup. |
| CTA | Strong statement plus one or two explicit actions, separated by rule or inverse band. | Multi-button conversion panel. |
| Form/input | 48px target, surface fill, strong label, visible description/error association. | Placeholder-only label. |
| Quote | Serif italic text, source, vertical relationship rule. | Oversized quote-mark ornament. |
| Statistics | Large serif numeral with plain sans explanation and source. | Dashboard KPI tile. |
| Numbered sequence | Visible ordinal, rule, title, explanation; linear reading order. | Connected circles with decorative arrows. |
| Table | Open rows, strong column labels, responsive scroll or stacked descriptions. | Card around every row. |
| Diagram | Semantic nodes/connectors, caption, long description, source/version metadata. | Unlabeled decorative network. |
| Footer | Inverse institutional field, editorial columns, small legal/provenance text. | Large promotional sitemap card. |
| Banner | Full-width rule/surface change for material information. | Floating rounded alert. |
| Chip/pill | Reserved for compact status/filter semantics. | Category decoration and navigation. |

## Interaction

Hover may change color, rule weight, or translate a directional cue by at most 2px. Focus uses a 3px outline with 3px offset. Motion is 120–180ms and removed under `prefers-reduced-motion`. Layout never moves on hover.

## Reusable v2 proof components

The package exports framework-neutral render helpers for editorial sections, publication references, buttons, and the operating loop. Consumers may build React adapters without changing semantic class names or token contracts.
