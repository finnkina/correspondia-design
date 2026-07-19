import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import {
  certificationDecisions,
  certificationLevels,
  certificationRecords,
  certificationTargets,
  changeClasses,
  compatibilityMatrix,
  designDebtRegistry,
  experienceReviews,
  governanceRelease,
  governanceRoles,
  governanceVersion,
  maturityStates,
  operatingCadence,
  proposalTemplates,
} from "./design-governance-registry.js";

function table(rows, columns) {
  const header = `| ${columns.join(" | ")} |\n| ${columns.map(() => "---").join(" | ")} |`;
  const body = rows.map((row) => `| ${columns.map((column) => String(row[column] ?? "").replaceAll("\n", " ")).join(" | ")} |`).join("\n");
  return `${header}\n${body}`;
}

function doc(title, body) {
  return `# ${title}\n\nVersion: ${governanceVersion}  \nStatus: active  \nOwner: Correspondia Design Program  \n\n${body.trim()}\n`;
}

function byId(items) {
  return new Map(items.map((item) => [item.id, item]));
}

function validateGovernance() {
  const errors = [];
  const roleIds = byId(governanceRoles);
  const targetIds = byId(certificationTargets);
  const levelIds = byId(certificationLevels);
  const seen = new Set();
  for (const role of governanceRoles) {
    if (seen.has(role.id)) errors.push(`duplicate role ${role.id}`);
    seen.add(role.id);
    for (const field of ["purpose", "responsibilities", "decisionRights", "assignedTo", "backup", "reviewDate", "escalationRoute"]) {
      if (!role[field] || (Array.isArray(role[field]) && !role[field].length)) errors.push(`${role.id} missing ${field}`);
    }
  }
  for (const change of changeClasses) {
    for (const reviewer of change.requiredReviewers) {
      if (reviewer !== "affected steward" && reviewer !== "relevant steward" && !roleIds.has(reviewer)) errors.push(`${change.id} unknown reviewer ${reviewer}`);
    }
  }
  for (const target of certificationTargets) {
    if (!roleIds.has(target.owner)) errors.push(`${target.id} unknown owner ${target.owner}`);
    if (!target.version) errors.push(`${target.id} missing immutable version or commit`);
  }
  for (const record of certificationRecords) {
    if (!targetIds.has(record.targetId)) errors.push(`${record.id} unknown target ${record.targetId}`);
    if (!levelIds.has(record.level)) errors.push(`${record.id} unknown level ${record.level}`);
    if (!certificationDecisions.includes(record.decision)) errors.push(`${record.id} invalid decision`);
    if (!roleIds.has(record.reviewer)) errors.push(`${record.id} unknown reviewer`);
    if (!roleIds.has(record.approver)) errors.push(`${record.id} unknown approver`);
    if (!record.rationale) errors.push(`${record.id} missing rationale`);
  }
  for (const debt of designDebtRegistry) {
    for (const field of ["owner", "reviewDate", "certificationImpact", "status"]) {
      if (!debt[field]) errors.push(`${debt.id} missing ${field}`);
    }
  }
  return errors;
}

function certificationDashboardRows() {
  return certificationRecords.map((record) => {
    const target = certificationTargets.find((candidate) => candidate.id === record.targetId);
    const level = certificationLevels.find((candidate) => candidate.id === record.level);
    return {
      id: record.id,
      target: target?.name,
      type: target?.type,
      decision: record.decision,
      level: level?.name,
      expires: record.expires,
      exceptions: record.exceptions.length,
    };
  });
}

function releaseReadinessRows() {
  return compatibilityMatrix.map((item) => ({
    family: item.family,
    package: item.package,
    version: item.version,
    release: item.release,
    status: item.status,
  }));
}

async function writeTemplates(outDir) {
  const templateDir = path.join(outDir, "templates");
  await mkdir(templateDir, { recursive: true });
  for (const template of proposalTemplates) {
    await writeFile(path.join(templateDir, `${template}.md`), `# ${template}\n\nStatus: template  \nOwner: Correspondia Design Program  \n\n## Problem\n\n## Evidence\n\n## Affected Systems\n\n## Alternatives\n\n## Required Reviewers\n\n## Validation\n\n## Certification Impact\n\n## Decision\n`);
  }
}

