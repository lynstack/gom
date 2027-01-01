# VirtualDataTable

A virtual data table is a [DataTable](data-table.md) with no pages: its
rows flow on as the user scrolls. Only the rows in sight are in the page,
so ten thousand scroll as smoothly as ten.

<Import of="virtual-data-table">

```tsx
import { VirtualDataTable } from "@lynstack/gom-react/virtual-data-table";
```

</Import>

<Views>

<Guide>

<Example name="virtual-data-table/a-log">

```tsx
"use client";

import { COLUMNS, FIRST, eventsOf } from "./events.ts";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { VirtualDataTable } from "@lynstack/gom-react/virtual-data-table";
import { WORDS } from "./words.ts";
import { queryRows } from "@lynstack/gom-react/data-table";

/** The log of a server, which takes 600 ms to answer. */
const COUNT = 400;
const LOG = eventsOf(COUNT);
const TAKES_MS = 600;

/** The next 40 events are asked for before the user reaches the last one. */
function VirtualDataTableALog(): ReactNode {
  const [query, setQuery] = useState(FIRST);
  const [asked, setAsked] = useState(1);
  const [loaded, setLoaded] = useState(0);
  const pageSize = loaded * FIRST.pageSize;
  const { rowCount, rows } = queryRows(LOG, COLUMNS, { ...query, pageSize });

  useEffect(() => {
    const wait = setTimeout(() => {
      setLoaded(asked);
    }, TAKES_MS);
    return (): void => {
      clearTimeout(wait);
    };
  }, [asked]);

  const rest = rows.length < rowCount ? "ready" : "end";
  return (
    <VirtualDataTable
      className="h-105"
      columns={COLUMNS}
      empty="No event matches."
      label="Log"
      more={asked === loaded ? rest : "loading"}
      onMore={() => {
        setAsked(loaded + 1);
      }}
      onQueryChange={setQuery}
      query={query}
      rowCount={rowCount}
      rowId={(event) => event.id}
      rowName={(event) => `${event.action}, ${event.time}`}
      rows={loaded === 0 ? undefined : rows}
      words={WORDS}
    />
  );
}

export { VirtualDataTableALog };
```

</Example>

## Usage

