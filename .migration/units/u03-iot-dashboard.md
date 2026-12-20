# u03-iot-dashboard — IoT dashboard (`/pages/iot-dashboard`)

## What changed

Ported `src/app/pages/dashboard/**` (17 TS files / 16 components) into `src/pages/dashboard/`:

- `IotDashboardPage.tsx` — original Bootstrap grid composition, theme-aware status cards.
- `StatusCard.tsx` — ON/OFF toggle cards; theme-dependent types/icons (including corporate theme mapping).
- `Temperature.tsx`, `TemperatureDragger.tsx` — Temperature/Humidity tabs, controlled radio modes, SVG dial with pointer drag (window `mousemove`/`mouseup` listeners, geometry math, dynamic SVG filter/clip IDs), power toggle/value restore, theme-driven arc/thumb colors.
- `Electricity.tsx` — year `nb-tabset`, period `NbSelect`, consumption list (with delta arrows/kWh/USD), themed ECharts line chart using ported mock data.
- `Rooms.tsx`, `RoomSelector.tsx`, `Player.tsx` — SVG floor-plan with room sorting/theme grid hiding/collapse-expand; HTMLAudioElement player with play/pause, prev/next/random, shuffle, loop, volume, progress, `timing` display and cleanup; ported `playlist` data.
- `Contacts.tsx` — Contacts/Recent tabs with avatars, contact types, timing.
- `Kitten.tsx` — theme-following image (`kitten-{theme}.png`).
- `Weather.tsx` — static weather card content.
- `Solar.tsx` — themed ECharts solar chart (`chartValue = 42`).
- `SecurityCameras.tsx` — grid/single camera view, selection, live badge, action sizing states.
- `Traffic.tsx` — period select (week/month/year) + themed ECharts line chart.
- `ui.tsx`, `dashboard.css` — local helpers and small fixes for extracted CSS selector leakage/tabs flex layout.

## Validation

- `npm run typecheck` — no errors from dashboard files.
- Playwright load at `http://127.0.0.1:18081/pages/iot-dashboard`: 1416 chars visible text, no page/console errors, element bounds match Angular reference (`http://127.0.0.1:18080/pages/iot-dashboard`) across cards/components at desktop and mobile widths.
- Interactions verified: status toggles, temperature/humidity tabs, dial dragging, electricity tabs/period, room floor plan, audio player controls, contacts tabs, security camera views, traffic period select.

## Quirks / behavior differences

- External mp3 preview playback depends on network/browser autoplay policy; play rejections are caught silently (same external URLs as source).
- Room selector pattern URLs are overridden inline so extracted CSS resolves to copied public SVG assets.
- `src/pages/dashboard/**` wraps dashboard root with `dir="ltr"` to match Angular's `<html dir="ltr">` direction-dependent styles.
