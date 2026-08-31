# Spacing and Layout System

## Spatial scale

The base unit is 4px. Component spacing uses 4, 8, 12, 16, 24, and 32px. Editorial rhythm uses 32, 48, 64, 96, 128, and 160px.

## Widths

| Token | Value | Purpose |
| --- | --- | --- |
| reading | `68ch` | Long-form body copy. |
| reading-narrow | `52ch` | Lead copy and compact arguments. |
| editorial | `80rem` | Standard public page grid. |
| wide | `96rem` | Diagrams and full editorial compositions. |
| full | `100%` | Bands and controlled full-bleed media. |

## Grid grammar

- Desktop: 12-column grid, 32px gutters, content may span asymmetrically 7/5 or 8/4.
- Tablet: 8-column grid, 24px gutters.
- Mobile: 4-column grid, 20px outer padding at 360–430px and 16px at 320px.
- Reading text stays aligned to a stable vertical axis even when figures become wide or full bleed.
- A section may change background or use a rule, but should not float as a decorative card.

## Vertical rhythm

- Major section padding: 128px desktop, 96px tablet, 72px mobile.
- Hero padding: 144px desktop, 104px tablet, 80px mobile; the next section remains perceptible where a hero is used.
- Paragraph spacing: 1em; heading-to-copy spacing: 0.6–0.8em.
- Figures: 48–72px separation from adjacent argument, with caption immediately below.
- Thin rules may bridge sections when continuity matters.

## Full bleed and asymmetry

Full-bleed treatment is reserved for a primary diagram, image, or inverse statement. Asymmetry should establish reading sequence: a narrow provenance rail beside a wider argument, or a figure offset from the text axis. It must collapse into source-order reading on mobile.

## Breakpoints

| Name | Minimum | Behavior |
| --- | ---: | --- |
| compact | 0 | Single column; linear diagrams; full-width actions. |
| medium | 48rem | Two-column editorial options; tablet navigation. |
| large | 64rem | 12-column grid; persistent public navigation. |
| wide | 90rem | Wider gutters and diagram canvas; type does not continue scaling. |

Cards remain 8px radius or less. Rules and spacing are preferred over containment.
