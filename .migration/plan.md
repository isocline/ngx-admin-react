# Migration plan — ngx-admin (Angular 15) → React

## 1. Summary

`ngx-admin` v11 is an Angular 15 admin dashboard / UI showcase template (MIT) with mock data and a dummy auth strategy. Source: `/home/xsko/ngx-admin` (Angular 15.2.10, NgModules, RxJS, Nebular 11, Bootstrap 4). It has ~36 routes, ~45 page/dashboard components, 236 non-spec TS files and 0 tests.

**Strategy: full rewrite + cutover** in the separate empty target repository `/home/xsko/ngx-admin-react` (`isocline/ngx-admin-react`). No live production app exists for coexistence; the Angular app stays available at `127.0.0.1:18080` solely as the parity reference.

## 2. Inventory highlights

- Shell: one-column Nebular layout with fixed header (theme selector, search, actions, user), `menu-sidebar` with nested menu, fixed footer.
- Feature areas: e-commerce dashboard, IoT dashboard, layout demos, forms demos, UI features, modal/overlay demos, extra components, maps, charts, editors, tables, miscellaneous 404, auth pages.
- Data: 19 mock data services returning static arrays / RxJS observables with delays; assets in `src/assets` (images, `news.json`, `countries.geo.json`, `world.json`).
- Hidden wiring: `nb-theme-*` class on `<body>`, sidebar toggle, menu routing/active state, dummy auth 3s delay, ECharts/Chart.js/TinyMCE globals, four theme chart-variable sets.

Full details: `.migration/assessment.md`.

## 3. Target stack

| Concern | Choice |
|---|---|
| Build/run | Vite 8 + React 19 + TypeScript 5.9 (strict), dev server port 18081 during parity (18080 remains Angular reference) |
| Routing | `react-router` 8, `createBrowserRouter` + nested layout route, preserve every URL and wildcard behavior |
| Data | Port `@core/mock` datasets to `src/data/*` plain modules/functions, preserving values and async delays |
| State | React Context for theme (`nb-theme-*` body class) and sidebar/layout; local component state |
| Forms | Controlled inputs + ported validator functions |
| Styling | Reuse compiled Angular `styles.css` (Nebular 11 + Bootstrap 4 + all 4 themes + fonts), copy fonts/assets/icons and needed global scripts; port component SCSS to `src/styles/*.css` |
| UI primitives | React components (`NbLayout`, `NbCard`, `NbMenu`, `NbSelect`, `NbTabs`, `NbAccordion`, `NbStepper`, `NbDialog`, `NbToastr`, `NbTooltip`, `NbPopover`, `NbCalendar`, `NbChat`, etc.) rendering original `nb-*` DOM/CSS classes with React interaction |
| Charts | Reuse original bundled ECharts 4 / Chart.js 2 globals from `scripts.js`; add `d3` v7 for D3 page; port original option builders and theme variables |
| Maps | `leaflet` 1.9 + existing geo JSON assets; Google Maps page uses `VITE_GOOGLE_MAPS_API_KEY` if provided, otherwise fallback panel |
| Editors | Reuse original bundled TinyMCE 4; CKEditor page uses local/static editor or documented fallback |
| Tests | Vitest + Testing Library + jsdom; Playwright smoke checks via cached Chromium |

## 4. Coexistence layer

Not applicable (full rewrite in separate repo). Angular reference runs on `127.0.0.1:18080`; React app runs on `127.0.0.1:18081` for side-by-side comparison.

## 5. Route map

