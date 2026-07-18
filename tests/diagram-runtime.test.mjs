import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { test } from "node:test";
import {
  findDefaultRegistryPath,
  formatDiagnostics,
  loadRegistryFromPath,
  parseManifestFile,
  readManifestAndValidate,
  runtimeVersion,
  validateManifest
} from "../packages/diagram-semantics-runtime/src/index.js";

const registry = loadRegistryFromPath(process.env.CORRESPONDIA_DIAGRAM_REGISTRY || findDefaultRegistryPath(process.cwd()));

test("runtime version is exposed", () => {
  assert.equal(runtimeVersion, "0.1.0");
});

test("valid reference manifest conforms", () => {
  const result = readManifestAndValidate("packages/diagram-semantics-runtime/fixtures/valid/cognitive-loop.diagram.json", registry);
  assert.equal(result.status, "conformant", formatDiagnostics(result.diagnostics));
});

test("unknown semantic fixture fails with stable diagnostic", () => {
  const result = readManifestAndValidate("packages/diagram-semantics-runtime/fixtures/invalid/unknown-semantic.diagram.json", registry);
  assert.notEqual(result.status, "conformant");
  assert.ok(result.diagnostics.some((item) => item.code === "DSM-SEM-001"));
});

test("invalid relationship endpoint fixture fails with stable diagnostic", () => {
  const result = readManifestAndValidate("packages/diagram-semantics-runtime/fixtures/invalid/invalid-relationship-endpoint.diagram.json", registry);
  assert.notEqual(result.status, "conformant");
  assert.ok(result.diagnostics.some((item) => item.code === "DSM-REL-005"));
});

test("raw visual styling is rejected structurally", () => {
  const parsed = parseManifestFile("packages/diagram-semantics-runtime/fixtures/valid/cognitive-loop.diagram.json");
  parsed.manifest.outputs.printFallback = "Use #ffffff as a raw color.";
  const result = validateManifest(parsed.manifest, registry);
  assert.ok(result.diagnostics.some((item) => item.code === "DSM-BIND-001"));
});

test("CLI returns success for conformant manifest", () => {
  const cli = spawnSync(process.execPath, ["packages/diagram-semantics-runtime/bin/correspondia-diagram.mjs", "validate", "packages/diagram-semantics-runtime/fixtures/valid/cognitive-loop.diagram.json"], { encoding: "utf8" });
  assert.equal(cli.status, 0, cli.stderr || cli.stdout);
});

test("CLI returns failure for invalid manifest", () => {
  const cli = spawnSync(process.execPath, ["packages/diagram-semantics-runtime/bin/correspondia-diagram.mjs", "validate", "packages/diagram-semantics-runtime/fixtures/invalid/unknown-semantic.diagram.json", "--json"], { encoding: "utf8" });
  assert.equal(cli.status, 1);
  assert.match(cli.stdout, /DSM-SEM-001/);
});

test("generated sidecar is present after validation generation", () => {
  assert.ok(fs.existsSync("packages/diagram-semantics-runtime/reference/generated/cognitive-loop.sidecar.json"));
});
