# RadioGroup

A radio group lets the user select one option out of a few that are all
visible: who can listen, which device to send to. It renders its own
label, description and error message, as a [TextField](text-field.md)
does.

<Import of="radio-group">

```tsx
import { RadioGroup } from "@lynstack/gom-react/radio-group";
```

</Import>

<Views>

<Guide>

<Example name="radio-group/with-description">

```tsx
"use client";

import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";
import { useState } from "react";

/** Who can listen to a recording. */
type Audience = "everyone" | "link" | "me";

/** A radio group with a label and a description. It is controlled: state holds the selected value, and `onValueChange` updates it. */
function RadioGroupWithDescription(): ReactNode {
  const [audience, setAudience] = useState<Audience>("me");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <RadioGroup
        description="You can change this at any time."
        label="Who can listen"
        onValueChange={setAudience}
        options={[
          { label: "Only me", value: "me" },
          {
            description: "Anyone who has the link listens, with no account.",
            label: "People with the link",
            value: "link",
          },
          { label: "Everyone", value: "everyone" },
        ]}
        value={audience}
      />
    </div>
  );
}

export { RadioGroupWithDescription };
```

</Example>

## Anatomy

A radio group has thirteen parts, and you write none of them: you pass
the text and the options, and `RadioGroup` renders each part. The input
of an option is visually hidden, and the error is in the DOM only while
the group is invalid.

<Anatomy of="radio-group" example="radio-group/with-description">

| Part              | From           | Element                      | Description                                                                         |
| ----------------- | -------------- | ---------------------------- | ----------------------------------------------------------------------------------- |
| `root`            | `<RadioGroup>` | `fieldset role="radiogroup"` | The group. Its label names it, and its description and its error describe it.       |
| `text`            |                | `div`                        | The label and the description, above the options.                                   |
| `label`           | `label`        | `span`                       | The label of the group. It is the group's accessible name.                          |
| `helperText`      | `description`  | `span`                       | Help text below the label.                                                          |
| `list`            |                | `div`                        | The column of options, or the row.                                                  |
| `item`            | `options`      | `label`                      | An option. A click anywhere on it selects it.                                       |
| `itemHiddenInput` |                | `input type="radio"`         | The native radio button. It receives focus and key presses, and is visually hidden. |
| `itemControl`     |                | `span`                       | The circle rendered for the input. It shows the focus ring.                         |
| `indicator`       |                | `span`                       | The dot in the circle of the selected option.                                       |
| `itemContent`     |                | `span`                       | The text of an option: its label, and its description below it.                     |
| `itemText`        |                | `span`                       | The label of an option, which is the accessible name of its input.                  |
| `itemDescription` |                | `span`                       | The description of an option, which describes its input.                            |
| `errorText`       | `error`        | `span`                       | The error message, below the options. With one, the group is invalid.               |

```tsx
<RadioGroup
  label="…"
  description="…"
  options={[…]}
  value={…}
  onValueChange={…}
  error="…"
/>
```

</Anatomy>

## Usage

```tsx
"use client";

import { RadioGroup } from "@lynstack/gom-react/radio-group";
import { useState } from "react";

type Audience = "me" | "link" | "everyone";

function AudiencePicker() {
  const [audience, setAudience] = useState<Audience>("me");
  return (
    <RadioGroup
      label="Who can listen"
      value={audience}
      onValueChange={setAudience}
      options={[
        { value: "me", label: "Only me" },
        { value: "link", label: "People with the link" },
        { value: "everyone", label: "Everyone" },
      ]}
    />
  );
}
```

- The group is controlled: it shows `value`, and calls `onValueChange`
  with the `value` of the option the user selects. Pass `undefined` as
  `value` while nothing is selected yet. It is not uncontrolled: there
  is no `defaultValue`.
- The options are data, `options`, in the order they are shown. `value`
  is typed as the union of their values, so `onValueChange` accepts
  your `useState` setter with no cast.
