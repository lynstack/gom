# Sheet

A sheet is a [Dialog](dialog.md) that comes up from the bottom edge of
the viewport, as wide as the viewport: the modal a phone shows in place
of a centered window, within reach of a thumb. The user can drag it down
to close it. It is also known as a bottom sheet or a drawer.

<Import of="sheet">

```tsx
import { Sheet, SheetBody, SheetFooter } from "@lynstack/gom-react/sheet";
```

</Import>

<Views>

<Guide>

<Example name="sheet/list">

```tsx
"use client";

import { Sheet, SheetBody, SheetFooter } from "@lynstack/gom-react/sheet";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

const VOICES = [
  "Lan's voice",
  "Southern voice",
  "News voice",
  "Storytelling voice",
];

/** The voices to choose from, one per row. */
function voices(): ReactNode {
  return (
    <SheetBody>
      <ul className="divide-y divide-border">
        {VOICES.map((voice: string) => (
          <li className="py-3 font-medium" key={voice}>
            {voice}
          </li>
        ))}
      </ul>
    </SheetBody>
  );
}

/** The one action, full width, which closes the sheet. */
function action(close: () => void): ReactNode {
  return (
    <SheetFooter>
      <Button className="flex-1" onClick={close} variant="primary">
        Add a new voice
      </Button>
    </SheetFooter>
  );
}

/** A list to choose from, above one full-width action. */
function SheetList(): ReactNode {
  const [open, setOpen] = useState(false);
  const close = (): void => {
    setOpen(false);
  };
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Choose a voice
      </Button>
      <Sheet
        closeLabel="Close"
        onOpenChange={setOpen}
        open={open}
        title="Choose a voice"
      >
        {voices()}
        {action(close)}
      </Sheet>
    </>
  );
}

export { SheetList };
```

</Example>

