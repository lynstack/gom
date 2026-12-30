# Popover

A popover is a small overlay anchored to the button that opened it, for
your own content: a note with a link, a field, a few controls. Focus
moves into it, and the page behind stays usable. A click outside it
closes it. It is a non-modal dialog.

<Import of="popover">

```tsx
import { Popover } from "@lynstack/gom-react/popover";
```

</Import>

<Views>

<Guide>

<Example name="popover/controls">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** A few controls that apply immediately, under a title. */
function PopoverControls(): ReactNode {
  const [follows, setFollows] = useState(true);
  const [highlights, setHighlights] = useState(false);
  return (
    <Popover
      title="Reading"
      trigger={<Button variant="outline">Reading</Button>}
    >
      <Switch
        checked={follows}
        label="Scroll with the voice"
        onCheckedChange={setFollows}
      />
      <Switch
        checked={highlights}
        label="Highlight the sentence"
        onCheckedChange={setHighlights}
      />
    </Popover>
  );
}

export { PopoverControls };
```

</Example>

## Anatomy

A popover has eight parts. You write one component, `<Popover>`, with
its content: the other parts come from the props you pass, or are
rendered by the component. The popover below is rendered inline: a real
one is positioned next to its trigger.

<Anatomy of="popover" example="popover/with-field">

| Part          | From          | Element             | Description                                                                                             |
| ------------- | ------------- | ------------------- | ------------------------------------------------------------------------------------------------------- |
| `positioner`  |               | `div`               | Places the box next to its trigger, on the side that has room.                                          |
| `content`     | `<Popover>`   | `div role="dialog"` | The box. It receives focus when the popover opens and contains no focusable element.                    |
| `arrow`       |               | `div`               | Positions the arrow: at the middle of the trigger, on the edge of the box.                              |
| `arrowTip`    |               | `div`               | The arrow itself, a square rotated by 45 degrees.                                                       |
| `heading`     |               | `div`               | The title and the description. Rendered when you pass either. It stays in place while the body scrolls. |
| `title`       | `title`       | `h2`                | What the popover is for. It is the popover's accessible name.                                           |
| `description` | `description` | `p`                 | What the user must know before they act. It is the popover's accessible description.                    |
| `body`        | `children`    | `div`               | Your content. It scrolls when it is taller than the space available, and is then focusable.             |

```tsx
<Popover trigger={…} title="…" description="…">
  …
</Popover>
```

</Anatomy>

## Usage

```tsx
import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";

