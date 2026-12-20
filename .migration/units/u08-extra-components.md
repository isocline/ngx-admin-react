# u08-extra-components — Extra Components pages

## What changed

Ported `src/app/pages/extra-components/**` into `src/pages/extra/ExtraPages.tsx`:

- Alert: colored/outline/accent alert cards with all statuses.
- Progress Bar: status/size/value demos and interactive ±25 bar with status thresholds.
- Spinner: sizes, colors, button-with-spinner groups (3s timers) and spinner-in-tabs (1s timer) with cleanup on unmount.
- Calendar: single date calendars (with week numbers and bounding month), range calendar, custom day-cell calendar with `(day + 100) * day$` captions, month navigation and selection updates.
- Calendar Kit: 12-month (4×3) year grid with mini day pickers and selectable dates.
- Chat: ported message fixtures, sender avatars/initials, text/file/quote/map message types, chat form input/Enter/send, bot reply rules with 500ms delayed replies, random gif/pic/file-group reply URLs and timer cleanup. Map messages use a keyless OpenStreetMap embed instead of the upstream Google static map key.

## Validation

- Typecheck clean.
- Playwright: all 6 routes load without page/console errors; calendar/chat/calendar-kit/alert/progress/spinner render; chat sends messages and bot replies.

## Quirks / differences

- Chat map preview uses OpenStreetMap embed (no copied Google Maps key).
- Chat drag-and-drop file upload is not implemented (text send + bot media/file/quote/map reply types are).
- Calendar DOM/CSS recreated from Nebular markup with equivalent selection/range behavior.
