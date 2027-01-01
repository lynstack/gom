# Checkbox

A checkbox is one option the user checks or clears: what to be notified
about, what to include, terms to accept. It renders its own label,
description and error message. `CheckboxGroup` puts several checkboxes
under one label and keeps their values in one array.

<Import of="checkbox">

```tsx
import { Checkbox, CheckboxGroup } from "@lynstack/gom-react/checkbox";
```

</Import>

<Views>

<Guide>

<Example name="checkbox/group">

```tsx
"use client";

import { CheckboxGroup } from "@lynstack/gom-react/checkbox";
import type { ReactNode } from "react";
import { useState } from "react";

/** What the user can be emailed about. */
type Event = "heard" | "low" | "ready";

/** A checkbox group under one label. It is controlled: state holds the checked values, and `onValueChange` updates it. */
function CheckboxGroupExample(): ReactNode {
  const [events, setEvents] = useState<Event[]>(["ready", "low"]);
  return (
    <div className="grid w-full max-w-80">
      <CheckboxGroup
        description="You can change this at any time."
        label="Email me when"
        onValueChange={setEvents}
        options={[
          { label: "A voice is ready", value: "ready" },
          { label: "Someone listens for the first time", value: "heard" },
          {
            description: "Under a thousand characters.",
            label: "My characters run low",
            value: "low",
          },
        ]}
        value={events}
      />
    </div>
  );
}

export { CheckboxGroupExample };
```

</Example>

## Anatomy

A checkbox has eight parts, and you write none of them: you pass the
text and the checked state, and `Checkbox` renders each part. The input
is visually hidden, the indicator shows only while the box is checked
or indeterminate, and the error is in the DOM only while the checkbox
is invalid.

<Anatomy of="checkbox" example="checkbox/with-description">

| Part          | From          | Element                 | Description                                                                       |
| ------------- | ------------- | ----------------------- | --------------------------------------------------------------------------------- |
| `root`        | `<Checkbox>`  | `label`                 | The row. A click anywhere on it toggles the checkbox.                             |
| `hiddenInput` | `checked`     | `input type="checkbox"` | The native checkbox. It receives focus and key presses, and is visually hidden.   |
| `control`     |               | `span`                  | The box rendered for the input, at the start of the row. It shows the focus ring. |
| `indicator`   |               | `span`                  | The mark in the box: a check when it is checked, a dash when it is indeterminate. |
| `text`        |               | `span`                  | The label, the description and the error, after the box.                          |
| `label`       | `label`       | `span`                  | The label. It alone is the checkbox's accessible name.                            |
| `helperText`  | `description` | `span`                  | Help text below the label. It is the checkbox's accessible description.           |
| `errorText`   | `error`       | `span`                  | The error message, below the other text. With one, the checkbox is invalid.       |

```tsx
<Checkbox
  label="…"
  description="…"
  checked={…}
  onCheckedChange={…}
  error="…"
/>
```

</Anatomy>

A group has six parts of its own, around one checkbox for each of its
`options`. Each of those checkboxes has the parts above, except the
error.

| Part         | From              | Element    | Description                                                                                |
| ------------ | ----------------- | ---------- | ------------------------------------------------------------------------------------------ |
| `root`       | `<CheckboxGroup>` | `fieldset` | The group. Its label names it, and its description and its error describe it.              |
| `text`       |                   | `div`      | The label and the description, above the checkboxes.                                       |
| `label`      | `label`           | `span`     | The label of the group. It is the group's accessible name.                                 |
| `helperText` | `description`     | `span`     | Help text below the label.                                                                 |
| `list`       | `options`         | `div`      | The column of checkboxes.                                                                  |
| `errorText`  | `error`           | `span`     | The error message, below the checkboxes. With one, every checkbox of the group is invalid. |

```tsx
<CheckboxGroup
  label="…"
  description="…"
  options={[…]}
  value={[…]}
  onValueChange={…}
  error="…"
/>
```

## Usage

```tsx
"use client";

import { Checkbox, CheckboxGroup } from "@lynstack/gom-react/checkbox";
import { useState } from "react";

type Notice = "ready" | "heard";

function SignUpOptions() {
  const [agreed, setAgreed] = useState(false);
  const [notices, setNotices] = useState<Notice[]>(["ready"]);
  return (
    <>
      <CheckboxGroup
        label="Email me when"
        value={notices}
        onValueChange={setNotices}
        options={[
          { value: "ready", label: "A voice is ready" },
          { value: "heard", label: "Someone listens for the first time" },
        ]}
      />
      <Checkbox
        checked={agreed}
        onCheckedChange={setAgreed}
        label="I agree to the terms of use"
      />
    </>
  );
}
```

- Both components are controlled. A checkbox shows `checked` and calls
  `onCheckedChange` with the new state. A group shows `value`, the
  array of the values that are checked, and calls `onValueChange` with
  the new array, in the order of `options`. Neither is uncontrolled:
  there is no `defaultChecked` and no `defaultValue`.
