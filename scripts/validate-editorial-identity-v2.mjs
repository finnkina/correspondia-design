import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const packageRoot = path.join(root, "packages/editorial-identity-v2");
const requiredFiles = [
  "README.md",
  "DESIGN-0007-design-thesis.md",
  "DESIGN-0007-reference-abstraction.md",
  "DESIGN-0007-typography-system.md",
  "DESIGN-0007-color-system.md",
  "DESIGN-0007-spacing-layout-system.md",
  "DESIGN-0007-component-language.md",
  "DESIGN-0007-operating-loop-visual-system.md",
  "DESIGN-0007-responsive-design-spec.md",
  "DESIGN-0007-public-product-boundary.md",
  "DESIGN-0007-research-publication-patterns.md",
  "DESIGN-0007-accessibility-spec.md",
  "DESIGN-0007-performance-font-strategy.md",
  "DESIGN-0007-token-migration-map.md",
  "DESIGN-0007-component-migration-map.md",
  "DESIGN-0007-design-system-v2-spec.md",
  "DESIGN-0007-WEB-0011-handoff.md",
  "DESIGN-0007-WEB-0011-impact-matrix.md",
  "DESIGN-0007-validation-record.md",
  "tokens/editorial-v2.tokens.json",
  "styles/editorial-v2.css",
  "src/index.js",
  "proof/index.html"
];

for (const file of requiredFiles) {
  const contents = await readFile(path.join(packageRoot, file), "utf8");
  assert.ok(contents.trim().length > 0, `${file} must not be empty`);
}

const tokens = JSON.parse(await readFile(path.join(packageRoot, "tokens/editorial-v2.tokens.json"), "utf8"));
assert.equal(tokens.version, "2.0.0-design-candidate.1");
assert.equal(tokens.status, "design-candidate");
assert.equal(tokens.typography.familyEditorial.value.split(",")[0], "Source Serif 4");
assert.equal(tokens.typography.familyInterface.value.split(",")[0], "Inter");
assert.equal(tokens.typography.heroDisplay.letterSpacing, "0");

const stages = ["Intent", "Knowledge", "Authority", "Decision", "Execution", "Evidence", "Learning"];
const proof = await readFile(path.join(packageRoot, "proof/index.html"), "utf8");
for (const stage of stages) assert.match(proof, new RegExp(`<span>${stage}</span>`));
assert.match(proof, /<ol class="cds-v2-loop"/);
assert.match(proof, /aria-label="Correspondia operating loop"/);

const css = await readFile(path.join(packageRoot, "styles/editorial-v2.css"), "utf8");
assert.match(css, /@media \(max-width: 63\.99rem\)/);
assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
assert.match(css, /:focus-visible/);
assert.doesNotMatch(css, /letter-spacing:\s*-/, "Negative letter spacing is prohibited");
assert.doesNotMatch(css, /linear-gradient|radial-gradient/, "Decorative gradients are not part of v2");

function luminance(hex) {
  const channels = hex.slice(1).match(/.{2}/g).map((value) => Number.parseInt(value, 16) / 255)
    .map((value) => value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(a, b) {
  const [bright, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (bright + 0.05) / (dark + 0.05);
}

const color = Object.fromEntries(Object.entries(tokens.color).map(([key, value]) => [key, value.value]));
const requiredPairs = [
  ["textPrimary", "canvas"],
  ["textSecondary", "canvas"],
  ["textMuted", "canvas"],
  ["accentPrimary", "canvas"],
  ["inverseText", "inverseBackground"]
];
for (const [foreground, background] of requiredPairs) {
  assert.ok(contrast(color[foreground], color[background]) >= 4.5, `${foreground} on ${background} must meet 4.5:1`);
}
assert.ok(contrast("#FFFFFF", color.accentPrimary) >= 4.5, "White on accentPrimary must meet 4.5:1");

console.log(`DESIGN-0007 editorial identity v2 validated: ${requiredFiles.length} artifacts, ${requiredPairs.length + 1} contrast pairs.`);
