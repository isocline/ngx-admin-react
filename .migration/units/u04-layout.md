# u04-layout — Layout pages

## What changed

Ported `src/app/pages/layout/**` into `src/pages/layout/`:

- `LayoutPages.tsx` — `LayoutStepperPage`, `LayoutListPage`, `LayoutInfiniteListPage`, `LayoutAccordionPage`, `LayoutTabsPage`, `LayoutTab1Page`, `LayoutTab2Page`.
- `layoutHelpers.tsx`, `layout-pages.css` — local Nebular-style helpers and structural CSS.
- Stepper: horizontal and vertical steppers with controlled required-validation and Next/Previous/Submit behavior (equivalent to Angular reactive-form `Validators.required`).
- List: fruits list and users list cards with the original list data.
- Infinite List: both infinite-scroll modes using `loadNews` from `src/data/news.ts` (1.5s delay, 7-page cycling, loading placeholders, bottom-threshold loading).
- Accordion: expandable items (Product Details, Reviews, Edit) with the original toggle behavior including programmatic toggle of the first item.
- Tabs: route tabset linking `/pages/layout/tabs/tab1` and `/tab2` through `<Outlet/>`, plus simple/full-width tabset examples; `tabs` index redirects to `tab1`.

## Validation

- Typecheck clean for layout files.
- Playwright: all 7 layout routes load with no errors; accordion expands/collapses; route tabs navigate tab1↔tab2 URL correctly; horizontal+vertical steppers render.

## Quirks / differences

- Angular's reactive forms replaced by controlled React state with equivalent required validation.
- Infinite-list fetch runs against the local `assets/data/news.json` copied into `public/assets` with the original 1500 ms delay.
