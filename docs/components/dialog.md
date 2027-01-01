# Dialog

A dialog is a modal window in the middle of the viewport. Use it for a
question the user must answer, or a short task they finish before they
continue. While it is open, the page behind it is dimmed and cannot be
clicked, scrolled or reached with the keyboard. It is also known as a
modal.

<Import of="dialog">

```tsx
import { Dialog, DialogBody, DialogFooter } from "@lynstack/gom-react/dialog";
```

</Import>

<Views>

<Guide>

<Example name="dialog/with-field">

```tsx
"use client";

import { Dialog, DialogBody, DialogFooter } from "@lynstack/gom-react/dialog";
import { useRef, useState } from "react";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";

/** The two actions, each of which closes the dialog. */
function answers(close: () => void): ReactNode {
  return (
    <DialogFooter>
      <Button onClick={close}>Cancel</Button>
      <Button onClick={close} variant="primary">
        Save
      </Button>
    </DialogFooter>
  );
}

/** A dialog that asks for one value moves focus to its field when it opens, with `initialFocus`. */
function DialogWithField(): ReactNode {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("Lan's voice");
  const input = useRef<HTMLInputElement>(null);
  const close = (): void => {
    setOpen(false);
  };
  const field = (
    <TextField
      label="Voice name"
      onValueChange={setName}
      ref={input}
      value={name}
    />
  );
  return (
    <>
      <Button
        onClick={() => {
          setOpen(true);
        }}
      >
        Rename the voice
      </Button>
      <Dialog
        closeLabel="Close"
        description="This name shows in your list of voices."
        initialFocus={() => input.current}
        onOpenChange={setOpen}
        open={open}
        title="Rename the voice"
      >
        <DialogBody>{field}</DialogBody>
        {answers(close)}
      </Dialog>
    </>
  );
}

export { DialogWithField };
```

</Example>

## Anatomy

A dialog has eleven parts. You write three components: `<Dialog>`,
`<DialogBody>` and `<DialogFooter>`. The other parts come from the props
you pass, or are rendered by the component. The dialog below is rendered
inline, in a frame: a real one covers the page.

<Anatomy of="dialog" example="dialog/with-field">

| Part           | From             | Element             | Description                                                                                                   |
| -------------- | ---------------- | ------------------- | ------------------------------------------------------------------------------------------------------------- |
| `backdrop`     |                  | `div`               | The layer that dims the page. A click on it closes the dialog, unless you pass `closeOnOutsideClick={false}`. |
| `positioner`   |                  | `div`               | Covers the viewport and centers the window, at least 16 px from each edge.                                    |
| `content`      | `<Dialog>`       | `div role="dialog"` | The window. It receives focus when the dialog opens, and traps focus while the dialog is open.                |
| `header`       |                  | `div`               | The heading at its start and the close button at its end.                                                     |
| `heading`      |                  | `div`               | The title and the description.                                                                                |
| `title`        | `title`          | `h2`                | What the dialog is for. It is the dialog's accessible name.                                                   |
| `description`  | `description`    | `p`                 | What the user must know before they act. It is the dialog's accessible description.                           |
| `closeTrigger` | `closeLabel`     | `button`            | The close button, whose accessible name is `closeLabel`.                                                      |
| `icon`         |                  | `svg`               | The cross inside the close button.                                                                            |
| `body`         | `<DialogBody>`   | `div`               | Your content. It scrolls when it is taller than the space available, and is then focusable.                   |
| `footer`       | `<DialogFooter>` | `div`               | The actions, aligned to the end, with the primary action last.                                                |

```tsx
<Dialog title="…" description="…" closeLabel="…">
  <DialogBody>…</DialogBody>
  <DialogFooter>…</DialogFooter>
</Dialog>
```

</Anatomy>

## Usage

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { Dialog, DialogBody, DialogFooter } from "@lynstack/gom-react/dialog";
import { useState } from "react";

