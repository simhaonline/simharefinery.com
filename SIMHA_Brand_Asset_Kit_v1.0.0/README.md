# SIMHA — Corporate Brand Asset Kit v1.0.0

**Base artwork:** The four SIMHA logo images provided for this request. This is a **new SIMHA asset kit**, not a Predict-A-Trade recolor or a copy of the reference files. The reference README, manifest and QA report informed only the file structure and validation approach.

## Quick start

- General full logo on light surfaces: `svg/simha_horizontal_color.svg` or `png/simha_horizontal_color.png`
- General full logo on dark surfaces: `svg/simha_horizontal_dark.svg` or `png/simha_horizontal_dark.png`
- Stacked corporate identity: `svg/simha_primary-vertical_color.svg`
- Website/app navbar: `svg/simha_dashboard-header_light.svg` or `_dark.svg`
- Standalone lion: `svg/simha_lion_color.svg` (full-color) or `simha_lion_navy.svg`/`_black.svg`/`_white.svg`
- Browser icon: `favicons/simha_favicon.ico` and `favicons/simha_favicon.svg`
- App icons: `app-icons/png/` (64, 128, 180, 192, 256, 512, 1024 px)
- Brand graphics overview: `previews/simha_asset-overview.png`

## What's inside

| Directory | Contents |
| --- | --- |
| `source-originals/` | Supplied, unchanged SIMHA image files and source-faithful PNGs |
| `svg/` | Standalone traced-vector SVG logo compositions (no bitmap, text or font references) |
| `png/` | Transparent-background raster exports of each matching SVG master |
| `favicons/` | SVG master, multi-resolution ICO, 16/32/48/64 PNG variants |
| `app-icons/` | SVG master, transparent PNG sizes, an optional opaque iOS-style PNG |
| `social/` | Ready-to-use 1200 × 630 light/dark opaque social cards |
| `previews/` | Asset overview sheet (presentation only) |
| `web/` | CSS tokens, machine-readable source colors, HTML reference snippet |
| `BRAND_GUIDELINES.md` | Usage guidance and preservation rules |
| `QA_REPORT.md` | Technical validation checks |
| `MANIFEST.csv` | File size and SHA-256 hash index |

## Important source / vector details

The SIMHA supplied files are **raster art**. Production SVGs in this kit are **contour-traced vector reconstructions of those exact supplied shapes**, not original designer-owned editable vector files. They use self-contained filled paths and have no image or font links. At extreme enlargement or under close scrutiny, traced edges may differ minutely from an original Illustrator/AI artwork. When exact fidelity matters, the untouched user-provided sources are archived in `source-originals/`. For official large-format signage or print, an original authorized AI/EPS/SVG export is preferable if available.

The original vertical and horizontal files use slightly different RGB values. Both full corporate compositions retain their own sampled color palettes instead of silently standardizing and changing artwork. The convenience CSS tokens follow the horizontal logo.

**Background behavior:** SVG masters and logo PNGs are transparent. Social previews and the specially named `opaque-white` touch icon are intentionally opaque.

**Typography:** SIMHA wordmark and “Ingenuity | Agility | Tenacity” lettering are traced from your source artwork, never retyped. The source horizontal logo includes a circled © mark; it is retained in the complete horizontal master but not introduced into icon-only or wordmark-only compositions.

## Governance

- Treat `color` logo masters as the primary brand option; dark variants preserve lion colors while reversing navy typography to white.
- Use monochrome lions for printing, embossing, engraving, watermarks and very small implementations when needed.
- Do not redraw, replace font, distort, stretch, rotate or recolor the corporate mark arbitrarily.
- See `BRAND_GUIDELINES.md` for clear-space and minimum size recommendations.
