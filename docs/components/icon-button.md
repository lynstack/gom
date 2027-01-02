# IconButton

An icon button is a button that shows only an icon, for places with no
room for text: the end of a row, a toolbar, a header. It requires an
accessible name, which it also shows in a tooltip on hover and on
keyboard focus.

<Import of="icon-button">

```tsx
import { IconButton } from "@lynstack/gom-react/icon-button";
```

</Import>

<Views>

<Guide>

<Example name="icon-button/variants">

```tsx
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";

/** A line icon supplied by the app, 20 px. The button's `label` is its accessible name. */
function icon(path: string): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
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

const PLUS = "M8 3v10M3 8h10";
const PENCIL = "M9.5 3.5l3 3M3 13l.5-3L11 2.5l2.5 2.5L6 12.5 3 13Z";
const DOWNLOAD = "M8 2.5v8m0 0 3-3m-3 3-3-3M3 13.5h10";
const MORE =
  "M2.5 8a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0ZM7.5 8a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0ZM12.5 8a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0Z";
const TRASH =
  "M2.5 4.5h11M6.5 4.5V3h3v1.5M4 4.5l.6 8.5h6.8l.6-8.5M6.75 7v3.5M9.25 7v3.5";
const HEADING = "M4 3v10M12 3v10M4 8h8";
const CHECK = "M3 8.5l3.5 3.5L13 4.5";
const ALERT = "M8 2.5L14.5 13.5h-13L8 2.5ZM8 6.5v3M8 11.5h.01";

/** Each variant. The variant tells the user what the action is for, and the default is `ghost`. */
function IconButtonVariants(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <IconButton label="Add a voice" variant="primary">
        {icon(PLUS)}
      </IconButton>
      <IconButton label="Rename" variant="secondary">
        {icon(PENCIL)}
      </IconButton>
      <IconButton label="Download" variant="outline">
        {icon(DOWNLOAD)}
      </IconButton>
      <IconButton label="More options">{icon(MORE)}</IconButton>
      <IconButton label="Delete forever" variant="destructive">
        {icon(TRASH)}
      </IconButton>
      <IconButton label="Heading" variant="active">
        {icon(HEADING)}
      </IconButton>
      <IconButton label="Synced" variant="success">
        {icon(CHECK)}
      </IconButton>
      <IconButton label="Offline" variant="warning">
        {icon(ALERT)}
      </IconButton>
    </div>
  );
}

export { IconButtonVariants };
```

</Example>

## Usage

```tsx
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";

function MoreButton({ icon, onOpen }: { icon: ReactNode; onOpen: () => void }) {
  return (
    <IconButton label="More options" onClick={onOpen}>
      {icon}
    </IconButton>
  );
}
```

- The children are the icon: one of the [set](../guides/icons.md), or
  your own.
- `label` is the accessible name. It is required, because an icon gives
  a screen reader nothing to read.
- The label also shows in a tooltip, on hover and on keyboard focus. Do
  not wrap an icon button in a [Tooltip](tooltip.md) of your own.
- `shortcut` shows the keys that do the same after the label in the
  tooltip, each as a [Kbd](kbd.md): `["⌘", "B"]` on a Mac, `["Ctrl",
"B"]` elsewhere. Your app listens for them, and exposes them with
  `aria-keyshortcuts="Meta+B"`, which a screen reader reads in the place
  of the tooltip.
- The default variant is `ghost`: an icon button usually sits among
  others, in a row or a toolbar.
- IconButton accepts every native `<button>` attribute, `ref`, `id` and
  `data-*` included, except `aria-label`, `aria-labelledby` and `title`:
  `label` replaces them.

### When to use

- For an action whose icon users recognize without text, where text does
  not fit: a toolbar, the end of a list row, a header.
- As the trigger of a [Menu](menu.md): the label then names the menu.

### When not to use

- Where there is room for text, use a [Button](button.md) with the icon
  before the text. Text is read faster than an icon is guessed.
- For the main action of a view, use a [Button](button.md).
- For an icon that stays pressed, use a
  [ToggleButton](toggle-button.md) with `labelHidden`, a
  [Switch](switch.md) or a [SegmentedControl](segmented-control.md).
- For navigation, use a link: put `iconButtonRecipe` on your own `<a>`
  and give it an `aria-label`.

