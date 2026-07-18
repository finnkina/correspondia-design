# Typography Package

Version: 0.1.0  
Canonical decision: DESIGN-0001B Typography Decision

## Families

| Role | Family Stack | Use |
| --- | --- | --- |
| Primary | `Inter, Source Sans 3, Aptos, system-ui, sans-serif` | Product, website, docs, reports, presentations. |
| Secondary | `Source Serif 4, Charter, Georgia, serif` | Publications, books, long-form essays, ceremonial openings. |
| Monospace | `IBM Plex Mono, SFMono-Regular, Consolas, monospace` | Identifiers, metadata, traces, schemas, code-adjacent examples. |

## Hierarchy

| Style | Use |
| --- | --- |
| Display | Homepage and keynote thesis moments. |
| Heading | Major sections. |
| Title | Panels, report sections, document subsections. |
| Subtitle | Supporting narrative and deck subtitles. |
| Body | Default reading text. |
| Caption | Figures, tables, labels, evidence notes. |
| Code | Identifiers, traces, schemas. |
| Executive Report | Dense but readable leadership material. |
| Publication | Long-form research and book text. |

## Rules

- Letter spacing is `0`.
- Do not scale font size directly with viewport width except approved `clamp()` display usage.
- Monospace is not a primary brand voice.
- Serif is a controlled editorial voice, not the default UI face.

