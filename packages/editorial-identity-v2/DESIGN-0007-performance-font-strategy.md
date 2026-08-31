# Performance and Font Strategy

## Font delivery

- Use variable WOFF2 builds of Source Serif 4 (roman and italic) and Inter (roman).
- For Next.js, prefer `next/font/google` or self-hosted `next/font/local`; both generate preload and stable fallback metrics.
- Load only used axes: Source Serif 4 `wght` 400–600 and `opsz`; Inter `wght` 400–700.
- Subset by actual language requirements. Start with Latin/Latin Extended; add Greek/Cyrillic only when content requires them.
- Use `font-display: swap` with metric-compatible fallbacks and explicit size-adjust where self-hosted.
- Avoid page-level font imports and CSS `@import` in production.

## CLS and rendering

Font classes belong in the root layout and expose CSS variables. Display blocks have responsive max measures and no fixed height. Figures declare aspect ratio. Navigation and buttons have stable dimensions before fonts load.

## CSS architecture

- Semantic custom properties are the contract; page CSS consumes them.
- `editorial-v2.css` is layered after the existing foundation during migration.
- Tailwind may map to v2 variables, but raw palette values remain prohibited in page components.
- Existing component identifiers remain stable unless the migration map explicitly replaces them.

## Compatibility

The proof is framework-neutral HTML/CSS/JS. The target is current evergreen browsers and Next.js 16. No runtime font or component dependency is added to the core package.

## Budget guidance for WEB-0011

- Initial font transfer target: ≤ 180KB compressed across above-the-fold subsets.
- No blocking font stylesheet from a third-party origin in production.
- No new client component solely for visual styling.
- No layout shift from book covers, publication figures, navigation, or the operating loop.