export function SavedVoices() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>About saved voices</Button>
      <Dialog
        closeLabel="Close"
        onOpenChange={setOpen}
        open={open}
        title="Saved voices"
      >
        <DialogBody>You can rename or delete a voice at any time.</DialogBody>
        <DialogFooter>
          <Button onClick={() => setOpen(false)} variant="primary">
            Done
          </Button>
        </DialogFooter>
      </Dialog>
    </>
  );
}
```

- A dialog is controlled: your app keeps `open` in its own state, and
  opens the dialog from its own [Button](button.md). There is no trigger
  part and no `defaultOpen`.
- `title` and `closeLabel` are required. Dialog ships no built-in text:
  every visible or announced string is a prop, so localization (i18n)
  stays in your app. A dialog with no title, or with no accessible name
  for its close button, does not compile.
- The user closes it with the close button, with <kbd>Escape</kbd>, or
  with a click on the backdrop. Each calls `onOpenChange(false)`: set
  `open` from it. An action in the footer is your own button: its
  handler does its work and sets `open` too.
- Keep `open` in a state of its own, apart from what the dialog shows.
  The dialog fades out for 140 ms after it closes: clear the selected
  item or the `size` at the same time, and the user sees the title or
  the width change on the way out.
- `closeOnOutsideClick={false}` keeps the dialog open when the user
  clicks the backdrop, for work that a stray click would lose. The close
  button and <kbd>Escape</kbd> still close it: a dialog always has a way
  out.
- When the dialog opens, the window itself receives focus, so that a
  key the user was pressing activates nothing. Pass `initialFocus` to
  move focus elsewhere, such as to the field to type in. When the dialog
  closes, focus returns to the element that had it, or goes to the one
  that `finalFocus` returns, such as the text the user was editing.
- When a control inside the dialog uses <kbd>Escape</kbd> itself, such as
  a field that cancels an edit, call `event.preventDefault()` in
  `onEscapeKeyDown`: the dialog then stays open.
- `size` sets the maximum width of the window: `sm`, `md` or `lg`. A
  class cannot change the width: the recipe sets it, and
  [`className` only adds what a recipe does not set](../guides/styling.md#classname-is-for-layout).
- A [Menu](menu.md), a [Popover](popover.md) and a
  [Tooltip](tooltip.md) can open from inside a dialog, and are rendered
  above it.

### When to use

- For a confirmation before an action that cannot be undone, such as a
  deletion. Make it an [alert dialog](#an-alert-dialog).
- For a short task that the user finishes or cancels before they
  continue: renaming an item, inviting someone, picking one option.
- For content the user must acknowledge, such as terms.

### When not to use

- For the same content on a phone, where a panel that slides up from
  the bottom edge is easier to reach, use a [Sheet](sheet.md). It takes
  the same props.
- For content next to the button that opened it, which leaves the page
  usable, use a [Popover](popover.md). For a list of actions, use a
  [Menu](menu.md).
- For a message that asks nothing, use a [Toast](toast.md) when it goes
  away by itself, or a [Banner](banner.md) when it stays in the page.
- For a long task, or content the user would link to, use a page of
  your app.

### Do and don't

<Rules>

<Do example="dialog/question">

**Do** label each action with what it does, so that the buttons make
sense without the question.

</Do>

<Dont example="dialog/vague-actions">

**Don't** label the actions “OK” and “Cancel”. The user must read the
question again to know what each does.

</Dont>

</Rules>

## Examples

### A short task

The dialog at the top of this page asks for one value, so it passes
`initialFocus` to move focus to its field when it opens: the user types
at once.

### A confirmation

A confirmation needs no body: the title asks, the description says what
the user must know to answer, and the footer holds the actions. The
window receives focus when it opens, not one of the actions, so that a
key the user was pressing activates nothing.

<Example name="dialog/question">

```tsx
"use client";

import { Dialog, DialogFooter } from "@lynstack/gom-react/dialog";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** The two actions, each of which closes the dialog. */
function answers(close: () => void): ReactNode {
  return (
    <DialogFooter>
      <Button onClick={close}>Keep it private</Button>
      <Button onClick={close} variant="primary">
        Publish
      </Button>
    </DialogFooter>
  );
}

/** A confirmation: a title, a description and two actions, with no body. */
function DialogQuestion(): ReactNode {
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
        Publish the voice
      </Button>
      <Dialog
        closeLabel="Close"
        description="Anyone with the link will be able to use Lan's voice."
        onOpenChange={setOpen}
        open={open}
        title="Publish this voice?"
      >
        {answers(close)}
      </Dialog>
    </>
  );
}

