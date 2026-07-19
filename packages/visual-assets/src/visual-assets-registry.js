export const visualAssetsVersion = "0.1.0";

export const lifecycleStates = ["proposed", "exploratory", "experimental", "active", "restricted", "deprecated", "retired", "rejected", "deferred"];

export const canonicalConcepts = [
  "correspondence",
  "organizational-intelligence",
  "intent",
  "representation",
  "evidence",
  "memory",
  "learning",
  "governance",
  "drift",
  "adaptation",
  "human-participation",
  "ai-participation",
  "relationship",
  "continuity",
  "organizational-structure",
  "authority",
  "responsibility",
  "repository",
  "assessment",
  "recommendation",
  "kernel",
  "projection",
  "workspace",
  "capability",
  "decision",
  "policy",
  "outcome"
];

const owner = "Correspondia Design Program";
const steward = "Correspondia Canon";
const sourceReferences = [
  "DESIGN-0001A",
  "DESIGN-0001B",
  "DESIGN-0001",
  "DESIGN-0002",
  "DESIGN-0004",
  "DESIGN-0004A",
  "DESIGN-0004B",
  "DESIGN-0004C"
];

function metaphor(entry) {
  return {
    owner,
    steward,
    versionIntroduced: visualAssetsVersion,
    sourceReferences,
    channelApplicability: ["product", "website", "documentation", "blog", "research", "reports", "presentations"],
    accessibilityDescription: "Describe the conceptual relation in text; do not rely on the metaphor alone.",
    compositionRules: ["Use one dominant metaphor.", "Use no more than two supporting metaphors.", "Do not convert visual metaphor into domain definition."],
    examples: [],
    antiPatterns: [],
    ...entry
  };
}

