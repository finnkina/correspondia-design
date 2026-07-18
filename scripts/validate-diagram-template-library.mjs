import fs from "node:fs";
import path from "node:path";
import {
  findDefaultRegistryPath,
  formatDiagnostics,
  generateAccessibilityModel,
  generateSidecar,
  loadRegistryFromPath,
  stableStringify,
  validateManifest
} from "../packages/diagram-semantics-runtime/src/index.js";
import {
  migrationBacklog,
  outputProfiles,
  proofOfConsumption,
  referenceDiagrams,
  templateLibraryVersion,
  templates
} from "../packages/diagram-template-library/src/catalog.js";

const root = process.cwd();
const writeMode = process.argv.includes("--write");
const failures = [];
const registryPath = process.env.CORRESPONDIA_DIAGRAM_REGISTRY || findDefaultRegistryPath(root);
const registry = registryPath ? loadRegistryFromPath(registryPath) : null;

function assert(condition, message) {
  if (!condition) failures.push(message);
}

function writeOrCompare(relativePath, content) {
  const full = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  const normalized = `${content}\n`;
  if (writeMode) {
    fs.writeFileSync(full, normalized);
  } else {
    assert(fs.existsSync(full), `Missing generated artifact: ${relativePath}`);
    if (fs.existsSync(full)) assert(fs.readFileSync(full, "utf8") === normalized, `Stale generated artifact: ${relativePath}`);
  }
}

function slugFromId(id) {
  return id.split(".").slice(-1)[0];
}

function mdTable(rows) {
  return rows.map((row) => `| ${row.join(" | ")} |`).join("\n");
}

function refManifest(definition) {
  const nodeIds = definition.nodes.map(([id]) => id);
  const relationshipIds = definition.relationships.map(([id]) => id);
  return {
    schemaVersion: "0.1.0",
    identity: {
      id: definition.id,
      title: definition.title,
      version: definition.version,
      lifecycleStatus: definition.lifecycleStatus,
      owner: definition.owner,
      steward: definition.steward,
      sourceLocation: `packages/diagram-template-library/reference/generated/${slugFromId(definition.id)}.diagram.json`,
      created: "2026-07-19",
      updated: "2026-07-19"
    },
    classification: {
      diagramType: definition.diagramType,
      profile: definition.profile,
      audience: definition.audience,
      purpose: definition.purpose,
      medium: definition.medium,
      canonicalScope: `Canonical reference diagram: ${definition.normativeStatus}`,
      versions: {
        diagramSemanticsRegistry: definition.registryVersion,
        diagramLanguage: definition.diagramLanguageVersion,
        designSystem: definition.designSystemVersion
      }
    },
    semantics: {
      nodes: definition.nodes.map(([id, semanticId, label]) => ({ id, semanticId, label })),
      relationships: definition.relationships.map(([id, semanticId, source, target, label]) => ({
        id,
        semanticId,
        source,
        target,
        label,
        accessibilityDescription: `${source} ${label} ${target}.`
      })),
      annotations: [],
      composition: []
    },
    accessibility: {
      title: definition.title,
      shortDescription: definition.purpose,
      longDescription: `${definition.title} is a ${definition.normativeStatus} reference diagram using template ${definition.templateId}. It contains ${nodeIds.length} semantic nodes and ${relationshipIds.length} semantic relationships.`,
      readingOrder: [...nodeIds, ...relationshipIds],
      decorativeElements: []
    },
    outputs: {
      sourceFormat: "manifest",
      sourceFile: `packages/diagram-template-library/reference/generated/${slugFromId(definition.id)}.diagram.json`,
      generatedOutputs: [
        `packages/diagram-template-library/reference/generated/${slugFromId(definition.id)}.sidecar.json`,
        `packages/diagram-template-library/reference/generated/${slugFromId(definition.id)}.accessibility.json`,
        `packages/diagram-template-library/reference/generated/${slugFromId(definition.id)}.preview.md`
      ],
      semanticSidecar: `packages/diagram-template-library/reference/generated/${slugFromId(definition.id)}.sidecar.json`,
      metadataEnrichment: false,
      svgElementMappings: [],
      printFallback: "Use label text and connector labels; do not rely on color.",
      grayscaleFallback: "Use connector style, labels, and reading order independent of color."
    },
    provenance: {
      sourceReferences: definition.sourceReferences,
      generatedBy: "DESIGN-0004C",
      toolVersion: templateLibraryVersion
    }
  };
}

