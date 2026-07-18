# Usage Examples

## CSS

```css
@import "@correspondia/design-system/css";

.report {
  background: var(--cds-color-surface);
  color: var(--cds-color-text-primary);
}
```

## TypeScript

```ts
import { tokens } from "@correspondia/design-system/typescript";

const evidenceColor = tokens.color.evidence;
```

## Tailwind

```js
module.exports = {
  presets: [require("@correspondia/design-system/tailwind")]
};
```

