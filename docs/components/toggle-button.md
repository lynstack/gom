# ToggleButton

A toggle button is a button that stays pressed. It turns one option on
or off, immediately, for what the user is working on: bold for the
selected text, a grid over a drawing. It exposes its state with
`aria-pressed`.

<Import of="toggle-button">

```tsx
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
```

</Import>

<Views>

<Guide>

<Example name="toggle-button/formats">

```tsx
"use client";

import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import { useState } from "react";

/** A line icon supplied by the app, 16 px. The button's `label` is its accessible name. */
function icon(path: string): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d={path} />
    </svg>
  );
}

const BOLD = "M5 3h3.5a2.5 2.5 0 0 1 0 5H5zM5 8h4.25a2.5 2.5 0 0 1 0 5H5z";
const ITALIC = "M7 3h5M4 13h5M9.5 3l-3 10";
const CODE = "M5.5 4.5 2 8l3.5 3.5M10.5 4.5 14 8l-3.5 3.5";

/** Three formats of the selected text, each on or off. They are controlled: the app keeps which are on in state, and updates it on each click. */
function ToggleButtonFormats(): ReactNode {
  const [bold, setBold] = useState(true);
  const [italic, setItalic] = useState(false);
  const [code, setCode] = useState(false);
  return (
    <div className="flex items-center gap-1">
      <ToggleButton
        icon={icon(BOLD)}
        label="Bold"
        labelHidden
        onPressedChange={setBold}
        pressed={bold}
        size="sm"
      />
      <ToggleButton
        icon={icon(ITALIC)}
        label="Italic"
        labelHidden
        onPressedChange={setItalic}
        pressed={italic}
        size="sm"
      />
      <ToggleButton
        icon={icon(CODE)}
        label="Code"
        labelHidden
        onPressedChange={setCode}
        pressed={code}
        size="sm"
      />
    </div>
  );
}

export { ToggleButtonFormats };
```

</Example>

## Usage

```tsx
"use client";

import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import type { ReactNode } from "react";
import { useState } from "react";

function BoldToggle({ icon }: { icon: ReactNode }) {
  const [bold, setBold] = useState(false);
  return (
    <ToggleButton
      icon={icon}
      label="Bold"
      labelHidden
      onPressedChange={setBold}
      pressed={bold}
    />
  );
}
```

- ToggleButton is controlled: pass `pressed`, and set it in
  `onPressedChange`, which is called with the new state.
- `label` is the accessible name, and is required. It says what the
  button turns on, and stays the same on and off: "Bold", not "Turn bold
  on". A screen reader announces the pressed state.
- With `labelHidden` the button shows only its `icon`, in a square, and
  its label in a tooltip on hover and on keyboard focus. Do not wrap it
  in a [Tooltip](tooltip.md) of your own. The type requires `icon` with
  `labelHidden`.
- `shortcut` shows the keys that do the same after the label in that
  tooltip, each as a [Kbd](kbd.md): `["⌘", "B"]` on a Mac, `["Ctrl",
"B"]` elsewhere. Your app listens for them, and exposes them with
  `aria-keyshortcuts="Meta+B"`, which a screen reader reads in the place
  of the tooltip.
  The type accepts it only with `labelHidden`.
- Several toggle buttons in a row are 4 px apart. Three or more belong
  in a [Toolbar](toolbar.md).
- ToggleButton accepts every native `<button>` attribute, `ref`, `id`
  and `data-*` included, except `onClick`, `type`, `aria-label`,
  `aria-labelledby`, `aria-pressed` and `title`.

### When to use

- For an option that is on or off for the thing the user is working on,
  among the tools of that thing: bold, italic, a ruler, a grid.
- For a change that takes effect immediately.

### When not to use

- For a setting that persists, with its label beside it, use a
  [Switch](switch.md).
- For a value that a form submits, use a [Checkbox](checkbox.md).
- For one choice out of a few, where selecting one deselects the
  others, use a [SegmentedControl](segmented-control.md).
