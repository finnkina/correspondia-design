import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export const runtimeVersion = "0.1.0";
export const manifestSchemaVersion = "0.1.0";
export const sidecarVersion = "0.1.0";
export const diagramLanguageVersion = "0.1.0";
export const designSystemVersion = "0.1.0";

export const lifecyclePolicy = {
  active: "pass",
  experimental: "warn",
  deprecated: "warn",
  retired: "fail",
  proposed: "warn"
};

export const conformanceStatuses = [
  "conformant",
  "conformant-with-warnings",
  "non-conformant",
  "unresolvable",
  "unsupported"
];

export const semanticColorRoles = new Set([
  "color.background",
  "color.surface",
  "color.surfaceElevated",
  "color.textPrimary",
  "color.textSecondary",
  "color.textMuted",
  "color.border",
  "color.divider",
  "color.primaryAction",
  "color.secondaryAction",
  "color.focus",
  "color.success",
  "color.warning",
  "color.error",
  "color.information",
  "color.correspondence",
  "color.evidence",
  "color.learning",
  "color.memory",
  "color.governance",
  "color.drift"
]);

export const visualPrimitives = new Set([
  "object-node",
  "participant-node",
  "evidence-node",
  "decision-node",
  "state-node",
  "review-node",
  "relationship-node",
  "metric-node",
  "claim-node",
  "derived-node",
  "action-node",
  "event-node",
  "loop-node",
  "container",
  "sequence",
  "legend",
  "marker",
  "emphasis",
  "annotation",
  "solid",
  "solid-arrow",
  "dashed-arrow",
  "dotted-arrow",
  "double-line"
]);

const lifecycleStates = new Set(["draft", "review", "approved", "published", "deprecated", "retired"]);
const profiles = new Set(["research-publication", "executive-presentation", "product-interface", "technical-architecture", "documentation", "assessment-report", "exploratory-internal-draft"]);
const media = new Set(["markdown", "svg", "pdf", "presentation", "website", "product-ui", "print"]);
const sourceFormats = new Set(["manifest", "svg", "markdown", "mermaid-subset"]);
const rawStylePattern = /#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(|\b\d+(?:px|rem|em)\b|font-family\s*:/i;

export function createDiagnostic({
  code,
  severity = "error",
  category,
  message,
  sourcePath = null,
  location = null,
  elementId = null,
  semanticId = null,
  expected = null,
  actual = null,
  remediation = null,
  documentation = null
}) {
  return {
    code,
    severity,
    category,
    message,
    sourcePath,
    location,
    elementId,
    semanticId,
    expected,
    actual,
    remediation,
    documentation
  };
}

function diagnostic(code, category, message, extras = {}) {
  return createDiagnostic({ code, category, message, ...extras });
}

export function parseManifestText(text, sourcePath = null) {
  try {
    return {
      ok: true,
      manifest: JSON.parse(text),
      diagnostics: []
    };
  } catch (error) {
    return {
      ok: false,
      manifest: null,
      diagnostics: [
        diagnostic("DSM-STRUCT-001", "structure", "Manifest is not valid JSON.", {
          sourcePath,
          actual: error.message,
          remediation: "Use canonical JSON manifest syntax."
        })
      ]
    };
  }
}

export function parseManifestFile(filePath) {
  return parseManifestText(fs.readFileSync(filePath, "utf8"), filePath);
}

function requireObject(value, pathName, diagnostics) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    diagnostics.push(diagnostic("DSM-STRUCT-002", "structure", `${pathName} must be an object.`, { location: pathName }));
    return false;
  }
  return true;
}

function requireString(value, pathName, diagnostics, min = 1) {
  if (typeof value !== "string" || value.length < min) {
    diagnostics.push(diagnostic("DSM-STRUCT-003", "structure", `${pathName} must be a string.`, { location: pathName, actual: value }));
    return false;
  }
  return true;
}

function requireArray(value, pathName, diagnostics, min = 0) {
  if (!Array.isArray(value) || value.length < min) {
    diagnostics.push(diagnostic("DSM-STRUCT-004", "structure", `${pathName} must be an array.`, { location: pathName, actual: value }));
    return false;
  }
  return true;
}

