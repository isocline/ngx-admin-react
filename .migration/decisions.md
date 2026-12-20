# Decisions

## 2026-12-20 — Strategy: full rewrite + cutover (separate target repo)

Why: `ngx-admin` is an MIT-licensed demo/template app with mock data, no production users, no backend and a small-to-medium frontend (~236 TS files, 78 HTML templates, 0 existing specs). The target `isocline/ngx-admin-react` repository is empty and separate from the Angular source, so route-level coexistence/proxy is not applicable. Build the React app in the target repo, validate all routes side-by-side against the running Angular app at `http://127.0.0.1:18080`, then cut over to the React app.

Rejected: Strangler Fig / Branch by Abstraction / Vertical slice — no live app or shell to share; target repo is a fresh rewrite.

## 2026-12-20 — Target stack

- Vite 8 + React 19 + TypeScript (strict), npm.
- React Router 8 (`createBrowserRouter`, route objects, nested layout route).
- State: React Context for theme/layout + plain mock data modules; no NgRx exists in source, so no Redux/Zustand needed. No backend HTTP calls; no TanStack Query needed.
- UI: reuse the compiled Angular `styles.css` (Nebular 11 + Bootstrap 4 + fonts/themes) and original icons/assets, rendering equivalent `nb-*` DOM structures through React primitive components. Port component-specific SCSS to CSS where needed.
- Charts: reuse original bundled global ECharts 4 / Chart.js 2 from the Angular build scripts; `d3` via npm for D3 page.
- Maps: Leaflet via npm; Google Maps via optional `VITE_GOOGLE_MAPS_API_KEY` env var with a fallback panel (do not copy the upstream demo key).
- Forms: controlled React inputs with plain validator functions (matches template-driven/reactive demo behavior).
- Tests: Vitest + Testing Library + jsdom; Playwright smoke/parity checks using the cached Chromium.

## 2026-12-20 — Source/target layout and plan approval

The Angular source remains at `/home/xsko/ngx-admin` (running on port 18080 for parity comparison). The React rewrite lives at `/home/xsko/ngx-admin-react`. The user explicitly asked to convert the source and commit/push it to `isocline/ngx-admin-react`, so the plan in `.migration/plan.md` is executed in this session.
