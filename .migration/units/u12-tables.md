# u12-tables — Tables & Data pages

## What changed

Ported `src/app/pages/tables/**` into `src/pages/tables/`:

- `TablesPages.tsx`, `SmartTable.tsx`, `TreeGrid.tsx`, `ui.tsx`.
- Smart Table: rebuilt `ng2-smart-table` behavior with React state — inline add/edit/save/cancel, delete with `window.confirm`, per-column filters, sorting, windowed pagination, action buttons with Nebular icons, and original 60-row data from `getSmartTableData()`.
- Tree Grid: ported inline filesystem tree data, filter input, name/size/kind sort cycling, row expand/collapse, indentation and folder/file icons, matching Nebular tree-grid DOM/classes.

## Validation

- Typecheck clean.
- Playwright: both routes render without errors; smart table filter/sort/add/edit/delete and tree-grid filter/sort/expand interactions verified.

## Quirks / differences

- `ng2-smart-table` replaced by a React table preserving its UI/actions; internal implementation differs but displayed data/columns/actions match.
- Tree grid recreated with React state instead of Nebular tree-grid data-source directives.
