# Responsive Design Specification

Mobile is a designed editorial surface, not a compressed desktop canvas.

## Navigation

- Under 64rem: wordmark left, 44×44px menu button right, no exposed desktop links.
- Drawer occupies the viewport, preserves the canvas color, traps focus, closes on Escape, and returns focus to the trigger.
- At 64rem+: inline navigation with a restrained active rule and a separate primary command.

## Surface behavior

| Surface | 320–430px | Tablet | Desktop |
| --- | --- | --- | --- |
| Hero | Single column, 3rem maximum display, full-width commands, meaningful media below copy. | Single or 5/3 split where measure survives. | Asymmetric grid or unboxed full-width statement. |
| Operating loop | Vertical ordered sequence. | Vertical or two-row sequence. | Elliptical loop with semantic source order. |
| Feature sets | Ruled list with ordinals. | Two columns if items remain readable. | Editorial columns, not equal-height cards by default. |
| Research/book | Cover or provenance first, then title/abstract. | Two-column object/detail. | Offset object/detail or index rows. |
| CTA | Statement, then stacked full-width actions. | Inline actions if labels fit. | Statement/action split with rule. |
| Footer | Stacked groups with visible headings. | Two columns. | Three editorial columns. |
| Form | Labels above, 48px controls, no side-by-side critical fields. | Selective paired fields. | Grid where reading order remains clear. |

## Tested widths

- 320px: 16px gutters, no horizontal overflow, smallest supported display wrap.
- 360px and 390px: primary mobile composition.
- 430px: wider mobile without premature two-column layouts.
- 768px: tablet stack and navigation transition remains mobile.
- 1024px: desktop navigation and editorial grid may activate.
- 1440px and above: content width caps; typography does not expand indefinitely.

## Interaction and accessibility

Touch targets are at least 44×44px. Visible focus is retained in drawer and fixed composers. Content reflows at 400% zoom. Motion-based changes have a no-motion equivalent. Sticky elements must not obscure focused content or the final paragraph.
