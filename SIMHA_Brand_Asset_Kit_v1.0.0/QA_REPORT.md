# SIMHA Brand Asset Kit — QA Report

**Result: PASS**

- Vector masters validated: **19**
- Generated transparent PNG exports validated: **28**
- Multi-layer favicon ICO sizes: **[(16, 16), (32, 32), (48, 48)]**
- Uploaded raster originals retained without modification: **4**
- Production SVGs are self-contained paths: no live text or raster images

## Vector master checks

| File | Path elements | SVG bytes |
| --- | ---: | ---: |
| `svg/simha_dashboard-header_dark.svg` | 9 | 7,197 |
| `svg/simha_wordmark_navy.svg` | 1 | 1,608 |
| `svg/simha_wordmark-tagline_navy.svg` | 2 | 5,897 |
| `svg/simha_lion_black.svg` | 1 | 2,964 |
| `svg/simha_wordmark-tagline_white.svg` | 2 | 5,898 |
| `svg/simha_primary-vertical_dark.svg` | 9 | 13,007 |
| `svg/simha_tagline_navy.svg` | 1 | 4,414 |
| `svg/simha_dashboard-header_light.svg` | 9 | 7,198 |
| `svg/simha_lion_navy.svg` | 1 | 2,963 |
| `svg/simha_primary-vertical_color.svg` | 9 | 13,008 |
| `svg/simha_lion_color.svg` | 8 | 5,714 |
| `svg/simha_lion_white.svg` | 1 | 2,964 |
| `svg/simha_horizontal_color.svg` | 9 | 10,422 |
| `svg/simha_wordmark_white.svg` | 1 | 1,609 |
| `svg/simha_horizontal_dark.svg` | 9 | 10,421 |
| `svg/simha_lion_original-monochrome-reference.svg` | 1 | 1,170 |
| `svg/simha_tagline_white.svg` | 1 | 4,415 |
| `favicons/simha_favicon.svg` | 8 | 5,714 |
| `app-icons/simha_app-icon.svg` | 8 | 5,714 |

## Raster geometry / alpha checks

| Asset | Size | Visible alpha bounds (left, top, right, bottom) |
| --- | --- | --- |
| `png/simha_horizontal_dark.png` | 2200 × 750 | (72, 36, 2114, 708) |
| `png/simha_dashboard-header_dark.png` | 1200 × 250 | (120, 22, 1093, 227) |
| `png/simha_lion_navy.png` | 1024 × 1024 | (203, 102, 820, 917) |
| `png/simha_primary-vertical_dark.png` | 1600 × 1600 | (133, 183, 1466, 1416) |
| `png/simha_wordmark-tagline_navy.png` | 1600 × 620 | (66, 60, 1539, 562) |
| `png/simha_tagline_navy.png` | 1600 × 220 | (67, 51, 1541, 174) |
| `png/simha_lion_original-monochrome-reference.png` | 1024 × 1024 | (233, 141, 785, 873) |
| `png/simha_wordmark_white.png` | 1600 × 430 | (66, 54, 1539, 380) |
| `png/simha_lion_black.png` | 1024 × 1024 | (203, 102, 820, 917) |
| `png/simha_lion_white.png` | 1024 × 1024 | (203, 102, 820, 917) |
| `png/simha_lion_color.png` | 1024 × 1024 | (203, 102, 820, 917) |
| `png/simha_wordmark-tagline_white.png` | 1600 × 620 | (66, 60, 1539, 562) |
| `png/simha_wordmark_navy.png` | 1600 × 430 | (66, 54, 1539, 380) |
| `png/simha_dashboard-header_light.png` | 1200 × 250 | (120, 22, 1093, 227) |
| `png/simha_horizontal_color.png` | 2200 × 750 | (72, 36, 2114, 708) |
| `png/simha_primary-vertical_color.png` | 1600 × 1600 | (133, 183, 1466, 1416) |
| `png/simha_tagline_white.png` | 1600 × 220 | (67, 51, 1541, 174) |
| `favicons/png/simha_favicon-64x64.png` | 64 × 64 | (12, 6, 52, 58) |
| `favicons/png/simha_favicon-32x32.png` | 32 × 32 | (6, 3, 26, 29) |
| `favicons/png/simha_favicon-16x16.png` | 16 × 16 | (3, 1, 13, 15) |
| `favicons/png/simha_favicon-48x48.png` | 48 × 48 | (9, 4, 39, 43) |
| `app-icons/png/simha_ios-touch-180_opaque-white.png` | 180 × 180 | (0, 0, 180, 180) |
| `app-icons/png/simha_app-icon-256x256.png` | 256 × 256 | (50, 25, 205, 230) |
| `app-icons/png/simha_app-icon-180x180.png` | 180 × 180 | (35, 18, 145, 162) |
| `app-icons/png/simha_app-icon-64x64.png` | 64 × 64 | (12, 6, 52, 58) |
| `app-icons/png/simha_app-icon-128x128.png` | 128 × 128 | (25, 12, 103, 115) |
| `app-icons/png/simha_app-icon-192x192.png` | 192 × 192 | (38, 19, 154, 172) |
| `app-icons/png/simha_app-icon-512x512.png` | 512 × 512 | (101, 51, 410, 459) |
| `app-icons/png/simha_app-icon-1024x1024.png` | 1024 × 1024 | (203, 102, 820, 917) |

## Scope notes

- Vector artwork is contour-traced from supplied PNG/JPG sources, not recovered original illustrator Bézier source files.
- Full-logo sources have small RGB palette variations. Separate layouts retain their respective source colors.
- Opaque social cards and the explicitly named opaque iOS touch icon are excluded from transparency checks.
- Visual sign-off is still advised before high-volume printing or signage.

## Failures

None. Automated checks passed.
