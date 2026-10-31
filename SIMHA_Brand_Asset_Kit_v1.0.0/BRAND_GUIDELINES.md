# SIMHA Brand Guidelines — Logo Asset Kit

## 1. Approved source references and hierarchy

The asset kit derives from the supplied SIMHA imagery: full multicolor vertical logo, multicolor horizontal logo with tagline and © symbol, multicolor lion reference, and black-and-white lion reference. The official name is **SIMHA**. The supplied tagline is **Ingenuity | Agility | Tenacity**.

The color logo remains the main identity. The isolated multicolor lion functions as the standalone brand symbol. Monochrome icons are implementation variants, not a redesign.

## 2. Usage by environment

| Environment | Asset | Canvas treatment |
| --- | --- | --- |
| Light web pages / presentations | `simha_horizontal_color` | Transparent on white/light neutral |
| Dark website / presentation | `simha_horizontal_dark` | Transparent on dark navy/black; wordmark and tagline reverse to white |
| Formal stacked corporate logo | `simha_primary-vertical_color` | Transparent on white |
| Dark formal usage | `simha_primary-vertical_dark` | Transparent on dark; lettering reversed |
| Admin bar or narrow header | `simha_dashboard-header_light` / `_dark` | Compact icon + wordmark |
| Profile / avatar / mobile | `simha_lion_color` | Symbol only |
| One-color manufacturing | `simha_lion_navy`, `_black`, `_white` | Use one suitable contrasting ink |
| Tiny browser area | `favicons/*` | Symbol only — never force tiny tagline |

## 3. Corporate colors

Below are dominant RGB colors sampled from the **supplied horizontal logo file**, not newly invented colors:

| Name | HEX | RGB |
| --- | --- | --- |
| Corporate navy | `#2E3761` | (46, 55, 97) |
| Gold | `#FBBA03` | (251, 186, 3) |
| Yellow | `#E8E006` | (232, 224, 6) |
| Green | `#88BD31` | (136, 189, 49) |
| Turquoise | `#16A7B5` | (22, 167, 181) |
| Orange | `#F18D58` | (241, 141, 88) |
| Blue | `#156BA6` | (21, 107, 166) |

The **supplied vertical logo** uses a similar but not identical palette, including navy `#344069`. Do not apply the table as a recoloring instruction to existing supplied logos; master variants preserve each source's actual channel values.

## 4. Clear space and minimum sizes

- Maintain at least **10% of logo width** as clear space around full lockups in surrounding layouts.
- Icon-only assets are optically centered with built-in clear space in the square viewBox.
- Recommendation (not part of the original supplied brand standards): horizontal full logo minimum about **240 px wide** for web; primary vertical about **160 px wide**; icon-only favicons may be 16 px, but the detailed lion is clearer at 32 px and above.
- At small sizes, **never use the tagline** if it becomes unreadable; use a compact header or icon-only asset instead.

## 5. Do / don't

**Do:** preserve exact overall proportions, use approved clear-space artwork, choose white lettering on dark surfaces, use supplied line art for one-color applications, and retain transparent masters for flexible placement.

**Don't:** substitute fonts for the wordmark, stretch horizontally/vertically, rotate the lion, add artificial gradients/bevels/outlines, drop or rearrange the colored polygons, change the tagline, or claim traced vectors are the original designer's editable vector source.

## 6. Consistent naming

- `_color` = original multicolor lion plus dark navy copy, placed on transparent background.
- `_dark` = original multicolor lion plus **white** lettering for dark backgrounds; canvas stays transparent.
- `_navy`, `_black`, `_white` = single-color icon or typography.
- `source-originals/` = unchanged provided files and faithful unmodified PNG copies.

## 7. Delivery & QA

All `svg/` and favicon/app icon SVGs are standalone paths with no `<text>`, `<image>`, or external font/image references. Asset dimensions, alpha bounds and format checks are recorded in `QA_REPORT.md`. Per-file SHA-256 checksums appear in `MANIFEST.csv`.