function containsRawStyle(value) {
  return rawStylePattern.test(JSON.stringify(value));
}

export function validateManifestStructure(manifest) {
  const diagnostics = [];
  if (!requireObject(manifest, "manifest", diagnostics)) return diagnostics;

  requireString(manifest.schemaVersion, "schemaVersion", diagnostics);
  if (manifest.schemaVersion !== manifestSchemaVersion) {
    diagnostics.push(diagnostic("DSM-COMPAT-001", "compatibility", "Manifest schema version is unsupported.", {
      expected: manifestSchemaVersion,
      actual: manifest.schemaVersion,
      remediation: "Migrate the manifest to the supported schema version."
    }));
  }

  for (const section of ["identity", "classification", "semantics", "accessibility", "outputs", "provenance"]) {
    requireObject(manifest[section], section, diagnostics);
  }
  if (diagnostics.length) return diagnostics;

  const { identity, classification, semantics, accessibility, outputs, provenance } = manifest;
  for (const field of ["id", "title", "version", "lifecycleStatus", "owner", "steward", "sourceLocation", "created", "updated"]) {
    requireString(identity[field], `identity.${field}`, diagnostics);
  }
  if (!/^diagram\.[a-z0-9.-]+$/.test(identity.id || "")) {
    diagnostics.push(diagnostic("DSM-STRUCT-005", "structure", "Diagram identifier must start with diagram. and use lowercase slug segments.", { elementId: identity.id }));
  }
  if (!lifecycleStates.has(identity.lifecycleStatus)) {
    diagnostics.push(diagnostic("DSM-LIFE-001", "lifecycle", "Invalid diagram lifecycle state.", { expected: [...lifecycleStates], actual: identity.lifecycleStatus }));
  }

  requireString(classification.diagramType, "classification.diagramType", diagnostics);
  if (!profiles.has(classification.profile)) diagnostics.push(diagnostic("DSM-STRUCT-006", "structure", "Invalid conformance profile.", { actual: classification.profile }));
  if (!media.has(classification.medium)) diagnostics.push(diagnostic("DSM-STRUCT-007", "structure", "Invalid diagram medium.", { actual: classification.medium }));
  requireArray(classification.audience, "classification.audience", diagnostics, 1);
  requireString(classification.purpose, "classification.purpose", diagnostics, 8);
  requireString(classification.canonicalScope, "classification.canonicalScope", diagnostics, 3);
  requireObject(classification.versions, "classification.versions", diagnostics);
  if (classification.versions) {
    for (const field of ["diagramSemanticsRegistry", "diagramLanguage", "designSystem"]) {
      requireString(classification.versions[field], `classification.versions.${field}`, diagnostics);
    }
  }

  requireArray(semantics.nodes, "semantics.nodes", diagnostics, 1);
  requireArray(semantics.relationships, "semantics.relationships", diagnostics, 0);
  for (const node of semantics.nodes || []) {
    requireString(node.id, "node.id", diagnostics);
    requireString(node.semanticId, `nodes.${node.id}.semanticId`, diagnostics);
    requireString(node.label, `nodes.${node.id}.label`, diagnostics);
    if (!/^diagram\.semantic\.node\.[a-z0-9-]+$/.test(node.semanticId || "")) {
      diagnostics.push(diagnostic("DSM-STRUCT-008", "structure", "Node semantic ID must use diagram.semantic.node prefix.", { elementId: node.id, semanticId: node.semanticId }));
    }
  }
  for (const relationship of semantics.relationships || []) {
    for (const field of ["id", "semanticId", "source", "target", "label"]) {
      requireString(relationship[field], `relationship.${relationship.id || "unknown"}.${field}`, diagnostics);
    }
    if (!/^diagram\.semantic\.relationship\.[a-z0-9-]+$/.test(relationship.semanticId || "")) {
      diagnostics.push(diagnostic("DSM-STRUCT-009", "structure", "Relationship semantic ID must use diagram.semantic.relationship prefix.", { elementId: relationship.id, semanticId: relationship.semanticId }));
    }
  }

  for (const field of ["title", "shortDescription", "longDescription"]) {
    requireString(accessibility[field], `accessibility.${field}`, diagnostics, field === "title" ? 3 : 12);
  }
  requireArray(accessibility.readingOrder, "accessibility.readingOrder", diagnostics, 1);

  if (!sourceFormats.has(outputs.sourceFormat)) diagnostics.push(diagnostic("DSM-STRUCT-010", "structure", "Invalid source format.", { actual: outputs.sourceFormat }));
  requireString(outputs.sourceFile, "outputs.sourceFile", diagnostics);
  requireArray(outputs.generatedOutputs, "outputs.generatedOutputs", diagnostics, 0);
  requireString(outputs.semanticSidecar, "outputs.semanticSidecar", diagnostics);
  requireString(outputs.printFallback, "outputs.printFallback", diagnostics, 8);
  requireString(outputs.grayscaleFallback, "outputs.grayscaleFallback", diagnostics, 8);

  requireArray(provenance.sourceReferences, "provenance.sourceReferences", diagnostics, 1);

  if (containsRawStyle(manifest)) {
    diagnostics.push(diagnostic("DSM-BIND-001", "visual-binding", "Manifest contains raw styling values.", {
      remediation: "Use governed semantic and visual identifiers instead of raw colors, pixels, or font declarations."
    }));
  }

  return diagnostics;
}

