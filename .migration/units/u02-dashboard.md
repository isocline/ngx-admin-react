# u02-dashboard — E-commerce dashboard (`/pages/dashboard`)

## What changed

Ported `src/app/pages/e-commerce/**` (~35 TS files / 30 components) into `src/pages/ecommerce/`:

- `EcommercePage.tsx` — original Bootstrap grid composition (profit/earning cards, traffic reveal, charts panel, country orders, progress section, visitors analytics, user activity).
- `ecommerce.css` — structural styles for Nebular flip/reveal cards, tabset, selects, lists and progress bars scoped to ported components.
- `chartOptions.ts` — ECharts option builders ported from Angular components using `themeOptions.variables` (orders, profit, traffic bar, visitors, earning line/pie, profit/earning animation charts, country orders chart).
- `components/ProfitCard.tsx` — flip card front/back, stats bar animation/area charts, stats bar data.
- `components/EarningCard.tsx` — flip card, currency select (Bitcoin/Tether/Ethereum), daily income/delta, `setInterval(200)` live update chart with cleanup/currency restart, back-side pie chart with chart-click selection.
- `components/TrafficRevealCard.tsx` — reveal/collapse toggle, week/month/year period select, traffic list with comparison bars, back-side bar chart.
- `components/ChartsPanel.tsx` — Orders/Profit tabs, lazy profit tab mount, chart resize on tab change, summary metrics, legend, period select, Orders/Profit ECharts.
- `components/CountryOrders.tsx` — Leaflet GeoJSON map (`assets/leaflet-countries/countries.geo.json`), themed country styling, hover/click selection, theme restyling, resize handling, category bar chart.
- `components/ProgressSection.tsx` — progress rows with `numberWithCommas` values/descriptions.
- `components/VisitorsAnalytics.tsx` — inner/outline line chart, statistics pie chart, slide-out panel toggle/legend.
- `components/UserActivity.tsx` — period select and activity list.
- `components/LegendChart.tsx` — legend component.

## Validation

- `npm run typecheck` — no errors from ecommerce files.
- Playwright at `http://127.0.0.1:18081/pages/dashboard` against Angular `http://127.0.0.1:18080/pages/dashboard`: no page/console errors; layout, flip/reveal cards, charts, Leaflet map, progress and analytics visually match; verified screen at 1440×1200.
- Interactions: flip cards, reveal card, period selects, Orders/Profit tabs, currency select and live updates, map country hover/click, visitors slide-out.

## Quirks / behavior differences

- ECharts resize adapted to React `EChart` wrapper (`ResizeObserver` + resize on tab change) replacing `LayoutService.onSafeChangeLayoutSize()`.
- Country map leaves area empty if GeoJSON fetch fails (no added fallback UI).
- Missing base Nebular JS variables (`fontSecondary`, `fgHeading`, `layoutBg`) use original per-theme fallbacks.
- Root has `dir="ltr"` to apply extracted `[dir=ltr]` component styles like Angular's `<html dir="ltr">`.
