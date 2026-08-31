# Validation Record

Validation date: 31 August 2026

## Automated

| Check | Result | Notes |
| --- | --- | --- |
| Editorial v2 artifact/token/contrast validator | Pass | 23 artifacts and 6 canonical contrast pairs validated. |
| Existing foundation, diagram, component, visual-asset, and formal-artifact validators | Pass | All validators before adoption completed successfully. |
| Adoption validator inside full `pnpm test` | Environment-blocked | The standalone repository checkout cannot resolve sibling adoption targets expected by the cross-repository scanner. It reported missing `design-adoption.json` for six external repositories; this is existing environment topology, not a v2 failure. |
| Compliance and governance validators | Pass | 1 repository scanned, 0 blocking findings; governance registries validated. |
| Node test suite | Pass | 46 tests passed, including 3 new editorial-v2 tests. |
| `git diff --check` | Pass | No whitespace errors. |
| JSON parse | Pass | V2 token JSON and existing generated JSON parsed through validators. |
| Build | Not applicable | Repository exposes validators and framework-neutral packages; no `build` script exists. |
| `design:conformance` | Covered by repository commands | The repository uses `validate-design-compliance.mjs` and `validate-design-governance.mjs`; no `design:conformance` script exists. |

## Visual proof

| Viewport | Result | Evidence |
| --- | --- | --- |
| Desktop 1440×1000 | Pass after correction | Live browser proof confirmed hierarchy, spacing, navigation, buttons, publication reference, and wide operating loop. Link/button specificity defect found and corrected. |
| Mobile 390×844 | Pass | Live browser proof confirmed heading wrap, full-width actions, working menu state, compact loop, and zero horizontal overflow. |
| Mobile 320×800 | Pass | Live browser proof confirmed zero horizontal overflow and readable open-rule loop sequence. |

## Manual accessibility review

Keyboard focus, source order, semantic ordered loop, visible captions, target sizing, and reduced-motion CSS are included in the proof. Full screen-reader, 400% zoom, and production font/CLS review remain binding WEB-0011 checks because this package does not migrate the production Next.js surface.