export function createRegistry(registry) {
  const entries = registry.entries || [];
  const byId = new Map();
  const aliases = new Map();
  const diagnostics = [];

  for (const entry of entries) {
    if (byId.has(entry.id)) {
      diagnostics.push(diagnostic("DSM-REG-001", "registry", "Duplicate registry identifier.", { semanticId: entry.id }));
    }
    byId.set(entry.id, entry);
    for (const alias of entry.aliases || []) {
      aliases.set(alias, entry.id);
    }
    if (!entry.visualBinding?.id || !entry.visualBinding?.semanticColorRole || !entry.visualBinding?.visualPrimitive) {
      diagnostics.push(diagnostic("DSM-REG-002", "registry", "Registry entry missing visual binding.", { semanticId: entry.id }));
    }
    if (entry.visualBinding?.semanticColorRole && !semanticColorRoles.has(entry.visualBinding.semanticColorRole)) {
      diagnostics.push(diagnostic("DSM-BIND-002", "visual-binding", "Registry entry uses unknown semantic color role.", { semanticId: entry.id, actual: entry.visualBinding.semanticColorRole }));
    }
    if (entry.visualBinding?.visualPrimitive && !visualPrimitives.has(entry.visualBinding.visualPrimitive)) {
      diagnostics.push(diagnostic("DSM-BIND-003", "visual-binding", "Registry entry uses unknown visual primitive.", { semanticId: entry.id, actual: entry.visualBinding.visualPrimitive }));
    }
  }

  return {
    raw: registry,
    version: registry.version,
    entries,
    byId,
    aliases,
    diagnostics
  };
}

export function loadRegistryFromPath(registryPath) {
  return createRegistry(JSON.parse(fs.readFileSync(registryPath, "utf8")));
}

export function findDefaultRegistryPath(startDir = process.cwd()) {
  const candidates = [
    path.resolve(startDir, "canon/design/diagram-semantics/generated/diagram-semantics-registry.json"),
    path.resolve(startDir, "../canon/design/diagram-semantics/generated/diagram-semantics-registry.json"),
    path.resolve(startDir, "../../canon/design/diagram-semantics/generated/diagram-semantics-registry.json")
  ];
  return candidates.find((candidate) => fs.existsSync(candidate)) || null;
}

