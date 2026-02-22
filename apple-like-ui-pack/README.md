# Apple-like UI Pack (tokens + global CSS + Cursor rules)

## What this is
A small "Apple.com-like" design system: tokens.json → CSS variables → reusable utilities.
Built for JSON-driven sites.

## Quick install
1) Copy these folders into your project:
- design/tokens.json
- styles/global.css
- styles/utilities.css
- scripts/tokens-to-css-vars.mjs (optional)
- docs/apple-like-ui-guide.md
- .cursorrules

2) Import CSS in your app entry:
- Import:
  - apple-like-ui-pack/styles/global.css
  - apple-like-ui-pack/styles/utilities.css

3) (Optional) Generate CSS vars from tokens:
- node apple-like-ui-pack/scripts/tokens-to-css-vars.mjs
This prints :root variables to stdout.

## Usage
Wrap content with:
- .container
Use sections:
- .section
Use typography:
- .h1, .h2, .h3, .p-muted, .lead
Use components:
- .card
- .btn, .btn-primary, .btn-ghost
Use grids:
- .grid, .grid-2, .grid-3