### Do and don't

<Rules>

<Do example="icon-button/toolbar">

**Do** use an icon button where users know the icon without its label
and text would not fit: a toolbar, the end of a row.

</Do>

<Dont example="icon-button/main-action">

**Don't** show the main action of a view as an icon only. Give it text,
in a [Button](button.md).

</Dont>

</Rules>

## Examples

### Variants

The `variant` prop says what the action is for, as it does on a
[Button](button.md#variants). There is no `link` variant, because an
icon does not read as text, and no `destructive-ghost` or
`destructive-outline` variant. The example at the top of this page shows
each.

### Sizes

The `size` prop takes `xs`, `sm`, `compact`, `md` and `lg`, which are
squares of 28, 32, 36, 40 and 48 px. Render your icon at 14 px in `xs`,
16 px in `sm` and `compact`, and 20 px in `md` and `lg`. On touch
screens (`pointer: coarse`) every icon button is at least 44 px in each
direction.

<Example name="icon-button/sizes">

```tsx
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";

/** A download icon, supplied by the app, at the size its button needs. */
function downloadIcon(size: "size-3.5" | "size-4" | "size-5"): ReactNode {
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
      <path d="M8 2.5v8m0 0 3-3m-3 3-3-3M3 13.5h10" />
    </svg>
  );
}

/** The five sizes: squares of 28, 32, 36, 40 and 48 px, with an icon of 14, 16, 16, 20 and 20 px. */
function IconButtonSizes(): ReactNode {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <IconButton label="Download" size="xs" variant="outline">
        {downloadIcon("size-3.5")}
      </IconButton>
      <IconButton label="Download" size="sm" variant="outline">
        {downloadIcon("size-4")}
      </IconButton>
      <IconButton label="Download" size="compact" variant="outline">
        {downloadIcon("size-4")}
      </IconButton>
      <IconButton label="Download" size="md" variant="outline">
        {downloadIcon("size-5")}
      </IconButton>
      <IconButton label="Download" size="lg" variant="outline">
        {downloadIcon("size-5")}
      </IconButton>
    </div>
  );
}

export { IconButtonSizes };
```

</Example>

### In a row

Several icon buttons in a row, 4 px apart. When the pointer moves from
one to the next, the next tooltip shows without a delay. Three or more
that act on the same thing belong in a [Toolbar](toolbar.md), which is
one Tab stop.

<Example name="icon-button/toolbar">

```tsx
"use client";

import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";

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

const COPY =
  "M5.5 5.5v-2a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-2M3.5 5.5h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1Z";
const SHARE =
  "M8 10V2.5m0 0L5.5 5M8 2.5 10.5 5M3 9v3.5a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V9";
const TRASH =
  "M2.5 4.5h11M6.5 4.5V3h3v1.5M4 4.5l.6 8.5h6.8l.6-8.5M6.75 7v3.5M9.25 7v3.5";

function copy(): void {
  // The app copies the recording's link here.
}

function share(): void {
  // The app opens what shares the recording here.
}

function remove(): void {
  // The app deletes the recording here, once the user has confirmed.
}

/** Three actions on a recording, in a row, 4 px apart: each shows its label in a tooltip on hover and on keyboard focus. */
function IconButtonToolbar(): ReactNode {
  return (
    <div className="flex items-center gap-1">
      <IconButton label="Copy the link" onClick={copy} size="sm">
        {icon(COPY)}
      </IconButton>
      <IconButton label="Share" onClick={share} size="sm">
        {icon(SHARE)}
      </IconButton>
      <IconButton label="Delete forever" onClick={remove} size="sm">
        {icon(TRASH)}
      </IconButton>
    </div>
  );
}

export { IconButtonToolbar };
```

</Example>

### Loading state

`busy` and `disabled` work as they do on a
[Button](button.md#loading-state). An icon button in the loading state
(`busy`) keeps focus and still shows its tooltip on keyboard focus, so
change its `label` to say what is happening. You can put a
[Spinner](spinner.md) of the icon's size in place of the icon.

<Example name="icon-button/saving">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { useState } from "react";

/** A download icon, supplied by the app. */
function downloadIcon(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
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

/** An icon button in the loading state (`busy`) while it downloads: its label says so, and a second click does nothing. */
function IconButtonSaving(): ReactNode {
  const [saving, setSaving] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-3">
      <IconButton
        busy={saving}
        label={saving ? "Downloading…" : "Download"}
        onClick={() => {
          setSaving(true);
        }}
        variant="outline"
      >
        {downloadIcon()}
      </IconButton>
      <Button
        disabled={!saving}
        onClick={() => {
          setSaving(false);
        }}
      >
        Stop
      </Button>
    </div>
  );
}

export { IconButtonSaving };
```

</Example>

## Props

<Props of="IconButtonProps">

| Prop        | Type                                                                                                      | Default    | Description                                                                                                                                                                                                                                                                                                        |
| ----------- | --------------------------------------------------------------------------------------------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `label`     | `string`                                                                                                  | Required   | The accessible name, which is also the text of the tooltip. It says what the button does: "Delete the voice", not "Trash".                                                                                                                                                                                         |
| `shortcut`  | `readonly string[]`                                                                                       | —          | The keys that do the same when pressed together, each as it is printed on the keyboard: `["Ctrl", "B"]`, or `["⌘", "B"]` on a Mac. The tooltip shows them after the label, each as a Kbd. Your app listens for the keys. A screen reader does not read the tooltip: expose the same keys with `aria-keyshortcuts`. |
| `children`  | `ReactNode`                                                                                               | Required   | The icon, which your app supplies and sizes: 14 px in `xs`, 16 px in `sm` and `compact`, 20 px in `md` and `lg`.                                                                                                                                                                                                   |
| `variant`   | `"primary" \| "secondary" \| "outline" \| "ghost" \| "destructive" \| "active" \| "success" \| "warning"` | `"ghost"`  | What the action is for.                                                                                                                                                                                                                                                                                            |
| `size`      | `"xs" \| "sm" \| "compact" \| "md" \| "lg"`                                                               | `"md"`     | The side of the square: 28, 32, 36, 40 or 48 px.                                                                                                                                                                                                                                                                   |
| `busy`      | `boolean`                                                                                                 | `false`    | The loading state: an action is in progress. The button ignores clicks, submits nothing and is exposed as `aria-disabled`. Unlike `disabled`, it keeps focus.                                                                                                                                                      |
| `disabled`  | `boolean`                                                                                                 | `false`    | The native `disabled` attribute, for an action that is not available yet. The button cannot be clicked or focused, and shows no tooltip. For an action in progress, use `busy`.                                                                                                                                    |
| `type`      | `"button" \| "reset" \| "submit"`                                                                         | `"button"` | The native button type. Only `"submit"` submits a form.                                                                                                                                                                                                                                                            |
| `className` | `string`                                                                                                  | —          | Classes for layout only: margin, grid placement.                                                                                                                                                                                                                                                                   |

</Props>

IconButton also accepts every native `<button>` attribute: `onClick`,
`form`, `name`, `value`, `id`, `ref` and `data-*`. It does not accept
`aria-label`, `aria-labelledby` or `title`: `label` is all three.

`iconButtonRecipe`, exported beside the component, takes `variant`,
`size` and `className`, and returns the class names of an icon button.

## Keyboard interactions

| Key                                | Action                                                          |
| ---------------------------------- | --------------------------------------------------------------- |
| <kbd>Tab</kbd>                     | Moves focus to the button, in page order, and shows its tooltip |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Activates the button                                            |
| <kbd>Escape</kbd>                  | Hides the tooltip. Focus stays on the button                    |

## Accessibility

Accessibility (a11y) of the icon button:

- **Role and name.** It is a native `<button>` with `label` as its
  `aria-label`, as the
  [APG Button pattern](https://www.w3.org/WAI/ARIA/apg/patterns/button/)
  asks. The type makes `label` required.
- **Tooltip.** The tooltip repeats the accessible name for sighted
  users, so it has `aria-hidden="true"`: a screen reader reads the name
  once. It stays open while the pointer is over it, and
  <kbd>Escape</kbd> hides it, as on a
  [Tooltip](tooltip.md#accessibility). If your app passes
  `aria-describedby`, the button keeps it.
- **Focus.** The [focus ring](../foundations/states.md#focus) shows on
  keyboard focus (`:focus-visible`).
- **Loading state.** A button with `busy` has `aria-disabled="true"` and
  stays focusable.
- **Target size.** At least 44 by 44 px on touch screens
  (`pointer: coarse`).
- **Touch screens.** A tap shows no tooltip, so nothing shows the label
  there. Use an icon that needs no text, or make sure the row it is in
  says what it acts on.

Automated tests cover the role and name, the tooltip on hover and on
keyboard focus, the keyboard interactions, the focus ring and axe on
every state. Not tested with a screen reader.

[Icons](../guides/icons.md) has the icon size for each component.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- The tooltip cannot be turned off, shows only `label` and `shortcut`,
  and opens above the button (below it when there is no room above):
  there is no prop for another text or for its side.
- Touch screens show no tooltip.
- There are no `link`, `destructive-ghost` and `destructive-outline`
  variants.
- There is no round shape: every icon button is a square with rounded
  corners.
- The recipe does not size the icon: your app renders it at the size
  the button's `size` needs.
- `busy` renders no spinner: your app replaces the icon.
- IconButton always renders a `<button>`. For a link, use
  `iconButtonRecipe` on your own `<a>`, which then has no tooltip.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): one element, a native
`<button>`, with its label beside it in a [Tooltip](tooltip.md). The
recipe is `@lynstack/gom-core/icon-button`, and the component
`@lynstack/gom-react/icon-button`.

### Colors

Those of a [Button](button.md#colors), variant by variant, without
`link`, `destructive-ghost` and `destructive-outline`. So is the 1 px
border, transparent on all but `outline`.

### Measures

| Size      | Square | Corner | Icon  | On touch screens (`pointer: coarse`) |
| --------- | ------ | ------ | ----- | ------------------------------------ |
| `xs`      | 28 px  | 8 px   | 14 px | 44 px                                |
| `sm`      | 32 px  | 10 px  | 16 px | 44 px                                |
| `compact` | 36 px  | 10 px  | 16 px | 44 px                                |
| `md`      | 40 px  | 12 px  | 20 px | 44 px                                |
| `lg`      | 48 px  | 14 px  | 20 px | 48 px                                |

- The icon is centered, and supplied by the app: the recipe does not
  size it.
- Icon buttons in a row are 4 px apart.
- The square never stretches: `className`
  [adds only layout](../conventions.md#classes), a margin or a grid
  placement.
- A round shape is not offered:
  [Shape](../foundations/size-and-shape.md#shape) keeps the circle for
  the transport button of a player, which is a product's own component.

### States

Those of a [Button](button.md#states): at rest, hovered, focused,
pressed, busy and disabled, rendered the same way. What differs:

- **Its label shows** in a tooltip above it, or below it where there is
  no room: after the pointer rests on it for 400 ms, and immediately on
  keyboard focus. It hides when the pointer leaves, when focus leaves,
  on a click, and on Escape ([Tooltip](tooltip.md#states)).
- **Its shortcut** follows the label in the tooltip, 8 px after it, each
  key as a [Kbd](kbd.md#spec). The keys go to the next line together
  where the label leaves them no room.
- **A disabled icon button shows no tooltip.** A busy one has no pointer
  events either, and keeps focus: its tooltip shows on keyboard focus.
- **As the trigger of a [Menu](menu.md)**, its label shows until the
  menu opens, and names the menu.

### Text

`label`, the accessible name. The component ships no built-in text.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `icon-button/variants`,
  `icon-button/sizes`, `icon-button/toolbar`, `icon-button/shortcut`,
  `icon-button/saving` and `icon-button/main-action`;
- one for each variant, at `md`: `icon-button/primary` to
  `icon-button/destructive`, then `icon-button/active`,
  `icon-button/success` and `icon-button/warning`;
- `icon-button/xs`, `icon-button/sm` and `icon-button/lg`;
- `icon-button/ghost-busy` and `icon-button/ghost-disabled`;
- `icon-button/stacked-accents`, whose label has Ấ, Ễ, ỗ and ự, read in
  its tooltip;
- `icon-button/at-the-edge`, at the top corner of the screen, whose
  tooltip opens below it and shifts inward.

Hovered, focused and pressed are not cases: the contract test puts a
button in each, and reads the tooltip once it shows
(`apps/site/browser/icon-button.test.ts`).

</Spec>

</Views>
