# Select

A select lets the user choose one option from a list that is too long to
keep visible: a language, a voice, a time zone. Its trigger shows the
selected option, and opens the list under it. It renders its own label,
description and error message, as a [TextField](text-field.md) does. It
is also known as a dropdown.

<Import of="select">

```tsx
import { Select } from "@lynstack/gom-react/select";
```

</Import>

<Views>

<Guide>

<Example name="select/with-description">

```tsx
"use client";

import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";
import type { SelectOption } from "@lynstack/gom-react/select";
import { useState } from "react";

/** A language that a voice reads in. */
type Language =
  | "de"
  | "en"
  | "es"
  | "fr"
  | "it"
  | "ja"
  | "ko"
  | "nl"
  | "pl"
  | "pt"
  | "vi"
  | "zh";

/** The languages, in the order of their names: more than the list shows at once, so it scrolls. */
const LANGUAGES: readonly SelectOption<Language>[] = [
  { label: "Deutsch", value: "de" },
  { label: "English", value: "en" },
  { label: "Español", value: "es" },
  { label: "Français", value: "fr" },
  { label: "Italiano", value: "it" },
  { label: "Nederlands", value: "nl" },
  { label: "Polski", value: "pl" },
  { label: "Português", value: "pt" },
  { label: "Tiếng Việt", value: "vi" },
  { label: "中文", value: "zh" },
  { label: "日本語", value: "ja" },
  { label: "한국어", value: "ko" },
];

/** A select with its label and its description: your app keeps the selected value, and sets it when the user selects another. */
function SelectWithDescription(): ReactNode {
  const [language, setLanguage] = useState<Language>("en");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Select
        description="The voice reads in this language."
        label="Language"
        onValueChange={setLanguage}
        options={LANGUAGES}
        value={language}
      />
    </div>
  );
}

export { SelectWithDescription };
```

</Example>

## Anatomy

A select has fifteen parts, and you write none of them: you pass the
text and the options, and `Select` renders each part. The select below
is rendered open and inline: a real list is positioned under its
trigger, and is in the DOM only while it is open.

<Anatomy of="select" example="select/groups">

| Part             | From                   | Element                  | Description                                                                                               |
| ---------------- | ---------------------- | ------------------------ | --------------------------------------------------------------------------------------------------------- |
| `root`           | `<Select>`             | `div`                    | The column. It is as wide as its container, and dims when the select is disabled or in the loading state. |
| `text`           |                        | `div`                    | The label and the description, 2 px apart, above the trigger.                                             |
| `label`          | `label`                | `label`                  | The accessible name of the select. A click on it moves focus to the trigger.                              |
| `helperText`     | `description`          | `span`                   | Help text, read before selecting. The trigger is described by it.                                         |
| `trigger`        |                        | `button role="combobox"` | The box of a text field, which opens the list. It receives focus and key presses.                         |
| `valueText`      | `value`, `placeholder` | `span`                   | The label of the selected option, on one line, or the placeholder while nothing is selected.              |
| `indicator`      |                        | `span`                   | The arrow at the end of the trigger. A spinner in the loading state.                                      |
| `positioner`     |                        | `div`                    | Places the list under the trigger, or above it when there is no room.                                     |
| `content`        |                        | `div role="listbox"`     | The list. It receives focus when it opens, and scrolls when it is taller than the space available.        |
| `itemGroup`      | `options`              | `div role="group"`       | Options under a heading.                                                                                  |
| `itemGroupLabel` |                        | `div`                    | The heading of a group, from its `label`. It is the group's accessible name.                              |
| `item`           | `options`              | `div role="option"`      | An option. A click on it selects it, and the list closes.                                                 |
| `itemText`       |                        | `span`                   | The label of an option.                                                                                   |
| `itemIndicator`  |                        | `span`                   | The check mark at the end of the selected option.                                                         |
| `errorText`      | `error`                | `span`                   | The error message, under the trigger. With one, the select is invalid.                                    |

```tsx
<Select
  label="…"
  description="…"
  placeholder="…"
  options={[
    { value: "…", label: "…" },
    {
      label: "…",
      options: [{ value: "…", label: "…" }],
    },
  ]}
  value={…}
  onValueChange={…}
  error="…"
/>
```

</Anatomy>