export const metaphors = [
  metaphor({
    id: "visual.metaphor.thread",
    name: "Thread",
    lifecycle: "active",
    meaning: "Continuity, traceability, lineage, and correspondence through time.",
    extendedInterpretation: "A thread expresses how intent, evidence, decisions, representations, outcomes, and learning remain traceable across revision and organizational memory.",
    supportedConcepts: ["correspondence", "continuity", "evidence", "memory", "relationship"],
    unsupportedMeanings: ["dense networks", "hierarchy", "certainty", "human control"],
    emotionalQualities: ["continuity", "care", "disciplined traceability"],
    semanticStrengths: ["lineage", "dependency", "narrative continuity"],
    ambiguityRisks: ["May under-express many-to-many relationships."],
    culturalRisks: ["Generally low; avoid craft-only or textile-only interpretation where not intended."],
    iconExpression: "single-line trace, linked nodes, revision strand",
    illustrationExpression: "visible trace through records or organizational states",
    diagramExpression: "relationship emphasis only when diagram semantics remain authoritative",
    motionExpression: "subtle reveal along a path"
  }),
  metaphor({
    id: "visual.metaphor.network",
    name: "Network",
    lifecycle: "active",
    meaning: "Distributed organizational relationships and knowledge connections.",
    extendedInterpretation: "A network expresses plural relationships among people, AI participants, capabilities, representations, evidence, and organizational memory.",
    supportedConcepts: ["organizational-intelligence", "relationship", "representation", "human-participation", "ai-participation"],
    unsupportedMeanings: ["generic AI", "neural magic", "surveillance graph"],
    emotionalQualities: ["situated intelligence", "plural awareness"],
    semanticStrengths: ["many-to-many relation", "collaboration", "knowledge graph"],
    ambiguityRisks: ["May read as generic AI if overdecorated."],
    culturalRisks: ["Avoid social-surveillance interpretation."],
    iconExpression: "bounded connected nodes",
    illustrationExpression: "calm relationship field with labeled anchors",
    diagramExpression: "only as registered diagram relationships",
    motionExpression: "limited pulse on meaningful updates"
  }),
  metaphor({
    id: "visual.metaphor.bridge",
    name: "Bridge",
    lifecycle: "active",
    meaning: "Governed translation across boundaries.",
    extendedInterpretation: "A bridge expresses connection between representations, human and AI participation, or intent and execution where translation is needed.",
    supportedConcepts: ["correspondence", "governance", "human-participation", "ai-participation", "representation"],
    unsupportedMeanings: ["permanent separation", "simple handoff", "ungoverned shortcut"],
    emotionalQualities: ["trust", "controlled connection", "coordination"],
    semanticStrengths: ["boundary crossing", "translation", "alignment"],
    ambiguityRisks: ["May imply two domains are naturally separate forever."],
    culturalRisks: ["Generally low; avoid triumphal gateway imagery."],
    iconExpression: "two anchors with governed span",
    illustrationExpression: "structured crossing between represented domains",
    diagramExpression: "adjacent to, not replacing, relationship labels",
    motionExpression: "connection appears after governance condition"
  }),
  metaphor({
    id: "visual.metaphor.layer",
    name: "Layer",
    lifecycle: "restricted",
    meaning: "Abstraction, operating levels, and representation depth.",
    extendedInterpretation: "A layer helps explain architecture and representation depth, but must not turn every organizational concept into a rigid stack.",
    supportedConcepts: ["representation", "organizational-structure", "kernel", "projection", "governance"],
    unsupportedMeanings: ["hierarchical superiority", "fixed departments", "implementation stack"],
    emotionalQualities: ["clarity", "architectural order"],
    semanticStrengths: ["abstraction", "containment", "projection"],
    ambiguityRisks: ["Can over-rigidify adaptive organizations."],
    culturalRisks: ["Low; watch top/bottom value hierarchy."],
    iconExpression: "offset planes",
    illustrationExpression: "quiet architectural section",
    diagramExpression: "compatible with layered diagram templates",
    motionExpression: "layer reveal only when explaining abstraction"
  }),
  metaphor({
    id: "visual.metaphor.lens",
    name: "Lens",
    lifecycle: "active",
    meaning: "Perspective, assessment, interpretation, and focused understanding.",
    extendedInterpretation: "A lens expresses disciplined observation of correspondence, evidence, and organizational state without surveillance symbolism.",
    supportedConcepts: ["assessment", "evidence", "correspondence", "governance", "drift"],
    unsupportedMeanings: ["surveillance", "punitive inspection", "omniscience"],
    emotionalQualities: ["clarity", "disciplined attention"],
    semanticStrengths: ["assessment", "focus", "interpretation"],
    ambiguityRisks: ["Can feel inspectorial if paired with eye/camera imagery."],
    culturalRisks: ["Avoid surveillance and policing associations."],
    iconExpression: "bounded focus ring, not eye",
    illustrationExpression: "calm frame over evidence and relationships",
    diagramExpression: "assessment annotation, not node semantics",
    motionExpression: "brief focus transition"
  }),
  metaphor({
    id: "visual.metaphor.constellation",
    name: "Constellation",
    lifecycle: "restricted",
    meaning: "Distributed but related elements forming recognizable meaning.",
    extendedInterpretation: "A constellation expresses emergent organizational understanding across capabilities or strategic outcomes while avoiding decorative futurism.",
    supportedConcepts: ["organizational-intelligence", "capability", "relationship", "outcome", "adaptation"],
    unsupportedMeanings: ["astrology", "futuristic decoration", "random sparkle"],
    emotionalQualities: ["orientation", "emergence", "pattern recognition"],
    semanticStrengths: ["distributed relation", "strategic pattern"],
    ambiguityRisks: ["Can become vague star-field decoration."],
    culturalRisks: ["Avoid astrology or mystical implication."],
    iconExpression: "few anchored points with meaningful links",
    illustrationExpression: "labeled strategic field",
    diagramExpression: "not a substitute for network diagram relationships",
    motionExpression: "subtle reveal of pattern"
  }),
  metaphor({
    id: "visual.metaphor.archive",
    name: "Archive",
    lifecycle: "active",
    meaning: "Organizational memory, provenance, and evidence preservation.",
    extendedInterpretation: "Archive expresses living memory and traceability, not dead storage.",
    supportedConcepts: ["memory", "evidence", "continuity", "repository", "learning"],
    unsupportedMeanings: ["static filing", "obsolete storage", "bureaucracy"],
    emotionalQualities: ["stewardship", "institutional memory"],
    semanticStrengths: ["provenance", "history", "preservation"],
    ambiguityRisks: ["Can feel static unless paired with learning or thread."],
    culturalRisks: ["Low; avoid government-record bureaucracy aesthetics."],
    iconExpression: "record box or bound evidence ledger",
    illustrationExpression: "memory shelves with active trace lines",
    diagramExpression: "memory artifact indicator only",
    motionExpression: "record retrieval or revision trace"
  }),
  metaphor({
    id: "visual.metaphor.compass",
    name: "Compass",
    lifecycle: "restricted",
    meaning: "Orientation, intent, and decision direction.",
    extendedInterpretation: "Compass can express directional intent and governance orientation, but must not imply certainty or deterministic navigation.",
    supportedConcepts: ["intent", "governance", "decision", "adaptation", "outcome"],
    unsupportedMeanings: ["certainty", "prediction", "automatic navigation"],
    emotionalQualities: ["orientation", "purpose"],
    semanticStrengths: ["direction", "decision support", "intent"],
    ambiguityRisks: ["Can overclaim certainty."],
    culturalRisks: ["Western navigation symbolism is common but not universal."],
    iconExpression: "simple orientation mark, not nautical decoration",
    illustrationExpression: "intent frame guiding represented work",
    diagramExpression: "orientation annotation only",
    motionExpression: "brief orientation correction"
  }),
  metaphor({
    id: "visual.metaphor.path",
    name: "Path",
    lifecycle: "experimental",
    meaning: "Execution movement from intent to outcome.",
    extendedInterpretation: "Path is useful as a support metaphor for intent-to-execution continuity, but needs more consumer evidence before broad activation.",
    supportedConcepts: ["intent", "outcome", "adaptation", "continuity"],
    unsupportedMeanings: ["linear determinism", "single correct route"],
    emotionalQualities: ["progress", "orientation"],
    semanticStrengths: ["sequence", "movement"],
    ambiguityRisks: ["Can imply too much linearity."],
    culturalRisks: ["Directionality varies by reading culture."],
    iconExpression: "minimal route segment",
    illustrationExpression: "execution line through organizational states",
    diagramExpression: "only with registered sequence semantics",
    motionExpression: "progressive reveal"
  }),
  metaphor({
    id: "visual.metaphor.cycle",
    name: "Cycle",
    lifecycle: "experimental",
    meaning: "Learning loop, revision, and repeated adaptation.",
    extendedInterpretation: "Cycle can express recurrence in learning and revision, but needs more evidence before broad use because it can suggest closed-loop automation.",
    supportedConcepts: ["learning", "adaptation", "continuity"],
    unsupportedMeanings: ["automation without judgment", "endless churn", "self-correction without evidence"],
    emotionalQualities: ["learning", "renewal"],
    semanticStrengths: ["iteration", "revision"],
    ambiguityRisks: ["Can imply automatic improvement."],
    culturalRisks: ["Low; watch circular determinism."],
    iconExpression: "two-part revision loop",
    illustrationExpression: "learning loop with evidence checkpoint",
    diagramExpression: "only with registered lifecycle or feedback semantics",
    motionExpression: "one-time loop transition only"
  }),
  metaphor({
    id: "visual.metaphor.pulse",
    name: "Pulse",
    lifecycle: "experimental",
    meaning: "Live organizational signal or event state.",
    extendedInterpretation: "Pulse can indicate that organizational state is alive and changing, but should not imply monitoring, surveillance, or false intelligence.",
    supportedConcepts: ["adaptation", "relationship", "evidence"],
    unsupportedMeanings: ["surveillance", "medical diagnosis", "continuous confidence"],
    emotionalQualities: ["aliveness", "attention"],
    semanticStrengths: ["event", "state change"],
    ambiguityRisks: ["Can feel like monitoring if overused."],
    culturalRisks: ["May imply medical metaphor in some contexts."],
    iconExpression: "small signal wave",
    illustrationExpression: "subtle state signal connected to evidence",
    diagramExpression: "event marker only",
    motionExpression: "single subtle pulse on genuine update"
  }),
  metaphor({
    id: "visual.metaphor.kernel",
    name: "Kernel",
    lifecycle: "deferred",
    meaning: "Canonical organizational core.",
    extendedInterpretation: "Kernel has strong platform meaning but should remain deferred for broad visual language until OKK and runtime semantics mature.",
    supportedConcepts: ["kernel", "representation", "governance"],
    unsupportedMeanings: ["software implementation", "database core"],
    emotionalQualities: ["stability", "source authority"],
    semanticStrengths: ["core", "authority"],
    ambiguityRisks: ["May leak software architecture into conceptual contexts."],
    culturalRisks: ["Technical term may not travel across executive contexts."],
    iconExpression: "deferred",
    illustrationExpression: "deferred",
    diagramExpression: "available in architecture diagrams only",
    motionExpression: "deferred"
  })
];

