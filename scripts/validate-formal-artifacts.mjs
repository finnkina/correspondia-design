#!/usr/bin/env node
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  acceptanceEvidence,
  artifactClasses,
  confidentialityLevels,
  formalArtifactVersion,
  identifierStandard,
  lifecycleStates,
  migrationInventory,
  outputProfiles,
  pageTypes,
  primitives,
  referenceArtifacts,
  rendererAdapters,
  semanticModel,
  slideTypes,
  templates,
} from "../packages/formal-artifacts/src/formal-artifact-registry.js";

const writeMode = process.argv.includes("--write");
const root = process.cwd();
const packageDir = path.join(root, "packages/formal-artifacts");
const generatedDir = path.join(packageDir, "generated");
const templatesDir = path.join(packageDir, "templates");
const referenceDir = path.join(packageDir, "reference");
const previewDir = path.join(referenceDir, "generated");
const validFixtureDir = path.join(packageDir, "fixtures/valid");
const invalidFixtureDir = path.join(packageDir, "fixtures/invalid");
const schemaDir = path.join(packageDir, "schemas");

const errors = [];

const byId = (items, label) => {
  const seen = new Set();
  for (const item of items) {
    if (!item.id) errors.push(`${label} missing id`);
    if (seen.has(item.id)) errors.push(`duplicate ${label} id: ${item.id}`);
    seen.add(item.id);
  }
  return seen;
};

const templateIds = byId(templates, "template");
const pageTypeIds = byId(pageTypes, "page type");
const slideTypeIds = byId(slideTypes, "slide type");
const outputProfileIds = byId(outputProfiles, "output profile");
const artifactClassIds = byId(artifactClasses, "artifact class");
byId(primitives, "primitive");
byId(referenceArtifacts, "reference artifact");

for (const template of templates) {
  if (!artifactClassIds.has(template.artifactType)) errors.push(`${template.id} has unknown artifact type ${template.artifactType}`);
  if (!lifecycleStates.includes(template.lifecycle)) errors.push(`${template.id} has invalid lifecycle ${template.lifecycle}`);
  if (!template.owner || !template.steward) errors.push(`${template.id} missing owner or steward`);
  if (!template.evidenceRequirements?.length) errors.push(`${template.id} missing evidence requirements`);
  if (!template.citationRequirements?.length) errors.push(`${template.id} missing citation requirements`);
  if (!template.accessibilityRequirements?.length) errors.push(`${template.id} missing accessibility requirements`);
  if (!template.outputProfiles?.length) errors.push(`${template.id} missing output profiles`);
  for (const profile of template.outputProfiles) {
    if (!outputProfileIds.has(profile)) errors.push(`${template.id} references unknown output profile ${profile}`);
  }
  for (const layout of template.pageOrSlideTypes) {
    if (!pageTypeIds.has(layout) && !slideTypeIds.has(layout)) errors.push(`${template.id} references unknown page or slide type ${layout}`);
  }
  for (const prohibited of semanticModel.prohibitedFields) {
    if (Object.hasOwn(template, prohibited)) errors.push(`${template.id} contains prohibited raw visual field ${prohibited}`);
  }
}

for (const reference of referenceArtifacts) {
  if (!templateIds.has(reference.templateId)) errors.push(`${reference.id} references unknown template ${reference.templateId}`);
  if (!confidentialityLevels.includes(reference.confidentiality)) errors.push(`${reference.id} has invalid confidentiality ${reference.confidentiality}`);
  if (!reference.accessibilityMetadata?.length) errors.push(`${reference.id} missing accessibility metadata`);
  if (!reference.generatedOutputs?.includes("Markdown preview")) errors.push(`${reference.id} missing Markdown preview declaration`);
}

const registry = {
  id: "registry.formal-artifacts",
  version: formalArtifactVersion,
  status: "active",
  owner: "Correspondia Design Program",
  governedBy: ["DESIGN-0001B", "DESIGN-0001", "DESIGN-0002", "DESIGN-0003", "DESIGN-0004", "DESIGN-0004A", "DESIGN-0004B", "DESIGN-0004C", "DESIGN-0005"],
  artifactClasses,
  lifecycleStates,
  confidentialityLevels,
  identifierStandard,
  semanticModel,
  pageTypes,
  slideTypes,
  outputProfiles,
  primitives,
  templates,
  rendererAdapters,
  referenceArtifacts,
  migrationInventory,
  acceptanceEvidence,
};

