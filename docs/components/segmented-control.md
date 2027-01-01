# SegmentedControl

A segmented control lets the user select one option out of a few short
ones, all visible in one row: light or dark, a preview or its source.
One option is always selected.

<Import of="segmented-control">

```tsx
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
```

</Import>

<Views>

<Guide>

<Example name="segmented-control/theme">

```tsx
"use client";

import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { useState } from "react";

/** How the app looks. */
type Theme = "dark" | "light" | "system";

/** A segmented control with its label. It is controlled: state holds the selected value, and `onValueChange` updates it. */
function SegmentedControlTheme(): ReactNode {
  const [theme, setTheme] = useState<Theme>("light");
  return (
    <SegmentedControl
      label="Theme"
      onValueChange={setTheme}
      options={[
        { label: "Light", value: "light" },
        { label: "Dark", value: "dark" },
        { label: "System", value: "system" },
      ]}
      value={theme}
    />
  );
}

export { SegmentedControlTheme };
```

</Example>

## Anatomy

A segmented control has seven parts, and you write none of them: you
pass the label and the options, and `SegmentedControl` renders each
part. The input of a segment is visually hidden.

<Anatomy of="segmented-control" example="segmented-control/theme">

| Part              | From                 | Element                      | Description                                                                         |
| ----------------- | -------------------- | ---------------------------- | ----------------------------------------------------------------------------------- |
| `root`            | `<SegmentedControl>` | `fieldset role="radiogroup"` | The group, named by its label.                                                      |
| `text`            |                      | `div`                        | The wrapper of the label, above the track.                                          |
| `label`           | `label`              | `span`                       | The label of the control. It is the group's accessible name.                        |
| `list`            |                      | `div`                        | The track: the row of segments, with the border of a control.                       |
| `item`            | `options`            | `label`                      | A segment. A click anywhere on it selects it, and the selected one has the fill.    |
| `itemHiddenInput` |                      | `input type="radio"`         | The native radio button. It receives focus and key presses, and is visually hidden. |
| `itemText`        |                      | `span`                       | The label of a segment, which is the accessible name of its input.                  |

```tsx
<SegmentedControl
  label="…"
  options={[…]}
  value={…}
  onValueChange={…}
/>
```

</Anatomy>

## Usage

```tsx
"use client";

import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { useState } from "react";

type Theme = "light" | "dark" | "system";

function ThemePicker() {
  const [theme, setTheme] = useState<Theme>("system");
  return (
    <SegmentedControl
      label="Theme"
      value={theme}
      onValueChange={setTheme}
      options={[
        { value: "light", label: "Light" },
        { value: "dark", label: "Dark" },
        { value: "system", label: "System" },
      ]}
    />
  );
}
```

- The control is controlled: it shows `value`, and calls
  `onValueChange` with the `value` of the segment the user selects.
  `value` is always the `value` of one of the segments. It is not
  uncontrolled: there is no `defaultValue`.
- The segments are data, `options`, in the order they are shown.
  `value` is typed as the union of their values, so `onValueChange`
  accepts your `useState` setter with no cast.
