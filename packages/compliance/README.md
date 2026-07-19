# Correspondia Design Compliance

Version: 0.1.0  
Status: active  
Owner: Correspondia Design Program

The compliance package implements DESIGN-0006A continuous design drift monitoring. It consumes the existing canonical design sources instead of redefining them:

- DESIGN-0001 tokens
- DESIGN-0002 components
- DESIGN-0003 visual assets
- DESIGN-0004B diagram semantics runtime
- DESIGN-0005 formal-artifact registries
- DESIGN-0006 repository adoption manifests

## Commands

```bash
npm run compliance:generate
npm run compliance:validate
node scripts/validate-design-compliance.mjs scan-repository --repository . --profile product
node scripts/validate-design-compliance.mjs explain design.rule.token.raw-color
```

## Enforcement

The runtime distinguishes newly introduced drift from reviewed baseline debt. Major and critical new findings block pull-request compliance. Historical debt remains visible in the baseline, dashboard, and remediation backlog.

## Outputs

Generated outputs live in `packages/compliance/generated/` and include the rule registry, baseline, dashboard, evidence, exception catalog, standards, remediation workflow, operations guide, and DESIGN-0006A completion report.
