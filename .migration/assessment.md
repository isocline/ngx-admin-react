# Assessment — ngx-admin (Angular 15) → React

Source: `/home/xsko/ngx-admin` (upstream `akveo/ngx-admin`, commit `dc6a442`, MIT).
Target: `/home/xsko/ngx-admin-react` (empty GitHub repository `isocline/ngx-admin-react`).

## 1. Summary

- **Flavor/version:** Angular 15.2.10 TypeScript SPA (NgModule-based, no standalone/signals). Angular JS 1.x is not involved.
- **Application type:** Serverless admin dashboard / UI component showcase template with mock data; no real backend. Auth uses `@nebular/auth` `NbDummyAuthStrategy` with a 3000 ms delay.
- **Size (source `src/app`):** 236 non-spec TS files (~13,942 lines), 78 HTML templates (~3,457 lines), 99 SCSS/CSS files (~3,317 lines), 0 `*.spec.ts` files.
- **Build/tooling:** Angular CLI 15, Karma configured via `karma.conf.js` but no specs; `node-sass@4` replaced locally with `sass` for arm64/Node compatibility in the running source checkout only.
- **Third-party runtime libraries:** Nebular 11 (theme, auth, security), Angular CDK/Material, Bootstrap 4 grid/CSS, Bootstrap 4 JS not used, ECharts 4, Chart.js 2.7, D3 (v5-era), Leaflet 1.2, Google Maps JS API, TinyMCE 4.5.7, CKEditor 4.7.3, `ng2-smart-table` 1.7, `ngx-charts` 14, `ng2-completer`, `ng2-ckeditor`, Ionicons/FontAwesome/Eva/Nebular/Socicon icons, pace-js.
- **State/data:** No NgRx; state is local component state plus singleton Angular services:
  - `@core/utils/state.service.ts`, `layout.service.ts`, `player.service.ts`, `seo.service.ts`, `analytics.service.ts`;
  - `@core/mock/*` implements 19 data-provider interfaces with mock arrays / RxJS `of(...).pipe(delay(...))`;
  - `@nebular/auth` dummy auth strategy (delay 3000 ms);
  - `NbThemeService` switches body class `nb-theme-{default|dark|cosmic|corporate}`;
  - `NbSidebarService` toggles the `menu-sidebar` sidebar.

## 2. Inventory tables

### Routes / pages

| URL | Component | Notes |
|---|---|---|
| `/` | redirect | → `/pages` → `/pages/dashboard` |
| `/pages/dashboard` | `ECommerceComponent` | E-commerce dashboard: flip/reveal cards, ECharts, country map, progress, visitors, user activity |
| `/pages/iot-dashboard` | `DashboardComponent` | IoT dashboard: temperature, electricity, solar, traffic, weather, rooms, cameras, contacts, kitten |
| `/pages/layout/stepper`, `/list`, `/infinite-list`, `/accordion`, `/tabs` (`/tabs/tab1`, `/tabs/tab2`) | Layout area | Stepper, lists, infinite scroll, accordion, tabset |
| `/pages/forms/inputs`, `/layouts`, `/buttons`, `/datepicker` | Forms area | Inputs/validation/selects, form layouts, button showcase, datepicker |
| `/pages/ui-features/grid`, `/icons`, `/typography`, `/search-fields` | UI Features | Bootstrap-like grid, icon packs, typography, search inputs |
| `/pages/modal-overlays/dialog`, `/window`, `/popover`, `/tooltip`, `/toastr` | Modal & Overlays | Dialog, window, popover, tooltip, toastr demos |
| `/pages/extra-components/calendar`, `/progress-bar`, `/spinner`, `/alert`, `/calendar-kit`, `/chat` | Extra Components | Calendar, progress bars, spinners, alerts, FullCalendar-style kit, chat |
| `/pages/maps/gmaps`, `/leaflet`, `/bubble`, `/searchmap` | Maps | Google Maps, Leaflet, ECharts bubble map, search map |
| `/pages/charts/echarts`, `/d3`, `/chartjs` | Charts | ECharts, D3, Chart.js demos |
| `/pages/editors/tinymce`, `/ckeditor` | Editors | TinyMCE and CKEditor demos |
| `/pages/tables/smart-table`, `/tree-grid` | Tables & Data | Smart table (CRUD/filter/sort) and tree grid |
| `/pages/miscellaneous/404` | `NotFoundComponent` | 404 page inside shell |
| `/auth/login`, `/register`, `/logout`, `/request-password`, `/reset-password`, `/auth` | Nebular Auth components | Dummy auth strategy; login form with social links |
| `/pages/**`, `**` | redirects / `NotFoundComponent` | Wildcard behavior preserved |