- It always has a label, visible above it unless you hide it with
  `labelHidden` ([In a toolbar](#in-a-toolbar)).
- It is as wide as its labels need. `className="w-full"` makes it fill
  its container, and the segments then share the row in proportion to
  the length of their labels.
- Labels too long for the row wrap to a second line inside their
  segment. No word is truncated or broken.
- Every string is a prop: the component ships no built-in text.
- `ref` and `id` go to the radio button that Tab reaches, and `data-*`
  attributes to the root ([Props](#props)).

### When to use

- For two to about five options of one or two words each, of which
  exactly one is always selected: a theme, a view mode, a unit.
- Among the buttons of a toolbar, with `labelHidden` and the size of the
  buttons: `sm`, or `compact`.

### When not to use

- For switching between panels of content, use [Tabs](tabs.md): a tab
  names its panel, and a screen reader moves from one to the other. A
  segmented control holds a value, which a form can submit; what it
  changes on the page is up to your app.
- For options of several words, options that need a description, a
  choice that can be empty at first, or a choice that can be invalid,
  use [RadioGroup](radio-group.md), which wraps and has an error
  message.
- For many options, or where there is no room for the row, use a
  [Select](select.md) in a form, or the `MenuRadioGroup` of a
  [Menu](menu.md) behind a button of a toolbar.
- For one setting that is on or off, use [Switch](switch.md): a
  segmented control chooses between named things.
- For buttons that each stay pressed independently, such as bold and
  italic, use [ToggleButton](toggle-button.md).

### Do and don't

<Rules>

<Do example="segmented-control/theme">

**Do** use a segmented control for two to five short options of one
kind.

</Do>

<Dont example="segmented-control/long-words">

**Don't** put a sentence in a segment. For options that need longer
text, use a [RadioGroup](radio-group.md).

</Dont>

</Rules>

## Examples

### With icons

A segment takes an icon before its label, 16 px, as a
[Button](button.md) does. Give the icon `aria-hidden="true"`: the label
names the segment. The label stays visible: there are no icon-only
segments.

<Example name="segmented-control/with-icons">

```tsx
"use client";

import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { useState } from "react";

/** How the app looks. */
type Theme = "dark" | "light" | "system";

/** A line icon your app supplies, 16 px. The label of its segment names it. */
function icon(path: string): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-4 shrink-0"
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

const SUN =
  "M8 1.5V3M8 13v1.5M1.5 8H3M13 8h1.5M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1M8 5.25a2.75 2.75 0 1 0 0 5.5 2.75 2.75 0 0 0 0-5.5Z";
const MOON = "M13.5 9.2A5.75 5.75 0 0 1 6.8 2.5a5.75 5.75 0 1 0 6.7 6.7Z";
const SCREEN = "M2.5 3h11v7.5h-11zM5.5 13.5h5M8 10.5v3";

/** Each segment with an icon before its label. The icon is hidden from screen readers: the label names the segment. */
function SegmentedControlWithIcons(): ReactNode {
  const [theme, setTheme] = useState<Theme>("dark");
  return (
    <SegmentedControl
      label="Theme"
      onValueChange={setTheme}
      options={[
        { icon: icon(SUN), label: "Light", value: "light" },
        { icon: icon(MOON), label: "Dark", value: "dark" },
        { icon: icon(SCREEN), label: "System", value: "system" },
      ]}
      value={theme}
    />
  );
}

export { SegmentedControlWithIcons };
```

</Example>

### On a gray track

`variant="muted"` draws a gray track with no border, and the selected
segment raised from it, in the color of a card, with the label in the
color of the page's text. Use it beside bordered fields and buttons, where one more border is
too much, and keep one look for every segmented control of your app.

<Example name="segmented-control/muted">

```tsx
"use client";

import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { useState } from "react";

/** How a list is laid out. */
type Layout = "grid" | "list";

/** A segmented control on a gray track, with the selected segment in the color of a card. */
function SegmentedControlMuted(): ReactNode {
  const [layout, setLayout] = useState<Layout>("list");
  return (
    <SegmentedControl
      label="Layout"
      onValueChange={setLayout}
      options={[
        { label: "List", value: "list" },
        { label: "Grid", value: "grid" },
      ]}
      value={layout}
      variant="muted"
    />
  );
}

export { SegmentedControlMuted };
```

</Example>

### In a toolbar

`size="sm"` is as tall as the small buttons of a toolbar, with text of
12 px. With
`labelHidden` the label is visually hidden and still names the control
for screen readers: hide it only where the labels of the segments say
what is being chosen.

<Example name="segmented-control/in-a-toolbar">

```tsx
"use client";

import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { useState } from "react";

/** What an editor shows of a text. */
type View = "preview" | "source";

/** A line icon your app supplies, 16 px. The button's `label` is its accessible name. */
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

const BOLD = "M4.5 3h4a2.5 2.5 0 0 1 0 5h-4zM4.5 8h4.75a2.5 2.5 0 0 1 0 5H4.5z";
const LIST = "M6 4h7.5M6 8h7.5M6 12h7.5M2.75 4h.5M2.75 8h.5M2.75 12h.5";

function embolden(): void {
  // The app makes the selected text bold here.
}

function list(): void {
  // The app turns the chosen lines into a list here.
}

/** A small segmented control at the end of a toolbar, with a hidden label: its segments say what is being chosen. */
function SegmentedControlInAToolbar(): ReactNode {
  const [view, setView] = useState<View>("preview");
  return (
    <div className="flex w-full max-w-md items-center gap-1">
      <IconButton label="Bold" onClick={embolden} size="sm">
        {icon(BOLD)}
      </IconButton>
      <IconButton label="List" onClick={list} size="sm">
        {icon(LIST)}
      </IconButton>
      <SegmentedControl
        className="ms-auto"
        label="View"
        labelHidden
        onValueChange={setView}
        options={[
          { label: "Preview", value: "preview" },
          { label: "Source", value: "source" },
        ]}
        size="sm"
        value={view}
      />
    </div>
  );
}

export { SegmentedControlInAToolbar };
```

</Example>

### Full width

With `className="w-full"` the control fills its container. Each segment
takes the space its label needs, and they share what is left.

<Example name="segmented-control/full-width">

```tsx
"use client";

import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { useState } from "react";

/** How a note is kept from other readers. */
type Lock = "link" | "off" | "passphrase";

/** A segmented control that fills its column: the segments share the row in proportion to the length of their labels. */
function SegmentedControlFullWidth(): ReactNode {
  const [lock, setLock] = useState<Lock>("passphrase");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <SegmentedControl
        className="w-full"
        label="Encryption"
        onValueChange={setLock}
        options={[
          { label: "Off", value: "off" },
          { label: "Passphrase", value: "passphrase" },
          { label: "Secret link", value: "link" },
        ]}
        value={lock}
      />
    </div>
  );
}

export { SegmentedControlFullWidth };
```

</Example>

## Props

<Props of="SegmentedControlProps">

| Prop            | Type                              | Default     | Description                                                                                                                                                                                                                                             |
| --------------- | --------------------------------- | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`         | `ReactNode`                       | Required    | The label of the control, shown above it. It is the control's accessible name.                                                                                                                                                                          |
| `labelHidden`   | `boolean`                         | `false`     | Hides the label visually. It still names the control for screen readers. Use it only where the labels of the segments, or visible text beside the control, say what is being chosen.                                                                    |
| `value`         | `Value`                           | Required    | The `value` of the selected segment. The control is controlled: it shows this value.                                                                                                                                                                    |
| `onValueChange` | `(value: Value) => void`          | Required    | Called with the `value` of the segment the user selects, by a click or with the arrow keys, so that your app updates `value`.                                                                                                                           |
| `options`       | `readonly SegmentOption<Value>[]` | Required    | The segments, in the order they are shown.                                                                                                                                                                                                              |
| `size`          | `"sm" \| "compact" \| "md"`       | `"md"`      | The height of the control: 32 px, with text of 12 px, or 36 or 40 px, with text of 14 px. `compact`, 36 px, is for a toolbar, beside a Button of the same size. On touch screens (`pointer: coarse`) each segment is at least 44 px tall at every size. |
| `variant`       | `"outline" \| "muted"`            | `"outline"` | The look of the control: `outline`, a track with a border and a selected segment in a tint of `primary`, or `muted`, a gray track and a selected segment in the color of a card, for a control beside bordered fields and buttons.                      |
| `name`          | `string`                          | —           | The name the selected value is submitted under in a form. Without one, the control uses a generated name, which a natively submitted form would submit too: pass a name in a form.                                                                      |
| `disabled`      | `boolean`                         | `false`     | Disables the whole control, for a choice that is not available yet. No segment can be clicked or focused.                                                                                                                                               |
| `className`     | `string`                          | —           | Classes for layout only, on the root: margin, width, placement in a row.                                                                                                                                                                                |
| `id`            | `string`                          | —           | The `id` of the radio button that Tab reaches: the selected one, or else the first that is not disabled. The ids of the label and of each segment are derived from it. Generated with `useId` when omitted.                                             |
| `ref`           | `Ref<HTMLInputElement>`           | —           | The radio button that Tab reaches: the selected one, or else the first that is not disabled. Use it to move focus to the control.                                                                                                                       |
| `data-*`        | `boolean \| number \| string`     | —           | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                               |

</Props>

### Props of SegmentOption

One entry of the control's `options`.

<Props of="SegmentOption">

| Prop       | Type        | Default  | Description                                                                                                                        |
| ---------- | ----------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `value`    | `Value`     | Required | What the control's `value` is while this segment is selected, and what a form submits for it. Unique within the control.           |
| `label`    | `ReactNode` | Required | The segment's label, which is the accessible name of its radio button.                                                             |
| `icon`     | `ReactNode` | —        | An icon before the label, 16 px. It is not part of the accessible name: the label names the segment. Give it `aria-hidden="true"`. |
| `disabled` | `boolean`   | `false`  | The segment cannot be selected. It cannot be clicked, and the arrow keys skip it.                                                  |

</Props>

`SegmentedControl` accepts only these props.

- `ref` and `id` go to the radio button that <kbd>Tab</kbd> reaches,
  that of the selected segment, and move with the selection.
- `data-*` attributes, such as `data-testid`, go on the root, the
  `<fieldset>`. They never replace a part's own `data-part`.
- In a form, the control submits the `value` of the selected segment
  under its `name`. Without a `name` it uses a generated one, which a
  form would submit too: pass a `name` in a form. A form reset does not
  call `onValueChange`: the control is controlled, so reset your own
  state in the form's `onReset`. There is no `required`, because one
  segment is always selected.

`segmentedControlRecipe`, exported beside the component, takes `size`,
`variant`, `labelHidden` and `classNames`. For every state, its classes
read the radio buttons themselves.

## Keyboard interactions

| Key                        | Action                                                                                          |
| -------------------------- | ----------------------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>             | Moves focus to the selected segment. Pressed again, it leaves the control                       |
| <kbd>→</kbd>, <kbd>↓</kbd> | Moves focus to the next segment and selects it. From the last segment it wraps to the first     |
| <kbd>←</kbd>, <kbd>↑</kbd> | Moves focus to the previous segment and selects it. From the first segment it wraps to the last |

The control is one Tab stop. The arrow keys skip a disabled segment.

## Accessibility

Accessibility (a11y) of the segmented control:

- **Role and name.** It is a radio group: the control is a
  `<fieldset>` with `role="radiogroup"`, named by its label
  (`aria-labelledby`), and each segment is a native
  `<input type="radio">` inside its `<label>`, named by the segment's
  label alone. An icon is not part of the name. It is not a tab list:
  it controls no panel.
- **Pattern.** It follows the
  [APG Radio Group pattern](https://www.w3.org/WAI/ARIA/apg/patterns/radio/).
  The keyboard behavior is the browser's own, for native radio buttons
  that share one `name`: the component adds no key handling.
- **Focus.** Focus is on the radio button of the selected segment, and
  the [focus ring](../foundations/states.md#focus) shows around the
  whole track on keyboard focus (`:focus-visible`).
- **Not color alone.** The selected segment differs by its fill, which
  is a shape and not a hue alone, and by the color of its label. Neither
  has 3:1 against what it stands beside: see
  [Limitations](#limitations).
- **Target size.** On touch screens (`pointer: coarse`) each segment is
  at least 44 px tall and 44 px wide, in every size.
- **Forced colors and reduced motion.** In forced-colors mode the
  track is shown by its border, and the selected segment has an
  outline that no other segment has. With `prefers-reduced-motion` the
  colors change without a transition.

Automated tests cover the roles and names, the keyboard interactions,
the focus ring, native form submission, forced colors, and axe on every
state. Not tested with a screen reader.

[Forms](../guides/forms.md) covers form data and form libraries, and
[Icons](../guides/icons.md) the icon sizes.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- Controlled only. There is no `defaultValue`, and no empty selection:
  `value` must be the `value` of a segment.
- The component accepts only the props listed above, plus `data-*`.
  Other native attributes are not passed through: there is no
  `onChange`, `onBlur`, `onFocus`, `autoFocus`, `form` or `aria-*`
  prop.
- There are no icon-only segments. A segment always shows its label.
- The selection indicator does not slide from one segment to the next:
  the fill changes in place.
- Segments are not equal in width. Each is as wide as its label needs.
- There is no description, no error message, no `required` and no
  loading state (`busy`). To explain the choice, write text below the
  control. For a choice that can be invalid, use
  [RadioGroup](radio-group.md).
- There is no vertical orientation and no 48 px size.
- The selected segment has no edge of 3:1 against its track, in either
  look. In `muted` its fill has 1.1:1 to 1.5:1 against the track, and its
  label 1.7:1 to 3:1 against the color of the others, by theme and
  scheme. Where a user must tell at a glance what is selected, say it in
  words beside the control, or use a [RadioGroup](radio-group.md).
- The segments are the `options` array. You cannot pass elements as
  children.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): it is one control, so an
app passes its values and text, and composes nothing. The segments are
data, `options`, as the options of a
[RadioGroup](radio-group.md#form) are. The recipe is
`@lynstack/gom-core/segmented-control`, and the component
`@lynstack/gom-react/segmented-control`.

The control is the browser's own: radio buttons with one name. So the
component uses no part of Ark UI
([TypeScript and React](../conventions.md#typescript-and-react)).

What it shares with a RadioGroup is each in one module: the column that
names a group of native controls (`group-fieldset.tsx` of the React
package), what reads the value of a radio button (`radio-value.ts`),
and the classes of its label (`field-parts.ts` of the core).

### Parts

Each part has the name that Ark UI gives it.

| Part              | Description                                                                                                 |
| ----------------- | ----------------------------------------------------------------------------------------------------------- |
| `root`            | The group: a `<fieldset role="radiogroup">`, with `aria-labelledby`                                         |
| `text`            | The wrapper of the label, as in a [TextField](text-field.md#parts)                                          |
| `label`           | The label of the control, above the track. Always rendered, a `<span>` that names the group                 |
| `list`            | The track: the row of segments, a box with the border of a control                                          |
| `item`            | A segment, a `<label>`: its input, its icon if it has one, and its label. A click anywhere on it selects it |
| `itemHiddenInput` | A native `<input type="radio">`, visually hidden. It receives focus and key presses                         |
| `itemText`        | The label of a segment, which names its input                                                               |

- `root`, `label`, `item` and `itemText` are parts of Ark UI's
  SegmentGroup, read from the installed version, and `list` is that of
  its Tabs: in Ark UI the root is the track, and here the label is
  above it. `itemHiddenInput` is the name of its component for the
  input, which has no part. `text` is the library's own.
- The recipe gives `itemText` no class: it is the part that names the
  input.
- It has no `itemControl`, because nothing is rendered for the input
  but the segment, and no `indicator`, because
  [nothing slides](#limitations).
- A hidden label takes no space: the track stands alone.

### Size

| Measure                           | `md`                                 | `compact`                            | `sm`                                  |
| --------------------------------- | ------------------------------------ | ------------------------------------ | ------------------------------------- |
| Track                             | 40 px tall, with a corner of 12 px   | 36 px tall, with a corner of 10 px   | 32 px tall, with a corner of 10 px    |
| Border, and padding inside it     | 1 px, 3 px                           | 1 px, 2 px                           | 1 px, 1 px                            |
| Segment                           | 32 px tall, with a corner of 8 px    | 30 px tall, with a corner of 8 px    | 28 px tall, with a corner of 8 px     |
| Padding of a segment              | 12 px at each side                   | 12 px at each side                   | 10 px at each side                    |
| Gap between an icon and the label | 8 px                                 | 6 px                                 | 6 px                                  |
| Gap between two segments          | 2 px                                 | 2 px                                 | 2 px                                  |
| Text                              | 14 px on a 20 px line, at weight 500 | 14 px on a 20 px line, at weight 500 | 12 px on an 18 px line, at weight 500 |

- The corner of a segment is the track's less the gap between them
  ([Shape](../foundations/size-and-shape.md#shape)): 12 px less 4 px,
  and 10 px less 2 px. That of `compact` is 8 px too, 1 px over the 7 px
  of the rule.
- The label is that of a [TextField](text-field.md#size), 6 px above
  the track.
- The control is as wide as its labels need, and never wider than its
  container. Asked to fill its container, the segments share the row
  in proportion to the length of their labels.
- On touch screens (`pointer: coarse`) a segment is at least 44 px tall
  and 44 px wide, at every size: the track is 52 px tall in `md`, 50 px
  in `compact` and 48 px in `sm`.
- A segment is never narrower than its longest word. In a row that is
  too narrow, each segment gives up space and its label wraps to a
  second line, centered: no word is truncated or broken.
- A row whose labels still do not fit, each word on a line of its own,
  scrolls horizontally inside the track, with no scrollbar shown, as a
  row of [Tabs](tabs.md) does, and the segment that receives focus
  scrolls into view. The page never scrolls horizontally, at 320 px
  either. The scrollbar is hidden by `scrollbar-width`, and by WebKit's
  own pseudo-element for a Safari before 18.2, which lacks that
  property.
- A word of the control's label too long for its line breaks: the
  label never makes the control wider than its container.

### Colors

| Part                    | `outline`, the default                        | `muted`                                                                  |
| ----------------------- | --------------------------------------------- | ------------------------------------------------------------------------ |
| Track                   | `card`, with a border in `input`              | `muted`, with a transparent border                                       |
| Segment                 | No fill, with `muted-foreground`              | The same                                                                 |
| Segment under a pointer | `foreground`                                  | The same                                                                 |
| Selected segment        | `primary` at 10%, with its label in `primary` | `card`, with its label in `foreground`, an edge in `border` and a shadow |

In `muted` the fill of the selected segment is close to the track's, and
in dark it is the darker of the two. A faint edge and a small shadow
raise it. An edge in `input` would have 3:1 against the track, and makes
the segment look like a text field.

Each pair is one that the themes are already measured at: `primary` on
its own 10% tint is the pair of a [Badge](badge.md).

### States

Of the [states](../foundations/states.md), those that apply:

| State    | What the user sees                                                                                                          | Behavior                                                                                       |
| -------- | --------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| At rest  | Its label in `muted-foreground`                                                                                             |                                                                                                |
| Hovered  | Its label in `foreground`, over 150 ms                                                                                      | Only where a pointer hovers, and not on the selected one                                       |
| Focused  | The [focus ring](../foundations/states.md#focus) around the whole control                                                   | On keyboard focus only (`:focus-visible`)                                                      |
| Selected | Its fill, and the color of its label                                                                                        | The colors change over 150 ms. Nothing slides                                                  |
| Disabled | The segment dimmed to half, or each segment, the label and the border of the track of a control that is disabled as a whole | The native `disabled`, on the input or on the `<fieldset>`, which disables each input it holds |

- **One segment is selected at a time**, and always one: the app's
  `value` is the `value` of a segment.
- **Selecting with the arrow keys moves focus too.**
- **The arrow keys wrap at both ends in every browser.** The browser
  moves the selection itself, and WebKit stops at an end where Chromium
  and Firefox wrap, so the control handles the arrow key that would
  leave it there and selects the segment at the other end.
- **The track is not a Tab stop.** It can scroll, and Firefox makes
  every scrollable element a Tab stop. The track has `tabindex="-1"`,
  so Tab goes straight to the selected segment. A disabled control's
  track has no `tabindex`.
- There is no pressed state: a click selects. Busy, invalid, loading (a
  skeleton), empty and failed do not apply.
- With reduced motion the colors change with no transition.
- In forced-colors mode the track is shown by its border, and the
  selected segment by an outline of its own.

### Text

The `label` of the control, and the label of each segment. The
component ships no built-in text.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `segmented-control/theme`,
  `segmented-control/with-icons`, `segmented-control/muted`,
  `segmented-control/in-a-toolbar`,
  which is `sm` with its label hidden, `segmented-control/full-width`
  and `segmented-control/long-words`;
- `segmented-control/two`, which keeps its own value in state, so that
  the contract test selects in it by a click and with the arrow keys;
- `segmented-control/small`, `sm` with its label visible;
- `segmented-control/compact`, `compact` in both variants;
- `segmented-control/muted-small` and `segmented-control/muted-disabled`,
  on a gray track;
- `segmented-control/disabled` and
  `segmented-control/disabled-segment`, with a segment that the arrow
  keys skip;
- `segmented-control/in-a-form`, with a `name`, whose form the contract
  test reads;
- `segmented-control/stacked-accents`, with Ấ, Ễ, ỗ and ự in the label
  and the segments, in capitals too;
- `segmented-control/long`, in a narrow column, where the label of each
  segment wraps to a second line;
- `segmented-control/long-word`, whose label holds a word with no
  space, which breaks;
- `segmented-control/crowded`, five segments in a column too narrow for
  their labels, which scroll in their track.

Hovered and focused are not cases: the contract test puts a segment in
each (`apps/site/browser/segmented-control.test.ts`).

</Spec>

</Views>
