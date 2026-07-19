import assert from "node:assert/strict";
import test from "node:test";
import {
  artifactClasses,
  formalArtifactVersion,
  outputProfiles,
  pageTypes,
  referenceArtifacts,
  rendererAdapters,
  slideTypes,
  templates,
} from "../packages/formal-artifacts/src/index.js";

test("formal artifact package exposes an initial release", () => {
  assert.equal(formalArtifactVersion, "0.1.0");
  assert.ok(templates.length >= 30);
  assert.ok(referenceArtifacts.length >= 12);
});

test("minimum viable template families are present", () => {
  const ids = new Set(templates.map((template) => template.id));
  [
    "template.report.executive",
    "template.report.assessment",
    "template.document.strategy-memorandum",
    "template.document.architecture-decision",
    "template.publication.internal-research-manuscript",
    "template.publication.summary",
    "template.presentation.executive-pitch",
    "template.presentation.operating-review",
    "template.presentation.research",
    "template.generated.correspondence-assessment",
    "template.generated.evidence-finding-report",
    "template.generated.recommendation-summary",
  ].forEach((id) => assert.ok(ids.has(id), `${id} missing`));
});

test("templates reference known artifact classes, layout types, and output profiles", () => {
  const artifactIds = new Set(artifactClasses.map((item) => item.id));
  const layoutIds = new Set([...pageTypes, ...slideTypes].map((item) => item.id));
  const profileIds = new Set(outputProfiles.map((item) => item.id));

  for (const template of templates) {
    assert.ok(artifactIds.has(template.artifactType), template.id);
    assert.ok(template.pageOrSlideTypes.every((id) => layoutIds.has(id)), template.id);
    assert.ok(template.outputProfiles.every((id) => profileIds.has(id)), template.id);
  }
});

test("renderer contracts preserve source and output boundaries", () => {
  const ids = new Set(rendererAdapters.map((adapter) => adapter.id));
  assert.ok(ids.has("renderer.markdown-preview"));
  assert.ok(ids.has("renderer.pdf-contract"));
  assert.ok(ids.has("renderer.presentation-contract"));
  assert.ok(rendererAdapters.every((adapter) => adapter.input && adapter.output && adapter.unsupported));
});

