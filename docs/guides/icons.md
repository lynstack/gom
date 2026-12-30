# Icons

Gốm ships no icons. You pass your own wherever a component shows one:
any icon set that renders an `<svg>` works, and so does an inline SVG.

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { IconButton } from "@lynstack/gom-react/icon-button";

function DownloadIcon(props: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      className={props.className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="M8 2.5v8m0 0 3-3m-3 3-3-3M3 13.5h10" />
    </svg>
  );
}

export function Downloads() {
  return (
    <div className="flex items-center gap-2">
      <Button>
        <DownloadIcon className="size-4 shrink-0" />
        Download
      </Button>
      <IconButton label="Download">
        <DownloadIcon className="size-5" />
      </IconButton>
    </div>
  );
}
```

With an icon package, pass its component the same classes, for example
`<Download aria-hidden="true" className="size-4 shrink-0" />`.

## Sizes

A component does not size the icon: give it a size class. `size-3.5` is
14 px, `size-4` is 16 px, `size-5` is 20 px and `size-6` is 24 px. These
sizes fit each component.

| Where                                   | Icon size                                                          |
| --------------------------------------- | ------------------------------------------------------------------ |
| `Button`, beside its text               | 14 px in `xs`, 16 px in the other sizes                            |
| `IconButton`                            | 14 px in `xs`, 16 px in `sm` and `compact`, 20 px in `md` and `lg` |
| `ToggleButton`, `icon` beside its label | 14 px in `xs`, 16 px in the other sizes                            |
| `ToggleButton` with `labelHidden`       | 14 px in `xs`, 16 px in `sm` and `compact`, 20 px in `md`          |
| `SplitButton`, beside its text          | 16 px                                                              |
| `SegmentedControl`, an option's `icon`  | 16 px                                                              |
| `Select`, an option's `icon`            | 16 px                                                              |
| `Tab`, beside its text                  | 16 px                                                              |
| `Banner`, `icon`                        | 20 px                                                              |
| `StatusScreen`, `icon`                  | 24 px                                                              |

Beside text, add `shrink-0` so that a long label does not squeeze the
icon.

## Color

Draw the icon with `currentColor` (`stroke="currentColor"` or
`fill="currentColor"`). It then takes the color of the text beside it,
in every variant, state and theme, and in forced colors.

## Accessibility

An icon is decoration when text beside it, or the component's `label`,
says the same thing. Hide it from screen readers with
`aria-hidden="true"` on the `<svg>`.

- **Beside text** (`Button`, `SplitButton`, `Tab`, `MenuItem`, an option
  of a `SegmentedControl` or of a `Select`, the `icon` of a
  `ToggleButton`): you add `aria-hidden="true"`.
- **Alone** (`IconButton`, a `ToggleButton` with `labelHidden`): the
  required `label` names the button and shows in a tooltip. The icon
  still takes `aria-hidden="true"`.
- **`Banner` and `StatusScreen`** hide their `icon` for you: the text of
  the component says what it shows.

Do not rely on an icon alone to carry meaning that no text states.

## Limitations

- No icon component, and no built-in icon set.
- `Toast` shows the mark of its variant and takes no icon of your own.
