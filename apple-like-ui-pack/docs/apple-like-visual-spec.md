# Apple-like Visual Spec

Visual system for a clean, minimal, premium UI. Spirit, not clone.

---

## 1. Section alternation (white / gray)

- **Primary** (`.bg`): White (#ffffff) light, black (#000000) dark.
- **Alternate** (`.bg-alt`): Soft gray (#f5f5f7) light, dark gray (#0b0b0c) dark.
- **Rule:** Alternate sections down the page. White → gray → white. Hero/footer may use primary; content blocks alternate for rhythm.

---

## 2. Text colors

- **Primary text** (`--text`): #1D1D1F (light) / #F5F5F7 (dark). Main content.
- **Muted text** (`.p-muted`, `--muted`): #6E6E73 (light) / #A1A1A6 (dark). Secondary, captions, hints.
- **Rule of thumb:** Use muted for anything that should recede; primary for hierarchy.

---

## 3. Links and buttons

- **Links** (`--link` / `--link-hover`): #0066CC → #0077ED (light), #0A84FF → #409CFF (dark). No underline by default; underline on hover.
- **Primary button** (`--accent` / `--accent-hover`): #0071E3 → #0077ED (light), #0A84FF → #409CFF (dark). Solid fill.
- **Ghost button:** Transparent with border, hover adds subtle shadow.
- **Rule of thumb:** Links and primary buttons share the same blue family. Avoid mixing accent colors.

---

## 4. Borders and dividers

- **Thickness:** Always 1px.
- **Color:** `--border`. Light: #d2d2d7; Dark: rgba(255,255,255,0.18).
- **Rule:** Borders are “barely visible” — subtle, never harsh. One border style for all.
- **Divider** (`.divider`): 1px line, full width, `background: var(--border)`.

---

## 5. Shadows

- **Subtle** (`--shadow-sm`): 0 1px 2px rgba(0,0,0,0.06). Cards, buttons on hover.
- **Medium** (`--shadow-md`): 0 10px 30px rgba(0,0,0,0.10). Modals, elevated surfaces.
- **Rule:** Shadows are light. Optional hover: add `--shadow-sm` or slightly stronger. Never deep or dramatic.

---

## 6. Radii

- **Small** (`--r-sm`): 10px. Inputs, small elements.
- **Medium** (`--r-md`): 16px. Buttons (non-pill), small cards.
- **Large** (`--r-lg`): 24px. Cards, panels.
- **Pill** (`--r-pill`): 999px. Primary/ghost buttons, tags.
- **Rule:** Cards use large; buttons use pill.

---

## 7. Spacing proportions

- **Section padding** (`--section-y`): clamp(48px, 6vw, 120px). Generous vertical rhythm.
- **Container padding** (`--container-x`): clamp(16px, 4vw, 40px). Consistent side margins.
- **Grid gaps:** clamp(16px, 2vw, 28px). Between cards, columns.
- **Rule:** Sections breathe; content stays in `.container`. Ratio: section-y ≈ 2–3× container-x.

---

## 8. Card layering rules

- **White card on gray:** Use `.card` (white/light in light mode) inside `.bg-alt` sections. Creates clear layering.
- **Background:** `--card` (matches primary bg in light, elevated in dark).
- **Border:** 1px solid `--border`. Barely visible.
- **Radius:** `--r-lg` (24px). **Shadow:** `--shadow-sm`.
- **Padding:** clamp(16px, 2vw, 28px).
- **Rule:** White card on gray section. Border + subtle shadow, never heavy drop-shadow.

---

## 9. Layout baseline rules

- **No content touches viewport edges.** Always use horizontal padding via `--container-x` (e.g. through `.container` or `.page-inner`).
- **Use `.container` / `.page-inner`** as the default wrapper for all pages and secondary screens. Content stays centered with safe side padding.
- **Full-bleed sections:** A section’s *background* can be full width (`.full-bleed`). Inner content must sit inside `.container` or `.page-inner`.
- **Buttons:** min-height 44px, padding 12px 18px (or size variants), line-height 1.1. Use `.btn` + `.btn-primary` / `.btn-ghost`; no Tailwind padding/radius/shadow on buttons.
- **Alternating section backgrounds:** Use `.bg` and `.bg-alt` in turn down the page (white → gray → white).
- **Cards white on gray:** Use `.card` inside `.bg-alt` sections for clear layering.

---

## 10. Tokens checklist

Use these variables everywhere. No hardcoded colors.

- `--bg`, `--bg-alt` — backgrounds
- `--text`, `--muted` — text
- `--border` — borders and dividers
- `--card` — card background
- `--link`, `--link-hover` — links
- `--accent`, `--accent-hover` — primary buttons
- `--section-y`, `--container-x` — layout spacing
- `--r-sm`, `--r-md`, `--r-lg`, `--r-pill` — radii
- `--shadow-sm`, `--shadow-md` — shadows