| URL | Angular handler | React route/component |
|---|---|---|
| `/` | redirect → `/pages` → `/pages/dashboard` | redirect → `/pages/dashboard` |
| `/pages` | redirect → `/pages/dashboard` | redirect → `/pages/dashboard` |
| `/pages/dashboard` | `ECommerceComponent` | `EcommerceDashboardPage` |
| `/pages/iot-dashboard` | `DashboardComponent` | `IotDashboardPage` |
| `/pages/layout` | `LayoutComponent` (empty outlet) | layout area outlet |
| `/pages/layout/stepper` | `StepperComponent` | `LayoutStepperPage` |
| `/pages/layout/list` | `ListComponent` | `LayoutListPage` |
| `/pages/layout/infinite-list` | `InfiniteListComponent` | `LayoutInfiniteListPage` |
| `/pages/layout/accordion` | `AccordionComponent` | `LayoutAccordionPage` |
| `/pages/layout/tabs` | `TabsComponent` → `tab1` | `LayoutTabsPage` |
| `/pages/layout/tabs/tab1`, `/tab2` | `Tab1Component`, `Tab2Component` | nested tab pages |
| `/pages/forms` | `FormsComponent` (empty outlet) | forms area outlet |
| `/pages/forms/inputs` | `FormInputsComponent` | `FormsInputsPage` |
| `/pages/forms/layouts` | `FormLayoutsComponent` | `FormsLayoutsPage` |
| `/pages/forms/buttons` | `ButtonsComponent` | `FormsButtonsPage` |
| `/pages/forms/datepicker` | `DatepickerComponent` | `FormsDatepickerPage` |
| `/pages/ui-features` | `UiFeaturesComponent` (empty outlet) | ui-features area outlet |
| `/pages/ui-features/grid` | `GridComponent` | `UiGridPage` |
| `/pages/ui-features/icons` | `IconsComponent` | `UiIconsPage` |
| `/pages/ui-features/typography` | `TypographyComponent` | `UiTypographyPage` |
| `/pages/ui-features/search-fields` | `SearchComponent` | `UiSearchFieldsPage` |
| `/pages/modal-overlays` | `ModalOverlaysComponent` | modal area outlet |
| `/pages/modal-overlays/dialog` | `DialogComponent` | `ModalDialogPage` |
| `/pages/modal-overlays/window` | `WindowComponent` | `ModalWindowPage` |
| `/pages/modal-overlays/popover` | `PopoversComponent` | `ModalPopoverPage` |
| `/pages/modal-overlays/tooltip` | `TooltipComponent` | `ModalTooltipPage` |
| `/pages/modal-overlays/toastr` | `ToastrComponent` | `ModalToastrPage` |
| `/pages/extra-components` | `ExtraComponentsComponent` | extra area outlet |
| `/pages/extra-components/calendar` | `CalendarComponent` | `ExtraCalendarPage` |
| `/pages/extra-components/progress-bar` | `ProgressBarComponent` | `ExtraProgressPage` |
| `/pages/extra-components/spinner` | `SpinnerComponent` | `ExtraSpinnerPage` |
| `/pages/extra-components/alert` | `AlertComponent` | `ExtraAlertPage` |
| `/pages/extra-components/calendar-kit` | `CalendarKitFullCalendarShowcaseComponent` | `ExtraCalendarKitPage` |
| `/pages/extra-components/chat` | `ChatComponent` | `ExtraChatPage` |
| `/pages/maps` | `MapsComponent` | maps area outlet |
| `/pages/maps/gmaps` | `GmapsComponent` | `MapsGooglePage` |
| `/pages/maps/leaflet` | `LeafletComponent` | `MapsLeafletPage` |
| `/pages/maps/bubble` | `BubbleMapComponent` | `MapsBubblePage` |
| `/pages/maps/searchmap` | `SearchMapComponent` | `MapsSearchPage` |
| `/pages/charts` | `ChartsComponent` | charts area outlet |
| `/pages/charts/echarts` | `EchartsComponent` | `ChartsEchartsPage` |
| `/pages/charts/chartjs` | `ChartjsComponent` | `ChartsChartjsPage` |
| `/pages/charts/d3` | `D3Component` | `ChartsD3Page` |
| `/pages/editors` | `EditorsComponent` | editors area outlet |
| `/pages/editors/tinymce` | `TinyMCEComponent` | `EditorsTinymcePage` |
| `/pages/editors/ckeditor` | `CKEditorComponent` | `EditorsCkeditorPage` |
| `/pages/tables` | `TablesComponent` | tables area outlet |
| `/pages/tables/smart-table` | `SmartTableComponent` | `TablesSmartPage` |
| `/pages/tables/tree-grid` | `TreeGridComponent` | `TablesTreeGridPage` |
| `/pages/miscellaneous` | `MiscellaneousComponent` | miscellaneous area outlet |
| `/pages/miscellaneous/404` | `NotFoundComponent` | `NotFoundPage` |
| `/pages/**` | `NotFoundComponent` | `NotFoundPage` |
| `/auth`, `/auth/login` | `NbLoginComponent` | `AuthLoginPage` |
| `/auth/register` | `NbRegisterComponent` | `AuthRegisterPage` |
| `/auth/logout` | `NbLogoutComponent` | `AuthLogoutPage` |
| `/auth/request-password` | `NbRequestPasswordComponent` | `AuthRequestPasswordPage` |
| `/auth/reset-password` | `NbResetPasswordComponent` | `AuthResetPasswordPage` |
| `**` | redirect → `/pages` | redirect → `/pages` |

