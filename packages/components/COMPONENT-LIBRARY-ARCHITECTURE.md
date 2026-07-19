# Component Library Architecture Decision

## Decision

DESIGN-0002 establishes a framework-neutral semantic component core in `@correspondia/design-system/components` with token-bound CSS, machine-readable metadata, deterministic render helpers, and React-compatible package boundaries.

## Rationale

The audited consumers currently span Vite React, Next React with Tailwind, and repository-foundation documentation/blog surfaces. A dependency-heavy component runtime would prematurely bind all consumers to one application architecture. The approved approach keeps stable identifiers, accessibility contracts, CSS classes, and public APIs canonical while allowing React and Next adapters to wrap the same contracts.

## Open-Source Primitive Strategy

Complex primitives such as dialogs, dropdowns, focus containment, and future command menus may adopt proven headless primitives during adapter implementation. DESIGN-0002 does not vendor those dependencies into the semantic core. Any adoption must document licensing, accessibility evidence, maintenance risk, and lock-in boundaries.

## Boundaries

The library owns reusable UI presentation and interaction contracts. It does not own product workflows, routes, data fetching, authorization, domain commands, or diagram rendering.
