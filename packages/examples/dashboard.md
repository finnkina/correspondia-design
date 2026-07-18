# Authenticated Product Reference

## Purpose

Validate authenticated product and dashboard surfaces.

## Pattern

- Use semantic states rather than KPI color walls.
- Show evidence, governance, memory, learning, and drift with labels.
- Preserve calm density and accessible focus.

```html
<section class="cds-card">
  <h2 class="cds-title">Organizational State</h2>
  <div class="cds-state" data-state="evidence">
    <strong>Evidence</strong>
    <p>12 source records support current capability representation.</p>
  </div>
  <div class="cds-state" data-state="drift">
    <strong>Drift requiring review</strong>
    <p>Decision authority changed without linked governance evidence.</p>
  </div>
</section>
```

