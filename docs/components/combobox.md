# Combobox

A combobox lets the user find one option in a long list by typing a part
of its name: a city, a customer, a time zone. Its value is always one of
your options. For several values, use `MultiCombobox`, from the same
import: each selected option is a chip in the box. It is also known as
an autocomplete.

<Import of="combobox">

```tsx
import { Combobox, MultiCombobox } from "@lynstack/gom-react/combobox";
```

</Import>

<Views>

<Guide>

<Example name="combobox/with-description">

```tsx
"use client";

import { Combobox } from "@lynstack/gom-react/combobox";
import type { ComboboxOption } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { useState } from "react";

/** The cities, in the order of their names. A keyword finds one by another of its names. */
const CITIES: readonly ComboboxOption[] = [
  { label: "Cần Thơ", value: "can-tho" },
  { label: "Đà Lạt", value: "da-lat" },
  { label: "Đà Nẵng", value: "da-nang" },
  { label: "Hà Nội", value: "ha-noi" },
  { label: "Hải Phòng", value: "hai-phong" },
  { label: "Hội An", value: "hoi-an" },
  { label: "Huế", value: "hue" },
  { label: "Nha Trang", value: "nha-trang" },
  { label: "Phú Quốc", value: "phu-quoc" },
  { label: "Quy Nhơn", value: "quy-nhon" },
  { label: "Sa Pa", value: "sa-pa" },
  {
    keywords: ["Saigon", "HCMC"],
    label: "TP. Hồ Chí Minh",
    value: "ho-chi-minh",
  },
  { label: "Vũng Tàu", value: "vung-tau" },
];

/** A combobox with its label and its description. Your app keeps the selected value, and sets it when the user selects another. */
function ComboboxWithDescription(): ReactNode {
  const [city, setCity] = useState<string>();
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Combobox
        description="Where you travel from."
        emptyText="No city found"
        label="City"
        onValueChange={setCity}
        options={CITIES}
        placeholder="Search for a city"
        resultsText={(count: number) => `${count} cities found`}
        value={city}
      />
    </div>
  );
}

export { ComboboxWithDescription };
```

</Example>

## Anatomy

A combobox has thirty parts, and you write none of them: you pass the
text and the options, and the component renders each part. The
`MultiCombobox` below is rendered open and inline: a real list is
positioned under its box, and is in the DOM only while it is open.

<Anatomy of="combobox" example="combobox/several">

| Part                | From                | Element                 | Description                                                                                       |
| ------------------- | ------------------- | ----------------------- | ------------------------------------------------------------------------------------------------- |
| `root`              | `<MultiCombobox>`   | `div`                   | The column. It is as wide as its container, and dims when it is disabled or in the loading state. |
| `text`              |                     | `div`                   | The label and the description, 2 px apart, above the box.                                         |
| `label`             | `label`             | `label`                 | The accessible name of the combobox. A click on it moves focus to the input.                      |
| `helperText`        | `description`       | `span`                  | Help text, read before searching. The input is described by it.                                   |
| `control`           |                     | `div`                   | The box of a text field. A click anywhere in it moves focus to the input.                         |
| `inputArea`         |                     | `div`                   | The chips and the input, which wrap onto more lines.                                              |
| `chipGroup`         | `value`             | `ul`                    | The selected options of a `MultiCombobox`.                                                        |
| `chip`              |                     | `li`                    | One selected option.                                                                              |
| `chipText`          |                     | `span`                  | Its label, on one line.                                                                           |
| `chipDeleteTrigger` | `removeLabel`       | `button`                | Removes the option.                                                                               |
| `chipDeleteIcon`    |                     | `svg`                   | The cross of that button.                                                                         |
| `input`             | `placeholder`       | `input role="combobox"` | What the user types in. It keeps focus while the list is open.                                    |
| `actions`           |                     | `div`                   | The buttons at the end of the box. Tab skips them.                                                |
| `clearTrigger`      | `clearLabel`        | `button`                | Clears the selection. Rendered only while there is one.                                           |
| `clearIcon`         |                     | `svg`                   | The cross of that button.                                                                         |
| `trigger`           |                     | `button`                | Opens and closes the list.                                                                        |
| `indicator`         |                     | `span`                  | The arrow. A spinner in the loading state, and while options load.                                |
| `errorText`         | `error`             | `span`                  | The error message, under the box. With one, the combobox is invalid.                              |
| `positioner`        |                     | `div`                   | Places the list under the box, or above it when there is no room.                                 |
| `content`           |                     | `div`                   | The panel of the list. It scrolls when it is taller than the space available.                     |
| `itemGroup`         | `options`           | `div role="group"`      | Options under a heading.                                                                          |
| `itemGroupLabel`    |                     | `div`                   | The heading of a group, from its `label`. It is the group's accessible name.                      |
| `item`              | `options`, `create` | `div role="option"`     | An option, or the row that creates one. A click on it selects it.                                 |
| `itemIcon`          | `create`            | `span`                  | The plus of the row that creates an option.                                                       |
| `itemContent`       |                     | `span`                  | The label and the description of an option.                                                       |
| `itemText`          |                     | `span`                  | The label of an option.                                                                           |
| `itemMatch`         |                     | `mark`                  | What the user typed, marked in the label.                                                         |
| `itemDescription`   |                     | `span`                  | The second line of an option.                                                                     |
| `itemIndicator`     |                     | `span`                  | The check mark at the end of a selected option.                                                   |
| `empty`             | `emptyText`         | `div`                   | What the panel says when there is no option, in place of the options.                             |

```tsx
<MultiCombobox
  label="…"
  description="…"
  placeholder="…"
  clearLabel="…"
  removeLabel={(label) => `… ${label}`}
  emptyText="…"
  resultsText={(count) => `${count} …`}
  options={[
    {
      label: "…",
      options: [{ value: "…", label: "…", description: "…" }],
    },
  ]}
  create={{ label: (text) => `… ${text}`, onCreate: … }}
  value={…}
  onValueChange={…}
  error="…"
/>
```

</Anatomy>

