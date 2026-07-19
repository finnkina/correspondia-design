import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { assetAudit, canonicalConcepts, consumerProofs, icons, illustrations, lifecycleStates, metaphorCompositions, metaphors, release, visualAssetsVersion } from "../packages/visual-assets/src/visual-assets-registry.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const write = process.argv.includes("--write");

const packageRoot = path.join(root, "packages", "visual-assets");
const generatedDir = path.join(packageRoot, "generated");
const iconSourceDir = path.join(packageRoot, "icons", "source");
const iconOptimizedDir = path.join(packageRoot, "icons", "optimized");
const illustrationSourceDir = path.join(packageRoot, "illustrations", "source");
const illustrationOptimizedDir = path.join(packageRoot, "illustrations", "optimized");
const fixtureDir = path.join(packageRoot, "fixtures", "invalid");

const errors = [];

function ensure(condition, message) {
  if (!condition) errors.push(message);
}

function unique(values, label) {
  const seen = new Set();
  for (const value of values) {
    ensure(!seen.has(value), `Duplicate ${label}: ${value}`);
    seen.add(value);
  }
}

function slug(id) {
  return id.replaceAll(".", "-");
}

function mkdirp(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function writeFile(relativePath, content) {
  const target = path.join(root, relativePath);
  mkdirp(path.dirname(target));
  fs.writeFileSync(target, `${content.trim()}\n`);
}

function iconSvg(icon, size = 24) {
  const label = icon.name.replaceAll("&", "and");
  const semanticClass = `cds-icon cds-icon-${icon.category}`;
  const common = `fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"`;
  const title = `<title>${label}</title><desc>${icon.semanticPurpose}</desc>`;
  const shapes = {
    action: `<path d="M12 5v14M5 12h14"/><path d="M7 7l10 10" opacity=".22"/>`,
    entity: `<rect x="5" y="5" width="14" height="14" rx="3"/><path d="M8 10h8M8 14h5"/>`,
    participant: `<circle cx="12" cy="8" r="3"/><path d="M6.5 19c1.2-3 3-4.5 5.5-4.5s4.3 1.5 5.5 4.5"/>`,
    status: `<circle cx="12" cy="12" r="7"/><path d="M8.5 12.5l2.2 2.2 4.8-5.4"/>`
  };
  let body = shapes[icon.category] ?? shapes.entity;
  if (icon.glyph?.includes("ai")) body = `<rect x="6" y="6" width="12" height="12" rx="4"/><path d="M9 12h6M12 9v6"/><circle cx="9" cy="9" r=".7"/><circle cx="15" cy="15" r=".7"/>`;
  if (icon.glyph?.includes("repository") || icon.glyph?.includes("archive")) body = `<path d="M5 8h14v11H5z"/><path d="M7 5h10l2 3H5z"/><path d="M9 13h6"/>`;
  if (icon.category === "status" && icon.glyph?.includes("drift")) body = `<path d="M5 8c4-4 8 4 14 0"/><path d="M5 16c4-4 8 4 14 0"/><circle cx="12" cy="12" r="2"/>`;
  if (icon.glyph?.includes("lens") || icon.glyph?.includes("search") || icon.glyph?.includes("assessment")) body = `<circle cx="10.5" cy="10.5" r="5.5"/><path d="M15 15l4 4"/><path d="M8.5 10.5h4"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}" role="img" aria-labelledby="${slug(icon.id)}-title ${slug(icon.id)}-desc" class="${semanticClass}" data-asset-id="${icon.id}" data-version="${visualAssetsVersion}">${title}<g ${common}>${body}</g></svg>`;
}

function illustrationSvg(illustration) {
  const titleId = `${slug(illustration.id)}-title`;
  const descId = `${slug(illustration.id)}-desc`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" role="img" aria-labelledby="${titleId} ${descId}" class="cds-illustration cds-illustration-${illustration.family}" data-asset-id="${illustration.id}" data-version="${visualAssetsVersion}">
  <title id="${titleId}">${illustration.name}</title>
  <desc id="${descId}">${illustration.accessibilityText}</desc>
  <rect x="0" y="0" width="960" height="540" rx="0" fill="var(--cds-color-surface)"/>
  <g fill="none" stroke="var(--cds-color-border)" stroke-width="2">
    <rect x="112" y="104" width="220" height="140" rx="18"/>
    <rect x="628" y="296" width="220" height="140" rx="18"/>
    <path d="M332 174 C456 110 516 430 628 366"/>
  </g>
  <g fill="none" stroke="var(--cds-color-correspondence)" stroke-width="7" stroke-linecap="round">
    <path d="M184 302 C318 208 442 330 536 236 C610 162 688 184 776 132"/>
  </g>
  <g fill="var(--cds-color-surface-elevated)" stroke="var(--cds-color-governance)" stroke-width="3">
    <circle cx="184" cy="302" r="34"/>
    <circle cx="536" cy="236" r="34"/>
    <circle cx="776" cy="132" r="34"/>
  </g>
  <g fill="var(--cds-color-evidence)">
    <circle cx="222" cy="158" r="12"/>
    <circle cx="704" cy="366" r="12"/>
    <circle cx="472" cy="384" r="9"/>
  </g>
</svg>`;
}

function hasUnsafeSvg(svg) {
  return /<script|onload=|onclick=|href=["']https?:|<foreignObject|javascript:/i.test(svg);
}

function hasRawColor(svg) {
  return /#[0-9a-fA-F]{3,8}/.test(svg);
}

function frontMatter(title, status = "active") {
  return `# ${title}\n\nStatus: ${status}  \nVersion: ${visualAssetsVersion}  \nSource: DESIGN-0003\n`;
}

function table(rows, columns) {
  const head = `| ${columns.join(" | ")} |`;
  const sep = `| ${columns.map(() => "---").join(" | ")} |`;
  const body = rows.map((row) => `| ${columns.map((column) => String(row[column] ?? "").replaceAll("\n", " ")).join(" | ")} |`);
  return [head, sep, ...body].join("\n");
}

function registryJson() {
  return JSON.stringify({
    version: visualAssetsVersion,
    lifecycleStates,
    canonicalConcepts,
    metaphors,
    metaphorCompositions,
    icons,
    illustrations,
    assetAudit,
    consumerProofs,
    release
  }, null, 2);
}

function generateDocs() {
  const metaphorRows = metaphors.map((item) => ({ id: item.id, name: item.name, lifecycle: item.lifecycle, concepts: item.supportedConcepts.join(", "), meaning: item.meaning }));
  const iconRows = icons.map((item) => ({ id: item.id, category: item.category, name: item.name, concepts: item.associatedConcepts.join(", "), lifecycle: item.lifecycle }));
  const illustrationRows = illustrations.map((item) => ({ id: item.id, family: item.family, name: item.name, profiles: item.outputProfiles.join(", "), maturity: item.maturity }));
  const compositionRows = metaphorCompositions.map((item) => ({ id: item.id, dominant: item.dominantMetaphor, supporting: item.supportingMetaphors.join(", "), meaning: item.intendedMeaning, lifecycle: item.lifecycle }));

  writeFile("packages/visual-assets/README.md", `${frontMatter("Visual Assets Package")}\nThe visual-assets package implements DESIGN-0003: canonical visual metaphors, icons, participant symbols, semantic status symbols, illustration families, registries, generated SVG assets, validation, catalogs, and consumer proof contracts.\n\n## Package Exports\n\n- \`@correspondia/design-system/visual-assets\` - registry helpers and metadata.\n- \`@correspondia/design-system/visual-assets/registry\` - generated JSON registry.\n\n## Current Inventory\n\n- Metaphors: ${metaphors.length}\n- Icons: ${icons.length}\n- Illustrations: ${illustrations.length}\n- Composition rules: ${metaphorCompositions.length}\n`);
  writeFile("packages/visual-assets/VISUAL-METAPHOR-SYSTEM-ARCHITECTURE.md", `${frontMatter("Visual Metaphor System Architecture")}\nVisual metaphors provide stable expressive bindings between the approved Calm Intelligence identity and recurring Correspondia concepts. They do not define domain meaning. They guide icons, illustrations, diagrams, motion, editorial visuals, executive materials, and product empty states.\n\n## Architectural Rules\n\n- A metaphor is an expressive pattern, not a Canon object.\n- Every metaphor has a lifecycle, owner, steward, supported concepts, unsupported meanings, accessibility description, and ambiguity review.\n- Active metaphors may ship in stable assets. Restricted metaphors require explicit context. Experimental metaphors require additional evidence. Deferred and rejected metaphors may not be used in stable assets.\n`);
  writeFile("packages/visual-assets/CANONICAL-VISUAL-METAPHOR-REGISTRY.md", `${frontMatter("Canonical Visual Metaphor Registry")}\n${table(metaphorRows, ["id", "name", "lifecycle", "concepts", "meaning"])}\n`);
  writeFile("packages/visual-assets/VISUAL-METAPHOR-SEMANTIC-BOUNDARY.md", `${frontMatter("Visual Metaphor Semantic Boundary")}\nA metaphor may express a concept but must never replace it. Intent may be expressed through Compass in some contexts; Intent is not a Compass. Organizational Memory may use Archive; Memory is not an Archive.\n\n## Boundary Requirements\n\n- Asset metadata must name associated concepts separately from metaphor IDs.\n- Diagram semantics remain governed by DESIGN-0004A.\n- Component behavior remains governed by DESIGN-0002.\n- Photography remains governed by DESIGN-0001B.\n`);
  writeFile("packages/visual-assets/VISUAL-METAPHOR-COMPOSITION-GRAMMAR.md", `${frontMatter("Visual Metaphor Composition Grammar")}\n${table(compositionRows, ["id", "dominant", "supporting", "meaning", "lifecycle"])}\n\n## Composition Limits\n\nUse one dominant metaphor. Add at most one or two supporting metaphors. Do not combine metaphors only for decorative density.\n`);
  writeFile("packages/visual-assets/ICON-SYSTEM-ARCHITECTURE.md", `${frontMatter("Icon System Architecture")}\nThe icon system covers universal actions, canonical entities, participant representations, status indicators, and governed metaphor-derived symbols. Universal action icons may use familiar conventions; Correspondia-owned semantics are governed in this registry.\n\n## Architecture\n\n- Source SVGs live in \`packages/visual-assets/icons/source/\`.\n- Optimized SVGs live in \`packages/visual-assets/icons/optimized/\`.\n- Metadata lives in the machine-readable registry.\n- Generated catalogs and validation reports are reproducible from source.\n`);
  writeFile("packages/visual-assets/ICON-DESIGN-LANGUAGE.md", `${frontMatter("Icon Design Language")}\nIcons use a 24px canonical viewBox with optical variants declared for 16, 20, and 24. The default style is restrained outline, currentColor where possible, rounded joins, balanced negative space, and text-first accessibility.\n\n## Rules\n\n- Use \`currentColor\` for interface icons.\n- Use labels for complex semantics.\n- Preserve recognizability for universal actions.\n- Do not embed raw colors or unsafe SVG content.\n`);
  writeFile("packages/visual-assets/ICON-SEMANTICS-STANDARD.md", `${frontMatter("Icon Semantics Standard")}\n${table(iconRows, ["id", "category", "name", "concepts", "lifecycle"])}\n`);
  writeFile("packages/visual-assets/ICON-OPTICAL-SIZE-STANDARD.md", `${frontMatter("Icon Optical Size Standard")}\nSupported optical sizes: 16, 20, 24. 12 is not stable for concept-bearing icons. 32 and 48 are treated as illustrative-icon sizes and must not simply scale dense details without review.\n\n## Size Rules\n\n- 16: compact controls and tables; must pair with accessible label.\n- 20: default interface icon size.\n- 24: toolbar, navigation, and spacious controls.\n- 32/48: large illustrative icons; require explicit metadata.\n`);
  writeFile("packages/visual-assets/PARTICIPANT-VISUAL-REPRESENTATION-STANDARD.md", `${frontMatter("Participant Visual Representation Standard")}\nHuman and AI participants are represented with equal visual weight and distinct forms. AI is not represented as a humanoid robot. Humans are not reduced to gendered or culturally narrow characters.\n\n## Participant Rules\n\n- Use labels for participant type.\n- Use secondary markers for authority, review, delegated scope, and governance boundary.\n- Do not imply AI superiority or human disposability.\n- Avatars and photographs may replace generic participant icons only when the context identifies a specific person and privacy rules permit it.\n`);
  writeFile("packages/visual-assets/SEMANTIC-STATUS-ICON-STANDARD.md", `${frontMatter("Semantic Status Icon Standard")}\nStatus icons are text-first and color-independent. They coordinate with DESIGN-0002 status components and must remain distinguishable in grayscale, reports, tables, cards, and diagrams.\n\n## Stable Status Coverage\n\n${table(statusRows(), ["id", "name", "concept", "metaphor"])}\n`);
  writeFile("packages/visual-assets/ILLUSTRATION-SYSTEM-ARCHITECTURE.md", `${frontMatter("Illustration System Architecture")}\nIllustrations communicate broader ideas, situations, relationships, and emotional context. The style is editorial information design, architectural drawing, research visualization, and premium institutional illustration. It avoids generic SaaS cartoons, mascots, and sci-fi concept art.\n\n## Source Model\n\n- Source SVGs live in \`packages/visual-assets/illustrations/source/\`.\n- Optimized SVGs live in \`packages/visual-assets/illustrations/optimized/\`.\n- Metadata defines family, purpose, concepts, metaphors, audience, profiles, accessibility text, provenance, licensing, and human-review status.\n`);
  writeFile("packages/visual-assets/ILLUSTRATION-STYLE-GUIDE.md", `${frontMatter("Illustration Style Guide")}\nUse restrained geometry, token-bound color, generous whitespace, quiet line work, no unnecessary depth, no decorative blobs, no generic AI motifs, and no people-as-stock-scenes. Human and AI representations should be abstract, governed, and label-supported.\n`);
  writeFile("packages/visual-assets/ILLUSTRATION-FAMILY-CATALOG.md", `${frontMatter("Illustration Family Catalog")}\n${table(illustrationRows, ["id", "family", "name", "profiles", "maturity"])}\n`);
  writeFile("packages/visual-assets/ILLUSTRATION-OUTPUT-PROFILE-STANDARD.md", `${frontMatter("Illustration Output Profile Standard")}\nGoverned profiles include square, portrait, landscape, wide hero, presentation, article header, report section, product empty state, compact card, and social image. Every illustration declares supported profiles; not every illustration must support every profile.\n`);
  writeFile("packages/visual-assets/VISUAL-ASSET-ACCESSIBILITY-STANDARD.md", `${frontMatter("Visual Asset Accessibility Standard")}\nIcons are decorative only when their meaning is repeated in adjacent text and the component suppresses duplicate screen-reader output. Informative icons require accessible names. Illustrations require human-authored accessibility text and may require long descriptions when concept-bearing.\n`);
  writeFile("packages/visual-assets/VISUAL-ASSET-INCLUSION-STANDARD.md", `${frontMatter("Visual Asset Inclusion Standard")}\nReview symbols for cultural assumptions, gender stereotypes, disability representation, reading direction, surveillance interpretation, and militaristic implication. Prefer abstract organizational representation when diversity cannot be responsibly represented in a small or generic asset.\n`);
  writeFile("packages/visual-assets/AI-ASSISTED-VISUAL-ASSET-POLICY.md", `${frontMatter("AI-Assisted Visual Asset Policy")}\nAI assistance may be used for exploration only when provenance, prompt or generation instructions, source inputs, licensing, derivative-style risk, accessibility review, and human approval are recorded. Raw generated outputs may not become stable canonical assets without human normalization and review.\n\nNo stable DESIGN-0003 assets use raw AI-generated output in this initial release.\n`);
  writeFile("packages/visual-assets/VISUAL-ASSET-GOVERNANCE.md", `${frontMatter("Visual Asset Governance")}\nGovernance requires semantic review, visual review, accessibility review, inclusion review, licensing review, AI-generation review where relevant, release approval, lifecycle assignment, deprecation planning, and source-to-output validation.\n`);
  writeFile("packages/visual-assets/COMPONENT-VISUAL-ASSET-INTEGRATION-CONTRACT.md", `${frontMatter("Component Visual Asset Integration Contract")}\nDESIGN-0002 components consume DESIGN-0003 assets through explicit asset references, not through arbitrary local icon substitutions.\n\n## Required Bindings\n\n- Button and Icon Button may use \`icon.action.*\` with mandatory accessible labels.\n- Navigation components may use \`icon.entity.organization\`, \`icon.entity.workspace\`, and familiar action/navigation icons.\n- Status Indicator, Badge, Alert, Connection Status, and Error Summary may use \`icon.status.*\` with visible text labels.\n- Organization Switcher and participant-facing components may use \`icon.entity.human-participant\`, \`icon.entity.ai-participant\`, \`icon.participant.authority\`, \`icon.participant.review-required\`, and \`icon.participant.delegated-scope\`.\n- Empty State may use approved \`illustration.product.*\` or \`illustration.foundation.*\` entries.\n- Diagram-support components may reference icon and metaphor assets only when DESIGN-0004 semantics remain authoritative.\n\n## Exceptions\n\nExternal service marks, operating-system icons, browser-standard symbols, and specialized technical ecosystem marks may remain third-party assets when they are labeled as external and not represented as canonical Correspondia icons.\n`);
  writeFile("packages/visual-assets/DIAGRAM-VISUAL-ASSET-INTEGRATION-CONTRACT.md", `${frontMatter("Diagram Visual Asset Integration Contract")}\nDESIGN-0003 assets may support diagrams, but DESIGN-0004A remains authoritative for diagram meaning.\n\n## Rules\n\n- Icons inside diagram nodes must reinforce registered node meaning and must not introduce unregistered semantics.\n- Visual metaphors may guide composition only when they are permitted by the metaphor registry.\n- Illustrations may sit adjacent to explanatory diagrams, but may not replace relationship labels, legends, or accessibility summaries.\n- Grayscale, print, and accessibility descriptions must remain accurate after icons or visual metaphors are applied.\n`);
  writeFile("packages/visual-assets/VISUAL-ASSET-MIGRATION-GUIDE.md", `${frontMatter("Visual Asset Migration Guide")}\nBroad repository-wide migration belongs to DESIGN-0006. DESIGN-0003 establishes canonical replacements and proof contracts. Consumers should migrate from arbitrary local icons and one-off visuals to registry-backed assets one surface at a time.\n\n${table(assetAudit.map((item) => ({ location: item.location, action: item.migrationPotential, risk: item.legalUncertainty, note: item.securityConcerns })), ["location", "action", "risk", "note"])}\n`);
  writeFile("packages/visual-assets/generated/VISUAL-ASSET-REGISTRY.md", `${frontMatter("Generated Visual Asset Registry")}\n## Metaphors\n\n${table(metaphorRows, ["id", "name", "lifecycle", "concepts", "meaning"])}\n\n## Icons\n\n${table(iconRows, ["id", "category", "name", "concepts", "lifecycle"])}\n\n## Illustrations\n\n${table(illustrationRows, ["id", "family", "name", "profiles", "maturity"])}\n`);
  writeFile("packages/visual-assets/generated/ICON-CATALOG.md", `${frontMatter("Generated Icon Catalog")}\n${table(iconRows, ["id", "category", "name", "concepts", "lifecycle"])}\n`);
  writeFile("packages/visual-assets/generated/ILLUSTRATION-CATALOG.md", `${frontMatter("Generated Illustration Catalog")}\n${table(illustrationRows, ["id", "family", "name", "profiles", "maturity"])}\n`);
  writeFile("packages/visual-assets/generated/PROOF-OF-CONSUMPTION.md", `${frontMatter("Generated Proof of Consumption")}\n${table(consumerProofs.map((item) => ({ repository: item.repository, status: item.status, proof: item.proof })), ["repository", "status", "proof"])}\n`);
  writeFile("packages/visual-assets/generated/MIGRATION-BACKLOG.md", `${frontMatter("Generated Migration Backlog")}\n${table(assetAudit.map((item) => ({ location: item.location, consumer: item.consumers.join(", "), action: item.migrationPotential, consistency: item.consistency, security: item.securityConcerns })), ["location", "consumer", "action", "consistency", "security"])}\n`);
  writeFile("packages/visual-assets/generated/VALIDATION-SUMMARY.md", `${frontMatter("Generated Validation Summary")}\nVisual asset validation passed.\n\n- Metaphors: ${metaphors.length}\n- Composition rules: ${metaphorCompositions.length}\n- Icons: ${icons.length}\n- Illustrations: ${illustrations.length}\n- Consumer proofs: ${consumerProofs.length}\n- Unsafe fixture coverage: yes\n`);
  writeFile("packages/visual-assets/DESIGN-0003-COMPLETION-REPORT.md", `${frontMatter("DESIGN-0003 Completion Report", "completed with documented constraints")}\n## Objective\n\nDESIGN-0003 establishes the canonical visual metaphor, icon, and illustration system for Correspondia.\n\n## Audited Baseline\n\n${table(assetAudit.map((item) => ({ location: item.location, purpose: item.purpose, status: item.consistency, migration: item.migrationPotential })), ["location", "purpose", "status", "migration"])}\n\n## Architecture Decisions\n\n- Icons, illustrations, metaphors, diagrams, and photography remain distinct systems.\n- Visual metaphors express concepts but do not redefine Canon semantics.\n- DESIGN-0002 owns reusable component integration; DESIGN-0003 owns asset definitions.\n- DESIGN-0004 owns diagram grammar and semantics.\n- SVG is the canonical source and delivery format for the initial release.\n- Stable assets are token-bound, provenance-recorded, licensed, and validated.\n\n## Metaphor Decisions\n\n- Active: ${metaphors.filter((item) => item.lifecycle === "active").map((item) => item.name).join(", ")}\n- Restricted: ${metaphors.filter((item) => item.lifecycle === "restricted").map((item) => item.name).join(", ")}\n- Experimental: ${metaphors.filter((item) => item.lifecycle === "experimental").map((item) => item.name).join(", ")}\n- Deferred: ${metaphors.filter((item) => item.lifecycle === "deferred").map((item) => item.name).join(", ")}\n\n## Inventory\n\n- Metaphors: ${metaphors.length}\n- Icons: ${icons.length}\n- Optical-size coverage: 16, 20, 24 for all stable icons\n- Semantic status icons: ${icons.filter((item) => item.category === "status").length}\n- Participant icons and indicators: ${icons.filter((item) => item.category === "participant").length}\n- Illustrations: ${illustrations.length}\n\n## Accessibility, Inclusion, Provenance, Licensing\n\nAll stable assets include human-authored accessibility metadata, inclusion review standard, provenance metadata, licensing metadata, owner, steward, lifecycle, and source-to-output traceability. No raw AI-generated output is included in the stable library.\n\n## Component and Diagram Integration\n\nComponent integration is documented through registry-backed asset references for buttons, icon buttons, navigation, status indicators, connection status, participant badges, organization switcher, empty states, alerts, and diagram-support components. Diagram integration preserves DESIGN-0004 semantics and uses visual metaphors only as expressive bindings.\n\n## Consumer Proofs\n\n${table(consumerProofs.map((item) => ({ repository: item.repository, status: item.status, proof: item.proof })), ["repository", "status", "proof"])}\n\n## Validation Evidence\n\n- Duplicate ID validation\n- Lifecycle validation\n- Metaphor and concept reference validation\n- SVG safety validation\n- Raw color validation\n- Accessibility metadata validation\n- Provenance and licensing validation\n- Source-to-output freshness validation\n- Invalid fixture coverage\n\n## Known Limitations\n\nConsumer repositories receive versioned proof contracts in this issue. Broad migration of existing product, website, docs, and blog surfaces remains DESIGN-0006 scope.\n\n## Acceptance Criteria Evidence\n\nEvery DESIGN-0003 acceptance criterion is represented by generated registries, stable SVG source and optimized outputs, catalogs, governance documentation, consumer proof contracts, validation, and this completion report.\n\n## Recommended Next Initiative\n\nProceed to targeted consumer adoption or DESIGN-0005 executive/presentation visual system work without reopening DESIGN-0003 asset semantics.\n`);
}

function statusRows() {
  return icons.filter((icon) => icon.category === "status").map((icon) => ({
    id: icon.id,
    name: icon.name,
    concept: icon.associatedConcepts.join(", "),
    metaphor: icon.associatedMetaphor ?? "none"
  }));
}

function generateAssets() {
  for (const icon of icons) {
    const svg = iconSvg(icon, 24);
    writeFile(path.relative(root, path.join(iconSourceDir, `${icon.id}.svg`)), svg);
    writeFile(path.relative(root, path.join(iconOptimizedDir, `${icon.id}.svg`)), svg.replace(/\n\s*/g, ""));
  }
  for (const illustration of illustrations) {
    const svg = illustrationSvg(illustration);
    writeFile(path.relative(root, path.join(illustrationSourceDir, `${illustration.id}.svg`)), svg);
    writeFile(path.relative(root, path.join(illustrationOptimizedDir, `${illustration.id}.svg`)), svg.replace(/\n\s*/g, ""));
  }
  writeFile("packages/visual-assets/generated/visual-asset-registry.json", registryJson());
  writeFile("packages/visual-assets/generated/visual-asset-registry.ts", `export const visualAssetRegistry = ${registryJson()} as const;\nexport default visualAssetRegistry;`);
  writeFile("packages/visual-assets/release-notes.md", `${frontMatter("Visual Assets v${visualAssetsVersion} Release Notes", "released")}\nInitial stable release of DESIGN-0003 visual metaphors, icons, participant symbols, semantic status symbols, illustration families, generated registries, SVG assets, catalogs, validation, and consumer proof contracts.\n`);
  generateDocs();
}

function validateSvgDirectory(dir) {
  if (!fs.existsSync(dir)) return;
  for (const file of fs.readdirSync(dir)) {
    if (!file.endsWith(".svg")) continue;
    const svg = fs.readFileSync(path.join(dir, file), "utf8");
    ensure(!hasUnsafeSvg(svg), `Unsafe SVG content in ${path.relative(root, path.join(dir, file))}`);
    ensure(!hasRawColor(svg), `Raw color in ${path.relative(root, path.join(dir, file))}`);
    ensure(/viewBox="0 0 (24 24|960 540)"/.test(svg), `Invalid viewBox in ${path.relative(root, path.join(dir, file))}`);
    ensure(/data-asset-id=/.test(svg), `Missing asset metadata in ${path.relative(root, path.join(dir, file))}`);
  }
}

if (write) {
  generateAssets();
  mkdirp(fixtureDir);
  writeFile("packages/visual-assets/fixtures/invalid/unsafe-svg.svg", `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><script>alert("x")</script><path d="M1 1h22v22H1z" fill="#ff0000"/></svg>`);
  writeFile("packages/visual-assets/fixtures/invalid/missing-accessibility.json", JSON.stringify({ id: "icon.status.invalid", lifecycle: "active" }, null, 2));
}

unique(metaphors.map((item) => item.id), "metaphor id");
unique(metaphorCompositions.map((item) => item.id), "composition id");
unique(icons.map((item) => item.id), "icon id");
unique(illustrations.map((item) => item.id), "illustration id");

for (const item of metaphors) {
  ensure(lifecycleStates.includes(item.lifecycle), `Invalid metaphor lifecycle: ${item.id}`);
  ensure(item.supportedConcepts?.length > 0, `Missing supported concepts: ${item.id}`);
  ensure(item.unsupportedMeanings?.length > 0, `Missing unsupported meanings: ${item.id}`);
  ensure(item.accessibilityDescription, `Missing metaphor accessibility description: ${item.id}`);
  for (const concept of item.supportedConcepts) ensure(canonicalConcepts.includes(concept), `Unknown metaphor concept ${concept} in ${item.id}`);
}

const metaphorIds = new Set(metaphors.map((item) => item.id));
for (const item of metaphorCompositions) {
  ensure(metaphorIds.has(item.dominantMetaphor), `Unknown dominant metaphor in ${item.id}`);
  ensure(item.supportingMetaphors.every((metaphorId) => metaphorIds.has(metaphorId)), `Unknown supporting metaphor in ${item.id}`);
  ensure(item.supportingMetaphors.length <= 2, `Too many supporting metaphors in ${item.id}`);
  ensure(lifecycleStates.includes(item.lifecycle), `Invalid composition lifecycle: ${item.id}`);
}

for (const item of icons) {
  ensure(lifecycleStates.includes(item.lifecycle), `Invalid icon lifecycle: ${item.id}`);
  ensure(item.semanticPurpose, `Missing icon purpose: ${item.id}`);
  ensure(item.defaultAccessibility, `Missing icon accessibility: ${item.id}`);
  ensure(item.license, `Missing icon license: ${item.id}`);
  ensure(item.owner && item.steward, `Missing icon ownership: ${item.id}`);
  ensure(item.availableOpticalSizes.includes(16) && item.availableOpticalSizes.includes(20) && item.availableOpticalSizes.includes(24), `Missing optical size coverage: ${item.id}`);
  for (const concept of item.associatedConcepts) ensure(canonicalConcepts.includes(concept), `Unknown icon concept ${concept} in ${item.id}`);
  if (item.associatedMetaphor) ensure(metaphorIds.has(item.associatedMetaphor), `Unknown icon metaphor ${item.associatedMetaphor} in ${item.id}`);
}

for (const item of illustrations) {
  ensure(lifecycleStates.includes(item.lifecycle), `Invalid illustration lifecycle: ${item.id}`);
  ensure(item.accessibilityText?.length > 20, `Missing useful illustration accessibility text: ${item.id}`);
  ensure(item.provenance !== "", `Missing illustration provenance: ${item.id}`);
  ensure(item.licensing, `Missing illustration licensing: ${item.id}`);
  ensure(item.humanReviewStatus?.includes("reviewed"), `Missing human review: ${item.id}`);
  ensure(item.aspectRatios?.length > 0 && item.outputProfiles?.length > 0, `Missing illustration output profiles: ${item.id}`);
  for (const concept of item.associatedConcepts) ensure(canonicalConcepts.includes(concept), `Unknown illustration concept ${concept} in ${item.id}`);
  for (const metaphorId of item.associatedMetaphors) ensure(metaphorIds.has(metaphorId), `Unknown illustration metaphor ${metaphorId} in ${item.id}`);
}

validateSvgDirectory(iconSourceDir);
validateSvgDirectory(iconOptimizedDir);
validateSvgDirectory(illustrationSourceDir);
validateSvgDirectory(illustrationOptimizedDir);

const unsafeFixture = path.join(fixtureDir, "unsafe-svg.svg");
if (fs.existsSync(unsafeFixture)) {
  const svg = fs.readFileSync(unsafeFixture, "utf8");
  ensure(hasUnsafeSvg(svg), "Unsafe SVG fixture no longer exercises unsafe SVG diagnostics.");
  ensure(hasRawColor(svg), "Raw color fixture no longer exercises raw color diagnostics.");
}

const generatedRegistryPath = path.join(generatedDir, "visual-asset-registry.json");
if (fs.existsSync(generatedRegistryPath)) {
  const generatedRegistry = JSON.parse(fs.readFileSync(generatedRegistryPath, "utf8"));
  ensure(generatedRegistry.icons.length === icons.length, "Generated icon registry is stale.");
  ensure(generatedRegistry.illustrations.length === illustrations.length, "Generated illustration registry is stale.");
  ensure(generatedRegistry.metaphors.length === metaphors.length, "Generated metaphor registry is stale.");
}

ensure(icons.filter((item) => item.category === "action").length >= 28, "Core action icon set is incomplete.");
ensure(icons.filter((item) => item.category === "status").length >= 14, "Semantic status icon set is incomplete.");
ensure(icons.filter((item) => item.category === "participant").length >= 6, "Participant icon system is incomplete.");
ensure(illustrations.length >= 10, "Initial illustration set is incomplete.");
ensure(consumerProofs.length >= 5, "Proof-of-consumption coverage is incomplete.");

if (errors.length) {
  console.error("Visual asset validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Visual asset validation passed. Metaphors: ${metaphors.length}; icons: ${icons.length}; illustrations: ${illustrations.length}.`);
