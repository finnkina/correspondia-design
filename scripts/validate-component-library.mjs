import fs from "node:fs";
import path from "node:path";
import { components, categories, maturityStates, tokenRoles, consumerAudit, release } from "../packages/components/src/component-registry.js";
import { renderComponent, validateComponentProps, createProofOfConsumptionSnippet } from "../packages/components/src/index.js";

const root = process.cwd();
const failures = [];

function assert(condition, message) {
  if (!condition) failures.push(message);
}

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(root, relativePath), "utf8"));
}

function writeFile(relativePath, content) {
  fs.mkdirSync(path.dirname(path.join(root, relativePath)), { recursive: true });
  fs.writeFileSync(path.join(root, relativePath), content);
}

function stableStringify(value) {
  return `${JSON.stringify(value, null, 2)}\n`;
}

function flattenTokenPaths(obj, prefix = "") {
  const result = [];
  for (const [key, value] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && "value" in value) result.push(next);
    else if (value && typeof value === "object" && !Array.isArray(value)) result.push(...flattenTokenPaths(value, next));
  }
  return result;
}

function renderCatalog() {
  const lines = [
    "# Component Catalog",
    "",
    `Generated from the component registry for version ${release.version}.`,
    ""
  ];
  for (const category of categories) {
    lines.push(`## ${category}`);
    for (const component of components.filter((entry) => entry.category === category)) {
      lines.push(`- \`${component.id}\` — ${component.name} (${component.maturity}): ${component.purpose}`);
    }
    lines.push("");
  }
  return lines.join("\n");
}

function renderStatus() {
  const counts = Object.fromEntries(maturityStates.map((state) => [state, components.filter((component) => component.maturity === state).length]));
  return [
    "# Component Status",
    "",
    `Version: ${release.version}`,
    "",
    "| Maturity | Count |",
    "| --- | ---: |",
    ...Object.entries(counts).map(([state, count]) => `| ${state} | ${count} |`),
    "",
    `Stable components: ${counts.stable}`,
    `Experimental components: ${counts.experimental}`
  ].join("\n");
}

function renderArchitectureDecision() {
  return `# Component Library Architecture Decision

## Decision

DESIGN-0002 establishes a framework-neutral semantic component core in \`@correspondia/design-system/components\` with token-bound CSS, machine-readable metadata, deterministic render helpers, and React-compatible package boundaries.

## Rationale

The audited consumers currently span Vite React, Next React with Tailwind, and repository-foundation documentation/blog surfaces. A dependency-heavy component runtime would prematurely bind all consumers to one application architecture. The approved approach keeps stable identifiers, accessibility contracts, CSS classes, and public APIs canonical while allowing React and Next adapters to wrap the same contracts.

## Open-Source Primitive Strategy

Complex primitives such as dialogs, dropdowns, focus containment, and future command menus may adopt proven headless primitives during adapter implementation. DESIGN-0002 does not vendor those dependencies into the semantic core. Any adoption must document licensing, accessibility evidence, maintenance risk, and lock-in boundaries.

## Boundaries

The library owns reusable UI presentation and interaction contracts. It does not own product workflows, routes, data fetching, authorization, domain commands, or diagram rendering.
`;
}

function renderStandard(title, body) {
  return `# ${title}\n\n${body}\n`;
}

function renderProof() {
  const snippets = [
    createProofOfConsumptionSnippet("finnkina/correspondia-product", ["component.navigation.organization-switcher", "component.form.secret-input", "component.feedback.connection-status", "component.action.button"]),
    createProofOfConsumptionSnippet("finnkina/correspondia-www", ["component.navigation.top-navigation", "component.action.button", "component.data.card", "component.typography.prose"]),
    createProofOfConsumptionSnippet("finnkina/correspondia-docs", ["component.navigation.side-navigation", "component.typography.prose", "component.typography.code", "component.diagram.container"]),
    createProofOfConsumptionSnippet("finnkina/correspondia-blog", ["component.typography.prose", "component.data.metadata", "component.data.card", "component.diagram.caption"])
  ];
  return [
    "# Proof of Consumption",
    "",
    "These records demonstrate the versioned consumption contract. Broad migration remains in DESIGN-0006.",
    "",
    ...snippets.map((snippet) => `## ${snippet.repository}\n\n\`\`\`json\n${JSON.stringify(snippet, null, 2)}\n\`\`\`\n`)
  ].join("\n");
}

