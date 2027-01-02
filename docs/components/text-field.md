# TextField

A text field is a single-line text input with its label, an optional
description and an error message. Use it for a name, an email address or a
date. A number has its own component, [NumberField](number-field.md), and
so has a password, [PasswordField](password-field.md).

<Import of="text-field">

```tsx
import { TextField } from "@lynstack/gom-react/text-field";
```

</Import>

<Views>

<Guide>

<Example name="text-field/with-description">

```tsx
"use client";

import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** A controlled text field with a label, a description and a placeholder: the app keeps the value in state and updates it on each change. */
function TextFieldWithDescription(): ReactNode {
  const [name, setName] = useState("");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <TextField
        description="This name appears in your list of voices."
        label="Voice name"
        onValueChange={setName}
        placeholder="Sam's voice"
        value={name}
      />
    </div>
  );
}

export { TextFieldWithDescription };
```

</Example>

## Anatomy

A text field has eleven parts. You write none of them: you pass the text,
and `TextField` renders each part. With no icon, prefix, suffix or
actions, the input has no `control` around it, and is the box itself.

<Anatomy of="text-field" example="text-field/with-actions">

| Part         | From          | Element | Description                                                                      |
| ------------ | ------------- | ------- | -------------------------------------------------------------------------------- |
| `root`       | `<TextField>` | `div`   | The column. It is as wide as its container, and dims when the input is disabled. |
| `text`       |               | `div`   | The label and the description, 2 px apart, above the input.                      |
| `label`      | `label`       | `label` | The accessible name of the input. A click on it moves focus to the input.        |
| `helperText` | `description` | `span`  | Help text, read before typing. The input is described by it.                     |
| `control`    |               | `div`   | The box around the input and what stands beside it. It shows the focus.          |
| `icon`       | `icon`        | `span`  | A decorative icon, at the start.                                                 |
| `prefix`     | `prefix`      | `span`  | Text before the value. The input is described by it.                             |
| `input`      | `value`       | `input` | The native input. It receives focus and keyboard input.                          |
| `suffix`     | `suffix`      | `span`  | Text at the end. The input is described by it.                                   |
| `actions`    | `actions`     | `div`   | Your buttons, at the end.                                                        |
| `errorText`  | `error`       | `span`  | The error message, under the input. With one, the input is invalid.              |

```tsx
<TextField
  label="…"
  description="…"
  icon={…}
  prefix="…"
  suffix="…"
  actions={…}
  value={…}
  onValueChange={…}
  error="…"
/>
```

</Anatomy>

## Usage

```tsx
"use client";

import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

function EmailField() {
  const [email, setEmail] = useState("");
  const invalid = email !== "" && !email.includes("@");
  return (
    <TextField
      label="Email"
      description="We send the link to this address."
      type="email"
      value={email}
      onValueChange={setEmail}
      error={invalid ? "This email address isn't valid." : undefined}
    />
  );
}
```