- Use `Checkbox` for one option on its own. Use `CheckboxGroup` for two
  or more options about one thing: its label names the group for
  screen readers too.
- Write the label as a positive statement of what is true while the box
  is checked: "Email me", not "Don't email me".
- A checkbox is a row as wide as its container, with the box at its
  start and the text after it. A click anywhere on the row toggles it.
- The options of a group are data, `options`. `value` is typed as an
  array of their values, and `onValueChange` passes a new array, so a
  `useState<Value[]>` setter fits as it is.
- Every string is a prop: the components ship no built-in text and add
  no asterisk to a required checkbox.
- `ref` and `id` go to the `<input>`, and `data-*` attributes to the
  root ([Props](#props)).

### When to use

- For one option that the user checks or clears, and that is applied
  when a form is submitted: accepting terms, remembering a device.
- For several options of which any number can be checked, with
  `CheckboxGroup`.
- For a "select all" checkbox above a group, with
  `checked="indeterminate"` ([Select all](#select-all-indeterminate)).

### When not to use

- For a setting that takes effect immediately, with no submit button,
  use [Switch](switch.md).
- For one choice out of a few, use [RadioGroup](radio-group.md) or
  [SegmentedControl](segmented-control.md).
- For a choice in a list that a button opens, use an item of a
  [Menu](menu.md).
- For a button that stays pressed in a toolbar, such as bold or mute,
  use [ToggleButton](toggle-button.md).

### Do and don't

<Rules>

<Do example="checkbox/invalid">

**Do** use a checkbox for something the user must accept, and show an
error message below it when it is not checked.

</Do>

<Dont example="checkbox/on-or-off">

**Don't** use a checkbox to turn a setting on or off immediately, with
no button after it. Use a [Switch](switch.md).

</Dont>

</Rules>

## Examples

### With a description

A checkbox needs at least `label`, `checked` and `onCheckedChange`. Add
a `description` when the label alone does not say what checking the box
means.

<Example name="checkbox/with-description">

```tsx
"use client";

import { Checkbox } from "@lynstack/gom-react/checkbox";
import type { ReactNode } from "react";
import { useState } from "react";

/** A checkbox with a label and a description. It is controlled: state holds `checked`, and `onCheckedChange` updates it. */
function CheckboxWithDescription(): ReactNode {
  const [remembered, setRemembered] = useState(false);
  return (
    <div className="grid w-full max-w-80">
      <Checkbox
        checked={remembered}
        description="You won't need the code next time."
        label="Remember this device"
        onCheckedChange={setRemembered}
      />
    </div>
  );
}

export { CheckboxWithDescription };
```

</Example>

### Error message

A checkbox is invalid while you pass it an `error`, as a
[TextField](text-field.md) is: the border of its empty box turns
`destructive`, and the message shows below its text. This example
validates when the form is submitted, and starts as it is after that.

<Example name="checkbox/invalid">

```tsx
"use client";

import type { ReactNode, SyntheticEvent } from "react";
import { Button } from "@lynstack/gom-react/button";
import { Checkbox } from "@lynstack/gom-react/checkbox";
import { useState } from "react";

/** A checkbox the user must check: the error message shows once the form was submitted without it, as here. */
function CheckboxInvalid(): ReactNode {
  const [agreed, setAgreed] = useState(false);
  const [sent, setSent] = useState(true);
  function send(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    setSent(true);
  }
  return (
    <form className="grid w-full max-w-80 gap-3" noValidate onSubmit={send}>
      <Checkbox
        checked={agreed}
        error={sent && !agreed ? "Agree to the terms to go on." : undefined}
        label="I agree to the terms of use"
        onCheckedChange={setAgreed}
      />
      <Button className="justify-self-start" type="submit" variant="primary">
        Create the account
      </Button>
    </form>
  );
}

export { CheckboxInvalid };
```

</Example>

### In a form

`required` is the native attribute, for a form that the browser
submits: the browser blocks submission while the checkbox is not
checked and shows its own validation message, in the browser's
language. Screen readers announce the checkbox as required. Nothing
visible marks it: the component adds no asterisk, so write one in the
label if your app uses them.

A `required` group needs at least one of its checkboxes checked. To
validate the form yourself and show your own messages, pass an `error`
and put `noValidate` on the form.

How a checkbox takes part in a form is the browser's native behavior:

| Prop or event | Behavior                                                                                                                             |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `name`        | A checked checkbox is submitted under it with the value `on`. A group submits the `value` of each checked option under its one name. |
| No `name`     | The form submits nothing for it.                                                                                                     |
| Indeterminate | An indeterminate checkbox is not checked: the form submits nothing for it, and a `required` one blocks submission.                   |
| `disabled`    | The form submits nothing for it. A checkbox with `busy` is still submitted.                                                          |
| Form reset    | Calls neither `onCheckedChange` nor `onValueChange`. The components are controlled, so reset your own state in the form's `onReset`. |

<Example name="checkbox/required">

```tsx
"use client";

import { Checkbox, CheckboxGroup } from "@lynstack/gom-react/checkbox";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { useState } from "react";

/** How a voice may be used. */
type Use = "download" | "listen";

/** A natively submitted form with a required group and a required checkbox: the browser blocks submission until one use is checked and the terms are accepted. */
function CheckboxRequired(): ReactNode {
  const [uses, setUses] = useState<Use[]>([]);
  const [agreed, setAgreed] = useState(false);
  return (
    <form action="#props" className="grid w-full max-w-80 gap-3">
      <CheckboxGroup
        label="People with the link can"
        name="uses"
        onValueChange={setUses}
        options={[
          { label: "Listen", value: "listen" },
          { label: "Download", value: "download" },
        ]}
        required
        value={uses}
      />
      <Checkbox
        checked={agreed}
        label="I agree to the terms of use"
        name="agreed"
        onCheckedChange={setAgreed}
        required
      />
      <Button className="justify-self-start" type="submit" variant="primary">
        Share the voice
      </Button>
    </form>
  );
}

export { CheckboxRequired };
```

</Example>

### Loading state

`busy` is the loading state, for a change that is saved immediately,
where no submit button follows the checkbox. Set the new value and
`busy` until the save ends; if it fails, set the value back and say
why. A checkbox with `busy` ignores clicks and Space, is exposed as
`aria-disabled`, and keeps focus. A group with `busy` does the same for
each of its checkboxes. In this example the button stands in for the
end of the save.

<Example name="checkbox/saving">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { Checkbox } from "@lynstack/gom-react/checkbox";
import type { ReactNode } from "react";
import { useState } from "react";

/** A checkbox in the loading state (`busy`) while its change is saved: it shows the new value, keeps focus and ignores a second click. */
function CheckboxSaving(): ReactNode {
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  return (
    <div className="grid w-full max-w-80 gap-3">
      <Checkbox
        busy={saving}
        checked={done}
        label="Chapter 1 is proofread"
        onCheckedChange={(checked: boolean) => {
          setDone(checked);
          setSaving(true);
        }}
      />
      <Button
        className="justify-self-start"
        disabled={!saving}
        onClick={() => {
          setSaving(false);
        }}
      >
        Finish saving
      </Button>
    </div>
  );
}

export { CheckboxSaving };
```

</Example>

### Select all (indeterminate)

A checkbox that stands for a group is indeterminate while some of the
group's options are checked and not all: pass
`checked="indeterminate"`, and it shows a dash. A click on an
indeterminate checkbox calls `onCheckedChange` with `true`. Your app
computes the three states and renders this checkbox itself: a group
renders none. The group below it hides its label with `labelHidden`,
because the checkbox above already shows it.

<Example name="checkbox/select-all">

```tsx
"use client";

import { Checkbox, CheckboxGroup } from "@lynstack/gom-react/checkbox";
import type { ReactNode } from "react";
import { useState } from "react";

/** A chapter of a book. */
type Chapter = "one" | "three" | "two";

const CHAPTERS: readonly Chapter[] = ["one", "two", "three"];

/** Whether all items of a list are selected, none, or some: the state of the select-all checkbox. */
function allOf(chosen: number, total: number): boolean | "indeterminate" {
  if (chosen === 0) {
    return false;
  }
  return chosen === total ? true : "indeterminate";
}

/** A select-all checkbox, indeterminate while some options are checked: a click checks them all, and the next click clears them. */
function CheckboxSelectAll(): ReactNode {
  const [chosen, setChosen] = useState<Chapter[]>(["one"]);
  return (
    <div className="grid w-full max-w-80">
      <Checkbox
        checked={allOf(chosen.length, CHAPTERS.length)}
        label="All chapters"
        onCheckedChange={(checked: boolean) => {
          setChosen(checked ? [...CHAPTERS] : []);
        }}
      />
      <CheckboxGroup
        className="ps-6.5"
        label="Chapters"
        labelHidden
        onValueChange={setChosen}
        options={[
          { label: "Chapter 1", value: "one" },
          { label: "Chapter 2", value: "two" },
          { label: "Chapter 3", value: "three" },
        ]}
        value={chosen}
      />
    </div>
  );
}

export { CheckboxSelectAll };
```

</Example>

### Disabled

`disabled` is for an option that is not available yet: the checkbox
cannot be clicked or focused, and is dimmed to half opacity. Disable a
whole group, or one of its `options`.

<Example name="checkbox/disabled">

```tsx
"use client";

import { CheckboxGroup } from "@lynstack/gom-react/checkbox";
import type { ReactNode } from "react";
import { useState } from "react";

/** What people with the link may do. */
type Right = "change" | "download" | "listen";

/** A checkbox group with one disabled option. */
function CheckboxDisabled(): ReactNode {
  const [rights, setRights] = useState<Right[]>(["listen"]);
  return (
    <div className="grid w-full max-w-80">
      <CheckboxGroup
        label="People with the link can"
        onValueChange={setRights}
        options={[
          { label: "Listen", value: "listen" },
          { label: "Download", value: "download" },
          {
            description: "Only on the Team plan.",
            disabled: true,
            label: "Change it",
            value: "change",
          },
        ]}
        value={rights}
      />
    </div>
  );
}

export { CheckboxDisabled };
```

</Example>

### Hidden label

In a row that already shows what the checkbox is for, hide the label
with `labelHidden`. It is still the accessible name, so say what
checking the box does. The checkbox is then a square around its box,
32 px, and 44 px on a touch screen.

<Example name="checkbox/label-hidden">

```tsx
"use client";

import { Checkbox } from "@lynstack/gom-react/checkbox";
import type { ReactNode } from "react";
import { useState } from "react";

interface Chapter {
  readonly length: string;
  readonly name: string;
}

/** The chapters of a book, each with its length. */
const CHAPTERS: readonly Chapter[] = [
  { length: "12 min", name: "Clay" },
  { length: "18 min", name: "The kiln" },
  { length: "9 min", name: "Glaze" },
];

/** Rows with a checkbox each: the row shows the name, so each checkbox hides its label. */
function CheckboxLabelHidden(): ReactNode {
  const [chosen, setChosen] = useState<readonly string[]>(["Clay"]);
  return (
    <ul className="w-full max-w-80 divide-y divide-border text-sm">
      {CHAPTERS.map(({ length, name }: Chapter) => (
        <li className="flex items-center gap-1 py-1" key={name}>
          <Checkbox
            checked={chosen.includes(name)}
            label={`Select ${name}`}
            labelHidden
            onCheckedChange={(checked: boolean) => {
              setChosen(
                checked
                  ? [...chosen, name]
                  : chosen.filter((one: string) => one !== name),
              );
            }}
          />
          <span className="grow">{name}</span>
          <span className="text-muted-foreground">{length}</span>
        </li>
      ))}
    </ul>
  );
}

export { CheckboxLabelHidden };
```

</Example>

## Props

<Props of="CheckboxProps">

| Prop              | Type                          | Default  | Description                                                                                                                                                                                                                                                                                                             |
| ----------------- | ----------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`           | `ReactNode`                   | Required | The label, shown beside the box. It is the checkbox's accessible name.                                                                                                                                                                                                                                                  |
| `labelHidden`     | `boolean`                     | `false`  | Hides the label visually. It is still the accessible name of the checkbox. Use it only where visible text already names the checkbox, such as the row it stands in. With no description and no error, the checkbox is then a square of 32 px around the box, and of 44 px on a touch screen, all of which is clickable. |
| `description`     | `ReactNode`                   | —        | Help text, shown below the label. Screen readers read it after the name.                                                                                                                                                                                                                                                |
| `error`           | `ReactNode`                   | —        | The error message, shown below the label and the description, and read after the description. Any rendered value marks the checkbox invalid (`aria-invalid`); `undefined`, `null`, `false` and `""` do not. It is not announced when it appears.                                                                        |
| `checked`         | `boolean \| "indeterminate"`  | Required | Whether it is checked, or `"indeterminate"` for a checkbox that stands for a group in which some options are checked and not all: it shows a dash. The checkbox is controlled: it shows this value.                                                                                                                     |
| `onCheckedChange` | `(checked: boolean) => void`  | Required | Called with the new state when the user toggles the checkbox, so that your app updates `checked`. A click on an indeterminate checkbox gives `true`. Not called while `busy` or `disabled`.                                                                                                                             |
| `name`            | `string`                      | —        | The name the checkbox is submitted under in a form, with the value `on`, while it is checked. Without a name, a form submits nothing for it.                                                                                                                                                                            |
| `required`        | `boolean`                     | `false`  | The native `required` attribute: the browser blocks form submission while the checkbox is not checked, and shows its own validation message. Screen readers announce it as required; nothing visible marks it. To show your own message, pass an `error`.                                                               |
| `busy`            | `boolean`                     | `false`  | The loading state: the change is being saved. The checkbox ignores clicks and Space and is exposed as `aria-disabled`. Unlike `disabled`, it keeps focus.                                                                                                                                                               |
| `disabled`        | `boolean`                     | `false`  | The native `disabled` attribute, for an option that is not available yet. The checkbox cannot be clicked or focused. For a change that is being saved, use `busy`.                                                                                                                                                      |
| `className`       | `string`                      | —        | Classes for layout only, on the root: margin, width, grid placement.                                                                                                                                                                                                                                                    |
| `id`              | `string`                      | —        | The `id` of the `<input>`. The ids of the label, the description and the error are derived from it. Generated with `useId` when omitted.                                                                                                                                                                                |
| `ref`             | `Ref<HTMLInputElement>`       | —        | The `<input>`, which is the element that receives focus. Use it to move focus to a checkbox with an error.                                                                                                                                                                                                              |
| `data-*`          | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                                                                               |

</Props>

`Checkbox` accepts only these props. It is controlled, so there is no
`defaultChecked`, and the input's native `onChange` and `value` are not
props.

- `ref` and `id` go to the `<input>`, the element that receives focus.
  On a group they go to the input of the first option that is not
  disabled, where <kbd>Tab</kbd> enters the group: to validate on
  submit, move focus there.
- `data-*` attributes, such as `data-testid`, go on the root: the row
  of a checkbox, or the `<fieldset>` of a group. They never replace a
  part's own `data-part`.

### Props of CheckboxGroup

<Props of="CheckboxGroupProps">

| Prop            | Type                               | Default  | Description                                                                                                                                                                                                                                             |
| --------------- | ---------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`         | `ReactNode`                        | Required | The label of the group, shown above the checkboxes. It is the group's accessible name.                                                                                                                                                                  |
| `labelHidden`   | `boolean`                          | `false`  | Hides the label visually. It still names the group for screen readers. Use it only where visible text already names the group: a heading above it, or the checkbox that selects all of it. Pass that same text as `label`.                              |
| `description`   | `ReactNode`                        | —        | Help text, shown below the label. Screen readers read it after the name.                                                                                                                                                                                |
| `error`         | `ReactNode`                        | —        | The error message, shown below the checkboxes and read after the description. Any rendered value marks every checkbox of the group invalid (`aria-invalid`); `undefined`, `null`, `false` and `""` do not. It is not announced when it appears.         |
| `value`         | `readonly Value[]`                 | Required | The `value` of each option that is checked, and an empty array when none is. The group is controlled: it shows this value.                                                                                                                              |
| `onValueChange` | `Dispatch<Value[]>`                | Required | Called with the new array when the user checks or clears an option, in the order of `options`, so that your app updates `value`. The array is a new, mutable one, so a `useState<Value[]>` setter fits as it is. Not called while `busy` or `disabled`. |
| `options`       | `readonly CheckboxOption<Value>[]` | Required | The options, in the order they are shown.                                                                                                                                                                                                               |
| `name`          | `string`                           | —        | The name each checked option is submitted under in a form, with the option's `value`. Without a name, a form submits nothing for the group.                                                                                                             |
| `required`      | `boolean`                          | `false`  | At least one option must be checked: the browser blocks form submission while none is, and shows its own validation message at the first option. To show your own message, pass an `error`.                                                             |
| `busy`          | `boolean`                          | `false`  | The loading state: the change is being saved. Each checkbox ignores clicks and Space and is exposed as `aria-disabled`, and the one that has focus keeps it.                                                                                            |
| `disabled`      | `boolean`                          | `false`  | Disables the whole group, for options that are not available yet. No checkbox can be clicked or focused. For a change that is being saved, use `busy`.                                                                                                  |
| `className`     | `string`                           | —        | Classes for layout only, on the root: margin, width, grid placement.                                                                                                                                                                                    |
| `id`            | `string`                           | —        | The `id` of the `<input>` of the first option that is not disabled. The ids of the group's text and of each option are derived from it. Generated with `useId` when omitted.                                                                            |
| `ref`           | `Ref<HTMLInputElement>`            | —        | The `<input>` of the first option that is not disabled, which is where Tab enters the group. Use it to move focus to a group with an error.                                                                                                             |
| `data-*`        | `boolean \| number \| string`      | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                               |

</Props>

### Props of CheckboxOption

One entry of a group's `options`.

<Props of="CheckboxOption">

| Prop          | Type        | Default  | Description                                                                                                              |
| ------------- | ----------- | -------- | ------------------------------------------------------------------------------------------------------------------------ |
| `value`       | `Value`     | Required | What the group's `value` contains while this option is checked, and what a form submits for it. Unique within the group. |
| `label`       | `ReactNode` | Required | The option's label, which is the accessible name of its checkbox.                                                        |
| `description` | `ReactNode` | —        | Help text, shown below the option's label. Screen readers read it after the name.                                        |
| `disabled`    | `boolean`   | `false`  | The option cannot be checked or cleared. Its checkbox cannot be clicked or focused.                                      |

</Props>

`checkboxRecipe`, exported beside the components, takes `labelHidden`
and `indeterminate`, which the browser has no attribute for. For every
other state (checked, focused, disabled, invalid) its classes read the
input itself, so a checkbox is styled correctly before any JavaScript
runs. `checkboxGroupRecipe` takes `labelHidden`, and returns the class
names of the parts of a group.

## Keyboard interactions

| Key              | Action                                                          |
| ---------------- | --------------------------------------------------------------- |
| <kbd>Tab</kbd>   | Moves focus to the checkbox, in page order                      |
| <kbd>Space</kbd> | Toggles the checkbox. An indeterminate checkbox becomes checked |
| <kbd>Enter</kbd> | Does not toggle it: a native checkbox toggles with Space only   |

Every checkbox is a Tab stop, in a group too. The arrow keys do
nothing, because each option is checked independently. A checkbox with
`busy` stays a Tab stop, and Space does nothing to it.

## Accessibility

Accessibility (a11y) of the checkbox and the group:

- **Role and name.** Each checkbox is a native
  `<input type="checkbox">` inside its `<label>`, so the keyboard
  behavior of the
  [APG Checkbox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/)
  is the browser's own. Its accessible name is the `label` alone
  (`aria-labelledby`). The description, then the error, are its
  accessible description (`aria-describedby`).
- **Group.** A group is a `<fieldset>`, which has the `group` role. Its
  label names it, and its description and error describe it. Each of
  its checkboxes is described by them too, after its own description,
  so a screen reader user who lands on a checkbox without reading the
  group still gets the error.
- **Indeterminate.** The component sets the input's `indeterminate`
  property, which browsers expose as the mixed state.
- **Focus.** The [focus ring](../foundations/states.md#focus) shows
  around the box on keyboard focus (`:focus-visible`).
- **Loading state.** A checkbox with `busy` has `aria-disabled="true"`
  and stays focusable, so a keyboard user who toggled it keeps their
  place. A group with `busy` has `aria-disabled="true"` on its
  `<fieldset>` too.
- **Invalid.** A checkbox with an `error` has `aria-invalid="true"`,
  and so has each checkbox of a group with an `error`: ARIA 1.2 gives
  the `group` role no such state. An error is not announced when it
  appears. To validate on submit, move focus to the first invalid
  control, with its `ref` or its `id`.
- **Required.** A `required` checkbox has the native attribute. A
  `<fieldset>` cannot be required, so each checkbox of a `required`
  group is `required` while none is checked, and none is once one is
  checked.
- **Not color alone.** Checked, indeterminate and unchecked differ by
  the mark, which is a shape. An invalid checkbox has its error
  message, in text.
- **Always visible.** The description and the error are rendered in the
  page, not in a tooltip, which a touch screen does not have.
- **Target size.** On touch screens (`pointer: coarse`) the row, all of
  which is clickable, is at least 44 px tall.
- **Forced colors and reduced motion.** In forced-colors mode the box
  is shown by its border and the mark in the text color. With
  `prefers-reduced-motion` the fill changes without a transition.

Automated tests cover the roles, names and descriptions, the keyboard
interactions, the focus ring, native form submission and validation,
forced colors, and axe on every state. Not tested with a screen reader.

[Forms](../guides/forms.md) covers validation, form data and form
libraries.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- Controlled only. There is no `defaultChecked` on a checkbox and no
  `defaultValue` on a group.
- The components accept only the props listed above, plus `data-*`.
  Other native input attributes are not passed through: there is no
  `onChange`, `onBlur`, `onFocus`, `autoFocus`, `form` or `aria-*`
  prop. A form library that registers a native input (such as
  react-hook-form's `register`) does not fit: drive `checked` or
  `value` from your form state.
- A group does not render a "select all" checkbox. Render a `Checkbox`
  above the group and compute its state
  ([Select all](#select-all-indeterminate)).
- A group is one column. There is no `orientation` and no card
  `variant`, which a [RadioGroup](radio-group.md#props) has.
- There are no nested groups (a tree of checkboxes).
- There is no minimum or maximum number of checked options beyond
  `required` (at least one): validate in your app and pass an `error`.
- `busy` and `error` apply to a whole group, not to one of its options.
- The options of a group are the `options` array. You cannot pass
  `<Checkbox>` elements as children.
- There is one size.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): a checkbox is one control,
and a group is one control with one value, so an app passes values and
text and composes nothing. The options of a group are data, `options`,
so that their values type `value` and `onValueChange`, as in a
[RadioGroup](radio-group.md#form). Both components come from one entry,
`@lynstack/gom-react/checkbox`, and their recipes from
`@lynstack/gom-core/checkbox`.

The control is the browser's own, an `<input type="checkbox">`, which
the browser toggles on a click and on Space, submits with a form,
validates, and exposes to screen readers. So the components use no part
of Ark UI
([TypeScript and React](../conventions.md#typescript-and-react)). The
Checkbox of Ark UI is built on the same hidden input.

Three things the browser does not give, and how each is built:

- **Indeterminate.** A checkbox is indeterminate by a property of its
  input, `indeterminate`, which only JavaScript sets and no attribute
  writes. The component sets it, for screen readers, and the recipe
  takes `indeterminate` and renders the dash from it, so that an
  indeterminate checkbox is right in the first paint. The input of an
  indeterminate checkbox is not checked: a click checks it, a form
  submits nothing for it, and a form that requires it is blocked.
- **Busy.** As in a [Switch](switch.md#states): the input has
  `aria-disabled="true"` and not `disabled`, so it keeps focus, and
  the component does not call `onCheckedChange` while it is busy, so
  the box stays as the app set it. A click clears what a script set on
  the input, so the component sets `indeterminate` again after one. A
  busy group has `aria-disabled="true"` on its `<fieldset>` too, which
  dims its text: text at half opacity belongs to something exposed as
  disabled.
- **At least one, in a group.** The browser can require one checkbox,
  and not one of several. So while a required group has none checked,
  each of its inputs is `required`, and once one is checked none is.
  The browser then blocks the form at the first option, with its
  message for one checkbox. A `<fieldset>` cannot be required:
  `aria-required` is not supported on the `group` role.

What a checkbox shares with other components is each in one module: the
text beside a control's input, with a switch (`control-words.tsx` of
the React package); the row, the box, its border and its fills, and the
text of an option, with a radio group (`choice-parts.ts` of the core);
the column of a group, with a radio group and a segmented control
(`group-fieldset.tsx` of the React package); and the check, with a
menu (`check-icon.tsx`). The busy behavior is two lines in each
control, and is not shared.

The label, description and error of a group are those of a
[TextField](text-field.md): their classes are the field's
(`field-parts.ts` of the core), and so are their ids (`field-ids.ts` of
the React package). For a checkbox group the `<fieldset>` of
`group-fieldset.tsx` keeps its own role, `group`, where radio buttons
make it a `radiogroup`.

### Parts

A checkbox is one row, which is a `<label>`: a click anywhere on it
toggles the checkbox. Each part has the name that Ark UI gives it.

| Part          | Description                                                                                              |
| ------------- | -------------------------------------------------------------------------------------------------------- |
| `root`        | The row, a `<label>`                                                                                     |
| `hiddenInput` | A native `<input type="checkbox">`, visually hidden. It receives focus and key presses                   |
| `control`     | The box: what is rendered for the input, at the start of the row                                         |
| `indicator`   | The mark in the box: a check, or a dash when indeterminate                                               |
| `text`        | The text, in a column after the box                                                                      |
| `label`       | The label. Always rendered, and visually hidden with `labelHidden`                                       |
| `helperText`  | The description, below the label. Optional, and always visible                                           |
| `errorText`   | The error, below the other text. Rendered only when the app passes one, and then the checkbox is invalid |

A group is one column, in reading order:

| Part         | Description                                                                                           |
| ------------ | ----------------------------------------------------------------------------------------------------- |
| `root`       | The group: a `<fieldset>`, with `aria-labelledby` and `aria-describedby`                              |
| `text`       | The label and the description, above the checkboxes                                                   |
| `label`      | The label of the group. Always rendered, a `<span>` that names the group                              |
| `helperText` | The description, below the label. Optional, and always visible                                        |
| `list`       | The column of checkboxes, one for each of `options`                                                   |
| `errorText`  | The error, below the checkboxes. Rendered only when the app passes one, and then the group is invalid |

- `root`, `label`, `control` and `indicator` are the parts of Ark UI's
  Checkbox, read from the installed version. `hiddenInput` is the name
  of its component for the input, which has no part, and `helperText`
  and `errorText` are those of its Field. `text` is the library's own,
  as in a [Switch](switch.md). Ark UI's checkbox group has no part: the
  parts of a group here are named as those of a
  [RadioGroup](radio-group.md#parts) are.
- The input is named by the label alone (`aria-labelledby`), though the
  row holds the other text too, and described by the description and
  the error (`aria-describedby`). The row names its input by `for`
  too, as the `<label>` of a [TextField](text-field.md) does.
- A checkbox of a group is a checkbox: the same row, with the classes
  of the same recipe, and no error of its own. Its input has the `name`
  of the group and the `value` of its option, is described by the
  group's description and error after its own description, and is
  invalid while the group has an error.
- The check is the one at the end of the selected radio item of a
  [Menu](menu.md) (`check-icon.tsx` of the React package), and the
  dash is rendered the same way: 1.5 px wide, with round ends, on a grid
  of 16 px.
- The mark is displayed only while the box is checked or
  indeterminate, so that forced-colors mode, which drops a fill, still
  tells them from an empty box.
- The hidden label of a group leaves no gap, as in a
  [TextField](text-field.md#parts). That of a checkbox leaves a square
  with the box in its middle, and the box does not move when a
  description or an error appears beside it.
- The `<Anatomy>` of this page is the checkbox's. The parts of a group
  are a plain table under it: the site renders one anatomy per page,
  with a number beside each part.

### Size

One size, with no `size` prop until an app needs another.

| Measure                                 | Value                                                                |
| --------------------------------------- | -------------------------------------------------------------------- |
| Box                                     | 16 px, with a 1 px border, level with the first line of the label    |
| Corner of the box                       | 4 px                                                                 |
| Mark                                    | A check 9 px wide and 7 px tall, or a dash 8 px long, 1.5 px wide    |
| Gap between the box and the text        | 10 px                                                                |
| Label                                   | 14 px on a 20 px line, at weight 500                                 |
| Description                             | 14 px on a 20 px line, at weight 400, 2 px below the label           |
| Error of a checkbox                     | 14 px on a 20 px line, at weight 400, 2 px below what is above it    |
| Row                                     | Its text with 6 px above and below: 32 px with one line              |
| Label, description and error of a group | Those of a [TextField](text-field.md#size), 6 px from the checkboxes |

- The box is as large as the circle of a
  [RadioGroup](radio-group.md#size), and is as far from its text.
- The row is as wide as its container, and all of it is clickable. An
  app places a checkbox or a group with `className`, which
  [adds only layout](../conventions.md#classes).
- A group is a column with no gap between its checkboxes: each is
  32 px tall with one line, as an option of a radio group is.
- A label, a description or an error too long for its line wraps, and a
  word too long for a line breaks. None is truncated, and the box keeps
  its size.
- On touch screens (`pointer: coarse`) the row is at least 44 px tall:
  its text with 12 px above and below.
- With `labelHidden` the row is as wide as what it shows, with 8 px at
  each side, and 14 px on touch screens: a square with no other text.
- The corner is `rounded-xs`, the smallest of the
  [corners](../foundations/size-and-shape.md#shape): the next,
  `rounded-sm`, is 8 px, which on a box of 16 px looks like the circle
  of a radio group.

### Colors

|                                   | Box                                    | Mark                 |
| --------------------------------- | -------------------------------------- | -------------------- |
| Unchecked                         | `card`, with a border in `input`       |                      |
| Unchecked, hovered                | `accent`, with the same border         |                      |
| Checked or indeterminate          | `primary`                              | `primary-foreground` |
| Checked or indeterminate, hovered | `primary` at 90%                       | `primary-foreground` |
| Invalid, unchecked                | `card`, with a border in `destructive` |                      |

The labels are in `foreground`, the descriptions in `muted-foreground`,
and the errors in `destructive`. In an invalid group each unchecked box
has the border in `destructive`. Each pair is one that the themes are
already measured at.

### States

Of the [states](../foundations/states.md), those that apply:

| State         | What the user sees                                               | Behavior                                                             |
| ------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------- |
| Unchecked     | An empty box                                                     |                                                                      |
| Checked       | The box filled, with a check                                     | Selected, in the list of states. The fill changes over 150 ms        |
| Indeterminate | The box filled, with a dash                                      | `checked="indeterminate"`. A click, or Space, gives `true`           |
| Hovered       | The box's hover fill, over 150 ms                                | Anywhere on the row, and only where a pointer hovers                 |
| Focused       | The [focus ring](../foundations/states.md#focus) around the box  | On keyboard focus only (`:focus-visible`)                            |
| Invalid       | The border of an unchecked box in `destructive`, and the error   | `aria-invalid="true"` on the input, or on each input of the group    |
| Busy          | The row dimmed to half, as disabled is; in a group, its text too | `aria-disabled="true"`. A click and Space do nothing. It keeps focus |
| Disabled      | The row dimmed to half; in a group, its text too                 | The native `disabled`, on the input or on the `<fieldset>`           |

- `busy` is for a change that is being saved. The app sets the new
  value and `busy` until the save ends; if it fails, the app sets the
  value back and says why.
- **Required shows nothing.** It changes what the browser does with a
  form, and what a screen reader announces. A checkbox that is required
  and not checked is not rendered as invalid: only an `error` does
  that, so that a form is not red before the user has reached it.
- **The browser's message and `error` are two ways**, and an app takes
  one. The message is the browser's, in the browser's language, at the
  checkbox, and it does not stay. An `error` is the app's text, below
  the checkbox or the group, for as long as the app passes it.
- There is no pressed state, as an option of a radio group has none: a
  click checks. A box of 16 px scaled to 0.97 would move by half a
  pixel.
- The mark appears and disappears with no transition: nothing moves.
  With reduced motion the fill changes with no transition too.
- A box that is checked or indeterminate and invalid keeps its fill:
  its error says that it is invalid.
- In forced-colors mode the box is shown by its border, which stays
  when the box is filled, transparent, and the mark is a stroke in the
  text color.
- Loading (a skeleton), empty and failed do not apply.

### Text

The label, the description and the error of a checkbox; those of a
group, and the label and the description of each option. The label of
a checkbox states what is true while its box is checked, as a positive
statement. The components ship no built-in text and no symbol: they add
no asterisk to a required control, and the validation message that
blocks a form is the browser's own.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, as the page has, and every other case
in [Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `checkbox/group`,
  `checkbox/with-description`, `checkbox/invalid`,
  `checkbox/required`, whose form the contract test submits,
  `checkbox/saving`, `checkbox/select-all`, `checkbox/disabled`,
  `checkbox/label-hidden` and `checkbox/on-or-off`;
- `checkbox/unchecked` and `checkbox/checked`, which keep their own
  `checked` in state, so that the contract test checks and clears them;
- `checkbox/mixed`, `checkbox/checked-busy`, `checkbox/mixed-disabled`
  and `checkbox/checked-disabled`;
- `checkbox/group-invalid`, with none checked, `checkbox/group-busy`
  and `checkbox/group-disabled`;
- `checkbox/label-hidden-states`, each state with no label in sight,
  and one with a description and an error;
- `checkbox/in-a-form`, a checkbox and a group with a `name`, whose
  form the contract test reads;
- `checkbox/stacked-accents`, with Ấ, Ễ, ỗ and ự in the label, the
  description and the error, of a checkbox and of a group;
- `checkbox/long-label`, in a narrow column, where every word wraps,
  and `checkbox/long-word`, a group whose label, description and error
  each hold a word with no space, which breaks.

Hovered and focused are not cases: the contract test puts a checkbox in
each (`apps/site/browser/checkbox.test.ts`).

</Spec>

</Views>