export function resolveSemanticId(registry, semanticId) {
  const direct = registry.byId.get(semanticId);
  if (direct) {
    const policy = lifecyclePolicy[direct.lifecycleStatus] || "warn";
    return {
      status: direct.lifecycleStatus === "active" ? "active" : direct.lifecycleStatus,
      authoredId: semanticId,
      canonicalId: direct.id,
      entry: direct,
      diagnostics: policy === "fail" ? [
        diagnostic("DSM-LIFE-002", "lifecycle", "Semantic entry is not permitted for active use.", { severity: "error", semanticId })
      ] : policy === "warn" ? [
        diagnostic("DSM-LIFE-003", "lifecycle", "Semantic entry is not active.", { severity: "warning", semanticId, actual: direct.lifecycleStatus })
      ] : []
    };
  }
  const aliasTarget = registry.aliases.get(semanticId);
  if (aliasTarget) {
    const entry = registry.byId.get(aliasTarget);
    return {
      status: "alias",
      authoredId: semanticId,
      canonicalId: aliasTarget,
      entry,
      diagnostics: [
        diagnostic("DSM-SEM-002", "semantics", "Authored identifier is an alias.", {
          severity: "warning",
          semanticId,
          expected: aliasTarget,
          remediation: "Use the canonical active identifier."
        })
      ]
    };
  }
  return {
    status: "unknown",
    authoredId: semanticId,
    canonicalId: null,
    entry: null,
    diagnostics: [
      diagnostic("DSM-SEM-001", "semantics", "Unknown semantic identifier.", {
        semanticId,
        remediation: "Use an identifier from the Diagram Semantics Registry."
      })
    ]
  };
}

function relationshipAllows(relationshipEntry, sourceSemanticId, targetSemanticId) {
  const constraints = relationshipEntry.relationshipConstraints || {};
  const sourceTypes = constraints.sourceTypes || [];
  const targetTypes = constraints.targetTypes || [];
  return (sourceTypes.includes("any-node") || sourceTypes.includes(sourceSemanticId)) &&
    (targetTypes.includes("any-node") || targetTypes.includes(targetSemanticId));
}

export function resolveVisualBinding(entry) {
  const binding = entry?.visualBinding;
  const diagnostics = [];
  if (!binding) {
    diagnostics.push(diagnostic("DSM-BIND-004", "visual-binding", "Semantic entry has no visual binding.", { semanticId: entry?.id }));
    return { ok: false, binding: null, diagnostics };
  }
  if (!semanticColorRoles.has(binding.semanticColorRole)) {
    diagnostics.push(diagnostic("DSM-BIND-002", "visual-binding", "Unknown semantic color role.", { semanticId: entry.id, actual: binding.semanticColorRole }));
  }
  if (!visualPrimitives.has(binding.visualPrimitive)) {
    diagnostics.push(diagnostic("DSM-BIND-003", "visual-binding", "Unknown visual primitive.", { semanticId: entry.id, actual: binding.visualPrimitive }));
  }
  return {
    ok: diagnostics.length === 0,
    binding: {
      semanticId: entry.id,
      visualBindingId: binding.id,
      semanticColorRole: binding.semanticColorRole,
      visualPrimitive: binding.visualPrimitive,
      typographyRole: entry.semanticKind === "relationship" ? "caption" : "body",
      iconCategory: entry.semanticCategory,
      printFallback: binding.printFallback,
      grayscaleFallback: binding.grayscaleFallback,
      interactionStates: ["default", "focus", "selected", "disabled"]
    },
    diagnostics
  };
}

export function evaluateConformance(diagnostics) {
  const errors = diagnostics.filter((item) => item.severity !== "warning");
  const warnings = diagnostics.filter((item) => item.severity === "warning");
  if (errors.some((item) => item.category === "structure" || item.category === "registry")) return "unresolvable";
  if (errors.length) return "non-conformant";
  if (warnings.length) return "conformant-with-warnings";
  return "conformant";
}

