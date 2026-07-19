# Formal Artifact Semantic Model

Version: 0.1.0  
Status: active  
Owner: Correspondia Design Program  

## Required Fields

- `id`
- `artifactType`
- `title`
- `owner`
- `steward`
- `audience`
- `confidentiality`
- `lifecycle`
- `version`
- `language`
- `sections`
- `outputProfiles`
- `accessibility`
- `provenance`

## Optional Fields

- `subtitle`
- `date`
- `canonicalSources`
- `evidenceSources`
- `figures`
- `tables`
- `diagrams`
- `illustrations`
- `citations`
- `references`
- `appendices`
- `approvals`
- `revisionHistory`
- `renderer`
- `generatedOutputs`

## Prohibited Fields

- `rawColor`
- `hexColor`
- `fontFamilyOverride`
- `absolutePixelLayout`
- `rendererPrivateState`

The model separates content structure from rendering. Raw visual values are rejected because visual meaning must come through semantic tokens and governed asset references.
