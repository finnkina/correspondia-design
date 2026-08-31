# Typography System

## Family decision

| Role | Canonical family | Fallbacks | Rationale |
| --- | --- | --- | --- |
| Display | Source Serif 4 | Charter, Georgia, serif | Variable optical sizing, strong punctuation and italics, broad language support, OFL license, and sufficient range for display and publication use. |
| Reading | Source Serif 4 | Charter, Georgia, serif | A single editorial voice reduces font payload while supporting long-form research and books. |
| Interface | Inter | Source Sans 3, Aptos, system-ui, sans-serif | Clear controls, numerals, metadata, navigation, and diagram labels with variable-font support and broad browser reliability. |
| Mono | IBM Plex Mono | SFMono-Regular, Consolas, monospace | Identifiers, code, trace data, and machine-readable references only. |

The display family is not chosen to resemble the reference. Source Serif 4 wins on production durability, multilingual coverage, punctuation, numerals, italics, variable support, and reading quality.

## Responsive scale

Sizes use root-relative units and bounded `clamp()` expressions. Letter spacing is always `0`.

| Token | Family / weight | Desktop size / line-height | Mobile size / line-height | Max measure | Use |
| --- | --- | --- | --- | --- | --- |
| hero-display | Serif 520 | 5.75rem / 0.98 | 3rem / 1.02 | 15ch | Singular first-viewport statement. |
| h1 | Serif 520 | 4.5rem / 1.02 | 2.75rem / 1.06 | 18ch | Page title. |
| h2 | Serif 500 | 3.25rem / 1.08 | 2.25rem / 1.12 | 22ch | Major section. |
| h3 | Serif 520 | 2.25rem / 1.15 | 1.75rem / 1.2 | 28ch | Subsection. |
| h4 | Sans 650 | 1.25rem / 1.3 | 1.125rem / 1.35 | 36ch | Compact heading and bounded object title. |
| lead | Serif 400 | 1.625rem / 1.45 | 1.35rem / 1.5 | 44ch | Page introduction and conceptual statement. |
| body-large | Serif 400 | 1.25rem / 1.65 | 1.125rem / 1.65 | 60ch | Editorial explanatory copy. |
| body | Serif 400 | 1.0625rem / 1.72 | 1rem / 1.68 | 68ch | Long-form reading. |
| body-small | Sans 430 | 0.9375rem / 1.6 | 0.9375rem / 1.55 | 68ch | Supporting copy. |
| navigation | Sans 600 | 0.9375rem / 1.2 | 1rem / 1.2 | n/a | Navigation. |
| eyebrow | Sans 650 | 0.75rem / 1.3 | 0.75rem / 1.3 | n/a | Short provenance/category label; sentence case preferred. |
| metadata | Sans 480 | 0.8125rem / 1.45 | 0.8125rem / 1.45 | 72ch | Date, author, status, source. |
| caption | Sans 430 | 0.875rem / 1.55 | 0.875rem / 1.5 | 72ch | Figures and tables. |
| button | Sans 650 | 0.9375rem / 1 | 1rem / 1 | n/a | Commands. |
| diagram-label | Sans 650 | 0.8125rem / 1.25 | 0.8125rem / 1.25 | 22ch | Nodes and connectors. |
| pull-quote | Serif 450 italic | 2.25rem / 1.25 | 1.625rem / 1.35 | 30ch | Rare, consequential quotation. |
| citation | Sans 430 | 0.8125rem / 1.55 | 0.8125rem / 1.5 | 78ch | Citation and reference text. |

## Rules

- Display text may wrap; headings are not forced into one line.
- Body copy defaults to serif on public editorial and publication surfaces. Product body copy remains sans.
- Interface text never uses display styling.
- A page uses at most three high-emphasis serif sizes before hierarchy becomes noisy.
- Italics are reserved for publication titles, terms under discussion, and quotations.
- All text survives 200% browser zoom without clipping or horizontal scrolling.