export function resolveDiagram(manifest, registry) {
  const diagnostics = [...(registry.diagnostics || [])];
  const nodes = [];
  const relationships = [];
  const bindings = [];
  const nodeByInstance = new Map();

  for (const node of manifest.semantics?.nodes || []) {
    if (nodeByInstance.has(node.id)) {
      diagnostics.push(diagnostic("DSM-INST-001", "instance", "Duplicate node instance identifier.", { elementId: node.id }));
    }
    const resolved = resolveSemanticId(registry, node.semanticId);
    diagnostics.push(...resolved.diagnostics);
    if (resolved.entry && resolved.entry.semanticKind !== "node") {
      diagnostics.push(diagnostic("DSM-SEM-003", "semantics", "Node instance references a non-node semantic entry.", { elementId: node.id, semanticId: node.semanticId }));
    }
    if (resolved.entry && !resolved.entry.allowedDiagramTypes.includes(manifest.classification.diagramType)) {
      diagnostics.push(diagnostic("DSM-APP-001", "applicability", "Node semantic is not permitted for this diagram type.", { elementId: node.id, semanticId: node.semanticId, actual: manifest.classification.diagramType }));
    }
    if (resolved.entry) {
      const binding = resolveVisualBinding(resolved.entry);
      diagnostics.push(...binding.diagnostics);
      if (binding.binding) bindings.push(binding.binding);
    }
    const record = { ...node, resolvedSemanticId: resolved.canonicalId, entry: resolved.entry };
    nodes.push(record);
    nodeByInstance.set(node.id, record);
  }

  for (const rel of manifest.semantics?.relationships || []) {
    const resolved = resolveSemanticId(registry, rel.semanticId);
    diagnostics.push(...resolved.diagnostics);
    const source = nodeByInstance.get(rel.source);
    const target = nodeByInstance.get(rel.target);
    if (!source) diagnostics.push(diagnostic("DSM-REL-001", "relationship", "Relationship source node does not exist.", { elementId: rel.id, semanticId: rel.semanticId, actual: rel.source }));
    if (!target) diagnostics.push(diagnostic("DSM-REL-002", "relationship", "Relationship target node does not exist.", { elementId: rel.id, semanticId: rel.semanticId, actual: rel.target }));
    if (rel.source === rel.target) diagnostics.push(diagnostic("DSM-REL-003", "relationship", "Self-reference is not permitted for this relationship runtime.", { elementId: rel.id, semanticId: rel.semanticId }));
    if (!rel.label) diagnostics.push(diagnostic("DSM-REL-004", "relationship", "Relationship label is required.", { elementId: rel.id, semanticId: rel.semanticId }));
    if (resolved.entry && resolved.entry.semanticKind !== "relationship") {
      diagnostics.push(diagnostic("DSM-SEM-004", "semantics", "Relationship instance references a non-relationship semantic entry.", { elementId: rel.id, semanticId: rel.semanticId }));
    }
    if (resolved.entry && !resolved.entry.allowedDiagramTypes.includes(manifest.classification.diagramType)) {
      diagnostics.push(diagnostic("DSM-APP-002", "applicability", "Relationship semantic is not permitted for this diagram type.", { elementId: rel.id, semanticId: rel.semanticId, actual: manifest.classification.diagramType }));
    }
    if (resolved.entry && source?.entry && target?.entry && !relationshipAllows(resolved.entry, source.entry.id, target.entry.id)) {
      diagnostics.push(diagnostic("DSM-REL-005", "relationship", "Relationship endpoint semantic types are not permitted.", {
        elementId: rel.id,
        semanticId: rel.semanticId,
        expected: resolved.entry.relationshipConstraints,
        actual: { source: source.entry.id, target: target.entry.id },
        remediation: "Use a permitted source-target pair or a different registered relationship."
      }));
    }
    if (resolved.entry) {
      const binding = resolveVisualBinding(resolved.entry);
      diagnostics.push(...binding.diagnostics);
      if (binding.binding) bindings.push(binding.binding);
    }
    if (!rel.accessibilityDescription) {
      diagnostics.push(diagnostic("DSM-A11Y-001", "accessibility", "Relationship should include an authored accessibility description.", { severity: "warning", elementId: rel.id, semanticId: rel.semanticId }));
    }
    relationships.push({ ...rel, resolvedSemanticId: resolved.canonicalId, entry: resolved.entry });
  }

  for (const id of manifest.accessibility?.readingOrder || []) {
    const exists = nodeByInstance.has(id) ||
      (manifest.semantics.relationships || []).some((relationship) => relationship.id === id) ||
      (manifest.semantics.annotations || []).some((annotation) => annotation.id === id) ||
      (manifest.semantics.composition || []).some((composition) => composition.id === id);
    if (!exists) {
      diagnostics.push(diagnostic("DSM-A11Y-002", "accessibility", "Reading order references an unknown instance.", { elementId: id, actual: id }));
    }
  }

  return {
    nodes,
    relationships,
    visualBindings: bindings,
    diagnostics,
    status: evaluateConformance(diagnostics)
  };
}

