# Renderer Integration Contract

Renderers consume manifests and sidecars. They must preserve semantic IDs and resolve visual styling through the design system.

Renderers must not infer semantics from layout, introduce unregistered semantic meanings, silently repair invalid manifests, or embed raw style values in canonical manifests.

Renderer-specific layout engines remain downstream work.
