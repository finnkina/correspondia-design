# correspondia-product Adoption Report

Version: 0.1.0  
Status: active  
Owner: Correspondia Design Program  

Role: Product

## Responsibilities

- consume canonical tokens and base CSS
- consume canonical component contracts where product UI matures
- use formal-artifact templates for generated reports
- validate product report and dashboard conformance

## Adoption

| surface | status |
| --- | --- |
| tokens | adopted |
| typography | adopted |
| components | partial |
| icons | partial |
| illustrations | not-applicable-in-current-ui |
| diagrams | partial |
| templates | adopted-for-generated-report-contracts |
| accessibility | reviewed |
| themes | adopted |
| ci | local-script |

## Exceptions

- exception.product.legacy-css: The product has a large pre-existing MVP CSS layer. DESIGN-0006 adds canonical CSS consumption and conformance checks; full component-by-component CSS replacement is deferred to focused product UI adoption work. Follow-up: Replace remaining local shell/card/status CSS with DESIGN-0002 component contracts during product UI hardening.

## Backlog

- migration.product.css-tokenization: Replace remaining raw colors, shadows, status colors, and form styling in src/app/styles.css with semantic tokens and component primitives.
- migration.product.report-templates: Bind assessment report runtime exports to DESIGN-0005 generated-report manifests and output profiles.