export function CharacterCount() {
  return (
    <Popover
      title="How characters count"
      trigger={<Button>About the limit</Button>}
    >
      <p>Every letter, digit and space counts as one character.</p>
      <a href="/plans">See the plans</a>
    </Popover>
  );
}
```

- The trigger is your own [Button](button.md), or
  [IconButton](icon-button.md), passed as `trigger`. Do not give it an
  `id`: the popover sets its own on it. A `trigger` that is a Fragment,
  or a component of yours that does not spread the props it receives on
  its button, leaves the popover without a trigger: the popover warns
  about it in development.
- The content is your own: text, links, controls. The body is a column
  with a 12 px gap and 16 px of padding, or neither with
  `padding="none"`. An arrow on the box points at the trigger, unless
  you pass `arrow={false}`.
- `title` is the popover's accessible name. Without one, pass `label`,
  which is not shown. Without either, the name is the text of the
  trigger, or the `label` of an icon button.
- A popover is uncontrolled by default: it opens from its trigger and
  closes itself. To close it from your code, after a save for example,
  make it controlled with `open` and `onOpenChange`. `open` without
  `onOpenChange` does not compile, because nothing could then close the
  popover. A component of yours that takes the props of a Popover
  passes them on whole, so that the two stay together.
- When it opens, focus moves to the first focusable element in it, or
  to the element that `initialFocus` returns.
- A popover can hold another one, such as a short explanation beside a
  setting. The inner one closes alone, with <kbd>Escape</kbd> or with a
  click in the outer one, and a click outside both closes both.
- `size` sets the width of the box: `sm`, `md` or `lg`, or `fit` for the
  width of your content. A class cannot change the width: the recipe
  sets it, and [`className` only adds what a recipe does not
  set](../guides/styling.md#classname-is-for-layout).
- Popover ships no built-in text: every visible or announced string is
  a prop, so localization (i18n) stays in your app.

### When to use

- For a short note that contains a link or a control, which a
  [Tooltip](tooltip.md) cannot contain.
- For one field with its button, such as an invitation by email.
- For a few settings that apply immediately, next to the button that
  shows them.

### When not to use

- For text only, shown on hover and on focus, use a
  [Tooltip](tooltip.md). A popover opens on a click, receives focus,
  and contains links and controls.
- For a list of actions or of options, use a [Menu](menu.md), which the
  arrow keys move through.
- For a question that must be answered, or content that must block the
  page, use a [Dialog](dialog.md), or a [Sheet](sheet.md) on a phone.
- For a form field whose value is one of a list, use a
  [Select](select.md).

### Do and don't

<Rules>

<Do example="popover/controls">

**Do** keep it small: a note, one field, or a few controls that apply
immediately.

</Do>

<Dont example="popover/must-answer">

**Don't** ask a question that must be answered in a popover. A click
outside it closes it, with no answer: use a [Dialog](dialog.md).

</Dont>

</Rules>

## Examples

### A note with a link

A popover with no `title` and no `label` takes its accessible name from
its trigger.
Focus moves to the link, the first focusable element in it.

<Example name="popover/note">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";

/** A note with a link, which a tooltip cannot contain. The trigger's text is the popover's accessible name. */
function PopoverNote(): ReactNode {
  return (
    <Popover trigger={<Button variant="ghost">How characters count</Button>}>
      <p>
        Each character that is read counts once, spaces too. Reading a passage
        again counts nothing more.
      </p>
      <p>
        <a
          className="rounded-sm font-medium text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          href="#props"
        >
          See the plans
        </a>
      </p>
    </Popover>
  );
}

export { PopoverNote };
```

</Example>

### One field

A popover that your app closes itself is controlled. Here it closes
once the invitation is sent, and focus returns to the trigger.

<Example name="popover/with-field">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** One field and its button. The popover is controlled, so that your app closes it once the invitation is sent. */
function PopoverWithField(): ReactNode {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  return (
    <Popover
      description="They can listen, and cannot change it."
      onOpenChange={setOpen}
      open={open}
      title="Share the voice"
      trigger={<Button variant="outline">Share</Button>}
    >
      <TextField label="Their email" onValueChange={setEmail} value={email} />
      <Button
        className="self-end"
        onClick={() => {
          setOpen(false);
        }}
        variant="primary"
      >
        Send the invitation
      </Button>
    </Popover>
  );
}

export { PopoverWithField };
```

</Example>

### Aligned to the end

With `align="end"` the end edge of the box aligns with the end edge of
the trigger. A trigger that shows only an icon is an
[IconButton](icon-button.md): its `label` is the popover's accessible
name, when the popover has no title, and shows in a tooltip until the
popover opens.

<Example name="popover/at-the-end">

```tsx
"use client";

import { IconButton } from "@lynstack/gom-react/icon-button";
import { Popover } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** Three sliders: your own icon for settings. */
function settingsIcon(): ReactNode {
  return (
    <svg
      aria-hidden="true"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.5"
      viewBox="0 0 20 20"
    >
      <path d="M4 6h3m4 0h5M4 10h8m4 0h0M4 14h2m4 0h6" />
      <circle cx="9" cy="6" r="1.75" />
      <circle cx="14" cy="10" r="1.75" />
      <circle cx="8" cy="14" r="1.75" />
    </svg>
  );
}

/** A popover at the end of a row. Its trigger shows only an icon, so it is an IconButton, whose label is the popover's accessible name, and the box aligns with the end edge of the trigger. */
function PopoverAtTheEnd(): ReactNode {
  const [follows, setFollows] = useState(true);
  const [highlights, setHighlights] = useState(false);
  return (
    <div className="flex w-full max-w-sm items-center justify-between gap-3 rounded-2xl border border-border bg-card py-2 ps-4 pe-2 text-sm font-medium text-card-foreground">
      Lan’s voice
      <Popover
        align="end"
        trigger={<IconButton label="Reading">{settingsIcon()}</IconButton>}
      >
        <Switch
          checked={follows}
          label="Scroll with the voice"
          onCheckedChange={setFollows}
        />
        <Switch
          checked={highlights}
          label="Highlight the sentence"
          onCheckedChange={setHighlights}
        />
      </Popover>
    </div>
  );
}