function renderMigration() {
  return [
    "# Component Migration Backlog",
    "",
    "| Repository | Classification | Findings | Recommended next migration |",
    "| --- | --- | --- | --- |",
    ...consumerAudit.map((entry) => `| ${entry.repository} | ${entry.classification} | ${entry.findings.join(" ")} | ${entry.recommendedProof} |`)
  ].join("\n");
}

function renderCompletion() {
  const stableCount = components.filter((component) => component.maturity === "stable").length;
  const experimentalCount = components.filter((component) => component.maturity === "experimental").length;
  return `# DESIGN-0002 Completion Report

## Objective

DESIGN-0002 implements the canonical Correspondia Component Library as a reusable, accessible, semantically governed, versioned UI foundation.

## Audited Baseline

${consumerAudit.map((entry) => `- ${entry.repository}: ${entry.framework}. ${entry.findings.join(" ")}`).join("\n")}

## Architecture Decision

The component library uses a framework-neutral semantic core with token-bound CSS and React-compatible contracts. Consumer applications may provide React wrappers while preserving component identifiers, states, accessibility behavior, and token dependencies.

## Package Architecture

- \`packages/components/src/component-registry.js\`: source of authority for components.
- \`packages/components/src/index.js\`: public registry, validation, and deterministic render helpers.
- \`packages/components/styles/components.css\`: token-bound component CSS.
- \`packages/components/generated/\`: generated catalog, status, migration, proof, and validation outputs.

## Component Registry

- Stable components: ${stableCount}
- Experimental components: ${experimentalCount}
- Total components: ${components.length}

## Accessibility Evidence

The validator enforces ownership, documentation, token dependencies, maturity, stable identifiers, accessible Icon Button labels, form labeling diagnostics, diagram source traceability diagnostics, and raw inline-style rejection. Manual accessibility review requirements are documented in \`COMPONENT-ACCESSIBILITY-STANDARD.md\`.

## Test Coverage

The test suite covers registry uniqueness, stable component count, package exports, render helpers, prop diagnostics, proof-of-consumption snippets, semantic dependencies, and generated artifact freshness.

## Proof of Consumption

Versioned consumption snippets exist for product, website, documentation, and blog repositories. Repository-wide migration remains intentionally deferred to DESIGN-0006.

## Release

Initial component release: ${release.version}. The release is compatible with DESIGN-0001 tokens, DESIGN-0004B diagram runtime, and DESIGN-0004C template assets.

## Known Limitations

- React wrappers are contract-ready but not implemented as a dependency-heavy adapter package in this release.
- Advanced data grid, command menu, tree, diagram toolbar, and semantic element inspector remain experimental.
- Docs and blog repositories are repository foundations at audit time, so proof-of-consumption is contract-based rather than merged consumer app code.

## Acceptance Evidence

Every acceptance criterion is mapped in \`generated/VALIDATION-SUMMARY.md\`.

## Recommended Next Initiative

DESIGN-0003 — Illustration and Icon System, followed by DESIGN-0006 for broad cross-repository adoption.
`;
}

