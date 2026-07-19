export const componentLibraryVersion = "0.1.0";

export const maturityStates = ["proposed", "experimental", "beta", "stable", "deprecated", "retired"];

export const categories = [
  "foundation",
  "typography",
  "action",
  "form",
  "navigation",
  "data-display",
  "feedback",
  "overlay",
  "disclosure",
  "diagram"
];

export const tokenRoles = {
  surface: ["color.surface", "color.surfaceSubtle", "color.surfaceElevated", "color.border", "color.divider"],
  text: ["color.textPrimary", "color.textSecondary", "color.textMuted", "typography.familyPrimary", "typography.familyMono"],
  action: ["color.primaryAction", "color.secondaryAction", "color.focus", "motion.durationBase"],
  status: ["color.success", "color.warning", "color.error", "color.information", "color.correspondence", "color.evidence", "color.governance", "color.drift"],
  layout: ["spacing.componentSm", "spacing.componentMd", "spacing.contentMd", "sizing.touchTarget", "radius.md", "border.thin"],
  motion: ["motion.durationFast", "motion.durationBase", "motion.durationSlow", "motion.easeStandard", "motion.reduced"]
};

const commonAccessibility = {
  status: "automated-and-manual-required",
  keyboard: "defined",
  focus: "visible-focus-required",
  screenReader: "name-description-and-role-required",
  colorIndependence: "required"
};

function stable(component) {
  return {
    maturity: "stable",
    versionIntroduced: componentLibraryVersion,
    owner: "Correspondia Design",
    steward: "Design System Steward",
    supportedThemes: ["light", "dark", "print"],
    supportedViewports: ["mobile", "tablet", "desktop", "wide"],
    accessibility: commonAccessibility,
    testStatus: "covered",
    consumerUsage: [],
    deprecation: null,
    ...component
  };
}

function experimental(component) {
  return stable({
    ...component,
    maturity: "experimental",
    testStatus: "documented-not-stable"
  });
}