export const metaphorCompositions = [
  { id: "visual.composition.thread-archive", dominantMetaphor: "visual.metaphor.thread", supportingMetaphors: ["visual.metaphor.archive"], intendedMeaning: "Traceable organizational memory.", visualHierarchy: "Thread carries continuity; Archive provides preservation context.", permittedChannels: ["documentation", "reports", "research"], prohibitedChannels: ["status-icon"], constraints: ["Do not imply static storage."], ambiguityWarnings: ["Can understate learning unless paired with text."], accessibilityPhrasing: "Traceable organizational memory links prior evidence to current understanding.", lifecycle: "active" },
  { id: "visual.composition.lens-network", dominantMetaphor: "visual.metaphor.lens", supportingMetaphors: ["visual.metaphor.network"], intendedMeaning: "Assessment of organizational relationships.", visualHierarchy: "Lens frames the relationship field.", permittedChannels: ["product", "reports", "presentations"], prohibitedChannels: ["small-icon"], constraints: ["Avoid eye/surveillance imagery."], ambiguityWarnings: ["May imply inspection if text is punitive."], accessibilityPhrasing: "A focused review of relationships in the organization.", lifecycle: "active" },
  { id: "visual.composition.compass-path", dominantMetaphor: "visual.metaphor.compass", supportingMetaphors: ["visual.metaphor.path"], intendedMeaning: "Intent guiding execution.", visualHierarchy: "Compass orients; Path indicates execution continuity.", permittedChannels: ["presentations", "website", "reports"], prohibitedChannels: ["error-state"], constraints: ["Do not claim the path is predetermined."], ambiguityWarnings: ["Can overclaim certainty."], accessibilityPhrasing: "Organizational intent guides but does not predetermine execution.", lifecycle: "restricted" },
  { id: "visual.composition.bridge-boundary", dominantMetaphor: "visual.metaphor.bridge", supportingMetaphors: ["visual.metaphor.layer"], intendedMeaning: "Governed translation across a boundary.", visualHierarchy: "Bridge connects; Layer or boundary defines domains.", permittedChannels: ["product", "documentation", "diagrams"], prohibitedChannels: ["decorative-hero"], constraints: ["Boundary must be governed, not decorative."], ambiguityWarnings: ["May imply permanent separation."], accessibilityPhrasing: "A governed connection translates between represented domains.", lifecycle: "active" },
  { id: "visual.composition.constellation-thread", dominantMetaphor: "visual.metaphor.constellation", supportingMetaphors: ["visual.metaphor.thread"], intendedMeaning: "Distributed elements with traceable correspondence.", visualHierarchy: "Constellation shows pattern; Thread shows traceability.", permittedChannels: ["executive", "research", "editorial"], prohibitedChannels: ["form-control"], constraints: ["Use few anchors; avoid decorative star fields."], ambiguityWarnings: ["Can become vague if nodes are unlabeled."], accessibilityPhrasing: "Distributed organizational elements form a traceable pattern.", lifecycle: "restricted" },
  { id: "visual.composition.layer-kernel", dominantMetaphor: "visual.metaphor.layer", supportingMetaphors: ["visual.metaphor.kernel"], intendedMeaning: "Projections around a canonical organizational core.", visualHierarchy: "Layer controls architecture; Kernel indicates source authority.", permittedChannels: ["architecture", "documentation"], prohibitedChannels: ["marketing-only"], constraints: ["Use only when kernel semantics are explicit."], ambiguityWarnings: ["Can leak implementation if overused."], accessibilityPhrasing: "Architectural layers project from a canonical source of authority.", lifecycle: "experimental" }
];

