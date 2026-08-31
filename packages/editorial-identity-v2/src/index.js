const escapeHtml = (value) => String(value ?? "")
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

export const operatingLoopStages = [
  "Intent",
  "Knowledge",
  "Authority",
  "Decision",
  "Execution",
  "Evidence",
  "Learning"
];

export function renderEditorialButton({ href = "#", label, variant = "primary" }) {
  const safeVariant = variant === "secondary" ? "secondary" : "primary";
  return `<a class="cds-v2-button cds-v2-button-${safeVariant}" href="${escapeHtml(href)}">${escapeHtml(label)}</a>`;
}

export function renderEditorialSection({ kicker, title, introduction = "", body = "" }) {
  return `<section class="cds-v2-section"><div class="cds-v2-container"><p class="cds-v2-kicker">${escapeHtml(kicker)}</p><h2 class="cds-v2-h2">${escapeHtml(title)}</h2>${introduction ? `<p class="cds-v2-section-intro">${escapeHtml(introduction)}</p>` : ""}${body}</div></section>`;
}

export function renderPublicationReference({ type, title, abstract, href, action = "Read" }) {
  return `<article class="cds-v2-publication"><p class="cds-v2-provenance">${escapeHtml(type)}</p><h3>${escapeHtml(title)}</h3><p>${escapeHtml(abstract)}</p><a class="cds-v2-text-link" href="${escapeHtml(href)}">${escapeHtml(action)} →</a></article>`;
}

export function renderOperatingLoop({ caption = "Intent, knowledge, authority, decision, execution, evidence, and learning remain connected as one governed operating reality." } = {}) {
  const stages = operatingLoopStages.map((stage) => `<li><span>${escapeHtml(stage)}</span></li>`).join("");
  return `<figure class="cds-v2-loop-figure"><ol class="cds-v2-loop" aria-label="Correspondia operating loop">${stages}</ol><figcaption class="cds-v2-caption">${escapeHtml(caption)}</figcaption></figure>`;
}

export const editorialIdentityV2 = Object.freeze({
  version: "2.0.0-design-candidate.1",
  status: "design-candidate",
  families: { editorial: "Source Serif 4", interface: "Inter" },
  operatingLoopStages
});
