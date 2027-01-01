---
"@lynstack/gom-react": patch
---

Fixed: the button of a `Panel` said `aria-expanded="false"` while the panel was open as a sheet, under 640 px. It says `true` in both kinds.