A sheet is a dialog with another shape. Everything on
[Dialog's page](dialog.md) applies to it: its components (`Sheet`,
`SheetBody`, `SheetFooter`), its props except `size`, its keyboard
interactions, its focus management and its
[limitations](dialog.md#limitations). This page covers the differences.

## Anatomy

A sheet has the parts of a [Dialog](dialog.md#anatomy), and two more at
its top edge: the area the user drags, and the drag handle in it. The
sheet below is rendered inline, in a frame: a real one slides up from
the bottom edge of the viewport.

<Anatomy of="sheet" example="sheet/list">

| Part               | From            | Element             | Description                                                                                              |
| ------------------ | --------------- | ------------------- | -------------------------------------------------------------------------------------------------------- |
| `backdrop`         |                 | `div`               | The layer that dims the page. A click on it closes the sheet, and it fades as the sheet is dragged down. |
| `positioner`       |                 | `div`               | Covers the viewport and places the sheet at its bottom edge, centered.                                   |
| `content`          | `<Sheet>`       | `div role="dialog"` | The sheet. It receives focus when it opens, and follows the pointer that drags it.                       |
| `grabber`          |                 | `div`               | The top edge of the sheet, which the user drags down to close it.                                        |
| `grabberIndicator` |                 | `div`               | The drag handle: a bar in that edge, which shows that the sheet can be dragged.                          |
| `header`           |                 | `div`               | The heading at its start and the close button at its end.                                                |
| `heading`          |                 | `div`               | The title and the description.                                                                           |
| `title`            | `title`         | `h2`                | What the sheet is for. It is the sheet's accessible name.                                                |
| `description`      | `description`   | `p`                 | What the user must know before they act. It is the sheet's accessible description.                       |
| `closeTrigger`     | `closeLabel`    | `button`            | The close button, whose accessible name is `closeLabel`.                                                 |
| `icon`             |                 | `svg`               | The cross inside the close button.                                                                       |
| `body`             | `<SheetBody>`   | `div`               | Your content. It scrolls when it is taller than the space available, and is then focusable.              |
| `footer`           | `<SheetFooter>` | `div`               | The actions, aligned to the end, with the primary action last.                                           |

```tsx
<Sheet title="…" description="…" closeLabel="…">
  <SheetBody>…</SheetBody>
  <SheetFooter>…</SheetFooter>
</Sheet>
```

</Anatomy>

## Usage

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { Sheet, SheetBody, SheetFooter } from "@lynstack/gom-react/sheet";
import { useState } from "react";

export function ChooseVoice() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Choose a voice</Button>
      <Sheet
        closeLabel="Close"
        onOpenChange={setOpen}
        open={open}
        title="Choose a voice"
      >
        <SheetBody>Lan’s voice</SheetBody>
        <SheetFooter>
          <Button
            className="flex-1"
            onClick={() => setOpen(false)}
            variant="primary"
          >
            Add a new voice
          </Button>
        </SheetFooter>
      </Sheet>
    </>
  );
}
```

- A sheet is controlled, like a [Dialog](dialog.md#usage): your app
  keeps `open` in its own state, opens the sheet from its own
  [Button](button.md), and passes `title` and `closeLabel`, which are
  required.
- The user closes it as they close a dialog, with the close button,
  with <kbd>Escape</kbd> or with a click on the backdrop, and also by
  dragging it down. Each calls `onOpenChange(false)`: set `open` from
  it. A sheet that was dragged down while your app keeps `open` at
  `true` slides back up.
- Keep `open` in a state of its own, apart from what the sheet shows,
  as for a [Dialog](dialog.md#usage): it is still visible while it slides
  out.
- `closeOnOutsideClick={false}` keeps the sheet open when the user
  clicks the backdrop. A drag down, the close button and
  <kbd>Escape</kbd> still close it.
- `initialFocus`, `finalFocus` and `onEscapeKeyDown` work as they do on a
  [Dialog](dialog.md#usage).
- A sheet has one width: the width of the viewport, up to 640 px. It
  takes no `size`. Its `className` adds what the recipe does not set,
  such as a minimum height.
- A sheet does not turn into a dialog on a wide viewport. Your app
  renders a Sheet or a Dialog, by the viewport it is on.
- Sheet ships no built-in text: every visible or announced string is a
  prop, so localization (i18n) stays in your app.

### When to use

- For a short task on a phone: picking from a list, typing a few
  words, a handful of settings.

### When not to use

- For a confirmation or a short form, use a [Dialog](dialog.md), on a
  phone too: it is small, and centered in the viewport.
- On a desktop viewport, use a [Dialog](dialog.md), or a
  [Popover](popover.md) next to the button that opened it.
- For a list of actions next to a button, use a [Menu](menu.md).
- For a long form or a task of many steps, use a page of your app.

### Do and don't

<Rules>

<Do example="sheet/list">

**Do** use a sheet for a short task on a phone: picking from a list,
typing a few words.

</Do>

<Dont example="sheet/long-form">

**Don't** put a long form in a sheet. A task of many steps belongs on a
page of its own.

</Dont>

</Rules>

## Examples

### A list and one action

The sheet at the top of this page contains a list to choose from, above
one full-width action: the button takes `className="flex-1"`.

### Scrolling content

A sheet is as tall as its content, up to 85% of the height of the
viewport. Past that, the body scrolls, under the drag handle and the
header. A drag that starts on a body that scrolls can scroll the body
instead of moving the sheet: the user drags such a sheet down by its
handle or its header.

<Example name="sheet/long-list">

```tsx
"use client";

import { Sheet, SheetBody } from "@lynstack/gom-react/sheet";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** How many changes the history has: more than a screen holds. */
const CHANGES = 30;

/** Each change, the newest first. */
function changes(): ReactNode {
  return Array.from({ length: CHANGES }, (_none: unknown, at: number) => (
    <p key={at}>Version {CHANGES - at}</p>
  ));
}