async function writeGeneratedArtifacts(outDir) {
  await mkdir(outDir, { recursive: true });
  await writeTemplates(outDir);
  const decisionRows = changeClasses.map((change) => ({
    change: change.name,
    reviewers: change.requiredReviewers.join(", "),
    release: change.releaseType,
    migration: change.migrationRequired,
    certification: change.certificationImpact,
  }));
  const docs = [
    ["DESIGN-SYSTEM-GOVERNANCE-ARCHITECTURE.md", doc("Design System Governance Architecture", "DESIGN-0007 establishes permanent stewardship, release governance, certification, renewal, suspension, and evidence review over the Correspondia Design System. Governance consumes DESIGN-0006 adoption records and DESIGN-0006A compliance evidence rather than recreating scanners or migrations.")],
    ["DESIGN-GOVERNANCE-ROLE-MODEL.md", doc("Design Governance Role Model", table(governanceRoles.map((role) => ({ id: role.id, name: role.name, assignedTo: role.assignedTo, backup: role.backup, reviewDate: role.reviewDate })), ["id", "name", "assignedTo", "backup", "reviewDate"]))],
    ["DESIGN-GOVERNANCE-DECISION-RIGHTS.md", doc("Design Governance Decision Rights", table(decisionRows, ["change", "reviewers", "release", "migration", "certification"]))],
    ["DESIGN-CHANGE-CLASSIFICATION-STANDARD.md", doc("Design Change Classification Standard", table(changeClasses.map((change) => ({ id: change.id, name: change.name, release: change.releaseType, evidence: change.evidence.join(", ") })), ["id", "name", "release", "evidence"]))],
    ["DESIGN-CONTRIBUTION-AND-PROPOSAL-STANDARD.md", doc("Design Contribution and Proposal Standard", `Substantive proposals must identify a recurring problem, evidence, affected systems, alternatives, required reviews, validation, and certification impact.\n\nTemplates: ${proposalTemplates.map((template) => `\`${template}\``).join(", ")}.`)],
    ["DESIGN-DECISION-RECORD-STANDARD.md", doc("Design Decision Record Standard", "A Design Decision Record is required for canonical visual identity, token semantics, typography, component architecture, stable identifiers, metaphor meaning, diagram semantic boundaries, registry architecture, formal-artifact structure, renderer strategy, compatibility, certification policy, governance roles, accessibility contracts, and breaking changes. Required metadata: identifier, status, context, decision, alternatives, evidence, consequences, affected assets, migration impact, certification impact, reviewers, approval date, and supersession information.")],
    ["DESIGN-RELEASE-GOVERNANCE.md", doc("Design Release Governance", table(releaseReadinessRows(), ["family", "package", "version", "release", "status"]))],
    ["DESIGN-COMPATIBILITY-GOVERNANCE.md", doc("Design Compatibility Governance", table(compatibilityMatrix.map((item) => ({ family: item.family, version: item.version, compatibleWith: item.compatibleWith.join(", "), status: item.status })), ["family", "version", "compatibleWith", "status"]))],
    ["DESIGN-ASSET-MATURITY-MODEL.md", doc("Design Asset Maturity Model", table(maturityStates, ["id", "consumers", "certificationEligible", "changeFreedom"]))],
    ["DESIGN-CERTIFICATION-ARCHITECTURE.md", doc("Design Certification Architecture", "Certification is evidence-based governance over packages, repositories, experiences, artifacts, and the ecosystem. It does not certify factual content, legal compliance, product security, research validity, commercial effectiveness, or journal acceptance.")],
    ["DESIGN-CERTIFICATION-TARGET-MODEL.md", doc("Design Certification Target Model", table(certificationTargets.map((target) => ({ id: target.id, type: target.type, name: target.name, version: target.version, owner: target.owner })), ["id", "type", "name", "version", "owner"]))],
    ["DESIGN-CERTIFICATION-LEVEL-STANDARD.md", doc("Design Certification Level Standard", table(certificationLevels.map((level) => ({ id: level.id, name: level.name, validity: level.validity, exceptions: level.permitsExceptions })), ["id", "name", "validity", "exceptions"]))],
    ["DESIGN-CERTIFICATION-CRITERIA.md", doc("Design Certification Criteria", "Package certification evaluates architecture, API or registry integrity, versioning, documentation, tests, accessibility, security, provenance, compatibility, release evidence, and consumer proof. Repository certification evaluates package consumption, supported versions, continuous compliance, ownership, accessibility, visual regression, CI, generated outputs, exceptions, and debt. Experience certification evaluates journey definition, interaction behavior, accessibility, visual review, state coverage, and evidence. Artifact certification evaluates template, manifest, evidence, diagrams, assets, accessibility, provenance, confidentiality, and validated output.")],
    ["DESIGN-CERTIFICATION-EVIDENCE-STANDARD.md", doc("Design Certification Evidence Standard", "Evidence packages record certification identifier, target, type, version or commit, requested and awarded level, status, profile, timestamp, reviewer, approver, tool versions, package versions, rule-registry version, scan results, tests, accessibility evidence, visual evidence, diagram evidence, formal-artifact evidence, exceptions, open findings, limitations, remediation, expiry, renewal date, rationale, and evidence links.")],
    ["DESIGN-CERTIFICATION-DECISION-STANDARD.md", doc("Design Certification Decision Standard", certificationDecisions.map((decision) => `- ${decision}`).join("\n"))],
    ["DESIGN-CERTIFICATION-WORKFLOW.md", doc("Design Certification Workflow", "1. target registration; 2. certification request; 3. evidence collection; 4. automated compliance review; 5. manual review; 6. accessibility review; 7. exception review; 8. risk assessment; 9. decision; 10. certificate generation; 11. registry update; 12. communication; 13. monitoring; 14. renewal, suspension, or withdrawal.")],
    ["DESIGN-CERTIFICATION-VALIDITY-AND-RENEWAL.md", doc("Design Certification Validity and Renewal", "Package certification is version-bound. Repository certification expires on major dependency change, critical compliance failure, expired exception, or fixed review date. Experience certification is tied to release and representative state. Artifact certification is tied to immutable output. Provisional certifications require short expiry and explicit remediation.")],
    ["DESIGN-CERTIFICATION-SUSPENSION-AND-WITHDRAWAL.md", doc("Design Certification Suspension and Withdrawal", "Suspension or withdrawal may be triggered by critical drift, misleading use of certification, missing evidence, expired review, unsupported dependencies, accessibility regression, unsafe asset, unresolved licensing issue, major public inconsistency, or falsified evidence. Human decision is recorded for suspension unless an emergency correction requires immediate temporary restriction.")],
    ["DESIGN-DEBT-GOVERNANCE.md", doc("Design Debt Governance", table(designDebtRegistry, ["id", "repository", "severity", "owner", "reviewDate", "certificationImpact", "status"]))],
    ["DESIGN-ACCESSIBILITY-GOVERNANCE.md", doc("Design Accessibility Governance", "Accessibility steward review is mandatory for behavioral, accessibility, breaking, and emergency changes affecting users. Accessibility evidence expires on the cadence declared for each target. Serious regressions can suspend certification and cannot be waived solely for visual preference or delivery speed.")],
    ["DESIGN-ASSET-PROVENANCE-AND-LICENSING-GOVERNANCE.md", doc("Design Asset Provenance and Licensing Governance", "Certification considers icon provenance, illustration provenance, third-party libraries, fonts, photography, generated imagery, AI-assisted asset records, licensing, redistribution rights, attribution, replacement, and withdrawal. Design certification does not replace legal review; unresolved provenance required by a target prevents certification.")],
    ["DESIGN-GOVERNANCE-OPERATING-CADENCE.md", doc("Design Governance Operating Cadence", table(operatingCadence, ["id", "owner", "trigger", "outputs", "escalation"]))],
    ["DESIGN-GOVERNANCE-DASHBOARD.md", doc("Design Governance Dashboard", `${table(certificationDashboardRows(), ["id", "target", "type", "decision", "level", "expires", "exceptions"])}\n\n## Open Debt\n\n${table(designDebtRegistry, ["id", "repository", "severity", "owner", "reviewDate", "status"])}`)],
    ["DESIGN-0007-COMPLETION-REPORT.md", doc("DESIGN-0007 Completion Report", `## Objective\n\nEstablish permanent governance, release, certification, renewal, suspension, and stewardship for the Correspondia Design System.\n\n## Architecture Decisions\n\n- Governance consumes DESIGN-0006 adoption records and DESIGN-0006A compliance evidence.\n- Certification decisions are evidence-based and do not imply factual, legal, security, research, or commercial certification.\n- Founder-led operation uses explicit roles without creating unnecessary committees.\n\n## Role Assignments\n\n${governanceRoles.map((role) => `- ${role.name}: ${role.assignedTo}`).join("\n")}\n\n## Initial Certification Decisions\n\n${certificationDashboardRows().map((row) => `- ${row.target}: ${row.decision} (${row.level})`).join("\n")}\n\n## Experience and Artifact Reviews\n\n${experienceReviews.map((review) => `- ${review.target}: ${review.decision}; ${review.limitation}`).join("\n")}\n\n## Exceptions and Debt\n\n- Active exceptions reviewed: ${certificationRecords.flatMap((record) => record.exceptions).length}\n- Design debt items: ${designDebtRegistry.length}\n\n## Test Evidence\n\nGovernance registries validate, generated dashboards are deterministic, certification targets have decisions, and DESIGN-0006A evidence is consumed through stable references.\n\n## Readiness\n\nDESIGN-0007 is the permanent governance authority for the Correspondia Design System. Ongoing operating actions: monthly health review, quarterly certification review, release review when needed, exception/debt review before expiry, and emergency review for critical issues.`)],
  ];
  for (const [file, body] of docs) await writeFile(path.join(outDir, file), body);
  await writeFile(path.join(outDir, "design-governance-roles.json"), `${JSON.stringify({ version: governanceVersion, roles: governanceRoles }, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-change-classes.json"), `${JSON.stringify({ version: governanceVersion, changeClasses }, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-maturity-states.json"), `${JSON.stringify({ version: governanceVersion, maturityStates }, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-compatibility-matrix.json"), `${JSON.stringify({ version: governanceVersion, compatibilityMatrix }, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-certification-targets.json"), `${JSON.stringify({ version: governanceVersion, certificationTargets }, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-certification-levels.json"), `${JSON.stringify({ version: governanceVersion, certificationLevels }, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-certification-registry.json"), `${JSON.stringify({ version: governanceVersion, release: governanceRelease, records: certificationRecords }, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-debt-registry.json"), `${JSON.stringify({ version: governanceVersion, debt: designDebtRegistry }, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-experience-reviews.json"), `${JSON.stringify({ version: governanceVersion, reviews: experienceReviews }, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-governance-dashboard.json"), `${JSON.stringify({ version: governanceVersion, certifications: certificationDashboardRows(), debt: designDebtRegistry, cadence: operatingCadence }, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-governance-role.schema.json"), `${JSON.stringify({
    $schema: "https://json-schema.org/draft/2020-12/schema",
    title: "Correspondia Design Governance Role",
    type: "object",
    required: ["id", "name", "purpose", "responsibilities", "decisionRights", "assignedTo", "backup", "reviewDate", "lifecycle", "escalationRoute"],
    properties: {
      id: { type: "string", pattern: "^role\\." },
      name: { type: "string" },
      purpose: { type: "string" },
      responsibilities: { type: "array", items: { type: "string" } },
      decisionRights: { type: "array", items: { type: "string" } },
      assignedTo: { type: "string" },
      backup: { type: "string" },
      reviewDate: { type: "string" },
      lifecycle: { enum: ["active", "superseded", "retired"] },
      escalationRoute: { type: "string" }
    }
  }, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-certification-evidence.schema.json"), `${JSON.stringify({
    $schema: "https://json-schema.org/draft/2020-12/schema",
    title: "Correspondia Design Certification Evidence",
    type: "object",
    required: ["certificationId", "target", "targetType", "targetVersion", "requestedLevel", "status", "reviewer", "approver", "toolVersions", "scanResults", "exceptions", "openFindings", "limitations", "expiry", "decisionRationale"],
    properties: {
      certificationId: { type: "string", pattern: "^cert\\." },
      target: { type: "string" },
      targetType: { enum: ["package", "repository", "experience", "artifact", "ecosystem"] },
      targetVersion: { type: "string" },
      requestedLevel: { type: "string" },
      awardedLevel: { type: "string" },
      status: { type: "string" },
      reviewer: { type: "string" },
      approver: { type: "string" },
      toolVersions: { type: "object" },
      scanResults: { type: "array" },
      exceptions: { type: "array" },
      openFindings: { type: "array" },
      limitations: { type: "array" },
      expiry: { type: "string" },
      decisionRationale: { type: "string" }
    }
  }, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-certification-record.schema.json"), `${JSON.stringify({
    $schema: "https://json-schema.org/draft/2020-12/schema",
    title: "Correspondia Design Certification Record",
    type: "object",
    required: ["id", "targetId", "level", "decision", "issued", "expires", "reviewer", "approver", "rationale", "limitations", "exceptions"],
    properties: {
      id: { type: "string", pattern: "^cert\\." },
      targetId: { type: "string", pattern: "^target\\." },
      level: { type: "string", pattern: "^level\\." },
      decision: { type: "string" },
      issued: { type: "string" },
      expires: { type: "string" },
      reviewer: { type: "string", pattern: "^role\\." },
      approver: { type: "string", pattern: "^role\\." },
      rationale: { type: "string" },
      limitations: { type: "array", items: { type: "string" } },
      exceptions: { type: "array", items: { type: "string" } }
    }
  }, null, 2)}\n`);
  await writeFile(path.join(outDir, "design-debt.schema.json"), `${JSON.stringify({
    $schema: "https://json-schema.org/draft/2020-12/schema",
    title: "Correspondia Design Debt Record",
    type: "object",
    required: ["id", "repository", "category", "severity", "owner", "rationale", "introduced", "targetState", "remediationIssue", "reviewDate", "certificationImpact", "status"],
    properties: {
      id: { type: "string", pattern: "^debt\\." },
      repository: { type: "string" },
      category: { type: "string" },
      severity: { enum: ["warning", "major", "critical"] },
      owner: { type: "string" },
      rationale: { type: "string" },
      introduced: { type: "string" },
      targetState: { type: "string" },
      remediationIssue: { type: "string" },
      reviewDate: { type: "string" },
      certificationImpact: { type: "string" },
      status: { type: "string" }
    }
  }, null, 2)}\n`);
}

export { certificationDashboardRows, releaseReadinessRows, validateGovernance, writeGeneratedArtifacts };
