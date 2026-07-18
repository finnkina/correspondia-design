# Public Website Reference

## Purpose

Validate the homepage/public website surface.

## Pattern

- Display thesis uses `cds-display`.
- Representation map uses correspondence, evidence, memory, governance, learning, and drift tokens.
- First viewport keeps next section visible.
- Avoids AI gradients and stock imagery.

## Example

```html
<main class="cds-root">
  <section style="padding: var(--cds-space-layout-lg) var(--cds-space-layout-md);">
    <p class="cds-caption">Correspondia</p>
    <h1 class="cds-display">Give organizations the ability to understand themselves.</h1>
    <p class="cds-subtitle">A calm intelligence layer for intent, representation, decisions, evidence, memory, learning, and governance.</p>
    <a class="cds-action" href="/docs">Explore the model</a>
  </section>
</main>
```