function previewMarkdown(manifest, sidecar) {
  return `# ${manifest.identity.title}

Template status: ${sidecar.conformance.status}

## Nodes

${sidecar.resolvedSemantics.nodes.map((node) => `- ${node.label}: \`${node.semanticId}\``).join("\n")}

## Relationships

${sidecar.resolvedSemantics.relationships.map((relationship) => `- ${relationship.source} ${relationship.label} ${relationship.target}: \`${relationship.semanticId}\``).join("\n")}

## Accessibility

${sidecar.accessibility.shortDescription}
`;
}

assert(Boolean(registry), "Diagram Semantics Registry could not be loaded.");
if (registry) assert(registry.diagnostics.length === 0, `Registry diagnostics found:\n${formatDiagnostics(registry.diagnostics)}`);

const requiredFamilies = new Set([
  "conceptual-frameworks",
  "cognitive-and-correspondence-loops",
  "system-and-platform-architecture",
  "organizational-knowledge-kernel",
  "organization-and-governance",
  "capability-and-operating-model",
  "evidence-and-assessment",
  "process-and-lifecycle",
  "knowledge-and-representation",
  "executive-communication",
  "research-figures",
  "product-and-documentation"
]);

const templateIds = new Set();
for (const item of templates) {
  assert(/^diagram\.template\.[a-z0-9-]+\.[a-z0-9-]+$/.test(item.id), `Invalid template ID: ${item.id}`);
  assert(!templateIds.has(item.id), `Duplicate template ID: ${item.id}`);
  templateIds.add(item.id);
  assert(requiredFamilies.has(item.family), `${item.id} uses unknown family ${item.family}`);
  assert(item.owner && item.steward, `${item.id} missing ownership/stewardship.`);
  for (const slot of [...item.requiredSlots, ...item.optionalSlots]) {
    assert(registry.byId.has(slot.semanticId), `${item.id} references unknown slot semantic ${slot.semanticId}`);
  }
  for (const relationship of item.permittedRelationships) {
    const entry = registry.byId.get(relationship);
    assert(entry && entry.semanticKind === "relationship", `${item.id} references invalid relationship ${relationship}`);
  }
  for (const primitive of item.compositionPrimitives) {
    assert(registry.byId.has(primitive), `${item.id} references unknown composition primitive ${primitive}`);
  }
}

for (const family of requiredFamilies) {
  assert(templates.some((item) => item.family === family), `Missing required template family ${family}`);
}

assert(referenceDiagrams.length >= 18, "Reference diagram set must include at least 18 diagrams.");

const referenceResults = [];
for (const definition of referenceDiagrams) {
  assert(templateIds.has(definition.templateId), `${definition.id} references unknown template ${definition.templateId}`);
  const manifest = refManifest(definition);
  const result = validateManifest(manifest, registry);
  assert(result.status === "conformant", `${definition.id} expected conformant but got ${result.status}\n${formatDiagnostics(result.diagnostics)}`);
  const sidecar = generateSidecar(manifest, registry, result);
  const slug = slugFromId(definition.id);
  writeOrCompare(`packages/diagram-template-library/reference/generated/${slug}.diagram.json`, JSON.stringify(manifest, null, 2));
  writeOrCompare(`packages/diagram-template-library/reference/generated/${slug}.sidecar.json`, stableStringify(sidecar));
  writeOrCompare(`packages/diagram-template-library/reference/generated/${slug}.accessibility.json`, stableStringify(generateAccessibilityModel(manifest, result.resolved)));
  writeOrCompare(`packages/diagram-template-library/reference/generated/${slug}.conformance.json`, stableStringify({ status: result.status, diagnostics: result.diagnostics }));
  writeOrCompare(`packages/diagram-template-library/reference/generated/${slug}.preview.md`, previewMarkdown(manifest, sidecar));
  referenceResults.push({ id: definition.id, title: definition.title, templateId: definition.templateId, status: result.status, normativeStatus: definition.normativeStatus });
}

const validFixture = templates.find((item) => item.id === "diagram.template.loop.cognitive-correspondence");
writeOrCompare("packages/diagram-template-library/fixtures/valid/cognitive-correspondence-template.json", JSON.stringify(validFixture, null, 2));
const invalidFixture = { ...validFixture, id: "diagram.template.invalid.raw-style", requiredSlots: [{ id: "bad", semanticId: "diagram.semantic.node.not-real", min: 1, max: 1 }], outputProfiles: ["raw-hex-#ffffff"] };
writeOrCompare("packages/diagram-template-library/fixtures/invalid/invalid-template.json", JSON.stringify(invalidFixture, null, 2));
assert(!registry.byId.has(invalidFixture.requiredSlots[0].semanticId), "Invalid fixture unexpectedly references a known semantic ID.");

const familyRows = [["Family", "Templates"], ...[...requiredFamilies].sort().map((family) => [family, String(templates.filter((item) => item.family === family).length)])];
const catalogRows = [["Template ID", "Name", "Family", "Diagram Type", "Audience", "Output Profiles"], ...templates.map((item) => [item.id, item.name, item.family, item.diagramType, item.audience.join(", "), item.outputProfiles.join(", ")])];
const referenceRows = [["Reference ID", "Title", "Template", "Status"], ...referenceResults.map((item) => [item.id, item.title, item.templateId, item.status])];

const generatedTemplateRegistry = {
  version: templateLibraryVersion,
  generatedFrom: "packages/diagram-template-library/src/catalog.js",
  templates,
  outputProfiles,
  proofOfConsumption,
  referenceDiagrams: referenceResults,
  migrationBacklog
};

writeOrCompare("packages/diagram-template-library/generated/template-registry.json", JSON.stringify(generatedTemplateRegistry, null, 2));
writeOrCompare("packages/diagram-template-library/generated/DIAGRAM-TEMPLATE-CATALOG.md", `# Diagram Template Catalog

