# WEB-0011 Handoff

WEB-0011 is authorized to migrate the public website to the v2 editorial identity, subject to human review of the proof and preservation of current approved content.

## Consume

- `tokens/editorial-v2.tokens.json`
- `styles/editorial-v2.css`
- `src/index.js` proof semantics and class names
- typography, layout, component, responsive, publication, and accessibility specifications
- `DESIGN-0007-WEB-0011-impact-matrix.md`

## Migration order

1. Add Source Serif 4 and Inter through root font variables with stable fallbacks.
2. Map Tailwind/CSS aliases to v2 semantic tokens while retaining v1 aliases.
3. Migrate shell/navigation/footer and validate mobile drawer behavior.
4. Migrate shared editorial primitives: headings, reading body, buttons, links, rules, figures, publication references.
5. Migrate homepage and one representative conceptual route.
6. Migrate research/book surfaces and long-form readers.
7. Migrate remaining public routes; remove obsolete page-local styles only after parity.
8. Update adoption, conformance, blueprint, and visual evidence.

## Non-negotiable boundaries

- Do not alter substantive public copy as part of visual migration.
- Do not migrate `correspondia-product`.
- Do not disable design conformance or website blueprint validation.
- Do not turn every section into a card or every label into a pill.
- Preserve publication routes, citations, figures, and accessible reading behavior.
- Do not mark v2 human-approved without explicit owner approval.

## WEB-0011 validation

Run install, test, build, design conformance, accessibility checks, link checks, and visual browser review at 320, 360, 390, 430, 768, 1024, and 1440px. Review keyboard navigation, reduced motion, 200% text scaling, 400% zoom/reflow, font loading, and CLS.
