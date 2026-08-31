# Component Migration Map

| Existing pattern | v2 disposition | Migration action |
| --- | --- | --- |
| Foundation container/stack/grid | Retain and modify | Add editorial/wide/reading variants; preserve semantic IDs. |
| Typography heading/text/prose | Modify | Add serif editorial variants and explicit scale tokens. |
| Button/icon button | Modify | 4px radius, oxblood primary, ruled secondary, 48px default height. |
| Top navigation | Modify | Editorial wordmark/header treatment; active rule; mobile drawer contract. |
| Side navigation | Retain for product | Not part of public editorial composition. |
| Card | Restrict | Retain only for independently bounded objects; remove default shadow. |
| Badge/tag | Retain with restriction | Status/filter only; no decorative category pills. |
| Section header | Modify | Serif title and optional provenance; avoid repeated template use. |
| Banner/alert | Modify | Full-width rule or quiet band; preserve severity semantics. |
| Dialog/drawer/dropdown | Retain and restyle | Preserve accessibility behavior; update palette/radius. |
| Table/list/description list | Retain | Add publication and open-rule variants. |
| Diagram container/caption/metadata | Retain and modify | Add editorial figure treatment and live text alternatives. |
| Diagram preview card | Deprecate on public narrative | Keep catalog use only. |
| Marketing `SimpleCard` grids | Replace pattern | Editorial feature rows/numbered sequences. |
| Marketing `DarkPanel` | Replace pattern | Inverse statement band or evidence block. |
| Research/article cards | Modify | Ruled publication reference with provenance, title, abstract, metadata. |
| Book cards | Replace pattern | Cover-led book object and editorial detail, not generic card. |
| Pills/chips | Restrict | Only status or active filters. |

## New patterns

- Editorial section and statement opening.
- Publication reference and research index row.
- Book object/detail composition.
- Numbered sequence.
- Operating loop wide/compact transformation.
- Evidence/provenance note.
- Ruled CTA band.

Generated component catalogs remain authoritative. New v2 components enter the registry in a later stable component release after WEB-0011 proves their adapters; this proof exports framework-neutral candidate helpers now.
