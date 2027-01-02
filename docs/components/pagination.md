# Pagination

A pagination moves between the pages of a long list: to the page before
or after, or straight to one of them.

<Import of="pagination">

```tsx
import { Pagination } from "@lynstack/gom-react/pagination";
```

</Import>

<Views>

<Guide>

<Example name="pagination/a-list">

```tsx
"use client";

import { Pagination } from "@lynstack/gom-react/pagination";
import type { ReactNode } from "react";
import { useState } from "react";

const RECORDINGS = 142;
const ON_A_PAGE = 6;

/** The pages of a list: your app keeps the page, renders its items and says which they are. */
function PaginationAList(): ReactNode {
  const [page, setPage] = useState(1);
  const last = Math.min(page * ON_A_PAGE, RECORDINGS);
  return (
    <div className="flex w-full items-center gap-4">
      <p className="shrink-0 text-sm text-muted-foreground tabular-nums">
        {(page - 1) * ON_A_PAGE + 1}–{last} of {RECORDINGS}
      </p>
      <Pagination
        className="justify-end"
        label="Pages of recordings"
        nextLabel="Next page"
        onPageChange={setPage}
        page={page}
        pageCount={Math.ceil(RECORDINGS / ON_A_PAGE)}
        pageLabel={(one) => `Page ${one}`}
        previousLabel="Previous page"
      />
    </div>
  );
}

export { PaginationAList };
```

</Example>

## Anatomy

A pagination has nine parts. You write one component, and it renders
them all.

<Anatomy of="pagination" example="pagination/links">

| Part          | From            | Element         | Description                                                                         |
| ------------- | --------------- | --------------- | ----------------------------------------------------------------------------------- |
| `root`        | `<Pagination>`  | `nav`           | As wide as its container, whose width decides what it shows.                        |
| `body`        |                 | `div`           | The row.                                                                            |
| `prevTrigger` | `previousLabel` | `button` or `a` | The arrow to the page before.                                                       |
| `list`        |                 | `ul`            | The pages. Hidden where the container is narrower than 480 px.                      |
| `item`        | `pageLabel`     | `button` or `a` | One page, by its number.                                                            |
| `ellipsis`    |                 | `li`            | Three dots, for the pages left out.                                                 |
| `status`      |                 | `span`          | The number of the current page, in place of the list where the container is narrow. |
| `total`       |                 | `span`          | How many pages there are, in the status.                                            |
| `nextTrigger` | `nextLabel`     | `button` or `a` | The arrow to the page after.                                                        |

```tsx
<Pagination
  label="…"
  nextLabel="…"
  onPageChange={setPage}
  page={page}
  pageCount={24}
  pageLabel={(one) => `Page ${one}`}
  previousLabel="…"
/>
```

</Anatomy>

## Usage

```tsx
"use client";

import { Pagination } from "@lynstack/gom-react/pagination";
import { useState } from "react";

function InvoicePages({ pageCount }: { pageCount: number }) {
  const [page, setPage] = useState(1);
  return (
    <Pagination
      label="Pages of invoices"
      nextLabel="Next page"
      onPageChange={setPage}
      page={page}
      pageCount={pageCount}
      pageLabel={(one) => `Page ${one}`}
      previousLabel="Previous page"
    />
  );
}
```

- Your app keeps `page`, the first being 1, and renders the items of
  that page. Set `page` from `onPageChange`.