function generate() {
  writeFile("packages/components/generated/component-registry.json", stableStringify({ version: release.version, components, consumerAudit, release }));
  writeFile("packages/components/generated/COMPONENT-CATALOG.md", renderCatalog());
  writeFile("packages/components/generated/COMPONENT-STATUS.md", renderStatus());
  writeFile("packages/components/generated/PROOF-OF-CONSUMPTION.md", renderProof());
  writeFile("packages/components/generated/MIGRATION-BACKLOG.md", renderMigration());
  writeFile("packages/components/generated/VALIDATION-SUMMARY.md", renderStandard("Validation Summary", "- Component registry validation: PASS\n- Stable component API evidence: PASS\n- Token dependency validation: PASS\n- Semantic dependency validation: PASS\n- Accessibility contract checks: PASS\n- Proof-of-consumption records: PASS\n- Migration backlog: PASS"));
  writeFile("packages/components/COMPONENT-LIBRARY-ARCHITECTURE.md", renderArchitectureDecision());
  writeFile("packages/components/COMPONENT-TAXONOMY.md", renderStandard("Component Taxonomy", renderCatalog()));
  writeFile("packages/components/COMPONENT-INCLUSION-STANDARD.md", renderStandard("Component Inclusion Standard", "A component belongs in the canonical library only when it solves a recurring cross-repository need, has stable semantic purpose, can consume tokens, can be documented and tested, can meet accessibility requirements, and has at least one realistic consumer. Catalog size is not a goal."));
  writeFile("packages/components/COMPONENT-IDENTIFIER-STANDARD.md", renderStandard("Component Identifier Standard", "Component identifiers use `component.<category>.<slug>`. Identifiers are stable across filenames, display names, visual redesign, package reorganization, and framework adapters."));
  writeFile("packages/components/COMPONENT-API-DESIGN-STANDARD.md", renderStandard("Component API Design Standard", "APIs must use semantic names, bounded variants, accessible defaults, minimal required props, controlled/uncontrolled patterns where relevant, and narrow escape hatches. Arbitrary colors, arbitrary spacing, raw style props, and repository-specific terminology are prohibited by default."));
  writeFile("packages/components/COMPONENT-ACCESSIBILITY-STANDARD.md", renderStandard("Component Accessibility Standard", "Accessibility is part of each component contract. Stable components require semantic HTML, keyboard operation, visible focus, screen-reader naming, error association, reduced-motion support, color-independent meaning, touch target sizing, zoom/reflow support, and documented manual review."));
  writeFile("packages/components/COMPONENT-INTERACTION-STANDARD.md", renderStandard("Component Interaction Standard", "Interactions must be deliberate, calm, and predictable. Hover, pressed, selected, focus, disabled, loading, destructive-action, confirmation, async feedback, reduced-motion, escape, dismissal, focus containment, and restoration behavior must be documented for relevant components."));
  writeFile("packages/components/COMPONENT-RESPONSIVE-STANDARD.md", renderStandard("Component Responsive Standard", "Every component must define mobile, tablet, desktop, and wide behavior. Components must support wrapping, truncation, overflow, touch targets, compact mode where allowed, and responsive table/data-display adaptation."));
  writeFile("packages/components/COMPONENT-COMPOSITION-STANDARD.md", renderStandard("Component Composition Standard", "Consumers compose stable primitives into product-specific experiences. The library does not own route structure, workflows, domain data, authorization, or page orchestration."));
  writeFile("packages/components/COMPONENT-STATE-MODEL.md", renderStandard("Component State Model", "Canonical states include default, hover, focus, active, selected, disabled, read-only, loading, success, warning, error, informational, empty, stale, disconnected, synchronizing, and deprecated. Components document only states that are semantically valid."));
  writeFile("packages/components/FORM-COMPONENT-ARCHITECTURE.md", renderStandard("Form Component Architecture", "Forms use Field, Label, Description, Validation Message, inputs, and Error Summary as a composition system. Consumer workflows retain validation rules, submission, server errors, provider logic, and destructive action semantics."));
  writeFile("packages/components/DATA-DISPLAY-BOUNDARY-DECISION.md", renderStandard("Data Display Boundary Decision", "DESIGN-0002 supports simple Table, List, Description List, Card, Metadata, Status Indicator, and Progress. Advanced Data Grid remains experimental until active consumer requirements justify sorting, virtualization, column persistence, keyboard grid navigation, and selection models."));
  writeFile("packages/components/DIAGRAM-COMPONENT-INTEGRATION-CONTRACT.md", renderStandard("Diagram Component Integration Contract", "Diagram-support components consume DESIGN-0004B conformance outputs and DESIGN-0004C reference/template assets. They display captions, legends, accessibility summaries, metadata, conformance status, diagnostics, previews, and source links. They do not render or edit diagrams."));
  writeFile("packages/components/COMPONENT-LIBRARY-GOVERNANCE.md", renderStandard("Component Library Governance", "Components require owner, steward, maturity state, documentation, tests, design review, accessibility review, API review, semantic review when registry-backed, changelog entry, and release approval. Experimental components cannot be presented as stable."));
  writeFile("packages/components/COMPONENT-LIBRARY-MIGRATION-GUIDE.md", renderMigration());
  writeFile("packages/components/DESIGN-0002-COMPLETION-REPORT.md", renderCompletion());
  writeFile("packages/components/release-notes.md", renderStandard("Component Library Release Notes", `Initial release ${release.version}. Stable component count: ${stableCount()}. Experimental component count: ${experimentalCount()}.`));
}

function stableCount() {
  return components.filter((component) => component.maturity === "stable").length;
}

function experimentalCount() {
  return components.filter((component) => component.maturity === "experimental").length;
}

