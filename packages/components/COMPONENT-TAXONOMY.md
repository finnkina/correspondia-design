# Component Taxonomy

# Component Catalog

Generated from the component registry for version 0.1.0.

## foundation
- `component.foundation.box` — Box (stable): Semantic layout wrapper with token-governed spacing and surface variants.
- `component.foundation.stack` — Stack (stable): Vertical composition primitive for predictable spacing.
- `component.foundation.inline` — Inline (stable): Horizontal wrapping composition primitive.
- `component.foundation.grid` — Grid (stable): Responsive grid primitive for bounded layout composition.
- `component.foundation.container` — Container (stable): Width-constrained content container.
- `component.foundation.surface` — Surface (stable): Token-governed content surface with elevation and border semantics.
- `component.foundation.divider` — Divider (stable): Semantic separator that preserves accessible structure.
- `component.foundation.visually-hidden` — Visually Hidden (stable): Screen-reader-only content primitive.
- `component.foundation.focus-ring` — Focus Ring (stable): Reusable visible-focus contract.

## typography
- `component.typography.text` — Text (stable): Body and supporting text with semantic emphasis.
- `component.typography.heading` — Heading (stable): Section heading with hierarchy-safe levels.
- `component.typography.link` — Link (stable): Accessible text link with token-governed focus and visited behavior.
- `component.typography.code` — Code (stable): Inline or block code and identifier presentation.
- `component.typography.prose` — Prose (stable): Editorial content container for documentation, blog, papers, and reports.

## action
- `component.action.button` — Button (stable): Primary command component for user-triggered actions.
- `component.action.icon-button` — Icon Button (stable): Icon-only command with mandatory accessible label.
- `component.action.button-group` — Button Group (stable): Related command grouping without changing individual button semantics.

## form
- `component.form.field` — Field (stable): Canonical form-field composition boundary.
- `component.form.label` — Label (stable): Accessible field label with required/optional affordance.
- `component.form.description` — Description (stable): Field-level explanatory text connected by accessible description.
- `component.form.validation-message` — Validation Message (stable): Field-level validation feedback with explicit status.
- `component.form.text-input` — Text Input (stable): Single-line text entry with accessible default labeling contract.
- `component.form.text-area` — Text Area (stable): Multiline text entry for descriptions, notes, and long-form configuration values.
- `component.form.select` — Select (stable): Native select boundary for bounded option sets.
- `component.form.checkbox` — Checkbox (stable): Binary or multi-select boolean control.
- `component.form.radio-group` — Radio Group (stable): Single-choice option group.
- `component.form.switch` — Switch (stable): Immediate binary setting control.
- `component.form.search-input` — Search Input (stable): Search entry with accessible query semantics.
- `component.form.secret-input` — Secret Input (stable): Secret/API-key entry pattern with reveal and copy boundaries.

## navigation
- `component.navigation.side-navigation` — Side Navigation (stable): Persistent section navigation for authenticated and documentation contexts.
- `component.navigation.top-navigation` — Top Navigation (stable): Primary top-level navigation for public and product surfaces.
- `component.navigation.breadcrumbs` — Breadcrumbs (stable): Hierarchical location trail.
- `component.navigation.tabs` — Tabs (stable): Peer view switching within a stable context.
- `component.navigation.organization-switcher` — Organization Switcher (stable): Generic organization-context selector without owning organization logic.
- `component.navigation.pagination` — Pagination (stable): Paged collection navigation.
- `component.navigation.skip-link` — Skip Link (stable): Keyboard bypass navigation.
- `component.navigation.command-menu` — Command Menu (experimental): Keyboard command discovery; deferred until product needs stabilize.

