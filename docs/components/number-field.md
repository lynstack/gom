# NumberField

A number field takes a number, written as people write it in their
language: an amount, a weight, a count. Your app holds a `number`, and
the field reads it and writes it.

<Import of="number-field">

```tsx
import { NumberField } from "@lynstack/gom-react/number-field";
```

</Import>

<Views>

<Guide>

<Example name="number-field/price">

```tsx
"use client";

import { NumberField } from "@lynstack/gom-react/number-field";
import type { NumberProblem } from "@lynstack/gom-react/number-field";
import type { ReactNode } from "react";
import { useState } from "react";

/** A message for each thing that may be wrong with what is typed. */
const MESSAGES: Record<NumberProblem, string> = {
  decimals: "Enter at most 2 decimals.",
  max: "The highest price is $10,000.",
  min: "The price can’t be negative.",
  "not-a-number": "Enter a number, such as 24.50.",
};

/** The price at first. */
const PRICE = 1250;

/** An amount of money. The app holds a number, or `undefined` while there is no valid one. */
function NumberFieldPrice(): ReactNode {
  const [price, setPrice] = useState<number | undefined>(PRICE);
  return (
    <div className="grid w-full max-w-80 gap-4">
      <NumberField
        description="Before tax."
        invalidText={(problem) => MESSAGES[problem]}
        label="Price"
        locale="en-US"
        max={10_000}
        maxDecimals={2}
        min={0}
        onValueChange={setPrice}
        prefix="$"
        value={price}
      />
    </div>
  );
}

export { NumberFieldPrice };
```

</Example>

## Anatomy

A number field has thirteen parts. You write none of them: you pass the
text and the number, and `NumberField` renders each part.

<Anatomy of="number-field" example="number-field/quantity">

| Part               | From             | Element  | Description                                                                      |
| ------------------ | ---------------- | -------- | -------------------------------------------------------------------------------- |
| `root`             | `<NumberField>`  | `div`    | The column. It is as wide as its container, and dims when the input is disabled. |
| `text`             |                  | `div`    | The label and the description, 2 px apart, above the input.                      |
| `label`            | `label`          | `label`  | The accessible name of the input.                                                |
| `helperText`       | `description`    | `span`   | Help text, read before typing.                                                   |
| `control`          |                  | `div`    | The box. It shows the focus of the input.                                        |
| `icon`             | `icon`           | `span`   | A decorative icon, at the start.                                                 |
| `prefix`           | `prefix`         | `span`   | Text before the number.                                                          |
| `input`            | `value`          | `input`  | The native input. It receives focus and keyboard input.                          |
| `suffix`           | `suffix`         | `span`   | Text at the end, such as a unit.                                                 |
| `actions`          |                  | `div`    | Holds the two buttons.                                                           |
| `decrementTrigger` | `decrementLabel` | `button` | Makes the number smaller by one step.                                            |
| `incrementTrigger` | `incrementLabel` | `button` | Makes the number larger by one step.                                             |
| `errorText`        | `invalidText`    | `span`   | What is wrong with the text, or the `error` of your app.                         |

```tsx
<NumberField
  label="…"
  description="…"
  icon={…}
  prefix="…"
  suffix="…"
  value={…}
  onValueChange={…}
  locale="…"
  invalidText={…}
  decrementLabel="…"
  incrementLabel="…"
/>
```

</Anatomy>

## Usage

```tsx
"use client";

import { NumberField } from "@lynstack/gom-react/number-field";
import { useState } from "react";

const messages = {
  "not-a-number": "Enter a number, such as 1.5.",
  decimals: "Enter at most 2 decimals.",
  min: "The weight can’t be negative.",
  max: "The heaviest parcel is 30 kg.",
};

function WeightField() {
  const [weight, setWeight] = useState<number | undefined>();
  return (
    <NumberField
      label="Weight"
      suffix="kg"
      locale="en-US"
      min={0}
      max={30}
      maxDecimals={2}
      value={weight}
      onValueChange={setWeight}
      invalidText={(problem) => messages[problem]}
    />
  );
}
```

- **`value` is a number or `undefined`.** It is `undefined` while the
  field is empty and while what it holds is not valid, so a number in
  your state is always one that you can use.
- **What the user types is never changed for another number.** It is
  not rounded, and not moved into the range. The text stays as typed, and
  `invalidText` says what is wrong once the user leaves the field or
  presses <kbd>Enter</kbd>.
