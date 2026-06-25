# Edgar Allan Brand Style — Tokens for the SDD Document

These are the exact values the docx builder uses. They are self-contained in this skill (no external
dependency). Do not substitute other colors or fonts — the brand system is fixed.

## Colors (hex, no `#` in docx)

| Token        | Hex      | Used for                                             |
|--------------|----------|------------------------------------------------------|
| blue         | 2B4EF0   | Accents, section-label dash, links, cover panel, H-rule |
| blue-dark    | 1A38D4   | (reserved)                                           |
| blue-pale    | EEF1FE   | Subtle fills, table header shading, callout backgrounds |
| cream        | FEFFF8   | Page / cover background feel (cover panel base)      |
| cream-dark   | F6F4EA   | Alternate table row striping                          |
| ink          | 111111   | Primary text, headings (never pure black 000000)      |
| ink-mid      | 555550   | Body copy, secondary text                             |
| ink-light    | 8A8880   | Labels, captions, metadata                            |
| white        | FFFFFF   | Cover text on blue, card text on blue                 |
| border       | E2DDD5   | All table borders and dividers (1px equivalent)       |
| amber        | E89B20   | Warning/risk emphasis (sparingly)                     |

### Rules
- Never pure black; use `ink` (111111).
- Never raw gray; use `ink-mid`, `ink-light`, or `border`.
- Blue is **accent only** — used for the cover panel, section-label dashes, the heading rule, links,
  and table-header shading. Never as a large fill behind body text.
- Text on blue/cover = white only. No reduced-opacity text.
- **Never use color for inline word emphasis** — use semibold (weight 600) instead.

## Typography

- **Primary font: Epilogue**, weights 400 and 600 only. (Builder falls back to a clean sans if
  Epilogue isn't installed in the renderer; the brand font is requested by name in the docx.)
- **Accent font: Petrona** (serif), italic — for pull quotes only.
- All headings use tight tracking (the docx approximates the brand's `-0.01em`).

### Type scale used in the SDD (docx half-point sizes in parentheses)
| Element            | pt  | weight | color    | notes                                  |
|--------------------|-----|--------|----------|----------------------------------------|
| Cover title        | 32  | 600    | white    | on blue cover panel                    |
| Cover subtitle     | 14  | 400    | white    |                                        |
| Section label      | 10  | 600    | blue     | ALL CAPS, letter-spaced, dash prefix   |
| H1 (section)       | 20  | 600    | ink      | blue bottom-rule under it              |
| H2 (subsection)    | 15  | 600    | ink      |                                        |
| H3                 | 12  | 600    | ink      |                                        |
| Body               | 11  | 400    | ink-mid  | line spacing ~1.5                      |
| Table header       | 10  | 600    | ink      | on blue-pale shading                   |
| Table cell         | 10  | 400    | ink-mid  |                                        |
| Caption / meta     | 9   | 600    | ink-light| letter-spaced                          |
| Pull quote         | 12  | 400 it | ink      | Petrona italic                         |

## Layout
- US Letter, 1-inch margins.
- Cover page: blue panel block holding the title/subtitle in white; the official EA wordmark PNG
  (white variant, `assets/ea-logo-white.png`) sits at the top of the panel.
- Page header: the EA wordmark PNG (blue variant, `assets/ea-logo-blue.png`) at small size on the
  left, document title on the right, thin border-colored rule beneath.
- Section labels: small uppercase blue text preceded by a short blue dash (mimics the brand's
  `20px × 2px` blue line before label text).
- Section headings (H1) get a thin blue bottom border rule.
- Tables: 1px `border`-colored borders, header row shaded `blue-pale`, alternate body rows shaded
  `cream-dark`, generous cell padding.
- Risk table may use `amber` text for High-impact cells.
- Footer: page number + document title in `ink-light`.
