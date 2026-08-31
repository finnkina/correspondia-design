# WEB-0011 Website Compatibility Audit

Audit basis: local `correspondia-www` Next.js 16 / React 19 checkout inspected read-only on 31 August 2026. The checkout contains unrelated modifications; DESIGN-0007 did not change it.

| Surface | Current pattern | V2 impact | WEB-0011 action | Risk |
| --- | --- | --- | --- | --- |
| `src/app/globals.css` | V1 CSS variables, Tailwind utilities, visual loop styling, rounded card language. | High | Layer v2 variables, fonts, editorial utilities, loop responsive form; remove page-local raw values only after parity. | Broad cascade and visual regression. |
| `src/app/layout.tsx` | Root `cds-root`, global CSS, metadata/analytics. | Medium | Load Source Serif 4 and Inter via `next/font`; expose variables; preserve metadata and scripts. | Font CLS and metadata regression. |
| `src/components/DesignSystem.tsx` | Registry attribute helpers, semantic icon/illustration, diagram container. | Medium | Preserve governed IDs; add editorial figure/provenance variants; avoid rounded icon containers by default. | Registry drift if identifiers are bypassed. |
| `src/components/PublicShell.tsx` | Public shell, navigation, composer, login handoff. | High | Apply v2 canvas, header/drawer, reading offsets, stable fixed composer spacing. Preserve auth behavior. | Mobile overlap, focus containment, route behavior. |
| `src/components/Marketing.tsx` | Page hero, `SimpleCard`, `DarkPanel`, system visual, repeated card grids. | High | Replace repeated card/panel composition with editorial sections, feature rows, rules, and v2 operating loop. Preserve data and routes. | Largest generic-SaaS source; easy to over-migrate content. |
| `src/components/SiteFooter.tsx` | Dark three-column footer with button pair. | Medium | Use inverse institutional field, serif statement, restrained links/provenance; preserve routes. | Contrast and mobile stacking. |
| Article components | Article cards, header/body, related content, newsletter CTA. | High | Adopt publication header, 68ch serif body, citation/note/figure/table patterns, ruled related references. | Long-form typography and existing reader behavior. |
| Research components | Publication layout/header/card, citation, figure, table, tools, section navigation. | High | Map each to v2 research patterns; retain real semantic elements and citations. | Accessibility, sticky tools, responsive tables. |
| Organizational Intelligence routes | Long editorial explanation, visual, contextual/evidence references. | Medium | Apply v2 typography/rhythm and operating-loop treatment; preserve approved copy/assets and layer order. | Copy drift and over-framing. |
| AI-Native Transformation routes | Long service narratives, figures, lists, next-direction surfaces. | Medium | Use editorial sections, numbered sequences, restrained CTA bands, semantic lists. | Consultancy-template appearance if cards remain. |
| Tailwind preset / design imports | Vendored canonical package plus local aliases. | High | Vendor the approved v2 release, update adoption metadata, map aliases, retain compatibility period. | Snapshot/version divergence. |
| Conformance and blueprint tests | Design adoption/compliance and website-specific tests. | High | Extend rules for v2 tokens/components and prohibited patterns; never weaken existing assertions. | False green if scanners ignore v2. |

## Existing overuse findings

- `Marketing.tsx` repeatedly applies rounded cards, shadows, icon containers, hover translation, and dark panels.
- Hero and section patterns are componentized around SaaS-style promotional composition.
- The operating-loop visual is semantically strong but visually layered and complex; v2 should simplify it to an ordered explanatory form.
- The footer and buttons use the current governance blue/teal identity rather than the proposed oxblood editorial identity.

## Compatibility conclusion

The site architecture is suitable for migration: it already centralizes global styles, design registry attributes, shared shell, shared marketing components, and validation. WEB-0011 should evolve those seams rather than rewrite page routes or bypass the vendored package.