export function validateManifest(manifest, registry) {
  const structuralDiagnostics = validateManifestStructure(manifest);
  if (structuralDiagnostics.some((item) => item.severity !== "warning")) {
    return {
      manifestId: manifest?.identity?.id || null,
      status: evaluateConformance(structuralDiagnostics),
      diagnostics: structuralDiagnostics,
      resolved: null
    };
  }
  const resolved = resolveDiagram(manifest, registry);
  const diagnostics = [...structuralDiagnostics, ...resolved.diagnostics];
  return {
    manifestId: manifest.identity.id,
    status: evaluateConformance(diagnostics),
    diagnostics,
    resolved
  };
}

export function generateAccessibilityModel(manifest, resolved) {
  const relationshipDescriptions = resolved.relationships.map((relationship) => {
    const source = resolved.nodes.find((node) => node.id === relationship.source);
    const target = resolved.nodes.find((node) => node.id === relationship.target);
    return {
      id: relationship.id,
      label: relationship.label,
      description: relationship.accessibilityDescription || `${source?.label || relationship.source} ${relationship.label} ${target?.label || relationship.target}.`,
      semanticId: relationship.resolvedSemanticId
    };
  });
  const nodeDescriptions = resolved.nodes.map((node) => ({
    id: node.id,
    label: node.accessibilityLabel || node.label,
    semanticId: node.resolvedSemanticId,
    description: node.entry?.accessibilityDescription || node.label
  }));
  return {
    title: manifest.accessibility.title,
    shortDescription: manifest.accessibility.shortDescription,
    longDescription: manifest.accessibility.longDescription,
    readingOrder: manifest.accessibility.readingOrder,
    nodes: nodeDescriptions,
    relationships: relationshipDescriptions,
    groups: manifest.semantics.composition || [],
    warnings: resolved.diagnostics.filter((item) => item.category === "accessibility" && item.severity === "warning")
  };
}