A native `<select>` is rendered beside these parts. It is visually
hidden and hidden from screen readers, and holds the value for a form
([In a form](#in-a-form)).

## Usage

```tsx
import { Select } from "@lynstack/gom-react/select";

<Select
  label="Language"
  placeholder="Choose a language"
  value={language}
  onValueChange={setLanguage}
  options={[
    { value: "en", label: "English" },
    { value: "es", label: "Español" },
    { value: "fr", label: "Français" },
    { value: "vi", label: "Tiếng Việt" },
    { value: "ja", label: "日本語" },
  ]}
  error={submitted && language === undefined ? "Choose a language." : undefined}
/>;
```

- The select is controlled: it shows `value`, and calls `onValueChange`
  with the `value` of the option the user selects. Pass `undefined` as
  `value` while nothing is selected yet: the trigger then shows the
  `placeholder`. It is not uncontrolled: there is no `defaultValue`.
- The options are data, `options`, in the order they are shown: each an
  option, or a group of options under a heading
  ([Groups](#groups-and-disabled-options)). `value` is typed as the union
  of their values, so `onValueChange` accepts your `useState` setter with
  no cast.
- The label of an option is a string: a letter that the user types moves
  to the option whose label starts with it, whatever its diacritics.
- A select always has a label, visible unless you
  [hide it](#hidden-label). Select ships no built-in text and adds no
  marker: no asterisk on a required select. Write it in the label.
- A placeholder says what to select ("Choose a language"), and is never
  the label: it disappears once the user selects an option.
- The user cannot clear the selection. If "none" is a valid choice, add
  an option for it.
- The select is as wide as its container, and as tall as a
  [TextField](text-field.md), so the two line up in one row. The list is
  as wide as the trigger, or wider when an option is longer, up to
  320 px.
- In a [Dialog](dialog.md) its list is in front of the dialog, and
  <kbd>Escape</kbd> closes the list first, then the dialog.
- `ref` and `id` go to the trigger, and `data-*` attributes to the root
  ([Props](#props)).

### When to use

- For one choice out of five to about fifteen options, in a form: a
  language, a voice, a unit.
- For fewer options where there is no room to show them all, such as a
  unit beside an amount.

### When not to use

- For two to four short options, use a
  [SegmentedControl](segmented-control.md). For a few options that the
  user should compare, or that each need a description, use a
  [RadioGroup](radio-group.md): the user sees every option, and selects
  with one click.
- For an option behind a button of a toolbar or a header, with no label
  and no error message, use the `MenuRadioGroup` of a
  [Menu](menu.md#choices). For actions, use a Menu.
- For several options that can each be checked, use a
  [CheckboxGroup](checkbox.md). A select has one value.
- For one setting that is on or off, use a [Switch](switch.md).
- For more than about fifteen options, such as every country or every
  time zone, use a [Combobox](combobox.md): the user finds an option by
  typing a part of its name.
- For the navigation of a site, use links in a `<nav>`.

### Do and don't

<Rules>

<Do example="select/with-description">

**Do** use a select where the options are too many to keep visible, and
keep its label visible.

</Do>

<Dont example="select/few-options">

**Don't** hide two or three short options in a select. Show them, in a
[SegmentedControl](segmented-control.md) or a
[RadioGroup](radio-group.md): the user sees each one, and selects with
one click.

</Dont>

</Rules>

## Examples

### Error message

A select is invalid while it has an `error`, as a TextField is: the
trigger has `aria-invalid="true"`, its border is in `destructive`, and
the message is shown under the trigger and read after the description.
An error that appears is not announced. When you validate a form on
submit, move focus to the first control that has an error. Here the
error shows until the user selects an option.

<Example name="select/invalid">

```tsx
"use client";

import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";
import { useState } from "react";

/** A language that a voice reads in. */
type Language = "en" | "es" | "fr" | "ja" | "vi";

/** A select with nothing selected yet, which is invalid while your app passes it an error: here, until the user selects an option. */
function SelectInvalid(): ReactNode {
  const [language, setLanguage] = useState<Language>();
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Select
        error={language === undefined ? "Choose a language." : undefined}
        label="Language"
        onValueChange={setLanguage}
        options={[
          { label: "English", value: "en" },
          { label: "Español", value: "es" },
          { label: "Français", value: "fr" },
          { label: "Tiếng Việt", value: "vi" },
          { label: "日本語", value: "ja" },
        ]}
        placeholder="Choose a language"
        value={language}
      />
    </div>
  );
}

export { SelectInvalid };
```

</Example>

### Groups and disabled options

An entry of `options` that has `options` of its own is a group: its
`label` is a heading above its options, and the group's accessible
name. Groups are one level deep. An option that is `disabled` cannot be
clicked, and the arrow keys skip it.

<Example name="select/groups">

```tsx
"use client";

import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";
import { useState } from "react";

/** A voice that reads. */
type Voice = "ava" | "lan" | "minh" | "sam" | "tam";

/** Options in two groups, each under the language its voices read in. The last Vietnamese voice is disabled. */
function SelectGroups(): ReactNode {
  const [voice, setVoice] = useState<Voice>("lan");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Select
        label="Voice"
        onValueChange={setVoice}
        options={[
          {
            label: "Tiếng Việt",
            options: [
              { label: "Lan", value: "lan" },
              { label: "Minh", value: "minh" },
              { disabled: true, label: "Tâm", value: "tam" },
            ],
          },
          {
            label: "English",
            options: [
              { label: "Ava", value: "ava" },
              { label: "Sam", value: "sam" },
            ],
          },
        ]}
        value={voice}
      />
    </div>
  );
}

export { SelectGroups };
```

</Example>

### With icons

An option takes an `icon`, your own `<svg>`, before its label: a flag,
a dot in the color of a user. Give it a size of 16 px (`size-4`), and
`shrink-0`. It shows in the list, and in the trigger for the selected
option. Hide it from screen readers (`aria-hidden`): the label names
the option.

<Example name="select/with-icons">

```tsx
"use client";

import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";
import { useState } from "react";

/** A person who speaks in a recording. */
type Speaker = "ava" | "lan" | "minh" | "sam" | "tam";

/** A dot in the color that tells one speaker from another, 16 px. The label of its option names it. */
function dot(color: string): ReactNode {
  return (
    <svg aria-hidden="true" className="size-4 shrink-0" viewBox="0 0 16 16">
      <circle className={color} cx="8" cy="8" fill="currentColor" r="5" />
    </svg>
  );
}

/** Options with an icon each: the dot of a speaker shows in the list, and in the trigger for the selected one. */
function SelectWithIcons(): ReactNode {
  const [speaker, setSpeaker] = useState<Speaker>("minh");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Select
        label="Speaker"
        onValueChange={setSpeaker}
        options={[
          { icon: dot("text-identity-1"), label: "Lan", value: "lan" },
          { icon: dot("text-identity-2"), label: "Minh", value: "minh" },
          { icon: dot("text-identity-3"), label: "Tâm", value: "tam" },
          { icon: dot("text-identity-4"), label: "Ava", value: "ava" },
          { icon: dot("text-identity-5"), label: "Sam", value: "sam" },
        ]}
        value={speaker}
      />
    </div>
  );
}

export { SelectWithIcons };
```

</Example>

### In a form

With a `name`, a natively submitted form submits the `value` of the
selected option under it. With `required`, the browser blocks the
submission while nothing is selected. Here a select and a
[TextField](text-field.md) share one row: the two have the same height,
and line up at the top and at the bottom. Give each its share of the row
with `className`.

<Example name="select/in-a-form">

```tsx
"use client";

import type { ReactNode, SyntheticEvent } from "react";
import { Button } from "@lynstack/gom-react/button";
import { Select } from "@lynstack/gom-react/select";
import type { SelectOption } from "@lynstack/gom-react/select";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** A language that a voice reads in. */
type Language = "en" | "es" | "fr" | "ja" | "vi";

/** The languages, in the order they are shown. */
const LANGUAGES: readonly SelectOption<Language>[] = [
  { label: "English", value: "en" },
  { label: "Español", value: "es" },
  { label: "Français", value: "fr" },
  { label: "Tiếng Việt", value: "vi" },
  { label: "日本語", value: "ja" },
];

/** The two buttons of the form: one submits it, the other resets it. */
function actions(): ReactNode {
  return (
    <div className="flex gap-2">
      <Button type="submit" variant="primary">
        Save
      </Button>
      <Button type="reset">Reset</Button>
    </div>
  );
}

/**
 * A text field and a select in one row of a natively submitted form: the
 * two have the same height. The form submits the selected value under
 * the select's `name`, and the browser blocks the submission while
 * nothing is selected. Your app keeps the value, so it clears it when
 * the form is reset.
 */
function SelectInAForm(): ReactNode {
  const [language, setLanguage] = useState<Language>();
  const [sent, setSent] = useState("Nothing sent yet.");

  function send(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setSent(`Sent: ${JSON.stringify(values)}`);
  }

  function reset(): void {
    setLanguage(undefined);
  }

  return (
    <form
      className="grid w-full max-w-md gap-4"
      onReset={reset}
      onSubmit={send}
    >
      <div className="flex min-w-0 items-end gap-2">
        <TextField
          className="min-w-0 flex-1"
          defaultValue="Sam’s voice"
          label="Voice name"
          name="name"
        />
        <Select
          className="w-44"
          label="Language (required)"
          name="language"
          onValueChange={setLanguage}
          options={LANGUAGES}
          placeholder="Choose"
          required
          value={language}
        />
      </div>
      {actions()}
      <output className="text-sm wrap-anywhere text-muted-foreground">
        {sent}
      </output>
    </form>
  );
}

export { SelectInAForm };
```

</Example>

In a form, a select behaves as follows:

| Attribute    | Behavior                                                                                                                                                                                                                       |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `name`       | The form submits the `value` of the selected option under it, and nothing while no option is selected. Without a name, the form submits nothing for the select.                                                                |
| `required`   | The browser blocks the submission while nothing is selected, and moves focus to the trigger. Its own message is anchored to the hidden native `<select>` ([Limitations](#limitations)). For your own message, pass an `error`. |
| `disabled`   | The form submits nothing for the select. In the loading state (`busy`) it still submits the value.                                                                                                                             |
| A form reset | The select is controlled, so reset your own state in the form's `onReset`. The select also calls `onValueChange` with the value it was first rendered with, if it had one, and never with "nothing selected".                  |

<kbd>Enter</kbd> on the trigger opens the list, and does not submit the
form.

### Loading state

A select that is `busy` is in the loading state: the trigger ignores a
click and the keyboard, keeps focus, and shows a spinner where its
arrow was. Use it while the options are being fetched, with a
placeholder that says so, and while a selection is being saved.
`disabled` is for a select with nothing to select yet.

<Example name="select/busy">

```tsx
"use client";

import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";

function select(): void {
  // Nothing can be selected while the voices load.
}

/** A select whose options are still being fetched: it is in the loading state, and its placeholder says what it waits for. */
function SelectBusy(): ReactNode {
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Select
        busy
        label="Voice"
        onValueChange={select}
        options={[]}
        placeholder="Loading voices…"
        value={undefined}
      />
    </div>
  );
}

export { SelectBusy };
```

</Example>

### A long list

A list is never taller than 288 px, or than the space the viewport
leaves it. Past that it scrolls, as in the select at the top of this
page: the option cut off at its edge shows that there are more. When
the list opens, the selected option is scrolled into view.

### Hidden label

`labelHidden` hides the label visually. It is still the accessible name
of the select, as for a [TextField](text-field.md#hidden-label). Hide it
only where visible text already names the select: a heading above it,
the header of its column. Pass that same text as `label`. The
placeholder never replaces the label: it disappears once the user
selects an option.

<Example name="select/label-hidden">

```tsx
"use client";

import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";
import { useState } from "react";

/** A language that a voice reads in. */
type Language = "en" | "es" | "fr" | "ja" | "vi";

/** A select whose label is hidden: the heading above it says "Language", so the label has that same text for screen readers. */
function SelectLabelHidden(): ReactNode {
  const [language, setLanguage] = useState<Language>("vi");
  return (
    <div className="grid w-full max-w-80 gap-3">
      <h3 className="text-lg/7 font-semibold">Language</h3>
      <Select
        label="Language"
        labelHidden
        onValueChange={setLanguage}
        options={[
          { label: "English", value: "en" },
          { label: "Español", value: "es" },
          { label: "Français", value: "fr" },
          { label: "Tiếng Việt", value: "vi" },
          { label: "日本語", value: "ja" },
        ]}
        value={language}
      />
    </div>
  );
}

export { SelectLabelHidden };
```

</Example>

## Props

<Props of="SelectProps">

| Prop            | Type                                                           | Default  | Description                                                                                                                                                                                                                                                                   |
| --------------- | -------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`         | `ReactNode`                                                    | Required | The label: the accessible name of the select, and the visible text above it. A click on it moves focus to the trigger, and does not open the list.                                                                                                                            |
| `labelHidden`   | `boolean`                                                      | `false`  | Hides the label visually. It is still the accessible name of the select. Use it only where visible text already names the select: a heading above it, the header of its column. Pass that same text as `label`.                                                               |
| `description`   | `ReactNode`                                                    | —        | Help text, shown under the label. A screen reader reads it after the name, through `aria-describedby`.                                                                                                                                                                        |
| `error`         | `ReactNode`                                                    | —        | The error message, shown under the trigger and read after the description. Any truthy value marks the select invalid (`aria-invalid="true"`); `undefined`, `null`, `false` and `""` do not. It is not announced when it appears: move focus to the trigger for it to be read. |
| `value`         | `Value \| undefined`                                           | Required | The `value` of the selected option, or `undefined` while nothing is selected yet. The select is controlled: it shows this value.                                                                                                                                              |
| `onValueChange` | `(value: Value) => void`                                       | Required | Called with the `value` of the option the user selects, so that your app updates `value`. It is not called while the select is `disabled` or in the loading state (`busy`).                                                                                                   |
| `options`       | `readonly (SelectOption<Value> \| SelectOptionGroup<Value>)[]` | Required | The options, in the order they are shown: each an option, or a group of options under a heading.                                                                                                                                                                              |
| `placeholder`   | `string`                                                       | —        | The text the trigger shows while nothing is selected: what to select, never the label. Without it the trigger is empty.                                                                                                                                                       |
| `name`          | `string`                                                       | —        | The name the selected value is submitted under in a form. Without one, a natively submitted form submits nothing for the select.                                                                                                                                              |
| `required`      | `boolean`                                                      | `false`  | The select needs a selection: screen readers announce it as required, and the browser blocks form submission while nothing is selected. Nothing visible marks it: write it in the label. To show your own message, pass an `error`.                                           |
| `size`          | `"compact" \| "md"`                                            | `"md"`   | The height of the trigger: 36 or 40 px. `compact`, 36 px, is for a toolbar or a row of filters, beside a Button of the same size. The list is the same at both. On touch screens (`pointer: coarse`) both are 44 px tall.                                                     |
| `busy`          | `boolean`                                                      | `false`  | The loading state: the options are being fetched, or the selection is being saved. The trigger ignores a click and the keyboard, is exposed as `aria-disabled`, and shows a spinner where its arrow was. It keeps focus, and a form still submits its value.                  |
| `disabled`      | `boolean`                                                      | `false`  | Disables the select, for one with nothing to select yet. The trigger cannot be clicked or focused, and a form submits nothing for it. For work in progress, use `busy`.                                                                                                       |
| `className`     | `string`                                                       | —        | Classes for layout only, on the root element: margin, width, grid placement.                                                                                                                                                                                                  |
| `id`            | `string`                                                       | —        | The `id` of the trigger. The ids of the label, of the description and of the error derive from it, with the suffixes `-label`, `-description` and `-error`. Generated with `useId` when omitted.                                                                              |
| `ref`           | `Ref<HTMLButtonElement>`                                       | —        | A ref to the trigger, a `<button>`. Use it to move focus to a select with an error.                                                                                                                                                                                           |
| `data-*`        | `boolean \| number \| string`                                  | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                                     |

</Props>

### Props of an option

<Props of="SelectOption">

| Prop       | Type        | Default  | Description                                                                                                                                                                                         |
| ---------- | ----------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`    | `Value`     | Required | What the select's `value` is while this option is selected, and what a form submits for it. Unique within the select.                                                                               |
| `label`    | `string`    | Required | The option's label, which is its accessible name. It is text: a letter that the user types moves to the option whose label starts with it.                                                          |
| `icon`     | `ReactNode` | —        | An icon before the label: your own `<svg>`, 16 px (`size-4`). It shows in the list, and in the trigger while the option is selected. It is decorative: hide it from screen readers (`aria-hidden`). |
| `disabled` | `boolean`   | `false`  | The option cannot be selected. It cannot be clicked, and the arrow keys skip it.                                                                                                                    |

</Props>

### Props of a group of options

<Props of="SelectOptionGroup">

| Prop      | Type                             | Default  | Description                                                              |
| --------- | -------------------------------- | -------- | ------------------------------------------------------------------------ |
| `label`   | `ReactNode`                      | Required | The heading, shown above the options. It is the group's accessible name. |
| `options` | `readonly SelectOption<Value>[]` | Required | The options of the group, in the order they are shown.                   |

</Props>

`SelectOption` and `SelectOptionGroup` are exported as types, for
options that you build outside the JSX.

Select does not accept what would be a second way to use it: `children`,
`defaultValue` and `open`. No hook and no part of Ark UI is exported.

`selectRecipe`, exported from the same entry, takes `size`,
`labelHidden` and `classNames`, and returns the class names of each part
of a select. The classes style each part from its own state, so the
recipe has no variant for it.

## Keyboard interactions

On the trigger, while the list is closed:

| Key                                           | Action                                                                                    |
| --------------------------------------------- | ----------------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>                                | Moves focus to the trigger, in page order, and on from it.                                |
| <kbd>Enter</kbd>, <kbd>Space</kbd>            | Opens the list, with focus on the selected option, or on the first one when none is.      |
| <kbd>Down arrow</kbd>                         | Opens the list, with focus on the selected option, or on the first one when none is.      |
| <kbd>Up arrow</kbd>                           | Opens the list, with focus on the selected option, or on the last one when none is.       |
| <kbd>Right arrow</kbd>, <kbd>Left arrow</kbd> | Selects the next option, or the previous one, without opening the list. Stops at the end. |
| <kbd>Home</kbd>, <kbd>End</kbd>               | Selects the first option, or the last, without opening the list.                          |
| A letter                                      | Selects the next option whose label starts with it, without opening the list.             |

In the list:

| Key                                | Action                                                                 |
| ---------------------------------- | ---------------------------------------------------------------------- |
| <kbd>Down arrow</kbd>              | Moves focus to the next option. Stops at the last one.                 |
| <kbd>Up arrow</kbd>                | Moves focus to the previous option. Stops at the first one.            |
| <kbd>Home</kbd>, <kbd>End</kbd>    | Moves focus to the first option, or the last.                          |
| A letter                           | Moves focus to the next option whose label starts with it.             |
| <kbd>Enter</kbd>, <kbd>Space</kbd> | Selects the option, closes the list, and returns focus to the trigger. |
| <kbd>Escape</kbd>                  | Closes the list without changing the selection, and returns focus.     |
| <kbd>Tab</kbd>                     | Does nothing: focus stays in the list until it closes.                 |

The keys skip a disabled option. Letters typed in quick succession match
a label that starts with all of them, and the same letter typed again
moves to the next match. The diacritics of a label do not count: `d`
finds "Đà Nẵng".

## Accessibility

Accessibility (a11y) of the select:

- **Pattern.** It follows the APG
  [Select-Only Combobox example](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/)
  of the Combobox pattern, with the roles of the
  [Listbox pattern](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/).
  Four behaviors differ from the example, as Ark UI has them: focus
  moves into the list when it opens, where the example keeps it on the
  combobox; <kbd>Tab</kbd> does not select and move on; while the list
  is closed, a letter, <kbd>Home</kbd>, <kbd>End</kbd> and the left and
  right arrows select without opening it; and <kbd>Page Up</kbd> and
  <kbd>Page Down</kbd> do nothing.
- **Roles and names.** The trigger is a `<button>` with
  `role="combobox"`, `aria-haspopup="listbox"`, `aria-expanded` and
  `aria-controls`. Its accessible name is the label alone
  (`aria-labelledby`); its content is the selected option or the
  placeholder. The list has `role="listbox"`, with the same name. An
  option has `role="option"` with `aria-selected`, and a group
  `role="group"`, named by its heading.
- **Description and error.** The trigger is described by the
  description, then by the error (`aria-describedby`), and has
  `aria-invalid="true"` while there is an error. An error that appears
  is not announced, as in a [TextField](text-field.md#accessibility):
  when you validate a form on submit, move focus to the first control
  that has an error, with its `ref`.
- **Required.** A `required` select has `aria-required="true"` on its
  trigger, and the native `required` on its hidden `<select>`.
- **Focus management.** Focus moves to the list when it opens, and the
  list tracks the active option with `aria-activedescendant`. The
  selected option is the active one; with none, the first is when a key
  opened the list, or the last with <kbd>Up arrow</kbd>, and no option
  is after a click. When the list closes, focus returns to the trigger.
- **Focus ring.** The [focus ring](../foundations/states.md#focus) shows
  on the trigger's border on keyboard focus (`:focus-visible`), as on a
  text field's, and in the list inside the edge of the active option. A
  list opened by a click has none until a key is pressed, nor has the
  option under the pointer.
- **Not color alone.** The selected option has a check mark, a shape,
  and an invalid select differs by its error message, which is text.
- **Loading state.** A `busy` select has `aria-disabled="true"` on its
  trigger, which keeps focus. The root has it too while the select is
  disabled or busy, which marks its dimmed text as inactive.
- **Target size.** On touch screens (`pointer: coarse`) the trigger is
  44 px tall, and each option at least 44 px.
- **Motion and forced colors.** With reduced motion the list appears
  and disappears with no animation. In forced-colors mode the trigger
  and the list are rendered by their borders, and the active option by
  an outline.

Automated tests cover the roles and the names, every key of the tables
above, typing a letter with Vietnamese labels, where focus goes on open
and on close, native form submission, `required` and form reset, the
focus ring, forced colors, and axe on every case. Not tested with a
screen reader.

[Forms](../guides/forms.md) covers validation, form data and form
libraries.
[Icons](../guides/icons.md) has the icon size for each component.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- **One value.** A select has no multiple selection. For several
  options, use a [CheckboxGroup](checkbox.md), or a
  [MultiCombobox](combobox.md#several-values) for a long list.
- **No search.** A typed letter moves to the option whose label starts
  with it. For a list to search in, use a [Combobox](combobox.md).
- **Controlled only.** There is no `defaultValue`, and no `open`: the
  list opens and closes itself.
- **No way back to "nothing selected".** There is no clear button, and
  a click on the selected option keeps it. Add an option for "none".
- **A typed letter is matched without diacritics.** `d` finds "Đà
  Nẵng". A letter typed with its own diacritic, from a keyboard layout
  that has a key for it, such as `đ`, finds nothing.
- **The label of an option is a string**, with an optional icon. An
  option has no description.
- **Groups are one level deep**, with no separator between them.
- **Every option is in the DOM while the list is open.** A list of
  thousands of options is not virtualized.
- **Two sizes**, 36 and 40 px, as a TextField. The list has one.
- **Not the native picker.** A phone shows the same list, not its own
  picker.
- **No `autoComplete` and no `readOnly`.**
- **The browser's message for `required`** is anchored to the hidden
  native `<select>`, at the top of the select: seen in Playwright's
  build of Chromium, and not seen in the others, whose message a
  screenshot does not show. In Playwright's build of Firefox, a click
  right after a blocked submission is lost: the keyboard still works.
  Not checked in Firefox itself, nor in Safari.
- **Right-to-left.** The library does not support right-to-left
  layouts yet.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): a select is one control,
with one value and one stop for Tab, so an app passes its values and its
text, and composes nothing. The options are data, `options`, so that
their values type `value` and `onValueChange`. The recipe is
`@lynstack/gom-core/select`, and the component
`@lynstack/gom-react/select`.

It is built on the Select of Ark UI, which positions the list, moves
through it with the keyboard, finds an option by a typed letter, and
closes it: a select is among what Ark UI is for
([TypeScript and React](../conventions.md#typescript-and-react)). Read
in the installed version, 5.40.3:

- The list is Ark UI's `content`, which has `role="listbox"` and
  receives focus. Ark UI's next major version moves the role, the focus
  and the scrolling to a part inside it, `list`, a change made by hand
  and not by its codemod: it stays inside this component, whose recipe
  then gains that part. The same version renders `indicator` and
  `itemIndicator` as a `<span>`, which this component does already,
  since each is in a button or beside text; and sets no `z-index`,
  which this component never took from it
  ([Overlay layer](../foundations/motion.md#the-layer-of-what-floats)).
- Ark UI's values are strings, in an array, and its callback takes a
  details object. The component gives it the one value in an array, and
  passes the app the value alone, typed as the options are.
- Ark UI has no loading state. The component gives it `readOnly`, with
  which the trigger ignores a click and the keyboard and still receives
  focus, and sets `aria-disabled="true"` on the trigger itself.
- Ark UI matches a typed letter against the start of each label as it
  is written. The component gives it each label with its diacritics
  removed (`select-collection.ts`), so that a letter finds a Vietnamese
  word.

The text of a select is that of a [TextField](text-field.md): the same
module wires the label, the description and the error to the control
(`field-words.tsx` of the React package, with `field-ids.ts`), in the
same classes (`field-parts.ts` of the core), and the trigger has the box
of a text field from there. So a select and a text field side by side
are rendered by the same lines. The list is rendered as a menu's: the
box of an overlay, and the classes of an item, which the two recipes
share (`float-parts.ts`).

In a form:

- Ark UI renders a native `<select>` in the root, visually hidden and
  hidden from screen readers (`HiddenSelect`), with an `<option>` for
  each option. It has the `name`, `required` and `disabled` of the
  select, and the selected value, so a natively submitted form submits
  the value under `name`. With nothing selected it has no selected
  `<option>`, and the form submits nothing for it.
- The label is a `<label>` of that hidden `<select>`, as Ark UI's own
  is, and the trigger is named by the label's id. So a click on the
  label moves focus to the trigger and does not open the list, as a
  click on the label of a native select does not.
- A `disabled` select is not submitted. A `busy` one is.
- A form that is reset selects the `<option>` that was selected when
  the select was first rendered, or the first one. Ark UI then calls
  back with the value the select was first rendered with, which the
  component passes to the app when there was one. Once the reset is
  over, the component puts the hidden `<select>` back in step with
  `value` (`select-hidden.tsx`), so that the form never submits another
  value than the one the select shows.
- With `required` and nothing selected, the browser blocks the
  submission and focuses the hidden `<select>`, which hands focus to the
  trigger. Seen in Playwright's builds: Chromium shows its message at
  the top of the select, where the hidden `<select>` is; in Firefox a
  click right after the blocked submission is lost, as on a plain page
  with a required `<select>` that hands its focus on.

### Parts

One column, in reading order, and a list that is an overlay. Each part
has the name that Ark UI gives it.

| Part             | Description                                                                                                               |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `root`           | The column, which also holds the hidden `<select>`                                                                        |
| `label`          | Always there, a `<label>`: a click on it moves focus to the trigger                                                       |
| `helperText`     | The description: help text, under the label. Optional, and always visible                                                 |
| `trigger`        | A `<button role="combobox">` with `aria-expanded`, `aria-controls`, `aria-invalid` and `aria-required`. It receives focus |
| `valueText`      | The label of the selected option, or the placeholder. One line, truncated with an ellipsis                                |
| `indicator`      | The arrow at the end of the trigger, rendered by the component: a spinner in the loading state                            |
| `positioner`     | Places the list, on the overlay layer                                                                                     |
| `content`        | The list: a `role="listbox"` that receives focus and names the active option (`aria-activedescendant`). It scrolls        |
| `itemGroup`      | Options under a heading: a `role="group"` named by it                                                                     |
| `itemGroupLabel` | The heading of a group                                                                                                    |
| `item`           | An option: a `role="option"` with `aria-selected`, its icon, its label and its check mark                                 |
| `itemText`       | The label of an option                                                                                                    |
| `itemIndicator`  | The check mark of the selected option, 16 px, rendered by the component in the color of the option's text                 |
| `errorText`      | The error message, under the trigger. Rendered only when the app passes one, and then the select is invalid               |

- `root`, `label`, `trigger`, `valueText`, `indicator`, `positioner`,
  `content`, `itemGroup`, `itemGroupLabel`, `item`, `itemText` and
  `itemIndicator` are parts of Ark UI's Select, read from the installed
  version. `helperText` and `errorText` are those of its Field. The text
  above the trigger is in `text`, our own name, as a
  [TextField](text-field.md#parts)'s is.
- Three parts of Ark UI's Select are not rendered: `control`, which
  holds the trigger with a clear button; `clearTrigger`, that button;
  and `list`, which the installed version needs only for a list with a
  search field in it.
- The hidden `<select>` is Ark UI's `HiddenSelect`, which has no part
  and takes no class: Ark UI hides it itself. Its `<option>`s have the
  labels without their diacritics, as Ark UI holds them.
- An icon has no part of its own: it is before the label in its option,
  and before the value in the trigger, a sibling of `valueText`. The
  app sizes it, as every icon
  ([Icons](../guides/icons.md#sizes)).
- The check mark is in the DOM only for the selected option, so that
  forced colors, which drops a fill, still shows it.
- A hidden label leaves no gap, as in a
  [TextField](text-field.md#parts).
- The list is rendered at the end of `<body>`, in front of everything
  else, and is in the DOM only while it is open. Opened from a
  [Dialog](dialog.md) or a [Sheet](sheet.md), it is in front of it.
- `ref` and `id` go to the trigger, and `data-*` to the root.

### Size

The values are those of `md`, the default. With `compact` the trigger is
36 px tall, with 5 px of padding above and below and a corner of 10 px, and
the rest is the same. The trigger is the box of a [TextField](text-field.md#size), and the list a
[Menu](menu.md#size)'s.

| What                                    | Value                                                                                            |
| --------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Trigger                                 | 40 px tall, with a 1 px border and a corner of 12 px                                             |
| Value and placeholder                   | 14 px on a 24 px line, at weight 400, on one line                                                |
| Padding of the trigger                  | 12 px at each side, 7 px above and below                                                         |
| Arrow, and the spinner that replaces it | 16 px, at the end of the trigger, 8 px from the value                                            |
| Icon of the selected option             | 16 px, before the value, 8 px from it                                                            |
| Label, description and error            | Those of a [TextField](text-field.md#size): 2 px between the first two, 6 px from the trigger    |
| List                                    | At least as wide as the trigger, with a 1 px border and 4 px of padding                          |
| Position                                | 4 px under the trigger, its start edge aligned with the trigger's                                |
| Corner                                  | 14 px on the list, and 10 px on an option: the list's corner minus the padding between them      |
| Option                                  | At least 32 px tall, 8 px at each side, with 8 px between its icon, its label and its check mark |
| Text of an option                       | 14 px on a 20 px line, at weight 500                                                             |
| Heading of a group                      | 12 px on an 18 px line, at weight 500, 8 px at each side, 6 px above it and 4 px under it        |
| Check mark                              | 16 px, at the end of its option                                                                  |

- The select is as wide as its container. An app places it with
  `className`, which [adds only layout](../conventions.md#classes). The
  root has `min-width: 0`: its value is one line that is truncated,
  which would otherwise make it as wide as that line in a grid or in a
  row.
- On touch screens (`pointer: coarse`) the trigger is 44 px tall and
  its text 16 px on a 28 px line, as a text field's is, and an option
  is at least 44 px tall.
- **The trigger's height comes from its line and its padding**, as a
  text field's does, and takes no height. The value is truncated to one
  line in a box as tall as its line, 24 px, in which the ink of "ẤỄỖỰ"
  is whole at 14 px ([Vietnamese](../foundations/language.md#vietnamese)).
  The value keeps the height of one line while it is empty
  (`min-height: 1lh`). The contract test measures it.
- A value too long for the trigger ends in an ellipsis: the list shows
  it whole. A label, a description or an error too long for its line
  wraps, and none is truncated.
- The list is as wide as the trigger, and wider when an option needs
  it, up to 320 px. It is never wider than the viewport minus 8 px at
  each side. An option whose label is longer than that wraps, and its
  check mark stays at its end.
- The list is never taller than 288 px, or than the space the viewport
  leaves it: then it scrolls. At 288 px it shows eight options and most
  of a ninth, and on touch screens six and part of a seventh, so that
  the option cut off at the edge shows that there are more.
- Where the list does not fit under the trigger, it opens above it.
  Where it fits on neither side, it takes the side that cuts off less
  of it. Where it would pass the edge of the viewport, it moves in. It
  never covers the trigger.
- When it opens, the list is scrolled so that the selected option is
  visible, and it scrolls to the option that a key moves to.

### Colors

|                  | Trigger                                | Value              | Arrow              |
| ---------------- | -------------------------------------- | ------------------ | ------------------ |
| At rest          | `card`, with a border in `input`       | `foreground`       | `muted-foreground` |
| Nothing selected | `card`, with a border in `input`       | `muted-foreground` | `muted-foreground` |
| Invalid          | `card`, with a border in `destructive` | As at rest         | `muted-foreground` |

| What               | Value                                                         |
| ------------------ | ------------------------------------------------------------- |
| List               | `popover`, with `popover-foreground` and a border in `border` |
| Active option      | `accent`, with `accent-foreground`                            |
| Check mark         | The color of its option's text                                |
| Heading of a group | `muted-foreground`                                            |
| Description        | `muted-foreground`                                            |
| Error              | `destructive`                                                 |

The list is an overlay, so it has a shadow, a menu's
([Elevation](../foundations/elevation.md)). Each pair
is one that the themes are measured at already: the trigger's are a
text field's, and the list's a menu's. An icon is the app's own, and so
is its contrast.

### States

Of the [states](../foundations/states.md), those that apply. The
trigger's:

| State    | What the user sees                                                                  | Behavior                                                                                               |
| -------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| At rest  | The selected option, or the placeholder in `muted-foreground`, and the arrow        |                                                                                                        |
| Hovered  | The pointer cursor, and nothing else                                                | It is a field: it has no fill on hover, as a text field has none                                       |
| Focused  | The [focus ring](../foundations/states.md#focus) on the trigger's border, in `ring` | On keyboard focus only (`:focus-visible`): a click opens the list, which shows where focus is          |
| Open     | As at rest, with the list under it                                                  | `aria-expanded="true"`. Focus is in the list                                                           |
| Invalid  | The border in `destructive`, over 150 ms, and the error under the trigger           | `aria-invalid="true"`, and the error is read after the description                                     |
| Busy     | The whole select dimmed to half, and a spinner where the arrow was                  | `aria-disabled="true"`. It ignores a click and the keyboard, keeps focus, and is submitted with a form |
| Disabled | The whole select dimmed to half                                                     | The native `disabled`: it cannot be focused or clicked, and is not submitted with a form               |

An option's:

| State    | What the user sees                                                             | Behavior                                   |
| -------- | ------------------------------------------------------------------------------ | ------------------------------------------ |
| At rest  | Its label on the list                                                          |                                            |
| Active   | A fill in `accent`, and the focus ring inside its edge while the keys are used | Enter, Space or a click selects it         |
| Selected | A check mark at its end                                                        | `aria-selected="true"`                     |
| Disabled | Half as opaque                                                                 | It cannot be clicked, and the keys skip it |

- **One option is selected at a time**, or none while `value` is
  `undefined`. The user cannot return to none.
- **One option is active at a time**, whether the pointer is over it or
  a key moved to it. Under the pointer only the fill shows, as in a
  [Menu](menu.md#states).
- **When the list opens, the selected option is active**, with the ring
  when a key opened it, and with its fill alone after a click. With none selected, the first option is active when a key opened the
  list, or the last with the up arrow, and no option is after a click.
- **Moving through the list selects nothing.** The selection changes
  with Enter, Space or a click, and the list then closes.
- **It closes** on a selection, with Escape, with a click on the
  trigger, and with a click outside it. Focus then returns to the
  trigger; after a click on something focusable, it stays there. The
  trigger takes focus when it is clicked, also in Safari, which gives a
  clicked button none: a click that closes the list would otherwise
  leave focus nowhere.
- **The page behind stays usable** while the list is open: it scrolls,
  and the list stays next to its trigger.
- **A `value` that no option has** shows the placeholder, and warns in
  development.
- **A select with no options** is the app's to explain: `busy` while
  they are fetched, `disabled` when there are none, with a description
  that says why. Its list, opened, is empty.
- **A disabled option does not dim the select.** The hidden `<select>`
  has a disabled `<option>` for it, so the root dims by the trigger
  alone, and not by anything disabled in it, as a text field's does.
- There is no pressed state: a click opens the list. Loading
  placeholder, empty and error do not apply to the component: the app
  renders a [Skeleton](skeleton.md) in its place while the form itself
  loads.
- In forced colors the trigger and the list are rendered by their
  borders, the arrow and the check mark by their own lines, and the
  active option by an outline.

### Motion

| What                            | Value                                                                     |
| ------------------------------- | ------------------------------------------------------------------------- |
| The list enters, and exits      | 140 ms, with a scale from 0.97, from the edge of its trigger, as a menu's |
| The border of an invalid select | Changes over 150 ms                                                       |
| The spinner of a busy select    | 800 ms a turn, as any [Spinner](spinner.md)                               |

Nothing else moves: the arrow does not turn, and the fill of an option
changes at once, as a menu's does. With reduced motion the list appears
and disappears at once, the border changes at once, and the spinner
does not turn. The list leaves the DOM once its exit animation has
ended.

### Text

The label, the description, the placeholder and the error of the
select, the label of each option, and the heading of each group are
props. The component ships no built-in text and no marker:
[Usage](#usage) has the rules for a required select and for the
placeholder.

### Cases

An open list covers part of the page, so each
[case](../development.md#what-checks-a-components-styles) renders the
select closed, and the contract test opens it
(`apps/site/browser/select.test.ts`). Each is rendered in every theme
and both color schemes. The examples of this page have their text in
English, as the page has, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `select/with-description`, whose list
  scrolls, `select/invalid`, with nothing selected, `select/groups`,
  which has a disabled option, `select/with-icons`, `select/in-a-form`,
  a text field and a select in one row of a form that the contract test
  submits and resets, `select/busy`, `select/label-hidden`,
  `select/compact`, and `select/few-options`, what not to do;
- `select/none`, with a placeholder, and `select/chosen`, which keep
  their own selection, so that the contract test selects in them with a
  click and with each key: the options of `select/none` have Vietnamese
  labels, two of which start with Đ, which the letter `d` finds;
- `select/empty`, with nothing selected and no placeholder, whose
  trigger is as tall as any;
- `select/disabled`;
- `select/label-hidden-described`, with a hidden label, a description
  and an error;
- `select/stacked-accents`, with Ấ, Ễ, ỗ and ự in the label, the
  description, the value, the placeholder, the options, a heading and
  the error;
- `select/long-label`, in a narrow column, where the label, the
  description and the error wrap, the value is truncated with an
  ellipsis, and an option wraps in the list;
- `select/at-the-bottom`, at the bottom of a page as tall as the
  viewport, whose list opens above the trigger;
- `select/in-a-dialog`, in a [Dialog](dialog.md): the list is in front
  of it, Escape closes the list alone, and focus returns to the
  trigger;
- `select/form-reset`, two selects in a form that is reset with no
  `onReset`: one first rendered with a value, and one with none.

Focused, open and the active option are not cases: the contract test
puts a select in each.

</Spec>

</Views>
