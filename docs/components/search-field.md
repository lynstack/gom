# SearchField

A search field is an input that searches or filters what stands beside
it: a magnifying glass, a fill with no border, and a spinner while the
results are on their way.

<Import of="search-field">

```tsx
import { SearchField } from "@lynstack/gom-react/search-field";
```

</Import>

<Views>

<Guide>

<Example name="search-field/filters-a-list">

```tsx
"use client";

import type { ReactNode } from "react";
import { SearchField } from "@lynstack/gom-react/search-field";
import { announce } from "@lynstack/gom-react/announce";
import { useState } from "react";

const VOICES = ["Ava", "Lan", "Minh", "Sam", "Tâm"] as const;

/** The voices whose name has what is typed. */
function voicesFor(text: string): readonly string[] {
  const typed = text.trim().toLowerCase();
  return VOICES.filter((voice) => voice.toLowerCase().includes(typed));
}

/** A list that is filtered as the user types. Screen readers hear how many are left. */
function SearchFieldFiltersAList(): ReactNode {
  const [text, setText] = useState("");
  const found = voicesFor(text);
  return (
    <div className="grid w-full max-w-80 gap-3">
      <SearchField
        label="Search voices"
        onValueChange={(next) => {
          setText(next);
          announce(`${voicesFor(next).length} voices`);
        }}
        placeholder="Name of a voice"
        value={text}
      />
      <ul className="grid gap-1 px-3 text-sm/6">
        {found.map((voice) => (
          <li key={voice}>{voice}</li>
        ))}
        {found.length === 0 && (
          <li className="text-muted-foreground">No voice found</li>
        )}
      </ul>
    </div>
  );
}

export { SearchFieldFiltersAList };
```

</Example>

## Anatomy

A search field has four parts. You write none of them: you pass the
text, and `SearchField` renders each part.

<Anatomy of="search-field" example="search-field/busy">

| Part      | From            | Element | Description                                                                          |
| --------- | --------------- | ------- | ------------------------------------------------------------------------------------ |
| `root`    | `<SearchField>` | `div`   | As wide as its container. It dims when the field is disabled.                        |
| `icon`    |                 | `svg`   | A magnifying glass. Screen readers skip it.                                          |
| `input`   | `value`         | `input` | The native `<input type="search">`. Its accessible name is `label`.                  |
| `spinner` | `busy`          | `span`  | Appears after 200 ms while the results are on their way. Screen readers skip it too. |

```tsx
<SearchField
  label="Search orders"
  value={text}
  onValueChange={setText}
  busy={searching}
/>
```

</Anatomy>

## Usage

```tsx
"use client";

import { SearchField } from "@lynstack/gom-react/search-field";
import { useState } from "react";

function OrderSearch({ onSearch }: { onSearch: (text: string) => void }) {
  const [text, setText] = useState("");
  return (
    <SearchField
      label="Search orders"
      placeholder="Customer or item"
      value={text}
      onValueChange={setText}
      onSearch={onSearch}
    />
  );
}
```

- A search field is controlled: pass `value`, and update it in
  `onValueChange`.
- `label` says what is searched ("Search orders"). It is not shown: the
  icon and the placeholder say it to the eye.
- The placeholder says what can be typed ("Customer or item").
- Show the results in place, and announce how many there are with
  [`announce`](../guides/accessibility.md): focus stays in the field, so
  a screen reader says nothing of a list that changes beside it.

### When to use

- To filter a list, a grid or a table as the user types.
- To search on a server, in the toolbar of a page or of a list.

### When not to use

- For a value that a form saves, use a [TextField](text-field.md): its
  border and its visible label say that there is something to fill in.
- To choose one option out of a long list, use a
  [Combobox](combobox.md).
- To find a command or a page from anywhere in an app, use a
  [CommandPalette](command-palette.md).
- Over rows with columns, a [DataTable](data-table.md) has a search field
  of its own.

### Do and don't

<Rules>

<Do example="search-field/filters-a-list">

**Do** put it right above what it searches, and say in the placeholder
what can be typed.

</Do>

<Dont example="search-field/in-a-form">

**Don't** use it for a value of a form. With no border and no visible
label, it doesn't look like something to fill in.

</Dont>

</Rules>

## Examples

### In a toolbar

Every control of a row has one size. With `size="compact"` a search field
is 36 px tall, as a [Button](button.md), a [Select](select.md) and a
[SegmentedControl](segmented-control.md) of that size are. The `secondary`
button and the `muted` segmented control have a fill and no border, as it
has.

<Example name="search-field/in-a-toolbar">

