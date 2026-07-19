import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";
import { createAssetReference, getIcon, getIllustration, getMetaphor, icons, illustrations, metaphors } from "../packages/visual-assets/src/index.js";

test("visual metaphor registry includes explicit active and restricted decisions", () => {
  assert.ok(metaphors.some((item) => item.id === "visual.metaphor.thread" && item.lifecycle === "active"));
  assert.ok(metaphors.some((item) => item.id === "visual.metaphor.layer" && item.lifecycle === "restricted"));
});

test("core icon sets include action, status, entity, and participant symbols", () => {
  assert.ok(icons.filter((item) => item.category === "action").length >= 28);
  assert.ok(icons.filter((item) => item.category === "status").length >= 14);
  assert.ok(icons.some((item) => item.id === "icon.entity.organization"));
  assert.ok(icons.some((item) => item.id === "icon.entity.ai-participant"));
  assert.ok(icons.some((item) => item.id === "icon.participant.authority"));
});

test("initial illustration set includes required families", () => {
  assert.ok(illustrations.some((item) => item.id === "illustration.foundation.organizational-correspondence"));
  assert.ok(illustrations.some((item) => item.family === "editorial"));
  assert.ok(illustrations.some((item) => item.family === "executive-presentation"));
  assert.ok(illustrations.every((item) => item.accessibilityText.length > 20));
});

test("asset helpers resolve references", () => {
  assert.equal(getIcon("icon.status.drift").category, "status");
  assert.equal(getMetaphor("visual.metaphor.archive").lifecycle, "active");
  assert.equal(getIllustration("illustration.product.connect-repository").family, "product-explanation");
  assert.equal(createAssetReference("icon.action.add").type, "icon");
});

test("visual asset validator passes", () => {
  const output = execFileSync(process.execPath, ["scripts/validate-visual-assets.mjs"], { encoding: "utf8" });
  assert.match(output, /Visual asset validation passed/);
});