export function stableStringify(value) {
  if (Array.isArray(value)) return `[${value.map(stableStringify).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${stableStringify(value[key])}`).join(",")}}`;
  }
  return JSON.stringify(value);
}

export function hashContent(value) {
  return crypto.createHash("sha256").update(typeof value === "string" ? value : stableStringify(value)).digest("hex");
}

export function generateSidecar(manifest, registry, validationResult = validateManifest(manifest, registry)) {
  const resolved = validationResult.resolved || { nodes: [], relationships: [], visualBindings: [], diagnostics: validationResult.diagnostics };
  const accessibility = validationResult.resolved ? generateAccessibilityModel(manifest, resolved) : null;
  return {
    sidecarVersion,
    runtimeVersion,
    sourceManifestHash: hashContent(manifest),
    manifest: {
      id: manifest.identity?.id,
      title: manifest.identity?.title,
      version: manifest.identity?.version,
      lifecycleStatus: manifest.identity?.lifecycleStatus
    },
    compatibility: {
      manifestSchemaVersion,
      diagramSemanticsRegistry: registry.version,
      diagramLanguage: manifest.classification?.versions?.diagramLanguage,
      designSystem: manifest.classification?.versions?.designSystem
    },
    conformance: {
      status: validationResult.status,
      diagnosticCount: validationResult.diagnostics.length,
      errors: validationResult.diagnostics.filter((item) => item.severity !== "warning").length,
      warnings: validationResult.diagnostics.filter((item) => item.severity === "warning").length
    },
    resolvedSemantics: {
      nodes: resolved.nodes.map((node) => ({
        id: node.id,
        label: node.label,
        semanticId: node.resolvedSemanticId,
        displayName: node.entry?.displayName,
        canonicalModelReference: node.entry?.canonicalModelReference
      })),
      relationships: resolved.relationships.map((relationship) => ({
        id: relationship.id,
        label: relationship.label,
        semanticId: relationship.resolvedSemanticId,
        displayName: relationship.entry?.displayName,
        source: relationship.source,
        target: relationship.target,
        canonicalModelReference: relationship.entry?.canonicalModelReference
      }))
    },
    visualBindings: resolved.visualBindings,
    accessibility,
    diagnostics: validationResult.diagnostics,
    provenance: manifest.provenance
  };
}

export function enrichSvg(svgText, manifest, sidecar) {
  const diagnostics = [];
  if (!/<svg[\s>]/i.test(svgText)) {
    return {
      ok: false,
      svg: svgText,
      diagnostics: [diagnostic("DSM-SVG-001", "svg", "Input is not a supported SVG document.")]
    };
  }
  if (/<script[\s>]/i.test(svgText) || /<!ENTITY/i.test(svgText) || /<\!DOCTYPE/i.test(svgText)) {
    return {
      ok: false,
      svg: svgText,
      diagnostics: [diagnostic("DSM-SEC-001", "security", "SVG contains unsupported active or external entity content.")]
    };
  }
  const titleId = `${manifest.identity.id.replaceAll(".", "-")}-title`;
  const descId = `${manifest.identity.id.replaceAll(".", "-")}-desc`;
  const metadata = `<metadata data-correspondia-diagram-id="${manifest.identity.id}" data-correspondia-sidecar="${manifest.outputs.semanticSidecar}" data-correspondia-runtime-version="${runtimeVersion}" data-correspondia-registry-version="${sidecar.compatibility.diagramSemanticsRegistry}">${escapeXml(stableStringify({ conformance: sidecar.conformance, hash: sidecar.sourceManifestHash }))}</metadata>`;
  let enriched = svgText.replace(/<svg\b([^>]*)>/i, `<svg$1 role="img" aria-labelledby="${titleId} ${descId}" data-correspondia-diagram-id="${manifest.identity.id}">`);
  enriched = enriched.replace(/<svg\b[^>]*>/i, (match) => `${match}\n<title id="${titleId}">${escapeXml(manifest.accessibility.title)}</title>\n<desc id="${descId}">${escapeXml(manifest.accessibility.shortDescription)}</desc>\n${metadata}`);
  for (const mapping of manifest.outputs.svgElementMappings || []) {
    const semantic = sidecar.resolvedSemantics.nodes.find((node) => node.id === mapping.instanceId) ||
      sidecar.resolvedSemantics.relationships.find((relationship) => relationship.id === mapping.instanceId);
    if (!semantic) {
      diagnostics.push(diagnostic("DSM-SVG-002", "svg", "SVG mapping references unknown manifest instance.", { elementId: mapping.instanceId, severity: "warning" }));
      continue;
    }
    const elementIdPattern = new RegExp(`(<[^>]+id=["']${escapeRegex(mapping.svgElementId)}["'][^>]*)>`, "i");
    if (!elementIdPattern.test(enriched)) {
      diagnostics.push(diagnostic("DSM-SVG-003", "svg", "SVG mapping target element was not found.", { elementId: mapping.svgElementId }));
      continue;
    }
    enriched = enriched.replace(elementIdPattern, `$1 data-correspondia-instance-id="${mapping.instanceId}" data-correspondia-semantic-id="${semantic.semanticId}">`);
  }
  return { ok: diagnostics.every((item) => item.severity === "warning"), svg: enriched, diagnostics };
}

function escapeXml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;");
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function formatDiagnostics(diagnostics, format = "text") {
  if (format === "json") return JSON.stringify(diagnostics, null, 2);
  if (!diagnostics.length) return "No diagnostics.";
  return diagnostics.map((item) => {
    const subject = item.elementId ? ` [${item.elementId}]` : item.semanticId ? ` [${item.semanticId}]` : "";
    return `${item.severity.toUpperCase()} ${item.code}${subject}: ${item.message}${item.remediation ? `\n  ${item.remediation}` : ""}`;
  }).join("\n");
}

export function readManifestAndValidate(filePath, registry) {
  const parsed = parseManifestFile(filePath);
  if (!parsed.ok) return { status: "unresolvable", diagnostics: parsed.diagnostics, manifest: null };
  const validation = validateManifest(parsed.manifest, registry);
  return { ...validation, manifest: parsed.manifest };
}

export function listJsonFiles(directory) {
  const files = [];
  for (const name of fs.readdirSync(directory)) {
    const full = path.join(directory, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) files.push(...listJsonFiles(full));
    else if (name.endsWith(".diagram.json")) files.push(full);
  }
  return files;
}
