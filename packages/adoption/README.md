# Cross-Repository Design Adoption

Version: 0.1.0  
Status: active  
Owner: Correspondia Design Program  
Governing issue: DESIGN-0006

## Purpose

This package governs adoption of the Correspondia Design System across active Correspondia repositories.

It records repository classification, package consumption, visual drift, accessibility review, diagram/template adoption, approved exceptions, migration backlog, and certification readiness.

## Canonical Inputs

- DESIGN-0001A brand and visual-language research.
- DESIGN-0001B canonical visual identity.
- DESIGN-0001 design-system foundation.
- DESIGN-0002 component library.
- DESIGN-0003 visual assets.
- DESIGN-0004 diagram language.
- DESIGN-0004A diagram semantics registry.
- DESIGN-0004B diagram conformance runtime.
- DESIGN-0004C diagram template library.
- DESIGN-0005 formal artifact system.

## Outputs

- `generated/DESIGN-ADOPTION-ARCHITECTURE.md`
- `generated/DESIGN-ADOPTION-MATRIX.md`
- `generated/DESIGN-DRIFT-STANDARD.md`
- `generated/DESIGN-CONSUMPTION-STANDARD.md`
- `generated/DESIGN-MIGRATION-GUIDE.md`
- `generated/DESIGN-CONFORMANCE-DASHBOARD.md`
- `generated/ECOSYSTEM-BASELINE-REPORT.md`
- `generated/CONSUMER-VERIFICATION.md`
- `generated/DESIGN-0006-COMPLETION-REPORT.md`
- `repository-adoption-reports/`

## Validation

Run:

```bash
npm run adoption:validate
```

The validator confirms every active repository has a `design-adoption.json` manifest pinned to the current canonical design release, records approved exceptions, and regenerates the adoption dashboard and per-repository reports.

## Boundary

DESIGN-0006 is adoption and migration governance. It does not redesign the visual language, change design tokens, redefine component semantics, rewrite diagrams, or certify the whole design ecosystem. DESIGN-0007 owns certification.

