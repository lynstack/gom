# Forms

The form controls work in a plain HTML form, in a React form action, and
with a form library. This page shows each, what every control submits,
and how to show errors.

```tsx
"use client";

import type { SyntheticEvent } from "react";
import { Button } from "@lynstack/gom-react/button";
import { TextField } from "@lynstack/gom-react/text-field";
import { Textarea } from "@lynstack/gom-react/textarea";

export function ProfileForm() {
  function save(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    console.log(data.get("name"), data.get("bio"));
  }

  return (
    <form className="grid gap-4" onSubmit={save}>
      <TextField defaultValue="Sam" label="Name" name="name" required />
      <Textarea label="Bio" name="bio" />
      <div className="flex gap-2">
        <Button type="submit" variant="primary">
          Save
        </Button>
        <Button type="reset">Reset</Button>
      </div>
    </form>
  );
}
```

## Controlled and uncontrolled

[TextField](../components/text-field.md),
[PasswordField](../components/password-field.md) and
[Textarea](../components/textarea.md) work both ways. Keep to one for as
long as the field is on the page.

- **Uncontrolled**: pass `name`, and `defaultValue` if it starts filled.
  The browser holds the value, and you read it from `FormData` when the
  form is submitted. This is the example above.
- **Controlled**: pass `value` and set it in `onValueChange`, which is
  called with the string. Use it when something else on the page depends
  on the value as the user types.

```tsx
"use client";

import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

export function Handle() {
  const [handle, setHandle] = useState("");

  return (
    <TextField
      description={`Your page will be example.com/${handle || "…"}`}
      label="Handle"
      onValueChange={(value) => {
        setHandle(value.toLowerCase().replaceAll(" ", "-"));
      }}
      value={handle}
    />
  );
}
```

Both also take the native `onChange`, `onBlur` and `ref`, which is what
a form library asks for.

[NumberField](../components/number-field.md),
[SearchField](../components/search-field.md),
[Checkbox](../components/checkbox.md), `CheckboxGroup`,
[RadioGroup](../components/radio-group.md),
[Select](../components/select.md),
[Combobox](../components/combobox.md),
[SegmentedControl](../components/segmented-control.md),
[Switch](../components/switch.md) and
[Slider](../components/slider.md) are controlled only: you pass
`checked` or `value`, and set it in `onCheckedChange` or
`onValueChange`. They still submit with a native form, under `name`.

[FileUpload](../components/file-upload.md) keeps no value: it hands your
app the files, and submits nothing. Add them to the `FormData` that your
app sends.

## What each control submits

A control submits under its `name`, as the native element it is built
on does. A disabled control submits nothing.

| Control            | Submits under `name`                                                                                                       |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `TextField`        | Its text                                                                                                                   |
| `NumberField`      | Its number as a program writes it, `1500000` or `1.5`, in any language. An empty text while there is no valid number       |
| `PasswordField`    | Its text, shown or hidden                                                                                                  |
| `SearchField`      | Its text                                                                                                                   |
| `Textarea`         | Its text                                                                                                                   |
| `Checkbox`         | `on` while it is checked. Nothing while it is unchecked or indeterminate                                                   |
| `CheckboxGroup`    | One entry for each checked option, with the option's `value`: read them with `formData.getAll(name)`                       |
| `RadioGroup`       | The `value` of the selected option. Nothing while none is selected                                                         |
| `Combobox`         | The `value` of the selected option, never the typed text. A `MultiCombobox` submits each of its values under the same name |
| `Select`           | The `value` of the selected option. Nothing while none is selected, and nothing with no `name`                             |
| `SegmentedControl` | The `value` of the selected segment                                                                                        |
| `Switch`           | `on` while it is on. Nothing while it is off                                                                               |
| `Slider`           | Its number                                                                                                                 |

`RadioGroup` and `SegmentedControl` are groups of native radio buttons,
which need a name to act as one group. With no `name` they use a
generated one, and a native form submits the selected value under it. So
give them a `name` in any form the browser submits. A `Select` submits
through a native `<select>` that it keeps visually hidden.

A form with the most common ones, posted by the browser. Its choices are
checkboxes, which wait for the form to be submitted: a
[Switch](../components/switch.md) applies at once.

