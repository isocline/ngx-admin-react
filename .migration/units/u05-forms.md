# u05-forms — Forms pages

## What changed

Ported `src/app/pages/forms/**` into `src/pages/forms/`:

- `FormsPages.tsx` — Form Inputs, Form Layouts, Buttons, Datepicker pages.
- `formHelpers.tsx`, `forms-pages.css` — shared input/select/button helpers and structural CSS.
- `DatepickerControl.tsx` — interactive Nebular-style datepicker/calendar popover with min/max dates, date selection, range/DateTime demos matching the Angular page.

## Validation

- Typecheck clean.
- Playwright: `/pages/forms/{inputs,layouts,buttons,datepicker}` load with no errors and matching visible sections/data.

## Quirks / differences

- Datepicker uses a React calendar popover; date values and validation boundaries match Angular's `NbDateService` demos. Overlay positioning may differ by a few pixels from Angular CDK.
- Inputs/buttons use Nebular wrapper primitives with equivalent `[nbInput]`/`[nbButton]` attributes and classes.
