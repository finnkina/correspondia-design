# Diagram Template Library

Status: active  
Issue: DESIGN-0004C  
Version: 0.1.0

## Purpose

The Diagram Template Library provides reusable, semantically governed structures for Correspondia diagrams and a canonical set of reference diagrams. Templates are reusable structures. Reference diagrams are authoritative applications of the diagram language to actual Correspondia concepts.

## Contents

- `src/catalog.js` - source catalog for templates, reference diagrams, output profiles, proof-of-consumption records, and migration backlog.
- `schemas/diagram-template.schema.json` - template manifest schema.
- `generated/template-registry.json` - generated machine-readable registry.
- `generated/DIAGRAM-TEMPLATE-CATALOG.md` - generated human-readable template catalog.
- `reference/generated/` - generated reference manifests, sidecars, accessibility outputs, conformance reports, and previews.
- `fixtures/` - valid and invalid template fixtures.

## Validation

```sh
npm run template:generate
npm run template:validate
```

The validator consumes the DESIGN-0004B runtime and DESIGN-0004A registry.