- Give `pageHref` when a page has an address. Each control is then a
  link ([Pages with an address](#pages-with-an-address)).
- With one page or none, it renders nothing, so you need no condition
  around it.
- A `page` past an end is taken as the page at that end.
- `className` places the row: `justify-center`, `justify-end`. At first it
  is at the start.
- `label` names what the pages are of, "Pages of invoices": a screen
  reader lists it among the navigations of the page.
- Say in text which items are shown, "1–6 of 142", beside it.

### When to use

- For a list that the user searches or comes back to, and too long to
  load at once: invoices, recordings, results.
- Under a [Table](table.md) or a grid.

### When not to use

- For a list the user only browses, a button that loads more under it
  keeps their place.
- For the steps of a task, use a stepper of your own.
- For views of one subject, use [Tabs](tabs.md).

### Do and don't

<Rules>

<Do example="pagination/links">

**Do** give each page an address when the list is a page of its own, so
that it can be shared, and the browser's Back button returns to it.

</Do>

<Dont example="pagination/for-steps">

**Don't** use it for the steps of a task. A number says nothing about a
step, and the user can skip one.

</Dont>

</Rules>

## Examples

### Pages with an address

With `pageHref`, each page is a real link: the user opens it in a new
tab, and it works before JavaScript loads. Add `onPageChange` to change
the page without loading it. A plain press then calls it, and your app
writes the address; a press with <kbd>Ctrl</kbd>, <kbd>⌘</kbd>,
<kbd>Shift</kbd> or <kbd>Alt</kbd> is the browser's.

<Example name="pagination/links">

```tsx
import { Pagination } from "@lynstack/gom-react/pagination";
import type { ReactNode } from "react";

/** Each page has an address, so each is a link: it opens in a new tab, and the browser goes back to it. */
function PaginationLinks(): ReactNode {
  return (
    <Pagination
      className="justify-center"
      label="Pages of articles"
      nextLabel="Next page"
      page={2}
      pageCount={12}
      pageHref={(one) => `?page=${one}`}
      pageLabel={(one) => `Page ${one}`}
      previousLabel="Previous page"
    />
  );
}

export { PaginationLinks };
```

</Example>

### Sizes

`md` is 40 px tall, and `sm` is 32 px. On touch screens
(`pointer: coarse`) every control is at least 44 px.

<Example name="pagination/sizes">

```tsx
"use client";

import { Pagination } from "@lynstack/gom-react/pagination";
import type { ReactNode } from "react";
import { useState } from "react";

/** The page that is shown at first. */
const OPENS_AT = 5;

/** The two heights, 40 px and 32 px, which show the same page. */
function PaginationSizes(): ReactNode {
  const [page, setPage] = useState(OPENS_AT);
  return (
    <div className="grid w-full gap-4">
      <Pagination
        className="justify-center"
        label="Pages of photos"
        nextLabel="Next page"
        onPageChange={setPage}
        page={page}
        pageCount={9}
        pageLabel={(one) => `Page ${one}`}
        previousLabel="Previous page"
      />
      <Pagination
        className="justify-center"
        label="Pages of photos, small"
        nextLabel="Next page"
        onPageChange={setPage}
        page={page}
        pageCount={9}
        pageLabel={(one) => `Page ${one}`}
        previousLabel="Previous page"
        size="sm"
      />
    </div>
  );
}

export { PaginationSizes };
```

</Example>

### In a narrow container

In a container narrower than 480 px the pages give way to the number of
the current one. It follows the container and not the screen, so it is
right in a sidebar too. Four pages or fewer always show.

<Example name="pagination/narrow">

```tsx
"use client";

import { Pagination } from "@lynstack/gom-react/pagination";
import type { ReactNode } from "react";
import { useState } from "react";

/** The page that is shown at first. */
const OPENS_AT = 12;

/** In a narrow place, the number of the current page stands in for the pages. */
function PaginationNarrow(): ReactNode {
  const [page, setPage] = useState(OPENS_AT);
  return (
    <div className="w-full max-w-72 rounded-2xl border border-border p-2">
      <Pagination
        className="justify-center"
        label="Pages of notes"
        nextLabel="Next page"
        onPageChange={setPage}
        page={page}
        pageCount={24}
        pageLabel={(one) => `Page ${one}`}
        previousLabel="Previous page"
      />
    </div>
  );
}

export { PaginationNarrow };
```

</Example>

## Props

<Props of="PaginationProps">

| Prop            | Type                          | Default  | Description                                                                                                                                                                                               |
| --------------- | ----------------------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`         | `string`                      | Required | The accessible name of the navigation, which is not visible. It says what the pages are of: "Pages of invoices".                                                                                          |
| `page`          | `number`                      | Required | The current page, from 1. A number outside the pages is taken to the nearer end, and what is no number to 1, so a number from an address is safe to pass.                                                 |
| `pageCount`     | `number`                      | Required | How many pages there are. With one or none, nothing is rendered.                                                                                                                                          |
| `onPageChange`  | `(page: number) => void`      | —        | Called with the page that the user selects, from 1. Set `page` from it. It is not called for the current page.                                                                                            |
| `pageHref`      | `(page: number) => string`    | —        | The address of a page. Each page is then a link, which the user can open in a new tab. With `onPageChange` too, a plain press calls that in place of loading the address, for the router of your app.     |
| `pageLabel`     | `(page: number) => string`    | Required | The accessible name of a page: `(page) => "Page " + page`.                                                                                                                                                |
| `previousLabel` | `string`                      | Required | The accessible name of the arrow to the page before, also shown in its tooltip.                                                                                                                           |
| `nextLabel`     | `string`                      | Required | The accessible name of the arrow to the page after, also shown in its tooltip.                                                                                                                            |
| `size`          | `"sm" \| "md"`                | `"md"`   | The height: 40 px for `md`, 32 px for `sm`. On touch screens (`pointer: coarse`) both are 44 px.                                                                                                          |
| `className`     | `string`                      | —        | Classes for layout only: margin, and where the row stands in the width, `justify-center` or `justify-end`.                                                                                                |
| `id`            | `string`                      | —        | The `id` of the `<nav>`. Without it, the element has none.                                                                                                                                                |
| `ref`           | `Ref<HTMLElement>`            | —        | A ref to the `<nav>` that contains the pages.                                                                                                                                                             |
| `data-*`        | `boolean \| number \| string` | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

It needs `onPageChange`, `pageHref` or both: with neither it does not
compile.

`paginationRecipe`, exported beside the component, takes `size`, `few`
and `classNames`, and returns the class names of each part.

## Keyboard interactions

| Key              | Action                                           |
| ---------------- | ------------------------------------------------ |
| <kbd>Tab</kbd>   | Moves focus to the next control of the row       |
| <kbd>Enter</kbd> | Goes to the page                                 |
| <kbd>Space</kbd> | Goes to the page, where the controls are buttons |

## Accessibility

Accessibility (a11y) of the pagination:

- **Role and name.** It is a `<nav>` named by `label`, with the pages in
  a list. Each page is named by `pageLabel`, and the current one has
  `aria-current="page"`.
- **Focus stays.** The page that is pressed keeps focus as the others
  move around it. At the first and the last page the arrow is dimmed with
  `aria-disabled` and keeps focus, so a user who presses
  <kbd>Enter</kbd> several times is not thrown out of the row.
- **Announcing the page.** It does not announce the change. When your app
  shows the page without loading it, [announce](../guides/accessibility.md)
  what is shown, or move focus to the heading of the list.
- **Target size.** A control is at least 32 px, 4 px from the next, and
  at least 44 px on touch screens.
- **Not color alone.** The current page is tinted and heavier, and in
  forced colors it takes the system's selection color.

Automated tests cover the roles and names, the keys, the focus at the
ends, the width at which the pages give way, the target sizes and axe on
every state. No screen reader was tried.

### Limitations

- It shows no field to type a page in, no choice of how many items a page
  has, and no buttons to the first and last page: both are in the row.
- Numbers are written with the digits 0 to 9 and no separator.
- There is no right-to-left support.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): a pagination is one control.
The recipe is `@lynstack/gom-core/pagination`, and the component
`@lynstack/gom-react/pagination`.

It is built on the browser's `<button>` and `<a>`, with Ark UI's tooltip
on the arrows. Ark UI has a Pagination too, which disables the arrow at
an end with `disabled`, and so drops the focus of the user who just
pressed it. The parts keep Ark UI's names.

Which pages are shown is a plain function of the core, `pageSlots`. The
component has no `"use client"`, so a server renders one with `pageHref`,
which is a function and could not cross to the browser: the server calls
it and sends the addresses.

### Parts

| Part   | Description                                                                                 |
| ------ | ------------------------------------------------------------------------------------------- |
| Pages  | Seven places at most: the first, the last, the current and its neighbors, and a gap or two  |
| Gap    | Stands for two pages or more, never for one                                                 |
| Status | The number and the total, at least 72 px wide, centered, so the arrows stand still up to 99 |

A row of more than seven pages always has seven places, so the arrow
stays under the pointer as the user presses it, while the numbers have as
many digits.

### Size

| What              | `sm`  | `md`  | Coarse pointer |
| ----------------- | ----- | ----- | -------------- |
| Height, and width | 32 px | 40 px | 44 px          |
| Corner            | 10 px | 12 px | Unchanged      |
| Arrow             | 16 px | 20 px | Unchanged      |

A page is at least as wide as it is tall, and wider for a long number.
Controls are 4 px apart. The text is 14 px, at weight 500, and 600 for
the current page.

### Colors

|              | Background   | Text                |
| ------------ | ------------ | ------------------- |
| Page         | None         | `muted-foreground`  |
| Current page | `primary/10` | `primary`           |
| Hovered      | `accent`     | `accent-foreground` |
| Dots, total  | None         | `muted-foreground`  |

### States

Of the [states](../foundations/states.md), those that apply: hovered,
focused, selected, which is the current page, and disabled, for an arrow
past an end. The current page does not change on hover.

### Text

Every name is a prop. The component writes numbers, and a slash between
the page and the total.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `pagination/a-list`, `pagination/sizes`,
  `pagination/links`, `pagination/narrow`, and `pagination/for-steps`,
  what not to do;
- `pagination/first`, `pagination/middle` and `pagination/last`, at each
  end and between two gaps;
- `pagination/few`, four pages, which show at any width;
- `pagination/small`, 32 px tall;
- `pagination/thousands`, with numbers of four digits.

</Spec>

</Views>
