# CI Integration Guide

Run:

```sh
npm test
```

The validation pipeline checks the design-system foundation, runtime generation freshness, reference manifest conformance, invalid fixture failure, sidecar determinism, SVG enrichment safety, and API/CLI tests.

CI should set `CORRESPONDIA_DIAGRAM_REGISTRY` when the Canon registry is not in a sibling path.
