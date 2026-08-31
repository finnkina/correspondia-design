# Correspondia Design System

Version: 0.1.0  
Status: foundation complete  
Canonical identity: Calm Intelligence  
Governance source: `correspondia-canon` DESIGN-0001B  
Implementation issue: `correspondia-canon` DESIGN-0001

## Purpose

This repository contains the production-ready foundation for the Correspondia Design System. It implements the canonical identity approved in DESIGN-0001B as reusable semantic tokens, theme exports, CSS variables, TypeScript exports, a Tailwind preset, documentation, validation, and reference examples.

Correspondia design exists to help organizations understand themselves. The design system makes intent, representations, decisions, evidence, memory, learning, governance, and adaptation legible across product interfaces, websites, documentation, reports, papers, presentations, and future applications.

## Packages

- [Tokens](packages/tokens/README.md) - canonical semantic token registry.
- [Themes](packages/themes/README.md) - light, dark, and print theme projections.
- [CSS](packages/css/README.md) - CSS variable package.
- [TypeScript](packages/typescript/README.md) - typed token exports.
- [Tailwind](packages/tailwind/README.md) - Tailwind preset.
- [Typography](packages/typography/README.md) - type hierarchy and publication/report styles.
- [Spacing](packages/spacing/README.md) - spacing, sizing, layout, and document scales.
- [Icons](packages/icons/README.md) - icon sizing and semantic icon rules.
- [Documentation](packages/documentation/README.md) - developer and governance documentation.
- [Examples](packages/examples/README.md) - validation reference implementations.
- [Diagram Semantics Runtime](packages/diagram-semantics-runtime/README.md) - renderer-neutral manifest validation, semantic resolution, sidecar generation, accessibility generation, SVG metadata enrichment, CLI, and TypeScript API.
- [Diagram Template Library](packages/diagram-template-library/README.md) - reusable governed diagram templates, canonical reference diagrams, output profiles, generated sidecars, and proof-of-consumption records.
- [Component Library](packages/components/README.md) - reusable token-bound component contracts, registry, catalog, CSS, validation, and proof-of-consumption records.
- [Visual Assets](packages/visual-assets/README.md) - canonical visual metaphors, icons, participant symbols, semantic statuses, illustration families, SVG assets, registries, catalogs, validation, and proof-of-consumption records.
- [Formal Artifacts](packages/formal-artifacts/README.md) - canonical report, document, publication, presentation, generated-report, output-profile, template, and reference-artifact system.
- [Cross-Repository Adoption](packages/adoption/README.md) - DESIGN-0006 repository audit, adoption matrix, drift standard, migration guide, dashboard, and per-repository conformance reports.
- [Design Compliance](packages/compliance/README.md) - DESIGN-0006A continuous drift monitoring, rule registry, repository profiles, baseline, exceptions, dashboard, evidence, and CI enforcement contract.
- [Design Governance](packages/governance/README.md) - DESIGN-0007 governance, release, certification, renewal, decision rights, ownership, maturity, compatibility, and certification registry.
- [Editorial Identity v2](packages/editorial-identity-v2/README.md) - DESIGN-0007 editorial typography, semantic palette, layout, public component language, publication patterns, operating-loop proof, migration maps, and WEB-0011 handoff. The namespace records and preserves the earlier DESIGN-0007 governance lineage.

## Exports

| Export | Path |
| --- | --- |
| JSON token registry | `packages/tokens/tokens.json` |
| CSS variables | `packages/css/correspondia.css` |
| TypeScript exports | `packages/typescript/src/index.ts` |
| Tailwind preset | `packages/tailwind/preset.cjs` |
| Markdown reference | `packages/documentation/token-reference.md` |
| Diagram semantics runtime | `packages/diagram-semantics-runtime/src/index.js` |
| Diagram template library | `packages/diagram-template-library/generated/template-registry.json` |
| Component library | `packages/components/src/index.js` |
| Component registry | `packages/components/generated/component-registry.json` |
| Component CSS | `packages/components/styles/components.css` |
| Visual assets | `packages/visual-assets/src/index.js` |
| Visual asset registry | `packages/visual-assets/generated/visual-asset-registry.json` |
| Formal artifacts | `packages/formal-artifacts/src/index.js` |
| Formal artifact registry | `packages/formal-artifacts/generated/formal-artifact-registry.json` |
| Design adoption registry | `packages/adoption/src/index.js` |
| Design compliance runtime | `packages/compliance/src/index.js` |
| Design compliance rule registry | `packages/compliance/generated/design-compliance-rules.json` |
| Design governance runtime | `packages/governance/src/index.js` |
| Design certification registry | `packages/governance/generated/design-certification-registry.json` |

## Validation

Run:

```bash
npm test
```

The validator checks semantic naming, duplicate token paths, required token coverage, contrast for key foreground/background pairs, dark-theme presence, print support, diagram runtime conformance, diagram template conformance, component registry integrity, component accessibility contracts, visual-asset registry integrity, SVG safety, formal-artifact manifests, template/page/slide/output registries, cross-repository adoption manifests, adoption dashboard freshness, continuous compliance rules, repository profiles, baseline, exceptions, evidence, governance roles, certification records, design-debt records, reference previews, exports, examples, and package consistency.

## Boundary

This repository implements the design-system foundation. The examples are validation artifacts only. They do not replace later product, website, presentation, or publication implementation issues.
