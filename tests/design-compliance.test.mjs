import assert from "node:assert/strict";
import { mkdtemp, writeFile, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import {
  applyBaselineAndExceptions,
  createFinding,
  scanRepository,
  validateExceptions,
  validateProfiles,
  validateRuleRegistry,
} from "../packages/compliance/src/index.js";
import { exceptionRegistry } from "../packages/compliance/src/design-compliance-registry.js";

test("rule registry validates", () => {
  assert.deepEqual(validateRuleRegistry(), []);
});

test("profiles validate", () => {
  assert.deepEqual(validateProfiles(), []);
});

test("exceptions validate and are not expired", () => {
  assert.deepEqual(validateExceptions(), []);
});

test("baseline debt does not block pull requests", () => {
  const finding = createFinding({
    ruleId: "design.rule.token.raw-color",
    repository: "correspondia-product",
    file: "src/app/styles.css",
    message: "raw color",
  });
  const [classified] = applyBaselineAndExceptions([finding], [{ repository: "correspondia-product", ruleId: "design.rule.token.raw-color", file: "src/app/styles.css", message: "raw color" }], []);
  assert.equal(classified.classification, "baseline-debt");
  assert.equal(classified.blocksPullRequest, false);
});

test("approved exception classifies matching finding", () => {
  const finding = createFinding({
    ruleId: "design.rule.token.raw-color",
    repository: "correspondia-product",
    file: "src/app/styles.css",
    message: "Product legacy CSS",
  });
  const [classified] = applyBaselineAndExceptions([finding], [], exceptionRegistry);
  assert.equal(classified.classification, "approved-exception");
  assert.equal(classified.exceptionId, "design.exception.product.legacy-css");
});

test("scanner detects operational token and accessibility drift", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "design-compliance-"));
  await mkdir(path.join(root, "src"), { recursive: true });
  await writeFile(path.join(root, "package.json"), JSON.stringify({ dependencies: { "@correspondia/design-system": "github:finnkina/correspondia-design#design-formal-artifacts-v0.1.0" } }));
  await writeFile(path.join(root, "src", "bad.css"), ".x { color: #123456; --cds-color-background: red; }");
  await writeFile(path.join(root, "src", "Bad.tsx"), "export function Bad(){ return <button><svg /></button>; }");
  const evidence = await scanRepository({
    id: "repo.fixture",
    name: "fixture-product",
    role: "Product",
    localPath: root,
  }, { profile: "product" });
  assert.ok(evidence.findings.some((finding) => finding.ruleId === "design.rule.token.raw-color"));
  assert.ok(evidence.findings.some((finding) => finding.ruleId === "design.rule.token.local-redefinition"));
  assert.ok(evidence.findings.some((finding) => finding.ruleId === "design.rule.a11y.missing-accessible-name"));
  assert.ok(evidence.blockingFindingCount >= 2);
});
