# u06-ui-features — UI Features pages

## What changed

Ported `src/app/pages/ui-features/**` into `src/pages/ui-features/`:

- `UiPages.tsx` — Grid, Icons, Typography, Search Fields pages.
- `uiHelpers.tsx`, `ui-pages.css` — local helpers/styling.
- Grid: Bootstrap grid demo rows/columns/text.
- Icons: Eva icon catalog rendered through inline bundled eva-icons JSON, plus Font Awesome/Ionicons demo lists.
- Typography: headings, text styles, color swatches and typography examples.
- Search Fields: Nebular-style search inputs/animated search demos with interactions.

## Validation

- Typecheck clean.
- Playwright: `/pages/ui-features/{grid,icons,typography,search-fields}` load without page/console errors.

## Quirks / differences

- Icon packs other than eva render via bundled icon fonts/classes rather than runtime Nebular icon library registration.