- **`locale` is required**: pass the language of your page. It gives the
  separators: 1,234.5 in English and 1.234,5 in Vietnamese. The field
  writes thousands separators when the user leaves it, not while they
  type.
- **Set `maxDecimals` for a number that is not whole.** It is 0 at first.
- **`min` and `max` have no default.** Set `min={0}` for what cannot be
  negative: a phone then shows its number pad.
- `step` is for the arrow keys and the buttons only. The user can type a
  number between two steps.
- Put a unit or a currency in `suffix` or `prefix`, not in the label. The
  user may type it too: "12 kg" is read as 12.

### When to use

- For an amount, a weight, a length, a count, a percentage.
- With two buttons, for a small count that the user changes by one or
  two: a quantity, a number of guests.

### When not to use

- For a code, a phone number, a card number, a postal code or a year, use
  a [TextField](text-field.md) with `inputMode="numeric"`. They are not
  amounts: a first zero counts, and they take no separators.
- To choose about how much, by feel, use a [Slider](slider.md).
- For one of a few numbers, use a
  [SegmentedControl](segmented-control.md) or a [Select](select.md).

### Do and don't

<Rules>

<Do example="number-field/quantity">

**Do** show the two buttons for a small count, and say how far it may
go.

</Do>

<Dont example="number-field/for-a-code">

**Don't** use it for a code. This one was 02134: its first zero is lost,
and it is written as an amount.

</Dont>

</Rules>

## Examples

### With buttons

`decrementLabel` and `incrementLabel` show two buttons at the end of the
field. Pass both, or neither. A button that is held goes on, and one with
no step left is disabled.

<Example name="number-field/quantity">

```tsx
"use client";

import { NumberField } from "@lynstack/gom-react/number-field";
import type { ReactNode } from "react";
import { useState } from "react";

/** How many are left. */
const LEFT = 12;

/** A small count, with a button to make it smaller and one to make it larger, which stop at the ends. */
function NumberFieldQuantity(): ReactNode {
  const [quantity, setQuantity] = useState<number | undefined>(1);
  return (
    <NumberField
      className="w-40"
      decrementLabel="One less"
      description={`${LEFT} left`}
      incrementLabel="One more"
      invalidText={() => `Enter 1 to ${LEFT}.`}
      label="Quantity"
      locale="en-US"
      max={LEFT}
      min={1}
      onValueChange={setQuantity}
      value={quantity}
    />
  );
}

export { NumberFieldQuantity };
```

</Example>

### In each language

The same number in three languages. Each field reads its own separators.
A point or a comma that can only be a decimal separator is read as one in
every language: a user may type 1.5 in Vietnamese. What could be read in
two ways is read as the language writes it: 1.500 is fifteen hundred in
Vietnamese, and one and a half in English.

<Example name="number-field/languages">

```tsx
"use client";

import { NumberField } from "@lynstack/gom-react/number-field";
import type { ReactNode } from "react";
import { useState } from "react";

const LANGUAGES = [
  ["en-US", "In English"],
  ["vi-VN", "In Vietnamese"],
  ["fr-FR", "In French"],
] as const;

/** The weight at first. */
const WEIGHT = 1234.5;

/** One number, which each language writes, and reads, with marks of its own. */
function NumberFieldLanguages(): ReactNode {
  const [weight, setWeight] = useState<number | undefined>(WEIGHT);
  return (
    <div className="grid w-full max-w-80 gap-4">
      {LANGUAGES.map(([locale, name]) => (
        <NumberField
          invalidText={() => "Enter a number with at most 2 decimals."}
          key={locale}
          label={name}
          locale={locale}
          maxDecimals={2}
          min={0}
          onValueChange={setWeight}
          step={0.5}
          suffix="kg"
          value={weight}
        />
      ))}
    </div>
  );
}

export { NumberFieldLanguages };
```

</Example>

### Submitting the number

With a `name`, a form submits the number as a program writes it, such as
`1500000` or `1.5`, whatever the language. It submits an empty text for
`undefined`.

<Example name="number-field/in-an-order">