## 6. Units

| id | title | depends_on | scope |
|---|---|---|---|
| `u01-scaffold` | React scaffold, style/asset base, layout/theme/menu/header, `Nb*` primitives, mock data, auth | — | Vite config, `index.html`, public CSS/scripts/assets, `src/main.tsx`, router, layout, primitives, data modules, auth pages |
| `u02-dashboard` | E-commerce dashboard | u01 | profit/earning/traffic reveal/charts panel/country orders/progress/visitors/user activity |
| `u03-iot-dashboard` | IoT dashboard | u01 | electricity, solar, temperature, traffic, weather, kitten, cameras, contacts, rooms/player |
| `u04-layout` | Layout pages | u01 | stepper, list, infinite-list, accordion, tabs/tab1/tab2 |
| `u05-forms` | Forms pages | u01 | inputs, layouts, buttons, datepicker |
| `u06-ui-features` | UI features pages | u01 | grid, icons, typography, search-fields |
| `u07-modal-overlays` | Modal & overlay pages | u01 | dialog, window, popover, tooltip, toastr |
| `u08-extra-components` | Extra components | u01 | calendar, progress-bar, spinner, alert, calendar-kit, chat |
| `u09-maps` | Maps | u01 | gmaps, leaflet, bubble, searchmap |
| `u10-charts` | Charts | u01 | echarts, d3, chartjs |
| `u11-editors` | Editors | u01 | tinymce, ckeditor |
| `u12-tables` | Tables & data | u01 | smart-table, tree-grid |
| `u13-parity-cutover` | Not-found, tests, parity, build, push | u02–u12 | final validation, production build, document differences, commit/push |

## 7. Test plan

- Add Vitest + Testing Library + jsdom unit tests for ported pipes/helpers (`capitalize`, `plural`, `round`, `timing`, `numberWithCommas`), mock data functions (stable shapes/values), theme class switching, sidebar toggle, form validation, and representative UI interactions (dialog, toastr, tabs, accordion, smart table filter/sort).
- Add route smoke tests rendering every route component under the shell to ensure route table matches the Angular route map.
- Perform side-by-side parity checks against Angular (`http://127.0.0.1:18080`) and React (`http://127.0.0.1:18081`) using headless Chromium screenshots/DOM checks for every route; record intentional behavior differences in `.migration/units/u13-parity-cutover.md`.
- Run `npm run build` and `npm run test` before commit/push.

## 8. Risks and quirks

- Nebular UI behaviors/CSS class structure are recreated manually; verify layout, cards, forms, tabs, dialogs and menus visually.
- Chart theme variables change with body theme class; chart components must re-create/re-option on theme change.
- Google Maps upstream demo key is not copied; gmaps page shows a keyless fallback (documented difference).
- Old TinyMCE 4 / CKEditor 4 / ECharts 4 / Chart.js 2 globals are used via bundled scripts for parity; D3 API updated to v7.
- Existing mock data timings (RxJS `delay`, `timer`) preserved; existing oddities (e.g. duplicate `layouts` route in Angular forms routing, `/pages/ui-features` empty outlet) preserved.
- Existing source has zero unit tests; parity relies on route/DOM/visual checks plus added tests.

## 9. Rollback

Angular source remains untouched at `/home/xsko/ngx-admin` and running on port 18080. Target repo `/home/xsko/ngx-admin-react` is separate; any React commit can be reverted or target app stopped without affecting the Angular reference. Old Angular code is never deleted in this migration.

## 10. Open questions / notes

- Push authentication for `https://github.com/isocline/ngx-admin-react.git` is not configured in this environment (SSH key not authorized, no credential helper/token). Commit locally and attempt push; if GitHub rejects, ask the user to provide credentials/authorize push.
- React dev port during parity: 18081 (Angular reference stays on 18080). Final app can be served on 18080 once parity is validated if desired.
