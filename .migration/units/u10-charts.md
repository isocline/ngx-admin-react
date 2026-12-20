# u10-charts — Charts pages

## What changed

Ported `src/app/pages/charts/**` into `src/pages/charts/`:

- `ChartsPages.tsx`, `EchartsCharts.tsx`, `ChartjsCharts.tsx`, `D3Charts.tsx`, `chartTheme.ts`, `ui.tsx`.
- ECharts: 7 demos (pie, bar, line, multiple x-axis, stacked area, bar animation, radar) using original data/options/theme variables through `EChart` (global ECharts 4).
- Chart.js: 6 demos (bar, line, pie, multiple x-axis, horizontal bar, radar) using original Chart.js 2 data/options through `ChartJs`.
- D3: 6 SVG chart cards (pie, bar, line, advanced pie, area, polar) recreated with d3 v7 using original data/colors/theme, including legends and axes.

## Validation

- Typecheck clean.
- Playwright: all 3 routes render; 7 ECharts canvases and 6 Chart.js canvases present; no page/console errors.

## Quirks / differences

- D3 page recreated with d3 v7 SVG instead of `@swimlane/ngx-charts` Angular components; includes the polar chart card (present in source components though omitted from source page HTML).
- Chart tooltips/animations are the original ECharts 4 / Chart.js 2 versions bundled in `public/scripts.js`.
