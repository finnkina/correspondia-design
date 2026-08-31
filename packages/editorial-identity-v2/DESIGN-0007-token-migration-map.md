# Token Migration Map

The v1 tokens remain valid during migration. V2 adds an explicit versioned file and CSS namespace; WEB-0011 switches aliases after conformance proves parity.

| v1 token | v2 token | Action | Compatibility note |
| --- | --- | --- | --- |
| `color.background` | `color.canvas` | Rename/modify | Keep `--cds-color-background` as temporary alias to canvas. |
| `color.surface` | `color.surface` | Modify | Warmer surface; semantic role retained. |
| `color.surfaceSubtle` | `color.surfaceStone` | Rename/modify | Alias through one migration release. |
| `color.surfaceElevated` | `color.surfaceElevated` | Modify | Role retained; shadow no longer automatic. |
| `color.textPrimary` | `color.textPrimary` | Modify | Charcoal remains primary. |
| `color.textSecondary` | `color.textSecondary` | Modify | Warmer secondary. |
| `color.textMuted` | `color.textMuted` | Modify | Must retain AA on canvas. |
| `color.primaryAction` | `color.accentPrimary` | Replace | Teal action becomes oxblood identity/action. |
| `color.secondaryAction` | `color.accentHover` | Replace | Secondary action becomes component variant, not separate hue. |
| `color.focus` | `color.focus` | Modify | Oxblood-derived focus with verified contrast. |
| `color.information` | `color.information` | Retain | Operational semantics; not public decoration. |
| `color.governance` | `color.governance` | Retain/modify | Product and diagram semantic use only. |
| `typography.familyPrimary` | `typography.familyInterface` | Rename | Temporary CSS alias retained. |
| `typography.familySecondary` | `typography.familyEditorial` | Rename/promote | Becomes public display and reading family. |
| `typography.display` | `typography.heroDisplay` | Replace | Serif, responsive bounded scale. |
| `typography.heading/title` | `typography.h1…h4` | Expand | Explicit editorial hierarchy. |
| `typography.body` | `typography.body` | Modify | Serif on public editorial surfaces; product remains sans alias. |
| `spacing.layout*` | `spacing.section*` | Expand | Adds editorial vertical rhythm. |
| `sizing.contentMeasure` | `layout.readingMeasure` | Rename/modify | 72ch becomes 68ch. |
| `radius.md/lg` | `radius.sm/md` | Narrow | 4px default, 8px max. |
| `elevation.raised` | `elevation.overlay` | Restrict | Cards lose default elevation. |

## Deprecation policy

Aliases are marked deprecated in documentation, remain for one website migration release, and are removed only after repository adoption reports show zero use. No scanner or conformance check is disabled during transition.
