# PH Debt Clock — V1.0 Brand Guidelines

## Approved direction: Fiscal Clock

The identity combines a two-horizontal-stroke Philippine peso symbol, a circular clock with silver tick marks, and a Solar Orange quarter arc ending in a bright indicator. The quarter arc is a brand element, not a measured debt ratio or time reading. The mark is independent and must not be presented as an official government seal.

## Palette

| Token | Hex | Use |
|---|---|---|
| Eclipse Black | `#050505` | Page and dark surfaces |
| Dark Steel | `#121212` | Cards and icon tile |
| Graphite | `#292929` | Borders |
| Solar Orange | `#FF4500` | Clock arc, accent |
| Titanium Grey | `#808080` | Secondary ring, external debt |
| Silver | `#E5E5E5` | Main type and peso mark |
| Bright Silver | `#F5F5F5` | Highlight |
| Accent Light | `#FF773D` | Glow and focus |

## Typography

Use the existing self-hosted Geist for website headings and interface text, and Geist Mono for numerical values. Keep the live wordmark as HTML text, with “PH” silver and “Debt Clock” orange. The standalone icon is entirely vector paths, with no font dependency. The social preview PNG uses Inter as a raster-only fallback because the exact local Geist files were not accessible during asset generation. No font binaries are included; retain the repository's existing Geist files and OFL license.

## Asset use

| File | Use |
|---|---|
| `assets/brand/logo.svg` | Transparent mark for dark backgrounds; display next to the existing HTML title |
| `assets/brand/logo-light.svg` | Transparent mark for light backgrounds |
| `favicon.svg` | Simplified browser tab mark; replaces provisional favicon |
| `assets/brand/logo-512.png` | Square profile or app icon, 512 × 512 |
| `assets/brand/og-image.png` | Evergreen social sharing graphic, 1200 × 630 |

Maintain the 1:1 aspect ratio of the icon; leave at least one eighth of its width as clearance from nearby elements. Use the full mark at 48px or larger when possible; use the simplified favicon at smaller sizes. Do not stretch, rotate, recolor or represent the arc as quantitative information. The approved glow is restrained in the vector and omitted in the small favicon for clarity. The image preview deliberately omits a changing debt figure, avoiding stale social metadata.

## Implementation status

This package contains new standalone production artwork derived from the approved visual concept, not cropped pieces of the concept board. It has not been applied to the website or pushed to GitHub. Browser, accessibility and public social-preview tests remain required. No trademark clearance has been performed.