```tsx
"use client";

import { Checkbox, CheckboxGroup } from "@lynstack/gom-react/checkbox";
import { Button } from "@lynstack/gom-react/button";
import { RadioGroup } from "@lynstack/gom-react/radio-group";
import { TextField } from "@lynstack/gom-react/text-field";
import { useState } from "react";

type Plan = "free" | "team";
type Topic = "product" | "events";

export function SignUpForm() {
  const [plan, setPlan] = useState<Plan>();
  const [topics, setTopics] = useState<Topic[]>([]);
  const [terms, setTerms] = useState(false);
  const [digest, setDigest] = useState(true);

  return (
    <form action="/sign-up" className="grid gap-6" method="post">
      <TextField label="Email" name="email" required type="email" />
      <RadioGroup
        label="Plan"
        name="plan"
        onValueChange={setPlan}
        options={[
          { label: "Free", value: "free" },
          { label: "Team", value: "team" },
        ]}
        required
        value={plan}
      />
      <CheckboxGroup
        label="Email me about"
        name="topics"
        onValueChange={setTopics}
        options={[
          { label: "Product news", value: "product" },
          { label: "Events", value: "events" },
        ]}
        value={topics}
      />
      <Checkbox
        checked={digest}
        label="Send me a weekly digest"
        name="digest"
        onCheckedChange={setDigest}
      />
      <Checkbox
        checked={terms}
        label="I accept the terms"
        name="terms"
        onCheckedChange={setTerms}
        required
      />
      <Button type="submit" variant="primary">
        Create account
      </Button>
    </form>
  );
}
```

## Required fields

`required` uses the browser's own validation: the form is not submitted
while the field is empty, the checkbox unchecked or no radio button
selected, and the browser shows its own message at the first invalid
control. A screen reader announces the control as required. Nothing
marks it visually: say so in the `label` or the `description` if your
form needs it.

`TextField` and `Textarea` take it as the native attribute, with
`pattern`, `minLength` and the others. `Checkbox`, `CheckboxGroup` (one
option at least), `RadioGroup`, `Select` and `Combobox` take `required` too. With a
`Select` the browser moves focus to its trigger. `Switch`,
`SegmentedControl` and `Slider` do not: a switch is valid on or off, a
segmented control always has a selection, and a slider a value.

For messages in your own words, add `noValidate` to the form and show
errors yourself, as below.

## Show errors

Pass the message as `error`. The control is then exposed as invalid
(`aria-invalid`), the message appears under it, and a screen reader
reads it after the label and the description when the control receives
focus. Pass `undefined` while there is none.

An error is not announced when it appears. So after a failed submit,
move focus to the first invalid control, with its `ref`:

```tsx
"use client";

import type { SyntheticEvent } from "react";
import { useRef, useState } from "react";
import { Button } from "@lynstack/gom-react/button";
import { Checkbox } from "@lynstack/gom-react/checkbox";
import { TextField } from "@lynstack/gom-react/text-field";

interface Errors {
  email?: string;
  terms?: string;
}

export function SignUpForm() {
  const [email, setEmail] = useState("");
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const emailInput = useRef<HTMLInputElement>(null);
  const termsInput = useRef<HTMLInputElement>(null);

  function submit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const found: Errors = {};
    if (!email.includes("@")) {
      found.email = "Enter an email address, like sam@example.com.";
    }
    if (!terms) {
      found.terms = "Accept the terms to continue.";
    }
    setErrors(found);
    // The first invalid control, in the order of the form.
    if (found.email !== undefined) {
      emailInput.current?.focus();
    } else if (found.terms !== undefined) {
      termsInput.current?.focus();
    }
  }

  return (
    <form className="grid gap-4" noValidate onSubmit={submit}>
      <TextField
        error={errors.email}
        label="Email"
        onValueChange={setEmail}
        ref={emailInput}
        type="email"
        value={email}
      />
      <Checkbox
        checked={terms}
        error={errors.terms}
        label="I accept the terms"
        onCheckedChange={setTerms}
        ref={termsInput}
      />
      <Button type="submit" variant="primary">
        Sign up
      </Button>
    </form>
  );
}
```

