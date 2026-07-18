# Diagram Semantics Runtime

Status: active  
Issue: DESIGN-0004B  
Version: 0.1.0

## Purpose

This package consumes the Canon Diagram Semantics Registry and makes it executable. It validates diagram manifests, resolves semantic identifiers, validates relationships, resolves visual bindings, generates accessibility metadata, emits deterministic semantic sidecars, enriches supported SVGs, and exposes a CLI plus public API.

## Boundary

The runtime is renderer-neutral. It does not draw diagrams, infer semantics from visual appearance, or redefine the registry.

## Commands

```sh
node packages/diagram-semantics-runtime/bin/correspondia-diagram.mjs validate <manifest>
node packages/diagram-semantics-runtime/bin/correspondia-diagram.mjs validate-all <directory>
node packages/diagram-semantics-runtime/bin/correspondia-diagram.mjs resolve <manifest>
node packages/diagram-semantics-runtime/bin/correspondia-diagram.mjs generate-sidecar <manifest> --out <sidecar>
node packages/diagram-semantics-runtime/bin/correspondia-diagram.mjs accessibility <manifest>
node packages/diagram-semantics-runtime/bin/correspondia-diagram.mjs enrich-svg <manifest> <svg> --out <svg>
node packages/diagram-semantics-runtime/bin/correspondia-diagram.mjs explain <semantic-id>
node packages/diagram-semantics-runtime/bin/correspondia-diagram.mjs relationship-types <relationship-id>
node packages/diagram-semantics-runtime/bin/correspondia-diagram.mjs check-stale <manifest>
```

Use `--json` for machine-readable output and `CORRESPONDIA_DIAGRAM_REGISTRY` to point at a specific registry file.

## Public API

```js
import {
  loadRegistryFromPath,
  parseManifestFile,
  validateManifest,
  generateSidecar
} from "@correspondia/design-system/diagram-semantics-runtime";
```

## Validation

```sh
npm run diagram:generate
npm run diagram:validate
npm test
```