```tsx
"use client";

import type { ReactNode, SyntheticEvent } from "react";
import { Button } from "@lynstack/gom-react/button";
import { NumberField } from "@lynstack/gom-react/number-field";
import { useState } from "react";

/** The amount of the order at first. */
const AMOUNT = 1_500_000;

/** In a form, the field submits its number as a program writes it, whatever the language: 1500000. */
function NumberFieldInAnOrder(): ReactNode {
  const [amount, setAmount] = useState<number | undefined>(AMOUNT);
  const [sent, setSent] = useState("Nothing sent yet.");

  function send(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget));
    setSent(`Sent: ${JSON.stringify(values)}`);
  }

  return (
    <form className="grid w-full max-w-80 gap-4" onSubmit={send}>
      <NumberField
        invalidText={() => "Enter a whole amount, such as 1.500.000."}
        label="Amount"
        locale="vi-VN"
        min={0}
        name="amount"
        onValueChange={setAmount}
        required
        step={1000}
        suffix="₫"
        value={amount}
      />
      <Button className="justify-self-start" type="submit" variant="primary">
        Send
      </Button>
      <output className="text-sm text-muted-foreground">{sent}</output>
    </form>
  );
}

export { NumberFieldInAnOrder };
```

</Example>

The browser's own checks see only the text: `required` blocks an empty
field, and nothing blocks a text that is not valid. Check that your
number is not `undefined` before you send it.

### An error of your app

`error` shows a message of your own, in the place of that of
`invalidText`. Use it for what only your app knows, such as a price that
the shop does not accept.

<Example name="number-field/refused">

```tsx
"use client";

import { NumberField } from "@lynstack/gom-react/number-field";
import type { ReactNode } from "react";
import { useState } from "react";

/** The lowest offer that the shop accepts, and the offer at first. */
const LOWEST = 40;
const OFFER = 25;

/** An offer that the shop refuses: a valid number, which only the app knows to be too low. */
function NumberFieldRefused(): ReactNode {
  const [offer, setOffer] = useState<number | undefined>(OFFER);
  const isLow = offer !== undefined && offer < LOWEST;
  return (
    <div className="grid w-full max-w-80 gap-4">
      <NumberField
        error={isLow ? "The shop accepts offers from $40." : undefined}
        invalidText={() => "Enter a price, such as 45."}
        label="Your offer"
        locale="en-US"
        min={0}
        onValueChange={setOffer}
        prefix="$"
        value={offer}
      />
    </div>
  );
}

export { NumberFieldRefused };
```

</Example>

## Props

<Props of="NumberFieldProps">