- For an action that runs on every click, use a [Button](button.md) or
  an [IconButton](icon-button.md).
- For the trigger of a [Menu](menu.md), use a Button or an IconButton: a
  menu trigger exposes that it opens a menu, not that it is pressed.
  While a choice of that menu holds, give it `variant="active"`.

### Do and don't

<Rules>

<Do example="toggle-button/formats">

**Do** use a toggle button for an option that is on or off for the thing
the user is working on, among the tools of that thing.

</Do>

<Dont example="toggle-button/setting">

**Don't** use one for a setting that persists. Off, it looks like plain
text on the page. Use a [Switch](switch.md).

</Dont>

</Rules>

## Examples

### With a visible label

Without `labelHidden` a toggle button shows its label, alone or after
its `icon`. Where there is room, text is read faster than an icon is
guessed.

<Example name="toggle-button/with-words">

```tsx
"use client";

import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import { useState } from "react";

/** A line icon supplied by the app, 16 px, before the label of its button. */
function icon(path: string): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d={path} />
    </svg>
  );
}

const GRID = "M3 3h4v4H3zM9 3h4v4H9zM3 9h4v4H3zM9 9h4v4H9z";

/** Where there is room, a toggle button shows its label, alone or after an icon: text is read faster than an icon is guessed. */
function ToggleButtonWithWords(): ReactNode {
  const [numbered, setNumbered] = useState(false);
  const [gridded, setGridded] = useState(true);
  return (
    <div className="flex flex-wrap items-center gap-1">
      <ToggleButton
        label="Line numbers"
        onPressedChange={setNumbered}
        pressed={numbered}
        size="sm"
      />
      <ToggleButton
        icon={icon(GRID)}
        label="Grid"
        onPressedChange={setGridded}
        pressed={gridded}
        size="sm"
      />
    </div>
  );
}

export { ToggleButtonWithWords };
```

</Example>

### Sizes

