import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import test from "node:test";
import { components } from "../packages/components/src/component-registry.js";
import { getComponent, listComponents, renderComponent, validateComponentProps, createProofOfConsumptionSnippet } from "../packages/components/src/index.js";

test("component registry exposes stable components", () => {
  assert.ok(components.length >= 60);
  assert.ok(listComponents({ maturity: "stable" }).length >= 60);
  assert.equal(getComponent("component.action.button").exportName, "Button");
});

test("component IDs and exports are unique", () => {
  assert.equal(new Set(components.map((component) => component.id)).size, components.length);
  assert.equal(new Set(components.map((component) => component.exportName)).size, components.length);
});

test("render helper preserves traceability and semantic markup", () => {
  const html = renderComponent("component.action.button", { label: "Save" });
  assert.match(html, /data-component-id="component.action.button"/);
  assert.match(html, /<button/);
});

test("accessibility diagnostics catch invalid icon button", () => {
  const diagnostics = validateComponentProps("component.action.icon-button", {});
  assert.ok(diagnostics.some((diagnostic) => diagnostic.severity === "error"));
});

test("proof-of-consumption snippets are versioned", () => {
  const proof = createProofOfConsumptionSnippet("finnkina/correspondia-product", ["component.action.button"]);
  assert.equal(proof.package, "@correspondia/design-system/components");
  assert.equal(proof.imports[0], "Button");
});

test("component validator passes", () => {
  const output = execFileSync(process.execPath, ["scripts/validate-component-library.mjs"], { encoding: "utf8" });
  assert.match(output, /Component library validation passed/);
});

test("generated registry is available", () => {
  const registry = JSON.parse(fs.readFileSync("packages/components/generated/component-registry.json", "utf8"));
  assert.equal(registry.release.version, "0.1.0");
  assert.ok(registry.components.some((component) => component.id === "component.diagram.conformance-status"));
});