| Prop             | Type                                   | Default  | Description                                                                                                                                                                                                                                                                                                                                                                        |
| ---------------- | -------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`          | `ReactNode`                            | Required | The label: the accessible name of the input, and the visible text above it. A click on it moves focus to the input.                                                                                                                                                                                                                                                                |
| `labelHidden`    | `boolean`                              | `false`  | Hides the label visually. It is still the accessible name of the input. Use it only where visible text already names the field, and pass that same text as `label`.                                                                                                                                                                                                                |
| `description`    | `ReactNode`                            | —        | Help text, shown under the label. A screen reader reads it after the label, through `aria-describedby`.                                                                                                                                                                                                                                                                            |
| `error`          | `ReactNode`                            | —        | The error message of your app, shown under the input in the place of that of `invalidText`. Any truthy value sets `aria-invalid="true"`; `undefined`, `null`, `false` and `""` do not.                                                                                                                                                                                             |
| `value`          | `number \| undefined`                  | Required | The number, or `undefined` while the field is empty or holds no valid number. The field is controlled: set it in `onValueChange`.                                                                                                                                                                                                                                                  |
| `onValueChange`  | `(value: number \| undefined) => void` | Required | Called with the new number when what is typed or stepped to changes it, and with `undefined` when the field is emptied or what it holds is not valid. A number is valid when it has no more decimals than `maxDecimals` and is from `min` to `max`. It is never rounded.                                                                                                           |
| `locale`         | `string`                               | Required | The language that the number is written and read in, as a BCP 47 tag: `"vi-VN"` writes 1.500.000 and 1,5. It gives the marks of thousands, which the field writes when the user leaves it, and the decimal mark.                                                                                                                                                                   |
| `invalidText`    | `(problem: NumberProblem) => string`   | Required | The message for what was typed when it is not valid, by the reason: `"not-a-number"`, `"decimals"` for more decimals than `maxDecimals`, `"min"` for less than `min` and `"max"` for more than `max`. It shows once the user leaves the field or presses Enter, is announced, and goes as soon as what is typed is valid. The text stays as it was typed, for the user to correct. |
| `min`            | `number`                               | —        | The smallest valid number. Without it, there is none. With a `min` of 0 or more, a phone shows its number pad.                                                                                                                                                                                                                                                                     |
| `max`            | `number`                               | —        | The largest valid number. Without it, there is none.                                                                                                                                                                                                                                                                                                                               |
| `step`           | `number`                               | `1`      | How much ↑, ↓ and the two buttons change the number by, counted from `min`. Page Up and Page Down change it by ten steps. A number that is typed may stand between two steps.                                                                                                                                                                                                      |
| `maxDecimals`    | `number`                               | `0`      | How many decimals a number may have. It must be enough for `step`.                                                                                                                                                                                                                                                                                                                 |
| `icon`           | `Readonly<ReactElement>`               | —        | An icon at the start of the input, 16 px whatever its own size. It is decorative.                                                                                                                                                                                                                                                                                                  |
| `prefix`         | `string`                               | —        | Text that stands before the number, such as `"$"`. A screen reader reads it after the label. It may be typed too, and is not part of the value.                                                                                                                                                                                                                                    |
| `suffix`         | `string`                               | —        | Text that stands at the end of the input, such as `"kg"`. A screen reader reads it after the label. It may be typed too, and is not part of the value.                                                                                                                                                                                                                             |
| `placeholder`    | `string`                               | —        | An example of what to type, shown while the field is empty. It is no label.                                                                                                                                                                                                                                                                                                        |
| `name`           | `string`                               | —        | The name a form submits the number under, as `1500000` or `1.5`, whatever the language. It submits an empty text while `value` is `undefined`. Without a name, a form submits nothing for the field.                                                                                                                                                                               |
| `required`       | `boolean`                              | `false`  | The native `required` attribute: a form is not submitted while the field is empty.                                                                                                                                                                                                                                                                                                 |
| `disabled`       | `boolean`                              | `false`  | The native `disabled` attribute. The input cannot be focused or typed in, and a form submits nothing for it.                                                                                                                                                                                                                                                                       |
| `decrementLabel` | `string`                               | —        | The accessible name of the button that makes the number smaller, "Decrease". With both names, two buttons show at the end of the input. They repeat while they are held.                                                                                                                                                                                                           |
| `incrementLabel` | `string`                               | —        | The accessible name of the button that makes the number larger, "Increase". Needs `decrementLabel`, which needs it.                                                                                                                                                                                                                                                                |
| `size`           | `"compact" \| "md"`                    | `"md"`   | The height of the field: 36 or 40 px. `compact`, 36 px, is for a toolbar or a row of filters, beside a Button of the same size. On touch screens (`pointer: coarse`) both are 44 px tall.                                                                                                                                                                                          |
| `className`      | `string`                               | —        | Classes for layout only, on the root element: margin, width, grid placement.                                                                                                                                                                                                                                                                                                       |
| `id`             | `string`                               | —        | The id of the input. The ids of the prefix, the suffix, the description and the error derive from it, with the suffixes `-prefix`, `-suffix`, `-description` and `-error`. Without it, React generates one (`useId`).                                                                                                                                                              |
| `ref`            | `Ref<HTMLInputElement>`                | —        | A ref to the `<input>`, to move focus to it.                                                                                                                                                                                                                                                                                                                                       |
| `data-*`         | `boolean \| number \| string`          | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                                                                                                                                          |

</Props>

NumberField accepts no other native attribute. It sets `inputMode`
itself: a number pad when `min` is 0 or more, and the full keyboard
otherwise, because the number pad of an iPhone has no minus sign.

`numberFieldRecipe`, exported beside the component, takes `size`,
`labelHidden` and `classNames`, and returns the class names of each part.

## Keyboard interactions

| Key                                      | Action                                                                         |
| ---------------------------------------- | ------------------------------------------------------------------------------ |
| <kbd>Tab</kbd>                           | Moves focus to the input, in page order, and past the two buttons              |
| <kbd>↑</kbd>, <kbd>↓</kbd>               | Changes the number by one `step`, to the next multiple of it, within the range |
| <kbd>Page Up</kbd>, <kbd>Page Down</kbd> | Changes the number by ten steps                                                |
| <kbd>Home</kbd>, <kbd>End</kbd>          | Moves the caret, as in any text input                                          |
| <kbd>Enter</kbd>                         | Checks the text and writes its separators, then submits the form               |

The wheel of a mouse never changes the number: scrolling a page would.

## Accessibility

Accessibility (a11y) of the number field:

- **Role and name.** It is a native `<input type="text">` with a
  `<label>`, and not a `spinbutton`: some screen readers of a phone do
  not let the user edit the text of one. The prefix, the suffix, the
  description and the error describe it.
- **Announcements.** What is wrong is announced politely when it shows,
  unless your app passes its own `error`. The number that a key or a
  button moved to is announced once it rests, with its prefix and suffix.
- **The buttons** are out of the Tab order, because <kbd>↑</kbd> and
  <kbd>↓</kbd> do the same. A screen reader that reads the page reaches
  them by name.
- **Focus.** The [focus ring](../foundations/states.md#focus) is around
  the box. A press on a button leaves focus where it is.
- **Target size.** On touch screens (`pointer: coarse`) the field and its
  buttons are 44 px tall, and the text is 16 px, below which iOS zooms
  the page in.

Automated tests cover the role and name, what is read in eight
languages, each message, both announcements, the keys, a held button, the
form, the target sizes and axe on every state. Not tested with a screen
reader, nor on a phone.

[Accessibility](../guides/accessibility.md) says what is tested across
every component, and what is not.

### Limitations

- It is controlled only: there is no `defaultValue`.
- It reads at most 15 digits, which is what a JavaScript number holds
  exactly. For larger amounts use a [TextField](text-field.md).
- `locale` takes one language. The field does not read the browser's:
  a server would write another number than the browser does.
- There is no currency format: pass the symbol as `prefix` or `suffix`.
- A long number is cut with an ellipsis where the field is too narrow for
  it. With a unit and the two buttons, give eight digits 256 px.
- There are no buttons of your own in the field.
- A form reset does not reach it: reset your state in the form's
  `onReset`.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): a number field is one
control. The recipe is `@lynstack/gom-core/number-field`, with the plain
functions that read, write and step a number, and the component
`@lynstack/gom-react/number-field`.

Ark UI has a NumberInput. It is not used: it rounds and clamps what is
typed when the user leaves the field, holds its value as a text, and has
the role of a spin button. The browser's `<input type="number">` hides
what it cannot read, and writes no thousands separator. The parts that
Ark UI names keep its names.

### Reading a number

| Typed                        | In Vietnamese, with 2 decimals | Why                                            |
| ---------------------------- | ------------------------------ | ---------------------------------------------- |
| `1.500.000`, `1 500 000`     | 1500000                        | Separators in their places, or spaces          |
| `1,5`, `1.5`, `,5`           | 1.5, 1.5, 0.5                  | A mark that can only be a decimal separator    |
| `1.500`                      | 1500                           | As the language writes it                      |
| `12 kg`, `-5`, `−5`          | 12, -5, -5                     | The suffix of the field, and each minus sign   |
| `1,500.5`, `1.50.000`, `1e5` | `not-a-number`                 | Nothing is guessed                             |
| `0,125`                      | `decimals`                     | Zeros at the end do not count: `1,5000` is 1.5 |

### Size

The box and the text are those of a [TextField](text-field.md#size). The
digits are all of one width (`tabular-nums`).

| What             | `md`  | `compact` | Touch screens |
| ---------------- | ----- | --------- | ------------- |
| Box              | 40 px | 36 px     | 44 px         |
| Each button      | 32 px | 28 px     | 44 px         |
| Icon of a button | 16 px | 16 px     | 16 px         |

### States

Those of a [TextField](text-field.md#states). What differs:

- **Invalid** shows once the user leaves the field or presses
  <kbd>Enter</kbd>, and goes as soon as the text is valid.
- **A button with no step left** is dimmed to half and disabled. In a
  disabled field the whole field is dimmed, and its buttons no more.
- **A held button** takes a step after 400 ms, then one every 70 ms, and
  stops when it is let go, when the pointer leaves it and at the end of
  the range.

### Text

Every label and every message is a prop. The component writes digits and
the separators of `locale`.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `number-field/price`,
  `number-field/quantity`, `number-field/refused`, `number-field/languages`,
  `number-field/in-an-order`, and `number-field/for-a-code`, what not to
  do;
- `number-field/empty`, `number-field/filled`, `number-field/invalid`,
  `number-field/disabled` and `number-field/compact`, each with its two
  buttons;
- `number-field/stacked-accents`, with an icon, a prefix and a suffix;
- `number-field/narrow`, in a column of 256 px;
- `number-field/label-hidden`.

Focused, and a message of `invalidText`, are not cases: the contract test
types in a field (`apps/site/browser/number-field.test.ts`).

</Spec>

</Views>