```tsx
"use client";

import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { SearchField } from "@lynstack/gom-react/search-field";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { useState } from "react";

/** Which orders are listed. */
type Shown = "all" | "open";

/** The row over a list: every control has the size `compact`, and a fill in place of a border. */
function SearchFieldInAToolbar(): ReactNode {
  const [text, setText] = useState("");
  const [shown, setShown] = useState<Shown>("all");
  return (
    <div className="flex w-full max-w-lg flex-wrap items-center gap-2">
      <SearchField
        className="min-w-48 flex-1"
        label="Search orders"
        onValueChange={setText}
        placeholder="Customer or item"
        size="compact"
        value={text}
      />
      <SegmentedControl
        label="Orders"
        labelHidden
        onValueChange={setShown}
        options={[
          { label: "All", value: "all" },
          { label: "Open", value: "open" },
        ]}
        size="compact"
        value={shown}
        variant="muted"
      />
      <Button size="compact" variant="secondary">
        Export
      </Button>
    </div>
  );
}

export { SearchFieldInAToolbar };
```

</Example>

### From a server

Ask once the typing rests, 300 ms for example, and keep the last results
in place until the next ones arrive. `busy` shows that they are on their
way. `onSearch` is called on Enter, for a user who doesn't want to wait.

<Example name="search-field/from-a-server">

```tsx
"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { SearchField } from "@lynstack/gom-react/search-field";
import { announce } from "@lynstack/gom-react/announce";

/** What a server holds, for this example. */
const BOOKS = ["Emma", "Frankenstein", "Persuasion", "Số đỏ", "Truyện Kiều"];

/** How long the typing rests before the server is asked, and how long it takes to answer, in ms. */
const RESTS = 300;
const ANSWERS_AFTER = 900;

/** What the server found, and the text it answers. */
interface Found {
  readonly books: readonly string[];
  readonly text: string;
}

/** Asks the server for `text` once the typing rests, and gives what cancels it. In your app: a `fetch`, with an AbortController to cancel it. */
function ask(
  text: string,
  answer: (books: readonly string[]) => void,
): () => void {
  const wait = setTimeout(() => {
    const typed = text.toLowerCase();
    answer(BOOKS.filter((book) => book.toLowerCase().includes(typed)));
  }, RESTS + ANSWERS_AFTER);
  return (): void => {
    clearTimeout(wait);
  };
}

/** What the server found last. */
function useBooks(text: string): Found {
  const [found, setFound] = useState<Found>({ books: BOOKS, text: "" });
  useEffect(
    () =>
      text === found.text
        ? undefined
        : ask(text, (books) => {
            setFound({ books, text });
            announce(`${books.length} books`);
          }),
    [found.text, text],
  );
  return found;
}

/** A search on a server: `busy` shows a spinner until the answer is for what is typed, and the last results stay until then. */
function SearchFieldFromAServer(): ReactNode {
  const [text, setText] = useState("");
  const found = useBooks(text.trim());
  return (
    <div className="grid w-full max-w-80 gap-3">
      <SearchField
        busy={found.text !== text.trim()}
        label="Search books"
        onValueChange={setText}
        placeholder="Title of a book"
        value={text}
      />
      <ul className="grid gap-1 px-3 text-sm/6">
        {found.books.map((book) => (
          <li key={book}>{book}</li>
        ))}
      </ul>
    </div>
  );
}

export { SearchFieldFromAServer };
```

</Example>

## Props

<Props of="SearchFieldProps">

