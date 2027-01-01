---
"@lynstack/gom-core": minor
"@lynstack/gom-react": minor
---

Controls are rounder: `--radius` is 12 px, from 10 px, so a button and a text field 40 px tall have a corner of 12 px, and a menu and a toast one of 14 px. Cards, dialogs and sheets keep theirs. `rounded-sm`, `rounded-md`, `rounded-lg` and `rounded-xl` change in your app's own classes too: they are 8, 10, 12 and 14 px.

An app that sets `--radius` itself keeps its base, and each corner is another share of it: `rounded-sm` is four sixths, `rounded-md` five, `rounded-xl` seven, and `rounded-2xl` to `rounded-4xl` eight, ten and twelve.