### Shared shell / components

- `@theme/layouts/one-column` (`nb-layout`, fixed header, `menu-sidebar`, column, fixed footer) — the only layout used by `PagesComponent`.
- Header: logo link, sidebar toggle, theme `<nb-select>` (Light/Dark/Cosmic/Corporate), search button, email/bell action icons, user avatar/menu (`Nick Jones`, `assets/images/nick.png`).
- Sidebar: `nb-menu` with nested groups and active-route highlighting; menu definition in `pages-menu.ts` (~36 entries).
- Footer: Akveo credit and social icon links.
- Pipes: `capitalize`, `plural`, `round`, `timing`, `numberWithCommas`.
- UI primitives used throughout: `nb-card` (+ header/body/footer), `nb-layout*`, `nb-sidebar`, `nb-menu`, `nb-actions`/`nb-action`, `nb-user`, `nb-icon`, `nb-select`/`nb-option`, `nb-button`, `nb-input`, `nb-tabset`/`nb-tab`, `nb-accordion`, `nb-stepper`, `nb-progress-bar`, `nb-spinner`, `nb-alert`, `nb-radio`/`nb-checkbox`/`nb-toggle`, `nb-list`/`nb-infinite-list`, `nb-flip-card`/`nb-reveal-card`, `nb-dialog`/`nb-window`/`nb-popover`/`nb-tooltip`/`nb-toastr`, `nb-calendar`/`nb-datepicker`, `nb-chat`, `nb-search`.

### Data layer / mock services

| Provider | Mock implementation | Used by |
|---|---|---|
| `UserData` | `mock/users.service.ts` | Header user, chat/contacts, smart table |
| `ElectricityData` | `mock/electricity.service.ts` | IoT dashboard electricity chart |
| `SmartTableData` | `mock/smart-table.service.ts` | Smart table page |
| `UserActivityData` | `mock/user-activity.service.ts` | E-commerce user activity |
| `OrdersChartData` | `mock/orders-chart.service.ts` | E-commerce charts panel |
| `ProfitChartData` | `mock/profit-chart.service.ts` | E-commerce profit chart |
| `TrafficListData` | `mock/traffic-list.service.ts` | E-commerce traffic list |
| `EarningData` | `mock/earning.service.ts` | E-commerce earning card |
| `OrdersProfitChartData` | `mock/orders-profit-chart.service.ts` | E-commerce charts header |
| `TrafficBarData` | `mock/traffic-bar.service.ts` | E-commerce traffic bar animation |
| `ProfitBarAnimationChartData` | `mock/profit-bar-animation-chart.service.ts` | Profit card animation |
| `TemperatureHumidityData` | `mock/temperature-humidity.service.ts` | IoT temperature/humidity |
| `SolarData` | `mock/solar.service.ts` | IoT solar |
| `TrafficChartData` | `mock/traffic-chart.service.ts` | IoT traffic |
| `StatsBarData` | `mock/stats-bar.service.ts` | Profit card stats |
| `CountryOrderData` | `mock/country-order.service.ts` | Country orders chart |
| `StatsProgressBarData` | `mock/stats-progress-bar.service.ts` | Progress section |
| `VisitorsAnalyticsData` | `mock/visitors-analytics.service.ts` | Visitors analytics |
| `SecurityCamerasData` | `mock/security-cameras.service.ts` | Security cameras |

Other static assets: `src/assets/data/news.json`, `src/assets/images/*`, `src/assets/leaflet-countries/countries.geo.json`, `src/assets/map/world.json`, leaflet marker images.

### Hidden wiring (coupling checklist)

