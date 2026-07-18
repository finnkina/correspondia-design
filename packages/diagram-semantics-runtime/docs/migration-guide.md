# Migration Guide

To migrate an existing diagram:

1. Identify the diagram type.
2. Inventory nodes and relationships.
3. Map each element to registry IDs.
4. Write a `.diagram.json` manifest.
5. Add accessibility descriptions and reading order.
6. Validate the manifest.
7. Generate a sidecar.
8. Enrich SVG only when the supported mapping contract is met.

Do not migrate by guessing meaning from colors or shapes.
