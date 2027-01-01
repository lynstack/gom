---
"@lynstack/gom-core": minor
"@lynstack/gom-react": minor
---

`TextField`, `Select`, `Combobox`, `MultiCombobox` and `SegmentedControl` take `size="compact"`, 36 px tall, for a toolbar or a row of filters beside a button of that size.

`size` on a `TextField` is now this height, and no longer the native attribute, which a `PasswordField` does not take any more either: give the field a width with `className`.
