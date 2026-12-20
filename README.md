# ngx-admin-react

React + TypeScript conversion of [akveo/ngx-admin](https://github.com/akveo/ngx-admin) (Angular 15 / Nebular 11 demo application).

- Source Angular app: `https://github.com/akveo/ngx-admin` (commit `dc6a442`)
- Migration record: [`.migration/`](./.migration)

## Stack

- Vite 8 + React 19 + TypeScript 5.9 (strict)
- React Router 8 (`createBrowserRouter`)
- Original compiled ngx-admin / Nebular 11 + Bootstrap 4 CSS (`public/styles.css`) and Angular component SCSS extracted into scoped CSS (`src/styles/components.css`)
- Original bundled global libraries (`public/scripts.js`): ECharts 4, Chart.js 2, TinyMCE 4
- `d3` v7 for the SVG chart page, `leaflet` for maps
- Vitest + Testing Library

## Getting started

```bash
npm install
npm run dev      # http://localhost:18081
npm run build    # type-check + production build in dist/
npm test
```

The Angular reference app is not part of this repository; it can be run separately on port 18080 for side-by-side parity checks.

## Routes

All original ngx-admin URLs are preserved:

- `/pages/dashboard` — E-commerce dashboard
- `/pages/iot-dashboard` — IoT dashboard
- `/pages/layout/{stepper,list,infinite-list,accordion,tabs,tabs/tab1,tabs/tab2}`
- `/pages/forms/{inputs,layouts,buttons,datepicker}`
- `/pages/ui-features/{grid,icons,typography,search-fields}`
- `/pages/modal-overlays/{dialog,window,popover,tooltip,toastr}`
- `/pages/extra-components/{calendar,progress-bar,spinner,alert,calendar-kit,chat}`
- `/pages/maps/{gmaps,leaflet,bubble,searchmap}`
- `/pages/charts/{echarts,chartjs,d3}`
- `/pages/editors/{tinymce,ckeditor}`
- `/pages/tables/{smart-table,tree-grid}`
- `/pages/miscellaneous/404`
- `/auth/{login,register,request-password,reset-password,logout}`

## Environment variables

- `VITE_GOOGLE_MAPS_API_KEY` — optional; when set, the Google Maps pages load the Google Maps JS API. Without it they show a keyless fallback panel. The upstream demo key was intentionally not copied.

## Structure

```
src/
├── app/            shell (layout, header, sidebar, footer), theme/layout contexts, menu
├── auth/           Nebular-style auth pages (dummy 3s flow)
├── components/     shared interactive primitives (NbSelect)
├── data/           ported mock data services and static datasets
├── lib/            Nebular wrapper primitives, ECharts/Chart.js wrappers, pipes, icons
├── pages/          route pages grouped by original Angular feature area
├── styles/         extracted component CSS and React-only additions
├── theme/          ported theme chart-variable sets
└── router.tsx      route map
```

## Behavior notes

See [`.migration/units/`](./.migration/units) and `.migration/plan.md` for per-unit validation notes and intentional parity differences.