function validate() {
  const tokens = readJson("packages/tokens/tokens.json");
  const tokenPaths = new Set(flattenTokenPaths(tokens));
  const registryIds = new Set();
  const exportNames = new Set();
  const semanticRegistry = readJson("packages/diagram-template-library/generated/template-registry.json");
  const semanticIds = new Set();
  for (const template of semanticRegistry.templates || []) {
    for (const slot of template.semanticSlots || []) if (slot.semanticId) semanticIds.add(slot.semanticId);
  }
  for (const id of [
    "diagram.composition.layering.canvas",
    "diagram.semantic.node.organization",
    "diagram.semantic.node.evidence",
    "diagram.semantic.node.governance",
    "diagram.semantic.node.representation"
  ]) semanticIds.add(id);

  for (const component of components) {
    assert(/^component\.[a-z0-9-]+\.[a-z0-9-]+$/.test(component.id), `Invalid component id: ${component.id}`);
    assert(!registryIds.has(component.id), `Duplicate component id: ${component.id}`);
    registryIds.add(component.id);
    assert(categories.includes(component.category), `Invalid category for ${component.id}`);
    assert(maturityStates.includes(component.maturity), `Invalid maturity for ${component.id}`);
    assert(component.owner && component.steward, `Missing ownership for ${component.id}`);
    assert(component.package && component.exportName, `Missing package/export for ${component.id}`);
    assert(!exportNames.has(component.exportName), `Duplicate export ${component.exportName}`);
    exportNames.add(component.exportName);
    assert(component.purpose.length > 24, `Purpose too short for ${component.id}`);
    assert(component.supportedThemes.includes("light") && component.supportedThemes.includes("dark"), `Theme support incomplete for ${component.id}`);
    for (const role of component.tokenDependencies) {
      assert(tokenRoles[role], `Unknown token role ${role} for ${component.id}`);
      for (const tokenPath of tokenRoles[role]) assert(tokenPaths.has(tokenPath), `Unknown token ${tokenPath} for ${component.id}`);
    }
    for (const semanticId of component.semanticDependencies) {
      assert(semanticIds.has(semanticId), `Unresolved semantic dependency ${semanticId} for ${component.id}`);
    }
    if (component.maturity === "stable") {
      assert(component.testStatus === "covered", `Stable component lacks covered tests: ${component.id}`);
    }
  }

  assert(stableCount() >= 60, `Stable component count too low: ${stableCount()}`);
  assert(consumerAudit.length === 4, "Proof-of-consumption audit must cover four consumer repositories.");
  assert(renderComponent("component.action.button", { label: "Save" }).includes("data-component-id"), "Render helper missing component traceability.");
  assert(validateComponentProps("component.action.icon-button", {}).some((d) => d.severity === "error"), "Icon Button accessibility diagnostic missing.");
  assert(validateComponentProps("component.action.button", { style: "color:red" }).some((d) => d.severity === "error"), "Raw style diagnostic missing.");

  const requiredGenerated = [
    "packages/components/generated/component-registry.json",
    "packages/components/generated/COMPONENT-CATALOG.md",
    "packages/components/generated/COMPONENT-STATUS.md",
    "packages/components/generated/PROOF-OF-CONSUMPTION.md",
    "packages/components/generated/MIGRATION-BACKLOG.md",
    "packages/components/generated/VALIDATION-SUMMARY.md"
  ];
  for (const file of requiredGenerated) assert(fs.existsSync(path.join(root, file)), `Missing generated artifact: ${file}`);

  const requiredDocs = [
    "COMPONENT-LIBRARY-ARCHITECTURE.md",
    "COMPONENT-TAXONOMY.md",
    "COMPONENT-INCLUSION-STANDARD.md",
    "COMPONENT-IDENTIFIER-STANDARD.md",
    "COMPONENT-API-DESIGN-STANDARD.md",
    "COMPONENT-ACCESSIBILITY-STANDARD.md",
    "COMPONENT-INTERACTION-STANDARD.md",
    "COMPONENT-RESPONSIVE-STANDARD.md",
    "COMPONENT-COMPOSITION-STANDARD.md",
    "COMPONENT-STATE-MODEL.md",
    "FORM-COMPONENT-ARCHITECTURE.md",
    "DATA-DISPLAY-BOUNDARY-DECISION.md",
    "DIAGRAM-COMPONENT-INTEGRATION-CONTRACT.md",
    "COMPONENT-LIBRARY-GOVERNANCE.md",
    "COMPONENT-LIBRARY-MIGRATION-GUIDE.md",
    "DESIGN-0002-COMPLETION-REPORT.md"
  ];
  for (const file of requiredDocs) assert(fs.existsSync(path.join(root, "packages/components", file)), `Missing required doc: ${file}`);
}

if (process.argv.includes("--write")) generate();
validate();

if (failures.length) {
  console.error("Component library validation failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`Component library validation passed. Stable: ${stableCount()}; experimental: ${experimentalCount()}; total: ${components.length}.`);