export { PopoverAtTheEnd };
```

</Example>

### Above its trigger

With `side="top"` the box opens above its trigger, for a trigger in a
bar at the bottom of the viewport. On either side, a box that has no
room there opens on the other side.

<Example name="popover/above">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";
import { Switch } from "@lynstack/gom-react/switch";
import { useState } from "react";

/** A popover that opens above its trigger, as from a bar at the bottom of the viewport. */
function PopoverAbove(): ReactNode {
  const [follows, setFollows] = useState(true);
  return (
    <div className="flex w-full pt-28">
      <Popover
        side="top"
        title="Reading"
        trigger={<Button variant="outline">Reading</Button>}
      >
        <Switch
          checked={follows}
          label="Scroll with the voice"
          onCheckedChange={setFollows}
        />
      </Popover>
    </div>
  );
}

export { PopoverAbove };
```

</Example>

### Sizes

`size` is `sm`, `md` or `lg`: 224 px, 288 px or 384 px wide. The default
is `md`. With `fit` the box is as wide as your content, up to 384 px:
give your content a width, or its longest line decides. A box is never
wider than the viewport less 8 px at each side.

<Example name="popover/sizes">

```tsx
import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";
import type { PopoverSize } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";

/** Each size, with the label of the button that opens a popover of that size. */
const SIZES: readonly (readonly [PopoverSize, string])[] = [
  ["sm", "Small"],
  ["md", "Medium"],
  ["lg", "Large"],
];

/** A popover at each size: `sm` for a few words, `md` for a field or a few controls, `lg` for content that needs room. */
function PopoverSizes(): ReactNode {
  return (
    <div className="flex flex-wrap gap-2">
      {SIZES.map(([size, words]: readonly [PopoverSize, string]) => (
        <Popover
          key={size}
          size={size}
          title="Reading speed"
          trigger={<Button variant="outline">{words}</Button>}
        >
          <p>The voice reads at the speed you last chose.</p>
        </Popover>
      ))}
    </div>
  );
}

export { PopoverSizes };
```

</Example>

### Rows from edge to edge

With `padding="none"` your content brings its own padding, so its rows
and the lines between them go from edge to edge. The box clips what
passes its border: leave the focus ring of a control 4 px of room. Pass
`arrow={false}` where the trigger is the only one near.

<Example name="popover/edge-to-edge">

```tsx
import type { ReactElement, ReactNode } from "react";
import { Button } from "@lynstack/gom-react/button";
import { Popover } from "@lynstack/gom-react/popover";

/** Who has opened the page, with when. */
const VISITS = [
  ["Lan", "2 minutes ago"],
  ["Minh", "1 hour ago"],
  ["Hoa", "Yesterday"],
] as const;

/** One row: a name, and when. The line over it goes from edge to edge. */
function rowOf([name, when]: (typeof VISITS)[number]): ReactElement {
  return (
    <li
      className="flex justify-between gap-3 border-t border-border px-4 py-2.5"
      key={name}
    >
      {name}
      <span className="text-muted-foreground">{when}</span>
    </li>
  );
}

/** A popover as wide as its content, with no arrow and no padding, so that the lines between its rows go from edge to edge. */
function PopoverEdgeToEdge(): ReactNode {
  return (
    <Popover
      arrow={false}
      padding="none"
      size="fit"
      title="Opened by"
      trigger={<Button variant="outline">3 visits</Button>}
    >
      <ul className="w-64">
        {VISITS.map((visit: (typeof VISITS)[number]) => rowOf(visit))}
      </ul>
    </Popover>
  );
}

export { PopoverEdgeToEdge };
```

</Example>

## Props

<Props of="PopoverProps">

