# u01-scaffold — React scaffold, shell, theme, mock data, auth

## What changed

- Created Vite 8 + React 19 + TypeScript 5.9 app in `/home/xsko/ngx-admin-react` (target repo `isocline/ngx-admin-react`).
- Copied the compiled Angular global stylesheet (`public/styles.css`, Nebular 11 + Bootstrap 4 + all four themes + icon fonts), original global scripts (`public/scripts.js`: pace, TinyMCE 4, ECharts 4, Chart.js 2), fonts, favicons and `src/assets` images/data (`public/assets`), plus Leaflet marker images.
- Extracted all 256 Angular component styles from the Angular build chunks into `src/styles/components.css`, rewritten with `.ngx-scope-<selector>` scope classes and stripped global rule leaks; `src/styles/app.css` holds React-only overlay/layout helper styles and is loaded after components.css.
- Ported all 20 `@core/mock` services and 5 theme variable sets to `src/data/mock/*`, `src/data/index.ts`, `src/theme/*` (plain synchronous data modules, no Angular DI/RxJS).
- Implemented `ThemeProvider` (body `nb-theme-{default,dark,cosmic,corporate}`), `LayoutProvider` (sidebar `expanded`/`compacted`), `AppLayout` (one-column Nebular layout DOM with `.content`/`.columns` wrappers matching Angular), `Header` (sidebar toggle, logo home link, theme `NbSelect`, search, email/bell actions, user avatar/context menu), `SidebarMenu` (all `MENU_ITEMS`, nested groups, active-route highlighting, submenu expand/collapse, auto-expand active parents), `Footer`.
- Implemented Nebular-style wrapper primitives in `src/lib/nb.tsx` (`NbIcon` using bundled eva-icons JSON, cards, layout, tabs, accordion, stepper, progress, spinner, alert, radio/checkbox/toggle, list, flip/reveal cards, chat, calendar, datepicker, overlays, `NbButton`, etc.) and interactive `NbSelect` with `cdk-overlay`-style portal dropdown.
- Ported pipes to `src/lib/pipes.ts` (`capitalize`, `plural`, `round`, `timing`, `numberWithCommas`).
- Added React Router 8 route table (`src/router.tsx`) matching all Angular URLs, redirects, nested areas, tabs/tab1/tab2, wildcard 404 and `/auth/*` routes.
- Ported all auth pages (`/auth`, `/auth/login`, `/auth/register`, `/auth/request-password`, `/auth/reset-password`, `/auth/logout`) with Nebular DOM/classes, social links, validation and the 3s dummy-auth delay.
- Added Vitest + Testing Library tests for pipes, mock data and shell (theme switch, sidebar toggle, layout).

## Validation

- `npm run typecheck` — passes.
- `npm test` — 3 files / 13 tests passing.
- Playwright comparison against Angular reference (`http://127.0.0.1:18080`):
  - `/pages/dashboard` shell geometry matches (header 76px fixed, sidebar 256px, column x=256 w=1184, footer bottom).
  - Sidebar toggle `expanded` ↔ `compacted`, theme select options `Light/Dark/Cosmic/Corporate`, body class changes to `nb-theme-dark`, menu submenu expands.
  - `/auth/login` text length matches Angular (146 chars) and page layout/CSS matches; Nebular button/checkbox/input styles applied via `[nbButton]` attribute and `nbInput`.

## Quirks / behavior differences

- Source Angular demo Google Maps API keys were intentionally not copied (see u09).
- `components.css` is scoped by Angular component selector (`.ngx-scope-*`), matching original component roots; scoped CSS can occasionally apply slightly wider than Angular's emulated encapsulation (e.g., auth social icon size adjusted in `app.css`).
- Auth dummy flow simulated with React timers (3s) and navigation to `/pages/dashboard`.
