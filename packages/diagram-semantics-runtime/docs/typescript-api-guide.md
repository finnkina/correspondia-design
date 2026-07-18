# TypeScript API Guide

The public API is declared in `src/index.d.ts`.

Primary operations:

- `loadRegistryFromPath`
- `parseManifestFile`
- `validateManifestStructure`
- `validateManifest`
- `resolveSemanticId`
- `resolveDiagram`
- `resolveVisualBinding`
- `generateAccessibilityModel`
- `generateSidecar`
- `enrichSvg`
- `formatDiagnostics`

Filesystem and CLI orchestration are not primary API concerns.
