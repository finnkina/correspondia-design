#!/usr/bin/env node
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { writeGeneratedArtifacts, validateGovernance } from "../packages/governance/src/index.js";

const writeMode = process.argv.includes("--write");
const outDir = path.resolve("packages/governance/generated");
const errors = validateGovernance();

if (errors.length) {
  console.error(errors.map((error) => `design-governance: ${error}`).join("\n"));
  process.exit(1);
}

if (writeMode) {
  await mkdir(outDir, { recursive: true });
  await writeGeneratedArtifacts(outDir);
}

console.log("design-governance: governance registries validated");
