import test from "node:test";
import assert from "node:assert/strict";
import { editorialIdentityV2, operatingLoopStages, renderOperatingLoop, renderPublicationReference } from "../packages/editorial-identity-v2/src/index.js";

test("editorial identity exports the canonical version and families", () => {
  assert.equal(editorialIdentityV2.version, "2.0.0-design-candidate.1");
  assert.equal(editorialIdentityV2.families.editorial, "Source Serif 4");
  assert.equal(editorialIdentityV2.families.interface, "Inter");
});

test("operating loop preserves all stages in canonical order", () => {
  assert.deepEqual(operatingLoopStages, ["Intent", "Knowledge", "Authority", "Decision", "Execution", "Evidence", "Learning"]);
  const html = renderOperatingLoop();
  let previous = -1;
  for (const stage of operatingLoopStages) {
    const index = html.indexOf(stage);
    assert.ok(index > previous, `${stage} must follow its predecessor`);
    previous = index;
  }
  assert.match(html, /<ol class="cds-v2-loop"/);
});

test("publication reference escapes supplied content", () => {
  const html = renderPublicationReference({ type: "Research", title: "A < B", abstract: "Evidence & context", href: "/research", action: "Read" });
  assert.match(html, /A &lt; B/);
  assert.match(html, /Evidence &amp; context/);
  assert.doesNotMatch(html, /A < B/);
});