| Prop              | Type                             | Default    | Description                                                                                                                                                                                                                                                                                                                                                                                          |
| ----------------- | -------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `trigger`         | `Readonly<ReactElement>`         | Required   | The button that opens the popover: a `Button`, or an `IconButton` for a button that shows only an icon. The popover sets `aria-haspopup="dialog"`, `aria-expanded` and `aria-controls` on it. Do not give it an `id`: the popover sets its own. Pass one element, or a component that spreads the props it receives on its button: the popover warns in development when it cannot find its trigger. |
| `title`           | `ReactNode`                      | —          | The title of the popover, rendered at its top as an `<h2>`. It is the popover's accessible name. When omitted, the accessible name is `label`.                                                                                                                                                                                                                                                       |
| `label`           | `string`                         | —          | The accessible name of a popover with no `title`: what the popover is for. It is not shown, and a `title` takes its place. When both are omitted, the accessible name is the text of the trigger, or the `label` of an icon button: pass one when that text changes or does not say what the popover holds.                                                                                          |
| `description`     | `ReactNode`                      | —          | What the user must know before they act, rendered under the title. It is the popover's accessible description.                                                                                                                                                                                                                                                                                       |
| `align`           | `"end" \| "start"`               | `"start"`  | The edge of the trigger that the popover aligns with. In left-to-right text, `start` is the left edge and `end` the right edge.                                                                                                                                                                                                                                                                      |
| `side`            | `"bottom" \| "top"`              | `"bottom"` | The side of the trigger that the popover opens on. Use `top` for a trigger in a bar at the bottom of the viewport. When that side has no room, the popover opens on the other side.                                                                                                                                                                                                                  |
| `size`            | `"sm" \| "md" \| "lg" \| "fit"`  | `"md"`     | The width of the popover: 224 px for `sm`, 288 px for `md`, 384 px for `lg`. `fit` is as wide as your content, 384 px at most: a width on your content decides, or else its longest line. The popover is never wider than the viewport less 8 px at each side.                                                                                                                                       |
| `padding`         | `"none" \| "md"`                 | `"md"`     | The padding around your content. Use `none` for content that brings its own, such as rows that go from edge to edge. The popover clips what passes its border, so leave a focus ring its room.                                                                                                                                                                                                       |
| `arrow`           | `boolean`                        | `true`     | Whether the popover has an arrow that points at its trigger. Without one it is 6 px from the trigger, not 10 px.                                                                                                                                                                                                                                                                                     |
| `open`            | `boolean`                        | —          | Whether the popover is open, for a controlled popover that your app closes itself. Pass it together with `onOpenChange`, never alone. When omitted, the popover is uncontrolled: it opens from its trigger and closes itself.                                                                                                                                                                        |
| `onOpenChange`    | `(open: boolean) => void`        | —          | Called with `true` when the user opens the popover from its trigger, and with `false` when they close it, with the trigger, with Escape, with a click outside it, or by moving focus out of it. When the popover is controlled, set `open` from it.                                                                                                                                                  |
| `onEscapeKeyDown` | `(event: KeyboardEvent) => void` | —          | Called with the `keydown` event of Escape before the popover closes on it, for a control inside that Escape cancels. Call its `preventDefault()` to keep the popover open.                                                                                                                                                                                                                           |
| `initialFocus`    | `() => HTMLElement \| null`      | —          | Returns the element that receives focus when the popover opens. When it is omitted or returns `null`, the first focusable element in the popover receives focus, or the popover itself when it contains none.                                                                                                                                                                                        |
| `children`        | `ReactNode`                      | Required   | The content of the popover: your own.                                                                                                                                                                                                                                                                                                                                                                |
| `className`       | `string`                         | —          | Classes for layout only, on the popover's box, such as a minimum height. The width is set by `size`.                                                                                                                                                                                                                                                                                                 |
| `id`              | `string`                         | —          | The `id` of the popover's box. When omitted, the popover generates one. The trigger's `aria-controls` points at the box either way.                                                                                                                                                                                                                                                                  |
| `ref`             | `Ref<HTMLDivElement>`            | —          | A ref to the popover's box, a `<div>`. It is `null` while the popover is closed.                                                                                                                                                                                                                                                                                                                     |
| `data-*`          | `boolean \| number \| string`    | —          | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                                                                                                                                                            |

