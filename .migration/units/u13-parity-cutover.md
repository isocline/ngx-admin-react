# u13-parity-cutover — Final validation, cutover & push

## Validated

- `npm run typecheck` — passes (0 errors).
- `npm test` — 3 test files / 13 tests pass (pipes, mock data, shell layout/theme/sidebar).
- `npm run build` — Vite production build succeeds (`dist/index.html`, CSS ~139 kB, JS ~1.06 MB, 227 modules).
- Playwright route smoke test on the running React dev server (`http://127.0.0.1:18081`) for all 45 URLs:
  - All `/pages/**` and `/auth/**` routes load, no "Migration in progress" stubs remain.
  - No uncaught page errors or console errors; only expected informational notices from legacy TinyMCE 4 (`unload` permissions policy) and CKEditor 4.6.2 (security version notice).
  - Route redirects verified: `/pages/layout/tabs` → `/pages/layout/tabs/tab1`; wildcard `/pages/**` renders 404; `/auth/*` renders auth pages.
- Interactive spot checks: shell theme switch (default/dark/cosmic/corporate), sidebar expand/compact, menu submenu expand, auth validation/3s dummy flow, accordion, route tabs, buttons/inputs, dialogs, windows, toastr, chat send/bot reply, calendar selection, smart table add/edit/filter/sort/pagination, tree grid expand/filter/sort, charts and maps rendering.

## Parity with Angular reference (`http://127.0.0.1:18080`)

- Shell geometry, header, sidebar menu, footer, auth layout and page composition match the Angular reference at 1440px.
- E-commerce dashboard, IoT dashboard, layout, forms, UI features, modal overlays, extra components, maps, charts, editors, tables and auth routes ported with original visible copy/data/themes.

## Intentional differences

- Google Maps uses `VITE_GOOGLE_MAPS_API_KEY` when provided; without it a keyless preview/OpenStreetMap fallback is shown. The upstream hardcoded demo keys were not copied.
- CKEditor loads CKEditor 4 from the original CDN and falls back to a styled textarea if offline.
- Chat map messages use an OpenStreetMap embed; chat drag-and-drop file upload is not implemented.
- D3 charts are recreated as d3 v7 SVG components rather than `@swimlane/ngx-charts`; the polar chart card is included.
- TinyMCE/CKEditor/ECharts/Chart.js legacy global versions are preserved for parity.
- Overlay positioning/animations may differ by a few pixels/timing from Angular CDK/Nebular animations.

## Cutover

Angular source remains untouched at `/home/xsko/ngx-admin` (reference on port 18080). The React app is the sole application in the target repository `isocline/ngx-admin-react`; its dev/preview port is 18081.

Commit created locally on `main`: `Convert ngx-admin Angular app to React + Vite`.
Push attempted to `origin main`, but this environment has no GitHub credentials (HTTPS username prompt disabled; SSH key not authorized), so the commit still needs to be pushed after authentication is configured.
