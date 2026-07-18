#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import {
  enrichSvg,
  findDefaultRegistryPath,
  formatDiagnostics,
  generateAccessibilityModel,
  generateSidecar,
  listJsonFiles,
  loadRegistryFromPath,
  parseManifestFile,
  readManifestAndValidate,
  runtimeVersion,
  stableStringify,
  validateManifest
} from "../src/index.js";

const args = process.argv.slice(2);
const command = args.shift();

function takeFlag(name, fallback = null) {
  const index = args.indexOf(name);
  if (index === -1) return fallback;
  const value = args[index + 1] && !args[index + 1].startsWith("--") ? args[index + 1] : true;
  args.splice(index, value === true ? 1 : 2);
  return value;
}

const json = args.includes("--json");
const quiet = args.includes("--quiet");
const strict = args.includes("--strict");
const warningsAsErrors = args.includes("--warnings-as-errors");
const registryPath = takeFlag("--registry", process.env.CORRESPONDIA_DIAGRAM_REGISTRY || findDefaultRegistryPath(process.cwd()));
const outputPath = takeFlag("--out", null);

function print(value) {
  if (!quiet) console.log(value);
}

function fail(message, code = 2) {
  if (json) console.log(JSON.stringify({ status: "unsupported", message }, null, 2));
  else console.error(message);
  process.exit(code);
}

function loadRegistry() {
  if (!registryPath) fail("No Diagram Semantics Registry path was provided or discovered.");
  return loadRegistryFromPath(registryPath);
}

function exitFor(result) {
  const blocking = result.diagnostics.filter((item) => item.severity !== "warning");
  const warnings = result.diagnostics.filter((item) => item.severity === "warning");
  if (blocking.length) process.exit(1);
  if ((strict || warningsAsErrors) && warnings.length) process.exit(1);
  process.exit(0);
}

function output(value) {
  const serialized = typeof value === "string" ? value : json ? JSON.stringify(value, null, 2) : value;
  if (outputPath) fs.writeFileSync(outputPath, `${typeof serialized === "string" ? serialized : JSON.stringify(serialized, null, 2)}\n`);
  else print(typeof serialized === "string" ? serialized : JSON.stringify(serialized, null, 2));
}