/** A list taller than the sheet may be: the body scrolls, and the title stays in sight. */
function SheetLongList(): ReactNode {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Show the history
      </Button>
      <Sheet
        closeLabel="Close"
        onOpenChange={setOpen}
        open={open}
        title="History"
      >
        <SheetBody className="grid gap-3">{changes()}</SheetBody>
      </Sheet>
    </>
  );
}

export { SheetLongList };
```

</Example>

This is tested with Vietnamese diacritics (stacked tone marks), under a
title long enough to wrap.

## Props

<Props of="SheetProps">

| Prop                  | Type                             | Default    | Description                                                                                                                                                                                                                              |
| --------------------- | -------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`                | `boolean`                        | Required   | Whether the sheet is open. The sheet is controlled: it renders what this says, and has no state of its own.                                                                                                                              |
| `onOpenChange`        | `(open: boolean) => void`        | Required   | Called with `false` when the user closes the sheet, by dragging it down, with the close button, with Escape or with a click on the backdrop. Set `open` from it. A sheet that was dragged down while `open` stays `true` slides back up. |
| `title`               | `ReactNode`                      | Required   | The title of the sheet, rendered as an `<h2>`. It is the sheet's accessible name.                                                                                                                                                        |
| `description`         | `ReactNode`                      | —          | What the user must know to answer, rendered under the title. It is the sheet's accessible description. When it is omitted, or a value React renders nothing for, the sheet has none.                                                     |
| `closeLabel`          | `string`                         | Required   | The accessible name of the close button.                                                                                                                                                                                                 |
| `initialFocus`        | `() => HTMLElement \| null`      | —          | Returns the element that receives focus when the sheet opens, such as the field to type in. When it is omitted or returns `null`, the sheet itself receives focus, so that a key the user was pressing activates nothing.                |
| `finalFocus`          | `() => HTMLElement \| null`      | —          | Returns the element that receives focus when the sheet closes, such as the text the user was editing. When it is omitted or returns `null`, focus returns to the element that had it when the sheet opened.                              |
| `closeOnOutsideClick` | `boolean`                        | `true`     | Whether a click on the backdrop closes the sheet. With `false`, for work that a stray click would lose, a drag down, the close button and Escape still close it.                                                                         |
| `onEscapeKeyDown`     | `(event: KeyboardEvent) => void` | —          | Called with the `keydown` event of Escape before the sheet closes on it, for a control inside that Escape cancels. Call its `preventDefault()` to keep the sheet open.                                                                   |
| `role`                | `"alertdialog" \| "dialog"`      | `"dialog"` | The ARIA role of the sheet. Use `alertdialog` for a message that interrupts and must be answered, such as the confirmation before something is deleted, and pass `initialFocus` with it: the least destructive action.                   |
| `children`            | `ReactNode`                      | Required   | A `SheetBody`, a `SheetFooter`, or both.                                                                                                                                                                                                 |
| `className`           | `string`                         | —          | Classes for layout only, on the sheet, such as a minimum height. The width is set by the recipe.                                                                                                                                         |
| `id`                  | `string`                         | —          | The `id` of the sheet. When omitted, the sheet generates one. The title and the description name and describe the sheet either way.                                                                                                      |
| `ref`                 | `Ref<HTMLDivElement>`            | —          | A ref to the sheet, a `<div>`. It is `null` while the sheet is closed.                                                                                                                                                                   |
| `data-*`              | `boolean \| number \| string`    | —          | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                |

</Props>

### Props of SheetBody and SheetFooter

<Props of="SheetPartProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `ReactNode`                   | Required | The content of the part: your own.                                                                                                                                                                        |
| `className` | `string`                      | —        | Classes for layout only.                                                                                                                                                                                  |
| `id`        | `string`                      | —        | The `id` of the part's element. When omitted, it has none.                                                                                                                                                |
| `ref`       | `Ref<HTMLDivElement>`         | —        | A ref to the part's element, a `<div>`.                                                                                                                                                                   |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

