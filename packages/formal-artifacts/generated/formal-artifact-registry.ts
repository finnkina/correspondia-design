export const formalArtifactRegistry = {
  "id": "registry.formal-artifacts",
  "version": "0.1.0",
  "status": "active",
  "owner": "Correspondia Design Program",
  "governedBy": [
    "DESIGN-0001B",
    "DESIGN-0001",
    "DESIGN-0002",
    "DESIGN-0003",
    "DESIGN-0004",
    "DESIGN-0004A",
    "DESIGN-0004B",
    "DESIGN-0004C",
    "DESIGN-0005"
  ],
  "artifactClasses": [
    {
      "id": "artifact.report",
      "name": "Report",
      "purpose": "Communicates evidence, findings, decisions, readiness, or operating state to a defined audience.",
      "boundaries": "A report may present conclusions but does not own factual evidence, organizational decisions, or publication approval."
    },
    {
      "id": "artifact.document",
      "name": "Document",
      "purpose": "Provides governed long-form communication such as memoranda, standards, charters, proposals, and briefs.",
      "boundaries": "A document represents canonical or working content; it is not the underlying organizational object unless explicitly declared elsewhere."
    },
    {
      "id": "artifact.publication",
      "name": "Publication",
      "purpose": "Supports research papers, working papers, literature reviews, book chapters, and publication packages.",
      "boundaries": "Publication templates do not replace research methodology, Harvard reference assurance, peer review, or journal-specific adaptation."
    },
    {
      "id": "artifact.presentation",
      "name": "Presentation",
      "purpose": "Supports narrative communication in meetings, executive settings, research talks, workshops, and commercial conversations.",
      "boundaries": "Presentations prioritize narrative progression and must not be treated as miniature documents."
    },
    {
      "id": "artifact.generated",
      "name": "Generated Artifact",
      "purpose": "Provides deterministic structure for runtime or semi-automated reports, exports, snapshots, and summaries.",
      "boundaries": "Generated artifacts must distinguish system-generated, human-reviewed, and approved content."
    }
  ],
  "lifecycleStates": [
    "proposed",
    "experimental",
    "approved",
    "active",
    "deprecated",
    "retired"
  ],
  "confidentialityLevels": [
    "public",
    "internal",
    "confidential",
    "restricted"
  ],
  "identifierStandard": {
    "artifactType": "artifact.<class>.<purpose>",
    "template": "template.<class>.<purpose>",
    "pageType": "layout.page.<purpose>",
    "slideType": "layout.slide.<purpose>",
    "primitive": "primitive.artifact.<purpose>",
    "outputProfile": "output.<medium>.<purpose>",
    "referenceArtifact": "reference.artifact.<audience>.<purpose>",
    "rejected": [
      "visual color names in identifiers",
      "repository-local prefixes without semantic meaning",
      "customer names in canonical template identifiers"
    ]
  },
  "semanticModel": {
    "requiredFields": [
      "id",
      "artifactType",
      "title",
      "owner",
      "steward",
      "audience",
      "confidentiality",
      "lifecycle",
      "version",
      "language",
      "sections",
      "outputProfiles",
      "accessibility",
      "provenance"
    ],
    "optionalFields": [
      "subtitle",
      "date",
      "canonicalSources",
      "evidenceSources",
      "figures",
      "tables",
      "diagrams",
      "illustrations",
      "citations",
      "references",
      "appendices",
      "approvals",
      "revisionHistory",
      "renderer",
      "generatedOutputs"
    ],
    "prohibitedFields": [
      "rawColor",
      "hexColor",
      "fontFamilyOverride",
      "absolutePixelLayout",
      "rendererPrivateState"
    ]
  },
  "pageTypes": [
    {
      "id": "layout.page.cover",
      "purpose": "Identifies the artifact, audience, confidentiality, version, and governing sources.",
      "density": "low",
      "required": [
        "title",
        "artifact metadata",
        "confidentiality marker"
      ],
      "accessibility": [
        "single H1 equivalent",
        "meaningful title",
        "decorative imagery marked as decorative"
      ]
    },
    {
      "id": "layout.page.executive-summary",
      "purpose": "Summarizes what matters, why it matters, evidence, decision needs, uncertainty, and next action.",
      "density": "medium",
      "required": [
        "summary statement",
        "key findings",
        "evidence references",
        "decision or recommendation"
      ],
      "accessibility": [
        "clear heading order",
        "non-color status labels"
      ]
    },
    {
      "id": "layout.page.standard-narrative",
      "purpose": "Presents governed prose with consistent headings, citations, figures, and evidence callouts.",
      "density": "medium",
      "required": [
        "section heading",
        "body content"
      ],
      "accessibility": [
        "logical heading level",
        "link purpose in context"
      ]
    },
    {
      "id": "layout.page.two-column-analysis",
      "purpose": "Compares claims, evidence, options, risks, or before-and-after states without hiding context.",
      "density": "medium",
      "required": [
        "comparison headings",
        "balanced entries"
      ],
      "accessibility": [
        "reading order matches visual order"
      ]
    },
    {
      "id": "layout.page.evidence",
      "purpose": "Pairs claim, source, verification status, confidence, freshness, caveat, and limitation.",
      "density": "medium-high",
      "required": [
        "claim",
        "evidence source",
        "verification status",
        "limitation"
      ],
      "accessibility": [
        "textual confidence marker",
        "source note"
      ]
    },
    {
      "id": "layout.page.full-width-diagram",
      "purpose": "Presents a canonical diagram with caption, semantic sidecar, source, and conformance status.",
      "density": "variable",
      "required": [
        "diagram",
        "caption",
        "source",
        "accessibility description"
      ],
      "accessibility": [
        "long description",
        "grayscale-safe encoding"
      ]
    },
    {
      "id": "layout.page.table",
      "purpose": "Presents structured tabular evidence, status, risk, reference, or decision data.",
      "density": "high",
      "required": [
        "table title",
        "column headings",
        "source note where evidence-bearing"
      ],
      "accessibility": [
        "header associations",
        "missing value labels",
        "units"
      ]
    },
    {
      "id": "layout.page.references",
      "purpose": "Presents citations and reference lists under the appropriate Canon bibliographic standard.",
      "density": "high",
      "required": [
        "reference entries",
        "citation standard"
      ],
      "accessibility": [
        "hanging indent represented structurally where supported"
      ]
    },
    {
      "id": "layout.page.revision-history",
      "purpose": "Records version, date, change summary, author, reviewer, and approval evidence.",
      "density": "medium",
      "required": [
        "version",
        "date",
        "change",
        "authority"
      ],
      "accessibility": [
        "table headers",
        "chronological order"
      ]
    }
  ],
  "slideTypes": [
    {
      "id": "layout.slide.title",
      "purpose": "Opens a deck with title, audience, date, version, and confidentiality.",
      "density": "low",
      "required": [
        "deck title",
        "audience",
        "version"
      ],
      "accessibility": [
        "unique slide title",
        "speaker-note context"
      ]
    },
    {
      "id": "layout.slide.opening-proposition",
      "purpose": "States the controlling argument or executive claim for the deck.",
      "density": "low",
      "required": [
        "proposition",
        "why it matters"
      ],
      "accessibility": [
        "minimum text size preserved"
      ]
    },
    {
      "id": "layout.slide.section-divider",
      "purpose": "Marks narrative transitions without adding document-like detail.",
      "density": "low",
      "required": [
        "section title"
      ],
      "accessibility": [
        "unique section title"
      ]
    },
    {
      "id": "layout.slide.insight",
      "purpose": "Presents one insight with supporting evidence and implication.",
      "density": "medium",
      "required": [
        "insight",
        "evidence",
        "implication"
      ],
      "accessibility": [
        "evidence stated textually"
      ]
    },
    {
      "id": "layout.slide.architecture",
      "purpose": "Shows a canonical diagram or architecture relationship with minimal explanatory copy.",
      "density": "medium",
      "required": [
        "diagram",
        "caption",
        "source"
      ],
      "accessibility": [
        "diagram long description"
      ]
    },
    {
      "id": "layout.slide.evidence",
      "purpose": "Presents evidence, confidence, limitation, freshness, and source.",
      "density": "medium",
      "required": [
        "claim",
        "evidence",
        "confidence",
        "source"
      ],
      "accessibility": [
        "confidence not color-only"
      ]
    },
    {
      "id": "layout.slide.recommendation",
      "purpose": "States recommendation, rationale, owner, timing, uncertainty, and decision need.",
      "density": "medium",
      "required": [
        "recommendation",
        "rationale",
        "decision required"
      ],
      "accessibility": [
        "clear reading order"
      ]
    },
    {
      "id": "layout.slide.roadmap",
      "purpose": "Shows time-bound phases, dependencies, ownership, and evidence requirements.",
      "density": "medium",
      "required": [
        "time structure",
        "phases",
        "dependencies"
      ],
      "accessibility": [
        "chronology stated in text"
      ]
    },
    {
      "id": "layout.slide.appendix-source-method",
      "purpose": "Documents sources, methods, definitions, and limits for auditability.",
      "density": "high",
      "required": [
        "sources",
        "method",
        "limitations"
      ],
      "accessibility": [
        "source text readable"
      ]
    }
  ],
  "outputProfiles": [
    {
      "id": "output.web.responsive-document",
      "medium": "web",
      "purpose": "Responsive reading for documentation, long-form pages, and reference artifacts.",
      "requirements": [
        "semantic headings",
        "responsive measure",
        "keyboard navigable links",
        "print stylesheet"
      ]
    },
    {
      "id": "output.pdf.screen",
      "medium": "pdf",
      "purpose": "Screen-optimized PDF with bookmarks and accessible reading order where renderer supports it.",
      "requirements": [
        "embedded metadata",
        "alt text inventory",
        "link preservation",
        "contrast"
      ]
    },
    {
      "id": "output.pdf.print",
      "medium": "pdf",
      "purpose": "Office and professional printing with stable margins, grayscale support, and low-ink behavior.",
      "requirements": [
        "print margins",
        "grayscale-safe semantics",
        "source notes",
        "font fallback policy"
      ]
    },
    {
      "id": "output.presentation.widescreen",
      "medium": "presentation",
      "purpose": "16:9 executive and research presentation projection.",
      "requirements": [
        "safe area",
        "minimum text size",
        "unique slide titles",
        "speaker-note support"
      ]
    },
    {
      "id": "output.document.standard",
      "medium": "document",
      "purpose": "Editable office-compatible document source or export where a renderer supports it.",
      "requirements": [
        "heading structure",
        "revision history",
        "confidentiality marker",
        "source-of-truth declaration"
      ]
    },
    {
      "id": "output.archive.accessible-text",
      "medium": "archive",
      "purpose": "Accessible text representation for long-term preservation and AI context.",
      "requirements": [
        "plain text fallback",
        "citation text",
        "diagram descriptions",
        "provenance"
      ]
    }
  ],
  "primitives": [
    {
      "id": "primitive.artifact.cover",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.title-block",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.metadata-panel",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.executive-summary",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.key-finding",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.recommendation-block",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.evidence-block",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.decision-block",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.risk-block",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.metric-block",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.callout",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.quote",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.figure",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.table",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.diagram",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.caption",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.source-note",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.footnote",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.appendix",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.revision-history",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.confidentiality-marker",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.page-footer",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    },
    {
      "id": "primitive.artifact.slide-footer",
      "lifecycle": "active",
      "owner": "Correspondia Design Program",
      "tokenPolicy": "semantic tokens only"
    }
  ],
  "templates": [
    {
      "id": "template.report.executive",
      "artifactType": "artifact.report",
      "name": "Executive Report",
      "purpose": "Executive Report template for executive communication.",
      "audience": [
        "executive"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.executive-summary",
        "layout.page.evidence",
        "layout.page.revision-history"
      ],
      "outputProfiles": [
        "output.web.responsive-document",
        "output.pdf.screen",
        "output.pdf.print"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.report.assessment",
      "artifactType": "artifact.report",
      "name": "Assessment Report",
      "purpose": "Assessment Report template for executive, research, delivery communication.",
      "audience": [
        "executive",
        "research",
        "delivery"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.executive-summary",
        "layout.page.evidence",
        "layout.page.full-width-diagram",
        "layout.page.references"
      ],
      "outputProfiles": [
        "output.web.responsive-document",
        "output.pdf.screen",
        "output.archive.accessible-text"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.report.operating-review",
      "artifactType": "artifact.report",
      "name": "Operating Review",
      "purpose": "Operating Review template for executive, operating communication.",
      "audience": [
        "executive",
        "operating"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.executive-summary",
        "layout.page.table",
        "layout.page.evidence"
      ],
      "outputProfiles": [
        "output.pdf.screen",
        "output.presentation.widescreen"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.report.audit-readiness",
      "artifactType": "artifact.report",
      "name": "Audit and Readiness Report",
      "purpose": "Audit and Readiness Report template for governance communication.",
      "audience": [
        "governance"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.evidence",
        "layout.page.table",
        "layout.page.revision-history"
      ],
      "outputProfiles": [
        "output.pdf.screen",
        "output.pdf.print"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.report.architecture",
      "artifactType": "artifact.report",
      "name": "Architecture Report",
      "purpose": "Architecture Report template for architecture communication.",
      "audience": [
        "architecture"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.standard-narrative",
        "layout.page.full-width-diagram",
        "layout.page.references"
      ],
      "outputProfiles": [
        "output.web.responsive-document",
        "output.pdf.screen"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.report.design",
      "artifactType": "artifact.report",
      "name": "Design Report",
      "purpose": "Design Report template for design communication.",
      "audience": [
        "design"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.standard-narrative",
        "layout.page.full-width-diagram",
        "layout.page.table"
      ],
      "outputProfiles": [
        "output.web.responsive-document",
        "output.pdf.screen"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.report.completion",
      "artifactType": "artifact.report",
      "name": "Implementation Completion Report",
      "purpose": "Implementation Completion Report template for implementation communication.",
      "audience": [
        "implementation"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.executive-summary",
        "layout.page.table",
        "layout.page.revision-history"
      ],
      "outputProfiles": [
        "output.web.responsive-document",
        "output.pdf.screen"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.document.strategy-memorandum",
      "artifactType": "artifact.document",
      "name": "Strategy Memorandum",
      "purpose": "Strategy Memorandum template for executive communication.",
      "audience": [
        "executive"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.executive-summary",
        "layout.page.standard-narrative",
        "layout.page.evidence"
      ],
      "outputProfiles": [
        "output.document.standard",
        "output.pdf.screen"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.document.architecture-decision",
      "artifactType": "artifact.document",
      "name": "Architecture Decision",
      "purpose": "Architecture Decision template for architecture communication.",
      "audience": [
        "architecture"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.standard-narrative",
        "layout.page.evidence",
        "layout.page.revision-history"
      ],
      "outputProfiles": [
        "output.web.responsive-document",
        "output.archive.accessible-text"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.document.policy-standard",
      "artifactType": "artifact.document",
      "name": "Policy or Standard",
      "purpose": "Policy or Standard template for governance communication.",
      "audience": [
        "governance"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.standard-narrative",
        "layout.page.table",
        "layout.page.revision-history"
      ],
      "outputProfiles": [
        "output.document.standard",
        "output.pdf.print"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.document.project-charter",
      "artifactType": "artifact.document",
      "name": "Project Charter",
      "purpose": "Project Charter template for project communication.",
      "audience": [
        "project"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.executive-summary",
        "layout.page.table"
      ],
      "outputProfiles": [
        "output.document.standard",
        "output.pdf.screen"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.document.proposal",
      "artifactType": "artifact.document",
      "name": "Proposal",
      "purpose": "Proposal template for commercial communication.",
      "audience": [
        "commercial"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.executive-summary",
        "layout.page.standard-narrative",
        "layout.page.table"
      ],
      "outputProfiles": [
        "output.pdf.screen",
        "output.presentation.widescreen"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.document.executive-brief",
      "artifactType": "artifact.document",
      "name": "Executive Brief",
      "purpose": "Executive Brief template for executive communication.",
      "audience": [
        "executive"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.executive-summary",
        "layout.page.evidence"
      ],
      "outputProfiles": [
        "output.pdf.screen",
        "output.archive.accessible-text"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.document.white-paper",
      "artifactType": "artifact.document",
      "name": "White Paper",
      "purpose": "White Paper template for public, executive communication.",
      "audience": [
        "public",
        "executive"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.standard-narrative",
        "layout.page.full-width-diagram",
        "layout.page.references"
      ],
      "outputProfiles": [
        "output.web.responsive-document",
        "output.pdf.screen",
        "output.pdf.print"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.publication.internal-research-manuscript",
      "artifactType": "artifact.publication",
      "name": "Internal Research Manuscript",
      "purpose": "Internal Research Manuscript template for research communication.",
      "audience": [
        "research"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.standard-narrative",
        "layout.page.full-width-diagram",
        "layout.page.references"
      ],
      "outputProfiles": [
        "output.document.standard",
        "output.archive.accessible-text"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.publication.working-paper",
      "artifactType": "artifact.publication",
      "name": "Working Paper or Literature Review",
      "purpose": "Working Paper or Literature Review template for research communication.",
      "audience": [
        "research"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.standard-narrative",
        "layout.page.evidence",
        "layout.page.references"
      ],
      "outputProfiles": [
        "output.document.standard",
        "output.pdf.screen"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.publication.summary",
      "artifactType": "artifact.publication",
      "name": "Publication Summary",
      "purpose": "Publication Summary template for research, public communication.",
      "audience": [
        "research",
        "public"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.executive-summary",
        "layout.page.standard-narrative"
      ],
      "outputProfiles": [
        "output.web.responsive-document",
        "output.pdf.screen"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.publication.book-chapter",
      "artifactType": "artifact.publication",
      "name": "Book Chapter",
      "purpose": "Book Chapter template for research, book communication.",
      "audience": [
        "research",
        "book"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.standard-narrative",
        "layout.page.references"
      ],
      "outputProfiles": [
        "output.document.standard",
        "output.pdf.print"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.presentation.executive-pitch",
      "artifactType": "artifact.presentation",
      "name": "Executive Pitch",
      "purpose": "Executive Pitch template for executive, commercial communication.",
      "audience": [
        "executive",
        "commercial"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.slide.title",
        "layout.slide.opening-proposition",
        "layout.slide.insight",
        "layout.slide.recommendation",
        "layout.slide.appendix-source-method"
      ],
      "outputProfiles": [
        "output.presentation.widescreen"
      ],
      "typographyProfile": "formal.presentation",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.presentation.operating-review",
      "artifactType": "artifact.presentation",
      "name": "Operating Review Presentation",
      "purpose": "Operating Review Presentation template for executive, operating communication.",
      "audience": [
        "executive",
        "operating"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.slide.title",
        "layout.slide.insight",
        "layout.slide.evidence",
        "layout.slide.roadmap",
        "layout.slide.appendix-source-method"
      ],
      "outputProfiles": [
        "output.presentation.widescreen"
      ],
      "typographyProfile": "formal.presentation",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.presentation.research",
      "artifactType": "artifact.presentation",
      "name": "Research Presentation",
      "purpose": "Research Presentation template for research communication.",
      "audience": [
        "research"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.slide.title",
        "layout.slide.opening-proposition",
        "layout.slide.architecture",
        "layout.slide.evidence",
        "layout.slide.appendix-source-method"
      ],
      "outputProfiles": [
        "output.presentation.widescreen"
      ],
      "typographyProfile": "formal.presentation",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.presentation.project-kickoff",
      "artifactType": "artifact.presentation",
      "name": "Project Kickoff",
      "purpose": "Project Kickoff template for project communication.",
      "audience": [
        "project"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.slide.title",
        "layout.slide.opening-proposition",
        "layout.slide.roadmap",
        "layout.slide.recommendation"
      ],
      "outputProfiles": [
        "output.presentation.widescreen"
      ],
      "typographyProfile": "formal.presentation",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.presentation.team-alignment",
      "artifactType": "artifact.presentation",
      "name": "Team Alignment",
      "purpose": "Team Alignment template for operating communication.",
      "audience": [
        "operating"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.slide.title",
        "layout.slide.insight",
        "layout.slide.roadmap",
        "layout.slide.recommendation"
      ],
      "outputProfiles": [
        "output.presentation.widescreen"
      ],
      "typographyProfile": "formal.presentation",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.presentation.workshop",
      "artifactType": "artifact.presentation",
      "name": "Workshop Deck",
      "purpose": "Workshop Deck template for facilitation communication.",
      "audience": [
        "facilitation"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.slide.title",
        "layout.slide.section-divider",
        "layout.slide.insight",
        "layout.slide.appendix-source-method"
      ],
      "outputProfiles": [
        "output.presentation.widescreen"
      ],
      "typographyProfile": "formal.presentation",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.presentation.product-overview",
      "artifactType": "artifact.presentation",
      "name": "Product or Platform Overview",
      "purpose": "Product or Platform Overview template for product, commercial communication.",
      "audience": [
        "product",
        "commercial"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.slide.title",
        "layout.slide.opening-proposition",
        "layout.slide.architecture",
        "layout.slide.recommendation"
      ],
      "outputProfiles": [
        "output.presentation.widescreen"
      ],
      "typographyProfile": "formal.presentation",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.presentation.design-partner",
      "artifactType": "artifact.presentation",
      "name": "Design-Partner Presentation",
      "purpose": "Design-Partner Presentation template for commercial, research communication.",
      "audience": [
        "commercial",
        "research"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.slide.title",
        "layout.slide.opening-proposition",
        "layout.slide.insight",
        "layout.slide.roadmap",
        "layout.slide.appendix-source-method"
      ],
      "outputProfiles": [
        "output.presentation.widescreen"
      ],
      "typographyProfile": "formal.presentation",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.generated.correspondence-assessment",
      "artifactType": "artifact.generated",
      "name": "Correspondence Assessment",
      "purpose": "Correspondence Assessment template for assessment communication.",
      "audience": [
        "assessment"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.executive-summary",
        "layout.page.evidence",
        "layout.page.full-width-diagram"
      ],
      "outputProfiles": [
        "output.web.responsive-document",
        "output.pdf.screen",
        "output.archive.accessible-text"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.generated.evidence-finding-report",
      "artifactType": "artifact.generated",
      "name": "Evidence and Finding Report",
      "purpose": "Evidence and Finding Report template for assessment communication.",
      "audience": [
        "assessment"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.evidence",
        "layout.page.table"
      ],
      "outputProfiles": [
        "output.web.responsive-document",
        "output.archive.accessible-text"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.generated.recommendation-summary",
      "artifactType": "artifact.generated",
      "name": "Recommendation Summary",
      "purpose": "Recommendation Summary template for executive, assessment communication.",
      "audience": [
        "executive",
        "assessment"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.executive-summary",
        "layout.page.evidence"
      ],
      "outputProfiles": [
        "output.pdf.screen",
        "output.archive.accessible-text"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    },
    {
      "id": "template.generated.operational-snapshot",
      "artifactType": "artifact.generated",
      "name": "Operational Snapshot",
      "purpose": "Operational Snapshot template for operating communication.",
      "audience": [
        "operating"
      ],
      "requiredSections": [
        "title",
        "context",
        "evidence or rationale",
        "implications",
        "sources"
      ],
      "optionalSections": [
        "appendix",
        "revision history",
        "methods",
        "risk",
        "recommendations"
      ],
      "prohibitedSections": [
        "ungoverned visual styling",
        "unsupported claims without source boundary"
      ],
      "pageOrSlideTypes": [
        "layout.page.cover",
        "layout.page.table",
        "layout.page.evidence"
      ],
      "outputProfiles": [
        "output.web.responsive-document",
        "output.pdf.screen"
      ],
      "typographyProfile": "formal.document",
      "visualAssetRules": [
        "Use DESIGN-0003 governed icons and illustrations only.",
        "Record visual asset identifiers when used."
      ],
      "diagramRules": [
        "Use DESIGN-0004C templates and DESIGN-0004A semantics where diagrams appear."
      ],
      "evidenceRequirements": [
        "Declare evidence state or explicitly mark evidence not applicable."
      ],
      "citationRequirements": [
        "Use existing Canon or publication reference standards; do not create local citation styles."
      ],
      "accessibilityRequirements": [
        "heading or title structure",
        "alt text for figures",
        "color-independent meaning",
        "source notes"
      ],
      "metadataRequirements": [
        "owner",
        "steward",
        "version",
        "lifecycle",
        "confidentiality",
        "provenance"
      ],
      "confidentialitySupport": [
        "public",
        "internal",
        "confidential",
        "restricted"
      ],
      "parameterization": [
        "audience",
        "confidentiality",
        "version",
        "date",
        "source set"
      ],
      "adaptationLimits": [
        "May change content and evidence; may not change semantic section obligations or token policy without versioned template change."
      ],
      "examples": [],
      "antiPatterns": [
        "decorative template cloning",
        "slide-as-document density",
        "untraceable evidence",
        "raw visual values"
      ],
      "owner": "Correspondia Design Program",
      "steward": "Design System Steward",
      "lifecycle": "active",
      "version": "0.1.0"
    }
  ],
  "rendererAdapters": [
    {
      "id": "renderer.markdown-preview",
      "lifecycle": "active",
      "input": "formal artifact manifest plus Markdown content sections",
      "output": [
        "Markdown preview",
        "accessible text export"
      ],
      "supported": [
        "headings",
        "sections",
        "source notes",
        "diagram references",
        "evidence blocks"
      ],
      "unsupported": [
        "tagged PDF",
        "native PPTX",
        "native DOCX"
      ],
      "determinism": "deterministic with sorted registries and stable timestamps supplied by manifest"
    },
    {
      "id": "renderer.html-preview",
      "lifecycle": "experimental",
      "input": "formal artifact manifest",
      "output": [
        "static HTML preview"
      ],
      "supported": [
        "semantic layout preview",
        "tokens through CSS variable references",
        "screen accessibility checks"
      ],
      "unsupported": [
        "pagination exactness",
        "office metadata inspection"
      ],
      "determinism": "deterministic for generated reference previews"
    },
    {
      "id": "renderer.pdf-contract",
      "lifecycle": "approved",
      "input": "validated manifest and template",
      "output": [
        "screen PDF",
        "print PDF"
      ],
      "supported": [
        "profile requirements",
        "metadata requirements",
        "accessibility contract"
      ],
      "unsupported": [
        "repository-native PDF generation until a deterministic renderer is selected"
      ],
      "determinism": "contract defined; generation support deferred to renderer-specific adoption"
    },
    {
      "id": "renderer.presentation-contract",
      "lifecycle": "approved",
      "input": "validated manifest and presentation template",
      "output": [
        "widescreen presentation",
        "accessible speaker-note export"
      ],
      "supported": [
        "slide types",
        "safe areas",
        "source handling",
        "accessibility contract"
      ],
      "unsupported": [
        "repository-native PPTX generation until a deterministic renderer is selected"
      ],
      "determinism": "contract defined; generation support deferred to renderer-specific adoption"
    }
  ],
  "referenceArtifacts": [
    {
      "id": "reference.artifact.executive.company-overview",
      "templateId": "template.report.executive",
      "title": "Correspondia Executive Company Overview",
      "audience": "Executive",
      "lifecycle": "active",
      "version": "0.1.0",
      "confidentiality": "internal",
      "contentSources": [
        "Correspondia Canon",
        "Correspondia Design System"
      ],
      "diagramSources": [
        "DESIGN-0004C diagram templates where applicable"
      ],
      "illustrationSources": [
        "DESIGN-0003 governed visual assets where applicable"
      ],
      "citationData": "Canon references or Harvard references required where claims use scholarly sources.",
      "accessibilityMetadata": [
        "semantic headings",
        "alt text requirement",
        "source notes",
        "color-independent status"
      ],
      "generatedOutputs": [
        "Markdown preview",
        "HTML preview",
        "PDF preview"
      ],
      "provenance": {
        "designIssue": "DESIGN-0005",
        "packageVersion": "0.1.0"
      }
    },
    {
      "id": "reference.artifact.executive.design-partner-presentation",
      "templateId": "template.presentation.design-partner",
      "title": "Executive Discovery and Design-Partner Presentation",
      "audience": "Executive",
      "lifecycle": "active",
      "version": "0.1.0",
      "confidentiality": "internal",
      "contentSources": [
        "Correspondia Canon",
        "Correspondia Design System"
      ],
      "diagramSources": [
        "DESIGN-0004C diagram templates where applicable"
      ],
      "illustrationSources": [
        "DESIGN-0003 governed visual assets where applicable"
      ],
      "citationData": "Canon references or Harvard references required where claims use scholarly sources.",
      "accessibilityMetadata": [
        "semantic headings",
        "alt text requirement",
        "source notes",
        "color-independent status"
      ],
      "generatedOutputs": [
        "Markdown preview",
        "HTML preview",
        "Presentation outline"
      ],
      "provenance": {
        "designIssue": "DESIGN-0005",
        "packageVersion": "0.1.0"
      }
    },
    {
      "id": "reference.artifact.commercial.ai-native-os-sprint",
      "templateId": "template.document.proposal",
      "title": "AI-Native Operating System Sprint Overview",
      "audience": "Commercial",
      "lifecycle": "active",
      "version": "0.1.0",
      "confidentiality": "internal",
      "contentSources": [
        "Correspondia Canon",
        "Correspondia Design System"
      ],
      "diagramSources": [
        "DESIGN-0004C diagram templates where applicable"
      ],
      "illustrationSources": [
        "DESIGN-0003 governed visual assets where applicable"
      ],
      "citationData": "Canon references or Harvard references required where claims use scholarly sources.",
      "accessibilityMetadata": [
        "semantic headings",
        "alt text requirement",
        "source notes",
        "color-independent status"
      ],
      "generatedOutputs": [
        "Markdown preview",
        "HTML preview",
        "PDF preview"
      ],
      "provenance": {
        "designIssue": "DESIGN-0005",
        "packageVersion": "0.1.0"
      }
    },
    {
      "id": "reference.artifact.assessment.organizational-correspondence",
      "templateId": "template.generated.correspondence-assessment",
      "title": "Organizational Correspondence Assessment Report",
      "audience": "Assessment",
      "lifecycle": "active",
      "version": "0.1.0",
      "confidentiality": "internal",
      "contentSources": [
        "Correspondia Canon",
        "Correspondia Design System"
      ],
      "diagramSources": [
        "DESIGN-0004C diagram templates where applicable"
      ],
      "illustrationSources": [
        "DESIGN-0003 governed visual assets where applicable"
      ],
      "citationData": "Canon references or Harvard references required where claims use scholarly sources.",
      "accessibilityMetadata": [
        "semantic headings",
        "alt text requirement",
        "source notes",
        "color-independent status"
      ],
      "generatedOutputs": [
        "Markdown preview",
        "HTML preview",
        "PDF preview"
      ],
      "provenance": {
        "designIssue": "DESIGN-0005",
        "packageVersion": "0.1.0"
      }
    },
    {
      "id": "reference.artifact.architecture.okk",
      "templateId": "template.report.architecture",
      "title": "Organizational Knowledge Kernel Architecture Document",
      "audience": "Architecture",
      "lifecycle": "active",
      "version": "0.1.0",
      "confidentiality": "internal",
      "contentSources": [
        "Correspondia Canon",
        "Correspondia Design System"
      ],
      "diagramSources": [
        "DESIGN-0004C diagram templates where applicable"
      ],
      "illustrationSources": [
        "DESIGN-0003 governed visual assets where applicable"
      ],
      "citationData": "Canon references or Harvard references required where claims use scholarly sources.",
      "accessibilityMetadata": [
        "semantic headings",
        "alt text requirement",
        "source notes",
        "color-independent status"
      ],
      "generatedOutputs": [
        "Markdown preview",
        "HTML preview",
        "PDF preview"
      ],
      "provenance": {
        "designIssue": "DESIGN-0005",
        "packageVersion": "0.1.0"
      }
    },
    {
      "id": "reference.artifact.operating.review-presentation",
      "templateId": "template.presentation.operating-review",
      "title": "Operating Review Presentation",
      "audience": "Operating",
      "lifecycle": "active",
      "version": "0.1.0",
      "confidentiality": "internal",
      "contentSources": [
        "Correspondia Canon",
        "Correspondia Design System"
      ],
      "diagramSources": [
        "DESIGN-0004C diagram templates where applicable"
      ],
      "illustrationSources": [
        "DESIGN-0003 governed visual assets where applicable"
      ],
      "citationData": "Canon references or Harvard references required where claims use scholarly sources.",
      "accessibilityMetadata": [
        "semantic headings",
        "alt text requirement",
        "source notes",
        "color-independent status"
      ],
      "generatedOutputs": [
        "Markdown preview",
        "HTML preview",
        "Presentation outline"
      ],
      "provenance": {
        "designIssue": "DESIGN-0005",
        "packageVersion": "0.1.0"
      }
    },
    {
      "id": "reference.artifact.executive.strategy-memorandum",
      "templateId": "template.document.strategy-memorandum",
      "title": "Strategy Memorandum",
      "audience": "Executive",
      "lifecycle": "active",
      "version": "0.1.0",
      "confidentiality": "internal",
      "contentSources": [
        "Correspondia Canon",
        "Correspondia Design System"
      ],
      "diagramSources": [
        "DESIGN-0004C diagram templates where applicable"
      ],
      "illustrationSources": [
        "DESIGN-0003 governed visual assets where applicable"
      ],
      "citationData": "Canon references or Harvard references required where claims use scholarly sources.",
      "accessibilityMetadata": [
        "semantic headings",
        "alt text requirement",
        "source notes",
        "color-independent status"
      ],
      "generatedOutputs": [
        "Markdown preview",
        "HTML preview",
        "PDF preview"
      ],
      "provenance": {
        "designIssue": "DESIGN-0005",
        "packageVersion": "0.1.0"
      }
    },
    {
      "id": "reference.artifact.research.internal-manuscript",
      "templateId": "template.publication.internal-research-manuscript",
      "title": "Research-Paper Internal Manuscript",
      "audience": "Research",
      "lifecycle": "active",
      "version": "0.1.0",
      "confidentiality": "internal",
      "contentSources": [
        "Correspondia Canon",
        "Correspondia Design System"
      ],
      "diagramSources": [
        "DESIGN-0004C diagram templates where applicable"
      ],
      "illustrationSources": [
        "DESIGN-0003 governed visual assets where applicable"
      ],
      "citationData": "Canon references or Harvard references required where claims use scholarly sources.",
      "accessibilityMetadata": [
        "semantic headings",
        "alt text requirement",
        "source notes",
        "color-independent status"
      ],
      "generatedOutputs": [
        "Markdown preview",
        "HTML preview",
        "PDF preview"
      ],
      "provenance": {
        "designIssue": "DESIGN-0005",
        "packageVersion": "0.1.0"
      }
    },
    {
      "id": "reference.artifact.research.publication-summary",
      "templateId": "template.publication.summary",
      "title": "Research-Publication Summary",
      "audience": "Research",
      "lifecycle": "active",
      "version": "0.1.0",
      "confidentiality": "internal",
      "contentSources": [
        "Correspondia Canon",
        "Correspondia Design System"
      ],
      "diagramSources": [
        "DESIGN-0004C diagram templates where applicable"
      ],
      "illustrationSources": [
        "DESIGN-0003 governed visual assets where applicable"
      ],
      "citationData": "Canon references or Harvard references required where claims use scholarly sources.",
      "accessibilityMetadata": [
        "semantic headings",
        "alt text requirement",
        "source notes",
        "color-independent status"
      ],
      "generatedOutputs": [
        "Markdown preview",
        "HTML preview",
        "PDF preview"
      ],
      "provenance": {
        "designIssue": "DESIGN-0005",
        "packageVersion": "0.1.0"
      }
    },
    {
      "id": "reference.artifact.design.design-system-report",
      "templateId": "template.report.design",
      "title": "Design-System Report",
      "audience": "Design",
      "lifecycle": "active",
      "version": "0.1.0",
      "confidentiality": "internal",
      "contentSources": [
        "Correspondia Canon",
        "Correspondia Design System"
      ],
      "diagramSources": [
        "DESIGN-0004C diagram templates where applicable"
      ],
      "illustrationSources": [
        "DESIGN-0003 governed visual assets where applicable"
      ],
      "citationData": "Canon references or Harvard references required where claims use scholarly sources.",
      "accessibilityMetadata": [
        "semantic headings",
        "alt text requirement",
        "source notes",
        "color-independent status"
      ],
      "generatedOutputs": [
        "Markdown preview",
        "HTML preview",
        "PDF preview"
      ],
      "provenance": {
        "designIssue": "DESIGN-0005",
        "packageVersion": "0.1.0"
      }
    },
    {
      "id": "reference.artifact.implementation.completion-report",
      "templateId": "template.report.completion",
      "title": "Implementation Completion Report",
      "audience": "Implementation",
      "lifecycle": "active",
      "version": "0.1.0",
      "confidentiality": "internal",
      "contentSources": [
        "Correspondia Canon",
        "Correspondia Design System"
      ],
      "diagramSources": [
        "DESIGN-0004C diagram templates where applicable"
      ],
      "illustrationSources": [
        "DESIGN-0003 governed visual assets where applicable"
      ],
      "citationData": "Canon references or Harvard references required where claims use scholarly sources.",
      "accessibilityMetadata": [
        "semantic headings",
        "alt text requirement",
        "source notes",
        "color-independent status"
      ],
      "generatedOutputs": [
        "Markdown preview",
        "HTML preview",
        "PDF preview"
      ],
      "provenance": {
        "designIssue": "DESIGN-0005",
        "packageVersion": "0.1.0"
      }
    },
    {
      "id": "reference.artifact.product.platform-overview",
      "templateId": "template.presentation.product-overview",
      "title": "Product and Platform Overview Presentation",
      "audience": "Product",
      "lifecycle": "active",
      "version": "0.1.0",
      "confidentiality": "internal",
      "contentSources": [
        "Correspondia Canon",
        "Correspondia Design System"
      ],
      "diagramSources": [
        "DESIGN-0004C diagram templates where applicable"
      ],
      "illustrationSources": [
        "DESIGN-0003 governed visual assets where applicable"
      ],
      "citationData": "Canon references or Harvard references required where claims use scholarly sources.",
      "accessibilityMetadata": [
        "semantic headings",
        "alt text requirement",
        "source notes",
        "color-independent status"
      ],
      "generatedOutputs": [
        "Markdown preview",
        "HTML preview",
        "Presentation outline"
      ],
      "provenance": {
        "designIssue": "DESIGN-0005",
        "packageVersion": "0.1.0"
      }
    }
  ],
  "migrationInventory": [
    {
      "artifact": "correspondia-canon research papers",
      "currentType": "publication",
      "templateCandidate": "publication templates",
      "disposition": "partial migration",
      "nextAction": "DESIGN-0006 publication migration"
    },
    {
      "artifact": "correspondia-canon Paper 004 publication package",
      "currentType": "publication",
      "templateCandidate": "internal research manuscript",
      "disposition": "canonical candidate",
      "nextAction": "publication workflow review"
    },
    {
      "artifact": "Correspondia design reports",
      "currentType": "report",
      "templateCandidate": "design report",
      "disposition": "direct migration",
      "nextAction": "design-system adoption"
    },
    {
      "artifact": "architecture completion reports",
      "currentType": "report",
      "templateCandidate": "completion report",
      "disposition": "direct migration",
      "nextAction": "architecture governance adoption"
    },
    {
      "artifact": "OKK architecture documents",
      "currentType": "document/report",
      "templateCandidate": "architecture report",
      "disposition": "canonical candidate",
      "nextAction": "architecture reference formatting"
    },
    {
      "artifact": "commercial discovery materials",
      "currentType": "presentation/document",
      "templateCandidate": "design-partner presentation",
      "disposition": "content restructuring required",
      "nextAction": "commercial template adoption"
    },
    {
      "artifact": "product exported report concepts",
      "currentType": "generated",
      "templateCandidate": "operational snapshot",
      "disposition": "requires renderer work",
      "nextAction": "future product adoption"
    },
    {
      "artifact": "historical ad hoc PDFs",
      "currentType": "mixed",
      "templateCandidate": "varies",
      "disposition": "historical retention",
      "nextAction": "source recovery before migration"
    }
  ],
  "acceptanceEvidence": [
    "Formal-artifact architecture documented",
    "Artifact taxonomy approved through registry and generated catalog",
    "Semantic artifact model expressed in schema and validator",
    "Stable identifier standards documented",
    "Document and presentation languages documented",
    "Page and slide type systems generated from registry",
    "Typography and color standards reference DESIGN-0001 tokens and approved type philosophy",
    "Diagram integration references DESIGN-0004C and conformance sidecars",
    "Visual asset integration references DESIGN-0003 governed assets",
    "Evidence and citation standards integrated without replacing publication governance",
    "Accessibility requirements validated at manifest and template level",
    "Output profiles cover web, PDF contract, print contract, presentation, document, and archive",
    "Template registry is machine-readable and validated",
    "Minimum viable template set implemented",
    "Reference artifacts include source manifests and deterministic previews",
    "CI validation script added to package test flow",
    "Migration backlog and governance documented"
  ]
} as const;