- **Theme:** `nb-theme-{name}` class on `<body>`; chart theme variables in `theme.default.ts`, `theme.cosmic.ts`, `theme.corporate.ts`, `theme.dark.ts`; theme changes trigger chart re-renders via `NbThemeService.onThemeChange()`.
- **Sidebar:** `NbSidebarService.toggle(true, 'menu-sidebar')` from header; `LayoutService.changeLayoutSize()` updates layout window mode; responsive collapse via `NbMediaBreakpointsService` (`xl` breakpoint).
- **Menu:** `NbMenuService.navigateHome()`; route active state from Angular router; nested submenu expand/collapse.
- **Auth:** dummy strategy accepts login/register flows with 3s delay and redirects to `/pages/dashboard`; `nbIsGranted="['view','user']"` gates user action based on `NbSecurityModule` roles (`guest` can view `*`).
- **Scripts:** ECharts 4 (`echarts` global), Chart.js 2 (`Chart` global), TinyMCE 4, pace.js loaded from `angular.json` `scripts`; Google Maps script in `index.html` (API key present in source — not copied; use env/fallback).
- **Styles:** compiled `styles.css` (1.7 MB) includes Bootstrap 4, Nebular global component CSS for all 4 themes, icon fonts and overrides; copy for visual parity plus existing assets/fonts.
- **Global side effects:** `SeoService` sets page title/description; `AnalyticsService` (no external calls in source); `StateService` persists layout state; `PlayerService` plays mock audio tracks for room player.

## 3. Surface hidden wiring / risks

- **Nebular UI DOM/CSS recreation:** React has no Nebular components; build React primitives rendering the same `nb-*` custom-element/class DOM so the compiled Nebular CSS applies, and implement interactive behavior (menu, select, tabs, accordion, stepper, dialog/window/toastr/tooltip/popover, calendar/datepicker, chat, spinner/progress/alert).
- **Charts:** multiple libraries and theme-dependent options; port chart option builders and verify against Angular screenshots/data.
- **Maps:** Leaflet + geo JSON assets; Google Maps requires external script/key (fallback unless `VITE_GOOGLE_MAPS_API_KEY` is set); bubble map uses ECharts + world map.
- **Rich text editors:** legacy TinyMCE/CKEditor; reuse bundled scripts for TinyMCE and port CKEditor via CDN/local asset or textarea fallback with documented behavior difference.
- **RxJS timings:** `delay()`, `timer()`, typing animations and infinite scroll should keep the same visible timing.
- **Third-party UI:** `ng2-smart-table` filtered/sorted/CRUD demo and tree-grid need custom React table implementations matching displayed data/actions.
- **No Angular tests:** source has zero specs; add characterization tests for ported helpers/mock data and route smoke tests.

## 4. Dependencies

| Angular/third-party | React target |
|---|---|
| `@angular/*` 15 | React 19 + React Router 8 |
| Nebular 11 theme | Reuse compiled `styles.css` + React `Nb*` primitive components using original DOM/classes |
| Nebular auth/security | React auth context + controlled forms (dummy 3s login/register flow) |
| RxJS mock services | Plain async functions/Promises + static data modules (timings preserved) |
| ECharts 4, Chart.js 2 | Reuse original bundled globals (or npm wrappers) — original option objects ported |
| D3 | `d3` v7 |
| Leaflet 1.2 / ngx-leaflet | `leaflet` 1.9 + React wrapper component using Leaflet API |
| Google Maps | Optional env-key loader; fallback panel when absent |
| TinyMCE / CKEditor | Reuse bundled TinyMCE; CKEditor via local asset or documented fallback |
| `ng2-smart-table` | Custom React data table (filter/sort/pagination/CRUD) |
| `ngx-charts` | Not used by the main UI pages beyond available demo; port data/visuals with ECharts or lightweight SVG |
| Bootstrap grid | Already in compiled CSS |

## 5. Suggested migration order (units)

1. `u01-scaffold` — React/Vite scaffold, compiled styles/assets/scripts, `Nb*` primitives, theme/layout/header/sidebar/footer/menu, mock data modules, auth pages, router.
2. `u02-dashboard` — E-commerce dashboard and subcomponents.
3. `u03-iot-dashboard` — IoT dashboard and subcomponents.
4. `u04-layout` — stepper, list, infinite list, accordion, tabs.
5. `u05-forms` — inputs, layouts, buttons, datepicker.
6. `u06-ui-features` — grid, icons, typography, search fields.
7. `u07-modal-overlays` — dialog, window, popover, tooltip, toastr.
8. `u08-extra-components` — calendar, progress, spinner, alert, calendar kit, chat.
9. `u09-maps` — gmaps, leaflet, bubble, search map.
10. `u10-charts` — echarts, d3, chartjs.
11. `u11-editors` — tinymce, ckeditor.
12. `u12-tables` — smart table, tree grid.
13. `u13-parity-cutover` — not-found, tests, parity review, production build, push.