${mdTable(catalogRows)}
`);
writeOrCompare("packages/diagram-template-library/generated/DIAGRAM-TEMPLATE-SELECTION-GUIDE.md", `# Diagram Template Selection Guide

- I need to explain a lifecycle: use \`diagram.template.lifecycle.linear-process\`.
- I need to show a governed boundary: use \`diagram.template.organization.governance-boundary\`.
- I need to connect evidence to a finding: use \`diagram.template.evidence.claim-chain\`.
- I need to explain an architecture: use \`diagram.template.architecture.layered-system\` or \`diagram.template.architecture.projection-flow\`.
- I need to compare current and future states: use \`diagram.template.executive.current-future-state\`.
- I need to publish a research figure: use \`diagram.template.research.conceptual-model\`.

## Families

${mdTable(familyRows)}
`);
writeOrCompare("packages/diagram-template-library/generated/CANONICAL-REFERENCE-DIAGRAM-CATALOG.md", `# Canonical Reference Diagram Catalog

${mdTable(referenceRows)}
`);
writeOrCompare("packages/diagram-template-library/generated/OUTPUT-PROFILES.md", `# Diagram Output Profiles

${outputProfiles.map((profile) => `## ${profile.id}

- Aspect ratio: ${profile.aspectRatio}
- Density: ${profile.density}
- Medium: ${profile.medium}
- Minimum text: ${profile.minimumText}
- Exports: ${profile.exportRequirements.join(", ")}
`).join("\n")}`);
writeOrCompare("packages/diagram-template-library/generated/MIGRATION-BACKLOG.md", `# Diagram Migration Backlog

${mdTable([["Path", "Classification", "Priority", "Recommended Template"], ...migrationBacklog.map((item) => [item.path, item.classification, item.priority, item.recommendedTemplate || "none"])])}
`);
writeOrCompare("packages/diagram-template-library/generated/PROOF-OF-CONSUMPTION.md", `# Proof Of Consumption

${mdTable([["Context", "Template", "Output Profile"], ...proofOfConsumption.map((item) => [item.context, item.templateId, item.outputProfile])])}
`);
writeOrCompare("packages/diagram-template-library/generated/VALIDATION-SUMMARY.md", `# Validation Summary

- Templates: ${templates.length}
- Required families represented: ${requiredFamilies.size}
- Reference diagrams: ${referenceDiagrams.length}
- Output profiles: ${outputProfiles.length}
- Proof-of-consumption integrations: ${proofOfConsumption.length}
- Migration backlog items: ${migrationBacklog.length}
- Registry entries consumed: ${registry.entries.length}
`);

if (failures.length) {
  console.error("Diagram template library validation failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Diagram template library validation passed.");
console.log(`Templates: ${templates.length}; reference diagrams: ${referenceDiagrams.length}; output profiles: ${outputProfiles.length}.`);