- A text field is controlled or uncontrolled. Controlled: pass `value`
  and update it in `onValueChange`. Uncontrolled: leave `value` out, and
  the input keeps its own value, starting at `defaultValue`; a form
  reads it under its `name` ([In a form](#in-a-form)). Do not switch
  between the two while the field is mounted.
- A text field always has a label, visible unless you
  [hide it](#hidden-label). TextField ships no built-in text and adds no
  marker: no asterisk on a required field, and no "optional" on the
  others. Write it in the label.
- A placeholder is an example of a value ("Sam's voice"), never the
  label and never an instruction: it disappears once the user types.
- The field is as wide as its container, and as tall as a
  [Button](button.md) of the same size.
- TextField accepts every native `<input>` attribute, `ref`, `id` and
  `data-*` included. They go to the input.

### When to use

- For one line of free text: a name, an email address, a web address.
- For a date or a time, with the browser's native control
  ([Input types](#input-types)).
- For a code, a card number or a phone number, with
  `inputMode="numeric"`.

### When not to use

- For an amount, a weight or a count, use a
  [NumberField](number-field.md), which writes and reads the number in
  your language.
- To search or filter a list, use a [SearchField](search-field.md).
- For a password or another secret, use
  [PasswordField](password-field.md), which hides what is typed and has
  a button that shows it.
- For more than one line, such as a note or a message, use
  [Textarea](textarea.md).
- For one choice out of a few, use [RadioGroup](radio-group.md) or
  [SegmentedControl](segmented-control.md), and out of a longer list a
  [Select](select.md). For on or off, use
  [Switch](switch.md) or [Checkbox](checkbox.md).
- For a file, use [FileUpload](file-upload.md), or `FileUploadButton`
  where there is room for a button only. TextField has no `type="file"`.

### Do and don't

<Rules>

<Do example="text-field/with-description">

**Do** keep the label visible, and write an example of a value in the
placeholder.

</Do>

<Dont example="text-field/placeholder-as-label">

**Don't** use the placeholder as the label. Once the user types, nothing
visible says what the field is for.

</Dont>

</Rules>

## Examples

### Error message

A text field is invalid while it has an `error`: the input has
`aria-invalid="true"`, its border is in `destructive`, and the message
is shown under the input and read after the description. An error that
appears is not announced. When you validate a form on submit, move focus
to the first field that has an error.

<Example name="text-field/invalid">

```tsx
"use client";

import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** What this form accepts as an email address: a name, an at sign, and a domain with a dot. */
const ADDRESS = /^\S+@\S+\.\S+$/u;

/** A text field is invalid while it has an `error`, which is shown under the input and read after the description. */
function TextFieldInvalid(): ReactNode {
  const [email, setEmail] = useState("sam@example");
  const wrong = !ADDRESS.test(email);
  return (
    <div className="grid w-full max-w-80 gap-4">
      <TextField
        description="We send the link to this address."
        error={wrong ? "This email address isn't valid." : undefined}
        label="Email"
        onValueChange={setEmail}
        type="email"
        value={email}
      />
    </div>
  );
}

export { TextFieldInvalid };
```

</Example>

### Input types

`type` sets the kind of value, which picks the on-screen keyboard of a
phone and what the browser autofills: `text`, `email`, `search`, `tel`, `url`, `number`, `date` or `time`. Native attributes
such as `autoComplete` go to the input.

- `date` and `time` are typed segment by segment, and open the browser's
  native picker. The value is the one a form submits, whatever format
  the user's locale displays: `2026-12-28`, `09:30`.
- `number` is the browser's own number input. It writes no thousands
  separator, and hides what it cannot read: for a count or an amount, use
  a [NumberField](number-field.md). For a code or a card number, use
  `text` with `inputMode="numeric"`, which has no spin buttons to change
  the value by mistake.

### Icon, prefix and suffix

`icon`, `prefix` and `suffix` stand in the field, beside the text. None
of them is part of the value, and a click on them moves focus to the
input. A screen reader reads the prefix and the suffix after the label.
The icon is decorative.

<Example name="text-field/affixes">

```tsx
"use client";

import { MailIcon } from "@lynstack/gom-react/icons/mail";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** What may stand beside the text: an icon, a prefix and a suffix. None is part of the value. */
function TextFieldAffixes(): ReactNode {
  const [email, setEmail] = useState("");
  const [site, setSite] = useState("example.com/shop");
  const [shop, setShop] = useState("lam");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <TextField
        icon={<MailIcon />}
        label="Email"
        onValueChange={setEmail}
        placeholder="sam@example.com"
        type="email"
        value={email}
      />
      <TextField
        label="Website"
        onValueChange={setSite}
        prefix="https://"
        value={site}
      />
      <TextField
        label="Shop address"
        onValueChange={setShop}
        suffix=".example.com"
        value={shop}
      />
    </div>
  );
}

export { TextFieldAffixes };
```

</Example>

- Use a prefix or a suffix for what is always the same: `https://`, `@`,
  `kg`. Your app adds it to the value where it needs it.
- A user may paste a whole address after `https://`. Take the prefix out
  in `onValueChange`.

### Buttons in the field

`actions` takes one button, or two, that act on the value: copy it, make
another one, clear it. Use a ghost [IconButton](icon-button.md) or a
[CopyButton](copy-button.md) with `labelHidden`, of size `sm`, or of `xs`
in a `compact` field. <kbd>Tab</kbd> reaches them after the input. A
button that submits stands [beside the field](#beside-a-button) instead.

<Example name="text-field/with-actions">

```tsx
"use client";

import { CopyButton } from "@lynstack/gom-react/copy-button";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { ReactNode } from "react";
import { RefreshIcon } from "@lynstack/gom-react/icons/refresh";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

const CODES = ["SPRING-27", "LOTUS-27", "RIVER-27"] as const;

/** Two buttons that act on the value, in the field itself: one makes another code, and one copies it. */
function TextFieldWithActions(): ReactNode {
  const [made, setMade] = useState(0);
  const code = CODES[made % CODES.length] ?? "";
  const buttons = (
    <>
      <IconButton
        label="Make another code"
        onClick={() => {
          setMade(made + 1);
        }}
        size="sm"
      >
        <RefreshIcon />
      </IconButton>
      <CopyButton
        copiedLabel="Copied"
        failedLabel="Could not copy"
        label="Copy discount code"
        labelHidden
        size="sm"
        value={code}
      />
    </>
  );
  return (
    <div className="grid w-full max-w-80 gap-4">
      <TextField
        actions={buttons}
        label="Discount code"
        readOnly
        value={code}
      />
    </div>
  );
}

export { TextFieldWithActions };
```

</Example>

Pass `actions` from the start, even while there is no button to show:
`actions={hasText ? <IconButton … /> : undefined}`. The input then keeps
focus when the button comes.

### Beside a button

A text field and a button of size `md` have the same height, so they
line up in one row, aligned at the bottom. Give each field its share of
the row with `className`.

<Example name="text-field/beside-a-button">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** Two text fields and a button in one row, aligned at the bottom: a text field is as tall as a button of size `md`. */
function TextFieldBesideAButton(): ReactNode {
  const [written, setWritten] = useState("");
  const [spoken, setSpoken] = useState("");
  return (
    <div className="flex w-full max-w-96 items-end gap-2">
      <TextField
        className="min-w-0 flex-1"
        label="Written as"
        onValueChange={setWritten}
        placeholder="Huawei"
        value={written}
      />
      <TextField
        className="min-w-0 flex-1"
        label="Read as"
        onValueChange={setSpoken}
        placeholder="wah-way"
        value={spoken}
      />
      <Button>Add</Button>
    </div>
  );
}

export { TextFieldBesideAButton };
```

</Example>

### Compact

For a row of filters or a toolbar, `size="compact"` makes a text field
36 px tall, as a [Select](select.md), a [Combobox](combobox.md) and a
[Button](button.md) of that size are. Give every control of the row the
same size. On touch screens it is 44 px tall, as `md` is.

<Example name="text-field/compact">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { Select } from "@lynstack/gom-react/select";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** The plans a list can be filtered by. */
const PLANS = [
  { label: "Every plan", value: "every" },
  { label: "Free", value: "free" },
  { label: "Team", value: "team" },
] as const;

/** A row of filters over a list. Every control in it has the same size, `compact`. */
function TextFieldCompact(): ReactNode {
  const [city, setCity] = useState("");
  const [plan, setPlan] = useState<"every" | "free" | "team">("every");
  return (
    <div className="flex w-full max-w-md items-end gap-2">
      <TextField
        className="min-w-0 flex-1"
        label="City"
        onValueChange={setCity}
        placeholder="Hanoi"
        size="compact"
        value={city}
      />
      <Select
        className="min-w-0 flex-1"
        label="Plan"
        onValueChange={setPlan}
        options={PLANS}
        size="compact"
        value={plan}
      />
      <Button size="compact">Apply</Button>
    </div>
  );
}

export { TextFieldCompact };
```

</Example>

### Hidden label

`labelHidden` hides the label visually. It is still the `<label>` of the
input, and its accessible name. Hide it only where visible text already
names the field: a heading above it, the header of its column, the
button beside it. Pass that same text as `label`, so that a user of
voice control says what they see. The placeholder stays an example of a
value, and never replaces the label.

<Example name="text-field/label-hidden">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** A text field with a visually hidden label: the button beside it says "Search", so the label passes the same text to screen readers. */
function TextFieldLabelHidden(): ReactNode {
  const [query, setQuery] = useState("");
  return (
    <div className="flex w-full max-w-96 items-end gap-2">
      <TextField
        className="min-w-0 flex-1"
        label="Search"
        labelHidden
        onValueChange={setQuery}
        placeholder="Sam's voice"
        type="search"
        value={query}
      />
      <Button>Search</Button>
    </div>
  );
}

export { TextFieldLabelHidden };
```

</Example>

### In a form

A text field with a `name` and no `value` is uncontrolled, as a native
input is: read the whole form with `FormData` on submit, and keep no
state for it. `defaultValue` is its initial value, which a form reset
restores.

<Example name="text-field/in-a-form">

```tsx
"use client";

import type { ReactNode, SyntheticEvent } from "react";
import { Button } from "@lynstack/gom-react/button";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

/** An uncontrolled form: each field has a `name` and no `value`, and the app reads them all with `FormData` on submit. */
function TextFieldInAForm(): ReactNode {
  const [sent, setSent] = useState("Nothing sent yet.");

  function send(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setSent(`Sent: ${JSON.stringify(values)}`);
  }

  return (
    <form className="grid w-full max-w-80 gap-4" onSubmit={send}>
      <TextField defaultValue="Sam" label="Name" name="name" required />
      <TextField label="Email" name="email" type="email" />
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

export { TextFieldInAForm };
```

</Example>

In a form, a text field behaves as a native input does:

| Attribute                             | Behavior                                                                                                 |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `name`                                | The form submits the value under it. Without a name, the form submits nothing for the field.             |
| `required`, `minLength`, `pattern`, … | The browser blocks the submission and shows a message of its own. For your own message, pass an `error`. |
| `disabled`                            | The form submits nothing for the field. With `readOnly` it submits the value.                            |
| A form reset                          | An uncontrolled field returns to its `defaultValue`.                                                     |

A form reset does not reach a controlled field: reset your own state in
the form's `onReset`.

A form library that registers native inputs works with a text field as
it is. With react-hook-form, `register` returns the `name`, the `ref`
and the native `onChange` and `onBlur`, which TextField passes to its
input:

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { TextField } from "@lynstack/gom-react/text-field";
import { useForm } from "react-hook-form";

function SubscribeForm({
  onSubscribe,
}: {
  onSubscribe: (email: string) => void;
}) {
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<{ email: string }>();
  return (
    <form onSubmit={handleSubmit((values) => onSubscribe(values.email))}>
      <TextField
        label="Email"
        type="email"
        error={errors.email?.message}
        {...register("email", { required: "Enter your email." })}
      />
      <Button type="submit" variant="primary">
        Subscribe
      </Button>
    </form>
  );
}
```

The unit test passes TextField the props that `register` returns. It
does not run react-hook-form itself.

## Props

<Props of="TextFieldProps">

| Prop            | Type                                                                              | Default  | Description                                                                                                                                                                                                                                                                        |
| --------------- | --------------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`         | `ReactNode`                                                                       | Required | The label: the accessible name of the input, and the visible text above it. A click on it moves focus to the input.                                                                                                                                                                |
| `labelHidden`   | `boolean`                                                                         | `false`  | Hides the label visually. It is still the accessible name of the input. Use it only where visible text already names the field: a heading above it, the header of its column, the button beside it. Pass that same text as `label`.                                                |
| `description`   | `ReactNode`                                                                       | —        | Help text, shown under the label. A screen reader reads it after the label, through `aria-describedby`.                                                                                                                                                                            |
| `error`         | `ReactNode`                                                                       | —        | The error message, shown under the input and read after the description. Any truthy value sets `aria-invalid="true"`; `undefined`, `null`, `false` and `""` do not. It is not announced when it appears: move focus to the input for it to be read.                                |
| `icon`          | `Readonly<ReactElement>`                                                          | —        | An icon at the start of the input, 16 px whatever its own size. It is decorative: the label says what the field is for.                                                                                                                                                            |
| `prefix`        | `string`                                                                          | —        | Text that stands before what is typed and is not part of the value, such as `"https://"` or `"@"`. A screen reader reads it after the label, through `aria-describedby`. It is not the native `prefix` attribute.                                                                  |
| `suffix`        | `string`                                                                          | —        | Text that stands at the end of the input and is not part of the value, such as `"kg"` or `".example.com"`. A screen reader reads it after the label, through `aria-describedby`.                                                                                                   |
| `actions`       | `ReactNode`                                                                       | —        | Buttons at the end of the input, for what acts on its value: one, or two at most. Use a ghost IconButton or CopyButton, of size `sm`, or of `xs` in a `compact` field. Tab reaches them after the input.                                                                           |
| `value`         | `string`                                                                          | —        | The value of a controlled text field: the input shows this, and you update it in `onValueChange`. Without it the text field is uncontrolled: the input keeps its own value, which a form reads under the field's `name`. Do not switch between the two while the field is mounted. |
| `defaultValue`  | `string`                                                                          | —        | The initial value of an uncontrolled text field, which a form reset restores. Without it the field starts empty. Do not pass it together with `value`.                                                                                                                             |
| `onValueChange` | `(value: string) => void`                                                         | —        | Called with the new value after each change, after `onChange`. For a controlled text field, set `value` here.                                                                                                                                                                      |
| `onChange`      | `ComponentProps<"input">["onChange"]`                                             | —        | The native change event of the input, called before `onValueChange`. It is what a form library expects, such as `register` of react-hook-form.                                                                                                                                     |
| `type`          | `"text" \| "email" \| "search" \| "tel" \| "url" \| "number" \| "date" \| "time"` | `"text"` | The kind of value the input takes.                                                                                                                                                                                                                                                 |
| `size`          | `"compact" \| "md"`                                                               | `"md"`   | The height of the input: 36 or 40 px. `compact`, 36 px, is for a toolbar or a row of filters, beside a Button of the same size. On touch screens (`pointer: coarse`) both are 44 px tall.                                                                                          |
| `disabled`      | `boolean`                                                                         | `false`  | The native `disabled` attribute. The input cannot be focused or typed in, and a form submits nothing for it.                                                                                                                                                                       |
| `className`     | `string`                                                                          | —        | Classes for layout only, on the root element: margin, width, grid placement.                                                                                                                                                                                                       |
| `id`            | `string`                                                                          | —        | The id of the input. The label points at it, and the ids of the description and of the error derive from it, with the suffixes `-description` and `-error`, and those of `prefix` and `suffix`, with theirs. Without it, React generates one (`useId`).                            |
| `ref`           | `Ref<HTMLInputElement>`                                                           | —        | A ref to the `<input>`, to move focus to it or to read it.                                                                                                                                                                                                                         |

</Props>

TextField also accepts every other native `<input>` attribute, which
goes to the input: `name`, `placeholder`, `autoComplete`, `inputMode`,
`maxLength`, `min`, `max`, `step`, `required`, `readOnly`, `onBlur` and
`data-*`, such as a `data-testid`.

It does not accept what it sets itself: `aria-invalid`; the native
`size`, whose name is the height's; `aria-label`
and `aria-labelledby`, because its label names it; `children`; and the
RDFa attribute `prefix`, whose name is that of the text before the value.

`textFieldRecipe`, exported beside the component, takes `size`,
`labelHidden`, `affixed` and `classNames`, and returns the class names of each
part. `affixed` is for an input with something beside it, in a `control`. The
classes style the input from its own state (focused, invalid,
disabled), so a field looks right before any JavaScript runs. If you
need your own markup, put the classes of each part on your own elements.

## Keyboard interactions

| Key                        | Action                                                                                 |
| -------------------------- | -------------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>             | Moves focus to the input, in page order                                                |
| <kbd>Enter</kbd>           | Submits the form the field is in, as in any native input                               |
| <kbd>↑</kbd>, <kbd>↓</kbd> | In a `number`, step the value up and down. In a `date` or a `time`, change one segment |

The other keys of a `date` and of a `time`, and the key that opens their
picker, are the browser's own.

## Accessibility

Accessibility (a11y) of the text field:

- **Role and name.** It is a native `<input>` with a `<label>`. The APG
  has no pattern for a text input: the native element is the pattern.
  The accessible name is the label alone. A screen reader reads the
  prefix and the suffix after it, then the description, the error, and what your app names in
  `aria-describedby`.
- **Errors.** An input with an `error` has `aria-invalid="true"`. An
  error that appears is not announced: a live region would interrupt
  typing. It is read with the input when the input receives focus, so
  when you validate a form on submit, move focus to the first field that
  has an error, with its `ref` or its `id`.
- **Focus.** The [focus ring](../foundations/states.md#focus) shows on
  keyboard focus and on pointer focus: an input that accepts typing
  always shows its focus.
- **Not color alone.** An invalid field differs by its error message,
  which is text.
- **Hidden label.** A label hidden with `labelHidden` is still the
  `<label>` of the input, so a screen reader reads it as it reads a
  visible one.
- **Layout.** The label and the description are above the input, where
  the on-screen keyboard of a phone does not cover them.
- **Target size.** On touch screens (`pointer: coarse`) the input is
  44 px tall, and its text 16 px, below which iOS zooms the page in.
- **Forced colors and reduced motion.** In forced-colors mode the input
  renders with its border. With `prefers-reduced-motion` the border
  changes color at once.

Automated tests cover the role and name, the description and the error
wired to the input, the focus ring, typing with Vietnamese diacritics,
the form behavior and axe on every state. Not tested with a screen
reader.

[Forms](../guides/forms.md) covers validation, form data and form
libraries.
[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- `prefix` and `suffix` are text. An icon stands at the start only, and
  buttons at the end only.
- There is no built-in button that clears the field: put your own in
  `actions`.
- There are two sizes, 36 and 40 px. `size` is the library's: the native
  `size` attribute of an input is not accepted, so give it a width with
  `className`.
- TextField has no `aria-label` and no `aria-labelledby`: its types
  reject both. Pass `label`, with `labelHidden` to hide it visually.
- `type` takes the eight values above, and no `password`. There is no `file`, `color`,
  `range`, `datetime-local`, `month` or `week`.
- A `date` and a `time` use the browser's native picker, in the
  browser's language. There is no calendar component, no date range and
  no date with a time.
- There is no character counter and no input mask.
- An error is not announced when it appears: move focus to the field.
- `className` goes to the root element. The classes of the input come
  from the recipe.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): a text field is one control,
so an app passes its values and its text, and composes nothing. The
recipe is `@lynstack/gom-core/text-field`, and the component
`@lynstack/gom-react/text-field`.

The control is the native `<input>`, so the component uses no part of
Ark UI ([TypeScript and React](../conventions.md#typescript-and-react)).

What a text field shares with a [Textarea](textarea.md) and a
[PasswordField](password-field.md) is in one place:
the classes of the text and of the box (`field-parts.ts` of the core),
and the column that wires a label, a description and an error to a
control (`field-frame.tsx` of the React package).

### Parts

One column, in reading order.

| Part        | Description                                                                                              |
| ----------- | -------------------------------------------------------------------------------------------------------- |
| Label       | Always there, a `<label>` of the input: a click on it moves focus to the input                           |
| Description | Help text, under the label. Optional, and always visible: a touch screen has no tooltip                  |
| Input       | A native `<input>`. It receives focus and keyboard input                                                 |
| Box         | Only with an icon, a prefix, a suffix or actions: it holds them and the input, and shows the focus       |
| Error       | The error message, under the input. Rendered only when the app passes one, and then the field is invalid |

The label and the description are above the input, where the on-screen
keyboard of a phone does not cover them. The error is under it, so that
the input stays where it is when an error appears while the user types.

A hidden label stays a `<label>` of the input, 1 px by 1 px and out of
the column, so that it leaves no gap: the description, when there is
one, is at the top of the field, and the input is at the top when there
is none.

### Size

Two sizes, `md` and `compact`, each as tall as a [Button](button.md) of
that size, so that a text field and a button line up in one row. The
values are those of `md`, the default. With `compact` the input is 36 px
tall, with 5 px of padding above and below and a corner of 10 px, and the
rest is the same.

| What                                  | Value                                                |
| ------------------------------------- | ---------------------------------------------------- |
| Input                                 | 40 px tall, with a 1 px border and a corner of 12 px |
| Text and placeholder                  | 14 px on a 24 px line, at weight 400                 |
| Padding                               | 12 px at each side, 7 px above and below             |
| Label                                 | 14 px on a 20 px line, at weight 500                 |
| Description, error                    | 14 px on a 20 px line, at weight 400                 |
| Between the label and the description | 2 px                                                 |
| Between the text and the input        | 6 px, above it and under it                          |

- With something beside the input, the box has the border and the height,
  and the input fills what is left of it. An icon is 16 px and a prefix or
  a suffix has the size of the text, in `muted-foreground`. Buttons are
  32 px in `md` and 28 px in `compact`, 3 px from the border, and 44 px on
  touch screens.
- A prefix that ends in a mark, such as `https://` or `@`, touches the
  value. Any other stands 8 px before it.
- The field is as wide as its container. An app places it with
  `className`, which [adds only layout](../conventions.md#classes).
- On touch screens (`pointer: coarse`) the input is 44 px tall and its
  text 16 px on a 28 px line, below which iOS zooms the page in.
- A label, a description or an error too long for its line wraps, and a
  word too long for a line breaks. None is truncated. A value too long
  for the input scrolls in it as the user types, and ends in an ellipsis
  when the input loses focus.
- **A `number`, a `date` and a `time` are as tall as any other type**,
  filled or empty, with the same text. Measured in Playwright's builds
  of Chromium, WebKit and Firefox, in every theme: 40 px, and 44 px on
  touch screens. The contract test repeats the measure in the three. What
  the browser renders inside is its own: Chromium and Firefox render a
  button for the picker, and the spin buttons of a number only under a
  pointer in Chromium; WebKit renders the spin buttons always, no button
  for the picker, and in an empty `date` or `time` today's date or the
  hour, in a lighter shade of the text that no rule of a page sets
  (1.7:1 on `card` in `jade`, light). The label says what the field is
  for, whatever the browser hints. Safari on a phone was not checked.
- **The input's height comes from its line and its padding, never from
  a height.** Seen in Chrome 156: an input that is given a height clips
  the upper mark of a capital with Vietnamese diacritics (stacked tone
  marks: Ễ reads as Ê), whatever its line, because the mark is above the
  font's own ascent. With no height and a 24 px line, the ink of "ẤỄỖỰ",
  which rises 16.1 px above the baseline at 14 px, is whole. Chromium
  and WebKit clip the placeholder at a box of its own, which is only as
  tall as the font's own line: the placeholder is clipped at its sides
  alone (`overflow-x: clip` with `overflow-y: visible`), so the mark is
  whole and a long placeholder still ends in an ellipsis. Seen in
  Playwright's builds of Chromium, WebKit and Firefox.

### Colors

|         | Input                                  | Text         | Placeholder        |
| ------- | -------------------------------------- | ------------ | ------------------ |
| At rest | `card`, with a border in `input`       | `foreground` | `muted-foreground` |
| Invalid | `card`, with a border in `destructive` | `foreground` | `muted-foreground` |

The description is in `muted-foreground`, and the error in
`destructive`. Each pair is one that the themes are measured at already.
An invalid field differs by its error message, which is text, so color
is not the only signal.

### States

Of the [states](../foundations/states.md), those that apply:

| State    | What the user sees                                                                | Behavior                                                                                |
| -------- | --------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| At rest  | Empty with its placeholder, or filled                                             |                                                                                         |
| Hovered  | The text cursor, and nothing else                                                 | A text field is not clicked: it is typed in                                             |
| Focused  | The [focus ring](../foundations/states.md#focus) on the input's border, in `ring` | On keyboard and on pointer focus: an input that accepts typing always shows it          |
| Invalid  | The border in `destructive`, over 150 ms, and the error under the input           | `aria-invalid="true"`, and the error is read after the description                      |
| Disabled | The whole field dimmed to half                                                    | The native `disabled`: it cannot be focused or typed in. The column has `aria-disabled` |

- The focus ring is 2 px wide, 1 px over the border and 1 px outside it.
- A focused field that is invalid shows the ring, in `ring`, and keeps
  its error.
- Pressed, selected, busy, loading, empty and failed do not apply. A
  field never ignores typing: an app that saves what is typed says so
  beside it.
- With reduced motion the border changes at once.
- In forced colors the input renders with its border, and the error with
  its text.

### Text

The label, the description, the placeholder and the error are props. The
component ships no built-in text and no marker: [Usage](#usage) has the
rules for a required field and for the placeholder.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, as the page has, and every other case
in [Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `text-field/with-description`,
  `text-field/invalid`, with a description and an error,
  `text-field/beside-a-button`, two text fields
  and a button in one row, aligned at the bottom,
  `text-field/compact`, a row of filters 36 px tall,
  `text-field/label-hidden`, a text field with no visible label beside
  the button that names it, and `text-field/placeholder-as-label`, what
  not to do, `text-field/affixes`, with an icon, a prefix and a suffix,
  and `text-field/with-actions`, with two buttons;
- `text-field/affixed`, `text-field/affixed-invalid`,
  `text-field/affixed-disabled` and `text-field/affixed-compact`, each
  with all that may stand beside the text;
- `text-field/label-hidden-described`, with a hidden label, a
  description and an error;
- `text-field/empty`, with a placeholder, and `text-field/filled`, which
  are uncontrolled, so that the contract test types in them;
- `text-field/disabled`;
- `text-field/stacked-accents`, with Ấ, Ễ, ỗ and ự in the label, the
  description, the value, the placeholder and the error;
- `text-field/long-label`, in a narrow column, where the label, the
  description and the error wrap, and the value is too long for its
  input;
- `text-field/long-word`, in a narrow column, where the label, the
  description and the error each hold a word with no space, which
  breaks;
- `text-field/number`, `text-field/date` and `text-field/time`, each
  with a field that is filled and one that is empty;
- `text-field/in-a-form`, an example, whose fields are uncontrolled: the
  contract test submits the form and resets it.

Focused is not a case: the contract test puts a text field in it
(`apps/site/browser/text-field.test.ts`).

</Spec>

</Views>
