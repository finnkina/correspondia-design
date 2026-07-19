# Visual Asset Migration Guide

Status: active  
Version: 0.1.0  
Source: DESIGN-0003

Broad repository-wide migration belongs to DESIGN-0006. DESIGN-0003 establishes canonical replacements and proof contracts. Consumers should migrate from arbitrary local icons and one-off visuals to registry-backed assets one surface at a time.

| location | action | risk | note |
| --- | --- | --- | --- |
| packages/diagram-semantics-runtime/reference/ | retain | low | validated by diagram runtime |
| packages/diagram-template-library/reference/generated/ | retain | low | validated by template runtime |
| packages/components/ | integrate icons and illustrations | low | no SVG assets before DESIGN-0003 |
| workspace asset scan | none | none detected | none detected |
