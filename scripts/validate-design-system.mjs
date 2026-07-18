import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const failures = [];

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(root, relativePath), "utf8"));
}

function assert(condition, message) {
  if (!condition) failures.push(message);
}

function exists(relativePath) {
  return fs.existsSync(path.join(root, relativePath));
}

function flatten(obj, prefix = "") {
  const entries = [];
  for (const [key, value] of Object.entries(obj)) {
    const next = prefix ? `${prefix}.${key}` : key;
    if (value && typeof value === "object" && "value" in value) {
      entries.push([next, value.value]);
    } else if (value && typeof value === "object" && !Array.isArray(value)) {
      entries.push(...flatten(value, next));
    }
  }
  return entries;
}

function hexToRgb(hex) {
  const normalized = hex.replace("#", "");
  return {
    r: Number.parseInt(normalized.slice(0, 2), 16) / 255,
    g: Number.parseInt(normalized.slice(2, 4), 16) / 255,
    b: Number.parseInt(normalized.slice(4, 6), 16) / 255
  };
}

function linear(channel) {
  return channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}

function luminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
}

function contrast(a, b) {
  const l1 = luminance(a);
  const l2 = luminance(b);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const requiredFiles = [
  "packages/tokens/tokens.json",
  "packages/tokens/token-registry.md",
  "packages/css/correspondia.css",
  "packages/tailwind/preset.cjs",
  "packages/typescript/src/index.ts",
  "packages/themes/light.json",
  "packages/themes/dark.json",
  "packages/themes/print.json",
  "packages/typography/typography.json",
  "packages/spacing/spacing.json",
  "packages/icons/icon-sizing.json",
  "packages/documentation/architecture.md",
  "packages/documentation/token-philosophy.md",
  "packages/documentation/semantic-naming.md",
  "packages/documentation/migration-guide.md",
  "packages/documentation/extension-guidance.md",
  "packages/documentation/versioning.md",
  "packages/documentation/governance.md",
  "packages/documentation/accessibility.md",
  "packages/documentation/token-reference.md",
  "packages/examples/website.md",
  "packages/examples/dashboard.md",
  "packages/examples/documentation-site.md",
  "packages/examples/blog.md",
  "packages/examples/executive-report.md",
  "packages/examples/research-paper.md",
  "packages/examples/presentation.md",
  "packages/examples/pdf.md",
  "reports/completion-report.md"
];

for (const file of requiredFiles) {
  assert(exists(file), `Missing required file: ${file}`);
}

const tokens = readJson("packages/tokens/tokens.json");
const flat = flatten(tokens);
const tokenNames = flat.map(([name]) => name);
assert(new Set(tokenNames).size === tokenNames.length, "Duplicate token paths found.");

const bannedRawNamePattern = /(blue|green|amber|red|orange|purple|gray|grey|slate|stone|zinc|neutral|black|white)\d*$/i;
for (const name of Object.keys(tokens.color)) {
  assert(!bannedRawNamePattern.test(name), `Color token is raw visual name instead of semantic: ${name}`);
}

const requiredColorTokens = [
  "background",
  "surface",
  "surfaceElevated",
  "textPrimary",
  "textSecondary",
  "textMuted",
  "border",
  "divider",
  "primaryAction",
  "secondaryAction",
  "focus",
  "success",
  "warning",
  "error",
  "information",
  "correspondence",
  "evidence",
  "learning",
  "memory",
  "governance",
  "drift"
];

for (const token of requiredColorTokens) {
  assert(Boolean(tokens.color[token]), `Missing required color token: ${token}`);
}

const light = readJson("packages/themes/light.json");
const dark = readJson("packages/themes/dark.json");
const print = readJson("packages/themes/print.json");
for (const token of requiredColorTokens) {
  assert(Boolean(light.color[token]), `Light theme missing ${token}`);
  assert(Boolean(dark.color[token]), `Dark theme missing ${token}`);
  assert(Boolean(print.color[token]), `Print theme missing ${token}`);
}

const contrastPairs = [
  ["light text on background", light.color.textPrimary, light.color.background, 4.5],
  ["light text on surface", light.color.textPrimary, light.color.surface, 4.5],
  ["light secondary text on background", light.color.textSecondary, light.color.background, 4.5],
  ["dark text on background", dark.color.textPrimary, dark.color.background, 4.5],
  ["dark text on surface", dark.color.textPrimary, dark.color.surface, 4.5],
  ["print text on background", print.color.textPrimary, print.color.background, 7]
];

for (const [label, foreground, background, minimum] of contrastPairs) {
  const ratio = contrast(foreground, background);
  assert(ratio >= minimum, `${label} contrast ${ratio.toFixed(2)} below ${minimum}`);
}

const css = fs.readFileSync(path.join(root, "packages/css/correspondia.css"), "utf8");
for (const token of requiredColorTokens) {
  const cssName = token.replace(/[A-Z]/g, (match) => `-${match.toLowerCase()}`);
  assert(css.includes(`--cds-color-${cssName}`), `CSS missing variable for ${token}`);
}
assert(css.includes("@media (prefers-reduced-motion: reduce)"), "CSS missing reduced-motion support.");
assert(css.includes("@media print"), "CSS missing print projection.");
assert(css.includes("[data-theme=\"dark\"]"), "CSS missing dark theme selector.");

const ts = fs.readFileSync(path.join(root, "packages/typescript/src/index.ts"), "utf8");
assert(ts.includes("export const tokens"), "TypeScript export missing tokens.");
assert(ts.includes("export const darkTheme"), "TypeScript export missing darkTheme.");

const tailwind = fs.readFileSync(path.join(root, "packages/tailwind/preset.cjs"), "utf8");
assert(tailwind.includes("cds"), "Tailwind preset missing cds namespace.");
assert(tailwind.includes("data-theme=\"dark\""), "Tailwind preset missing dark theme support.");

const typography = readJson("packages/typography/typography.json");
assert(typography.multilingual.requireLatinExtended === true, "Typography multilingual support not declared.");
assert(typography.styles.executiveReport, "Executive report typography missing.");
assert(typography.styles.publication, "Publication typography missing.");

if (failures.length) {
  console.error("Design system validation failed:");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Design system validation passed.");
console.log(`Validated ${flat.length} token entries and ${requiredFiles.length} required files.`);