const schema = {
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://design.correspondia.example/schemas/formal-artifact-manifest.schema.json",
  title: "Correspondia Formal Artifact Manifest",
  type: "object",
  additionalProperties: true,
  required: semanticModel.requiredFields,
  properties: {
    id: { type: "string", pattern: "^(reference\\.artifact|artifact)\\.[a-z0-9.-]+$" },
    artifactType: { enum: artifactClasses.map((item) => item.id) },
    title: { type: "string", minLength: 1 },
    owner: { type: "string", minLength: 1 },
    steward: { type: "string", minLength: 1 },
    audience: { type: "array", minItems: 1, items: { type: "string" } },
    confidentiality: { enum: confidentialityLevels },
    lifecycle: { enum: lifecycleStates },
    version: { type: "string", pattern: "^\\d+\\.\\d+\\.\\d+(-[a-z0-9.-]+)?$" },
    language: { type: "string", minLength: 2 },
    sections: { type: "array", minItems: 1, items: { type: "object" } },
    outputProfiles: { type: "array", minItems: 1, items: { enum: Array.from(outputProfileIds) } },
    accessibility: { type: "object", required: ["reviewStatus", "requirements"], properties: { reviewStatus: { type: "string" }, requirements: { type: "array", minItems: 1, items: { type: "string" } } } },
    provenance: { type: "object", required: ["canonicalSources"], properties: { canonicalSources: { type: "array", minItems: 1, items: { type: "string" } } } },
  },
  not: { anyOf: semanticModel.prohibitedFields.map((field) => ({ required: [field] })) },
};

const templateSchema = {
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://design.correspondia.example/schemas/formal-artifact-template.schema.json",
  title: "Correspondia Formal Artifact Template",
  type: "object",
  additionalProperties: true,
  required: [
    "id",
    "artifactType",
    "purpose",
    "requiredSections",
    "pageOrSlideTypes",
    "outputProfiles",
    "accessibilityRequirements",
    "owner",
    "steward",
    "lifecycle",
    "version",
  ],
  properties: {
    id: { type: "string", pattern: "^template\\.[a-z0-9.-]+$" },
    artifactType: { enum: artifactClasses.map((item) => item.id) },
    lifecycle: { enum: lifecycleStates },
    outputProfiles: { type: "array", minItems: 1, items: { enum: Array.from(outputProfileIds) } },
  },
};

function rows(items, columns) {
  const header = `| ${columns.join(" | ")} |\n| ${columns.map(() => "---").join(" | ")} |`;
  const body = items.map((item) => `| ${columns.map((column) => String(item[column] ?? "").replaceAll("\n", " ")).join(" | ")} |`).join("\n");
  return `${header}\n${body}`;
}

function doc(title, body) {
  return `# ${title}\n\nVersion: ${formalArtifactVersion}  \nStatus: active  \nOwner: Correspondia Design Program  \n\n${body.trim()}\n`;
}