export { DialogQuestion };
```

</Example>

### An alert dialog

A confirmation that interrupts the user before something is destroyed
is an alert dialog: pass `role="alertdialog"`, which tells screen
readers that the message needs an answer. Pass two more props with it.
`closeOnOutsideClick={false}`, so that a click on the backdrop does not
dismiss the question. And `initialFocus` on the least destructive
action, here the one that keeps the account, as the
[Dialog (Modal) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
advises for an action that cannot be undone: a key the user was
pressing then deletes nothing.

<Example name="dialog/alert">

```tsx
"use client";

import { Dialog, DialogFooter } from "@lynstack/gom-react/dialog";
import type { ReactNode, RefObject } from "react";
import { useRef, useState } from "react";
import { Button } from "@lynstack/gom-react/button";

/** The two actions, each of which closes the dialog. The one that keeps the account receives focus. */
function answers(
  close: () => void,
  keep: RefObject<HTMLButtonElement | null>,
): ReactNode {
  return (
    <DialogFooter>
      <Button onClick={close} ref={keep}>
        Keep the account
      </Button>
      <Button onClick={close} variant="destructive">
        Delete forever
      </Button>
    </DialogFooter>
  );
}

/**
 * A confirmation that interrupts and must be answered: an alert dialog,
 * which a click on the backdrop does not close, and which opens with
 * focus on the action that destroys nothing.
 */
function DialogAlert(): ReactNode {
  const [open, setOpen] = useState(false);
  const keep = useRef<HTMLButtonElement>(null);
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
        Delete the account
      </Button>
      <Dialog
        closeLabel="Close"
        closeOnOutsideClick={false}
        description="Every voice you saved will be deleted with it. This cannot be undone."
        initialFocus={() => keep.current}
        onOpenChange={setOpen}
        open={open}
        role="alertdialog"
        title="Delete your account?"
      >
        {answers(close, keep)}
      </Dialog>
    </>
  );
}

export { DialogAlert };
```

</Example>

### Sizes

`size` is `sm`, `md` or `lg`: a maximum width of 384 px, 448 px or
640 px. The default is `md`. On a narrower viewport, every size is the
width of the viewport less 16 px at each side.

<Example name="dialog/sizes">

```tsx
"use client";

import { Dialog, DialogBody, DialogFooter } from "@lynstack/gom-react/dialog";
import { Button } from "@lynstack/gom-react/button";
import type { DialogSize } from "@lynstack/gom-react/dialog";
import type { ReactNode } from "react";
import { useState } from "react";

/** Each size, with the label of the button that opens a dialog of that size. */
const SIZES: readonly (readonly [DialogSize, string])[] = [
  ["sm", "Small"],
  ["md", "Medium"],
  ["lg", "Large"],
];

/** The one action, which closes the dialog. */
function answer(close: () => void): ReactNode {
  return (
    <DialogFooter>
      <Button onClick={close} variant="primary">
        Done
      </Button>
    </DialogFooter>
  );
}

/** A dialog at each size: `sm` for a confirmation, `md` for a short form, `lg` for content that needs room. */
function DialogSizes(): ReactNode {
  const [open, setOpen] = useState(false);
  // Apart from `open`, so that the dialog keeps its size while it fades out.
  const [size, setSize] = useState<DialogSize>("sm");
  const close = (): void => {
    setOpen(false);
  };
  return (
    <div className="flex flex-wrap gap-2">
      {SIZES.map(([one, words]: readonly [DialogSize, string]) => (
        <Button
          key={one}
          onClick={() => {
            setSize(one);
            setOpen(true);
          }}
        >
          {words}
        </Button>
      ))}
      <Dialog
        closeLabel="Close"
        onOpenChange={setOpen}
        open={open}
        size={size}
        title="Saved voices"
      >
        <DialogBody>
          Each voice is saved with the name you give it, the sentences you read
          aloud and the date you made it.
        </DialogBody>
        {answer(close)}
      </Dialog>
    </div>
  );
}

