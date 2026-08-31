# Color System

The v2 palette is warm, limited, and semantic. Oxblood carries identity, action, and relationship; it is not decorative fill.

## Light tokens

| Semantic token | Value | Use |
| --- | --- | --- |
| canvas | `#F4F0E8` | Primary editorial background. |
| surface | `#FBF8F2` | Quiet bounded content and input background. |
| surface-elevated | `#FFFFFF` | Dialogs and content that must separate from canvas. |
| surface-stone | `#EAE3D9` | Secondary band and publication metadata. |
| text-primary | `#1B1917` | Primary text. |
| text-secondary | `#514B45` | Supporting text. |
| text-muted | `#706860` | Metadata and tertiary text. |
| accent-primary | `#7A302A` | Primary links, commands, relationship marks. |
| accent-hover | `#5E211D` | Hover/active action. |
| accent-subtle | `#EAD8D2` | Small relationship fields; never body text alone. |
| border-default | `#CFC6BA` | Thin structural rule. |
| border-strong | `#9E9286` | Emphasized boundary. |
| inverse-background | `#211E1B` | Footer, rare inverse statement. |
| inverse-text | `#F8F4EC` | Text on inverse background. |
| success | `#346047` | Confirmed state with label/icon. |
| warning | `#8A5B13` | Review state with label/icon. |
| error | `#8C2F2B` | Error state with label/icon. |
| focus | `#A84A3F` | 3px focus outline. |
| selection | `#E1C3BC` | Text selection. |

## Contrast evidence

Canonical combinations meet WCAG AA for normal text:

| Pair | Approximate ratio | Decision |
| --- | ---: | --- |
| text-primary / canvas | 15.3:1 | AAA |
| text-secondary / canvas | 7.2:1 | AAA |
| text-muted / canvas | 4.7:1 | AA |
| accent-primary / canvas | 7.3:1 | AAA |
| inverse-text / inverse-background | 14.7:1 | AAA |
| white / accent-primary | 8.3:1 | AAA |

Ratios are validated programmatically by the package test. Color is never the only state signal.

## Use rules

- Canvas is the dominant field; surface differences remain subtle.
- Oxblood identifies action, relation, progression, and selected editorial emphasis.
- Stone and borders structure pages without card proliferation.
- Status colors appear with text or icon semantics.
- Dark mode is not required for the public migration, but inverse contexts use the defined inverse pair.
- No gradients, decorative color fields, or multi-hue feature categories are canonical.
