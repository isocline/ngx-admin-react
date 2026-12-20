# u09-maps — Maps pages

## What changed

Ported `src/app/pages/maps/**` into `src/pages/maps/`:

- `MapsPages.tsx`, `bubbleMapData.ts`, `ui.tsx`, `maps.css`.
- Google Maps: uses `VITE_GOOGLE_MAPS_API_KEY` loader when set; otherwise a styled keyless coordinate preview (no upstream key copied).
- Leaflet: Leaflet + OpenStreetMap HTTPS tiles with original center/zoom/options and cleanup.
- Bubble Map: exact ported country lat/long/population data, ECharts `registerMap('world')` using `assets/map/world.json`, themed geo scatter options/map area.
- Search Map: search input with local/Nominatim lookup, geolocation and Leaflet/OSM fallback (or Google Maps when key exists).

## Validation

- Typecheck clean.
- Playwright: all 4 routes render without errors; Leaflet tiles and bubble ECharts canvas render.

## Quirks / differences

- Google Maps pages require `VITE_GOOGLE_MAPS_API_KEY` for real Google map; keyless fallback/OSM used otherwise.
- Leaflet tiles use HTTPS instead of upstream `http://` tile URL to avoid mixed content.