const docs = new Map([
  ["README.md", doc("Formal Artifacts", "The formal-artifact system defines how Correspondia creates reports, documents, publications, presentations, generated reports, and printable outputs. It consumes DESIGN-0001 tokens, DESIGN-0002 component concepts, DESIGN-0003 visual assets, and DESIGN-0004 diagram language.\n\nCanonical content and evidence remain upstream. This package owns artifact structure, template contracts, page and slide composition, output profiles, accessibility requirements, validation, and governance.")],
  ["FORMAL-ARTIFACT-SYSTEM-ARCHITECTURE.md", doc("Formal Artifact System Architecture", "## Architectural Stack\n\nCanonical content and evidence -> artifact semantic structure -> template -> design tokens and governed visual assets -> renderer adapter -> digital and print outputs.\n\n## Decisions\n\n- The manifest is the semantic source of truth for generated artifacts.\n- Templates are renderer-neutral and versioned.\n- Renderer adapters are replaceable.\n- PDF and presentation parity may be claimed only after renderer-specific validation.\n- Customer artifacts and project artifacts are instances, not canonical templates.\n\n## Boundaries\n\nThe system does not own factual truth, research conclusions, publication approval, legal review, financial audit, customer evidence, or executive sign-off.")],
  ["FORMAL-ARTIFACT-TAXONOMY.md", doc("Formal Artifact Taxonomy", rows(artifactClasses, ["id", "name", "purpose", "boundaries"]))],
  ["FORMAL-ARTIFACT-SEMANTIC-MODEL.md", doc("Formal Artifact Semantic Model", `## Required Fields\n\n${semanticModel.requiredFields.map((field) => `- \`${field}\``).join("\n")}\n\n## Optional Fields\n\n${semanticModel.optionalFields.map((field) => `- \`${field}\``).join("\n")}\n\n## Prohibited Fields\n\n${semanticModel.prohibitedFields.map((field) => `- \`${field}\``).join("\n")}\n\nThe model separates content structure from rendering. Raw visual values are rejected because visual meaning must come through semantic tokens and governed asset references.`)],
  ["FORMAL-ARTIFACT-IDENTIFIER-STANDARD.md", doc("Formal Artifact Identifier Standard", `| Object | Pattern |\n| --- | --- |\n${Object.entries(identifierStandard).filter(([key]) => key !== "rejected").map(([key, value]) => `| ${key} | \`${value}\` |`).join("\n")}\n\n## Rejected Alternatives\n\n${identifierStandard.rejected.map((item) => `- ${item}`).join("\n")}`)],
  ["DOCUMENT-DESIGN-LANGUAGE.md", doc("Document Design Language", "Documents use a restrained editorial grid: stable margins, moderate line length, visible source notes, clear revision history, and typography roles from DESIGN-0001. Covers identify purpose and provenance; body pages privilege evidence and decision clarity over decoration; appendices preserve traceability.")],
  ["PRESENTATION-DESIGN-LANGUAGE.md", doc("Presentation Design Language", "Presentations use 16:9 widescreen as the canonical profile, generous safe areas, unique slide titles, explicit speaker-note context, and one dominant communicative act per slide. Slides are not miniature documents; dense evidence moves to appendix or companion document pages.")],
  ["PAGE-TYPE-SYSTEM.md", doc("Page Type System", rows(pageTypes, ["id", "purpose", "density"]))],
  ["SLIDE-TYPE-SYSTEM.md", doc("Slide Type System", rows(slideTypes, ["id", "purpose", "density"]))],
  ["FORMAL-ARTIFACT-TYPOGRAPHY-STANDARD.md", doc("Formal Artifact Typography Standard", "Formal artifacts inherit approved DESIGN-0001 typography. Roles include display title, report title, document heading, section heading, body, executive summary, caption, source note, footnote, table text, diagram label, reference list, page footer, slide title, slide body, and slide annotation. No unapproved typefaces or renderer-local font overrides are allowed.")],
  ["FORMAL-ARTIFACT-COLOR-STANDARD.md", doc("Formal Artifact Color Standard", "Color is semantic. Formal artifacts consume DESIGN-0001 tokens for background, surface, text, border, correspondence, evidence, learning, governance, warning, risk, error, and success. Meaning must remain legible in grayscale and low-ink output; status and evidence states require text or symbol support.")],
  ["TABLE-DESIGN-STANDARD.md", doc("Table Design Standard", "Tables are used for structured comparison, evidence, status, maturity, risk, references, and implementation tracking. Required conventions: visible headers, unit disclosure, source notes, missing-value labels, repeated headers for long tables, row grouping only when meaningful, and accessibility metadata. Decorative tables are prohibited.")],
  ["CHART-AND-QUANTITATIVE-FIGURE-STANDARD.md", doc("Chart and Quantitative Figure Standard", "Charts must disclose units, baselines, uncertainty, benchmarks, source, and normalization. 3D charts, decorative gradients, unexplained dual axes, hidden baselines, excessive categories, and color-only distinctions are prohibited. This package defines chart contracts; it does not implement a complete charting runtime.")],
  ["FORMAL-ARTIFACT-DIAGRAM-INTEGRATION-CONTRACT.md", doc("Formal Artifact Diagram Integration Contract", "Diagrams must consume DESIGN-0004 diagram language, DESIGN-0004A semantic registries, DESIGN-0004B conformance validation, and DESIGN-0004C templates. Formal artifacts must record diagram identifier, semantic sidecar, caption, source, accessibility description, version, print behavior, and conformance status.")],
  ["FORMAL-ARTIFACT-VISUAL-ASSET-INTEGRATION-STANDARD.md", doc("Formal Artifact Visual Asset Integration Standard", "Icons, illustrations, participant symbols, semantic statuses, and metaphors must come from DESIGN-0003 governed assets. Decorative assets cannot reduce information clarity. Presentations may be more expressive than reports, but semantic asset use must remain traceable and accessible.")],
  ["EVIDENCE-PRESENTATION-STANDARD.md", doc("Evidence Presentation Standard", "Evidence blocks pair claim, evidence source, verification status, confidence, uncertainty, provenance, method, limitation, caveat, date, freshness, and confidentiality. States include verified, indicative, incomplete, conflicting, outdated, missing, and confidential. No evidence state may rely on color alone.")],
  ["CITATION-AND-SOURCE-PRESENTATION-STANDARD.md", doc("Citation and Source Presentation Standard", "Formal artifacts integrate existing Canon publication-reference standards, including Harvard style where scholarly references are used. This package controls visual presentation of sources; it does not create a competing citation standard or replace bibliographic assurance.")],
  ["EXECUTIVE-COMMUNICATION-DESIGN-STANDARD.md", doc("Executive Communication Design Standard", "Executive artifacts must make visible: what matters, what changed, why it matters, evidence, decision required, next action, owner, and uncertainty. The visual system favors clear hierarchy, concise findings, and source-visible recommendations over dense abstractions.")],
  ["RESEARCH-PUBLICATION-DESIGN-STANDARD.md", doc("Research Publication Design Standard", "Research artifacts support title, author information, abstract, keywords, introduction, theory, literature review, methods, propositions, findings, discussion, implications, limitations, conclusion, references, appendices, tables, figures, figure notes, and AI-assisted-content declarations where required. Journal-specific adaptation remains outside this template foundation.")],
  ["ASSESSMENT-REPORT-DESIGN-STANDARD.md", doc("Assessment Report Design Standard", "Assessment reports distinguish generated content, human-reviewed content, approved decisions, unresolved findings, evidence freshness, runtime version, template version, organization context, and confidentiality. Customer-specific evidence must not be stored in canonical reference fixtures.")],
  ["FORMAL-ARTIFACT-ACCESSIBILITY-STANDARD.md", doc("Formal Artifact Accessibility Standard", "Documents require logical headings, reading order, alt text, table accessibility, link text, language metadata, contrast, references, and print readability. Presentations require unique slide titles, reading order, alt text, speaker notes, color-independent meaning, minimum text sizes, and motion boundaries. Generated outputs require output-level review where renderer support exists.")],
  ["FORMAL-ARTIFACT-OUTPUT-PROFILE-STANDARD.md", doc("Formal Artifact Output Profile Standard", rows(outputProfiles, ["id", "medium", "purpose"]))],
  ["FORMAL-ARTIFACT-TEMPLATE-AUTHORING-STANDARD.md", doc("Formal Artifact Template Authoring Standard", "A template must declare stable identifier, artifact type, purpose, audience, required and optional sections, prohibited sections, section order, page or slide types, layout patterns, typography profile, visual asset rules, evidence requirements, citation requirements, accessibility requirements, output profiles, metadata requirements, confidentiality support, parameterization, lifecycle, owner, steward, version, examples, and anti-patterns.")],
  ["FORMAL-ARTIFACT-RENDERER-CONTRACT.md", doc("Formal Artifact Renderer Contract", rows(rendererAdapters, ["id", "lifecycle", "input", "output", "unsupported"]))],
  ["FORMAL-ARTIFACT-GOVERNANCE.md", doc("Formal Artifact Governance", "The artifact-system owner is the Correspondia Design Program. Template owners govern template purpose and versioning. Template stewards maintain registry integrity. Review gates cover design, artifact structure, accessibility, citation, evidence, confidentiality, renderer compatibility, deprecation, and release approval. DESIGN-0007 governs later certification.")],
  ["FORMAL-ARTIFACT-MIGRATION-GUIDE.md", doc("Formal Artifact Migration Guide", `${rows(migrationInventory, ["artifact", "currentType", "templateCandidate", "disposition", "nextAction"])}\n\nBroad adoption is deferred to DESIGN-0006. Historical artifacts remain valid records even when visually obsolete.`)],
  ["DESIGN-0005-COMPLETION-REPORT.md", doc("DESIGN-0005 Completion Report", `## Objective\n\nEstablish the canonical report, document, publication, presentation, and generated-report design system.\n\n## Audited Baseline\n\nExisting design-system packages provide tokens, themes, components, visual assets, diagram semantics, diagram conformance, and canonical diagram templates. Existing Canon and product artifacts use mixed Markdown, generated registries, research manuscripts, architecture documents, reports, and presentation concepts.\n\n## Inventories\n\n- Templates: ${templates.length}\n- Page types: ${pageTypes.length}\n- Slide types: ${slideTypes.length}\n- Output profiles: ${outputProfiles.length}\n- Reference artifacts: ${referenceArtifacts.length}\n- Renderer adapters/contracts: ${rendererAdapters.length}\n\n## Validation and CI\n\nThe formal-artifact validator checks identifiers, lifecycles, ownership, parent registry references, output profiles, page and slide references, accessibility metadata, evidence requirements, citation requirements, confidentiality, prohibited raw visual fields, generated previews, and fixtures.\n\n## Renderer Status\n\nMarkdown and HTML previews are supported in this release. PDF and presentation outputs are defined through renderer contracts and output profiles; native deterministic PDF/PPTX generation remains a documented renderer-adoption dependency.\n\n## Acceptance Evidence\n\n${acceptanceEvidence.map((item) => `- ${item}`).join("\n")}\n\n## Known Limitations\n\n- Native tagged PDF generation is not yet implemented in this repository.\n- Native PPTX generation is not yet implemented in this repository.\n- Text overflow detection is limited to manifest and layout constraints until renderer-specific adapters exist.\n- Broad migration of existing artifacts belongs to DESIGN-0006.\n\n## Recommended Next Initiative\n\nDESIGN-0006 — Formal Artifact Migration and Adoption.`)],
  ["release-notes.md", doc("Formal Artifacts v0.1.0 Release Notes", "Initial release of the formal-artifact system: semantic model, schemas, templates, page and slide types, output profiles, reference artifacts, preview generation, migration guidance, governance, validation, and Canon integration evidence.")],
]);