export { DialogSizes };
```

</Example>

### Scrolling content

A dialog is as tall as its content, up to the height of the viewport
less 16 px at the top and the bottom. Past that, the body scrolls, and
the header and the footer stay in place. A body that scrolls and
contains no focusable element, like this one, is focusable itself: the
user reaches it with <kbd>Tab</kbd> and scrolls it with the keyboard.

<Example name="dialog/long-body">

```tsx
"use client";

import { Dialog, DialogBody, DialogFooter } from "@lynstack/gom-react/dialog";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** Enough paragraphs to be taller than any viewport. */
const PARAGRAPHS = 12;

/** The terms: text only, in a body that scrolls. */
function terms(): ReactNode {
  return (
    <DialogBody className="grid gap-3">
      {Array.from({ length: PARAGRAPHS }, (_paragraph: unknown, at: number) => (
        <p key={at}>
          Each voice is saved with the name you give it, the sentences you read
          aloud and the date you made it. You can rename or delete a voice at
          any time.
        </p>
      ))}
    </DialogBody>
  );
}

/** The one action, which closes the dialog. */
function answer(close: () => void): ReactNode {
  return (
    <DialogFooter>
      <Button onClick={close} variant="primary">
        I agree
      </Button>
    </DialogFooter>
  );
}

/** A body taller than the viewport scrolls, while the header and the footer stay in place. */
function DialogLongBody(): ReactNode {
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
        Read the terms
      </Button>
      <Dialog
        closeLabel="Close"
        onOpenChange={setOpen}
        open={open}
        title="Terms for saved voices"
      >
        {terms()}
        {answer(close)}
      </Dialog>
    </>
  );
}

