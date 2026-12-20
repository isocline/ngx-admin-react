# u07-modal-overlays — Modal & Overlay pages

## What changed

Ported `src/app/pages/modal-overlays/**` into `src/pages/modal/`:

- `ModalPages.tsx` (1,746 lines) + `ModalPages.css` — Dialog, Window, Popover, Tooltip, Toastr pages.
- Dialog: component/template showcase dialogs, backdrop options, Esc/backdrop-click options, prompt dialog returning a name to the parent list.
- Window: template/component windows with form, window controls/options, Escape/backdrop handling.
- Popover: tabs, form and card popovers using ported example components/styles.
- Tooltip: all placement/trigger demos with hover/focus/click behavior.
- Toastr: position, title, content, duration, status, destroy/prevent-duplicates/icon options and stacked Nebular-style toast rendering.

## Validation

- Typecheck clean.
- Playwright: all 5 routes render without page errors; dialog opens; window opens (overlay present); toastr trigger adds a toast.

## Quirks / differences

- React overlay portals/state replace `NbDialogService`, `NbWindowService`, `NbToastrService`; DOM/CSS classes mimic Nebular overlays.
- Some animation timing differs slightly from Nebular's Angular animations.
