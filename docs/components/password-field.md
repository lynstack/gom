# PasswordField

A password field is a [TextField](text-field.md) for a password or
another secret: it hides what the user types, and has a button that shows
it.

<Import of="password-field">

```tsx
import { PasswordField } from "@lynstack/gom-react/password-field";
```

</Import>

<Views>

<Guide>

<Example name="password-field/sign-in">

```tsx
"use client";

import { PasswordField } from "@lynstack/gom-react/password-field";
import type { ReactNode } from "react";
import { useState } from "react";

/** A password that the user has already: `autoComplete` lets the browser and a password manager fill it in. */
function PasswordFieldSignIn(): ReactNode {
  const [password, setPassword] = useState("a-secret-password");
  return (
    <PasswordField
      autoComplete="current-password"
      className="w-full max-w-80"
      hideLabel="Hide password"
      label="Password"
      onValueChange={setPassword}
      showLabel="Show password"
      value={password}
    />
  );
}

export { PasswordFieldSignIn };
```

</Example>

## Anatomy

A password field has nine parts. You write none of them: you pass the
text, and `PasswordField` renders each part.

<Anatomy of="password-field" example="password-field/invalid">

| Part                | From                     | Element  | Description                                                                  |
| ------------------- | ------------------------ | -------- | ---------------------------------------------------------------------------- |
| `root`              | `<PasswordField>`        | `div`    | The column. It is as wide as its container, and dims when it is disabled.    |
| `text`              |                          | `div`    | The label and the description, 2 px apart, above the input.                  |
| `label`             | `label`                  | `label`  | The accessible name of the input. A click on it moves focus to the input.    |
| `helperText`        | `description`            | `span`   | Help text, read before typing. The input is described by it.                 |
| `control`           |                          | `div`    | What holds the input and the button that stands in it.                       |
| `input`             | `value`                  | `input`  | The native input, of type `password`, or `text` while the password is shown. |
| `visibilityTrigger` | `showLabel`, `hideLabel` | `button` | Shows the password, and hides it again.                                      |
| `indicator`         |                          | `svg`    | The eye, struck through while the password is shown.                         |
| `errorText`         | `error`                  | `span`   | The error message, under the input. With one, the input is invalid.          |

```tsx
<PasswordField
  label="…"
  showLabel="…"
  hideLabel="…"
  description="…"
  value={…}
  onValueChange={…}
  error="…"
/>
```

</Anatomy>

## Usage

```tsx
import { PasswordField } from "@lynstack/gom-react/password-field";

<PasswordField
  autoComplete="current-password"
  hideLabel="Hide password"
  label="Password"
  name="password"
  showLabel="Show password"
/>;
```

- Pass `autoComplete="current-password"` where the user signs in, and
  `"new-password"` where they choose a password: the browser and a
  password manager then fill in the right one, or suggest one.
- `showLabel` and `hideLabel` say what the button does: "Show password",
  "Hide password". With two password fields in one form, say which: "Show
  the new password".
- Do not block pasting, and do not limit the characters: both work
  against a password manager.
