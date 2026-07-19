# Component Visual Asset Integration Contract

Status: active  
Version: 0.1.0  
Source: DESIGN-0003

DESIGN-0002 components consume DESIGN-0003 assets through explicit asset references, not through arbitrary local icon substitutions.

## Required Bindings

- Button and Icon Button may use `icon.action.*` with mandatory accessible labels.
- Navigation components may use `icon.entity.organization`, `icon.entity.workspace`, and familiar action/navigation icons.
- Status Indicator, Badge, Alert, Connection Status, and Error Summary may use `icon.status.*` with visible text labels.
- Organization Switcher and participant-facing components may use `icon.entity.human-participant`, `icon.entity.ai-participant`, `icon.participant.authority`, `icon.participant.review-required`, and `icon.participant.delegated-scope`.
- Empty State may use approved `illustration.product.*` or `illustration.foundation.*` entries.
- Diagram-support components may reference icon and metaphor assets only when DESIGN-0004 semantics remain authoritative.

## Exceptions

External service marks, operating-system icons, browser-standard symbols, and specialized technical ecosystem marks may remain third-party assets when they are labeled as external and not represented as canonical Correspondia icons.