const iconDefaults = {
  owner,
  steward,
  version: visualAssetsVersion,
  package: "@correspondia/design-system/visual-assets",
  availableOpticalSizes: [16, 20, 24],
  availableStyles: ["outline"],
  defaultAccessibility: "informative-with-label",
  tokenDependencies: ["color.textPrimary", "sizing.iconSm", "sizing.iconMd", "sizing.iconLg"],
  lifecycle: "active",
  aliases: [],
  deprecation: null,
  license: "Correspondia proprietary visual asset, governed by repository license.",
  source: "generated-token-bound-svg"
};

function icon(entry) {
  return { ...iconDefaults, ...entry };
}

const actionNames = ["add", "remove", "edit", "delete", "save", "search", "filter", "sort", "open", "close", "expand", "collapse", "copy", "download", "upload", "refresh", "synchronize", "connect", "disconnect", "approve", "reject", "review", "more", "previous", "next", "external-link", "information", "help"];
export const actionIcons = actionNames.map((name) => icon({
  id: `icon.action.${name}`,
  name: name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join(" "),
  category: "action",
  semanticPurpose: `Universal ${name} action symbol using familiar interaction convention.`,
  associatedConcepts: ["decision"],
  associatedMetaphor: null,
  appropriateUsage: "Use inside action-bearing controls with an accessible name or visible label.",
  inappropriateUsage: "Do not use as a decorative symbol or canonical concept definition.",
  glyph: name
}));

