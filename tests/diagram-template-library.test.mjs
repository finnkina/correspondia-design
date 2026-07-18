import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { test } from "node:test";
import { referenceDiagrams, templates } from "../packages/diagram-template-library/src/catalog.js";

test("template families and references are populated", () => {
  assert.equal(templates.length, 26);
  assert.equal(referenceDiagrams.length, 18);
});

test("template library validator passes", () => {
  const result = spawnSync(process.execPath, ["scripts/validate-diagram-template-library.mjs"], { encoding: "utf8" });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  assert.match(result.stdout, /Diagram template library validation passed/);
});

test("generated registry is available and stable enough for consumers", () => {
  const registry = JSON.parse(fs.readFileSync("packages/diagram-template-library/generated/template-registry.json", "utf8"));
  assert.equal(registry.templates.length, 26);
  assert.ok(registry.templates.some((item) => item.id === "diagram.template.loop.cognitive-correspondence"));
  assert.equal(registry.referenceDiagrams.length, 18);
});

test("invalid fixture remains non-conforming by design", () => {
  const invalid = JSON.parse(fs.readFileSync("packages/diagram-template-library/fixtures/invalid/invalid-template.json", "utf8"));
  assert.equal(invalid.requiredSlots[0].semanticId, "diagram.semantic.node.not-real");
});