## data-display
- `component.data.card` — Card (stable): Bounded repeated content item.
- `component.data.table` — Table (stable): Accessible table for structured data; not an advanced data-grid platform.
- `component.data.list` — List (stable): Semantic list presentation for repeated items.
- `component.data.description-list` — Description List (stable): Key-value term/detail presentation.
- `component.data.badge` — Badge (stable): Compact semantic status or category label.
- `component.data.tag` — Tag (stable): Small descriptive classifier.
- `component.data.metadata` — Metadata (stable): Low-emphasis trace, ownership, or provenance data.
- `component.data.empty-state` — Empty State (stable): Actionable empty or not-yet-available content state.
- `component.data.status-indicator` — Status Indicator (stable): Text-first state indicator with optional icon support.
- `component.data.progress` — Progress (stable): Progress feedback for determinate or indeterminate completion.
- `component.data.advanced-data-grid` — Advanced Data Grid (experimental): High-density grid behavior; deferred to avoid premature grid platform.

## feedback
- `component.feedback.alert` — Alert (stable): Important contextual message with explicit severity.
- `component.feedback.banner` — Banner (stable): Page-level persistent feedback.
- `component.feedback.toast` — Toast (stable): Temporary non-critical confirmation.
- `component.feedback.inline-message` — Inline Message (stable): Local feedback near a field, component, or section.
- `component.feedback.loading-indicator` — Loading Indicator (stable): Accessible loading status.
- `component.feedback.skeleton` — Skeleton (stable): Reduced-motion-safe loading placeholder.
- `component.feedback.error-summary` — Error Summary (stable): Form or page error summary with links to invalid controls.
- `component.feedback.connection-status` — Connection Status (stable): Text-first connection state for services, repositories, and providers.

## overlay
- `component.overlay.dialog` — Dialog (stable): Modal or non-modal dialog contract with focus containment requirements.
- `component.overlay.alert-dialog` — Alert Dialog (stable): Blocking confirmation for destructive or irreversible actions.
- `component.overlay.drawer` — Drawer (stable): Side panel for secondary tasks without route ownership.
- `component.overlay.popover` — Popover (stable): Dismissible contextual panel.
- `component.overlay.tooltip` — Tooltip (stable): Short non-interactive clarification.
- `component.overlay.dropdown-menu` — Dropdown Menu (stable): Action menu with roving focus expectations.

## disclosure
- `component.disclosure.accordion` — Accordion (stable): Structured expandable content sections.
- `component.disclosure.collapsible` — Collapsible (stable): Single expandable content region.
- `component.disclosure.section-header` — Section Header (stable): Section-level title, description, metadata, and actions.
- `component.disclosure.toolbar` — Toolbar (stable): Grouped contextual controls.
- `component.disclosure.tree` — Tree (experimental): Hierarchical navigation or object browser; deferred pending accessibility and consumer evidence.

## diagram
- `component.diagram.container` — Diagram Container (stable): Responsive diagram frame that preserves source, caption, and accessibility traceability.
- `component.diagram.caption` — Diagram Caption (stable): Figure caption pattern aligned to the diagram language.
- `component.diagram.legend` — Diagram Legend (stable): Accessible semantic legend for diagram nodes and connectors.
- `component.diagram.accessibility-summary` — Diagram Accessibility Summary (stable): Text alternative and traversal summary for diagrams.
- `component.diagram.metadata` — Diagram Metadata (stable): Diagram source, version, conformance, and provenance metadata.
- `component.diagram.conformance-status` — Conformance Status Badge (stable): Diagram conformance state derived from DESIGN-0004B diagnostics.
- `component.diagram.error-summary` — Diagram Error Summary (stable): Grouped diagram diagnostics with remediation-oriented language.
- `component.diagram.preview-card` — Diagram Preview Card (stable): Reference diagram preview for catalogs, docs, and reports.
- `component.diagram.toolbar` — Diagram Toolbar (experimental): Diagram-level auxiliary actions; experimental until renderer/consumer requirements stabilize.
- `component.diagram.semantic-element-inspector` — Semantic Element Inspector (experimental): Inspector panel for semantic diagram elements; experimental and non-renderer-owned.