const entityEntries = [
  ["organization", "organizational-structure", "visual.metaphor.network"],
  ["organizational-unit", "organizational-structure", "visual.metaphor.layer"],
  ["workspace", "workspace", "visual.metaphor.layer"],
  ["role", "responsibility", null],
  ["membership", "human-participation", null],
  ["human-participant", "human-participation", null],
  ["ai-participant", "ai-participation", null],
  ["team", "human-participation", "visual.metaphor.network"],
  ["intent", "intent", "visual.metaphor.compass"],
  ["representation", "representation", "visual.metaphor.layer"],
  ["decision", "decision", null],
  ["policy", "policy", "visual.metaphor.bridge"],
  ["capability", "capability", "visual.metaphor.constellation"],
  ["work-package", "capability", "visual.metaphor.path"],
  ["evidence", "evidence", "visual.metaphor.lens"],
  ["metric", "assessment", "visual.metaphor.lens"],
  ["outcome", "outcome", "visual.metaphor.path"],
  ["learning", "learning", "visual.metaphor.cycle"],
  ["repository", "repository", "visual.metaphor.archive"],
  ["artifact", "representation", "visual.metaphor.archive"],
  ["revision", "continuity", "visual.metaphor.thread"],
  ["projection", "projection", "visual.metaphor.layer"],
  ["kernel", "kernel", "visual.metaphor.kernel"],
  ["event", "adaptation", "visual.metaphor.pulse"],
  ["assessment", "assessment", "visual.metaphor.lens"],
  ["finding", "evidence", "visual.metaphor.lens"],
  ["recommendation", "recommendation", "visual.metaphor.compass"],
  ["connected-service", "relationship", "visual.metaphor.bridge"]
];

export const entityIcons = entityEntries.map(([name, concept, metaphorId]) => icon({
  id: `icon.entity.${name}`,
  name: name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join(" "),
  category: name.includes("participant") ? "participant" : "entity",
  semanticPurpose: `Recognizes the ${name.replaceAll("-", " ")} organizational object without replacing its label.`,
  associatedConcepts: [concept],
  associatedMetaphor: metaphorId && metaphors.some((metaphorEntry) => metaphorEntry.id === metaphorId) ? metaphorId : null,
  appropriateUsage: "Use with labels in object lists, navigation, diagrams, and metadata surfaces.",
  inappropriateUsage: "Do not use as the sole source of semantic meaning in dense or high-risk contexts.",
  glyph: name
}));

const statusEntries = [
  ["correspondence", "correspondence", "visual.metaphor.thread"],
  ["aligned", "correspondence", null],
  ["drift", "drift", "visual.metaphor.lens"],
  ["evidence-available", "evidence", "visual.metaphor.archive"],
  ["evidence-insufficient", "evidence", "visual.metaphor.lens"],
  ["review-required", "governance", "visual.metaphor.lens"],
  ["approved", "governance", null],
  ["stale", "memory", "visual.metaphor.archive"],
  ["synchronizing", "relationship", "visual.metaphor.thread"],
  ["disconnected", "relationship", "visual.metaphor.bridge"],
  ["warning", "governance", null],
  ["error", "drift", null],
  ["success", "outcome", null],
  ["uncertain", "assessment", "visual.metaphor.lens"],
  ["deprecated", "memory", "visual.metaphor.archive"]
];

