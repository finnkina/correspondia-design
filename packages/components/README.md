# Correspondia Component Library

The Correspondia Component Library is the canonical reusable UI foundation for Correspondia digital experiences.

It consumes DESIGN-0001 semantic tokens and DESIGN-0004 diagram semantics. It does not own product workflows, application routing, domain state, data fetching, authorization, or page-level orchestration.

## Architecture

- `src/component-registry.js` is the source of authority for component identity, maturity, token dependencies, semantic dependencies, ownership, and consumer evidence.
- `src/index.js` exposes framework-neutral registry helpers and deterministic HTML render helpers for validation, documentation, and server-rendered examples.
- `styles/components.css` provides the token-bound CSS contract used by the stable components.
- `generated/` contains catalog, proof, migration, and validation outputs generated from the registry.

## Consumption

```js
import { getComponent, renderComponent } from "@correspondia/design-system/components";

const button = getComponent("component.action.button");
const html = renderComponent("component.action.button", { label: "Save" });
```

React and Next applications should wrap the stable IDs, CSS classes, and documented APIs with framework-native components while preserving the public API contract and accessibility behavior.