Every form control takes `ref`, which is the native input: for a
`RadioGroup`, a `SegmentedControl` and a `CheckboxGroup`, the input that
<kbd>Tab</kbd> reaches first, and for a `Select` its trigger, a
`<button>`.

For an error that belongs to the whole form, such as a failed request,
show a [Banner](../components/banner.md) above the form.

## Server actions

Uncontrolled fields need no client code, so a form that posts to a
server action can be a server component. In Next.js:

```tsx
import { Button } from "@lynstack/gom-react/button";
import { TextField } from "@lynstack/gom-react/text-field";

import { saveProfile } from "./actions.ts";

export default function ProfilePage() {
  return (
    <form action={saveProfile} className="grid max-w-sm gap-4">
      <TextField defaultValue="Sam" label="Name" name="name" required />
      <Button type="submit" variant="primary">
        Save
      </Button>
    </form>
  );
}
```

```ts
"use server";

export async function saveProfile(formData: FormData): Promise<void> {
  const name = formData.get("name");
  // Validate on the server, then store it.
  console.log(name);
}
```

For the loading state (`busy`) of the submit button, read
[`useFormStatus`](https://react.dev/reference/react-dom/hooks/useFormStatus)
in a client component inside the form. A `busy` button keeps focus and
ignores clicks, where a disabled one would drop focus:

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { useFormStatus } from "react-dom";

export function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button busy={pending} type="submit" variant="primary">
      {pending ? "Saving…" : "Save"}
    </Button>
  );
}
```

## React Hook Form

`register` returns `name`, `onChange`, `onBlur` and `ref`, which
`TextField` and `Textarea` take as a native input does: spread it. The
other controls are controlled and report a value, not an event, so wrap
each in a `Controller`, and pass `field.ref` on so that the library can
move focus to the control when it is invalid.

```tsx
"use client";

import { Controller, useForm } from "react-hook-form";
import { Button } from "@lynstack/gom-react/button";
import { Checkbox } from "@lynstack/gom-react/checkbox";
import { TextField } from "@lynstack/gom-react/text-field";
import { Textarea } from "@lynstack/gom-react/textarea";

interface Values {
  email: string;
  message: string;
  terms: boolean;
}

export function ContactForm() {
  const { control, formState, handleSubmit, register } = useForm<Values>({
    defaultValues: { email: "", message: "", terms: false },
  });
  const { errors } = formState;

  return (
    <form
      className="grid gap-4"
      noValidate
      onSubmit={handleSubmit((values) => {
        console.log(values);
      })}
    >
      <TextField
        error={errors.email?.message}
        label="Email"
        type="email"
        {...register("email", { required: "Enter your email address." })}
      />
      <Textarea
        error={errors.message?.message}
        label="Message"
        {...register("message", { required: "Write a message." })}
      />
      <Controller
        control={control}
        name="terms"
        render={({ field, fieldState }) => (
          <Checkbox
            checked={field.value}
            error={fieldState.error?.message}
            label="I accept the terms"
            name={field.name}
            onCheckedChange={field.onChange}
            ref={field.ref}
          />
        )}
        rules={{ required: "Accept the terms to continue." }}
      />
      <Button busy={formState.isSubmitting} type="submit" variant="primary">
        Send
      </Button>
    </form>
  );
}
```

This example is not part of the library's test run: the repository does
not install React Hook Form.

## Reset

- A `<Button type="reset">`, or `form.reset()`, puts each uncontrolled
  `TextField`, `PasswordField` and `Textarea` back to its `defaultValue`.
- React resets the uncontrolled fields of a form after its `action`
  function succeeds
  ([`<form>`](https://react.dev/reference/react-dom/components/form)).
- A controlled control shows what your state says, so a reset does not
  change it: set your state back yourself. A `Select` also calls
  `onValueChange` with the value it was first rendered with, if it had
  one.

## Limitations

- `Checkbox`, `CheckboxGroup`, `RadioGroup`, `Select`, `Combobox`,
  `SegmentedControl`, `Switch` and `Slider` have no uncontrolled mode (`defaultChecked`, `defaultValue`).
- There is no `Form` or `Fieldset` component, and no built-in validation
  beyond the browser's.
- There is no date picker component yet. A
  `TextField` with `type="date"` or `type="time"` uses the browser's own
  picker.