They are the props of a [Dialog](dialog.md#props) without `size`, and a
sheet takes no other prop. `ref`, `id` and the `data-*` attributes go
to the sheet, and on a part to its element.

`sheetRecipe`, exported from the same entry, has no variant. It returns
the classes of each part of a sheet, and takes `classNames`: classes to
add to a part, for the properties the recipe does not set. If you need
a sheet of another width, put the recipe's classes on your own elements,
or on Ark UI's parts
([Styling](../guides/styling.md#on-ark-uis-parts)).

## Keyboard interactions

| Key                               | Action                                                                                                                          |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>                    | Moves focus to the next focusable element in the sheet. From the last one, moves to the first.                                  |
| <kbd>Shift</kbd> + <kbd>Tab</kbd> | Moves focus to the previous focusable element in the sheet. From the first one, moves to the last.                              |
| <kbd>Escape</kbd>                 | Closes the sheet, unless `onEscapeKeyDown` calls `preventDefault()`. When a tooltip is open inside it, hides the tooltip first. |

These are the keys of a [Dialog](dialog.md#keyboard-interactions). The
drag has no keyboard equivalent of its own: <kbd>Escape</kbd> and the
close button do what it does.

## Accessibility

For accessibility (a11y), a sheet is a modal dialog to screen readers
and to the keyboard: everything under
[Dialog's accessibility](dialog.md#accessibility) applies, with the same
[Dialog (Modal) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).
The differences:

- **Drag handle.** The handle is a visual affordance, not a control: it
  has no role, no accessible name, and is not focusable.
- **An alternative to dragging.** The close button is always rendered,
  because not every user can drag
  ([WCAG 2.2, 2.5.7 Dragging Movements](https://www.w3.org/TR/WCAG22/#dragging-movements)).
- **Motion and forced colors.** With reduced motion the sheet appears
  and disappears with no animation, and still follows the pointer that
  drags it. In forced-colors mode the handle stays visible.

Automated tests cover the role and the name, where focus goes on open
and on close, each way of closing, a drag with a mouse pointer, and axe
on the open sheet. Not tested with a screen reader, and not tested with
a touch pointer on a physical device.

[Patterns](../guides/patterns.md#a-form-in-a-sheet) has a complete form
in a sheet.
[Styling](../guides/styling.md#recipes) shows how to put a recipe's
classes on your own elements.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **Bottom edge only.** A sheet does not open from a side or from the
  top.
- **No snap points.** A sheet is open or closed. It does not rest half
  open.
- **No swipe to open.** A closed sheet renders nothing to drag. Open it
  from your own [Button](button.md).
- **One width.** There is no `size`: the sheet is as wide as the
  viewport, up to 640 px.
- **Not responsive by itself.** It does not become a dialog or a
  popover on a wide viewport. Next to a button, a [Panel](panel.md) is a
  sheet or a popover, by the viewport.
- **Dialog's limitations.** One at a time, controlled only, always a
  close button: see [Dialog](dialog.md#limitations).

</Guide>

<Spec>

## Spec

This reference is for contributors who change the component. It covers
only what differs from [Dialog's spec](dialog.md#spec), which applies
for the rest: the structure of a sheet, and every value it is rendered
with.

### Form

Parts, as a dialog. The recipe is `@lynstack/gom-core/sheet`, and the
component `@lynstack/gom-react/sheet`.

It is built on the Drawer of Ark UI, which is a dialog that follows the
pointer. Ark UI's own docs mark Drawer as a preview, so its API may
change before Ark UI's next major version: what it changes stays inside
this component. `closeOnOutsideClick` and `role` are passed to it in
`sheet.tsx` alone, as a [dialog's](dialog.md#form) are.

Ark UI's Drawer slides a sheet back up, after a drag that the app did
not accept, only when the sheet is uncontrolled, and this one is always
controlled. So the component releases the drag itself, once the app was
asked and kept `open`: it dispatches a `pointercancel`, which is what
makes Ark UI drop a drag.

The sheet does not open by a swipe: a closed sheet renders nothing to
drag, and the bottom edge of a phone's screen belongs to the system's
own home gesture.

### Parts

Those of a dialog, and one more, rendered by the component:

| Part   | Description                                                                                            |
| ------ | ------------------------------------------------------------------------------------------------------ |
| Handle | A short bar in the middle of the sheet's top edge, which shows that the sheet is dragged down to close |

The handle is a visual affordance, not a control: it has no accessible
name and is not focusable. The close button stays, because not every
user can drag
([WCAG 2.5.7](https://www.w3.org/TR/WCAG22/#dragging-movements)).

### Size

| What   | Value                                                                                                |
| ------ | ---------------------------------------------------------------------------------------------------- |
| Sheet  | As wide as the viewport, 640 px at most and then centered, at its bottom edge, with no bottom border |
| Height | That of its content, and 85% of the viewport's height at most: then the body scrolls                 |
| Corner | 24 px at the top, none at the bottom                                                                 |
| Handle | 36 px by 4 px, a pill, 8 px under the top edge, in `input`                                           |
| Bottom | The safe area at the bottom edge of a phone, and 20 px at least, under its last part                 |

The header is 4 px under the handle. The body and the footer are a
dialog's.

### States

A sheet's states are a dialog's, except for how it moves:

| State    | What the user sees                                                         | What happens                                                                                                      |
| -------- | -------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Opening  | It slides up from below the viewport over 280 ms, as the backdrop fades in |                                                                                                                   |
| Dragged  | It follows the pointer down, and the backdrop fades as it goes             | A drag starts on the handle, the header or a body that does not scroll. A body that scrolls, scrolls              |
| Released | It slides down and closes, or slides back up                               | It closes when it is released more than half of its height down, or flicked down. `onOpenChange(false)` is called |
| Kept     | It slides back up to where it rests                                        | The app was asked to close it, by a drag, and kept `open`                                                         |
| Closing  | It slides down over 200 ms, as the backdrop fades out                      |                                                                                                                   |

- It also closes as a dialog does: with its close button, with
  <kbd>Escape</kbd>, and with a click on the backdrop.
- Where a release closes it is Ark UI's Drawer's own rule, read in the
  installed `@zag-js/drawer`: the sheet closes when the point it would
  come to rest at is nearer to closed than to open, and a release
  faster than 400 px a second counts as 0.4 s further on its way.
- The durations and the easing are those that
  [Motion](../foundations/motion.md) states. With reduced motion it
  appears and disappears with no animation, and still follows the
  pointer.
- In forced-colors mode the handle is rendered.

### Cases

Each [case](../development.md#what-checks-a-components-styles) renders a
button that opens the sheet, as a dialog's do. Each is rendered in every
theme and both color schemes. The first three are the examples of this
page, in English. The others are in
[Vietnamese](../foundations/language.md#vietnamese):

- `sheet/list`, a list and one full-width action;
- `sheet/long-list`, a list taller than a sheet may be, which scrolls;
- `sheet/long-form`, a form too long for a sheet, what not to do;
- `sheet/long-body`, taller than 85% of the viewport, whose body
  scrolls, with Vietnamese diacritics (stacked tone marks) in a title
  long enough to wrap;
- `sheet/kept-open`, which its app keeps open until the user clicks
  its action;
- `sheet/cancels-inside`, whose field the first <kbd>Escape</kbd>
  empties, and which gives focus to the page's text when it closes.

The contract test (`apps/site/browser/sheet.test.ts`) drags a sheet
down by its handle: it follows the pointer, a long drag closes it, and
one that the app does not accept slides back up. That it slides back up
after a short drag is checked by hand, because a test cannot hold a
pointer still without waiting in real time.

</Spec>

</Views>
