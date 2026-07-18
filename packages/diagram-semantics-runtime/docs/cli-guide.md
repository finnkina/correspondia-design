# CLI Guide

## Exit Codes

- `0`: conformant, or warnings allowed.
- `1`: non-conformant validation result.
- `2`: unsupported command or missing input.

## Common Commands

```sh
node packages/diagram-semantics-runtime/bin/correspondia-diagram.mjs validate packages/diagram-semantics-runtime/fixtures/valid/cognitive-loop.diagram.json
node packages/diagram-semantics-runtime/bin/correspondia-diagram.mjs generate-sidecar manifest.diagram.json --out manifest.sidecar.json
node packages/diagram-semantics-runtime/bin/correspondia-diagram.mjs explain diagram.semantic.node.organization
```