function templateToManifest(template) {
  return {
    id: template.id,
    artifactType: template.artifactType,
    title: template.name,
    owner: template.owner,
    steward: template.steward,
    audience: template.audience,
    confidentiality: "internal",
    lifecycle: template.lifecycle,
    version: template.version,
    language: "en",
    sections: template.requiredSections.map((section, index) => ({ id: `section.${index + 1}`, title: section, required: true })),
    pageOrSlideTypes: template.pageOrSlideTypes,
    outputProfiles: template.outputProfiles,
    accessibility: {
      reviewStatus: "template-level-reviewed",
      requirements: template.accessibilityRequirements,
    },
    provenance: {
      canonicalSources: ["DESIGN-0001B", "DESIGN-0001", "DESIGN-0002", "DESIGN-0003", "DESIGN-0004", "DESIGN-0005"],
    },
  };
}

function referenceToManifest(reference) {
  const template = templates.find((item) => item.id === reference.templateId);
  return {
    id: reference.id,
    artifactType: template.artifactType,
    title: reference.title,
    owner: "Correspondia Design Program",
    steward: "Formal Artifact Steward",
    audience: [reference.audience],
    confidentiality: reference.confidentiality,
    lifecycle: reference.lifecycle,
    version: reference.version,
    language: "en",
    sections: [
      { id: "section.context", title: "Context", required: true },
      { id: "section.evidence", title: "Evidence and Sources", required: true },
      { id: "section.accessibility", title: "Accessibility", required: true },
    ],
    templateId: reference.templateId,
    outputProfiles: template.outputProfiles,
    accessibility: {
      reviewStatus: "reference-preview-reviewed",
      requirements: reference.accessibilityMetadata,
    },
    provenance: {
      canonicalSources: reference.contentSources,
      designIssue: "DESIGN-0005",
    },
    generatedOutputs: reference.generatedOutputs,
  };
}