| Prop            | Type                          | Default  | Description                                                                                                                                                                                               |
| --------------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`         | `string`                      | Required | The accessible name of the input: what is searched, such as "Search orders". It is not shown: the icon and the placeholder say it to the eye.                                                             |
| `value`         | `string`                      | Required | What is typed. The field is controlled: it shows this value.                                                                                                                                              |
| `onValueChange` | `(value: string) => void`     | Required | Called with the new text after each change, and with `""` when the user empties the field. To ask a server, wait until the typing rests.                                                                  |
| `onSearch`      | `(value: string) => void`     | —        | Called with the text when the user presses Enter, to search at once instead of waiting for the typing to rest. A form that holds the field is still submitted.                                            |
| `placeholder`   | `string`                      | —        | The text shown while nothing is typed: what can be searched by, such as "Customer or item".                                                                                                               |
| `busy`          | `boolean`                     | `false`  | The results are on their way: a spinner appears at the end of the field after 200 ms. The user can go on typing. It is not announced: announce how many results there are once they arrive.               |
| `size`          | `"compact" \| "md"`           | `"md"`   | The height of the field: 36 or 40 px. `compact`, 36 px, is for a toolbar, beside a Button of the same size. On touch screens (`pointer: coarse`) both are 44 px tall.                                     |
| `disabled`      | `boolean`                     | `false`  | Disables the field: it cannot be focused or typed in, and a form submits nothing for it.                                                                                                                  |
| `name`          | `string`                      | —        | The name the text is submitted under in a form. Without one, a form submits nothing for the field.                                                                                                        |
| `className`     | `string`                      | —        | Classes for layout only, on the root element: margin, width, grid placement.                                                                                                                              |
| `id`            | `string`                      | —        | The `id` of the input. When omitted, it has none.                                                                                                                                                         |
| `ref`           | `Ref<HTMLInputElement>`       | —        | A ref to the `<input>`, to move focus to it.                                                                                                                                                              |
| `data-*`        | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

`searchFieldRecipe`, exported beside the component, takes `size` and
`classNames`, and returns the class names of each part.

## Keyboard interactions

| Key              | Action                                                                |
| ---------------- | --------------------------------------------------------------------- |
| <kbd>Tab</kbd>   | Moves focus to the input, in page order                               |
| <kbd>Enter</kbd> | Calls `onSearch`, and submits the form the field is in, if it has one |
| <kbd>Esc</kbd>   | Empties the field in Chrome and Firefox, which do it themselves       |

## Accessibility

Accessibility (a11y) of the search field:

- **Role and name.** It is a native `<input type="search">`, a search
  box, named by `label`. Put it in a `<search>` element when it searches
  the whole page or the site.
- **Results.** Neither the spinner nor the results are announced by the
  field: call `announce` with how many there are.
- **Focus.** The [focus ring](../foundations/states.md#focus) shows on
  keyboard focus and on pointer focus: an input that accepts typing
  always shows its focus.
- **No border.** The icon and the placeholder, both at 4.5:1 on the fill,
  say what the field is. In forced-colors mode it renders with a border.
- **Target size.** On touch screens (`pointer: coarse`) it is 44 px tall,
  and its text 16 px, below which iOS zooms the page in.

Automated tests cover the role and name, typing, Enter, the form, the
focus ring and axe on every state. Not tested with a screen reader.

### Limitations

- What empties the field is the browser's own. Chrome draws a button once
  it holds text, and so does WebKit, the engine of Safari. Firefox draws
  none, and <kbd>Esc</kbd> does it there.
- It shows no label, no description and no error: for those, use a
  [TextField](text-field.md) of `type="search"`.
- It doesn't wait for the typing to rest: `onValueChange` is called after
  each change.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): a search field is one
control, so an app passes its value and its text, and composes nothing.
The control is the native `<input>`, so the component uses no part of
Ark UI. Its text, its ring and its heights are those of a
[TextField](text-field.md#size), from `field-parts.ts` of the core.

### Size

| What                 | `md`                                 | `compact`                            | On touch screens      |
| -------------------- | ------------------------------------ | ------------------------------------ | --------------------- |
| Input                | 40 px tall, with a corner of 12 px   | 36 px tall, with a corner of 10 px   | 44 px tall            |
| Text and placeholder | 14 px on a 24 px line, at weight 400 | 14 px on a 24 px line, at weight 400 | 16 px on a 28 px line |
| Icon                 | 16 px, 12 px from the edge           | The same                             | The same              |
| Spinner              | 14 px, 32 px from the end            | The same                             | The same              |

The text starts 37 px from the edge. A text that reaches the spinner
passes under it.

### Colors

| Part                       | Color                            |
| -------------------------- | -------------------------------- |
| Fill                       | `muted`, with no border          |
| Text                       | `foreground`                     |
| Placeholder, icon, spinner | `muted-foreground`               |
| The browser's own button   | Gray, whatever the browser's hue |

### States

Of the [states](../foundations/states.md), those that apply:

| State    | What the user sees                                          | Behavior                                   |
| -------- | ----------------------------------------------------------- | ------------------------------------------ |
| At rest  | The icon and the placeholder, or what is typed              |                                            |
| Focused  | The [focus ring](../foundations/states.md#focus), in `ring` | On keyboard and on pointer focus           |
| Busy     | A spinner at the end, after 200 ms                          | The user can go on typing                  |
| Disabled | The whole field dimmed to half                              | The native `disabled`: it can't be focused |

### Text

The label and the placeholder are props. The component ships no built-in
text.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `search-field/filters-a-list`,
  `search-field/in-a-toolbar`, `search-field/from-a-server`,
  `search-field/busy`, the one of the anatomy, and
  `search-field/in-a-form`, what not to do;
- `search-field/sizes`, one field at each size;
- `search-field/filled` and `search-field/disabled`;
- `search-field/busy-long`, whose second text is too long for its field;
- `search-field/stacked-accents`, with Ấ, Ễ, ỗ and ự in the value and in
  the placeholder.

</Spec>

</Views>
