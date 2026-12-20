# u11-editors — Editors pages

## What changed

Ported `src/app/pages/editors/**` and shared TinyMCE wrapper into `src/pages/editors/EditorsPages.tsx`:

- TinyMCE: initializes the original global TinyMCE 4 (`public/scripts.js`) on a textarea/textare with source skin config (`assets/skins/lightgray`, link/paste/table plugins, modern theme) and destroys on unmount.
- CKEditor: dynamically loads CKEditor 4.6.2 from the original `//cdn.ckeditor.com/4.6.2/full-all/` base path, initializes with `{ extraPlugins: 'divarea', height: '320' }`, destroys on unmount, and shows a styled textarea fallback if the CDN is unavailable.

## Validation

- Typecheck clean.
- Playwright: both routes render and editors initialize and clean up. Only informational browser/CDN console notices (`unload` permissions policy, CKEditor 4.6.2 security notice) are emitted.

## Quirks / differences

- CKEditor requires network access to the CDN; offline shows fallback textarea.
- TinyMCE 4 / CKEditor 4 are legacy versions preserved for parity (same as Angular source).