export const statusIcons = statusEntries.map(([name, concept, metaphorId]) => icon({
  id: `icon.status.${name}`,
  name: name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join(" "),
  category: "status",
  semanticPurpose: `Indicates ${name.replaceAll("-", " ")} status with text-first accessibility.`,
  associatedConcepts: [concept],
  associatedMetaphor: metaphorId,
  appropriateUsage: "Use with an explicit text label in status indicators, tables, cards, reports, and diagrams.",
  inappropriateUsage: "Do not rely on color alone or reuse as a generic decorative badge.",
  glyph: name
}));

export const participantIndicators = ["authority", "review-required", "delegated-scope", "governance-boundary"].map((name) => icon({
  id: `icon.participant.${name}`,
  name: name.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join(" "),
  category: "participant",
  semanticPurpose: `Participant marker for ${name.replaceAll("-", " ")}.`,
  associatedConcepts: ["authority", "responsibility", "governance"],
  associatedMetaphor: name === "governance-boundary" ? "visual.metaphor.bridge" : null,
  appropriateUsage: "Use as a secondary marker paired with human or AI participant icons and visible labels.",
  inappropriateUsage: "Do not use to rank humans over AI or AI over humans.",
  glyph: name
}));

export const icons = [...actionIcons, ...entityIcons, ...statusIcons, ...participantIndicators];

const illustrationDefaults = {
  owner,
  steward,
  version: visualAssetsVersion,
  lifecycle: "active",
  maturity: "stable",
  colorBehavior: "token-bound",
  themeBehavior: "light-dark-print-compatible",
  printBehavior: "grayscale-safe",
  licensing: "Correspondia proprietary visual asset, governed by repository license.",
  generationMethod: "programmatic vector source with human-authored metadata",
  humanReviewStatus: "reviewed-for-brand-accessibility-inclusion",
  aliases: [],
  deprecation: null,
  source: "generated-token-bound-svg"
};

function illustration(entry) {
  return { ...illustrationDefaults, ...entry };
}