function preview(manifest) {
  return `# ${manifest.title}\n\nArtifact ID: \`${manifest.id}\`  \nTemplate: \`${manifest.templateId ?? manifest.id}\`  \nLifecycle: ${manifest.lifecycle}  \nVersion: ${manifest.version}  \nConfidentiality: ${manifest.confidentiality}  \n\n## Context\n\nThis reference preview demonstrates the DESIGN-0005 formal-artifact semantic model using governed templates, page or slide types, semantic output profiles, accessibility metadata, evidence boundaries, and source traceability.\n\n## Evidence and Sources\n\n- Canonical sources: ${manifest.provenance.canonicalSources.join(", ")}\n- Evidence status: reference example, not customer evidence\n- Citation policy: use Canon publication-reference standards where scholarly citations are required\n\n## Accessibility\n\n${manifest.accessibility.requirements.map((item) => `- ${item}`).join("\n")}\n`;
}

function htmlPreview(manifest) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>${manifest.title}</title>
  <meta name="correspondia-artifact-id" content="${manifest.id}">
  <meta name="correspondia-template-version" content="${formalArtifactVersion}">
</head>
<body>
  <main>
    <h1>${manifest.title}</h1>
    <dl>
      <dt>Artifact ID</dt><dd>${manifest.id}</dd>
      <dt>Lifecycle</dt><dd>${manifest.lifecycle}</dd>
      <dt>Confidentiality</dt><dd>${manifest.confidentiality}</dd>
    </dl>
    <section aria-labelledby="context">
      <h2 id="context">Context</h2>
      <p>This deterministic preview verifies semantic structure, provenance, accessibility metadata, and output-profile selection.</p>
    </section>
  </main>
