# Executive Report Reference

## Purpose

Validate board-grade and leadership report surfaces.

## Pattern

- Decision-ready hierarchy.
- Evidence separated from recommendations.
- Limitations visible.
- Print-safe tables.

```html
<article class="cds-root">
  <h1 class="cds-heading">Correspondence Assessment Summary</h1>
  <section class="cds-card">
    <h2 class="cds-title">Finding</h2>
    <p class="cds-body">Capability authority is mostly aligned, with one drift condition requiring governance review.</p>
  </section>
  <section class="cds-state" data-state="evidence">
    <strong>Evidence basis</strong>
    <p>Reviewed source records, decision history, and capability representations.</p>
  </section>
</article>
```