- Everything else is as in a [TextField](text-field.md#usage): it is
  controlled or uncontrolled, always has a label, and takes every native
  `<input>` attribute except `type` and `size`.

### When to use

- For a password, a passphrase, or a key that others must not read on
  the screen.

### When not to use

- For a code that is sent to the user and used once, use a
  [TextField](text-field.md) with `inputMode="numeric"` and
  `autoComplete="one-time-code"`: hiding it only makes it harder to type.

### Do and don't

<Rules>

<Do example="password-field/invalid">

**Do** say the rule in the description, before the user types, and what
is wrong in the error.

</Do>

<Dont example="password-field/typed-twice">

**Don't** ask for the same password twice. The button lets the user
check what they typed.

</Dont>

</Rules>

## Examples

### Showing it from your app

The field starts hidden, and its button shows and hides it: you hold
nothing. Pass `visible` with `onVisibleChange` when your app decides too,
as when it fills in a password that it suggests, which the user has to
see to keep.

<Example name="password-field/suggested">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import { PasswordField } from "@lynstack/gom-react/password-field";
import type { ReactNode } from "react";
import { useState } from "react";

/** What your app suggests. Yours comes from `crypto.getRandomValues`. */
const SUGGESTED = "copper-lantern-42-meadow";

/** The app holds `visible`, so that the password it suggests is shown for the user to keep. */
function PasswordFieldSuggested(): ReactNode {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  return (
    <div className="flex w-full max-w-96 items-end gap-2">
      <PasswordField
        autoComplete="new-password"
        className="min-w-0 flex-1"
        hideLabel="Hide password"
        label="New password"
        onValueChange={setPassword}
        onVisibleChange={setVisible}
        showLabel="Show password"
        value={password}
        visible={visible}
      />
      <Button
        onClick={() => {
          setPassword(SUGGESTED);
          setVisible(true);
        }}
      >
        Suggest
      </Button>
    </div>
  );
}

export { PasswordFieldSuggested };
```

</Example>

## Props

<Props of="PasswordFieldProps">

| Prop              | Type                                  | Default  | Description                                                                                                                                                                                                                                                                        |
| ----------------- | ------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `showLabel`       | `string`                              | Required | The accessible name of the button in the field while the password is hidden: what it does, "Show password".                                                                                                                                                                        |
| `hideLabel`       | `string`                              | Required | The accessible name of the button in the field while the password is shown: what it does, "Hide password".                                                                                                                                                                         |
| `visible`         | `boolean`                             | —        | Whether the password is shown, for an app that holds it: one that shows a password it suggests, or hides it again on submit. Without it the field starts hidden, and its button shows and hides it. Pass it together with `onVisibleChange`, never alone.                          |
| `onVisibleChange` | `(visible: boolean) => void`          | —        | Called when the user presses the button in the field, with whether the password is to be shown. Set `visible` here.                                                                                                                                                                |
| `label`           | `ReactNode`                           | Required | The label: the accessible name of the input, and the visible text above it. A click on it moves focus to the input.                                                                                                                                                                |
| `labelHidden`     | `boolean`                             | `false`  | Hides the label visually. It is still the accessible name of the input. Use it only where visible text already names the field: a heading above it, the header of its column, the button beside it. Pass that same text as `label`.                                                |
| `description`     | `ReactNode`                           | —        | Help text, shown under the label. A screen reader reads it after the label, through `aria-describedby`.                                                                                                                                                                            |
| `error`           | `ReactNode`                           | —        | The error message, shown under the input and read after the description. Any truthy value sets `aria-invalid="true"`; `undefined`, `null`, `false` and `""` do not. It is not announced when it appears: move focus to the input for it to be read.                                |
| `value`           | `string`                              | —        | The value of a controlled text field: the input shows this, and you update it in `onValueChange`. Without it the text field is uncontrolled: the input keeps its own value, which a form reads under the field's `name`. Do not switch between the two while the field is mounted. |
| `defaultValue`    | `string`                              | —        | The initial value of an uncontrolled text field, which a form reset restores. Without it the field starts empty. Do not pass it together with `value`.                                                                                                                             |
| `onValueChange`   | `(value: string) => void`             | —        | Called with the new value after each change, after `onChange`. For a controlled text field, set `value` here.                                                                                                                                                                      |
| `onChange`        | `ComponentProps<"input">["onChange"]` | —        | The native change event of the input, called before `onValueChange`. It is what a form library expects, such as `register` of react-hook-form.                                                                                                                                     |
| `disabled`        | `boolean`                             | `false`  | The native `disabled` attribute. The input cannot be focused or typed in, and a form submits nothing for it.                                                                                                                                                                       |
| `className`       | `string`                              | —        | Classes for layout only, on the root element: margin, width, grid placement.                                                                                                                                                                                                       |
| `id`              | `string`                              | —        | The id of the input. The label points at it, and the ids of the description and of the error derive from it, with the suffixes `-description` and `-error`, and those of `prefix` and `suffix`, with theirs. Without it, React generates one (`useId`).                            |
| `ref`             | `Ref<HTMLInputElement>`               | —        | A ref to the `<input>`, to move focus to it or to read it.                                                                                                                                                                                                                         |

</Props>

PasswordField also accepts [every prop of a TextField](text-field.md#props)
except `type` and `size`: `label`, `labelHidden`, `description`, `error`, `value`,
`defaultValue`, `onValueChange`, `disabled`, `className`, `id`, `ref`,
and the native attributes of an `<input>`, which go to the input.

It sets `autoCapitalize="none"`, `autoCorrect="off"` and
`spellCheck={false}`, for while the password is shown: a browser's
spelling checker can send what it reads to a server. You can pass
others.

`passwordFieldRecipe`, exported beside the component, takes
`labelHidden` and `classNames`, and returns the class names of each part.

## Keyboard interactions

| Key              | Action                                                        |
| ---------------- | ------------------------------------------------------------- |
| <kbd>Tab</kbd>   | Moves focus to the input, then to its button                  |
| <kbd>Enter</kbd> | In the input, submits the form. On the button, shows or hides |
| <kbd>Space</kbd> | On the button, shows the password, or hides it                |

## Accessibility

Accessibility (a11y) of the password field:

- **Role and name.** It is a native `<input>` with a `<label>`, and a
  native `<button>`. Browsers give an input of type `password` no role:
  a test finds it by its label.
- **The button's name changes** with what it does, "Show password" or
  "Hide password", so it has no `aria-pressed`: the two together would
  contradict each other. Its `aria-controls` is the input.
- **Focus** stays on the button when it is pressed. The input and the
  button each show their own
  [focus ring](../foundations/states.md#focus).
- **Target size.** On touch screens (`pointer: coarse`) the button is
  44 px by 44 px.
- **Forced colors.** In forced-colors mode the button renders with a
  border and its icon in the color of its text.
- The description, the error and a hidden label are
  [those of a TextField](text-field.md#accessibility).

Automated tests cover the names, showing and hiding by click and by
keyboard, both focus rings, the size of the button, forced colors and
axe on every state. Not tested with a screen reader.

### Limitations

- There is no meter of a password's strength, and no list of rules that
  ticks itself off: write the rules in `description`.
- It suggests no password. The browser does, with
  `autoComplete="new-password"`, or your app.
- A password that is shown is not announced: the button's new name says
  that it is.
- Password managers draw their own icon in the input, at a place of
  their own choice, which can be on the button. None was checked.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): a password field is one
control. The recipe is `@lynstack/gom-core/password-field`, and the
component `@lynstack/gom-react/password-field`.

It is a component of its own, and not a `type` of
[TextField](text-field.md), because its button needs two names: a text
field with `type="password"` and no name for the button would compile.
It uses no part of Ark UI: an `<input>` and a `<button>` are the
browser's own. The parts have the names of Ark UI's password input.

The column, its words and the box of the input are those of a text field
(`field-parts.ts` of the core, `field-frame.tsx` of the React package).

### Parts

Those of a [TextField](text-field.md#parts), with a button at the end of
the input.

### Size

As a [TextField](text-field.md#size) of size `md`, the only one, and:

| What                            | Value                                                             |
| ------------------------------- | ----------------------------------------------------------------- |
| Button                          | 32 px square, 4 px from the edges of the input, a corner of 10 px |
| Button on touch screens         | 44 px square, the whole end of the input                          |
| Icon                            | 16 px                                                             |
| Padding of the input at its end | 44 px, so that no letter is under the button                      |

### Colors

The input is a [TextField](text-field.md#colors)'s. The button is a
`ghost` [IconButton](icon-button.md)'s: `muted-foreground` on the input,
and `accent-foreground` on `accent` when hovered.

### States

The input has the [states of a TextField](text-field.md#states). The
button's:

| State    | What the user sees                                               | Behavior                                        |
| -------- | ---------------------------------------------------------------- | ----------------------------------------------- |
| Hidden   | Dots, and an eye                                                 | A click shows the password                      |
| Shown    | The password, and an eye struck through                          | A click hides it                                |
| Hovered  | The button on `accent`                                           |                                                 |
| Focused  | A ring in `ring`, inside the button's edge, clear of the input's | On keyboard focus alone                         |
| Pressed  | The button at 97% of its size, but not with reduced motion       |                                                 |
| Disabled | The whole field dimmed to half, and the button with it, once     | Neither the input nor the button can be focused |

Edge draws a button of its own that shows a password: the recipe hides
it.

### Text

The label, the names of the button, the description, the placeholder and
the error are props. The component ships no built-in text.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `password-field/sign-in`,
  `password-field/invalid`, `password-field/suggested`, whose app holds
  `visible`, and `password-field/typed-twice`, what not to do;
- `password-field/empty`, which is uncontrolled, so that the contract
  test types in it;
- `password-field/disabled`;
- `password-field/stacked-accents`, shown, with Ấ, Ễ, ỗ and ự in the
  label, the value and the error;
- `password-field/long`, shown, in a narrow column, where the value is
  too long for its input and ends before the button.

</Spec>

</Views>