The `size` prop takes `xs`, `sm`, `compact` and `md`, which are 28, 32,
36 and 40 px tall, as on a [Button](button.md#sizes). With `labelHidden`
the button is a square of that side: render the icon at 14 px in `xs`,
16 px in `sm` and `compact`, and 20 px in `md`. Before a visible label
the icon is 14 px in `xs` and 16 px in the other sizes. On touch screens
(`pointer: coarse`) every toggle button is at least 44 px in each
direction.

<Example name="toggle-button/sizes">

```tsx
"use client";

import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import { useState } from "react";

/** An italic icon, supplied by the app, at the size its button needs. */
function italicIcon(size: "size-3.5" | "size-4" | "size-5"): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className={size}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="M7 3h5M4 13h5M9.5 3l-3 10" />
    </svg>
  );
}

/** Each size, with the size of its icon where the icon stands alone. */
const SIZES = [
  ["xs", "size-3.5"],
  ["sm", "size-4"],
  ["compact", "size-4"],
  ["md", "size-5"],
] as const;

/** The four sizes, with only an icon and with a visible label: 28, 32, 36 and 40 px tall. */
function ToggleButtonSizes(): ReactNode {
  const [slanted, setSlanted] = useState(true);
  return (
    <div className="flex flex-wrap items-center gap-3">
      {SIZES.map(([size, icon]: (typeof SIZES)[number]) => (
        <ToggleButton
          icon={italicIcon(icon)}
          key={size}
          label="Italic"
          labelHidden
          onPressedChange={setSlanted}
          pressed={slanted}
          size={size}
        />
      ))}
      {SIZES.map(([size]: (typeof SIZES)[number]) => (
        <ToggleButton
          key={size}
          label="Italic"
          onPressedChange={setSlanted}
          pressed={slanted}
          size={size}
        />
      ))}
    </div>
  );
}

export { ToggleButtonSizes };
```

</Example>

### Loading state

`busy` and `disabled` work as they do on a
[Button](button.md#loading-state). A toggle button in the loading state
(`busy`) keeps focus and still exposes whether it is on. Its `label`
stays the same: to say that an action is in progress, say so beside the
button, or with
[`announce`](../foundations/states.md#announcing-a-change).

<Example name="toggle-button/saving">

```tsx
"use client";

import { FlagIcon } from "@lynstack/gom-react/icons/flag";
import type { ReactNode } from "react";
import { ToggleButton } from "@lynstack/gom-react/toggle-button";

function press(): void {
  // A button that is busy ignores a press.
}

/** A toggle button in the loading state: it is on, and the app is saving that. */
function ToggleButtonSaving(): ReactNode {
  return (
    <div className="flex items-center gap-3">
      <ToggleButton
        busy
        icon={<FlagIcon />}
        label="Flagged"
        onPressedChange={press}
        pressed
      />
      <span className="text-sm text-muted-foreground">Saving…</span>
    </div>
  );
}

export { ToggleButtonSaving };
```

</Example>

### Keeping focus in the text

A toggle button that formats the selected text must not take focus from
that text: the selection would be lost, and a phone would close its
keyboard. ToggleButton accepts the native `onMouseDown`, so prevent the
default action of the pointer there:

```tsx
"use client";

import { ToggleButton } from "@lynstack/gom-react/toggle-button";
import type { ReactNode } from "react";
import { useState } from "react";

function BoldToggle({ icon }: { icon: ReactNode }) {
  const [bold, setBold] = useState(false);
  return (
    <ToggleButton
      icon={icon}
      label="Bold"
      labelHidden
      onMouseDown={(event) => {
        event.preventDefault();
      }}
      onPressedChange={setBold}
      pressed={bold}
    />
  );
}
```

The click still reaches the button. With the keyboard, focus is on the
button, as it must be.

## Props

<Props of="ToggleButtonProps">

| Prop              | Type                                | Default  | Description                                                                                                                                                                                                                                                                                                                                                                               |
| ----------------- | ----------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`           | `string`                            | Required | The accessible name. It says what the button turns on: "Bold", not "Turn bold on". Keep it the same on and off: a screen reader announces the pressed state.                                                                                                                                                                                                                              |
| `icon`            | `ReactNode`                         | —        | The icon before the label, which your app supplies and sizes: 14 px in `xs`, 16 px in the other sizes. With `labelHidden`, it is all the button shows: 14 px in `xs`, 16 px in `sm` and `compact`, 20 px in `md`.                                                                                                                                                                         |
| `labelHidden`     | `boolean`                           | `false`  | Hides the label visually: the button shows only its icon, in a square. The label stays the accessible name, and shows in a tooltip on hover and on keyboard focus. Requires `icon`.                                                                                                                                                                                                       |
| `shortcut`        | `readonly string[]`                 | —        | The keys that do the same when pressed together, each as it is printed on the keyboard: `["Ctrl", "B"]`, or `["⌘", "B"]` on a Mac. The tooltip shows them after the label, each as a Kbd. Your app listens for the keys. A screen reader does not read the tooltip: expose the same keys with `aria-keyshortcuts`. Only with `labelHidden`: a button with a visible label has no tooltip. |
| `pressed`         | `boolean`                           | Required | Whether the button is on. It is controlled: the button renders what this prop says.                                                                                                                                                                                                                                                                                                       |
| `onPressedChange` | `(pressed: boolean) => void`        | Required | Called with the new state when the user clicks the button, `true` for on. Set `pressed` from it. Not called while `busy` or `disabled`.                                                                                                                                                                                                                                                   |
| `size`            | `"xs" \| "sm" \| "compact" \| "md"` | `"md"`   | The minimum height: 28, 32, 36 or 40 px.                                                                                                                                                                                                                                                                                                                                                  |
| `busy`            | `boolean`                           | `false`  | The loading state: an action is in progress. The button ignores clicks and is exposed as `aria-disabled`. Unlike `disabled`, it keeps focus.                                                                                                                                                                                                                                              |
| `disabled`        | `boolean`                           | `false`  | The native `disabled` attribute, for a tool that is not available yet. The button cannot be clicked or focused, and shows no tooltip. For an action in progress, use `busy`.                                                                                                                                                                                                              |
| `className`       | `string`                            | —        | Classes for layout only: margin, grid placement.                                                                                                                                                                                                                                                                                                                                          |

</Props>

ToggleButton also accepts every native `<button>` attribute:
`onMouseDown`, `aria-keyshortcuts`, `id`, `ref` and `data-*`. It does
not accept `onClick`, `type`, `aria-label` or `title`: `onPressedChange`
reports the click, the button never submits a form, and `label` is its
accessible name.

As the `trigger` of a [Popover](popover.md), a click opens the popover
and also calls `onPressedChange`. While `busy` it does neither.

`ToggleButtonProps` is `ToggleButtonBaseProps & ToggleButtonLabelProps`:
every prop, and the rule that `labelHidden` requires an `icon`. A
component that wraps a toggle button builds its props from the two
types, because `Omit` of `ToggleButtonProps` loses the rule:

```tsx
import type {
  ToggleButtonBaseProps,
  ToggleButtonLabelProps,
} from "@lynstack/gom-react/toggle-button";

type FormatProps = Omit<ToggleButtonBaseProps, "size"> & ToggleButtonLabelProps;
```

`toggleButtonRecipe`, exported beside the component, takes `size`,
`labelHidden` and `className`, and returns the class names of a toggle
button, for a `<button>` that has `aria-pressed`.

## Keyboard interactions

| Key                                | Action                                                                          |
| ---------------------------------- | ------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>                     | Moves focus to the button, in page order. With `labelHidden`, shows its tooltip |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Turns the button on or off. Focus stays on the button                           |
| <kbd>Escape</kbd>                  | Hides the tooltip of a button with `labelHidden`. Focus stays on the button     |

In a [Toolbar](toolbar.md#keyboard-interactions) the arrow keys move
from one button to the next, and <kbd>Tab</kbd> leaves the toolbar.

## Accessibility

Accessibility (a11y) of the toggle button:

- **Role and name.** It is a native `<button>` with `aria-pressed`, the
  toggle button of the
  [APG Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/).
  A screen reader announces its name and whether it is pressed.
- **A stable name.** The label is the same on and off, as the pattern
  asks. A label that changed with the state would say the state twice,
  or the opposite of it.
- **Hidden label.** With `labelHidden` the label is the button's
  `aria-label`. The tooltip repeats it for sighted users and has
  `aria-hidden="true"`, so the name is read once.
- **Not color alone.** A pressed button has a fill under it. In
  forced-colors mode, which drops that fill, it is filled with the
  system's selection colors.
- **Focus.** The [focus ring](../foundations/states.md#focus) shows on
  keyboard focus (`:focus-visible`).
- **Loading state.** A button with `busy` has `aria-disabled="true"`,
  stays focusable and keeps its `aria-pressed`.
- **Target size.** At least 44 by 44 px on touch screens
  (`pointer: coarse`). A tap shows no tooltip, so with `labelHidden` use
  an icon that needs no text.

Automated tests cover the role, the name and `aria-pressed`, the tooltip
of a button with `labelHidden`, the keyboard interactions, the focus
ring, forced colors and axe on every state. Not tested with a screen
reader.

[Icons](../guides/icons.md) has the icon size for each component.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- ToggleButton is controlled only: there is no `defaultPressed`.
- There is one look: no `variant` prop.
- There is no `lg` size.
- There is no toggle group. For one choice out of a few, use a
  [SegmentedControl](segmented-control.md); for several independent
  toggles, put toggle buttons in a [Toolbar](toolbar.md).
- The tooltip shows only with `labelHidden`, shows only `label` and
  `shortcut`, and does not show on touch screens.
- `busy` renders no spinner and changes no text.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): one element, a native
`<button>` with `aria-pressed`, and its label beside it in a
[Tooltip](tooltip.md) when it shows only its icon. The recipe is
`@lynstack/gom-core/toggle-button`, and the component
`@lynstack/gom-react/toggle-button`.

It has no variant: a toggle button with a border, alone on a page, is a
switch or a checkbox. It has no `lg`, the size of the main action of a
page.

### Colors

|     | At rest                          | Hovered                    |
| --- | -------------------------------- | -------------------------- |
| Off | No fill, with `muted-foreground` | `accent`, and `foreground` |
| On  | `primary` at 10%, with `primary` | The same                   |

- Off, it is a `ghost` [Button](button.md#colors).
- On, it has the [tint](../foundations/color.md) of a selected item, as
  a selected segment has, and does not change on hover.
- It has a 1 px border, transparent, so that forced-colors mode renders
  it as a button. There, a pressed button is filled in `Highlight`, with
  `HighlightText`, the system's selection colors.

### Measures

With a visible label, those of a [Button](button.md#measures) of its
size. With only its icon, those of an
[IconButton](icon-button.md#measures):

| Size      | Square | Corner | Icon  | On touch screens (`pointer: coarse`) |
| --------- | ------ | ------ | ----- | ------------------------------------ |
| `xs`      | 28 px  | 8 px   | 14 px | 44 px                                |
| `sm`      | 32 px  | 10 px  | 16 px | 44 px                                |
| `compact` | 36 px  | 10 px  | 16 px | 44 px                                |
| `md`      | 40 px  | 12 px  | 20 px | 44 px                                |

- The icon is supplied by the app: the recipe does not size it.
- Toggle buttons in a row are 4 px apart.
- A label too long for its line wraps, centered, and the button grows.
  The square never stretches.

### States

Of the [states](../foundations/states.md), those that apply:

| State    | What the user sees                               | Behavior                                                                    |
| -------- | ------------------------------------------------ | --------------------------------------------------------------------------- |
| At rest  | Off: no fill                                     | `aria-pressed="false"`                                                      |
| Selected | On: the tint, and its text in `primary`          | `aria-pressed="true"`                                                       |
| Hovered  | Off: the fill of `accent`, over 150 ms. On: none | Only where a pointer hovers                                                 |
| Focused  | The [focus ring](../foundations/states.md#focus) | On keyboard focus only (`:focus-visible`)                                   |
| Pressed  | A scale of 0.97, over 120 ms                     | Not with reduced motion                                                     |
| Busy     | Dimmed to half, as disabled is                   | `aria-disabled="true"`. A click, Enter and Space do nothing. It keeps focus |
| Disabled | Dimmed to half                                   | The native `disabled`: it cannot be focused or clicked                      |

With only its icon, its label shows as an
[IconButton](icon-button.md#states)'s does: after the pointer rests on
it for 400 ms, immediately on keyboard focus, and not at all when it is
disabled. A button with a visible label shows no tooltip.

### Text

`label`, the accessible name. The component ships no built-in text.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `toggle-button/formats`,
  `toggle-button/with-words`, `toggle-button/sizes`,
  `toggle-button/saving`, and `toggle-button/setting`, what not to do;
- `toggle-button/off` and `toggle-button/on`, with only an icon, at
  `md`, and `toggle-button/xs` and `toggle-button/sm`;
- `toggle-button/word-off` and `toggle-button/word-on`, with a visible
  label, at `md`, `toggle-button/word-xs` and `toggle-button/word-sm`,
  and `toggle-button/with-icon`;
- `toggle-button/on-busy` and `toggle-button/off-disabled`;
- `toggle-button/stacked-accents`, whose label has Ấ, Ễ, ỗ and ự, read
  in its tooltip;
- `toggle-button/long-label`, in a narrow column.

Hovered, focused and pressed are not cases: the contract test puts a
button in each, and reads the tooltip once it shows
(`apps/site/browser/toggle-button.test.ts`).

</Spec>

</Views>
