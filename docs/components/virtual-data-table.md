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

```tsx
"use client";

import { COLUMNS, FIRST } from "./events.ts";
import { VirtualDataTable } from "@lynstack/gom-react/virtual-data-table";
import { WORDS } from "./words.ts";
import { useLog } from "./use-log.ts";
import { useState } from "react";

function Log() {
  const [query, setQuery] = useState(FIRST);
  // Your own hook, which loads the rows of a query a few at a time.
  const { loadMore, more, rowCount, rows } = useLog(query);
  return (
    <VirtualDataTable
      columns={COLUMNS}
      empty="No event matches."
      label="Log"
      more={more}
      onMore={loadMore}
      onQueryChange={setQuery}
      query={query}
      rowCount={rowCount}
      rowId={(event) => event.id}
      rowName={(event) => event.action}
      rows={rows}
      words={WORDS}
    />
  );
}
```

It takes the columns, the query, the selection and the layout of a
[DataTable](data-table.md#usage). What differs:

- **`more` says whether there are more rows** than `rows` holds: `ready`
  when your app can ask for them, `loading` while it does, `failed` when it
  could not, and `end` after the last one.
- **`onMore` asks for them**, a few rows before the user reaches the last
  one. Add the next rows to `rows`. On `failed`, the last row has a button
  that calls it again.
- **No page is shown.** `query` still holds `page` and `pageSize`, which
  the table never changes: `pageSize` is yours, for how many rows to ask
  for each time. When the query changes, load the first rows of the new
  one: the table scrolls back to the top.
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

They import two files of their own: `./words.ts`, every word of the
table ([Words](#words)), and `./events.ts`, the rows, the columns and the
first query ([Rows and columns](#rows-and-columns)).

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

## Words

The table has no text of its own. The examples import theirs from
`./words.ts`:

<Source name="virtual-data-table/words">

```ts
import type { VirtualDataTableWords } from "@lynstack/gom-react/virtual-data-table";

/** Every word of the virtual tables of an app, which writes them once. */
const WORDS: VirtualDataTableWords = {
  actions: "Actions",
  clear: "Clear selection",
  columnMenu: (column) => `${column} options`,
  columnPinned: (column, side) =>
    side === undefined
      ? `${column} is not pinned`
      : `${column} is pinned to the ${side === "start" ? "left" : "right"}`,
  columnWidth: (column, width) => `${column} is ${width} px wide`,
  columns: "Columns",
  failed: "The events could not be loaded",
  fit: "Fit to content",
  hide: "Hide column",
  loadingMore: "Loading more…",
  moreFailed: "More events could not be loaded.",
  narrower: "Narrower",
  noRows: "No events",
  pin: "Pin column",
  pinEnd: "To the right",
  pinNone: "Not pinned",
  pinStart: "To the left",
  resetColumns: "Reset columns",
  retry: "Try again",
  rowActions: (row) => `Actions for ${row}`,
  search: "Search events",
  searchPlaceholder: "Person or action",
  selectAll: () => "Select every event that matches",
  selectPage: "Select the loaded events",
  selectRow: (row) => `Select ${row}`,
  selected: (count) => `${count} selected`,
  selectedAll: () => "Every event that matches is selected",
  selection: "Selected events",
  sort: "Sort",
  total: (rowCount) =>
    rowCount === undefined ? "" : `${rowCount.toLocaleString("en-US")} events`,
  wider: "Wider",
};

export { WORDS };
```

</Source>

## Rows and columns

They import their rows, their columns and their first query from
`./events.ts`:

<Source name="virtual-data-table/events">

```ts
import type {
  DataTableColumn,
  DataTableQuery,
} from "@lynstack/gom-react/data-table";

/** One line of the log of an app. */
interface LogEvent {
  readonly action: string;
  readonly id: string;
  readonly person: string;
  readonly time: string;
}

const PEOPLE = ["Mai Trần", "Jonas Weber", "Ana Costa"];
const ACTIONS = [
  "Signed in",
  "Opened the report",
  "Changed a price",
  "Sent an invoice",
];

const MINUTE_MS = 60_000;
/** How many letters of a time lead to its minute. */
const MINUTE = "2026-12-28T09:30".length;
const LAST = Date.parse("2026-12-28T09:30:00Z");

/** The newest `count` events of the log. */
function eventsOf(count: number): readonly LogEvent[] {
  return Array.from({ length: count }, (_none: unknown, at: number) => ({
    action: ACTIONS[at % ACTIONS.length] ?? "",
    id: `event-${at}`,
    person: PEOPLE[at % PEOPLE.length] ?? "",
    time: new Date(LAST - at * MINUTE_MS)
      .toISOString()
      .slice(0, MINUTE)
      .replace("T", " "),
  }));
}

/** The columns. They are outside the component, so that they are the same array on every render. */
const COLUMNS: readonly DataTableColumn<LogEvent>[] = [
  {
    header: "Action",
    id: "action",
    narrow: "title",
    searchable: true,
    value: (event) => event.action,
  },
  {
    header: "Person",
    id: "person",
    narrow: "meta",
    searchable: true,
    sort: { ascending: "A to Z", descending: "Z to A" },
    value: (event) => event.person,
  },
  {
    header: "Time",
    id: "time",
    narrow: "meta",
    sort: {
      ascending: "Oldest first",
      descending: "Newest first",
      first: "descending",
    },
    value: (event) => event.time,
  },
];

/** What a table asks for when it opens: 40 rows each time. */
const FIRST: DataTableQuery = {
  filters: {},
  page: 1,
  pageSize: 40,
  search: "",
  sort: { column: "time", direction: "descending" },
};

export { COLUMNS, FIRST, eventsOf };
export type { LogEvent };
```

</Source>

## Props

<Props of="VirtualDataTableProps">

| Prop               | Type                                                                                   | Default  | Description                                                                                                                                                                                                                   |
| ------------------ | -------------------------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `more`             | `"end" \| "failed" \| "loading" \| "ready"`                                            | Required | Whether there are more rows than `rows` holds: `ready` when your app can ask for them, `loading` while it does, `failed` when it could not, and `end` after the last one.                                                     |
| `onMore`           | `() => void`                                                                           | Required | Called to ask for the rows after the last one: before the user reaches it, while `more` is `ready`, and when the user presses "Try again" in the last row. Add them to `rows`.                                                |
| `words`            | `VirtualDataTableWords`                                                                | Required | Every word that the table says.                                                                                                                                                                                               |
| `label`            | `string`                                                                               | Required | The accessible name of the table, which is not shown: "Orders".                                                                                                                                                               |
| `columns`          | `readonly DataTableColumn<Row>[]`                                                      | Required | The columns, in the order they stand. Keep the array out of the component, or in `useMemo`: with a new one on each render every row is drawn again. The table warns of it in development.                                     |
| `rowId`            | `(row: Row) => string`                                                                 | Required | The id of a row, which a selection holds. No other row has it.                                                                                                                                                                |
| `rowName`          | `(row: Row) => string`                                                                 | Required | The name of a row, by which a screen reader tells its checkbox and its menu from the others.                                                                                                                                  |
| `query`            | `DataTableQuery<Filters>`                                                              | Required | What the table asks for. It shows the search, the order and the page of it.                                                                                                                                                   |
| `onQueryChange`    | `(query: DataTableQuery<Filters>) => void`                                             | Required | Called once with the next query when the user searches, sorts or turns a page. Set `query` from it, and ask your server for it, or `queryRows`.                                                                               |
| `rows`             | `readonly Row[] \| undefined`                                                          | Required | The rows that answer the query. With neither rows nor an error the table is loading, and shows a placeholder for each. While the next answer is on its way, keep the rows of the last one.                                    |
| `rowCount`         | `number`                                                                               | —        | How many rows match the query in all. `undefined` where the server does not count them.                                                                                                                                       |
| `busy`             | `boolean`                                                                              | `false`  | Whether the next answer is on its way. The rows stay usable, and a line runs over them once it has taken 200 ms.                                                                                                              |
| `error`            | `ReactNode`                                                                            | —        | What went wrong, in the words of the app. It stands in place of the rows, or over them where there are some.                                                                                                                  |
| `onRetry`          | `() => void`                                                                           | —        | Called when the user presses "Try again" beside the error. Left out, there is no such button.                                                                                                                                 |
| `selected`         | `DataTableSelection<Filters>`                                                          | —        | Which rows are selected. With it each row has a checkbox. Start from `NOTHING_SELECTED`, and pass it together with `onSelectedChange`.                                                                                        |
| `onSelectedChange` | `(selected: DataTableSelection<Filters>) => void`                                      | —        | Called with the next selection when the user changes it. Set `selected` from it.                                                                                                                                              |
| `selectAll`        | `"matching" \| "page"`                                                                 | `"page"` | What the user can select at once: the rows of the `page`, or then every row that matches too, for a server that can act on a search and its filters.                                                                          |
| `bulkActions`      | `( selection: DataTableSelection<Filters>, count: number \| undefined, ) => ReactNode` | —        | The actions of the selected rows, as buttons in a bar that stands under the table while some are. It is given the selection, and how many rows it holds: `undefined` for all that match where the server does not count them. |
| `layout`           | `DataTableLayout`                                                                      | —        | How the user arranged the columns: hidden ones, widths and pins. `{}` is as the columns say.                                                                                                                                  |
| `onLayoutChange`   | `(layout: DataTableLayout) => void`                                                    | —        | Called with the next layout when the user arranges the columns. Set `layout` from it, and save it if it should last. With it each header has a menu and an edge to drag.                                                      |
| `toolbar`          | `ReactNode`                                                                            | —        | Your own controls beside the search field, such as filters. Change their part of the query with `changeQuery`.                                                                                                                |
| `rowActions`       | `(row: Row) => ReactNode`                                                              | —        | The `MenuItem`s of the menu of a row. Left out, the rows have none. They are drawn when the menu opens.                                                                                                                       |
| `empty`            | `ReactNode`                                                                            | Required | What stands in place of the rows when none match, or there are none yet: a few words, and a button that helps.                                                                                                                |
| `narrow`           | `"list" \| "scroll"`                                                                   | `"list"` | What the table becomes where it is narrower than 640 px: a `list` of its rows, or a table to `scroll` sideways with its title in sight.                                                                                       |
| `size`             | `"sm" \| "md"`                                                                         | `"md"`   | The height of a row on one line: 37 or 45 px.                                                                                                                                                                                 |
| `className`        | `string`                                                                               | —        | Classes for layout only: margin, greatest width, grid placement. The table is as wide as its container.                                                                                                                       |
| `id`               | `string`                                                                               | —        | The `id` of the root element. When omitted, it has none.                                                                                                                                                                      |
| `ref`              | `Ref<HTMLDivElement>`                                                                  | —        | A ref to the root element, a `<div>`.                                                                                                                                                                                         |
| `data-*`           | `boolean \| number \| string`                                                          | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                     |

</Props>

[The query](data-table.md#the-query) and [the columns](data-table.md#the-columns)
are those of a DataTable.

## Keyboard interactions

Those of a [DataTable](data-table.md#keyboard-interactions). With focus on
the box that scrolls, <kbd>Page Down</kbd>, <kbd>End</kbd> and the arrow
keys scroll it.

## Accessibility

Accessibility (a11y) of the virtual data table:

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

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `virtual-data-table/a-log` and
  `virtual-data-table/held`;
- `virtual-data-table/orders`, 30 at a time from a slow server, which fails
  once after 90;
- `virtual-data-table/many`, `virtual-data-table/small` and
  `virtual-data-table/scrolls`, with 10,000 rows;
- `virtual-data-table/few`, fewer than the box has room for.

</Spec>

</Views>
