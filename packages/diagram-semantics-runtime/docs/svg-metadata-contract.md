# SVG Metadata Contract

Supported SVG enrichment requires an SVG root element, no scripts, no doctype, no entity declarations, and explicit manifest `svgElementMappings` for element-level binding.

The runtime adds accessibility title and description, root metadata, sidecar linkage, runtime version, registry version, and mapped `data-correspondia-*` attributes.

It does not claim support for arbitrary SVGs.