switch (command) {
  case "version": {
    const registry = registryPath && fs.existsSync(registryPath) ? loadRegistry() : null;
    output({
      runtimeVersion,
      registryVersion: registry?.version || null,
      registryPath: registryPath || null
    });
    break;
  }
  case "validate": {
    const file = args.find((arg) => !arg.startsWith("--"));
    if (!file) fail("Usage: correspondia-diagram validate <manifest>");
    const registry = loadRegistry();
    const result = readManifestAndValidate(file, registry);
    output(json ? result : `${result.status}\n${formatDiagnostics(result.diagnostics)}`);
    exitFor(result);
    break;
  }
  case "validate-all": {
    const directory = args.find((arg) => !arg.startsWith("--"));
    if (!directory) fail("Usage: correspondia-diagram validate-all <directory>");
    const registry = loadRegistry();
    const results = listJsonFiles(directory).map((file) => ({ file, ...readManifestAndValidate(file, registry) }));
    output(json ? results : results.map((result) => `${result.file}: ${result.status}\n${formatDiagnostics(result.diagnostics)}`).join("\n\n"));
    exitFor({ diagnostics: results.flatMap((result) => result.diagnostics) });
    break;
  }
  case "resolve": {
    const file = args.find((arg) => !arg.startsWith("--"));
    if (!file) fail("Usage: correspondia-diagram resolve <manifest>");
    const registry = loadRegistry();
    const parsed = parseManifestFile(file);
    if (!parsed.ok) {
      output({ status: "unresolvable", diagnostics: parsed.diagnostics });
      exitFor({ diagnostics: parsed.diagnostics });
    }
    const result = validateManifest(parsed.manifest, registry);
    output(json ? result.resolved : formatDiagnostics(result.diagnostics));
    exitFor(result);
    break;
  }
  case "generate-sidecar": {
    const file = args.find((arg) => !arg.startsWith("--"));
    if (!file) fail("Usage: correspondia-diagram generate-sidecar <manifest> --out <sidecar>");
    const registry = loadRegistry();
    const parsed = parseManifestFile(file);
    if (!parsed.ok) {
      output({ status: "unresolvable", diagnostics: parsed.diagnostics });
      exitFor({ diagnostics: parsed.diagnostics });
    }
    const result = validateManifest(parsed.manifest, registry);
    const sidecar = generateSidecar(parsed.manifest, registry, result);
    output(stableStringify(sidecar));
    exitFor(result);
    break;
  }
  case "accessibility": {
    const file = args.find((arg) => !arg.startsWith("--"));
    if (!file) fail("Usage: correspondia-diagram accessibility <manifest>");
    const registry = loadRegistry();
    const parsed = parseManifestFile(file);
    const result = validateManifest(parsed.manifest, registry);
    output(result.resolved ? generateAccessibilityModel(parsed.manifest, result.resolved) : { diagnostics: result.diagnostics });
    exitFor(result);
    break;
  }
  case "enrich-svg": {
    const manifestFile = args.find((arg) => !arg.startsWith("--"));
    const svgFile = args.filter((arg) => !arg.startsWith("--"))[1];
    if (!manifestFile || !svgFile) fail("Usage: correspondia-diagram enrich-svg <manifest> <svg> --out <svg>");
    const registry = loadRegistry();
    const parsed = parseManifestFile(manifestFile);
    const result = validateManifest(parsed.manifest, registry);
    const sidecar = generateSidecar(parsed.manifest, registry, result);
    const enriched = enrichSvg(fs.readFileSync(svgFile, "utf8"), parsed.manifest, sidecar);
    output(json ? enriched : enriched.svg);
    exitFor({ diagnostics: [...result.diagnostics, ...enriched.diagnostics] });
    break;
  }
  case "explain": {
    const id = args.find((arg) => !arg.startsWith("--"));
    if (!id) fail("Usage: correspondia-diagram explain <semantic-id>");
    const registry = loadRegistry();
    const entry = registry.byId.get(id);
    if (!entry) fail(`Unknown semantic identifier: ${id}`, 1);
    output(json ? entry : `${entry.id}\n${entry.displayName}\n${entry.description}`);
    break;
  }
  case "relationship-types": {
    const id = args.find((arg) => !arg.startsWith("--"));
    if (!id) fail("Usage: correspondia-diagram relationship-types <relationship-id>");
    const registry = loadRegistry();
    const entry = registry.byId.get(id);
    if (!entry || entry.semanticKind !== "relationship") fail(`Unknown relationship identifier: ${id}`, 1);
    output(entry.relationshipConstraints);
    break;
  }
  case "check-stale": {
    const file = args.find((arg) => !arg.startsWith("--"));
    if (!file) fail("Usage: correspondia-diagram check-stale <manifest>");
    const registry = loadRegistry();
    const parsed = parseManifestFile(file);
    const result = validateManifest(parsed.manifest, registry);
    const expected = `${stableStringify(generateSidecar(parsed.manifest, registry, result))}\n`;
    const sidecarPath = parsed.manifest.outputs.semanticSidecar;
    const current = fs.existsSync(sidecarPath) ? fs.readFileSync(sidecarPath, "utf8") : "";
    const diagnostics = current === expected ? [] : [{
      code: "DSM-GEN-001",
      severity: "error",
      category: "generation",
      message: "Generated sidecar is stale or missing.",
      sourcePath: sidecarPath,
      location: null,
      elementId: null,
      semanticId: null,
      expected: "current deterministic sidecar",
      actual: current ? "different content" : "missing file",
      remediation: "Regenerate the semantic sidecar.",
      documentation: "packages/diagram-semantics-runtime/docs/ci-integration-guide.md"
    }];
    output(json ? { diagnostics } : formatDiagnostics(diagnostics));
    exitFor({ diagnostics });
    break;
  }
  default:
    fail(`Unknown command. Supported commands: version, validate, validate-all, resolve, generate-sidecar, accessibility, enrich-svg, explain, relationship-types, check-stale.`);
}
