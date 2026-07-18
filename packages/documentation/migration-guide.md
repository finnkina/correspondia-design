# Migration Guide

## From Ad Hoc Design

1. Inventory existing colors, fonts, spacing, and state indicators.
2. Map each visual choice to a semantic token.
3. Replace raw values with CSS variables or TypeScript tokens.
4. Validate contrast, print behavior, and reduced-motion behavior.
5. Record any missing semantic role as a design-system change request.

## From Future Legacy Versions

Breaking token changes require a major version. Additive tokens require minor versions. Patch releases may correct documentation, export bugs, or accessibility defects without changing semantic meaning.

