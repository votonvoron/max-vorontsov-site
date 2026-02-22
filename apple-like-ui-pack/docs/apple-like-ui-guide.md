# Apple-like UI Guide (Spirit, not clone)

## 1) Visual principles
- Clean, minimal, premium.
- Whitespace is a feature: generous vertical rhythm.
- Typography leads: clear hierarchy, fluid sizes, good line-height.
- Motion is subtle and respectful (reduced motion supported).

## 2) Layout rules
- Always place text/content inside `.container`.
- Hero may have full-bleed backgrounds, but text stays constrained.
- Sections use `.section` for consistent vertical padding.

## 3) Typography rules
- System font stack only.
- Use:
  - .h1 for hero headlines
  - .h2 for section headings
  - .h3 for card/product titles
  - body text defaults + `.p-muted` for secondary text
- Letter-spacing slightly negative on big headlines.

## 4) Spacing rules
- Use spacing tokens only.
- Prefer fluid spacing for big gaps:
  - `--section-y`
  - `--container-x`

## 5) Color & contrast
- Use CSS vars: `--bg`, `--text`, `--muted`, `--border`, `--card`, `--accent`.
- Dark mode via prefers-color-scheme.
- Keep contrast readable: muted text must still be legible.

## 6) Components
- Card: large radius, subtle border, soft shadow, generous padding.
- Button: pill radius, minimal effects, gentle hover/active.

## 7) JSON-driven content
- Render blocks from JSON, but apply the same layout/typography utilities.
- Avoid block-specific "random CSS". Extend tokens if needed.

## 8) When rules conflict
If a requirement demands:
- a new color / weird spacing / unusual animation
First extend tokens, then implement.
If it breaks the "Apple-like" system, document the override explicitly.