export const illustrations = [
  illustration({ id: "illustration.foundation.organizational-correspondence", name: "Organizational Correspondence", family: "foundational-concept", purpose: "Explains alignment among intent, representation, decision, outcome, and learning.", associatedConcepts: ["correspondence", "intent", "representation", "learning"], associatedMetaphors: ["visual.metaphor.thread", "visual.metaphor.bridge"], audience: ["research", "executive", "product"], channels: ["website", "reports", "presentations"], aspectRatios: ["landscape", "wide-hero"], outputProfiles: ["website", "presentation", "report-section"], accessibilityText: "A calm thread links intent, representation, decision, outcome, and learning as connected organizational states." }),
  illustration({ id: "illustration.foundation.human-ai-governance", name: "Human and AI Governed Collaboration", family: "foundational-concept", purpose: "Shows humans and AI participants working through governed representations.", associatedConcepts: ["human-participation", "ai-participation", "governance"], associatedMetaphors: ["visual.metaphor.bridge", "visual.metaphor.network"], audience: ["executive", "product"], channels: ["website", "documentation", "presentations"], aspectRatios: ["landscape", "square"], outputProfiles: ["presentation", "article-header"], accessibilityText: "Human and AI participants are connected through a governed representation boundary with equal visual weight." }),
  illustration({ id: "illustration.foundation.organizational-memory", name: "Organizational Memory", family: "foundational-concept", purpose: "Represents living memory, provenance, and traceability.", associatedConcepts: ["memory", "evidence", "continuity"], associatedMetaphors: ["visual.metaphor.archive", "visual.metaphor.thread"], audience: ["research", "documentation"], channels: ["reports", "documentation", "blog"], aspectRatios: ["landscape", "compact-card"], outputProfiles: ["report-section", "documentation"], accessibilityText: "Records in an archive remain connected by a visible trace to current organizational learning." }),
  illustration({ id: "illustration.foundation.evidence-learning", name: "Evidence and Learning", family: "foundational-concept", purpose: "Shows evidence becoming organizational learning through review.", associatedConcepts: ["evidence", "learning", "assessment"], associatedMetaphors: ["visual.metaphor.lens", "visual.metaphor.thread"], audience: ["research", "executive"], channels: ["reports", "presentations"], aspectRatios: ["landscape"], outputProfiles: ["report-section", "presentation"], accessibilityText: "A focused review connects evidence to learning and adaptation." }),
  illustration({ id: "illustration.foundation.intent-execution", name: "Intent to Execution Continuity", family: "foundational-concept", purpose: "Explains continuity from intent to work and outcome.", associatedConcepts: ["intent", "outcome", "continuity"], associatedMetaphors: ["visual.metaphor.compass", "visual.metaphor.path"], audience: ["executive", "product"], channels: ["website", "presentations"], aspectRatios: ["wide-hero", "landscape"], outputProfiles: ["website", "presentation"], accessibilityText: "A restrained orientation marker guides a path from intent through execution to outcome." }),
  illustration({ id: "illustration.foundation.coherence-drift", name: "Coherence and Drift", family: "assessment-report", purpose: "Shows drift as a reviewable divergence rather than a decorative warning.", associatedConcepts: ["correspondence", "drift", "assessment"], associatedMetaphors: ["visual.metaphor.lens", "visual.metaphor.thread"], audience: ["reports", "product"], channels: ["product", "reports"], aspectRatios: ["landscape", "compact-card"], outputProfiles: ["report-section", "product-empty-state"], accessibilityText: "A lens frames a thread that begins aligned and then diverges, indicating reviewable drift." }),
  illustration({ id: "illustration.product.connect-repository", name: "Connect Repository", family: "product-explanation", purpose: "Supports repository connection and source authority setup.", associatedConcepts: ["repository", "evidence", "relationship"], associatedMetaphors: ["visual.metaphor.bridge", "visual.metaphor.archive"], audience: ["product"], channels: ["product", "documentation"], aspectRatios: ["square", "compact-card"], outputProfiles: ["product-empty-state", "documentation"], accessibilityText: "A governed bridge connects a repository record to Correspondia evidence." }),
  illustration({ id: "illustration.product.create-organization", name: "Create Organization", family: "product-onboarding", purpose: "Supports organization creation without implying an org chart.", associatedConcepts: ["organizational-structure", "intent", "governance"], associatedMetaphors: ["visual.metaphor.compass", "visual.metaphor.network"], audience: ["product"], channels: ["product"], aspectRatios: ["square", "landscape"], outputProfiles: ["product-empty-state"], accessibilityText: "A new organization is represented as an intent-oriented network with governed boundaries." }),
  illustration({ id: "illustration.product.empty-no-evidence", name: "No Evidence Yet", family: "empty-state", purpose: "Communicates missing evidence calmly without trivializing the state.", associatedConcepts: ["evidence", "assessment"], associatedMetaphors: ["visual.metaphor.lens", "visual.metaphor.archive"], audience: ["product"], channels: ["product"], aspectRatios: ["square", "compact-card"], outputProfiles: ["product-empty-state"], accessibilityText: "An empty evidence frame is ready for source material and review." }),
  illustration({ id: "illustration.product.synchronization-pending", name: "Synchronization Pending", family: "empty-state", purpose: "Shows synchronization as a traceable pending state.", associatedConcepts: ["relationship", "continuity"], associatedMetaphors: ["visual.metaphor.thread"], audience: ["product"], channels: ["product"], aspectRatios: ["compact-card"], outputProfiles: ["product-empty-state"], accessibilityText: "A partially drawn trace indicates synchronization is pending." }),
  illustration({ id: "illustration.editorial.operating-system-shift", name: "Operating System Shift Editorial Family", family: "editorial", purpose: "Provides editorial treatment for organizational operating-system shift themes.", associatedConcepts: ["organizational-intelligence", "adaptation", "governance"], associatedMetaphors: ["visual.metaphor.layer", "visual.metaphor.constellation"], audience: ["public", "research"], channels: ["blog", "website"], aspectRatios: ["article-header", "landscape"], outputProfiles: ["article-header"], accessibilityText: "Layered organizational representations shift into a clearer pattern of relationships." }),
  illustration({ id: "illustration.executive.adaptive-organization", name: "Adaptive Organization Executive Family", family: "executive-presentation", purpose: "Supports executive explanation of adaptive organizational architecture.", associatedConcepts: ["adaptation", "capability", "governance", "learning"], associatedMetaphors: ["visual.metaphor.constellation", "visual.metaphor.thread"], audience: ["executive"], channels: ["presentations", "reports"], aspectRatios: ["presentation", "wide-hero"], outputProfiles: ["presentation", "report-section"], accessibilityText: "Capabilities form an adaptive pattern connected by governance and learning traces." })
];

