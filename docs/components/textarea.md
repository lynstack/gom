# Textarea

A text area is a multi-line text input with its label, an optional
description and an error message, as a [TextField](text-field.md) has.
Use it for a note, a message or a description.

<Import of="textarea">

```tsx
import { Textarea } from "@lynstack/gom-react/textarea";
```

</Import>

<Views>

<Guide>

<Example name="textarea/with-description">

```tsx
"use client";

import type { ReactNode } from "react";
import { Textarea } from "@lynstack/gom-react/textarea";
import { useState } from "react";

/** A controlled text area with a label, a description and a placeholder: the app keeps the value in state and updates it on each change. */
function TextareaWithDescription(): ReactNode {
  const [message, setMessage] = useState("");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Textarea
        description="The person reads this before they listen."
        label="Message"
        onValueChange={setMessage}
        placeholder="Hi Lan, here is the recording."
        value={message}
      />
    </div>
  );
}

export { TextareaWithDescription };
```

</Example>

## Anatomy

A text area has the six parts of a
[TextField](text-field.md#anatomy), with a `<textarea>` in place of the
input.

<Anatomy of="textarea" example="textarea/invalid">

| Part         | From          | Element    | Description                                                                          |
| ------------ | ------------- | ---------- | ------------------------------------------------------------------------------------ |
| `root`       | `<Textarea>`  | `div`      | The column. It is as wide as its container, and dims when the text area is disabled. |
| `text`       |               | `div`      | The label and the description, 2 px apart, above the text area.                      |
| `label`      | `label`       | `label`    | The accessible name of the text area. A click on it moves focus to the text area.    |
| `helperText` | `description` | `span`     | Help text, read before typing. The text area is described by it.                     |
| `textarea`   | `value`       | `textarea` | The native text area, as tall as its `rows`. Longer text scrolls inside it.          |
| `errorText`  | `error`       | `span`     | The error message, under the text area. With one, the text area is invalid.          |

```tsx
<Textarea
  label="…"
  description="…"
  value={…}
  onValueChange={…}
  error="…"
/>
```

</Anatomy>

## Usage

```tsx
"use client";

import { Textarea } from "@lynstack/gom-react/textarea";
import { useState } from "react";

function MessageField() {
  const [message, setMessage] = useState("");
  return (
    <Textarea
      label="Message"
      description="Up to 280 characters."
      value={message}
      onValueChange={setMessage}
      error={
        message.length > 280
          ? "The message is longer than 280 characters."
          : undefined
      }
    />
  );
}
```

- A text area is controlled or uncontrolled. Controlled: pass `value`
  and update it in `onValueChange`. Uncontrolled: leave `value` out, and
  the text area keeps its own value, starting at `defaultValue`; a form
  reads it under its `name` ([In a form](#in-a-form)). Do not switch
  between the two while the text area is mounted.
- A text area always has a label, visible unless you
  [hide it](#hidden-label). Textarea ships no built-in text and adds no
  asterisk and no "optional": write it in the label.
- It is as wide as its container, and three rows tall. `rows` sets
  another height, of two rows or more.
- Text longer than its rows scrolls inside it. Where the browser renders
  a resize handle, the user can drag it to make the text area taller.
- Textarea accepts every native `<textarea>` attribute, `ref`, `id` and
  `data-*` included. They go to the text area.

### When to use

- For text that takes several lines: a note, a message, a description, a
  comment.

### When not to use

- For one line, such as a name or an email address, use
  [TextField](text-field.md), where Enter submits the form.
- For formatted text, with a toolbar or marks rendered in the text,
  build your own editor: Textarea is a plain `<textarea>`.

### Do and don't

<Rules>

<Do example="textarea/with-description">

**Do** use a text area for text that takes several lines: a note, a
message, a description.

</Do>

<Dont example="textarea/one-line">

**Don't** use a text area for one line. A name belongs in a
[TextField](text-field.md), where Enter submits the form.

</Dont>

</Rules>

## Examples

### Error message

A text area is invalid while it has an `error`, as a
[TextField](text-field.md#error-message) is. To limit its length, say
the limit in the description and pass an error once the text is past it:
Textarea has no character counter.

<Example name="textarea/invalid">

```tsx
"use client";

import type { ReactNode } from "react";
import { Textarea } from "@lynstack/gom-react/textarea";
import { useState } from "react";

/** The maximum length of a message in this form, in characters. */
const LONGEST = 80;

/** A text area is invalid while it has an `error`. The app counts the characters: the component has no counter. */
function TextareaInvalid(): ReactNode {
  const [message, setMessage] = useState(
    "Hi Lan, here is the recording of Tuesday. The first minutes are quiet, and it is clear from the fifth on.",
  );
  const over = message.length - LONGEST;
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Textarea
        description="Up to 80 characters."
        error={
          over > 0 ? `This message is ${over} characters too long.` : undefined
        }
        label="Message"
        onValueChange={setMessage}
        value={message}
      />
    </div>
  );
}

export { TextareaInvalid };
```

</Example>

### Taller

`rows` sets the number of lines the text area shows before it scrolls.

<Example name="textarea/rows">

```tsx
"use client";

import type { ReactNode } from "react";
import { Textarea } from "@lynstack/gom-react/textarea";
import { useState } from "react";

/** The number of lines the text area shows before its text scrolls. */
const ROWS = 8;

/** A taller text area: `rows` sets the number of lines it shows before its text scrolls. */
function TextareaRows(): ReactNode {
  const [notes, setNotes] = useState(
    "Recorded on Tuesday.\n\nThe first minutes are quiet.\nIt is clear from the fifth minute on.",
  );
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Textarea
        label="Notes"
        onValueChange={setNotes}
        rows={ROWS}
        value={notes}
      />
    </div>
  );
}

export { TextareaRows };
```

</Example>

### Hidden label

`labelHidden` hides the label visually. It is still the `<label>` of the
text area and its accessible name, as for a
[TextField](text-field.md#hidden-label). Hide it only where visible text
already names the text area: a heading above it, or the button that
submits it. Pass that same text as `label`.

<Example name="textarea/label-hidden">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Textarea } from "@lynstack/gom-react/textarea";
import { useState } from "react";

/** A text area with a visually hidden label: the button under it says "Comment", so the label passes the same text to screen readers. */
function TextareaLabelHidden(): ReactNode {
  const [comment, setComment] = useState("");
  return (
    <div className="grid w-full max-w-80 justify-items-end gap-2">
      <Textarea
        className="w-full"
        label="Comment"
        labelHidden
        onValueChange={setComment}
        placeholder="Looks good to me."
        value={comment}
      />
      <Button>Comment</Button>
    </div>
  );
}

export { TextareaLabelHidden };
```

</Example>

### In a form

A text area with a `name` and no `value` is uncontrolled, as a native
text area is: read the form with `FormData` on submit. `defaultValue` is
its initial value, which a form reset restores.

<Example name="textarea/in-a-form">

```tsx
"use client";

import type { ReactNode, SyntheticEvent } from "react";
import { Button } from "@lynstack/gom-react/button";
import { Textarea } from "@lynstack/gom-react/textarea";
import { useState } from "react";

/** An uncontrolled form: the text area has a `name` and no `value`, and the app reads it with `FormData` on submit. */
function TextareaInAForm(): ReactNode {
  const [sent, setSent] = useState("Nothing sent yet.");

  function send(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setSent(`Sent: ${JSON.stringify(values)}`);
  }

  return (
    <form className="grid w-full max-w-80 gap-4" onSubmit={send}>
      <Textarea
        defaultValue="The first part is quiet."
        label="Note"
        name="note"
        required
      />
      <div className="flex gap-2">
        <Button type="submit" variant="primary">
          Save
        </Button>
        <Button type="reset">Reset</Button>
      </div>
      <output className="text-sm wrap-anywhere text-muted-foreground">
        {sent}
      </output>
    </form>
  );
}

export { TextareaInAForm };
```

</Example>

In a form, a text area behaves as a
[TextField](text-field.md#in-a-form) does: the form submits its value
under its `name`; `required`, `minLength` and `maxLength` are the
browser's native validation; and a form reset restores `defaultValue`. A
form reset does not reach a controlled text area: reset your own state
in the form's `onReset`. `register` of react-hook-form works with a text
area as it does with a text field.

## Props

<Props of="TextareaProps">

| Prop            | Type                                     | Default  | Description                                                                                                                                                                                                                                                               |
| --------------- | ---------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`         | `ReactNode`                              | Required | The label: the accessible name of the text area, and the visible text above it. A click on it moves focus to the text area.                                                                                                                                               |
| `labelHidden`   | `boolean`                                | `false`  | Hides the label visually. It is still the accessible name of the text area. Use it only where visible text already names the text area: a heading above it, the button beside it. Pass that same text as `label`.                                                         |
| `description`   | `ReactNode`                              | —        | Help text, shown under the label. A screen reader reads it after the label, through `aria-describedby`.                                                                                                                                                                   |
| `error`         | `ReactNode`                              | —        | The error message, shown under the text area and read after the description. Any truthy value sets `aria-invalid="true"`; `undefined`, `null`, `false` and `""` do not. It is not announced when it appears: move focus to the text area for it to be read.               |
| `value`         | `string`                                 | —        | The value of a controlled text area: the text area shows this, and you update it in `onValueChange`. Without it the text area is uncontrolled: it keeps its own value, which a form reads under its `name`. Do not switch between the two while the text area is mounted. |
| `defaultValue`  | `string`                                 | —        | The initial value of an uncontrolled text area, which a form reset restores. Without it the text area starts empty. Do not pass it together with `value`.                                                                                                                 |
| `onValueChange` | `(value: string) => void`                | —        | Called with the new value after each change, after `onChange`. For a controlled text area, set `value` here.                                                                                                                                                              |
| `onChange`      | `ComponentProps<"textarea">["onChange"]` | —        | The native change event of the text area, called before `onValueChange`. It is what a form library expects, such as `register` of react-hook-form.                                                                                                                        |
| `rows`          | `number`                                 | `3`      | The number of lines it shows before its text scrolls. The text area is never less than 2 lines tall: for one line, use TextField.                                                                                                                                         |
| `disabled`      | `boolean`                                | `false`  | The native `disabled` attribute. The text area cannot be focused or typed in, and a form submits nothing for it.                                                                                                                                                          |
| `className`     | `string`                                 | —        | Classes for layout only, on the root element: margin, width, grid placement.                                                                                                                                                                                              |
| `id`            | `string`                                 | —        | The id of the text area. The label points at it, and the ids of the description and of the error derive from it, with the suffixes `-description` and `-error`. Without it, React generates one (`useId`).                                                                |
| `ref`           | `Ref<HTMLTextAreaElement>`               | —        | A ref to the `<textarea>`, to move focus to it or to read it.                                                                                                                                                                                                             |

</Props>

Textarea also accepts every other native `<textarea>` attribute, which
goes to the text area: `name`, `placeholder`, `maxLength`, `required`,
`readOnly`, `onBlur`, `onKeyDown`, `onPaste` and `data-*`, such as a
`data-testid`.

It does not accept what it sets itself: `aria-invalid` and
`aria-describedby`, which it wires; `aria-label` and `aria-labelledby`,
because its label names it; and `children`.

`textareaRecipe`, exported beside the component, takes `labelHidden` and
`classNames`, and returns the class names of each part. The classes
style the text area from its own state, as those of `textFieldRecipe`
do.

## Keyboard interactions

| Key              | Action                                                                 |
| ---------------- | ---------------------------------------------------------------------- |
| <kbd>Tab</kbd>   | Moves focus to the text area, and on from it: it does not insert a tab |
| <kbd>Enter</kbd> | Inserts a new line. It does not submit the form                        |

A shortcut that submits the text, such as Ctrl with Enter, is your
app's own: listen with `onKeyDown`.

## Accessibility

Accessibility (a11y) of the text area:

- **Role and name.** It is a native `<textarea>` with a `<label>`. The
  APG has no pattern for a text input: the native element is the
  pattern. The accessible name is the label alone. A screen reader reads
  the description after it, then the error, through `aria-describedby`.
- **Errors.** A text area with an `error` has `aria-invalid="true"`. An
  error that appears is not announced, as in a TextField: when you
  validate a form on submit, move focus to the first field that has an
  error, with its `ref` or its `id`.
- **Focus.** The [focus ring](../foundations/states.md#focus) shows on
  keyboard focus and on pointer focus.
- **Scrolling.** Text that scrolls inside the text area is reachable by
  keyboard: the text area receives focus, and the arrow keys scroll it.
- **Target size.** On touch screens (`pointer: coarse`) its text is
  16 px, below which iOS zooms the page in, and it is at least 72 px
  tall.
- **Forced colors and reduced motion.** In forced-colors mode the text
  area renders with its border. With `prefers-reduced-motion` the border
  changes color at once.

Automated tests cover the role and name, the description and the error
wired to the text area, the focus ring, typing with Vietnamese
diacritics, scrolling by keyboard, the form behavior and axe on every
state. Not tested with a screen reader.

[Forms](../guides/forms.md) covers validation, form data and form
libraries.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- It does not grow as the user types: its height comes from `rows`. The
  user can drag the resize handle, where the browser renders one, to
  make it taller, never wider.
- There is no character counter: write the count in the description or
  the error.
- It is plain text: no formatting and no toolbar.
- Textarea has no `aria-label` and no `aria-labelledby`: its types
  reject both. Pass `label`, with `labelHidden` to hide it visually.
- An error is not announced when it appears: move focus to the text
  area.
- `className` goes to the root element. The classes of the text area
  come from the recipe.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts), as a TextField. The recipe
is `@lynstack/gom-core/textarea`, and the component
`@lynstack/gom-react/textarea`. The control is the native `<textarea>`,
so the component uses no part of Ark UI.

What a TextField and a Textarea share is in one place: the classes of
the label, the description, the error and the box (`field-parts.ts` of
the core), and the column that wires a label, a description and an error
to a control (`field-frame.tsx` of the React package).

### Parts

The parts of a [TextField](text-field.md#parts), with a `<textarea>` in
place of the `<input>`. A hidden label leaves no gap, as in a TextField.

### Size

| What                                    | Value                                                                                                       |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Text area                               | Its rows, each a line of 24 px, with 7 px of padding above and below and a 1 px border: 88 px at three rows |
| Rows                                    | 3 by default. Never under 2: 64 px                                                                          |
| Text and placeholder                    | 14 px on a 24 px line, at weight 400                                                                        |
| Padding, border, corner                 | Those of a TextField: 12 px at each side, 1 px, 10 px                                                       |
| Label, description, error, and the gaps | Those of a TextField                                                                                        |

- On touch screens (`pointer: coarse`) its text is 16 px on a 28 px
  line: 100 px at three rows, and never under 72 px.
- A line too long for the box wraps, and a word too long for a line
  breaks, in the box and in the label, the description and the error:
  nothing scrolls sideways. Text taller than the box scrolls in it.
- Where the browser renders a resize handle in its corner, the user
  drags it to make the box taller, never wider, and never under two
  rows.
- The first line has 7 px above it, which holds the upper mark of a
  capital with Vietnamese diacritics (stacked tone marks): seen in
  Chromium, for "ẤỄỖỰ" in the value and in the placeholder. The contract
  test measures the value.
- It does not grow as the user types. `field-sizing: content` would do
  it in CSS alone, but two of the supported browsers lack it (it came in
  Safari 26.2 and Firefox 152), and there the text area would stay at
  its first height, so an app could not rely on it.

### Colors

Those of a [TextField](text-field.md#colors).

### States

Those of a [TextField](text-field.md#states). Hovered shows the text
cursor. With `readOnly` it receives focus and accepts no typing, and
looks as at rest.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in both themes and both color schemes:

- the examples of this page, in English: `textarea/with-description`,
  `textarea/invalid`, `textarea/rows`, `textarea/label-hidden`, with no
  visible label above the button that names it, and
  `textarea/one-line`, what not to do;
- `textarea/empty`, with a placeholder, and `textarea/filled`, which are
  uncontrolled, so that the contract test types in them;
- `textarea/scrolls`, with more text than its rows;
- `textarea/disabled`;
- `textarea/stacked-accents`, with Ấ, Ễ, ỗ and ự in the label, the
  description, the first line, the lines under it, the placeholder and
  the error;
- `textarea/long-label`, in a narrow column, where the label, the
  description and the error wrap, and a link with no space breaks;
- `textarea/long-word`, where the label, the description and the error
  each hold a word with no space, which breaks;
- `textarea/in-a-form`, an example, which is uncontrolled: the contract
  test submits the form and resets it.

Focused is not a case: the contract test puts a text area in it
(`apps/site/browser/textarea.test.ts`).

</Spec>

</Views>
