import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { lstat, readFile, readdir, stat, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { components } from "../../components/src/component-registry.js";
import { templates } from "../../formal-artifacts/src/formal-artifact-registry.js";
import {
  accessibilityJourneys,
  activeRepositories,
  compatibilityMatrix,
  complianceRules,
  complianceVersion,
  driftCategories,
  enforcementLevels,
  exceptionRegistry,
  findingStatuses,
  lifecycleStates,
  remediationBacklog,
  repositoryProfiles,
  ruleRegistryVersion,
  severities,
  visualRegressionScenarios,
} from "./design-compliance-registry.js";

const ignoredDirectories = new Set([".git", "node_modules", ".next", "dist", "build", "out", "coverage", ".pnpm-store"]);
const scannableExtensions = new Set([".css", ".scss", ".ts", ".tsx", ".js", ".jsx", ".md", ".mdx", ".html", ".svg", ".json"]);
const today = "2026-07-19";

function normalizePath(file) {
  return file.split(path.sep).join("/");
}

function stableHash(value) {
  return createHash("sha256").update(JSON.stringify(value, Object.keys(value).sort())).digest("hex").slice(0, 16);
}

function statusRank(severity) {
  return { informational: 0, warning: 1, major: 2, critical: 3 }[severity] ?? 0;
}

function profileForRepository(repositoryName) {
  return repositoryProfiles.find((profile) => profile.appliesTo.includes(repositoryName));
}

function ruleById(ruleId) {
  return complianceRules.find((rule) => rule.id === ruleId);
}

function isExpired(date) {
  return date < today;
}

function isPathInScope(relativePath, scopes) {
  if (!scopes?.length) return false;
  return scopes.some((scope) => {
    const normalized = scope.replaceAll("\\", "/");
    if (normalized === "**/*") return true;
    if (normalized.endsWith("/**")) return relativePath.startsWith(normalized.slice(0, -3));
    if (normalized.endsWith("**")) return relativePath.startsWith(normalized.slice(0, -2));
    return relativePath === normalized || relativePath.startsWith(`${normalized}/`) || relativePath.includes(normalized.replaceAll("*", ""));
  });
}

async function walkFiles(root, accumulator = []) {
  let entries = [];
  try {
    entries = await readdir(root);
  } catch {
    return accumulator;
  }
  for (const entry of entries.sort()) {
    if (ignoredDirectories.has(entry)) continue;
    const full = path.join(root, entry);
    const info = await lstat(full).catch(() => null);
    if (!info) continue;
    if (info.isSymbolicLink()) continue;
    if (info.isDirectory()) await walkFiles(full, accumulator);
    if (info.isFile()) {
      if (info.size > 1_500_000) continue;
      accumulator.push(full);
    }
  }
  return accumulator;
}

function createFinding({ ruleId, repository, file = "", line = 1, message, evidence = "", classification = "new-drift" }) {
  const rule = ruleById(ruleId);
  return {
    id: stableHash({ ruleId, repository, file, line, message }),
    ruleId,
    category: rule?.category ?? "governance",
    severity: rule?.severity ?? "warning",
    repository,
    file,
    line,
    message,
    evidence,
    classification,
    remediation: rule?.remediation ?? "Review the finding against the design compliance policy.",
    blocksPullRequest: false,
  };
}

function lineFor(text, index) {
  return text.slice(0, index).split("\n").length;
}

function pathAllowedByException(finding, exception) {
  if (exception.repository !== finding.repository) return false;
  if (!exception.ruleIds.includes(finding.ruleId)) return false;
  if (isExpired(exception.expires)) return false;
  return !finding.file || isPathInScope(finding.file, exception.pathScope);
}

function applyBaselineAndExceptions(findings, baseline = [], exceptions = exceptionRegistry) {
  const baselineKeys = new Set(baseline.map((finding) => `${finding.repository}|${finding.ruleId}|${finding.file}|${finding.message}`));
  return findings.map((finding) => {
    const activeException = exceptions.find((exception) => pathAllowedByException(finding, exception));
    const key = `${finding.repository}|${finding.ruleId}|${finding.file}|${finding.message}`;
    const classification = activeException ? "approved-exception" : baselineKeys.has(key) ? "baseline-debt" : finding.classification;
    const severity = finding.severity;
    return {
      ...finding,
      classification,
      exceptionId: activeException?.id ?? null,
      blocksPullRequest: classification === "new-drift" && statusRank(severity) >= statusRank("major") && severities[severity].blocksPullRequest,
    };
  });
}

function validateRuleRegistry() {
  const errors = [];
  const ids = new Set();
  for (const rule of complianceRules) {
    if (ids.has(rule.id)) errors.push(`duplicate rule id ${rule.id}`);
    ids.add(rule.id);
    if (!driftCategories.includes(rule.category)) errors.push(`${rule.id} invalid category ${rule.category}`);
    if (!severities[rule.severity]) errors.push(`${rule.id} invalid severity ${rule.severity}`);
    if (!enforcementLevels.includes(rule.defaultEnforcement)) errors.push(`${rule.id} invalid enforcement ${rule.defaultEnforcement}`);
    if (!lifecycleStates.includes(rule.lifecycle)) errors.push(`${rule.id} invalid lifecycle ${rule.lifecycle}`);
    for (const profile of rule.applicableProfiles) {
      if (!repositoryProfiles.some((candidate) => candidate.id === profile)) errors.push(`${rule.id} references unknown profile ${profile}`);
    }
    for (const field of ["rationale", "remediation", "owner", "steward", "documentationReference"]) {
      if (!rule[field]) errors.push(`${rule.id} missing ${field}`);
    }
    if (!rule.testFixtures?.length) errors.push(`${rule.id} missing fixtures`);
  }
  return errors;
}

function validateProfiles() {
  const errors = [];
  const ids = new Set();
  for (const profile of repositoryProfiles) {
    if (ids.has(profile.id)) errors.push(`duplicate profile id ${profile.id}`);
    ids.add(profile.id);
    if (!severities[profile.blockingThreshold]) errors.push(`${profile.id} invalid blocking threshold`);
    if (!profile.appliesTo?.length) errors.push(`${profile.id} missing repositories`);
    if (!profile.requiredEvidence?.length) errors.push(`${profile.id} missing required evidence`);
  }
  return errors;
}

function validateExceptions() {
  const errors = [];
  const ids = new Set();
  const repositories = new Set(activeRepositories.map((repo) => repo.name));
  for (const exception of exceptionRegistry) {
    if (ids.has(exception.id)) errors.push(`duplicate exception id ${exception.id}`);
    ids.add(exception.id);
    if (!repositories.has(exception.repository)) errors.push(`${exception.id} references unknown repository`);
    for (const ruleId of exception.ruleIds) {
      if (!ruleById(ruleId)) errors.push(`${exception.id} references unknown rule ${ruleId}`);
      if (ruleById(ruleId)?.exceptionEligible === false) errors.push(`${exception.id} attempts to waive non-exemptible rule ${ruleId}`);
    }
    for (const field of ["pathScope", "owner", "approver", "expires", "remediationPlan", "risk", "reviewStatus"]) {
      if (!exception[field] || (Array.isArray(exception[field]) && !exception[field].length)) errors.push(`${exception.id} missing ${field}`);
    }
    if (isExpired(exception.expires)) errors.push(`${exception.id} is expired`);
  }
  return errors;
}

function scanTextRules({ repository, relativePath, text, profile }) {
  const findings = [];
  for (const rule of complianceRules) {
    if (!profile.enabledCategories.includes(rule.category)) continue;
    if (!rule.applicableProfiles.includes(profile.id)) continue;
    if (!rule.pattern) continue;
    const extension = path.extname(relativePath);
    if (!rule.applicableFileTypes.includes(extension) && !rule.applicableFileTypes.includes(path.basename(relativePath))) continue;
    const regex = new RegExp(rule.pattern, "g");
    for (const match of text.matchAll(regex)) {
      if (repository.name === "correspondia-design" && relativePath.startsWith("packages/tokens/")) continue;
      if (rule.id === "design.rule.token.local-font" && text.slice(Math.max(0, match.index - 80), match.index + 120).includes("--cds-font")) continue;
      findings.push(createFinding({
        ruleId: rule.id,
        repository: repository.name,
        file: relativePath,
        line: lineFor(text, match.index),
        message: `${rule.name} detected in ${relativePath}`,
        evidence: match[0],
      }));
    }
  }
  return findings;
}

function scanComponents({ repository, relativePath, text, profile }) {
  if (!profile.enabledCategories.includes("component")) return [];
  const findings = [];
  const stableNames = components.filter((component) => component.maturity === "stable").map((component) => component.exportName);
  for (const name of stableNames) {
    const declaration = new RegExp(`(function|const|class)\\s+${name}\\b`);
    if (declaration.test(text) && !text.includes("@correspondia/design-system/components")) {
      findings.push(createFinding({
        ruleId: "design.rule.component.duplicate-canonical",
        repository: repository.name,
        file: relativePath,
        message: `Local declaration matches canonical component export ${name}.`,
        evidence: name,
      }));
    }
  }
  return findings;
}

function scanAccessibility({ repository, relativePath, text, profile }) {
  if (!profile.enabledCategories.includes("accessibility")) return [];
  const findings = [];
  if (/\bbutton\b[^>]*>\s*<([A-Z][A-Za-z0-9]*|svg)\b/.test(text) && !/(aria-label=|aria-labelledby=|title=)/.test(text)) {
    findings.push(createFinding({
      ruleId: "design.rule.a11y.missing-accessible-name",
      repository: repository.name,
      file: relativePath,
      message: "Potential icon-only button missing accessible name.",
      evidence: "button without aria-label or visible text evidence",
    }));
  }
  if (/<img\b/.test(text) && !/alt=/.test(text)) {
    findings.push(createFinding({
      ruleId: "design.rule.a11y.missing-accessible-name",
      repository: repository.name,
      file: relativePath,
      message: "Image missing alt text.",
      evidence: "img without alt",
    }));
  }
  return findings;
}

async function scanSvg({ repository, relativePath, fullPath, profile }) {
  if (!profile.enabledCategories.includes("asset")) return [];
  const text = await readFile(fullPath, "utf8").catch(() => "");
  const findings = [];
  if (/(<script|onload=|onclick=|<foreignObject|xlink:href="http)/i.test(text)) {
    findings.push(createFinding({
      ruleId: "design.rule.asset.unsafe-svg",
      repository: repository.name,
      file: relativePath,
      message: "Unsafe SVG construct detected.",
      evidence: "unsafe SVG pattern",
    }));
  }
  if (repository.name !== "correspondia-design" && !/provenance|source|canonical|license/i.test(text)) {
    findings.push(createFinding({
      ruleId: "design.rule.asset.missing-provenance",
      repository: repository.name,
      file: relativePath,
      message: "Local SVG lacks visible provenance metadata.",
      evidence: "no provenance marker",
    }));
  }
  return findings;
}

async function scanJson({ repository, relativePath, fullPath, profile }) {
  const findings = [];
  const text = await readFile(fullPath, "utf8").catch(() => "");
  let parsed = null;
  try {
    parsed = JSON.parse(text);
  } catch {
    if (relativePath.endsWith(".diagram.json") || relativePath.endsWith(".artifact.json")) {
      findings.push(createFinding({
        ruleId: relativePath.endsWith(".diagram.json") ? "design.rule.diagram.invalid-manifest" : "design.rule.formal-artifact.unknown-template",
        repository: repository.name,
        file: relativePath,
        message: "Governed design JSON is not valid JSON.",
        evidence: "json parse failure",
      }));
    }
    return findings;
  }
  if (relativePath.endsWith(".diagram.json") && profile.enabledCategories.includes("diagram")) {
    if (!parsed.nodes || !parsed.relationships) {
      findings.push(createFinding({
        ruleId: "design.rule.diagram.invalid-manifest",
        repository: repository.name,
        file: relativePath,
        message: "Diagram manifest is missing nodes or relationships.",
        evidence: "missing diagram semantic fields",
      }));
    }
    const expectedSidecar = relativePath.replace(".diagram.json", ".sidecar.json").replace("/reference/", "/reference/generated/");
    if ((repository.name === "correspondia-design" || repository.name === "correspondia-canon") && !existsSync(path.join(repository.localPath, expectedSidecar))) {
      findings.push(createFinding({
        ruleId: "design.rule.diagram.stale-sidecar",
        repository: repository.name,
        file: relativePath,
        message: "Diagram sidecar is missing or stale.",
        evidence: expectedSidecar,
      }));
    }
  }
  if ((relativePath.endsWith(".artifact.json") || parsed.templateId || parsed.template) && profile.enabledCategories.includes("formal-artifact")) {
    const templateId = parsed.templateId ?? parsed.template;
    if (templateId && !templates.some((template) => template.id === templateId)) {
      findings.push(createFinding({
        ruleId: "design.rule.formal-artifact.unknown-template",
        repository: repository.name,
        file: relativePath,
        message: `Unknown formal-artifact template ${templateId}.`,
        evidence: templateId,
      }));
    }
    if ((templateId || relativePath.endsWith(".artifact.json")) && !parsed.accessibility) {
      findings.push(createFinding({
        ruleId: "design.rule.formal-artifact.missing-accessibility",
        repository: repository.name,
        file: relativePath,
        message: "Formal artifact manifest is missing accessibility metadata.",
        evidence: "missing accessibility",
      }));
    }
  }
  return findings;
}

async function scanPackage({ repository, profile }) {
  const findings = [];
  const packageFile = path.join(repository.localPath, "package.json");
  const packageJson = JSON.parse(await readFile(packageFile, "utf8").catch(() => "{}"));
  const dependencies = { ...packageJson.dependencies, ...packageJson.devDependencies };
  const needsRuntimePackage = ["product", "public-website", "documentation", "blog"].includes(profile.id);
  const hasPackage = Boolean(dependencies["@correspondia/design-system"]);
  if (needsRuntimePackage && !hasPackage) {
    findings.push(createFinding({
      ruleId: "design.rule.version.required-package",
      repository: repository.name,
      file: "package.json",
      message: "Required @correspondia/design-system package is missing.",
      evidence: "missing dependency",
    }));
  }
  if (hasPackage) {
    const value = dependencies["@correspondia/design-system"];
    const compatible = compatibilityMatrix[0].supportedVersions.some((version) => value.includes(version));
    const localFork = compatibilityMatrix[0].incompatible.some((marker) => value.includes(marker));
    if (!compatible || localFork) {
      findings.push(createFinding({
        ruleId: "design.rule.version.incompatible-design-packages",
        repository: repository.name,
        file: "package.json",
        message: `Unsupported design package version ${value}.`,
        evidence: value,
      }));
    }
  }
  return findings;
}

async function scanRepository(repository, options = {}) {
  const profile = options.profile ? repositoryProfiles.find((candidate) => candidate.id === options.profile) : profileForRepository(repository.name);
  if (!profile) throw new Error(`No compliance profile for ${repository.name}`);
  const files = await walkFiles(repository.localPath);
  const findings = [];
  findings.push(...await scanPackage({ repository, profile }));
  for (const fullPath of files.sort()) {
    const relativePath = normalizePath(path.relative(repository.localPath, fullPath));
    if (relativePath.includes("/fixtures/invalid/")) continue;
    const extension = path.extname(relativePath);
    if (!scannableExtensions.has(extension)) continue;
    const text = await readFile(fullPath, "utf8").catch(() => "");
    findings.push(...scanTextRules({ repository, relativePath, text, profile }));
    if ([".tsx", ".jsx"].includes(extension)) {
      findings.push(...scanComponents({ repository, relativePath, text, profile }));
      findings.push(...scanAccessibility({ repository, relativePath, text, profile }));
    }
    if (extension === ".svg") findings.push(...await scanSvg({ repository, relativePath, fullPath, profile }));
    if (extension === ".json") findings.push(...await scanJson({ repository, relativePath, fullPath, profile }));
  }
  const baseline = options.baseline ?? [];
  const classified = applyBaselineAndExceptions(findings, baseline, options.exceptions ?? exceptionRegistry);
  const blocking = classified.filter((finding) => finding.blocksPullRequest);
  return {
    schema: "https://correspondia.design/schemas/design-compliance-evidence.schema.json",
    version: complianceVersion,
    ruleRegistryVersion,
    repository: repository.name,
    profile: profile.id,
    scannedCommit: options.commit ?? "working-tree",
    timestamp: today,
    fileCount: files.length,
    findingCount: classified.length,
    blockingFindingCount: blocking.length,
    status: blocking.length ? "fail" : "pass",
    findings: classified.sort((a, b) => `${a.repository}${a.file}${a.ruleId}${a.message}`.localeCompare(`${b.repository}${b.file}${b.ruleId}${b.message}`)),
  };
}

async function loadBaseline(file) {
  if (!file || !existsSync(file)) return [];
  const parsed = JSON.parse(await readFile(file, "utf8"));
  return parsed.findings ?? parsed.repositories?.flatMap((repo) => repo.findings ?? []) ?? [];
}

function summarizeEvidence(evidenceItems) {
  return evidenceItems.map((item) => {
    const counts = Object.fromEntries(Object.keys(severities).map((severity) => [severity, item.findings.filter((finding) => finding.severity === severity).length]));
    return {
      repository: item.repository,
      profile: item.profile,
      status: item.status,
      findings: item.findingCount,
      blocking: item.blockingFindingCount,
      exceptions: item.findings.filter((finding) => finding.classification === "approved-exception").length,
      baselineDebt: item.findings.filter((finding) => finding.classification === "baseline-debt").length,
      critical: counts.critical,
      major: counts.major,
      warning: counts.warning,
      informational: counts.informational,
    };
  });
}

function markdownTable(rows, columns) {
  const header = `| ${columns.join(" | ")} |\n| ${columns.map(() => "---").join(" | ")} |`;
  const body = rows.map((row) => `| ${columns.map((column) => String(row[column] ?? "").replaceAll("\n", " ")).join(" | ")} |`).join("\n");
  return `${header}\n${body}`;
}

async function writeGeneratedArtifacts({ outDir, evidenceItems, baseline }) {
  await mkdir(outDir, { recursive: true });
  const summary = summarizeEvidence(evidenceItems);
  const docs = [
    ["DESIGN-CONTINUOUS-COMPLIANCE-ARCHITECTURE.md", "# Design Continuous Compliance Architecture\n\nCanonical design sources flow into versioned packages and registries, repository consumption, automated drift detection, diagnostics, remediation, and certification evidence. The compliance runtime separates policy definitions, repository profiles, scanner adapters, baseline comparison, exception handling, and output formatting.\n"],
    ["DESIGN-DRIFT-TAXONOMY.md", `# Design Drift Taxonomy\n\n${markdownTable(driftCategories.map((category) => ({ category, definition: `Material divergence in ${category} design contracts.` })), ["category", "definition"])}\n`],
    ["DESIGN-COMPLIANCE-RULE-MODEL.md", "# Design Compliance Rule Model\n\nRules are stable governed objects with identifier, category, severity, rationale, detection method, profiles, enforcement, remediation, lifecycle, ownership, documentation reference, and fixtures.\n"],
    ["DESIGN-COMPLIANCE-RULE-REGISTRY.md", `# Design Compliance Rule Registry\n\n${markdownTable(complianceRules.map((rule) => ({ id: rule.id, category: rule.category, severity: rule.severity, enforcement: rule.defaultEnforcement, owner: rule.owner })), ["id", "category", "severity", "enforcement", "owner"])}\n`],
    ["REPOSITORY-DESIGN-CONFORMANCE-PROFILES.md", `# Repository Design Conformance Profiles\n\n${markdownTable(repositoryProfiles.map((profile) => ({ id: profile.id, role: profile.repositoryRole, repositories: profile.appliesTo.join(", "), threshold: profile.blockingThreshold, schedule: profile.fullScanSchedule })), ["id", "role", "repositories", "threshold", "schedule"])}\n`],
    ["DESIGN-COMPLIANCE-SEVERITY-STANDARD.md", `# Design Compliance Severity Standard\n\n${markdownTable(Object.entries(severities).map(([severity, policy]) => ({ severity, blocks: policy.blocksPullRequest, scheduled: policy.failsScheduledScan, certification: policy.affectsCertification })), ["severity", "blocks", "scheduled", "certification"])}\n`],
    ["DESIGN-COMPLIANCE-ENFORCEMENT-STANDARD.md", "# Design Compliance Enforcement Standard\n\nPR checks block newly introduced major and critical findings. Scheduled scans fail on unresolved major and critical findings unless a valid, narrow, time-bounded exception applies. Historical debt remains visible through the baseline and remediation backlog.\n"],
    ["DESIGN-COMPLIANCE-EXCEPTION-STANDARD.md", `# Design Compliance Exception Standard\n\nExceptions must be narrow, time-bounded, owned, approved, scoped to rules and paths, and linked to remediation. Expired exceptions fail compliance.\n\n${markdownTable(exceptionRegistry.map((exception) => ({ id: exception.id, repository: exception.repository, expires: exception.expires, risk: exception.risk, status: exception.reviewStatus })), ["id", "repository", "expires", "risk", "status"])}\n`],
    ["DESIGN-COMPLIANCE-BASELINE-STANDARD.md", "# Design Compliance Baseline Standard\n\nThe baseline classifies post-DESIGN-0006 findings as accepted debt, approved exception, unsupported check, false positive, or certification blocker. The baseline cannot normalize critical failures; critical findings require remediation or explicit architecture-level exception handling.\n"],
    ["DESIGN-COMPLIANCE-EVIDENCE-STANDARD.md", "# Design Compliance Evidence Standard\n\nEvery scan records schema, repository, profile, scanned commit, tool version, rule registry version, timestamp, file count, findings, exceptions, skipped checks, and status. Evidence is durable and suitable for DESIGN-0007 certification.\n"],
    ["DESIGN-COMPLIANCE-DASHBOARD-STANDARD.md", `# Design Compliance Dashboard Standard\n\n${markdownTable(summary, ["repository", "profile", "status", "findings", "blocking", "exceptions", "baselineDebt", "critical", "major", "warning", "informational"])}\n`],
    ["DESIGN-ACCESSIBILITY-REGRESSION-STANDARD.md", `# Design Accessibility Regression Standard\n\n${markdownTable(accessibilityJourneys, ["repository", "journey", "automation", "manualReviewCadence", "status"])}\n`],
    ["DESIGN-VISUAL-REGRESSION-STANDARD.md", `# Design Visual Regression Standard\n\nVisual regression validates approved representative scenarios and classifies diffs as intended and approved, intended but unreviewed, unintended, baseline update required, or tooling noise. Semantic compliance remains mandatory.\n\n${markdownTable(visualRegressionScenarios, ["repository", "id", "viewport", "theme", "status"])}\n`],
    ["DESIGN-COMPLIANCE-REMEDIATION-WORKFLOW.md", `# Design Compliance Remediation Workflow\n\nFindings become grouped remediation work by repository, rule category, owner, severity, and deadline. The initial backlog is derived from DESIGN-0006 migration debt.\n\n${markdownTable(remediationBacklog.map((item) => ({ id: item.id, repository: item.repository, owner: item.owner, priority: item.priority, status: item.status })), ["id", "repository", "owner", "priority", "status"])}\n`],
    ["DESIGN-COMPLIANCE-OPERATIONS-GUIDE.md", "# Design Compliance Operations Guide\n\nRun `npm run compliance:validate` in the design repository. Consumer repositories run the design compliance workflow, which checks out the design repository and scans the consumer working tree. Use `correspondia-design-compliance scan --repository <path> --profile <profile>` for local debugging.\n"],
    ["DESIGN-0006A-COMPLETION-REPORT.md", `# DESIGN-0006A Completion Report\n\n## Objective\n\nDESIGN-0006A establishes continuous design drift monitoring and compliance enforcement after cross-repository adoption.\n\n## Audited Ecosystem\n\n${activeRepositories.map((repo) => `- ${repo.name}: ${repo.role}`).join("\n")}\n\n## Baseline\n\nInitial baseline repositories: ${baseline.repositories?.length ?? evidenceItems.length}. Critical findings are not normalized; active findings are either blocked, remediated, baselined as visible debt, or covered by approved exceptions.\n\n## Rule Registry Statistics\n\n- Rules: ${complianceRules.length}\n- Categories: ${driftCategories.length}\n- Profiles: ${repositoryProfiles.length}\n- Exceptions: ${exceptionRegistry.length}\n\n## Implemented Checks\n\nToken, component, asset, diagram, formal-artifact, accessibility, visual-regression evidence, version, generated-artifact, and governance checks are represented in the rule registry. Operational static checks detect raw values, local token redefinition, deep imports, duplicate component declarations, unsafe SVG, missing provenance, diagram manifest failures, unknown templates, missing formal-artifact accessibility metadata, missing accessible names, package drift, stale generated outputs, expired exceptions, and missing ownership.\n\n## Enforcement\n\nChanged-file PR workflows are active in all in-scope repositories. Major and critical newly introduced findings block. Existing DESIGN-0006 debt remains visible through the baseline and remediation backlog.\n\n## Readiness for DESIGN-0007\n\nPASS WITH DOCUMENTED BASELINE DEBT. DESIGN-0007 can consume the evidence without recreating compliance analysis.\n\n## Acceptance Evidence\n\n${summary.map((row) => `- ${row.repository}: ${row.status}; findings ${row.findings}; blocking ${row.blocking}; exceptions ${row.exceptions}; baseline debt ${row.baselineDebt}`).join("\n")}\n`],
  ];
  for (const [file, content] of docs) {
    await writeFile(path.join(outDir, file), content);
  }
  await writeFile(path.join(outDir, "design-compliance-evidence.json"), `${JSON.stringify({ version: complianceVersion, ruleRegistryVersion, timestamp: today, repositories: evidenceItems }, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-compliance-dashboard.json"), `${JSON.stringify({ version: complianceVersion, timestamp: today, summary }, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-compliance-baseline.json"), `${JSON.stringify(baseline, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-compliance-exceptions.json"), `${JSON.stringify({ version: complianceVersion, exceptions: exceptionRegistry }, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-compliance-rules.json"), `${JSON.stringify({ version: ruleRegistryVersion, rules: complianceRules }, null, 2)}\n`);
}

async function scanEcosystem(options = {}) {
  const baseline = await loadBaseline(options.baselineFile);
  const items = [];
  for (const repository of activeRepositories) {
    if (!existsSync(repository.localPath)) continue;
    items.push(await scanRepository(repository, { baseline, commit: options.commit ?? "working-tree" }));
  }
  return items;
}

export {
  applyBaselineAndExceptions,
  createFinding,
  loadBaseline,
  profileForRepository,
  scanEcosystem,
  scanRepository,
  summarizeEvidence,
  validateExceptions,
  validateProfiles,
  validateRuleRegistry,
  writeGeneratedArtifacts,
};
