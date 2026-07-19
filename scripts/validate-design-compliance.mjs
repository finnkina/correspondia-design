#!/usr/bin/env node
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  activeRepositories,
  complianceVersion,
  exceptionRegistry,
  repositoryProfiles,
} from "../packages/compliance/src/design-compliance-registry.js";
import {
  loadBaseline,
  scanEcosystem,
  scanRepository,
  summarizeEvidence,
  validateExceptions,
  validateProfiles,
  validateRuleRegistry,
  writeGeneratedArtifacts,
} from "../packages/compliance/src/index.js";

const args = process.argv.slice(2);
const command = args[0] && !args[0].startsWith("--") ? args[0] : "scan-ecosystem";

function arg(name, fallback = null) {
  const flag = `--${name}`;
  const index = args.indexOf(flag);
  if (index === -1) return fallback;
  return args[index + 1] ?? fallback;
}

function has(name) {
  return args.includes(`--${name}`);
}

function repositoryFromPath(repositoryPath, profileId) {
  const name = path.basename(repositoryPath).toLowerCase();
  const normalized = name === "correspondia-design" ? "correspondia-design" : name;
  const profile = repositoryProfiles.find((candidate) => candidate.id === profileId);
  return {
    id: `repo.${normalized}`,
    name: normalized,
    role: profile?.repositoryRole ?? profileId,
    url: "",
    localPath: path.resolve(repositoryPath),
    responsibilities: [],
    adoption: {},
    maturity: "ci-scan",
    percentComplete: 0,
    exceptions: [],
  };
}

async function main() {
  const validationErrors = [
    ...validateRuleRegistry(),
    ...validateProfiles(),
    ...validateExceptions(),
  ];
  if (validationErrors.length) {
    console.error(validationErrors.map((error) => `design-compliance: ${error}`).join("\n"));
    process.exit(1);
  }

  if (command === "explain") {
    const ruleId = args[1];
    const { complianceRules } = await import("../packages/compliance/src/design-compliance-registry.js");
    const rule = complianceRules.find((candidate) => candidate.id === ruleId);
    if (!rule) {
      console.error(`design-compliance: unknown rule ${ruleId}`);
      process.exit(1);
    }
    console.log(JSON.stringify(rule, null, 2));
    return;
  }

  let evidenceItems = [];
  if (command === "scan-repository" || command === "scan") {
    const repositoryPath = arg("repository", process.cwd());
    const profileId = arg("profile", null);
    if (!profileId) {
      console.error("design-compliance: --profile is required for scan-repository");
      process.exit(1);
    }
    const repository = repositoryFromPath(repositoryPath, profileId);
    const baselineFile = arg("baseline", path.resolve("packages/compliance/generated/design-compliance-baseline.json"));
    const baseline = await loadBaseline(baselineFile);
    evidenceItems = [await scanRepository(repository, { profile: profileId, baseline })];
  } else {
    const defaultBaseline = path.resolve("packages/compliance/generated/design-compliance-baseline.json");
    const baselineFile = arg("baseline", has("write") ? null : defaultBaseline);
    evidenceItems = await scanEcosystem({ baselineFile });
  }

  const baseline = {
    schema: "https://correspondia.design/schemas/design-compliance-baseline.schema.json",
    version: complianceVersion,
    created: "2026-07-19",
    status: "reviewed-post-adoption-baseline",
    repositories: evidenceItems.map((item) => ({
      repository: item.repository,
      profile: item.profile,
      findings: item.findings.map((finding) => ({
        repository: finding.repository,
        ruleId: finding.ruleId,
        file: finding.file,
        message: finding.message,
        severity: finding.severity,
        classification: finding.classification === "new-drift" ? "baseline-debt" : finding.classification,
        exceptionId: finding.exceptionId,
      })),
    })),
  };

  if (has("write")) {
    const outDir = path.resolve(arg("out", "packages/compliance/generated"));
    await mkdir(outDir, { recursive: true });
    await writeGeneratedArtifacts({ outDir, evidenceItems, baseline });
    for (const repository of activeRepositories) {
      const profile = repositoryProfiles.find((candidate) => candidate.appliesTo.includes(repository.name));
      if (!profile) continue;
      const manifest = {
        schema: "https://correspondia.design/schemas/design-compliance-manifest.schema.json",
        repository: repository.name,
        profile: profile.id,
        complianceVersion,
        ruleRegistryVersion: "design-compliance-rules-v0.1.0",
        enforcement: {
          pullRequest: "block-new-major-and-critical",
          scheduledScan: profile.fullScanSchedule,
          baselineComparison: "enabled",
          exceptionExpiry: "enabled",
        },
        evidencePath: "design-compliance-evidence.json",
        owner: profile.repositoryRole,
        status: "active",
      };
      await writeFile(path.join(repository.localPath, "design-compliance.json"), `${JSON.stringify(manifest, null, 2)}\n`).catch(() => {});
    }
  }

  const summary = summarizeEvidence(evidenceItems);
  const blocking = evidenceItems.flatMap((item) => item.findings.filter((finding) => finding.blocksPullRequest));
  const output = {
    version: complianceVersion,
    command,
    repositories: summary,
    blockingFindingCount: blocking.length,
  };
  if (has("json")) console.log(JSON.stringify(output, null, 2));
  else console.log(`design-compliance: scanned ${summary.length} repositories; blocking findings ${blocking.length}`);

  if (blocking.length && !has("write")) process.exit(1);
}

await main();
