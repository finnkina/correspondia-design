import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  certificationRecords,
  certificationTargets,
  governanceRoles,
} from "../packages/governance/src/design-governance-registry.js";
import { certificationDashboardRows, validateGovernance } from "../packages/governance/src/index.js";

test("governance registries validate", () => {
  assert.deepEqual(validateGovernance(), []);
});

test("every certification target has a decision", () => {
  const decided = new Set(certificationRecords.map((record) => record.targetId));
  for (const target of certificationTargets) assert.ok(decided.has(target.id), `${target.id} is missing certification decision`);
});

test("roles have explicit accountability and backups", () => {
  for (const role of governanceRoles) {
    assert.ok(role.assignedTo);
    assert.ok(role.backup);
    assert.ok(role.escalationRoute);
  }
});

test("dashboard exposes deferred and provisional decisions", () => {
  const rows = certificationDashboardRows();
  assert.ok(rows.some((row) => row.decision === "provisionally-certified"));
  assert.ok(rows.some((row) => row.decision === "certification-deferred"));
});

test("generated certification registry is deterministic and complete", async () => {
  const text = await readFile("packages/governance/generated/design-certification-registry.json", "utf8");
  const registry = JSON.parse(text);
  assert.equal(registry.records.length, certificationRecords.length);
  assert.ok(text.includes("cert.repository.product.2026-07-19"));
});