export const assetAudit = [
  { location: "packages/diagram-semantics-runtime/reference/", purpose: "Reference diagram manifests and SVG metadata", sourceFormat: "JSON/SVG", outputFormat: "JSON/SVG", consumers: ["design docs", "diagram runtime"], semanticRole: "diagram", visualStyle: "diagram language", accessibilityStatus: "generated sidecars", provenance: "DESIGN-0004B", licensing: "repository-owned", duplication: "none", consistency: "canonical", migrationPotential: "retain", legalUncertainty: "low", securityConcerns: "validated by diagram runtime" },
  { location: "packages/diagram-template-library/reference/generated/", purpose: "Canonical reference diagram templates", sourceFormat: "JSON", outputFormat: "JSON/Markdown", consumers: ["docs", "reports", "presentations"], semanticRole: "diagram template", visualStyle: "diagram language", accessibilityStatus: "generated accessibility records", provenance: "DESIGN-0004C", licensing: "repository-owned", duplication: "none", consistency: "canonical", migrationPotential: "retain", legalUncertainty: "low", securityConcerns: "validated by template runtime" },
  { location: "packages/components/", purpose: "Component integration surfaces", sourceFormat: "JavaScript/Markdown/CSS", outputFormat: "JS/CSS/JSON/Markdown", consumers: ["product", "website", "docs", "blog"], semanticRole: "component", visualStyle: "Calm Intelligence tokens", accessibilityStatus: "component validator", provenance: "DESIGN-0002", licensing: "repository-owned", duplication: "none", consistency: "canonical", migrationPotential: "integrate icons and illustrations", legalUncertainty: "low", securityConcerns: "no SVG assets before DESIGN-0003" },
  { location: "workspace asset scan", purpose: "Loose raster/social/photo/motion estate", sourceFormat: "none detected", outputFormat: "none detected", consumers: ["unknown"], semanticRole: "none", visualStyle: "none", accessibilityStatus: "none", provenance: "not applicable", licensing: "not applicable", duplication: "none detected", consistency: "not applicable", migrationPotential: "none", legalUncertainty: "none detected", securityConcerns: "none detected" }
];

export const consumerProofs = [
  { repository: "finnkina/correspondia-product", proof: "Participant icons, organization/workspace icons, repository/service icons, semantic status icons, and empty-state illustrations exposed through versioned package consumption contract.", status: "contract-ready", path: "packages/visual-assets/generated/PROOF-OF-CONSUMPTION.md" },
  { repository: "finnkina/Correspondia-WWW", proof: "Foundational concept illustration, platform/research illustration, and governed navigation/feature icons exposed through versioned package consumption contract.", status: "contract-ready", path: "packages/visual-assets/generated/PROOF-OF-CONSUMPTION.md" },
  { repository: "finnkina/correspondia-docs", proof: "Navigation/callout icons, conceptual illustration, and diagram integration guidance recorded for future docs implementation.", status: "foundation-contract", path: "packages/visual-assets/generated/PROOF-OF-CONSUMPTION.md" },
  { repository: "finnkina/correspondia-blog", proof: "Editorial illustration and metadata/category icon usage recorded for future blog implementation.", status: "foundation-contract", path: "packages/visual-assets/generated/PROOF-OF-CONSUMPTION.md" },
  { repository: "finnkina/correspondia-canon", proof: "Executive and research/publication visual usage recorded for reports, papers, and presentations.", status: "governance-record", path: "packages/visual-assets/generated/PROOF-OF-CONSUMPTION.md" }
];

export const release = {
  version: visualAssetsVersion,
  tag: "design-visual-assets-v0.1.0",
  status: "initial-stable",
  date: "2026-07-19",
  compatibility: {
    tokens: "DESIGN-0001 v0.1.0",
    components: "DESIGN-0002 v0.1.0",
    diagrams: "DESIGN-0004 through DESIGN-0004C",
    react: "framework-compatible exports generated for consumers",
    ssr: "static data and SVG strings contain no DOM access at import time"
  }
};
