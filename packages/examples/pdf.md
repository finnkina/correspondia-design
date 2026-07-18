# PDF and Print Reference

## Purpose

Validate PDF generation and print workflows.

## Pattern

- Uses print media rules.
- Does not rely on background color.
- Supports grayscale.
- Keeps report tables and figure captions readable.

```html
<article class="cds-root">
  <h1 class="cds-heading">Publication-Ready Report</h1>
  <p class="cds-body">This report remains readable in grayscale and black-and-white export.</p>
  <p class="cds-caption">Generated using Correspondia Design System print projection.</p>
</article>
```