It takes the columns, the query, the selection and the layout of a
[DataTable](data-table.md#usage). What differs:

- **`more` says whether there are more rows** than `rows` holds: `ready`
  when your app can ask for them, `loading` while it does, `failed` when it
  could not, and `end` after the last one.
- **`onMore` asks for them**, a few rows before the user reaches the last
  one. Add the next rows to `rows`. On `failed`, the last row has a button
  that calls it again.
- **The query has no page.** When it changes, load the first rows of the
  new one: the table scrolls back to the top.
- **It scrolls in a box of its own**, 560 px tall. Give it another height
  with `className`, such as `h-dvh`: the height is that of the whole
  component, its search field included.
- **`words` has no pages** either: `total`, `loadingMore` and `moreFailed`
  take their place.
- `queryRows`, `NOTHING_SELECTED` and the types of a query are imported
  from `@lynstack/gom-react/data-table`.

### When to use

- For rows that the user scrolls through without looking for a place to
  come back to: a log, messages, a feed of events.
- For thousands of rows that your app holds.

### When not to use

- For rows that the user comes back to, use a [DataTable](data-table.md):
  a page has a number, and an address when you give it one.
- For fewer than about a hundred rows, a [DataTable](data-table.md) with one
  page is simpler, and the browser can find text in all of it.

### Do and don't

<Rules>

<Do example="virtual-data-table/a-log">

**Do** give it a height that leaves some of the page in sight, so that the
user can scroll past it on a phone.

</Do>

<Dont example="virtual-data-table/held">

**Don't** leave the user to find one of 5,000 rows by scrolling. Mark the
columns to look in as `searchable`, or let your server search.

</Dont>

</Rules>

## Examples

### Rows that your app holds

With every row at hand, `more` is always `end`, and a page of the query
holds them all.

<Example name="virtual-data-table/held">

```tsx
"use client";

import { COLUMNS, FIRST, eventsOf } from "./events.ts";
import type { ReactNode } from "react";
import { VirtualDataTable } from "@lynstack/gom-react/virtual-data-table";
import { WORDS } from "./words.ts";
import { queryRows } from "@lynstack/gom-react/data-table";
import { useState } from "react";

/** How many events the app holds. */
const COUNT = 5000;
const LOG = eventsOf(COUNT);

/** Every row is here already, so one page holds them all, and there are never more. */
function VirtualDataTableHeld(): ReactNode {
  const [query, setQuery] = useState({ ...FIRST, pageSize: LOG.length });
  const { rowCount, rows } = queryRows(LOG, COLUMNS, query);
  return (
    <VirtualDataTable
      className="h-105"
      columns={COLUMNS}
      empty="No event matches."
      label="Log, all of it"
      more="end"
      onMore={() => {
        // There are no more.
      }}
      onQueryChange={setQuery}
      query={query}
      rowCount={rowCount}
      rowId={(event) => event.id}
      rowName={(event) => `${event.action}, ${event.time}`}
      rows={rows}
      words={WORDS}
    />
  );
}

export { VirtualDataTableHeld };
```

</Example>

## Props

<Props of="VirtualDataTableProps">

| Prop     | Type                                        | Default  | Description                                                                                                                                                                    |
| -------- | ------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `more`   | `"end" \| "failed" \| "loading" \| "ready"` | Required | Whether there are more rows than `rows` holds: `ready` when your app can ask for them, `loading` while it does, `failed` when it could not, and `end` after the last one.      |
| `onMore` | `() => void`                                | Required | Called to ask for the rows after the last one: before the user reaches it, while `more` is `ready`, and when the user presses "Try again" in the last row. Add them to `rows`. |
| `words`  | `VirtualDataTableWords`                     | Required | Every word that the table says.                                                                                                                                                |

</Props>

Every other prop is one of a [DataTable](data-table.md#props), and a column
is [written the same way](data-table.md#the-columns).

## Keyboard interactions

Those of a [DataTable](data-table.md#keyboard-interactions). With focus on
the box that scrolls, <kbd>Page Down</kbd>, <kbd>End</kbd> and the arrow
keys scroll it.

## Accessibility

- **All the rows are counted.** Only some are in the page, so
  `aria-rowcount` says how many there are, and `aria-rowindex` which one
  each is. Where `rowCount` is not known, a screen reader is told so.
- **Tab goes on** through the rows: those ahead are rendered before focus
  reaches them.
- **The browser's own search finds only the rows in the page.** The search
  field of the table looks in all of them.

Automated tests cover the rows that are rendered while it scrolls, the
asking for more and its failure, and axe on every state. No screen reader
was tried.

### Limitations

- What is selected in a row that is scrolled away stays selected, but focus
  in such a row is lost.
- It cannot be printed whole: only the rows in the page are.
- The limitations of a [DataTable](data-table.md#limitations).

</Guide>

<Spec>

## Spec

This section is for contributors who change the component.

### Form

[Props](../architecture.md#props-or-parts). It has no recipe of its own: it
wears `dataTableRecipe` with `virtual`, and its parts are those of a
[DataTable](data-table.md#anatomy). It has a path of its own because it
alone loads TanStack Virtual, which an app with pages need not.

- **Rows are measured**, since a row of a list, or one whose title runs
  over two lines, is taller. Before that a row counts as 45 px, 37 px when
  small, and 112 px in a list.
- **Eight rows** beyond those in sight are rendered at each end, and more
  are asked for within ten rows of the last.
- **The first rows are rendered on a server too**, as many as fit in 560 px.

### Cases

- the examples of this page: `virtual-data-table/a-log` and
  `virtual-data-table/held`;
- `virtual-data-table/orders`, 30 at a time from a slow server, which fails
  once after 90;
- `virtual-data-table/many`, `virtual-data-table/small` and
  `virtual-data-table/scrolls`, with 10,000 rows;
- `virtual-data-table/few`, fewer than the box has room for.

</Spec>

</Views>
