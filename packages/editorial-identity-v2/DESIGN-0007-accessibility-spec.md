# Accessibility Specification

Target: WCAG 2.2 AA for web surfaces, with AAA contrast for primary reading combinations where practical.

## Requirements

- Normal text contrast ≥ 4.5:1; large text ≥ 3:1; meaningful non-text boundaries ≥ 3:1.
- Focus indicator: 3px `focus` outline, 3px offset, visible on canvas, surface, inverse, and accent contexts.
- Keyboard order follows semantic source order. Drawers, dialogs, dropdowns, and menus implement established focus behavior.
- Minimum interactive target 44×44px; 48px is the default control height.
- Public body copy is at least 16px; metadata is at least 13px and never used for essential instructions alone.
- Reading line length is 45–75 characters; canonical body measure is 68ch.
- Text reflows without loss at 400% zoom and respects user font scaling.
- Icons have text labels or accessible names. Decorative icons are hidden.
- Diagrams include title, caption, structured text alternative, ordered semantics, and source/version metadata.
- Tables use real headers and captions; responsive alternatives preserve relationships.
- Error messages identify the field, problem, and correction; color is secondary.
- `prefers-reduced-motion` removes non-essential transition and animation.
- Print and inverse contexts preserve contrast and do not rely on background color.

## Typography safeguards

Serif display does not use ultra-thin weights. Italic paragraphs are prohibited. Heading wraps are allowed. Letter spacing remains 0. Hyphenation is opt-in for publication columns and must be language-aware.

## Manual review still required

Automated checks cannot certify editorial reading comfort, screen-reader diagram comprehension, drawer focus containment, or zoom behavior. WEB-0011 must include keyboard, screen-reader spot checks, and visual review at the specified widths.