export { DialogLongBody };
```

</Example>

### A long title

A title that is too long for one line wraps, and the close button stays
at the top. This is tested with Vietnamese diacritics (stacked tone
marks) in the title, the description and the body.

## Props

<Props of="DialogProps">

| Prop                  | Type                             | Default    | Description                                                                                                                                                                                                                 |
| --------------------- | -------------------------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `open`                | `boolean`                        | Required   | Whether the dialog is open. The dialog is controlled: it renders what this says, and has no state of its own.                                                                                                               |
| `onOpenChange`        | `(open: boolean) => void`        | Required   | Called with `false` when the user closes the dialog, with the close button, with Escape or with a click on the backdrop. Set `open` from it.                                                                                |
| `title`               | `ReactNode`                      | Required   | The title of the dialog, rendered as an `<h2>`. It is the dialog's accessible name.                                                                                                                                         |
| `description`         | `ReactNode`                      | —          | What the user must know to answer, rendered under the title. It is the dialog's accessible description. When it is omitted, or a value React renders nothing for, the dialog has none.                                      |
| `closeLabel`          | `string`                         | Required   | The accessible name of the close button.                                                                                                                                                                                    |
| `initialFocus`        | `() => HTMLElement \| null`      | —          | Returns the element that receives focus when the dialog opens, such as the field to type in. When it is omitted or returns `null`, the window itself receives focus, so that a key the user was pressing activates nothing. |
| `finalFocus`          | `() => HTMLElement \| null`      | —          | Returns the element that receives focus when the dialog closes, such as the text the user was editing. When it is omitted or returns `null`, focus returns to the element that had it when the dialog opened.               |
| `size`                | `"sm" \| "md" \| "lg"`           | `"md"`     | The maximum width of the window: 384 px for `sm`, 448 px for `md`, 640 px for `lg`. The window is never wider than the viewport less 16 px at each side.                                                                    |
| `closeOnOutsideClick` | `boolean`                        | `true`     | Whether a click on the backdrop closes the dialog. With `false`, for work that a stray click would lose, the close button and Escape still close it.                                                                        |
| `onEscapeKeyDown`     | `(event: KeyboardEvent) => void` | —          | Called with the `keydown` event of Escape before the dialog closes on it, for a control inside that Escape cancels. Call its `preventDefault()` to keep the dialog open.                                                    |
| `role`                | `"alertdialog" \| "dialog"`      | `"dialog"` | The ARIA role of the window. Use `alertdialog` for a message that interrupts and must be answered, such as the confirmation before something is deleted, and pass `initialFocus` with it: the least destructive action.     |
| `children`            | `ReactNode`                      | Required   | A `DialogBody`, a `DialogFooter`, or both.                                                                                                                                                                                  |
| `className`           | `string`                         | —          | Classes for layout only, on the window, such as a minimum height. The width is set by `size`.                                                                                                                               |
| `id`                  | `string`                         | —          | The `id` of the window. When omitted, the dialog generates one. The title and the description name and describe the window either way.                                                                                      |
| `ref`                 | `Ref<HTMLDivElement>`            | —          | A ref to the window, a `<div>`. It is `null` while the dialog is closed.                                                                                                                                                    |
| `data-*`              | `boolean \| number \| string`    | —          | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                   |

</Props>

### Props of DialogBody and DialogFooter

<Props of="DialogPartProps">

| Prop        | Type                          | Default  | Description                                                                                                                                                                                               |
| ----------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `ReactNode`                   | Required | The content of the part: your own.                                                                                                                                                                        |
| `className` | `string`                      | —        | Classes for layout only.                                                                                                                                                                                  |
| `id`        | `string`                      | —        | The `id` of the part's element. When omitted, it has none.                                                                                                                                                |
| `ref`       | `Ref<HTMLDivElement>`         | —        | A ref to the part's element, a `<div>`.                                                                                                                                                                   |
| `data-*`    | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

`ref`, `id` and the `data-*` attributes are for your app's own use, such
as a test id or a measurement. On `Dialog` they go to the window, and on
a part to its element. An attribute that the component sets itself, such
as `data-part`, keeps the component's value.

A dialog takes no other prop. No hook and no part of Ark UI is exported.

`dialogRecipe`, exported from the same entry, takes `size` and returns
the classes of each part of a dialog. It also takes `classNames`:
classes to add to a part, for the properties the recipe does not set.
If you need a window of another width, put the recipe's classes on your
own elements, or on Ark UI's parts
([Styling](../guides/styling.md#on-ark-uis-parts)).

## Keyboard interactions

| Key                               | Action                                                                                                                                              |
| --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>                    | Moves focus to the next focusable element in the dialog. From the last one, moves to the first.                                                     |
| <kbd>Shift</kbd> + <kbd>Tab</kbd> | Moves focus to the previous focusable element in the dialog. From the first one, moves to the last.                                                 |
| <kbd>Escape</kbd>                 | Closes the dialog, unless `onEscapeKeyDown` calls `preventDefault()`. When a menu, a popover or a tooltip is open inside it, closes that one first. |

A body that scrolls and contains no focusable element is in the tab
order, so that the user can scroll it with the keyboard.

## Accessibility

Accessibility (a11y) of the dialog:

- **Pattern.** It follows the APG
  [Dialog (Modal) pattern](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).
  With `role="alertdialog"` it follows the
  [Alert and Message Dialogs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/):
  only the role differs.
- **Role and name.** The window has `role="dialog"` or
  `role="alertdialog"`, and `aria-modal="true"`. Its accessible name is
  `title`, an `<h2>`, and its accessible description is `description`.
  While it is open, the rest of the page is hidden from screen readers.
- **Focus management.** The dialog is a focus trap: <kbd>Tab</kbd>
  never leaves it. When it opens, the window itself receives focus,
  or the element that `initialFocus` returns. When it closes, focus
  returns to the element that had it when it opened, or goes to the one
  that `finalFocus` returns. A dialog opened
  from an item of a [Menu](menu.md) returns focus to the menu's button.
- **Close button.** Its accessible name is `closeLabel`, and its cross
  is hidden from screen readers. On touch screens (`pointer: coarse`)
  it is 44 px by 44 px.
- **Focus ring.** The [focus ring](../foundations/states.md#focus)
  shows on keyboard focus (`:focus-visible`): around the close button,
  and inside the edge of a body that has focus so that it can be
  scrolled.
- **Motion and forced colors.** With reduced motion the dialog appears
  and disappears with no animation. In forced-colors mode the window is
  rendered by its border.
  Automated tests cover the role, the name and the description, the
  focus trap, where focus goes on open and on close, each way of closing,
  and axe on the open dialog of each example. Not tested with a screen
  reader.

[Patterns](../guides/patterns.md#confirm-a-destructive-action) has a
complete confirmation with `role="alertdialog"`.
[Styling](../guides/styling.md#recipes) shows how to put a recipe's
classes on your own elements.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **One dialog at a time.** A dialog that opens over another dialog, or
  over a [Sheet](sheet.md), is not supported and not tested. Finish one
  question before the next, or make the second a step of the first.
- **No trigger part.** Open the dialog from your own
  [Button](button.md), by setting `open`.
- **Controlled only.** There is no `defaultOpen`.
- **Always a close button.** A dialog cannot be rendered without its
  close button. <kbd>Escape</kbd> closes it too, also with
  `closeOnOutsideClick={false}`, unless `onEscapeKeyDown` keeps it open
  for a control inside.
- **Three widths.** A width other than the three of `size` needs the
  recipe on your own elements.
- **Not non-modal.** A dialog always blocks the page behind it. For
  content that leaves the page usable, use a [Popover](popover.md).

</Guide>

<Spec>

## Spec

This reference is for contributors who change the component: its
structure, and every value it is rendered with.

### Form

[Parts](../architecture.md#props-or-parts): a dialog holds the app's
own content. It has three components. The header, which every dialog
has, is not a part but props, so that a dialog with no title or with no
accessible name for its close button fails to compile. The recipe is
`@lynstack/gom-core/dialog`, and the component
`@lynstack/gom-react/dialog`.

It is built on the Dialog of Ark UI, which traps focus, makes the page
behind inert, and locks its scroll: a dialog is among what Ark UI is for
([TypeScript and React](../conventions.md#typescript-and-react)).
`closeOnOutsideClick` is Ark UI's `closeOnInteractOutside`, and `role`
its `role`, each passed on in `dialog.tsx` alone. Ark UI's next major
version replaces the first, and `onEscapeKeyDown`, with one function,
`dismissable`, that is asked whether to close and why, a change made by
hand and not by its codemod: it stays inside this component.

### Parts

| Part           | Description                                                                                                         |
| -------------- | ------------------------------------------------------------------------------------------------------------------- |
| `Dialog`       | The window, the backdrop behind it, and its header: the title, the description and the close button                 |
| `DialogBody`   | The app's content. It scrolls when it is taller than the space the viewport leaves it. Optional                     |
| `DialogFooter` | The actions, the app's own buttons, aligned to the end of a row. It stays in place while the body scrolls. Optional |

- The title is the dialog's accessible name, and the description its
  accessible description: a screen reader reads both when it opens.
- The close button is rendered by the component, a cross of 20 px in a
  button of 40 px. Its accessible name is the app's (`closeLabel`).
- The backdrop, the window and its parts are rendered in a portal at
  the end of the page's `<body>`, above everything else.

### Size

| What              | Value                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------ |
| Window            | 448 px wide at most, and at least 16 px from each edge of the viewport, with a 1 px border |
| Window, by `size` | `sm` 384 px, `md` 448 px, `lg` 640 px wide at most. `md` by default                        |
| Corner            | 20 px                                                                                      |
| Title             | 18 px on a 28 px line, at weight 600                                                       |
| Description, body | 14 px on a 20 px line, at weight 400                                                       |
| Header            | 20 px from the start, and the close button 12 px from the top and the end                  |
| Body              | 20 px at each side, 10 px under the header                                                 |
| Footer            | 20 px at each side and under it, 16 px above it, with 8 px between two actions             |
| Close button      | 40 px, with a corner of 12 px. On touch screens (`pointer: coarse`), 44 px                 |

- The window is as tall as its content, and never taller than the
  viewport less 16 px at the top and the bottom: then the body scrolls,
  and the header and the footer stay in place.
- A title too long for one line wraps, and the close button stays at
  the top. Actions that do not fit one row wrap.
- The width is a variant of the recipe, `size`, and not a class: with
  no tailwind-merge, a class for another width next to the recipe's own
  would apply or not by the order of the stylesheet
  ([Classes](../conventions.md#classes)).

### Colors

| What         | Token                                                                      |
| ------------ | -------------------------------------------------------------------------- |
| Backdrop     | `scrim`                                                                    |
| Window       | `popover`, with `popover-foreground` and a border in `border`              |
| Description  | `muted-foreground`                                                         |
| Close button | As a `ghost` [Button](button.md): `muted-foreground`, hovering to `accent` |

A dialog is an overlay, so it has a shadow, `shadow-modal`
([Elevation](../foundations/elevation.md)). Each pair
is one that the themes are already measured at.

### States

Of the [states](../foundations/states.md), those that apply:

| State   | What the user sees                                                               | What happens                                                                                                          |
| ------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Closed  | Nothing                                                                          | Nothing of it is in the DOM                                                                                           |
| Opening | The backdrop fades in, and the window with it, from a scale of 0.97, over 140 ms | The page behind cannot be clicked or reached with the keyboard, and its scroll is locked. Focus moves into the dialog |
| Open    | The window over the dimmed page                                                  | <kbd>Tab</kbd> stays within it                                                                                        |
| Closing | Both fade out, over 140 ms                                                       | It is removed from the DOM once it has faded. Focus returns to the element that had it when it opened                 |

- It closes with its close button, with <kbd>Escape</kbd>, and with a
  click on the backdrop. Each calls `onOpenChange(false)`, and the app
  sets `open`. With `closeOnOutsideClick={false}` a click on the
  backdrop does nothing.
- **An alert dialog does not choose its own initial focus.** Ark UI
  would move it to the close button; the window receives it, as in any
  dialog, unless the app passes the least destructive action
  (`initialFocus`), which the guide tells it to.
- **An overlay opened from a dialog is above it**: a menu, a popover
  and a tooltip are rendered later in the DOM, on the same layer.
  <kbd>Escape</kbd> closes the innermost one, then the dialog.
- **A dialog that is unmounted while it is open**, with the part of the
  app that rendered it, restores the page: it scrolls, and screen
  readers reach it.
- **When it opens, the window itself receives focus**, not a button in
  it: a key the user was pressing must activate nothing. A screen
  reader then reads its title and its description. An app that asks for
  one value passes the element that receives focus instead
  (`initialFocus`), such as the field to type in.
- **Escape goes to the app first** (`onEscapeKeyDown`): a control in
  the dialog may cancel on it, and the dialog then stays open.
- **When it closes, the app may choose where focus goes**
  (`finalFocus`), however it was closed.
- A body that scrolls and contains no focusable element is focusable
  with <kbd>Tab</kbd>, so that the keyboard can scroll it.
- With reduced motion it appears and disappears with no animation.
- In forced-colors mode the window is rendered by its border.
- Hover, focus and active are those of the close button, as a
  [Button](button.md) has them. Busy (the loading state of a control),
  disabled, invalid, loading (a skeleton), empty and failed are those
  of the app's content.

### Text

`title`, `description` and `closeLabel`. The component ships no
built-in text: a dialog with no `closeLabel` does not compile. The
labels of the actions are those of the app's own buttons.

### Cases

An open dialog covers the page, so each
[case](../development.md#what-checks-a-components-styles) renders a
button that opens it, and the contract test clicks that button
(`apps/site/browser/dialog.test.ts`). Each is rendered in every theme
and both color schemes. The examples of this page are in English, and
the others in [Vietnamese](../foundations/language.md#vietnamese):

- `dialog/with-field`, a field and two actions, which moves focus to
  the field when it opens;
- `dialog/question`, with a description and no body, and
  `dialog/vague-actions`, what not to do;
- `dialog/long-body`, taller than the viewport, whose body scrolls;
- `dialog/sizes`, a dialog at each size;
- `dialog/alert`, an alert dialog that a click on the backdrop does not
  close;
- `dialog/stacked-accents`, with the Vietnamese diacritics (stacked
  tone marks) Ấ, Ễ, ỗ and ự in the title, the description and the
  body, and a title long enough to wrap;
- `dialog/cancels-inside`, whose field the first <kbd>Escape</kbd>
  empties, and which gives focus to the page's text when it closes;
- `dialog/holds-more`, which contains a menu, a popover and an icon
  button with its tooltip;
- `dialog/from-menu`, opened by an item of a menu;
- `dialog/leaves`, unmounted while it is open.

How a dialog animates and the layer of the overlays are stated in
[Motion](../foundations/motion.md), and the title's type in
[Typography](../foundations/typography.md).

</Spec>

</Views>
