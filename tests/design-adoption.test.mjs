import assert from "node:assert/strict";
import test from "node:test";
import {
  activeRepositories,
  canonicalDesignPackageVersion,
  migrationBacklog,
} from "../packages/adoption/src/index.js";

test("all active Correspondia repositories are represented", () => {
  assert.deepEqual(
    activeRepositories.map((repository) => repository.name).sort(),
    [
      "correspondia-blog",
      "correspondia-canon",
      "correspondia-design",
      "correspondia-docs",
      "correspondia-organization",
      "correspondia-product",
      "correspondia-www",
    ],
  );
});

test("every active repository has an adoption decision", () => {
  for (const repository of activeRepositories) {
    assert.equal(repository.percentComplete > 0, true, repository.name);
    assert.ok(repository.adoption.tokens, repository.name);
    assert.ok(repository.adoption.accessibility, repository.name);
  }
});

test("runtime consumers are migrated or carry explicit exceptions", () => {
  for (const repository of activeRepositories.filter((repo) => repo.role === "Product" || repo.role === "Public website")) {
    assert.match(repository.adoption.tokens, /adopted/);
    assert.ok(repository.exceptions.length > 0);
  }
});

test("adoption registry targets the current formal-artifact release", () => {
  assert.equal(canonicalDesignPackageVersion, "design-formal-artifacts-v0.1.0");
  assert.ok(migrationBacklog.length >= 6);
});

