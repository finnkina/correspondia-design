# Design Token Registry

Status: active  
Version: 0.1.0  
Canonical identity: Calm Intelligence

## Registry Principle

Tokens are named by semantic responsibility. Raw color names, decorative mood names, and implementation-specific framework names are not public token names.

## Required Families

- `color`
- `typography`
- `spacing`
- `sizing`
- `radius`
- `border`
- `elevation`
- `motion`
- `accessibility`

## Core Semantic Color Tokens

| Token | Meaning |
| --- | --- |
| `color.background` | Stable reading surface. |
| `color.surface` | Primary content surface. |
| `color.surfaceElevated` | Raised content surface. |
| `color.textPrimary` | Durable primary meaning. |
| `color.textSecondary` | Secondary explanation. |
| `color.textMuted` | Metadata and supporting text. |
| `color.border` | Architectural boundary. |
| `color.divider` | Subtle separation. |
| `color.primaryAction` | Primary action. |
| `color.secondaryAction` | Secondary action. |
| `color.focus` | Focus and attention. |
| `color.correspondence` | Alignment across intent, representation, decision, outcome, and learning. |
| `color.evidence` | Source, proof, citation, verification. |
| `color.learning` | Adaptation and improvement. |
| `color.memory` | History and lineage. |
| `color.governance` | Authority and constitutional boundary. |
| `color.drift` | Misalignment or unresolved risk. |

## Governance

Token changes require a design-system version update and a decision note in release notes. New tokens must be semantic and must not duplicate existing responsibilities.