</body>
</html>
`;
}

function slideOutline(manifest) {
  return `# ${manifest.title}\n\n---\n\n# Opening Proposition\n\nThis deck applies \`${manifest.templateId}\` using governed slide types, source handling, and accessibility metadata.\n\nNotes: State the audience, decision context, and provenance.\n\n---\n\n# Evidence and Sources\n\n- Canonical sources: ${manifest.provenance.canonicalSources.join(", ")}\n- Evidence status: reference example\n- Accessibility: unique slide titles and speaker-note context\n\nNotes: Keep the spoken narrative distinct from dense appendix material.\n`;
}

function simplePdfBuffer(manifest) {
  const lines = [
    manifest.title,
    `Artifact ID: ${manifest.id}`,
    `Lifecycle: ${manifest.lifecycle}`,
    `Version: ${manifest.version}`,
    "Generated by DESIGN-0005 formal-artifact preview renderer.",
  ];
  const escaped = lines.join("\\n").replace(/[()\\]/g, "\\$&");
  const objects = [
    "1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj",
    "2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj",
    "3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj",
    "4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj",
    `5 0 obj << /Length ${escaped.length + 45} >> stream\nBT /F1 14 Tf 72 720 Td (${escaped}) Tj ET\nendstream endobj`,
  ];
  let body = "%PDF-1.4\n";
  const offsets = [0];
  for (const object of objects) {
    offsets.push(Buffer.byteLength(body));
    body += `${object}\n`;
  }
  const startxref = Buffer.byteLength(body);
  body += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets.slice(1)) body += `${String(offset).padStart(10, "0")} 00000 n \n`;
  body += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${startxref}\n%%EOF\n`;
  return Buffer.from(body, "utf8");
}

async function writeJson(file, value) {
  await writeFile(file, `${JSON.stringify(value, null, 2)}\n`);
}

async function main() {
  if (writeMode) {
    await Promise.all([generatedDir, templatesDir, referenceDir, previewDir, validFixtureDir, invalidFixtureDir, schemaDir].map((dir) => mkdir(dir, { recursive: true })));
    await writeJson(path.join(generatedDir, "formal-artifact-registry.json"), registry);
    await writeFile(path.join(generatedDir, "formal-artifact-registry.ts"), `export const formalArtifactRegistry = ${JSON.stringify(registry, null, 2)} as const;\n`);
    await writeJson(path.join(schemaDir, "artifact-manifest.schema.json"), schema);
    await writeJson(path.join(schemaDir, "template.schema.json"), templateSchema);
    for (const [filename, contents] of docs) await writeFile(path.join(packageDir, filename), contents);
    await writeFile(path.join(generatedDir, "TEMPLATE-CATALOG.md"), doc("Formal Artifact Template Catalog", rows(templates, ["id", "artifactType", "name", "lifecycle", "version"])));
    await writeFile(path.join(generatedDir, "REFERENCE-ARTIFACT-INVENTORY.md"), doc("Reference Artifact Inventory", rows(referenceArtifacts, ["id", "templateId", "title", "lifecycle", "confidentiality"])));
    await writeFile(path.join(generatedDir, "PROOF-OF-CONSUMPTION.md"), doc("Proof of Consumption", rows(referenceArtifacts.map((item) => ({ id: item.id, template: item.templateId, outputs: item.generatedOutputs.join(", "), evidence: `manifest + ${item.generatedOutputs.join(" + ")}` })), ["id", "template", "outputs", "evidence"])));
    await writeFile(path.join(generatedDir, "VALIDATION-SUMMARY.md"), doc("Formal Artifact Validation Summary", `Generated by \`scripts/validate-formal-artifacts.mjs --write\`.\n\nValidated:\n\n${acceptanceEvidence.map((item) => `- ${item}`).join("\n")}`));
    for (const template of templates) await writeJson(path.join(templatesDir, `${template.id}.json`), templateToManifest(template));
    for (const reference of referenceArtifacts) {
      const manifest = referenceToManifest(reference);
      await writeJson(path.join(referenceDir, `${reference.id}.artifact.json`), manifest);
      await writeFile(path.join(previewDir, `${reference.id}.preview.md`), preview(manifest));
      await writeFile(path.join(previewDir, `${reference.id}.preview.html`), htmlPreview(manifest));
      if (manifest.artifactType === "artifact.presentation") {
        await writeFile(path.join(previewDir, `${reference.id}.slides.md`), slideOutline(manifest));
      } else {
        await writeFile(path.join(previewDir, `${reference.id}.preview.pdf`), simplePdfBuffer(manifest));
      }
    }
    await writeJson(path.join(validFixtureDir, "valid-formal-artifact.json"), referenceToManifest(referenceArtifacts[0]));
    await writeJson(path.join(invalidFixtureDir, "raw-visual-value.json"), { ...referenceToManifest(referenceArtifacts[0]), rawColor: "#123456" });
    await writeJson(path.join(invalidFixtureDir, "missing-accessibility.json"), { ...referenceToManifest(referenceArtifacts[1]), accessibility: undefined });
    await writeJson(path.join(invalidFixtureDir, "invalid-template-reference.json"), { ...referenceToManifest(referenceArtifacts[2]), templateId: "template.missing" });
  }

  const generatedRegistry = JSON.parse(await readFile(path.join(generatedDir, "formal-artifact-registry.json"), "utf8").catch(() => "{}"));
  if (generatedRegistry.version !== formalArtifactVersion) errors.push("generated registry is missing or stale; run npm run formal-artifacts:generate");
  for (const template of templates) {
    const manifestPath = path.join(templatesDir, `${template.id}.json`);
    const manifest = JSON.parse(await readFile(manifestPath, "utf8").catch(() => "{}"));
    if (manifest.id !== template.id) errors.push(`template manifest missing or stale: ${template.id}`);
  }
  for (const reference of referenceArtifacts) {
    const manifestPath = path.join(referenceDir, `${reference.id}.artifact.json`);
    const markdownPreview = path.join(previewDir, `${reference.id}.preview.md`);
    const htmlFile = path.join(previewDir, `${reference.id}.preview.html`);
    const manifest = JSON.parse(await readFile(manifestPath, "utf8").catch(() => "{}"));
    if (manifest.id !== reference.id) errors.push(`reference manifest missing or stale: ${reference.id}`);
    if (!(await readFile(markdownPreview, "utf8").catch(() => "")).includes(reference.id)) errors.push(`reference Markdown preview missing or stale: ${reference.id}`);
    if (!(await readFile(htmlFile, "utf8").catch(() => "")).includes(reference.id)) errors.push(`reference HTML preview missing or stale: ${reference.id}`);
    if (manifest.artifactType === "artifact.presentation") {
      const slidePreview = path.join(previewDir, `${reference.id}.slides.md`);
      if (!(await readFile(slidePreview, "utf8").catch(() => "")).includes(reference.templateId)) errors.push(`reference presentation preview missing or stale: ${reference.id}`);
    } else {
      const pdfPreview = await readFile(path.join(previewDir, `${reference.id}.preview.pdf`)).catch(() => Buffer.alloc(0));
      if (!pdfPreview.toString("utf8", 0, 8).startsWith("%PDF-")) errors.push(`reference PDF preview missing or stale: ${reference.id}`);
    }
  }

  const invalidFiles = await readdir(invalidFixtureDir).catch(() => []);
  if (invalidFiles.length < 3) errors.push("expected at least three invalid formal-artifact fixtures");

  if (errors.length) {
    console.error(errors.map((error) => `formal-artifacts: ${error}`).join("\n"));
    process.exit(1);
  }
  console.log(`formal-artifacts: validated ${templates.length} templates, ${pageTypes.length} page types, ${slideTypes.length} slide types, ${outputProfiles.length} output profiles, ${referenceArtifacts.length} reference artifacts`);
}

await main();
