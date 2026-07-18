# Troubleshooting Guide

## Unknown Semantic

Use `explain` or the Canon registry to find a valid identifier.

## Invalid Relationship Endpoint

Use `relationship-types` to inspect permitted source and target types.

## Stale Sidecar

Run `npm run diagram:generate`.

## Registry Not Found

Set `CORRESPONDIA_DIAGRAM_REGISTRY` to the generated Canon registry JSON.

## SVG Rejected

Remove unsupported scripts, doctypes, entity declarations, or provide explicit element mappings.