The list itself is a `div role="listbox"` in the panel. It has no class,
and carries `data-part="list"`.

## Usage

```tsx
import { Combobox } from "@lynstack/gom-react/combobox";

<Combobox
  label="City"
  placeholder="Search for a city"
  emptyText="No city found"
  resultsText={(count) => `${count} cities found`}
  value={city}
  onValueChange={setCity}
  options={[
    { value: "da-lat", label: "Đà Lạt" },
    { value: "da-nang", label: "Đà Nẵng" },
    { value: "ho-chi-minh", label: "TP. Hồ Chí Minh", keywords: ["Saigon"] },
  ]}
/>;
```

- The combobox is controlled: it shows `value`, and calls
  `onValueChange` with the `value` of the option the user selects. Pass
  `undefined` while nothing is selected.
- The value is always that of an option. A text that selects none is
  dropped when the user leaves, and the input shows the selected option
  again. To accept a new one, use [`create`](#create-an-option).
- An option matches when every word the user typed is in its `label` or
  its `keywords`, in any order. Case and diacritics do not count: `da
nang` finds "Đà Nẵng". Options where a word starts with the text come
  first.
- `emptyText` and `resultsText` are required: they are what a screen
  reader hears of a search. Gốm ships no text of its own.
- The combobox is as wide as its container, and as tall as a
  [TextField](text-field.md), so the two line up in one row.
- In a [Dialog](dialog.md) its list is in front of the dialog, and
  <kbd>Escape</kbd> closes the list first, then the dialog.
- `ref` and `id` go to the input, and `data-*` attributes to the root.

### When to use

- For one choice out of more than about fifteen options: a city, a
  customer, a time zone.
- For options that a server finds, too many to load at once.
- For several choices out of a long list, or tags that the user can add
  to, with a `MultiCombobox`.

### When not to use

- For about five to fifteen options, use a [Select](select.md): it opens
  no keyboard on a phone. For fewer, use a
  [RadioGroup](radio-group.md) or a
  [SegmentedControl](segmented-control.md).
- For several of a few options, use a [CheckboxGroup](checkbox.md): the
  user sees them all.
- For free text, with or without suggestions, use a
  [TextField](text-field.md).
- For actions, use a [Menu](menu.md), or a
  [CommandPalette](command-palette.md) for every command of the app.

### Do and don't

<Rules>

<Do example="combobox/with-description">

**Do** use a combobox where the user knows the name of what they want,
and the list is too long to look through.

</Do>

<Dont example="combobox/few-options">

**Don't** make the user search among a few options. Use a
[RadioGroup](radio-group.md) or a [Select](select.md).

</Dont>

</Rules>

## Examples

### Several values

`MultiCombobox` takes an array as its `value`, and calls `onValueChange`
with a new one, in the order the user selected. The list stays open for
the next option. A click on a selected option removes it, as does the
button of its chip, which `removeLabel` names. Here each person has a
`description`, and their email address in `keywords`, so that it finds
them too.

<Example name="combobox/several">

```tsx
"use client";

import type { ComboboxOption } from "@lynstack/gom-react/combobox";
import { MultiCombobox } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { useState } from "react";

/** One person: the email address shows under the name, and as a keyword it finds the person too. */
function person(label: string, email: string): ComboboxOption {
  return { description: email, keywords: [email], label, value: email };
}

/** The people who can be invited, in the order of their names. */
const PEOPLE: readonly ComboboxOption[] = [
  person("Ava Martin", "ava@example.com"),
  person("Đỗ Gia Bảo", "bao@example.com"),
  person("Nguyễn Ánh Lan", "lan@example.com"),
  person("Trần Đức Minh", "minh@example.com"),
  person("Lê Thị Ngọc", "ngoc@example.com"),
  person("Sam Wilson", "sam@example.com"),
];

/** Several people, each a chip in the box. The list stays open, so that the user selects the next one at once. */
function ComboboxSeveral(): ReactNode {
  const [people, setPeople] = useState(["lan@example.com", "sam@example.com"]);
  return (
    <div className="grid w-full max-w-96 gap-4">
      <MultiCombobox
        description="They can read and comment."
        emptyText="No one found"
        label="Invite people"
        onValueChange={setPeople}
        options={PEOPLE}
        placeholder="Name or email"
        removeLabel={(name: string) => `Remove ${name}`}
        resultsText={(count: number) => `${count} people found`}
        value={people}
      />
    </div>
  );
}

export { ComboboxSeveral };
```

</Example>

### Clear the selection

With a `clearLabel` the user can go back to nothing selected: with the
clear button, or by emptying the input and leaving it. `onValueChange`
is then called with `undefined`, and its type says so. On a
`MultiCombobox` the button removes every value.

<Example name="combobox/clearable">

```tsx
"use client";

import { Combobox } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { useState } from "react";

/** A combobox that can go back to nothing selected, by the button that `clearLabel` names. `setCity` then receives `undefined`. */
function ComboboxClearable(): ReactNode {
  const [city, setCity] = useState<string | undefined>("hue");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Combobox
        clearLabel="Clear the city"
        description="Leave it empty to see every trip."
        emptyText="No city found"
        label="City"
        onValueChange={setCity}
        options={[
          { label: "Đà Nẵng", value: "da-nang" },
          { label: "Hà Nội", value: "ha-noi" },
          { label: "Hội An", value: "hoi-an" },
          { label: "Huế", value: "hue" },
        ]}
        placeholder="Every city"
        resultsText={(count: number) => `${count} cities found`}
        value={city}
      />
    </div>
  );
}

export { ComboboxClearable };
```

</Example>

### Groups and descriptions

An entry of `options` that has `options` of its own is a group under a
heading. While the user searches, a group shows only its options that
match, and leaves the list when none does. An option takes a
`description`, a second line in the list, and an `icon`, 16 px, which
also shows with the selected option. Neither is searched: repeat a word
in `keywords` for that.

<Example name="combobox/groups">

```tsx
"use client";

import { Combobox } from "@lynstack/gom-react/combobox";
import type { ComboboxOptionGroup } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { useState } from "react";

/** A voice that reads. */
type Voice = "ava" | "lan" | "minh" | "sam" | "tam";

/** The voices, each under the language it reads in. The last Vietnamese one is disabled. */
const VOICES: readonly ComboboxOptionGroup<Voice>[] = [
  {
    label: "Tiếng Việt",
    options: [
      { description: "Northern, calm", label: "Lan", value: "lan" },
      { description: "Southern, warm", label: "Minh", value: "minh" },
      {
        description: "Central, not available",
        disabled: true,
        label: "Tâm",
        value: "tam",
      },
    ],
  },
  {
    label: "English",
    options: [
      { description: "American, bright", label: "Ava", value: "ava" },
      { description: "British, slow", label: "Sam", value: "sam" },
    ],
  },
];

/** Options in two groups, each with a description. A group shows while one of its options matches. */
function ComboboxGroups(): ReactNode {
  const [voice, setVoice] = useState<Voice>("lan");
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Combobox
        emptyText="No voice found"
        label="Voice"
        onValueChange={setVoice}
        options={VOICES}
        resultsText={(count: number) => `${count} voices found`}
        value={voice}
      />
    </div>
  );
}

export { ComboboxGroups };
```

</Example>

### Create an option

`create` adds a row at the end of the list, while no option has the
label the user typed. Your app adds the option in `onCreate`, and selects
it: the component does neither.

<Example name="combobox/create">

```tsx
"use client";

import type { ComboboxOption } from "@lynstack/gom-react/combobox";
import { MultiCombobox } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { useState } from "react";

/** The tags there are at first. */
const TAGS: readonly ComboboxOption[] = [
  { label: "Bug", value: "bug" },
  { label: "Design", value: "design" },
  { label: "Docs", value: "docs" },
];

/** Tags that the user can add to: a text that is no tag yet shows a row that creates it. Your app adds the option, and selects it. */
function ComboboxCreates(): ReactNode {
  const [tags, setTags] = useState(TAGS);
  const [selected, setSelected] = useState(["docs"]);

  function create(label: string): void {
    const value = crypto.randomUUID();
    setTags([...tags, { label, value }]);
    setSelected([...selected, value]);
  }

  return (
    <div className="grid w-full max-w-80 gap-4">
      <MultiCombobox
        create={{
          label: (text: string) => `Create “${text}”`,
          onCreate: create,
        }}
        emptyText="No tag found"
        label="Tags"
        onValueChange={setSelected}
        options={tags}
        placeholder="Search or create"
        removeLabel={(label: string) => `Remove ${label}`}
        resultsText={(count: number) => `${count} tags found`}
        value={selected}
      />
    </div>
  );
}

export { ComboboxCreates };
```

</Example>

### Search on a server

Pass `filter="none"`, so that the list shows `options` as they are, and
fetch them when `onQueryChange` tells you what the user typed. While you
wait, pass a `loadingText`. Wait until the user pauses before you send a
request, and drop the answer to an older text.

The selected option keeps its label when a search leaves it out of
`options`. When the combobox is first rendered with a value, pass the
option of that value.

<Example name="combobox/from-a-server">

```tsx
"use client";

import { useEffect, useState } from "react";
import { Combobox } from "@lynstack/gom-react/combobox";
import type { ComboboxOption } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";

/** What a server holds, for this example. */
const BOOKS: readonly ComboboxOption[] = [
  { description: "Jane Austen", label: "Emma", value: "emma" },
  { description: "Mary Shelley", label: "Frankenstein", value: "frankenstein" },
  { description: "Jane Austen", label: "Persuasion", value: "persuasion" },
  { description: "Vũ Trọng Phụng", label: "Số đỏ", value: "so-do" },
  { description: "Nguyễn Du", label: "Truyện Kiều", value: "truyen-kieu" },
];

/** How long this server takes to answer, in ms. */
const ANSWERS_AFTER = 600;

/** Asks the server for `text`, and gives what cancels it. In your app: a `fetch`, with an AbortController to cancel it. */
function ask(
  text: string,
  answer: (books: readonly ComboboxOption[]) => void,
): () => void {
  const wait = setTimeout(() => {
    answer(
      BOOKS.filter((book: ComboboxOption) =>
        book.label.toLowerCase().includes(text.toLowerCase()),
      ),
    );
  }, ANSWERS_AFTER);
  return (): void => {
    clearTimeout(wait);
  };
}

/** The books that the server found, and the text they answer. */
interface Found {
  readonly books: readonly ComboboxOption[];
  readonly text: string;
}

/** The books that a server finds for `text`, or nothing while it searches. */
function useBooks(text: string): readonly ComboboxOption[] | undefined {
  const [found, setFound] = useState<Found>({ books: [], text: "" });
  useEffect(
    () =>
      ask(text, (books: readonly ComboboxOption[]) => {
        setFound({ books: text === "" ? [] : books, text });
      }),
    [text],
  );
  return found.text === text || text === "" ? found.books : undefined;
}

/** A search on a server: `filter="none"` shows what your app passes, and `loadingText` says that a search is in progress. */
function ComboboxFromAServer(): ReactNode {
  const [book, setBook] = useState<string>();
  const [text, setText] = useState("");
  const books = useBooks(text);
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Combobox
        clearLabel="Clear the book"
        emptyText={text === "" ? "Type a part of a title" : "No book found"}
        filter="none"
        label="Book"
        loadingText={books === undefined ? "Searching…" : undefined}
        onQueryChange={setText}
        onValueChange={setBook}
        options={books ?? []}
        placeholder="Search for a book"
        resultsText={(count: number) => `${count} books found`}
        value={book}
      />
    </div>
  );
}

export { ComboboxFromAServer };
```

</Example>

### Error message

A combobox is invalid while it has an `error`. An error that appears is
not announced: when you validate a form on submit, move focus to the
first control that has one, with its `ref`.

<Example name="combobox/invalid">

```tsx
"use client";

import { Combobox } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { useState } from "react";

/** An airport that a plane leaves from. */
type Airport = "dad" | "han" | "sgn";

/** A combobox with nothing selected yet, which is invalid while your app passes it an error: here, until the user selects an option. */
function ComboboxInvalid(): ReactNode {
  const [airport, setAirport] = useState<Airport>();
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Combobox
        emptyText="No airport found"
        error={airport === undefined ? "Choose an airport." : undefined}
        label="From"
        onValueChange={setAirport}
        options={[
          { keywords: ["Đà Nẵng"], label: "Da Nang (DAD)", value: "dad" },
          { keywords: ["Hà Nội"], label: "Hanoi (HAN)", value: "han" },
          {
            keywords: ["Saigon"],
            label: "Ho Chi Minh City (SGN)",
            value: "sgn",
          },
        ]}
        placeholder="City or airport"
        resultsText={(count: number) => `${count} airports found`}
        value={airport}
      />
    </div>
  );
}

export { ComboboxInvalid };
```

</Example>

### In a form

With a `name`, a natively submitted form submits the value under it, and
a `MultiCombobox` submits each of its values under the same name: read
them with `formData.getAll(name)`.

<Example name="combobox/in-a-form">

```tsx
"use client";

import { Combobox, MultiCombobox } from "@lynstack/gom-react/combobox";
import type { ReactNode, SyntheticEvent } from "react";
import { Button } from "@lynstack/gom-react/button";
import type { ComboboxOption } from "@lynstack/gom-react/combobox";
import { useState } from "react";

/** The languages, in the order they are shown. */
const LANGUAGES: readonly ComboboxOption[] = [
  { label: "English", value: "en" },
  { label: "Español", value: "es" },
  { label: "Français", value: "fr" },
  { label: "Tiếng Việt", value: "vi" },
  { label: "日本語", value: "ja" },
];

/** What a screen reader says after a search. */
function found(count: number): string {
  return `${count} languages found`;
}

/** The name of the button that removes a language. */
function removing(label: string): string {
  return `Remove ${label}`;
}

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
 * Two comboboxes in a natively submitted form. The form submits each
 * selected value under the `name`, and the browser blocks the submission
 * while a required one has none. Your app keeps the values, so it clears
 * them when the form is reset.
 */
function ComboboxInAForm(): ReactNode {
  const [spoken, setSpoken] = useState<string>();
  const [subtitles, setSubtitles] = useState<string[]>([]);
  const [sent, setSent] = useState("Nothing sent yet.");

  function send(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const values = [...new FormData(event.currentTarget)];
    setSent(`Sent: ${JSON.stringify(values)}`);
  }

  return (
    <form
      className="grid w-full max-w-80 gap-4"
      onReset={() => {
        setSpoken(undefined);
        setSubtitles([]);
      }}
      onSubmit={send}
    >
      <Combobox
        emptyText="No language found"
        label="Spoken language (required)"
        name="spoken"
        onValueChange={setSpoken}
        options={LANGUAGES}
        placeholder="Search for a language"
        required
        resultsText={found}
        value={spoken}
      />
      <MultiCombobox
        emptyText="No language found"
        label="Subtitles"
        name="subtitles"
        onValueChange={setSubtitles}
        options={LANGUAGES}
        placeholder="Search for a language"
        removeLabel={removing}
        resultsText={found}
        value={subtitles}
      />
      {actions()}
      <output className="text-sm wrap-anywhere text-muted-foreground">
        {sent}
      </output>
    </form>
  );
}

export { ComboboxInAForm };
```

</Example>

| Attribute    | Behavior                                                                                                                             |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------ |
| `name`       | The form submits the selected value under it, never the typed text. With nothing selected, or without a name, it submits nothing.    |
| `required`   | The browser blocks the submission while nothing is selected. A typed text is not a selection. For your own message, pass an `error`. |
| `disabled`   | The form submits nothing. In the loading state (`busy`) it still submits the value.                                                  |
| A form reset | The combobox is controlled: reset your own state in the form's `onReset`.                                                            |

<kbd>Enter</kbd> selects the active option while the list is open. While
it is closed, it submits the form, as in any text field.

### Loading state

A combobox that is `busy` is in the loading state: its selection is
being saved. The input is read-only and keeps focus, the buttons ignore
a click, and a spinner replaces the arrow. For a search in progress, use
`loadingText`: the user can go on typing.

<Example name="combobox/saving">

```tsx
"use client";

import { Combobox } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";

function select(): void {
  // Nothing can be selected while the last choice is saved.
}

/** A combobox in the loading state: its selection is being saved, and the description says so. */
function ComboboxSaving(): ReactNode {
  return (
    <div className="grid w-full max-w-80 gap-4">
      <Combobox
        busy
        description="Saving…"
        emptyText="No city found"
        label="City"
        onValueChange={select}
        options={[
          { label: "Hà Nội", value: "ha-noi" },
          { label: "Huế", value: "hue" },
        ]}
        resultsText={(count: number) => `${count} cities found`}
        value="hue"
      />
    </div>
  );
}

export { ComboboxSaving };
```

</Example>

### Hidden label

`labelHidden` hides the label visually. It is still the accessible name
of the combobox. Hide it only where visible text already names it, and
pass that same text as `label`.

<Example name="combobox/label-hidden">

```tsx
"use client";

import { Combobox } from "@lynstack/gom-react/combobox";
import type { ReactNode } from "react";
import { useState } from "react";

/** A combobox whose label is hidden: the heading above it says "City", so the label has that same text for screen readers. */
function ComboboxLabelHidden(): ReactNode {
  const [city, setCity] = useState<string>();
  return (
    <div className="grid w-full max-w-80 gap-3">
      <h3 className="text-lg/7 font-semibold">City</h3>
      <Combobox
        emptyText="No city found"
        label="City"
        labelHidden
        onValueChange={setCity}
        options={[
          { label: "Đà Nẵng", value: "da-nang" },
          { label: "Hà Nội", value: "ha-noi" },
          { label: "Hội An", value: "hoi-an" },
          { label: "Huế", value: "hue" },
        ]}
        placeholder="Search for a city"
        resultsText={(count: number) => `${count} cities found`}
        value={city}
      />
    </div>
  );
}

export { ComboboxLabelHidden };
```

</Example>

## Props

<Props of="ComboboxProps">

| Prop            | Type                                                                 | Default      | Description                                                                                                                                                                                                                                                                  |
| --------------- | -------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`         | `Value \| undefined`                                                 | Required     | The `value` of the selected option, or `undefined` while nothing is selected. The combobox is controlled: it shows this value.                                                                                                                                               |
| `onValueChange` | `(value: Value) => void`                                             | Required     | Called with the `value` of the option the user selects, so that your app updates `value`. With a `clearLabel` it is also called with `undefined`, when the user clears the selection, and its type says so. It is not called while the combobox is `disabled` or `busy`.     |
| `label`         | `ReactNode`                                                          | Required     | The label: the accessible name of the combobox, and the visible text above it. A click on it moves focus to the input, and does not open the list.                                                                                                                           |
| `labelHidden`   | `boolean`                                                            | `false`      | Hides the label visually. It is still the accessible name of the combobox. Use it only where visible text already names it: a heading above it, the header of its column. Pass that same text as `label`.                                                                    |
| `description`   | `ReactNode`                                                          | —            | Help text, shown under the label. A screen reader reads it after the name, through `aria-describedby`.                                                                                                                                                                       |
| `error`         | `ReactNode`                                                          | —            | The error message, shown under the box and read after the description. Any truthy value marks the combobox invalid (`aria-invalid="true"`); `undefined`, `null`, `false` and `""` do not. It is not announced when it appears: move focus to the input for it to be read.    |
| `options`       | `readonly ( ComboboxOption<Value> \| ComboboxOptionGroup<Value> )[]` | Required     | The options, in the order they are shown: each an option, or a group of options under a heading. The option of the current value belongs among them when the combobox is first rendered; after that, it keeps its label when a search leaves it out.                         |
| `placeholder`   | `string`                                                             | —            | The text the input shows while nothing is selected: what to search, never the label.                                                                                                                                                                                         |
| `emptyText`     | `string`                                                             | Required     | The text in the list when no option matches: "No city found". With `filter="none"` and nothing typed yet, say what to type. Screen readers announce it.                                                                                                                      |
| `resultsText`   | `(count: number) => string`                                          | Required     | What screen readers announce once the user stops typing, from the number of options that match: `(count) => count + " results"`.                                                                                                                                             |
| `filter`        | `"contains" \| "none"`                                               | `"contains"` | Which options show for what the user typed. `contains` shows those that have every word of it in their label or their keywords, whatever the diacritics and the capitals. `none` shows all of `options`: your app finds them, on a server for example, from `onQueryChange`. |
| `onQueryChange` | `(text: string) => void`                                             | —            | Called with the text as the user types it, and with `""` once it is dropped: when an option is selected and when the list closes.                                                                                                                                            |
| `loadingText`   | `string`                                                             | —            | The text shown while your app fetches options: "Searching…". While it is set, a spinner replaces the arrow, and the text stands in the list when it has no option. Screen readers announce it.                                                                               |
| `create`        | `ComboboxCreate`                                                     | —            | Lets the user create an option from what they typed: a row at the end of the list, while no option has that exact label.                                                                                                                                                     |
| `clearLabel`    | `string`                                                             | —            | The accessible name of the clear button, such as "Clear city". With it the user can go back to nothing selected; without it there is no such button.                                                                                                                         |
| `name`          | `string`                                                             | —            | The name the value is submitted under in a form. Without one, a natively submitted form submits nothing for the combobox.                                                                                                                                                    |
| `required`      | `boolean`                                                            | `false`      | The combobox needs a selection: screen readers announce it as required, and the browser blocks form submission while nothing is selected. Nothing visible marks it: write it in the label. To show your own message, pass an `error`.                                        |
| `size`          | `"compact" \| "md"`                                                  | `"md"`       | The height of the box: 36 or 40 px. `compact`, 36 px, is for a toolbar or a row of filters, beside a Button of the same size. The list is the same at both. On touch screens (`pointer: coarse`) both are 44 px tall.                                                        |
| `busy`          | `boolean`                                                            | `false`      | The loading state of the whole combobox: the selection is being saved. The input is read-only, exposed as `aria-disabled`, and a spinner replaces the arrow. It keeps focus, and a form still submits the value. For a search in progress, use `loadingText`.                |
| `disabled`      | `boolean`                                                            | `false`      | Disables the combobox. It cannot be clicked or focused, and a form submits nothing for it. For work in progress, use `busy`.                                                                                                                                                 |
| `className`     | `string`                                                             | —            | Classes for layout only, on the root element: margin, width, grid placement.                                                                                                                                                                                                 |
| `id`            | `string`                                                             | —            | The `id` of the input. The ids of the label, of the description and of the error derive from it, with the suffixes `-label`, `-description` and `-error`. Generated with `useId` when omitted.                                                                               |
| `ref`           | `Ref<HTMLInputElement>`                                              | —            | A ref to the input. Use it to move focus to a combobox with an error.                                                                                                                                                                                                        |
| `data-*`        | `boolean \| number \| string`                                        | —            | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                                    |

</Props>

### Props of a MultiCombobox

<Props of="MultiComboboxProps">

| Prop            | Type                                                                 | Default      | Description                                                                                                                                                                                                                                                                  |
| --------------- | -------------------------------------------------------------------- | ------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`         | `readonly Value[]`                                                   | Required     | The `value` of each selected option, in the order they were selected, and an empty array when none is. The combobox is controlled: it shows these values.                                                                                                                    |
| `onValueChange` | `Dispatch<Value[]>`                                                  | Required     | Called with the new array when the user selects an option or removes one, so that your app updates `value`. The array is a new, mutable one, so a `useState<Value[]>` setter fits as it is. It is not called while the combobox is `disabled` or `busy`.                     |
| `removeLabel`   | `(label: string) => string`                                          | Required     | The accessible name of the button that removes a selected option, from the option's label: `(label) => "Remove " + label`.                                                                                                                                                   |
| `label`         | `ReactNode`                                                          | Required     | The label: the accessible name of the combobox, and the visible text above it. A click on it moves focus to the input, and does not open the list.                                                                                                                           |
| `labelHidden`   | `boolean`                                                            | `false`      | Hides the label visually. It is still the accessible name of the combobox. Use it only where visible text already names it: a heading above it, the header of its column. Pass that same text as `label`.                                                                    |
| `description`   | `ReactNode`                                                          | —            | Help text, shown under the label. A screen reader reads it after the name, through `aria-describedby`.                                                                                                                                                                       |
| `error`         | `ReactNode`                                                          | —            | The error message, shown under the box and read after the description. Any truthy value marks the combobox invalid (`aria-invalid="true"`); `undefined`, `null`, `false` and `""` do not. It is not announced when it appears: move focus to the input for it to be read.    |
| `options`       | `readonly ( ComboboxOption<Value> \| ComboboxOptionGroup<Value> )[]` | Required     | The options, in the order they are shown: each an option, or a group of options under a heading. The option of the current value belongs among them when the combobox is first rendered; after that, it keeps its label when a search leaves it out.                         |
| `placeholder`   | `string`                                                             | —            | The text the input shows while nothing is selected: what to search, never the label.                                                                                                                                                                                         |
| `emptyText`     | `string`                                                             | Required     | The text in the list when no option matches: "No city found". With `filter="none"` and nothing typed yet, say what to type. Screen readers announce it.                                                                                                                      |
| `resultsText`   | `(count: number) => string`                                          | Required     | What screen readers announce once the user stops typing, from the number of options that match: `(count) => count + " results"`.                                                                                                                                             |
| `filter`        | `"contains" \| "none"`                                               | `"contains"` | Which options show for what the user typed. `contains` shows those that have every word of it in their label or their keywords, whatever the diacritics and the capitals. `none` shows all of `options`: your app finds them, on a server for example, from `onQueryChange`. |
| `onQueryChange` | `(text: string) => void`                                             | —            | Called with the text as the user types it, and with `""` once it is dropped: when an option is selected and when the list closes.                                                                                                                                            |
| `loadingText`   | `string`                                                             | —            | The text shown while your app fetches options: "Searching…". While it is set, a spinner replaces the arrow, and the text stands in the list when it has no option. Screen readers announce it.                                                                               |
| `create`        | `ComboboxCreate`                                                     | —            | Lets the user create an option from what they typed: a row at the end of the list, while no option has that exact label.                                                                                                                                                     |
| `clearLabel`    | `string`                                                             | —            | The accessible name of the clear button, such as "Clear city". With it the user can go back to nothing selected; without it there is no such button.                                                                                                                         |
| `name`          | `string`                                                             | —            | The name the value is submitted under in a form. Without one, a natively submitted form submits nothing for the combobox.                                                                                                                                                    |
| `required`      | `boolean`                                                            | `false`      | The combobox needs a selection: screen readers announce it as required, and the browser blocks form submission while nothing is selected. Nothing visible marks it: write it in the label. To show your own message, pass an `error`.                                        |
| `size`          | `"compact" \| "md"`                                                  | `"md"`       | The height of the box: 36 or 40 px. `compact`, 36 px, is for a toolbar or a row of filters, beside a Button of the same size. The list is the same at both. On touch screens (`pointer: coarse`) both are 44 px tall.                                                        |
| `busy`          | `boolean`                                                            | `false`      | The loading state of the whole combobox: the selection is being saved. The input is read-only, exposed as `aria-disabled`, and a spinner replaces the arrow. It keeps focus, and a form still submits the value. For a search in progress, use `loadingText`.                |
| `disabled`      | `boolean`                                                            | `false`      | Disables the combobox. It cannot be clicked or focused, and a form submits nothing for it. For work in progress, use `busy`.                                                                                                                                                 |
| `className`     | `string`                                                             | —            | Classes for layout only, on the root element: margin, width, grid placement.                                                                                                                                                                                                 |
| `id`            | `string`                                                             | —            | The `id` of the input. The ids of the label, of the description and of the error derive from it, with the suffixes `-label`, `-description` and `-error`. Generated with `useId` when omitted.                                                                               |
| `ref`           | `Ref<HTMLInputElement>`                                              | —            | A ref to the input. Use it to move focus to a combobox with an error.                                                                                                                                                                                                        |
| `data-*`        | `boolean \| number \| string`                                        | —            | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                                    |

</Props>

### Props of an option

<Props of="ComboboxOption">

| Prop          | Type                | Default  | Description                                                                                                                                                                                         |
| ------------- | ------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `value`       | `Value`             | Required | What the combobox's `value` is, or holds, while this option is selected, and what a form submits for it. Unique within the combobox.                                                                |
| `label`       | `string`            | Required | The option's label. It is text: what the user types is searched in it, and the input shows it while the option is selected.                                                                         |
| `description` | `string`            | —        | A second line under the label, in the list alone: an email address, a country. Screen readers read it after the label. It is not searched: repeat it in `keywords` for that.                        |
| `keywords`    | `readonly string[]` | —        | Other words that find the option, which are not shown: an old name, an abbreviation, the email address of a person.                                                                                 |
| `icon`        | `ReactNode`         | —        | An icon before the label: your own `<svg>`, 16 px (`size-4`), or a small Avatar. It shows in the list, and with the selected option. It is decorative: hide it from screen readers (`aria-hidden`). |
| `disabled`    | `boolean`           | `false`  | The option cannot be selected. It cannot be clicked, and the arrow keys skip it.                                                                                                                    |

</Props>

### Props of a group of options

<Props of="ComboboxOptionGroup">

| Prop      | Type                               | Default  | Description                                                              |
| --------- | ---------------------------------- | -------- | ------------------------------------------------------------------------ |
| `label`   | `ReactNode`                        | Required | The heading, shown above the options. It is the group's accessible name. |
| `options` | `readonly ComboboxOption<Value>[]` | Required | The options of the group, in the order they are shown.                   |

</Props>

### Props of `create`

<Props of="ComboboxCreate">

| Prop       | Type                       | Default  | Description                                                                                                                                        |
| ---------- | -------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`    | `(text: string) => string` | Required | The text of the row, from what the user typed: `(text) => "Create " + text`.                                                                       |
| `onCreate` | `(text: string) => void`   | Required | Called with what the user typed, with no space around it, when they select the row. Add the option to `options`, and select it by setting `value`. |

</Props>

These types are exported too, for options that you build outside the
JSX. Neither component takes `children`, `defaultValue` or `open`.
`comboboxRecipe`, exported from the same entry, takes `size`,
`labelHidden`, `multiple` and `classNames`, and returns the class names
of each part.

## Keyboard interactions

Focus stays in the input. The arrow keys move through the list from
there.

| Key                                        | Action                                                                                                   |
| ------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| A letter                                   | Opens the list, with the options that match. The first one is active.                                    |
| <kbd>Down arrow</kbd>, <kbd>Up arrow</kbd> | Opens the list, or moves to the next option or the previous one. Goes round at each end.                 |
| <kbd>Home</kbd>, <kbd>End</kbd>            | While the list is open, moves to the first option or the last. Otherwise moves the caret.                |
| <kbd>Enter</kbd>                           | Selects the active option. With an emptied text and a `clearLabel`, clears the selection.                |
| <kbd>Escape</kbd>                          | Closes the list, drops the typed text and keeps the selection.                                           |
| <kbd>Tab</kbd>                             | Moves on, closes the list and selects nothing. An emptied text with a `clearLabel` clears the selection. |

In a `MultiCombobox`:

| Key                                                                    | Action                                                                                                            |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| <kbd>Backspace</kbd>, <kbd>Left arrow</kbd>, at the start of the input | Moves focus to the last chip. Held down, <kbd>Backspace</kbd> stops at the start of the text and removes no chip. |
| <kbd>Left arrow</kbd>, <kbd>Right arrow</kbd>, on a chip               | Moves to the chip before or after it, and from the last one to the input.                                         |
| <kbd>Home</kbd>, <kbd>End</kbd>, on a chip                             | Moves to the first chip, or to the input.                                                                         |
| <kbd>Backspace</kbd>, <kbd>Delete</kbd>, <kbd>Enter</kbd>, on a chip   | Removes it. Focus moves to the next chip, or to the one before it, or to the input.                               |
| A letter, on a chip                                                    | Is typed in the input.                                                                                            |

The keys skip a disabled option. A key that an input method takes to
write a word, such as Telex or a Japanese keyboard, is left to it.

## Accessibility

Accessibility (a11y) of the combobox:

- **Pattern.** It follows the APG
  [Editable Combobox With List Autocomplete example](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-autocomplete-list/).
  One behavior differs: the first option that matches is active, so that
  <kbd>Enter</kbd> selects it.
- **Roles and names.** The input has `role="combobox"`,
  `aria-expanded`, `aria-controls` and `aria-autocomplete="list"`, and is
  named by its label. It names the active option with
  `aria-activedescendant`. The list has `role="listbox"` with the same
  name, and an option `role="option"` with `aria-selected`.
- **Chips.** They are a list with the name of the combobox. Each has a
  button named by `removeLabel`.
- **Description and error.** The input is described by the description,
  then by the error, and has `aria-invalid="true"` while there is an
  error.
- **Announcements.** A second after the user stops typing, a live region
  says what the search gave: `resultsText`, `emptyText` or
  `loadingText`.
- **Focus.** <kbd>Tab</kbd> has one stop, the input. The clear button
  and the arrow repeat what its keys do, and are there for a pointer and
  for a screen reader.
- **Target size.** On touch screens (`pointer: coarse`) the box, its
  buttons and each option are at least 44 px tall, and the target of the
  button of a chip is 44 px.
- **Not color alone.** A selected option has a check mark, and an
  invalid combobox an error message.

Automated tests cover the roles and the names, the keys of the tables
above, where focus goes, native form submission, `required` and form
reset, the focus ring, forced colors, and axe on every case. Not tested
with a screen reader, nor with a real input method.

### Limitations

- **Controlled only.** There is no `defaultValue` and no `open`.
- **No free text.** The value is that of an option.
- **Every option that matches is in the DOM while the list is open.** A
  list of thousands is not virtualized: find them on a server.
- **No limit on the number of values** of a `MultiCombobox`, and no
  reordering of its chips.
- **Groups are one level deep.**
- **Two sizes**, 36 and 40 px, as a TextField. The list has one.
- **Right-to-left.** The library does not support right-to-left layouts
  yet.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): a combobox is one control,
with one stop for Tab. One value and several are two components,
`Combobox` and `MultiCombobox`, because `value` and `onValueChange`
have other types, and only the second has chips to name. They share one
body (`combobox-root.tsx`) and one recipe, `@lynstack/gom-core/combobox`.

It is built on the Combobox of Ark UI, which positions the list, moves
through it with the keyboard and closes it. Read in the installed
version, 5.40.3:

- **The component holds the text of the input itself**, and gives it to
  Ark UI, which would else write the label of the value over what the
  user types, and lose that label when a search leaves the option out.
  It reads the text from the input's own event: Ark UI tells of it a
  moment later, and a letter typed in between was lost.
- **Matching is the component's own** (`combobox-match.ts`). Ark UI
  gets the options already found.
- **The list is inside the panel.** Ark UI gives its panel
  `role="listbox"`, which may hold options alone. The component moves the
  role and what goes with it to a `list` in it, as Ark UI's next major
  version does, so that the line of an empty list stands beside it.
- **Ark UI announces results in English.** The component turns that off,
  and announces the app's text (`use-found-said.ts`).
- **Ark UI misses a Tab** in the frame after the list opened, and one
  that leaves the page. `close-once-left.ts` tells it again of what has
  the focus.
- **A chip has no part in Ark UI's Combobox.** The chips, their keys and
  their focus are the component's own (`chip-keys.ts`).

In a form, each selected value is an `<input type="hidden">`. The text
input has no `name`. With `required`, it has the native attribute only
while nothing is selected.

### Parts

One column, in the order of the [anatomy](#anatomy), and a panel that is
an overlay, rendered at the end of `<body>`. A part has the name that
Ark UI gives it in its Combobox or its Field. It has no name for `text`,
`inputArea`, the parts of a chip, `actions`, `clearIcon`, `indicator`,
`itemIcon`, `itemContent`, `itemMatch` and `itemDescription`.

### Size

The values are those of `md`, the default. With `compact` the box is 36 px
tall with a corner of 10 px, its buttons are 28 by 28 px, and a
`MultiCombobox` has 3 px around its chips in place of 5. On touch screens
both are the same. The box is that of a [TextField](text-field.md#size), and the
list that of a [Select](select.md#size), with the same classes.

| What                     | Value                                                                 | On touch screens                     |
| ------------------------ | --------------------------------------------------------------------- | ------------------------------------ |
| Box                      | At least 40 px tall, with a 1 px border and a corner of 12 px         | At least 44 px                       |
| Text                     | 14 px on a 24 px line, at weight 400                                  | 16 px on a 28 px line                |
| Clear button, and arrow  | 28 by 32 px, 4 px from the edge, with an icon of 16 px                | 44 by 44 px                          |
| Chip                     | 28 px tall, with 12 px text at weight 500, and a full corner          | 36 px tall, with 14 px text          |
| Button of a chip         | 26 px, with a cross of 14 px                                          | 44 px wide, with a 44 px tall target |
| Space between chips      | 4 px                                                                  | 8 px                                 |
| Input beside chips       | At least 40 px wide, 96 px once it holds text, or on the next line    | The same                             |
| Option                   | At least 32 px tall, 8 px at each side                                | At least 44 px tall                  |
| Description of an option | 12 px on an 18 px line                                                | The same                             |
| List                     | As wide as the box, up to 320 px when an option needs it, 288 px tall | The same                             |

- The height of the box comes from its line and its padding: no height
  is set. A `MultiCombobox` with one line of chips is as tall as a text
  field, and grows with each line.
- A chip is at most as wide as the box: its label is truncated with an
  ellipsis, and the list shows it whole.

### Colors

| What                                 | Value                                                                         |
| ------------------------------------ | ----------------------------------------------------------------------------- |
| Box                                  | `card`, with a border in `input`, or in `destructive` when it is invalid      |
| Text                                 | `foreground`, and `muted-foreground` for the placeholder                      |
| Clear button, arrow                  | `muted-foreground`, and `accent` with `accent-foreground` under the pointer   |
| Chip                                 | `secondary`, with `secondary-foreground`, and its cross in `muted-foreground` |
| List                                 | `popover`, with `popover-foreground` and a border in `border`                 |
| Active option                        | `accent`, with `accent-foreground`                                            |
| Matched text                         | `highlight`, with `highlight-foreground`                                      |
| Description of an option, empty list | `muted-foreground`                                                            |

### States

| State            | What the user sees                                                         | Behavior                                                               |
| ---------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| At rest          | The label of the selected option, or the placeholder                       |                                                                        |
| Focused          | The [focus ring](../foundations/states.md#focus) on the border of the box  | The whole text is selected, so that typing replaces it                 |
| Open, not typing | Every option, with the selected one active                                 | `aria-expanded="true"`                                                 |
| Typing           | The options that match, with the text marked, and the first one active     | The value does not change until an option is selected                  |
| Nothing found    | `emptyText`                                                                | <kbd>Enter</kbd> keeps the text, to be corrected                       |
| Loading options  | A spinner in place of the arrow, and `loadingText` when there is no option | The list has `aria-busy="true"`                                        |
| Invalid          | The border in `destructive`, and the error under the box                   | `aria-invalid="true"`                                                  |
| Busy             | Dimmed to half, with a spinner in place of the arrow                       | `aria-disabled="true"` and read-only. It keeps focus, and is submitted |
| Disabled         | Dimmed to half                                                             | The native `disabled`: it cannot be focused, and is not submitted      |

- Opening the list shows every option, not only those that match the
  selected label.
- A list that is open closes when the combobox becomes busy or disabled.
- A `value` that no option has had shows nothing, and warns in
  development.

### Motion

The list enters and exits as a [Select](select.md#motion)'s, and the
border of an invalid box changes over 150 ms. Chips appear and leave at
once.

### Text

Every text is a prop: the label, the description, the error, the
placeholder, `emptyText`, `resultsText`, `loadingText`, `clearLabel`,
`removeLabel` and the row of `create`.

### Cases

Each [case](../development.md#what-checks-a-components-styles) renders
the combobox closed, and the contract test opens it
(`apps/site/browser/combobox.test.ts`). The examples of this page have
their text in English, and the other cases in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `combobox/with-description`,
  `combobox/several`, `combobox/groups`, `combobox/create`,
  `combobox/from-a-server`, `combobox/clearable`, `combobox/invalid`,
  `combobox/saving`, `combobox/label-hidden`, `combobox/in-a-form`, and
  `combobox/few-options`, what not to do;
- `combobox/none` and `combobox/chosen`, which keep their own selection;
- `combobox/chips`, `combobox/chips-none` and `combobox/chips-busy`, a
  `MultiCombobox` with two values, with none, and in the loading state;
- `combobox/disabled`, of both components;
- `combobox/compact`, 36 px tall: a `Combobox`, and a `MultiCombobox`
  with a value and with none;
- `combobox/with-icons`, whose options have an icon;
- `combobox/loading` and `combobox/creates`;
- `combobox/label-hidden-described`, with a hidden label, a description
  and an error;
- `combobox/stacked-accents`, with Ấ, Ễ, ỗ and ự in every text, in a
  narrow column;
- `combobox/at-the-bottom`, whose list opens above the box;
- `combobox/in-a-dialog`, in a [Dialog](dialog.md);
- `combobox/form-reset`, in a form that is reset with no `onReset`.

</Spec>

</Views>