- A group always has a label, visible unless you
  [hide it](#hidden-label).
- `variant` sets the look: `list`, a circle with the text of each
  option, or `card`, where each option is a bordered box that is
  clickable as a whole. Both take the same props and behave the same.
- Every string is a prop: the component ships no built-in text and adds
  no asterisk to a required group.
- `ref` and `id` go to the radio button that Tab reaches, and `data-*`
  attributes to the root ([Props](#props)).

### When to use

- For two to about seven options that the user should compare, of which
  exactly one is selected.
- With `variant="card"`, where the choice is the main thing on the
  screen and each option has a description.

### When not to use

- For several options that can each be checked independently, use
  [CheckboxGroup](checkbox.md).
- For one setting that is on or off, use [Switch](switch.md).
- For a few short options in one row, each applied immediately, or
  among the buttons of a toolbar, use
  [SegmentedControl](segmented-control.md).
- For more than about seven options in a form, or where there is no
  room to show them, use a [Select](select.md).
- For an option behind a button of a toolbar or a header, use the
  `MenuRadioGroup` of a [Menu](menu.md).
- For a card that opens a page or starts a task, use a button or a
  link.
- For switching between views of one thing, use [Tabs](tabs.md).

### Do and don't

<Rules>

<Do example="radio-group/with-description">

**Do** use a radio group for a few options that the user should see
together, and add a description to an option that needs explaining.

</Do>

<Dont example="radio-group/yes-or-no">

**Don't** use a radio group for a setting that is on or off. Use a
[Switch](switch.md), which takes one click.

</Dont>

</Rules>

## Examples

### Cards

With `variant="card"` each option is a box as wide as the group, which
is clickable anywhere. Use it where the choice is the main thing on the
screen, and each option has a description.

<Example name="radio-group/cards">

```tsx
"use client";

import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";
import { useState } from "react";

/** A device that can take a file. */
type Device = "laptop" | "phone" | "tablet";

/** Options as cards: each is a box that is clickable as a whole. The last one is disabled. */
function RadioGroupCards(): ReactNode {
  const [device, setDevice] = useState<Device>("phone");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <RadioGroup
        label="Send to"
        onValueChange={setDevice}
        options={[
          {
            description: "Has this page open",
            label: "Lan's phone",
            value: "phone",
          },
          {
            description: "Last opened yesterday",
            label: "Laptop at home",
            value: "laptop",
          },
          {
            description: "Has never taken a file",
            disabled: true,
            label: "Tablet",
            value: "tablet",
          },
        ]}
        value={device}
        variant="card"
      />
    </div>
  );
}

export { RadioGroupCards };
```

</Example>

### Error message

A group is invalid while you pass it an `error`, as a
[TextField](text-field.md) is. For a group that needs a selection,
start with `value` as `undefined`, and pass the error once the form is
submitted without one. In this example it shows until the user selects
an option.

<Example name="radio-group/invalid">

```tsx
"use client";

import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";
import { useState } from "react";

/** Who can listen to a recording. */
type Audience = "everyone" | "link" | "me";

/** A group with nothing selected yet, which is invalid while it has an `error`: here, until the user selects an option. */
function RadioGroupInvalid(): ReactNode {
  const [audience, setAudience] = useState<Audience>();
  return (
    <div className="grid w-full max-w-80 gap-4">
      <RadioGroup
        error={audience === undefined ? "Choose who can listen." : undefined}
        label="Who can listen"
        onValueChange={setAudience}
        options={[
          { label: "Only me", value: "me" },
          { label: "People with the link", value: "link" },
          { label: "Everyone", value: "everyone" },
        ]}
        value={audience}
      />
    </div>
  );
}

export { RadioGroupInvalid };
```

</Example>

### Horizontal

With `orientation="horizontal"` the options are in a row, for a few
short ones. A row too long for its container wraps: a list wraps to the
next line, and cards stack.

<Example name="radio-group/horizontal">

```tsx
"use client";

import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";
import { useState } from "react";

/** Whose voice a recording is. */
type Owner = "mine" | "theirs";

/** Options in a row, as a list and as cards: for a few short options. */
function RadioGroupHorizontal(): ReactNode {
  const [owner, setOwner] = useState<Owner>("mine");
  const [speaker, setSpeaker] = useState<Owner>("mine");
  return (
    <div className="grid w-full max-w-md gap-6">
      <RadioGroup
        label="Whose voice is this"
        onValueChange={setOwner}
        options={[
          { label: "Mine", value: "mine" },
          { label: "Someone else's", value: "theirs" },
        ]}
        orientation="horizontal"
        value={owner}
      />
      <RadioGroup
        label="Who speaks in it"
        onValueChange={setSpeaker}
        options={[
          { description: "I recorded myself.", label: "Me", value: "mine" },
          {
            description: "They agreed to it.",
            label: "Someone else",
            value: "theirs",
          },
        ]}
        orientation="horizontal"
        value={speaker}
        variant="card"
      />
    </div>
  );
}

export { RadioGroupHorizontal };
```

</Example>

### Hidden label

With `labelHidden` the label is visually hidden and still names the
group for screen readers, as for a
[TextField](text-field.md#hidden-label). Hide it only where visible
text already names the group, such as the title of the dialog that
contains it. Pass that same text as `label`.

<Example name="radio-group/label-hidden">

```tsx
"use client";

import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";
import { useState } from "react";

/** A device that can take a file. */
type Device = "laptop" | "phone";

/** A group with a hidden label: the heading above it says "Send to", so `label` repeats that text for screen readers. */
function RadioGroupLabelHidden(): ReactNode {
  const [device, setDevice] = useState<Device>("phone");
  return (
    <div className="grid w-full max-w-80 gap-3">
      <h3 className="text-lg/7 font-semibold">Send to</h3>
      <RadioGroup
        label="Send to"
        labelHidden
        onValueChange={setDevice}
        options={[
          { label: "Lan's phone", value: "phone" },
          { label: "Laptop at home", value: "laptop" },
        ]}
        value={device}
        variant="card"
      />
    </div>
  );
}

export { RadioGroupLabelHidden };
```

</Example>

### In a form

`required` is for a form that the browser submits: the browser blocks
submission while no option is selected, and shows its own validation
message at the first option, in the browser's language. Screen readers
announce the group as required. Nothing visible marks it: the component
adds no asterisk, so write one in the label if your app uses them. To
validate the form yourself and show your own messages, pass an `error`
and put `noValidate` on the form.

<Example name="radio-group/required">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { RadioGroup } from "@lynstack/gom-react/radio-group";
import type { ReactNode } from "react";
import { useState } from "react";

/** Who can listen to a recording. */
type Audience = "everyone" | "link" | "me";

/** A natively submitted form with a required group that starts with nothing selected: the browser blocks submission until the user selects an option. */
function RadioGroupRequired(): ReactNode {
  const [audience, setAudience] = useState<Audience>();
  return (
    <form action="#props" className="grid w-full max-w-80 gap-4">
      <RadioGroup
        label="Who can listen"
        name="audience"
        onValueChange={setAudience}
        options={[
          { label: "Only me", value: "me" },
          { label: "People with the link", value: "link" },
          { label: "Everyone", value: "everyone" },
        ]}
        required
        value={audience}
      />
      <Button className="justify-self-start" type="submit" variant="primary">
        Share the recording
      </Button>
    </form>
  );
}

export { RadioGroupRequired };
```

</Example>

How a radio group takes part in a form is the browser's native
behavior:

| Prop or event | Behavior                                                                                                 |
| ------------- | -------------------------------------------------------------------------------------------------------- |
| `name`        | The form submits the `value` of the selected option under it, and nothing while none is selected.        |
| No `name`     | The group uses a generated name, which a form would submit too: pass a `name` in a form.                 |
| `required`    | The browser blocks submission while no option is selected.                                               |
| `disabled`    | The form submits nothing for a disabled group, or for a disabled option.                                 |
| Form reset    | Does not call `onValueChange`. The group is controlled, so reset your own state in the form's `onReset`. |

## Props

<Props of="RadioGroupProps">

| Prop            | Type                            | Default      | Description                                                                                                                                                                                                                                                                |
| --------------- | ------------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`         | `ReactNode`                     | Required     | The label of the group, shown above the options. It is the group's accessible name.                                                                                                                                                                                        |
| `labelHidden`   | `boolean`                       | `false`      | Hides the label visually. It still names the group for screen readers. Use it only where visible text already names the group: a heading above it, or the title of its dialog. Pass that same text as `label`.                                                             |
| `description`   | `ReactNode`                     | —            | Help text, shown below the label. Screen readers read it after the name.                                                                                                                                                                                                   |
| `error`         | `ReactNode`                     | —            | The error message, shown below the options and read after the description. Any rendered value marks the group invalid (`aria-invalid`); `undefined`, `null`, `false` and `""` do not. It is not announced when it appears.                                                 |
| `value`         | `Value \| undefined`            | Required     | The `value` of the selected option, or `undefined` while nothing is selected yet. The group is controlled: it shows this value.                                                                                                                                            |
| `onValueChange` | `(value: Value) => void`        | Required     | Called with the `value` of the option the user selects, by a click or with the arrow keys, so that your app updates `value`.                                                                                                                                               |
| `options`       | `readonly RadioOption<Value>[]` | Required     | The options, in the order they are shown.                                                                                                                                                                                                                                  |
| `variant`       | `"list" \| "card"`              | `"list"`     | How an option looks: `list` is a circle with its text, `card` a bordered box that is clickable as a whole.                                                                                                                                                                 |
| `orientation`   | `"vertical" \| "horizontal"`    | `"vertical"` | How the options are laid out: in a column, or in a row that wraps when it does not fit.                                                                                                                                                                                    |
| `name`          | `string`                        | —            | The name the selected value is submitted under in a form. Without one, the group uses a generated name, which a natively submitted form would submit too: pass a name in a form.                                                                                           |
| `required`      | `boolean`                       | `false`      | The group needs a selection: the browser blocks form submission while no option is selected, and shows its own validation message at the first option. Screen readers announce the group as required; nothing visible marks it. To show your own message, pass an `error`. |
| `disabled`      | `boolean`                       | `false`      | Disables the whole group, for options that are not available yet. No option can be clicked or focused.                                                                                                                                                                     |
| `className`     | `string`                        | —            | Classes for layout only, on the root: margin, width, grid placement.                                                                                                                                                                                                       |
| `id`            | `string`                        | —            | The `id` of the radio button that Tab reaches: the selected one, or else the first that is not disabled. The ids of the group's text and of each option are derived from it. Generated with `useId` when omitted.                                                          |
| `ref`           | `Ref<HTMLInputElement>`         | —            | The radio button that Tab reaches: the selected one, or else the first that is not disabled. Use it to move focus to a group with an error.                                                                                                                                |
| `data-*`        | `boolean \| number \| string`   | —            | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                                  |

</Props>

### Props of RadioOption

One entry of the group's `options`.

<Props of="RadioOption">

| Prop          | Type        | Default  | Description                                                                                                         |
| ------------- | ----------- | -------- | ------------------------------------------------------------------------------------------------------------------- |
| `value`       | `Value`     | Required | What the group's `value` is while this option is selected, and what a form submits for it. Unique within the group. |
| `label`       | `ReactNode` | Required | The option's label, which is the accessible name of its radio button.                                               |
| `description` | `ReactNode` | —        | Help text, shown below the option's label. Screen readers read it after the name.                                   |
| `disabled`    | `boolean`   | `false`  | The option cannot be selected. It cannot be clicked, and the arrow keys skip it.                                    |

</Props>

`RadioGroup` accepts only these props.

- `ref` and `id` go to the radio button that <kbd>Tab</kbd> reaches:
  the selected one, or else the first that is not disabled. They move
  with the selection. To validate on submit, move focus to the group
  with either.
- `data-*` attributes, such as `data-testid`, go on the root, the
  `<fieldset>`. They never replace a part's own `data-part`.

`radioGroupRecipe`, exported beside the component, takes `variant`,
`orientation`, `labelHidden` and `classNames`. For every state, its
classes read the radio buttons themselves.

## Keyboard interactions

| Key                        | Action                                                                                                                                    |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>             | Moves focus to the selected option, or to the first option that is not disabled when none is selected. Pressed again, it leaves the group |
| <kbd>↓</kbd>, <kbd>→</kbd> | Moves focus to the next option and selects it. From the last option it wraps to the first                                                 |
| <kbd>↑</kbd>, <kbd>←</kbd> | Moves focus to the previous option and selects it. From the first option it wraps to the last                                             |
| <kbd>Space</kbd>           | Selects the focused option, when none is selected yet                                                                                     |

The group is one Tab stop. The arrow keys skip a disabled option.

## Accessibility

Accessibility (a11y) of the radio group:

- **Role and name.** The group is a `<fieldset>` with
  `role="radiogroup"`, named by its label (`aria-labelledby`) and
  described by its description and its error (`aria-describedby`). Each
  option is a native `<input type="radio">` inside its `<label>`. Its
  accessible name is the option's label alone.
- **Pattern.** It follows the
  [APG Radio Group pattern](https://www.w3.org/WAI/ARIA/apg/patterns/radio/).
  The keyboard behavior is the browser's own, for native radio buttons
  that share one `name`. The component adds one thing: in WebKit, which
  stops at each end, the arrow keys go round too.
- **Descriptions.** Each radio button is described by its own
  description, then by the description and the error of the group, so
  a screen reader user who lands on an option without reading the
  group still gets the error.
- **Required.** A `required` group has `aria-required="true"`, and
  each of its radio buttons has the native `required`.
- **Invalid.** A group with an `error` has `aria-invalid="true"`. An
  error is not announced when it appears. To validate on submit, move
  focus to the first invalid control, with its `ref` or its `id`.
- **Focus.** The [focus ring](../foundations/states.md#focus) shows on
  keyboard focus (`:focus-visible`): around the circle in a list, and
  around the whole card.
- **Not color alone.** The selected option differs by its dot, and a
  card also by its border and its tint.
- **Target size.** On touch screens (`pointer: coarse`) each option is
  at least 44 px tall, and the whole row is clickable.
- **Forced colors and reduced motion.** In forced-colors mode the
  circle and a card are shown by their borders, and the dot by its
  own. With `prefers-reduced-motion` the fill changes without a
  transition.

Automated tests cover the roles, names and descriptions, the keyboard
interactions, the focus ring, native form submission and validation,
forced colors, and axe on every state. Not tested with a screen reader.

[Forms](../guides/forms.md) covers validation, form data and form
libraries.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- Controlled only. There is no `defaultValue`.
- The component accepts only the props listed above, plus `data-*`.
  Other native attributes are not passed through: there is no
  `onChange`, `onBlur`, `onFocus`, `autoFocus`, `form` or `aria-*`
  prop. A form library that registers a native input (such as
  react-hook-form's `register`) does not fit: drive `value` from your
  form state.
- There is no loading state: `busy` is not a prop of a radio group.
- The user cannot clear the selection: a click on the selected option
  does nothing. To go back to no selection, set `value` to `undefined`.
- An option has a label and a description. It takes no icon or image
  before its text, and no control inside a card, such as a play
  button.
- The options are the `options` array. You cannot pass `<Radio>`
  elements as children.
- An error applies to the whole group, not to one option.
- There is one size.
- If the selected option is disabled, Tab goes to the first option
  that is not disabled in Chromium and Firefox. In WebKit, Tab skips
  the group (observed in Playwright's builds of the three engines).

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): a group is one control,
with one value and one Tab stop, so an app passes its values and text,
and composes nothing. The options are data, `options`, so that their
values type `value` and `onValueChange`. The recipe is
`@lynstack/gom-core/radio-group`, and the component
`@lynstack/gom-react/radio-group`.

The control is the browser's own: radio buttons with one name, which
the browser moves through with the arrow keys and submits with a form.
So the component uses no part of Ark UI
([TypeScript and React](../conventions.md#typescript-and-react)). The
RadioGroup of Ark UI is built on the same hidden radio buttons, and
adds an indicator that it positions with JavaScript after the first
paint.

The label, description and error of the group are those of a
[TextField](text-field.md): their classes are the field's
(`field-parts.ts` of the core), and so are their ids (`field-ids.ts` of
the React package). The column itself is the group's own,
`group-fieldset.tsx` of the React package: a field's label is a
`<label>` of one control, and a group is named by `aria-labelledby`,
because a `<label>` cannot name a `<fieldset>`. A
[SegmentedControl](segmented-control.md) uses the same column, and
reads the value of a radio button as a group does (`radio-value.ts`).

### Parts

One column, in reading order. Each part has the name that Ark UI gives
it.

| Part              | Description                                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `root`            | The group: a `<fieldset role="radiogroup">`, with `aria-labelledby`, `aria-describedby`, `aria-invalid` and, when it is required, `aria-required` |
| `label`           | The label of the group. Always rendered, a `<span>` that names the group                                                                          |
| `helperText`      | The description, below the label. Optional, and always visible                                                                                    |
| `list`            | The column, or the row, of options                                                                                                                |
| `item`            | An option, a `<label>`: its input, its circle and its text. A click anywhere on it selects it                                                     |
| `itemHiddenInput` | A native `<input type="radio">`, visually hidden. It receives focus and key presses                                                               |
| `itemControl`     | The circle: what is rendered for the input                                                                                                        |
| `indicator`       | The dot in the circle, while the option is selected                                                                                               |
| `itemContent`     | The text of an option: its label, and its description below it                                                                                    |
| `itemText`        | The label of an option, which names its input                                                                                                     |
| `itemDescription` | The description of an option, which describes its input                                                                                           |
| `errorText`       | The error, below the options. Rendered only when the app passes one, and then the group is invalid                                                |

- `root`, `label`, `item`, `itemText`, `itemControl` and `indicator`
  are the parts of Ark UI's RadioGroup, read from the installed version.
  `helperText` and `errorText` are those of its Field, and `list` that
  of its Tabs, for a part that its RadioGroup lacks. `itemHiddenInput`
  is the name of its component for the input, which has no part.
- Two names are the library's own, because Ark UI has no description of
  an option: `itemDescription`, and `itemContent`, which holds it with
  the label. The text above the options is in `text`, as in a
  [TextField](text-field.md#parts).
- `indicator` is in the circle of each option, as the mark of Ark UI's
  Checkbox is in its control. In Ark UI's RadioGroup it is one element
  of the group, which slides to the selected option: nothing slides
  here.
- The dot is displayed only while its option is selected, so that
  forced-colors mode, which drops a fill, still shows which option is
  selected.
- A hidden label leaves no gap, as in a
  [TextField](text-field.md#parts).
- Every input has the `name` of the group, or the name that the group
  generates, and is described by the description and the error of the
  group after the description of its own option.
- A radio group can be invalid and required: ARIA 1.2 gives the
  `radiogroup` role both states, which the `group` role lacks.

### Size

One size, with no `size` prop until an app needs another.

| Measure                                    | Value                                                                                                             |
| ------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Circle                                     | 16 px, with a 1 px border, level with the first line of the label                                                 |
| Dot                                        | 6 px, at the center of the circle                                                                                 |
| Gap between the circle and the text        | 10 px                                                                                                             |
| Label of an option                         | 14 px on a 20 px line, at weight 500                                                                              |
| Description of an option                   | 14 px on a 20 px line, at weight 400, 2 px below its label                                                        |
| Option in a list                           | Its text with 6 px above and below: 32 px with one line                                                           |
| Option as a card                           | Its text with 13 px above and below, 12 px at each side, a 1 px border and a corner of 14 px: 48 px with one line |
| Gap between two cards                      | 8 px                                                                                                              |
| Gap between two options of a list in a row | 20 px                                                                                                             |
| Label, description and error of the group  | Those of a [TextField](text-field.md#size), 6 px from the options                                                 |

- The group is as wide as its container. An app places it with
  `className`, which [adds only layout](../conventions.md#classes).
- A list is a column with no gap between its options: each is
  clickable over its whole row, as wide as the group.
- A card is as wide as the group. In a row, cards share it in columns
  of equal width, at least 144 px, and are all as tall as the tallest.
- A row too long for its container wraps: a list wraps to the next
  line, and cards stack, as they do at 320 px. Nothing scrolls.
- On touch screens (`pointer: coarse`) an option of a list is at least
  44 px tall: its text with 12 px above and below. A card is already
  taller than that.
- A label, a description or an error too long for its line wraps, and
  a word too long for a line breaks, of the group and of an option.
  None is truncated, and the circle keeps its size.

### Colors

|          | Circle                                 | Dot                  | Card                                         |
| -------- | -------------------------------------- | -------------------- | -------------------------------------------- |
| At rest  | `card`, with a border in `input`       |                      | `card`, with a border in `input`             |
| Hovered  | `accent`, with the same border         |                      | `accent`, and its circle stays `card`        |
| Selected | `primary`                              | `primary-foreground` | `primary` at 10%, with a border in `primary` |
| Invalid  | `card`, with a border in `destructive` |                      | As at rest                                   |

The label of an option is in `foreground`, its description in
`muted-foreground`, and the error in `destructive`.

The selected card adds two pairs to the list that the themes are
measured at: `foreground` and `muted-foreground` on `primary` at 10%,
over each surface. Measured in every theme and both color schemes with
the color math of the core, the lowest is 4.89:1, for
`muted-foreground` on the page background in `violet`, light.

### States

Of the [states](../foundations/states.md), those that apply:

| State    | What the user sees                                                                                | Behavior                                                                                       |
| -------- | ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| At rest  | An empty circle                                                                                   |                                                                                                |
| Hovered  | The circle's hover fill, or the card's, over 150 ms                                               | Anywhere on the option, only where a pointer hovers, and not on the selected one               |
| Focused  | The [focus ring](../foundations/states.md#focus) around the circle, or around the card            | On keyboard focus only (`:focus-visible`)                                                      |
| Selected | The circle filled, with its dot; a card also takes its border and its tint                        | The fill changes over 150 ms. Nothing moves                                                    |
| Invalid  | The border of each empty circle in `destructive`, and the error                                   | `aria-invalid="true"` on the group, which the error describes                                  |
| Disabled | The option dimmed to half, or each option and all the text of a group that is disabled as a whole | The native `disabled`, on the input or on the `<fieldset>`, which disables each input it holds |

- **One option is selected at a time**, or none while `value` is
  `undefined`. The user cannot go back to none.
- **Required shows nothing.** It changes what the browser does with a
  form, and what a screen reader announces. A group that is required
  and has no selection is not rendered as invalid: only an `error` does
  that.
- **A selected option that is disabled is not the Tab stop.** Tab
  reaches the first option that is not disabled, in Chromium and in
  Firefox; in WebKit it skips the group (seen in Playwright's builds of
  the three). `ref` and `id` go to that first option.
- **Selecting with the arrow keys moves focus too.**
- **The arrow keys wrap at both ends in every browser.** The browser
  moves the selection itself, and Chromium and Firefox wrap from the
  last option to the first and back. WebKit stops at an end, so the
  group handles the arrow key that would leave it there and selects
  the option at the other end.
- There is no pressed state: a click selects. Busy, loading (a
  skeleton), empty and failed do not apply.
- With reduced motion the fill changes with no transition.
- In forced-colors mode the circle is shown by its border and the dot
  by its own, and a card by its border.

### Text

The label, the description and the error of the group, and the label
and the description of each option. The component ships no built-in
text and no symbol: it adds no asterisk to a required group, and the
validation message that blocks a form is the browser's own.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `radio-group/with-description`,
  `radio-group/cards`, which has a disabled option,
  `radio-group/invalid`, with nothing selected,
  `radio-group/horizontal`, a list and cards in a row,
  `radio-group/label-hidden`, `radio-group/required`, whose form the
  contract test submits, and `radio-group/yes-or-no`;
- `radio-group/none` and `radio-group/chosen`, which keep their own
  value in state, so that the contract test selects in them by a click
  and with the arrow keys;
- `radio-group/cards-invalid`;
- `radio-group/disabled` and `radio-group/disabled-choice`, a list with
  one option that the arrow keys skip;
- `radio-group/in-a-form`, with a `name`, whose form the contract test
  reads;
- `radio-group/stacked-accents`, with Ấ, Ễ, ỗ and ự in the label, the
  description, the options and the error, as a list and as cards;
- `radio-group/long-label`, in a narrow column, where every word wraps,
  and a row of cards that stack;
- `radio-group/long-word`, where the label, the description and the
  error of the group each hold a word with no space, which breaks.

Hovered and focused are not cases: the contract test puts an option in
each (`apps/site/browser/radio-group.test.ts`).

</Spec>

</Views>
