import fs from "node:fs";
import path from "node:path";
import {
  enrichSvg,
  findDefaultRegistryPath,
  formatDiagnostics,
  generateAccessibilityModel,
  generateSidecar,
  loadRegistryFromPath,
  parseManifestFile,
  readManifestAndValidate,
  stableStringify,
  validateManifest
} from "../packages/diagram-semantics-runtime/src/index.js";

const root = process.cwd();
const writeMode = process.argv.includes("--write");
const registryPath = process.env.CORRESPONDIA_DIAGRAM_REGISTRY || findDefaultRegistryPath(root);
const failures = [];

function assert(condition, message) {
  if (!condition) failures.push(message);
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(path.join(root, file), "utf8"));
}

function writeOrCompare(relativePath, content) {
  const full = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  const normalized = `${content}\n`;
  if (writeMode) {
    fs.writeFileSync(full, normalized);
  } else {
    assert(fs.existsSync(full), `Missing generated artifact: ${relativePath}`);
    if (fs.existsSync(full)) {
      assert(fs.readFileSync(full, "utf8") === normalized, `Stale generated artifact: ${relativePath}`);
    }
  }
}

assert(Boolean(registryPath), "Unable to locate Canon Diagram Semantics Registry.");
const registry = registryPath ? loadRegistryFromPath(registryPath) : null;
if (registry) {
  assert(registry.diagnostics.length === 0, `Registry integrity diagnostics found: ${formatDiagnostics(registry.diagnostics)}`);
  assert(registry.version === "0.1.0", `Unexpected registry version ${registry.version}`);
}

const schema = readJson("packages/diagram-semantics-runtime/schemas/diagram-manifest.schema.json");
assert(schema.title === "Correspondia Diagram Manifest", "Manifest schema title mismatch.");

const validFiles = [
  "packages/diagram-semantics-runtime/fixtures/valid/cognitive-loop.diagram.json",
  "packages/diagram-semantics-runtime/reference/okk-architecture.diagram.json",
  "packages/diagram-semantics-runtime/reference/human-ai-governance.diagram.json",
  "packages/diagram-semantics-runtime/reference/capability-work-dependencies.diagram.json",
  "packages/diagram-semantics-runtime/reference/evidence-assessment-chain.diagram.json",
  "packages/diagram-semantics-runtime/reference/correspondence-drift-learning.diagram.json",
  "packages/diagram-semantics-runtime/reference/organization-membership-services.diagram.json"
];

for (const relative of validFiles) {
  const result = readManifestAndValidate(path.join(root, relative), registry);
  assert(result.status === "conformant", `${relative} expected conformant but got ${result.status}\n${formatDiagnostics(result.diagnostics)}`);
  const sidecar = generateSidecar(result.manifest, registry, result);
  const baseName = path.basename(relative).replace(".diagram.json", "");
  writeOrCompare(`packages/diagram-semantics-runtime/reference/generated/${baseName}.sidecar.json`, stableStringify(sidecar));
  writeOrCompare(`packages/diagram-semantics-runtime/reference/generated/${baseName}.accessibility.json`, stableStringify(generateAccessibilityModel(result.manifest, result.resolved)));
  writeOrCompare(`packages/diagram-semantics-runtime/reference/generated/${baseName}.conformance.json`, stableStringify({ status: result.status, diagnostics: result.diagnostics }));
}

const invalidFiles = [
  "packages/diagram-semantics-runtime/fixtures/invalid/unknown-semantic.diagram.json",
  "packages/diagram-semantics-runtime/fixtures/invalid/invalid-relationship-endpoint.diagram.json"
];

for (const relative of invalidFiles) {
  const result = readManifestAndValidate(path.join(root, relative), registry);
  assert(result.status !== "conformant", `${relative} unexpectedly conformed.`);
}

const parsed = parseManifestFile(path.join(root, "packages/diagram-semantics-runtime/fixtures/valid/cognitive-loop.diagram.json"));
const result = validateManifest(parsed.manifest, registry);
const sidecar = generateSidecar(parsed.manifest, registry, result);
const svg = fs.readFileSync(path.join(root, "packages/diagram-semantics-runtime/reference/cognitive-loop.svg"), "utf8");
const enriched = enrichSvg(svg, parsed.manifest, sidecar);
assert(enriched.ok, `SVG enrichment failed: ${formatDiagnostics(enriched.diagnostics)}`);
writeOrCompare("packages/diagram-semantics-runtime/reference/generated/cognitive-loop.enriched.svg", enriched.svg);

const repeatSidecar = stableStringify(generateSidecar(parsed.manifest, registry, result));
assert(repeatSidecar === stableStringify(sidecar), "Sidecar generation is not deterministic.");

if (failures.length) {
  console.error("Diagram semantics runtime validation failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Diagram semantics runtime validation passed.");
console.log(`Reference manifests: ${validFiles.length}; invalid fixtures: ${invalidFiles.length}; registry entries: ${registry.entries.length}.`);