</Props>

`ref`, `id` and the `data-*` attributes are for your app's own use,
such as a test id or a measurement. They go to the box, which is in the
DOM only while the popover is open. An attribute that the component
sets itself, such as `data-part`, keeps the component's value.

`PopoverProps` is the intersection of two types, both exported for a
component of yours that wraps a popover: `PopoverBaseProps`, every prop
above, and `PopoverOpenProps`, the rule that `open` is passed together
with `onOpenChange` or not at all. A wrapper typed
`Omit<PopoverBaseProps, "trigger"> & PopoverOpenProps` keeps the rule.

No hook and no part of Ark UI is exported.

`popoverRecipe`, exported from the same entry, takes `size` and
`classNames`, and returns the classes of each part of a popover. If you
need a box of another width, put the recipe's classes on your own
elements, or on Ark UI's parts
([Styling](../guides/styling.md#on-ark-uis-parts)).

## Keyboard interactions

On the trigger:

| Key                                | Action                                                                                                                                   |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Opens the popover and moves focus to the first focusable element in it. When the popover is open, closes it: focus stays on the trigger. |

In the popover:

| Key                               | Action                                                                                                                                                                                                     |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>                    | Moves focus to the next focusable element in the popover. From the last one, moves focus to the element that follows the trigger in the page, and the popover closes.                                      |
| <kbd>Shift</kbd> + <kbd>Tab</kbd> | Moves focus to the previous focusable element. From the first one, moves focus to the trigger, and the popover stays open. From the trigger, moves focus to the element before it, and the popover closes. |
| <kbd>Escape</kbd>                 | Closes the popover and returns focus to the trigger, unless `onEscapeKeyDown` calls `preventDefault()`.                                                                                                    |

## Accessibility

Accessibility (a11y) of the popover:

- **Pattern.** The [APG](https://www.w3.org/WAI/ARIA/apg/patterns/) has
  no pattern for a popover. It is a non-modal dialog: focus moves into
  it and is not trapped there. Compare the
  [Dialog (Modal) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/),
  which a [Dialog](dialog.md) follows.
- **Role and name.** The box has `role="dialog"` and no `aria-modal`.
  Its accessible name is `title`, an `<h2>`, or else `label`, or else
  the name of its trigger. Its accessible description is `description`.
- **Trigger.** The popover sets `aria-haspopup="dialog"`,
  `aria-expanded` and, while it is open, `aria-controls` on its
  trigger.
- **Focus management.** Focus moves into the popover when it opens,
  and returns to the trigger when the popover closes with
  <kbd>Escape</kbd>, with the trigger, or from your code. After a click
  on another focusable element, focus stays on that element. The page
  behind is not hidden from screen readers and stays usable.
- **Tab order.** The focusable elements of the popover follow the
  trigger in the tab order, although the box is rendered in a portal at
  the end of `<body>`.
- **Motion and forced colors.** With reduced motion the box appears
  and disappears with no animation. In forced-colors mode the box and
  its arrow are rendered by their borders.
  Automated tests cover the role, the name and the description, the
  trigger's attributes, where focus goes on open and on close, the tab
  order, each way of closing, and axe on the open popover. Not tested
  with a screen reader.

[Styling](../guides/styling.md#recipes) shows how to put a recipe's
classes on your own elements.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **Top and bottom only.** A popover opens under or above its trigger,
  not at its start or its end side.
- **No close button.** The box renders none. The popover closes with
  its trigger, with <kbd>Escape</kbd>, with a click outside it, and
  when focus leaves it.
- **Click only.** A popover does not open on hover.
- **Not modal.** A popover never blocks the page behind it: use a
  [Dialog](dialog.md).
- **Not responsive by itself.** It does not become a
  [Sheet](sheet.md) on a phone: your app chooses which to render.
- **One popover in another.** A third one, inside the second, is not
  supported: <kbd>Tab</kbd> passes over its box.
- **At most 384 px wide.** Content that needs more is for a
  [Dialog](dialog.md).
- **A disabled trigger opens nothing.** A trigger that is `disabled`,
  or in the loading state (`busy`), does not open the popover.
- **Right-to-left.** The library does not support right-to-left
  layouts yet, so `start` and `end` are documented for left-to-right
  text only.

</Guide>

<Spec>

## Spec

This reference is for contributors who change the component: its
structure, and every value it is rendered with.

### Form

[Props](../architecture.md#props-or-parts): a popover is one
component. The app's content is its children, and its trigger, its
title and its description are props, so that a popover with nothing to
open it fails to compile. The recipe is `@lynstack/gom-core/popover`,
and the component `@lynstack/gom-react/popover`.

It is built on the Popover of Ark UI, which positions the box, moves
focus into it, keeps its focusable elements after the trigger in the
tab order, and closes it: an overlay anchored to a button is among what
Ark UI is for
([TypeScript and React](../conventions.md#typescript-and-react)). Ark
UI's next major version drops `portalled`, which this component does
not use, and replaces `onEscapeKeyDown` with one function,
`dismissable`, that is asked whether to close and is told why, a change
made by hand and not by its codemod. That function receives the reason
and the target, not the keyboard event, while this component's
`onEscapeKeyDown` passes the app the event itself and keeps the popover
open by its `preventDefault()`, as Ark UI does today. So with that
version the component listens for the key itself to keep its prop as it
is, or the prop changes: which of the two is not decided.

### Parts

| Part      | Description                                                                                               |
| --------- | --------------------------------------------------------------------------------------------------------- |
| `Popover` | The trigger, which is the app's own button, and the box anchored to it, whose arrow points at the trigger |

- The trigger is the app's own [Button](button.md), or its
  [IconButton](icon-button.md), passed as `trigger`. The popover sets
  `aria-haspopup="dialog"` and `aria-expanded` on it.
- The title and the description are at the top of the box, and are its
  accessible name and description. With no title, the box is named by
  its `label`, or else by its trigger.
- The arrow is rendered by the component, in the fill of the box and
  with its border. It shows which trigger the box belongs to, where
  buttons are close together and where the box has shifted away from
  the edge of the viewport.
- The box is rendered in a portal at the end of the page's `<body>`,
  above everything else, on the layer of the overlays, and only while
  it is open.

### Size

| What        | Value                                                                                                                                                                                           |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Box         | 288 px wide, with a 1 px border and 16 px of padding. By `size`: `sm` 224 px, `md` 288 px, `lg` 384 px, `fit` its content, 384 px at most. With `padding="none"`, no padding around the content |
| Position    | 10 px under the trigger, its start edge aligned with the trigger's; or its end edge, with `align="end"`. With no arrow, 6 px under it                                                           |
| Corner      | 12 px, a menu's                                                                                                                                                                                 |
| Arrow       | A square of 8 px rotated by 45 degrees, half of it outside the box's border: a point 11 px wide and 5 px long, at the middle of the trigger, 5 px from it                                       |
| Title       | 14 px on a 20 px line, at weight 600                                                                                                                                                            |
| Description | 14 px on a 20 px line, at weight 400, 4 px under the title                                                                                                                                      |
| Body        | 14 px on a 20 px line, at weight 400, 12 px under the heading; each child 12 px under the one before, or right under it with `padding="none"`                                                   |

- The arrow's center is on the inner side of the box's border. Its
  point clears the [focus ring](../foundations/states.md#focus) of the
  trigger, which ends 4 px from it. It stays at the middle of the
  trigger, and at least 12 px from a corner of the box, past the
  corner's radius.
- The box is never wider than the viewport less 8 px at each side, and
  never taller than the space the viewport leaves it: then its body
  scrolls, and its title stays in place.
- With `side="top"` it opens above the trigger, and the arrow points
  down. Where the side it is asked for has no room, it opens on the
  other. Where it would overflow the edge of the viewport, it shifts
  in.
- A title too long for one line wraps. No Vietnamese diacritic (stacked
  tone mark) is clipped, on any line.
- The width is a variant of the recipe, `size`, and not a class: with
  no tailwind-merge, a class for another width next to the recipe's own
  would apply or not by the order of the stylesheet
  ([Classes](../conventions.md#classes)).

### Colors

| What        | Token                                                         |
| ----------- | ------------------------------------------------------------- |
| Box         | `popover`, with `popover-foreground` and a border in `border` |
| Arrow       | `popover`, with a border in `border` on its two outer sides   |
| Description | `muted-foreground`                                            |

A popover is an overlay, so it has a shadow, a dialog's
([Design principles](../foundations/design-principles.md)). Each pair
is one that the themes are already measured at.

### States

Of the [states](../foundations/states.md), those that apply:

| State   | What the user sees                                                 | What happens                                                            |
| ------- | ------------------------------------------------------------------ | ----------------------------------------------------------------------- |
| Closed  | The trigger                                                        | Nothing of the box is in the DOM                                        |
| Opening | The box fades in from a scale of 0.97, from its arrow, over 140 ms | Focus moves into it                                                     |
| Open    | The box next to the trigger, which has `aria-expanded="true"`      | The page behind stays usable, and the box stays anchored to its trigger |
| Closing | It fades out, over 140 ms                                          | It is removed from the DOM once it has faded                            |

- **When it opens, focus moves to the first focusable element in it**,
  or to the element the app passes (`initialFocus`). The box itself
  receives focus when it contains none: it shows no focus ring, and
  the box that appears is the sign of it.
- **It closes** with a click on its trigger, with <kbd>Escape</kbd>,
  with a click outside it, and when focus leaves it with
  <kbd>Tab</kbd>. The app closes it by `open`.
- **Escape goes to the app first** (`onEscapeKeyDown`): a control in
  the box that <kbd>Escape</kbd> cancels, such as a field being
  renamed, keeps the popover open by `preventDefault()`.
- **A controlled popover that the app opens**, by setting `open` to
  `true` and not by the trigger, moves focus into it as a click on the
  trigger does. One that is rendered already open, with `open` at
  `true` on its first render, moves no focus.
- **Focus returns to the trigger** when it closes with
  <kbd>Escape</kbd>, with the trigger, or by the app. After a click on
  another focusable element, focus stays there.
- **A trigger that is `disabled` or `busy` opens nothing**, by a click
  or by a key.
- **In another popover** the order of <kbd>Tab</kbd> is the same: out of
  the box to its trigger, and to what follows the trigger, out to the
  page after the last control of the outer box. When both close at once,
  focus goes where it does for one: it stays on what the user clicked,
  or returns to the outer trigger. Ark UI does these for one popover
  alone, so the component does them itself there (`nested.ts`).
- With reduced motion it appears and disappears with no animation.
- In forced-colors mode the box and its arrow are rendered by their
  borders.
- Active, selected, busy, disabled, invalid, loading (a skeleton),
  empty and failed do not apply to the box: each is a state of its
  content.

### Text

`title` and `description`, and the app's content. The component ships
no built-in text. The label of the trigger is that of the app's own
button.

### Cases

An open popover covers part of the page, so each
[case](../development.md#what-checks-a-components-styles) renders the
trigger that opens it, as a menu's do, and the contract test clicks
that trigger (`apps/site/browser/popover.test.ts`). Each is rendered in
both themes and both color schemes. The examples of this page are in
English, and the others in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `popover/controls`, `popover/note`,
  `popover/with-field`, `popover/at-the-end`, `popover/above`,
  `popover/sizes`, `popover/edge-to-edge` and `popover/must-answer`;
- `popover/fit-long`, with `size="fit"` and a description longer than
  the box may be wide, which wraps;
- `popover/stacked-accents`, with the Vietnamese diacritics (stacked
  tone marks) Ấ, Ễ, ỗ and ự in a title that wraps and in a description;
- `popover/tall`, taller than the space the viewport leaves it, which
  scrolls;
- `popover/busy`, on a trigger in the loading state (`busy`), which
  opens nothing;
- `popover/nested`, which holds a popover between two of its controls,
  and `popover/nested-last`, whose last control opens one that holds
  text alone.

Shared code: with a menu, the look of the box (`float-parts.ts` of the
core) and the check that the trigger took its props (`trigger-taken.ts`
of the React package); with a tooltip, the arrow (`float-parts.ts`).

</Spec>

</Views>