export const components = [
  stable({ id: "component.foundation.box", name: "Box", category: "foundation", exportName: "Box", purpose: "Semantic layout wrapper with token-governed spacing and surface variants.", tokenDependencies: ["layout", "surface"], semanticDependencies: [], states: ["default"], variants: ["as", "padding", "surface"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.foundation.stack", name: "Stack", category: "foundation", exportName: "Stack", purpose: "Vertical composition primitive for predictable spacing.", tokenDependencies: ["layout"], semanticDependencies: [], states: ["default"], variants: ["gap", "align"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.foundation.inline", name: "Inline", category: "foundation", exportName: "Inline", purpose: "Horizontal wrapping composition primitive.", tokenDependencies: ["layout"], semanticDependencies: [], states: ["default"], variants: ["gap", "align", "wrap"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.foundation.grid", name: "Grid", category: "foundation", exportName: "Grid", purpose: "Responsive grid primitive for bounded layout composition.", tokenDependencies: ["layout"], semanticDependencies: [], states: ["default"], variants: ["columns", "gap"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.foundation.container", name: "Container", category: "foundation", exportName: "Container", purpose: "Width-constrained content container.", tokenDependencies: ["layout"], semanticDependencies: [], states: ["default"], variants: ["measure", "padding"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.foundation.surface", name: "Surface", category: "foundation", exportName: "Surface", purpose: "Token-governed content surface with elevation and border semantics.", tokenDependencies: ["surface", "layout"], semanticDependencies: [], states: ["default", "elevated", "subtle"], variants: ["tone", "elevation"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.foundation.divider", name: "Divider", category: "foundation", exportName: "Divider", purpose: "Semantic separator that preserves accessible structure.", tokenDependencies: ["surface"], semanticDependencies: [], states: ["default"], variants: ["orientation"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.foundation.visually-hidden", name: "Visually Hidden", category: "foundation", exportName: "VisuallyHidden", purpose: "Screen-reader-only content primitive.", tokenDependencies: [], semanticDependencies: [], states: ["default"], variants: ["as"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.foundation.focus-ring", name: "Focus Ring", category: "foundation", exportName: "FocusRing", purpose: "Reusable visible-focus contract.", tokenDependencies: ["action"], semanticDependencies: [], states: ["focus"], variants: ["inset"], package: "@correspondia/design-system/components" }),

  stable({ id: "component.typography.text", name: "Text", category: "typography", exportName: "Text", purpose: "Body and supporting text with semantic emphasis.", tokenDependencies: ["text"], semanticDependencies: [], states: ["default", "muted"], variants: ["tone", "size"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.typography.heading", name: "Heading", category: "typography", exportName: "Heading", purpose: "Section heading with hierarchy-safe levels.", tokenDependencies: ["text"], semanticDependencies: [], states: ["default"], variants: ["level", "size"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.typography.link", name: "Link", category: "typography", exportName: "Link", purpose: "Accessible text link with token-governed focus and visited behavior.", tokenDependencies: ["text", "action"], semanticDependencies: [], states: ["default", "hover", "focus", "visited"], variants: ["external"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.typography.code", name: "Code", category: "typography", exportName: "Code", purpose: "Inline or block code and identifier presentation.", tokenDependencies: ["text", "surface"], semanticDependencies: [], states: ["default"], variants: ["inline", "block"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.typography.prose", name: "Prose", category: "typography", exportName: "Prose", purpose: "Editorial content container for documentation, blog, papers, and reports.", tokenDependencies: ["text", "layout"], semanticDependencies: [], states: ["default"], variants: ["document", "article", "report"], package: "@correspondia/design-system/components" }),

  stable({ id: "component.action.button", name: "Button", category: "action", exportName: "Button", purpose: "Primary command component for user-triggered actions.", tokenDependencies: ["action", "layout"], semanticDependencies: [], states: ["default", "hover", "focus", "active", "disabled", "loading"], variants: ["primary", "secondary", "quiet", "danger"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.action.icon-button", name: "Icon Button", category: "action", exportName: "IconButton", purpose: "Icon-only command with mandatory accessible label.", tokenDependencies: ["action", "layout"], semanticDependencies: [], states: ["default", "hover", "focus", "active", "disabled", "loading"], variants: ["primary", "secondary", "quiet"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.action.button-group", name: "Button Group", category: "action", exportName: "ButtonGroup", purpose: "Related command grouping without changing individual button semantics.", tokenDependencies: ["layout"], semanticDependencies: [], states: ["default"], variants: ["attached", "separated"], package: "@correspondia/design-system/components" }),

  stable({ id: "component.form.field", name: "Field", category: "form", exportName: "Field", purpose: "Canonical form-field composition boundary.", tokenDependencies: ["layout"], semanticDependencies: [], states: ["default", "error", "disabled", "read-only"], variants: ["vertical", "inline"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.form.label", name: "Label", category: "form", exportName: "Label", purpose: "Accessible field label with required/optional affordance.", tokenDependencies: ["text"], semanticDependencies: [], states: ["default", "disabled"], variants: ["required", "optional"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.form.description", name: "Description", category: "form", exportName: "Description", purpose: "Field-level explanatory text connected by accessible description.", tokenDependencies: ["text"], semanticDependencies: [], states: ["default"], variants: ["default"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.form.validation-message", name: "Validation Message", category: "form", exportName: "ValidationMessage", purpose: "Field-level validation feedback with explicit status.", tokenDependencies: ["text", "status"], semanticDependencies: [], states: ["error", "warning", "success"], variants: ["inline"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.form.text-input", name: "Text Input", category: "form", exportName: "TextInput", purpose: "Single-line text entry with accessible default labeling contract.", tokenDependencies: ["surface", "text", "action", "layout"], semanticDependencies: [], states: ["default", "focus", "disabled", "read-only", "error", "loading"], variants: ["default", "search"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.form.text-area", name: "Text Area", category: "form", exportName: "TextArea", purpose: "Multiline text entry for descriptions, notes, and long-form configuration values.", tokenDependencies: ["surface", "text", "action", "layout"], semanticDependencies: [], states: ["default", "focus", "disabled", "read-only", "error"], variants: ["default"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.form.select", name: "Select", category: "form", exportName: "Select", purpose: "Native select boundary for bounded option sets.", tokenDependencies: ["surface", "text", "action"], semanticDependencies: [], states: ["default", "focus", "disabled", "error"], variants: ["default"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.form.checkbox", name: "Checkbox", category: "form", exportName: "Checkbox", purpose: "Binary or multi-select boolean control.", tokenDependencies: ["action", "text"], semanticDependencies: [], states: ["default", "checked", "focus", "disabled", "error"], variants: ["default"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.form.radio-group", name: "Radio Group", category: "form", exportName: "RadioGroup", purpose: "Single-choice option group.", tokenDependencies: ["action", "text", "layout"], semanticDependencies: [], states: ["default", "selected", "focus", "disabled", "error"], variants: ["vertical", "inline"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.form.switch", name: "Switch", category: "form", exportName: "Switch", purpose: "Immediate binary setting control.", tokenDependencies: ["action", "text"], semanticDependencies: [], states: ["default", "checked", "focus", "disabled"], variants: ["default"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.form.search-input", name: "Search Input", category: "form", exportName: "SearchInput", purpose: "Search entry with accessible query semantics.", tokenDependencies: ["surface", "text", "action"], semanticDependencies: [], states: ["default", "focus", "disabled", "loading"], variants: ["default"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.form.secret-input", name: "Secret Input", category: "form", exportName: "SecretInput", purpose: "Secret/API-key entry pattern with reveal and copy boundaries.", tokenDependencies: ["surface", "text", "action", "status"], semanticDependencies: [], states: ["default", "revealed", "copied", "error", "disabled"], variants: ["api-key", "secret"], package: "@correspondia/design-system/components" }),

  stable({ id: "component.navigation.side-navigation", name: "Side Navigation", category: "navigation", exportName: "SideNavigation", purpose: "Persistent section navigation for authenticated and documentation contexts.", tokenDependencies: ["surface", "text", "action"], semanticDependencies: [], states: ["default", "collapsed"], variants: ["product", "docs"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.navigation.top-navigation", name: "Top Navigation", category: "navigation", exportName: "TopNavigation", purpose: "Primary top-level navigation for public and product surfaces.", tokenDependencies: ["surface", "text", "action"], semanticDependencies: [], states: ["default", "mobile"], variants: ["public", "product"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.navigation.breadcrumbs", name: "Breadcrumbs", category: "navigation", exportName: "Breadcrumbs", purpose: "Hierarchical location trail.", tokenDependencies: ["text", "layout"], semanticDependencies: [], states: ["default"], variants: ["default"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.navigation.tabs", name: "Tabs", category: "navigation", exportName: "Tabs", purpose: "Peer view switching within a stable context.", tokenDependencies: ["action", "text", "surface"], semanticDependencies: [], states: ["default", "selected", "focus", "disabled"], variants: ["line", "contained"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.navigation.organization-switcher", name: "Organization Switcher", category: "navigation", exportName: "OrganizationSwitcher", purpose: "Generic organization-context selector without owning organization logic.", tokenDependencies: ["surface", "text", "action"], semanticDependencies: ["diagram.semantic.node.organization"], states: ["default", "open", "loading", "error"], variants: ["compact", "full"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.navigation.pagination", name: "Pagination", category: "navigation", exportName: "Pagination", purpose: "Paged collection navigation.", tokenDependencies: ["action", "text"], semanticDependencies: [], states: ["default", "disabled", "current"], variants: ["compact", "full"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.navigation.skip-link", name: "Skip Link", category: "navigation", exportName: "SkipLink", purpose: "Keyboard bypass navigation.", tokenDependencies: ["action", "surface"], semanticDependencies: [], states: ["default", "focus"], variants: ["default"], package: "@correspondia/design-system/components" }),

  stable({ id: "component.data.card", name: "Card", category: "data-display", exportName: "Card", purpose: "Bounded repeated content item.", tokenDependencies: ["surface", "layout"], semanticDependencies: [], states: ["default", "selected", "disabled"], variants: ["default", "interactive"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.data.table", name: "Table", category: "data-display", exportName: "Table", purpose: "Accessible table for structured data; not an advanced data-grid platform.", tokenDependencies: ["surface", "text", "layout"], semanticDependencies: [], states: ["default", "loading", "empty"], variants: ["default", "compact"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.data.list", name: "List", category: "data-display", exportName: "List", purpose: "Semantic list presentation for repeated items.", tokenDependencies: ["text", "layout"], semanticDependencies: [], states: ["default", "empty"], variants: ["ordered", "unordered", "plain"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.data.description-list", name: "Description List", category: "data-display", exportName: "DescriptionList", purpose: "Key-value term/detail presentation.", tokenDependencies: ["text", "layout"], semanticDependencies: [], states: ["default", "missing"], variants: ["stacked", "grid"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.data.badge", name: "Badge", category: "data-display", exportName: "Badge", purpose: "Compact semantic status or category label.", tokenDependencies: ["status", "text", "layout"], semanticDependencies: [], states: ["default", "success", "warning", "error", "information"], variants: ["solid", "subtle"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.data.tag", name: "Tag", category: "data-display", exportName: "Tag", purpose: "Small descriptive classifier.", tokenDependencies: ["surface", "text"], semanticDependencies: [], states: ["default", "selected"], variants: ["default"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.data.metadata", name: "Metadata", category: "data-display", exportName: "Metadata", purpose: "Low-emphasis trace, ownership, or provenance data.", tokenDependencies: ["text"], semanticDependencies: [], states: ["default", "stale"], variants: ["inline", "stacked"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.data.empty-state", name: "Empty State", category: "data-display", exportName: "EmptyState", purpose: "Actionable empty or not-yet-available content state.", tokenDependencies: ["surface", "text", "action"], semanticDependencies: [], states: ["empty"], variants: ["default", "quiet"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.data.status-indicator", name: "Status Indicator", category: "data-display", exportName: "StatusIndicator", purpose: "Text-first state indicator with optional icon support.", tokenDependencies: ["status", "text"], semanticDependencies: [], states: ["success", "warning", "error", "information", "stale", "disconnected", "synchronizing"], variants: ["dot", "bar", "label"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.data.progress", name: "Progress", category: "data-display", exportName: "Progress", purpose: "Progress feedback for determinate or indeterminate completion.", tokenDependencies: ["status", "surface"], semanticDependencies: [], states: ["default", "complete", "error"], variants: ["bar", "inline"], package: "@correspondia/design-system/components" }),

  stable({ id: "component.feedback.alert", name: "Alert", category: "feedback", exportName: "Alert", purpose: "Important contextual message with explicit severity.", tokenDependencies: ["status", "surface", "text"], semanticDependencies: [], states: ["information", "success", "warning", "error"], variants: ["inline", "prominent"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.feedback.banner", name: "Banner", category: "feedback", exportName: "Banner", purpose: "Page-level persistent feedback.", tokenDependencies: ["status", "surface", "text"], semanticDependencies: [], states: ["information", "warning", "error"], variants: ["global", "section"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.feedback.toast", name: "Toast", category: "feedback", exportName: "Toast", purpose: "Temporary non-critical confirmation.", tokenDependencies: ["status", "surface", "text"], semanticDependencies: [], states: ["information", "success", "warning"], variants: ["default"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.feedback.inline-message", name: "Inline Message", category: "feedback", exportName: "InlineMessage", purpose: "Local feedback near a field, component, or section.", tokenDependencies: ["status", "text"], semanticDependencies: [], states: ["information", "success", "warning", "error"], variants: ["default"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.feedback.loading-indicator", name: "Loading Indicator", category: "feedback", exportName: "LoadingIndicator", purpose: "Accessible loading status.", tokenDependencies: ["text", "motion"], semanticDependencies: [], states: ["loading"], variants: ["inline", "block"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.feedback.skeleton", name: "Skeleton", category: "feedback", exportName: "Skeleton", purpose: "Reduced-motion-safe loading placeholder.", tokenDependencies: ["surface", "motion"], semanticDependencies: [], states: ["loading"], variants: ["text", "block"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.feedback.error-summary", name: "Error Summary", category: "feedback", exportName: "ErrorSummary", purpose: "Form or page error summary with links to invalid controls.", tokenDependencies: ["status", "surface", "text"], semanticDependencies: [], states: ["error"], variants: ["default"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.feedback.connection-status", name: "Connection Status", category: "feedback", exportName: "ConnectionStatus", purpose: "Text-first connection state for services, repositories, and providers.", tokenDependencies: ["status", "text"], semanticDependencies: [], states: ["connected", "disconnected", "synchronizing", "stale", "error"], variants: ["inline", "card"], package: "@correspondia/design-system/components" }),

  stable({ id: "component.overlay.dialog", name: "Dialog", category: "overlay", exportName: "Dialog", purpose: "Modal or non-modal dialog contract with focus containment requirements.", tokenDependencies: ["surface", "text", "action"], semanticDependencies: [], states: ["open", "closed"], variants: ["modal", "non-modal"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.overlay.alert-dialog", name: "Alert Dialog", category: "overlay", exportName: "AlertDialog", purpose: "Blocking confirmation for destructive or irreversible actions.", tokenDependencies: ["surface", "text", "action", "status"], semanticDependencies: [], states: ["open", "closed"], variants: ["danger", "warning"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.overlay.drawer", name: "Drawer", category: "overlay", exportName: "Drawer", purpose: "Side panel for secondary tasks without route ownership.", tokenDependencies: ["surface", "text", "action"], semanticDependencies: [], states: ["open", "closed"], variants: ["left", "right", "bottom"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.overlay.popover", name: "Popover", category: "overlay", exportName: "Popover", purpose: "Dismissible contextual panel.", tokenDependencies: ["surface", "text", "action"], semanticDependencies: [], states: ["open", "closed"], variants: ["default"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.overlay.tooltip", name: "Tooltip", category: "overlay", exportName: "Tooltip", purpose: "Short non-interactive clarification.", tokenDependencies: ["surface", "text"], semanticDependencies: [], states: ["open", "closed"], variants: ["default"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.overlay.dropdown-menu", name: "Dropdown Menu", category: "overlay", exportName: "DropdownMenu", purpose: "Action menu with roving focus expectations.", tokenDependencies: ["surface", "text", "action"], semanticDependencies: [], states: ["open", "closed"], variants: ["default"], package: "@correspondia/design-system/components" }),

  stable({ id: "component.disclosure.accordion", name: "Accordion", category: "disclosure", exportName: "Accordion", purpose: "Structured expandable content sections.", tokenDependencies: ["surface", "text", "action"], semanticDependencies: [], states: ["expanded", "collapsed"], variants: ["single", "multiple"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.disclosure.collapsible", name: "Collapsible", category: "disclosure", exportName: "Collapsible", purpose: "Single expandable content region.", tokenDependencies: ["surface", "text", "action"], semanticDependencies: [], states: ["expanded", "collapsed"], variants: ["default"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.disclosure.section-header", name: "Section Header", category: "disclosure", exportName: "SectionHeader", purpose: "Section-level title, description, metadata, and actions.", tokenDependencies: ["text", "layout"], semanticDependencies: [], states: ["default"], variants: ["default", "with-actions"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.disclosure.toolbar", name: "Toolbar", category: "disclosure", exportName: "Toolbar", purpose: "Grouped contextual controls.", tokenDependencies: ["surface", "layout"], semanticDependencies: [], states: ["default"], variants: ["default", "compact"], package: "@correspondia/design-system/components" }),

  stable({ id: "component.diagram.container", name: "Diagram Container", category: "diagram", exportName: "DiagramContainer", purpose: "Responsive diagram frame that preserves source, caption, and accessibility traceability.", tokenDependencies: ["surface", "layout"], semanticDependencies: ["diagram.composition.layering.canvas"], states: ["default", "error", "loading"], variants: ["document", "product", "presentation"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.diagram.caption", name: "Diagram Caption", category: "diagram", exportName: "DiagramCaption", purpose: "Figure caption pattern aligned to the diagram language.", tokenDependencies: ["text"], semanticDependencies: [], states: ["default"], variants: ["default"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.diagram.legend", name: "Diagram Legend", category: "diagram", exportName: "DiagramLegend", purpose: "Accessible semantic legend for diagram nodes and connectors.", tokenDependencies: ["surface", "text", "layout"], semanticDependencies: ["diagram.semantic.node.evidence", "diagram.semantic.node.governance"], states: ["default"], variants: ["compact", "full"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.diagram.accessibility-summary", name: "Diagram Accessibility Summary", category: "diagram", exportName: "DiagramAccessibilitySummary", purpose: "Text alternative and traversal summary for diagrams.", tokenDependencies: ["text", "surface"], semanticDependencies: [], states: ["default"], variants: ["visible", "visually-hidden"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.diagram.metadata", name: "Diagram Metadata", category: "diagram", exportName: "DiagramMetadata", purpose: "Diagram source, version, conformance, and provenance metadata.", tokenDependencies: ["text"], semanticDependencies: [], states: ["default", "stale"], variants: ["inline", "stacked"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.diagram.conformance-status", name: "Conformance Status Badge", category: "diagram", exportName: "ConformanceStatusBadge", purpose: "Diagram conformance state derived from DESIGN-0004B diagnostics.", tokenDependencies: ["status", "text"], semanticDependencies: ["diagram.semantic.node.evidence"], states: ["conformant", "warning", "nonconforming"], variants: ["badge", "inline"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.diagram.error-summary", name: "Diagram Error Summary", category: "diagram", exportName: "DiagramErrorSummary", purpose: "Grouped diagram diagnostics with remediation-oriented language.", tokenDependencies: ["status", "surface", "text"], semanticDependencies: [], states: ["error", "warning"], variants: ["default"], package: "@correspondia/design-system/components" }),
  stable({ id: "component.diagram.preview-card", name: "Diagram Preview Card", category: "diagram", exportName: "DiagramPreviewCard", purpose: "Reference diagram preview for catalogs, docs, and reports.", tokenDependencies: ["surface", "text", "layout"], semanticDependencies: [], states: ["default", "loading", "error"], variants: ["catalog", "compact"], package: "@correspondia/design-system/components" }),

  experimental({ id: "component.navigation.command-menu", name: "Command Menu", category: "navigation", exportName: "CommandMenu", purpose: "Keyboard command discovery; deferred until product needs stabilize.", tokenDependencies: ["surface", "text", "action"], semanticDependencies: [], states: ["open", "closed"], variants: ["default"], package: "@correspondia/design-system/components" }),
  experimental({ id: "component.data.advanced-data-grid", name: "Advanced Data Grid", category: "data-display", exportName: "AdvancedDataGrid", purpose: "High-density grid behavior; deferred to avoid premature grid platform.", tokenDependencies: ["surface", "text"], semanticDependencies: [], states: ["default"], variants: ["experimental"], package: "@correspondia/design-system/components" }),
  experimental({ id: "component.disclosure.tree", name: "Tree", category: "disclosure", exportName: "Tree", purpose: "Hierarchical navigation or object browser; deferred pending accessibility and consumer evidence.", tokenDependencies: ["surface", "text", "action"], semanticDependencies: [], states: ["expanded", "collapsed", "selected"], variants: ["default"], package: "@correspondia/design-system/components" }),
  experimental({ id: "component.diagram.toolbar", name: "Diagram Toolbar", category: "diagram", exportName: "DiagramToolbar", purpose: "Diagram-level auxiliary actions; experimental until renderer/consumer requirements stabilize.", tokenDependencies: ["surface", "action"], semanticDependencies: [], states: ["default"], variants: ["default"], package: "@correspondia/design-system/components" }),
  experimental({ id: "component.diagram.semantic-element-inspector", name: "Semantic Element Inspector", category: "diagram", exportName: "SemanticElementInspector", purpose: "Inspector panel for semantic diagram elements; experimental and non-renderer-owned.", tokenDependencies: ["surface", "text"], semanticDependencies: ["diagram.semantic.node.representation"], states: ["default"], variants: ["default"], package: "@correspondia/design-system/components" })
];

export const consumerAudit = [
  {
    repository: "finnkina/correspondia-product",
    framework: "Vite + React 19 + TypeScript",
    findings: ["Application-owned authentication, organization, AI-provider, GitHub integration, assessment, and workspace surfaces.", "No shared design package consumption detected in audit clone.", "Critical component needs include settings forms, connection status, organization context, alerts, tables, and navigation."],
    classification: "migration-candidate",
    recommendedProof: "Use canonical form, navigation, status, and connection components in organization/settings/provider examples before broad migration."
  },
  {
    repository: "finnkina/correspondia-www",
    framework: "Next 16 + React 19 + Tailwind",
    findings: ["Existing local components include SiteHeader, SiteFooter, ArticleCard, ArticleHeader, ArticleBody, RelatedArticles, CategoryPill, FeaturedArticle, NewsletterCTA, and Marketing.", "Tailwind is active; public components are repository-specific compositions over shared future primitives."],
    classification: "migration-candidate",
    recommendedProof: "Use canonical top navigation, button, card, prose, metadata, and footer-adjacent primitives in public examples."
  },
  {
    repository: "finnkina/correspondia-docs",
    framework: "Repository foundation only",
    findings: ["README-only repository at audit time; no frontend component implementation detected."],
    classification: "foundation",
    recommendedProof: "Provide documentation navigation, prose, callout, code, and diagram container consumption contract."
  },
  {
    repository: "finnkina/correspondia-blog",
    framework: "Repository foundation only",
    findings: ["README-only repository at audit time; no frontend component implementation detected."],
    classification: "foundation",
    recommendedProof: "Provide article header, metadata, related-content card, prose, and diagram figure consumption contract."
  }
];

export const release = {
  version: componentLibraryVersion,
  status: "initial-stable",
  date: "2026-07-19",
  compatibility: {
    tokens: "DESIGN-0001 v0.1.0",
    diagramRuntime: "DESIGN-0004B v0.1.0",
    diagramTemplateLibrary: "DESIGN-0004C v0.1.0",
    react: "React-compatible adapter boundary documented; core package remains framework-neutral.",
    ssr: "No DOM access at import time; HTML/string render helpers are deterministic."
  }
};
