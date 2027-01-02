# DataTable

A data table shows rows that the user searches, sorts, filters, selects
and pages through. The rows come from a server, or from your app. In a
narrow container it becomes a list.

<Import of="data-table">

```tsx
import {
  changeQuery,
  DataTable,
  NOTHING_SELECTED,
  queryRows,
  selectedRows,
} from "@lynstack/gom-react/data-table";
```

</Import>

<Views>

<Guide>

<Example name="data-table/a-shop">

```tsx
"use client";

import { COLUMNS, FIRST, ORDERS } from "./orders.ts";
import { DataTable, queryRows } from "@lynstack/gom-react/data-table";
import { MenuItem } from "@lynstack/gom-react/menu";
import type { ReactNode } from "react";
import { WORDS } from "./words.ts";
import { useState } from "react";

/** How many orders the user can have on a page. */
const FEW = 5;
const SOME = 10;
const MANY = 25;

/** The menu of an order. */
function menuOf(remove: () => void): ReactNode {
  return (
    <MenuItem onSelect={remove} variant="destructive">
      Delete the order
    </MenuItem>
  );
}

/** Orders that the app holds: `queryRows` answers the query, as a server would. */
function DataTableAShop(): ReactNode {
  const [orders, setOrders] = useState(ORDERS);
  const [query, setQuery] = useState(FIRST);
  const { rowCount, rows } = queryRows(orders, COLUMNS, query);
  return (
    <DataTable
      columns={COLUMNS}
      empty="No order matches."
      label="Orders"
      onQueryChange={setQuery}
      pageSizes={[FEW, SOME, MANY]}
      query={query}
      rowActions={(order): ReactNode =>
        menuOf(() => {
          setOrders(orders.filter((other) => other !== order));
        })
      }
      rowCount={rowCount}
      rowId={(order) => order.id}
      rowName={(order) => `${order.customer}, ${order.item}`}
      rows={rows}
      words={WORDS}
    />
  );
}

export { DataTableAShop };
```

</Example>

## Anatomy

You pass the columns, the rows and the text, and the component renders
each part. Most are rendered only where they are needed.

<Anatomy of="data-table" example="data-table/arranging">

| Part               | From                 | Element      | Description                                                                                 |
| ------------------ | -------------------- | ------------ | ------------------------------------------------------------------------------------------- |
| `root`             | `<DataTable>`        | `div`        | As wide as its container, whose width decides between a table and a list.                   |
| `toolbar`          | `toolbar`            | `div`        | The search, your own controls and the button that picks the columns.                        |
| `search`           | `words.search`       | `div`        | Places the search: a [SearchField](search-field.md), with parts of its own.                 |
| `narrowSort`       | `words.sort`         | `div`        | In a narrow container, the menu that sorts, since there is no header.                       |
| `columnsText`      | `words.columns`      | `span`       | The text of the button that picks the columns. A narrow container shows its icon only.      |
| `count`            | `layout`             | `span`       | How many of the columns are shown, once one is hidden.                                      |
| `columnsReset`     | `words.resetColumns` | `div`        | Gives the columns back as you wrote them, under their list.                                 |
| `banner`           | `error`              | `div`        | What went wrong with the next answer, over the rows of the last one.                        |
| `frame`            |                      | `div`        | Holds the table and the line over it.                                                       |
| `busyLine`         | `busy`               | `span`       | A line that moves over the rows once the next answer has taken 200 ms.                      |
| `viewport`         |                      | `div`        | The box that scrolls sideways.                                                              |
| `table`            | `label`              | `table`      | The table. Its accessible name is `label`.                                                  |
| `header`           |                      | `thead`      | The headers.                                                                                |
| `body`             | `rows`               | `tbody`      | The rows.                                                                                   |
| `head`             | `columns`            | `th`         | The header of a column.                                                                     |
| `headContent`      |                      | `div`        | What a header holds, on one line.                                                           |
| `sortTrigger`      | `sort`               | `button`     | Sorts by the column.                                                                        |
| `headText`         | `header`             | `span`       | The name of a column.                                                                       |
| `sortIcon`         | `sort`               | `svg`        | Which way the rows are sorted.                                                              |
| `columnTrigger`    | `onLayoutChange`     | `button`     | Opens the menu of a column.                                                                 |
| `resizeHandle`     | `onLayoutChange`     | `span`       | The edge of a header, which the user drags.                                                 |
| `row`              | `rows`               | `tr`         | A row.                                                                                      |
| `cell`             | `columns`            | `td` or `th` | A cell. The title of a row is its header.                                                   |
| `check`            | `selected`           | `span`       | The checkbox of a row, or of the page.                                                      |
| `hiddenInput`      | `selected`           | `input`      | The native checkbox.                                                                        |
| `bone`             |                      | `span`       | A placeholder, while the first rows are on their way.                                       |
| `filler`           |                      | `td`         | An empty column that takes the width left over, once the user has chosen one.               |
| `noticeCell`       | `empty` or `error`   | `td`         | The cell that stands in place of the rows.                                                  |
| `notice`           | `empty` or `error`   | `div`        | What it says, and the button under it.                                                      |
| `noticeTitle`      | `words.failed`       | `strong`     | The title of an error, or of a page that is gone.                                           |
| `spacer`           |                      | `tr`         | In a [VirtualDataTable](virtual-data-table.md), the room of the rows that are out of sight. |
| `more`             | `more`               | `div`        | In a [VirtualDataTable](virtual-data-table.md), what its last row says.                     |
| `footer`           |                      | `div`        | What stands under the rows.                                                                 |
| `range`            | `words.range`        | `span`       | Which rows are shown, and how many there are.                                               |
| `rangeBusy`        | `busy`               | `span`       | A spinner beside them, while the next are on their way.                                     |
| `pageSize`         | `pageSizes`          | `div`        | The menu of the page sizes.                                                                 |
| `pages`            | `rowCount`           | `nav`        | The pages: a [Pagination](pagination.md), with parts of its own.                            |
| `cursorPages`      | `pages`              | `nav`        | The two arrows of a server that pages by cursor.                                            |
| `selection`        | `selected`           | `fieldset`   | The bar at the foot of the table while rows are selected, in sight as the page scrolls.     |
| `selectionText`    | `words.selected`     | `span`       | How many are selected.                                                                      |
| `selectionPage`    | `words.selectPage`   | `span`       | Selects the page, in a narrow container.                                                    |
| `selectionActions` | `bulkActions`        | `div`        | Your actions.                                                                               |

```tsx
<DataTable
  label="…"
  columns={COLUMNS}
  query={query}
  onQueryChange={setQuery}
  rows={rows}
  rowCount={rowCount}
  rowId={(row) => row.id}
  rowName={(row) => row.name}
  empty="…"
  words={WORDS}
/>
```

</Anatomy>

## Usage

```tsx
"use client";

import { COLUMNS, FIRST } from "./orders.ts";
import { DataTable, queryRows } from "@lynstack/gom-react/data-table";
import type { Order } from "./orders.ts";
import { WORDS } from "./words.ts";
import { useState } from "react";

function Orders({ orders }: { orders: readonly Order[] }) {
  const [query, setQuery] = useState(FIRST);
  const { rowCount, rows } = queryRows(orders, COLUMNS, query);
  return (
    <DataTable
      columns={COLUMNS}
      empty="No order matches."
      label="Orders"
      onQueryChange={setQuery}
      query={query}
      rowCount={rowCount}
      rowId={(order) => order.id}
      rowName={(order) => order.customer}
      rows={rows}
      words={WORDS}
    />
  );
}
```

The [query](#the-query), the columns and the [words](#words) are in
modules of their own, which the examples of this page show in full.

- **The query is the one thing your app keeps.** `query` is a plain
  object: `search`, `filters`, `sort`, `page`, `pageSize` and `cursor`.
  Each thing that the user does calls `onQueryChange` once, with the next
  query. Keep it in state or in the address of the page.
- **Answer it from a server or from an array.** Ask your server for it
  ([From a server](#from-a-server)), or give it to `queryRows` with the
  rows that your app has. The table is the same.
- **Write the columns outside the component**, or in `useMemo`. With a
  new array on each render, every row is rendered again. The table warns
  of it in development. The same is true of the rows that `queryRows` is
  given.
- **One column is the title**, `narrow: "title"`. It names its row, leads
  it in a list, and stays in sight when the table scrolls.
- **A column sorts when it has `sort`**, which holds what each order is
  called. The list shows those words, and a screen reader hears them.
- **Write the words once** for the whole app, and pass the same object to
  each table ([Words](#words)).
- `ref`, `id` and the `data-*` attributes go to the root, a `<div>`.

### When to use

- For many rows of the same kind, which the user looks through, compares
  or acts on: orders, customers, files.
- For rows on a server, of which the app never holds more than a page.

### When not to use

- For a few rows that are only read, use a [Table](table.md).
- For a log that the user scrolls through with no pages, use a
  [VirtualDataTable](virtual-data-table.md).
- For a choice of one among many, use a [Combobox](combobox.md).

### Do and don't

<Rules>

<Do example="data-table/a-shop">

**Do** put the column that tells one row from another first, and make it
the title: the user finds a row by it, and a screen reader names the row
by it.

</Do>

<Dont example="data-table/a-few-rows">

**Don't** use it for a few rows. A search and sorting over three rows are
more to read than the rows.

</Dont>

</Rules>

## Examples

They import two files of their own: `./words.ts`, every word of the
table ([Words](#words)), and `./orders.ts`, the rows, the columns and the
first query ([Rows and columns](#rows-and-columns)).

### From a server

Ask for the rows each time `query` changes, and pass `busy` until the
answer is here. Keep passing the rows of the last answer: they stay
usable, and nothing jumps.

<Example name="data-table/from-a-server">

```tsx
"use client";

import { COLUMNS, FIRST, ORDERS } from "./orders.ts";
import { DataTable, queryRows } from "@lynstack/gom-react/data-table";
import type {
  DataTableAnswer,
  DataTableQuery,
} from "@lynstack/gom-react/data-table";
import { useEffect, useState } from "react";
import type { Order } from "./orders.ts";
import type { ReactNode } from "react";
import { WORDS } from "./words.ts";

/** How long the server of this example takes, in ms. */
const TAKES_MS = 700;

/** Stands in for your server: `fetch("/api/orders", …)`. */
function askServer(
  query: DataTableQuery,
  answer: (orders: DataTableAnswer<Order>) => void,
): () => void {
  const wait = setTimeout(() => {
    answer(queryRows(ORDERS, COLUMNS, query));
  }, TAKES_MS);
  return () => {
    clearTimeout(wait);
  };
}

/** Each change is one query. The rows of the last answer stay until the next is here. */
function DataTableFromAServer(): ReactNode {
  const [query, setQuery] = useState(FIRST);
  const [orders, setOrders] = useState<DataTableAnswer<Order>>();
  const [answered, setAnswered] = useState<DataTableQuery>();

  useEffect(
    () =>
      askServer(query, (answer) => {
        setOrders(answer);
        setAnswered(query);
      }),
    [query],
  );

  return (
    <DataTable
      busy={answered !== query}
      columns={COLUMNS}
      empty="No order matches."
      label="Orders on a server"
      onQueryChange={setQuery}
      query={query}
      rowCount={orders?.rowCount}
      rowId={(order) => order.id}
      rowName={(order) => `${order.customer}, ${order.item}`}
      rows={orders?.rows}
      words={WORDS}
    />
  );
}

export { DataTableFromAServer };
```

</Example>

With a library that fetches, such as TanStack Query, the query is the key:

```tsx
const orders = useQuery({
  queryKey: ["orders", query],
  queryFn: () => fetchOrders(query),
  placeholderData: keepPreviousData,
});

<DataTable
  busy={orders.isFetching}
  error={orders.error?.message}
  onRetry={orders.refetch}
  rowCount={orders.data?.total}
  rows={orders.data?.rows}
  …
/>;
```

What `rows`, `busy` and `error` come to:

| `rows`                | And     | The table shows                                                             |
| --------------------- | ------- | --------------------------------------------------------------------------- |
| `undefined`           |         | A placeholder for each row of a page                                        |
| `undefined`           | `error` | The error in place of the rows, with "Try again" when there is an `onRetry` |
| Some                  | `busy`  | The rows, and after 200 ms a line that moves over them                      |
| Some                  | `error` | The rows, under a banner with the error                                     |
| `[]`                  |         | `empty`                                                                     |
| `[]`, on a later page |         | That the page has no rows left, and a button to the last one                |

Three things are the server's to get right:

- **End each order with the id**: `order by total desc, id`. Without it
  two orders of the same total can change places between two pages, and
  the user sees one twice and the other never.
- **Sort words in the language of the user.** In PostgreSQL,
  `order by customer collate "vi-x-icu"` puts "Ân" and "Đức" where a
  Vietnamese reader looks for them.
- **Act on every row that matches from the search and the filters** that
  the selection holds ([Selecting rows](#selecting-rows)), never from the
  page.

### Selecting rows

Pass `selected` and `onSelectedChange`, and each row has a checkbox.
Selected rows stay selected on other pages and under another search. With
<kbd>Shift</kbd>, a press selects every row from the last one pressed.

With `selectAll="matching"`, the user who has selected the page can then
select every row that matches, on pages that were never loaded too.

<Example name="data-table/selecting">

```tsx
"use client";

import { COLUMNS, FIRST, ORDERS } from "./orders.ts";
import {
  DataTable,
  NOTHING_SELECTED,
  queryRows,
  selectedRows,
} from "@lynstack/gom-react/data-table";
import { Button } from "@lynstack/gom-react/button";
import type { DataTableSelection } from "@lynstack/gom-react/data-table";
import type { Order } from "./orders.ts";
import type { ReactNode } from "react";
import { WORDS } from "./words.ts";
import { useState } from "react";

function idOf(order: Order): string {
  return order.id;
}

/** What the bar of the selected orders holds. */
function deleteButton(remove: () => void): ReactNode {
  return (
    <Button onClick={remove} size="sm" variant="destructive">
      Delete
    </Button>
  );
}

/** Select the page, then every order that matches, and delete them. */
function DataTableSelecting(): ReactNode {
  const [orders, setOrders] = useState(ORDERS);
  const [query, setQuery] = useState(FIRST);
  const [selected, setSelected] =
    useState<DataTableSelection>(NOTHING_SELECTED);
  const { rowCount, rows } = queryRows(orders, COLUMNS, query);

  function remove(selection: DataTableSelection): void {
    const gone = new Set(
      selectedRows(orders, { columns: COLUMNS, rowId: idOf, selection }),
    );
    setOrders(orders.filter((order) => !gone.has(order)));
    setSelected(NOTHING_SELECTED);
  }

  return (
    <DataTable
      bulkActions={(selection): ReactNode =>
        deleteButton(() => {
          remove(selection);
        })
      }
      columns={COLUMNS}
      empty="No order matches."
      label="Orders to select"
      onQueryChange={setQuery}
      onSelectedChange={setSelected}
      query={query}
      rowCount={rowCount}
      rowId={idOf}
      rowName={(order) => `${order.customer}, ${order.item}`}
      rows={rows}
      selectAll="matching"
      selected={selected}
      words={WORDS}
    />
  );
}

export { DataTableSelecting };
```

</Example>

The selection is plain data, and has one of two forms:

```ts
const some = { kind: "rows", ids: ["1057", "1041"] };

const all = {
  kind: "matching",
  match: { search: "teapot", filters: { status: "Paid" } },
  except: ["1057"],
};
```

- For rows that your app holds, `selectedRows` gives the rows of either.
- A server is sent the selection itself: the search and the filters, and
  the ids that the user left out. Send the count that `bulkActions` is
  given too, so that the server can refuse when the rows have changed
  since the user looked.
- To ask before deleting, and to say where focus goes once the bar is
  gone, see [Delete the selected rows](../guides/patterns.md#delete-the-selected-rows).
- "Every row that matches" belongs to its search and its filters. Under
  others nothing is selected, so the user never deletes rows that they did
  not see counted.

### Your own filters

Put the controls in `toolbar`, and change their part of the query with
`changeQuery`, which goes back to the first page. It puts the `filters`
that you give in place of all of them: with more than one filter, pass
`{ ...query.filters, status }`. The search field and the buttons beside
it have the size `compact`, 36 px, and a fill with no border: give your
controls `size="compact"` too, with `secondary` on a Button and `muted`
on a SegmentedControl.

<Example name="data-table/filters">

```tsx
"use client";

import { COLUMNS, FIRST, ORDERS } from "./orders.ts";
import {
  DataTable,
  changeQuery,
  queryRows,
} from "@lynstack/gom-react/data-table";
import type { DataTableQuery } from "@lynstack/gom-react/data-table";
import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { WORDS } from "./words.ts";
import { useState } from "react";

/** What the user can filter the orders by. One that is `undefined` filters nothing. */
interface Filters {
  readonly status?: string | undefined;
}

/** Your own controls stand beside the search, and change the query with `changeQuery`. */
function DataTableFilters(): ReactNode {
  const [query, setQuery] = useState<DataTableQuery<Filters>>(FIRST);
  const { rowCount, rows } = queryRows(ORDERS, COLUMNS, query);
  return (
    <DataTable
      columns={COLUMNS}
      empty="No order matches."
      label="Orders by status"
      onQueryChange={setQuery}
      query={query}
      rowCount={rowCount}
      rowId={(order) => order.id}
      rowName={(order) => `${order.customer}, ${order.item}`}
      rows={rows}
      toolbar={
        <SegmentedControl
          label="Status"
          labelHidden
          onValueChange={(value) => {
            const status = value === "all" ? undefined : value;
            setQuery(changeQuery(query, { filters: { status } }));
          }}
          options={[
            { label: "All", value: "all" },
            { label: "Paid", value: "Paid" },
            { label: "Waiting", value: "Waiting" },
          ]}
          size="compact"
          value={query.filters.status ?? "all"}
          variant="muted"
        />
      }
      words={WORDS}
    />
  );
}

export { DataTableFilters };
```

</Example>

`queryRows` asks the column with the id of the filter, by its `filter`.

### Columns that the user arranges

With `layout` and `onLayoutChange`, each header has a menu and an edge to
drag. The user hides, pins and widens columns. The layout is plain data:
save it where the user should find it again. `{}` is as the columns say.

<Example name="data-table/arranging">

```tsx
"use client";

import { COLUMNS, FIRST, ORDERS } from "./orders.ts";
import { DataTable, queryRows } from "@lynstack/gom-react/data-table";
import type { DataTableLayout } from "@lynstack/gom-react/data-table";
import type { ReactNode } from "react";
import { WORDS } from "./words.ts";
import { useState } from "react";

/** The total stays in sight at the end. `{}` leaves the columns as they are written. */
const SAVED: DataTableLayout = {
  pinned: { end: ["total"], start: ["customer"] },
};

/** Drag the edge of a header, or open its menu. Save the layout where it should last. */
function DataTableArranging(): ReactNode {
  const [layout, setLayout] = useState(SAVED);
  const [query, setQuery] = useState(FIRST);
  const { rowCount, rows } = queryRows(ORDERS, COLUMNS, query);
  return (
    <DataTable
      columns={COLUMNS}
      empty="No order matches."
      label="Orders, with columns to arrange"
      layout={layout}
      narrow="scroll"
      onLayoutChange={setLayout}
      onQueryChange={setQuery}
      query={query}
      rowCount={rowCount}
      rowId={(order) => order.id}
      rowName={(order) => `${order.customer}, ${order.item}`}
      rows={rows}
      words={WORDS}
    />
  );
}

export { DataTableArranging };
```

</Example>

- A double press on an edge fits the column to its words, and
  <kbd>Esc</kbd> gives the width back during a drag. All of it is in the
  menu too, for the keyboard and for touch.
- Any number of columns can be pinned to either side. At least 240 px is
  left to scroll: where the pinned columns leave less, the inner ones
  scroll with the others until there is room.
- In a list there are no columns to pin or widen, so only hiding is
  offered.

### Pages by cursor

Pass `pages` in place of `rowCount` when your server says only where the
next page starts. The user then has two arrows, and the `cursor` comes back
in the query.

<Example name="data-table/cursors-of-a-server">

```tsx
"use client";

import { COLUMNS, FIRST, ORDERS } from "./orders.ts";
import { DataTable, queryRows } from "@lynstack/gom-react/data-table";
import type { ReactNode } from "react";
import { WORDS } from "./words.ts";
import { useState } from "react";

/** A server that pages by cursor says where the next page starts, and need not count its rows. */
function DataTableCursorsOfAServer(): ReactNode {
  const [query, setQuery] = useState(FIRST);
  const { rows } = queryRows(ORDERS, COLUMNS, {
    ...query,
    page: 1,
    pageSize: ORDERS.length,
  });
  const from = Number(query.cursor ?? 0);
  const to = from + query.pageSize;
  return (
    <DataTable
      columns={COLUMNS}
      empty="No order yet."
      label="Orders by cursor"
      onQueryChange={setQuery}
      pages={{
        next: to < rows.length ? `${to}` : undefined,
        previous: `${Math.max(from - query.pageSize, 0)}`,
      }}
      query={query}
      rowId={(order) => order.id}
      rowName={(order) => `${order.customer}, ${order.item}`}
      rows={rows.slice(from, to)}
      words={WORDS}
    />
  );
}

export { DataTableCursorsOfAServer };
```

</Example>

### In a narrow container

Under 640 px the table becomes a list of its rows. `narrow` of each column
says where it stands: `title`, `aside`, `meta` or `detail`. With
`narrow="scroll"` it stays a table, and scrolls beside its title: better
where the user compares numbers from row to row. It follows the container
and not the screen.

<Example name="data-table/in-a-narrow-place">

```tsx
"use client";

import { COLUMNS, FIRST, ORDERS } from "./orders.ts";
import { DataTable, queryRows } from "@lynstack/gom-react/data-table";
import type { ReactNode } from "react";
import { WORDS } from "./words.ts";
import { useState } from "react";

/** What a table can become where it is under 640 px. */
const CHOICES = [
  { label: "Orders, as a list", narrow: "list" },
  { label: "Orders, which scroll", narrow: "scroll" },
] as const;

/** How many orders each shows. */
const PAGE_SIZE = 3;

/** In a narrow place: a list of the rows, or the same table, which scrolls beside its first column. */
function DataTableInANarrowPlace(): ReactNode {
  const [query, setQuery] = useState({ ...FIRST, pageSize: PAGE_SIZE });
  const { rowCount, rows } = queryRows(ORDERS, COLUMNS, query);
  return (
    <div className="grid w-full max-w-90 gap-8">
      {CHOICES.map(({ label, narrow }) => (
        <DataTable
          columns={COLUMNS}
          empty="No order matches."
          key={narrow}
          label={label}
          narrow={narrow}
          onQueryChange={setQuery}
          query={query}
          rowCount={rowCount}
          rowId={(order) => order.id}
          rowName={(order) => `${order.customer}, ${order.item}`}
          rows={rows}
          words={WORDS}
        />
      ))}
    </div>
  );
}

export { DataTableInANarrowPlace };
```

</Example>

## Words

The table has no text of its own. The examples import theirs from
`./words.ts`, as an app writes them once for all its tables:

<Source name="data-table/words">

```ts
import type { DataTableWords } from "@lynstack/gom-react/data-table";

/** A whole number, as English writes it. */
function numberOf(value: number): string {
  return value.toLocaleString("en-US");
}

/** Every word of the tables of an app, which writes them once. */
const WORDS: DataTableWords = {
  actions: "Actions",
  clear: "Clear selection",
  columnMenu: (column) => `${column} options`,
  columnPinned: (column, side) =>
    side === undefined
      ? `${column} is not pinned`
      : `${column} is pinned to the ${side === "start" ? "left" : "right"}`,
  columnWidth: (column, width) => `${column} is ${width} px wide`,
  columns: "Columns",
  failed: "The orders could not be loaded",
  fit: "Fit to content",
  hide: "Hide column",
  lastPage: "Go to the last page",
  narrower: "Narrower",
  next: "Next page",
  noRows: "No orders",
  page: (page) => `Page ${page}`,
  pageGone: "This page has no rows left",
  pageSize: (rows) => `${rows} per page`,
  pageSizes: "Rows per page",
  pages: (table) => `Pages of ${table}`,
  pin: "Pin column",
  pinEnd: "To the right",
  pinNone: "Not pinned",
  pinStart: "To the left",
  previous: "Previous page",
  range: ({ from, rowCount, to }) =>
    rowCount === undefined
      ? `${numberOf(from)}–${numberOf(to)}`
      : `${numberOf(from)}–${numberOf(to)} of ${numberOf(rowCount)}`,
  resetColumns: "Reset columns",
  retry: "Try again",
  rowActions: (row) => `Actions for ${row}`,
  search: "Search orders",
  searchPlaceholder: "Customer or item",
  selectAll: (rowCount) =>
    rowCount === undefined
      ? "Select every order that matches"
      : `Select all ${numberOf(rowCount)}`,
  selectPage: "Select this page",
  selectRow: (row) => `Select ${row}`,
  selected: (count, elsewhere) =>
    elsewhere === 0
      ? `${numberOf(count)} selected`
      : `${numberOf(count)} selected, ${numberOf(elsewhere)} on other pages`,
  selectedAll: (count, rowCount) =>
    count === undefined || rowCount === undefined
      ? "Every order that matches is selected"
      : `${numberOf(count)} of ${numberOf(rowCount)} selected`,
  selection: "Selected orders",
  sort: "Sort",
  wider: "Wider",
};

export { WORDS };
```

</Source>

## Rows and columns

The examples import their rows, their columns and their first query from
`./orders.ts`:

<Source name="data-table/orders">

```ts
import type {
  DataTableColumn,
  DataTableQuery,
} from "@lynstack/gom-react/data-table";

/** An order of a pottery shop. */
interface Order {
  readonly customer: string;
  readonly date: string;
  readonly id: string;
  readonly item: string;
  readonly status: string;
  readonly total: number;
}

const CUSTOMERS = ["Mai Trần", "Jonas Weber", "Ana Costa", "Hải Nguyễn"];
const ITEMS = ["Teapot", "Rice bowl", "Lotus plate"];
const STATUSES = ["Paid", "Shipped", "Waiting", "Paid", "Refunded"];

/** How many orders the shop has. */
const COUNT = 58;
/** The number of the newest order. */
const NEWEST = 1058;
const DAY_MS = 86_400_000;
/** How many letters of a time its day takes. */
const DAY = "2026-12-28".length;
const LAST_DAY = Date.parse("2026-12-28");
/** What makes the totals differ, in dollars. */
const PRICES = { least: 18, most: 240, step: 37 } as const;

/** The orders of the shop, the newest first. */
const ORDERS: readonly Order[] = Array.from(
  { length: COUNT },
  (_none: unknown, at: number) => ({
    customer: CUSTOMERS[at % CUSTOMERS.length] ?? "",
    date: new Date(LAST_DAY - at * DAY_MS).toISOString().slice(0, DAY),
    id: `${NEWEST - at}`,
    item: ITEMS[at % ITEMS.length] ?? "",
    status: STATUSES[at % STATUSES.length] ?? "",
    total: PRICES.least + ((at * PRICES.step) % PRICES.most),
  }),
);

/** The columns. They are outside the component, so that they are the same array on every render. */
const COLUMNS: readonly DataTableColumn<Order>[] = [
  {
    header: "Customer",
    id: "customer",
    narrow: "title",
    searchable: true,
    sort: { ascending: "A to Z", descending: "Z to A" },
    value: (order) => order.customer,
    width: 130,
  },
  {
    header: "Item",
    id: "item",
    narrow: "meta",
    searchable: true,
    value: (order) => order.item,
    width: 108,
  },
  {
    filter: (order, status: string) => order.status === status,
    header: "Status",
    id: "status",
    value: (order) => order.status,
    width: 90,
  },
  {
    header: "Date",
    id: "date",
    sort: {
      ascending: "Oldest first",
      descending: "Newest first",
      first: "descending",
    },
    value: (order) => order.date,
    width: 112,
  },
  {
    cell: (order) => `$${order.total}`,
    header: "Total",
    id: "total",
    narrow: "aside",
    numeric: true,
    sort: {
      ascending: "Lowest first",
      descending: "Highest first",
      first: "descending",
    },
    value: (order) => order.total,
    width: 80,
  },
];

/** What a table asks for when it opens. */
const FIRST: DataTableQuery = {
  filters: {},
  page: 1,
  pageSize: 5,
  search: "",
  sort: { column: "date", direction: "descending" },
};

export { COLUMNS, FIRST, ORDERS };
export type { Order };
```

</Source>

## Props

<Props of="DataTableProps">

| Prop               | Type                                                                                   | Default  | Description                                                                                                                                                                                                                                                      |
| ------------------ | -------------------------------------------------------------------------------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pages`            | `DataTableCursors`                                                                     | —        | The cursors of the pages beside this one, for a server that pages by cursor: `{ next, previous }`, whose `next` is `undefined` on the last page. The table then shows two arrows in place of the numbers of the pages, and hands the cursor back in the `query`. |
| `pageSizes`        | `readonly number[]`                                                                    | —        | The page sizes that the user can choose from. Left out, the size stays as the `query` says.                                                                                                                                                                      |
| `words`            | `DataTableWords`                                                                       | Required | Every word that the table says.                                                                                                                                                                                                                                  |
| `label`            | `string`                                                                               | Required | The accessible name of the table, which is not shown: "Orders".                                                                                                                                                                                                  |
| `columns`          | `readonly DataTableColumn<Row>[]`                                                      | Required | The columns, in the order they stand. Keep the array out of the component, or in `useMemo`: with a new one on each render every row is drawn again. The table warns of it in development.                                                                        |
| `rowId`            | `(row: Row) => string`                                                                 | Required | The id of a row, which a selection holds. No other row has it.                                                                                                                                                                                                   |
| `rowName`          | `(row: Row) => string`                                                                 | Required | The name of a row, by which a screen reader tells its checkbox and its menu from the others.                                                                                                                                                                     |
| `query`            | `DataTableQuery<Filters>`                                                              | Required | What the table asks for. It shows the search, the order and the page of it.                                                                                                                                                                                      |
| `onQueryChange`    | `(query: DataTableQuery<Filters>) => void`                                             | Required | Called once with the next query when the user searches, sorts or turns a page. Set `query` from it, and ask your server for it, or `queryRows`.                                                                                                                  |
| `rows`             | `readonly Row[] \| undefined`                                                          | Required | The rows that answer the query. With neither rows nor an error the table is loading, and shows a placeholder for each. While the next answer is on its way, keep the rows of the last one.                                                                       |
| `rowCount`         | `number`                                                                               | —        | How many rows match the query in all. `undefined` where the server does not count them.                                                                                                                                                                          |
| `busy`             | `boolean`                                                                              | `false`  | Whether the next answer is on its way. The rows stay usable, and a line runs over them once it has taken 200 ms.                                                                                                                                                 |
| `error`            | `ReactNode`                                                                            | —        | What went wrong, in the words of the app. It stands in place of the rows, or over them where there are some.                                                                                                                                                     |
| `onRetry`          | `() => void`                                                                           | —        | Called when the user presses "Try again" beside the error. Left out, there is no such button.                                                                                                                                                                    |
| `selected`         | `DataTableSelection<Filters>`                                                          | —        | Which rows are selected. With it each row has a checkbox. Start from `NOTHING_SELECTED`, and pass it together with `onSelectedChange`.                                                                                                                           |
| `onSelectedChange` | `(selected: DataTableSelection<Filters>) => void`                                      | —        | Called with the next selection when the user changes it. Set `selected` from it.                                                                                                                                                                                 |
| `selectAll`        | `"matching" \| "page"`                                                                 | `"page"` | What the user can select at once: the rows of the `page`, or then every row that matches too, for a server that can act on a search and its filters.                                                                                                             |
| `bulkActions`      | `( selection: DataTableSelection<Filters>, count: number \| undefined, ) => ReactNode` | —        | The actions of the selected rows, as buttons in a bar that stands under the table while some are. It is given the selection, and how many rows it holds: `undefined` for all that match where the server does not count them.                                    |
| `layout`           | `DataTableLayout`                                                                      | —        | How the user arranged the columns: hidden ones, widths and pins. `{}` is as the columns say.                                                                                                                                                                     |
| `onLayoutChange`   | `(layout: DataTableLayout) => void`                                                    | —        | Called with the next layout when the user arranges the columns. Set `layout` from it, and save it if it should last. With it each header has a menu and an edge to drag.                                                                                         |
| `toolbar`          | `ReactNode`                                                                            | —        | Your own controls beside the search field, such as filters. Change their part of the query with `changeQuery`.                                                                                                                                                   |
| `rowActions`       | `(row: Row) => ReactNode`                                                              | —        | The `MenuItem`s of the menu of a row. Left out, the rows have none. They are drawn when the menu opens.                                                                                                                                                          |
| `empty`            | `ReactNode`                                                                            | Required | What stands in place of the rows when none match, or there are none yet: a few words, and a button that helps.                                                                                                                                                   |
| `narrow`           | `"list" \| "scroll"`                                                                   | `"list"` | What the table becomes where it is narrower than 640 px: a `list` of its rows, or a table to `scroll` sideways with its title in sight.                                                                                                                          |
| `size`             | `"sm" \| "md"`                                                                         | `"md"`   | The height of a row on one line: 37 or 45 px.                                                                                                                                                                                                                    |
| `className`        | `string`                                                                               | —        | Classes for layout only: margin, greatest width, grid placement. The table is as wide as its container.                                                                                                                                                          |
| `id`               | `string`                                                                               | —        | The `id` of the root element. When omitted, it has none.                                                                                                                                                                                                         |
| `ref`              | `Ref<HTMLDivElement>`                                                                  | —        | A ref to the root element, a `<div>`.                                                                                                                                                                                                                            |
| `data-*`           | `boolean \| number \| string`                                                          | —        | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself.                                                        |

</Props>

`selected` needs `onSelectedChange`, `onLayoutChange` needs `layout`, and
the table needs `rowCount` or `pages`: without them it does not compile.

### The query

What `query` holds, and what `onQueryChange` is called with. It is a plain
object, so that your app can send it to a server or write it in an
address:

<Props of="DataTableQuery">

| Prop       | Type            | Default  | Description                                                                                             |
| ---------- | --------------- | -------- | ------------------------------------------------------------------------------------------------------- |
| `search`   | `string`        | Required | What the user typed, without the spaces around it. Empty when they look for nothing.                    |
| `filters`  | `Filters`       | Required | The values of the app's own filters, by the name of each. One that is `undefined` filters nothing.      |
| `sort`     | `DataTableSort` | —        | The order of the rows. Left out, it is the server's own.                                                |
| `page`     | `number`        | Required | The page, from 1.                                                                                       |
| `pageSize` | `number`        | Required | How many rows a page has.                                                                               |
| `cursor`   | `string`        | —        | Where the page starts, as the server named it, where the pages have cursors. Nothing on the first page. |

</Props>

`sort` is the `id` of a column with a direction,
`{ column: "date", direction: "descending" }`, or `"ascending"`.

### The columns

<Props of="DataTableColumn">

| Prop         | Type                                       | Default    | Description                                                                                                                                                                                                                   |
| ------------ | ------------------------------------------ | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`         | `string`                                   | Required   | The id of the column: what a query names it by, and a layout. No other column has it.                                                                                                                                         |
| `header`     | `string`                                   | Required   | The name of the column, shown in its header.                                                                                                                                                                                  |
| `value`      | `(row: Row) => DataTableValue`             | Required   | What the cell of a row holds, as it is sorted and searched. It is shown as it is where there is no `cell`.                                                                                                                    |
| `cell`       | `(row: Row) => Cell`                       | —          | What the cell of a row shows, when it is more than its value: a badge, a date as people write it.                                                                                                                             |
| `numeric`    | `boolean`                                  | `false`    | A column of numbers: at the end of its line, each digit as wide as the next.                                                                                                                                                  |
| `width`      | `number`                                   | `150`      | Its width in px, from 80 to 800, until the user chooses another. The columns share what is left of the table in these proportions.                                                                                            |
| `pin`        | `"end" \| "start"`                         | —          | The side it is pinned to, until the user chooses: it stays in sight while the others scroll. With no column pinned, the title is.                                                                                             |
| `sort`       | `DataTableColumnSort`                      | —          | Lets the user sort by it, and says what each order is called. Left out, the column does not sort.                                                                                                                             |
| `searchable` | `boolean`                                  | `false`    | Whether `queryRows` looks for the typed words in it. A server decides for itself.                                                                                                                                             |
| `filter`     | `(row: Row, value: never) => boolean`      | —          | Whether a row passes the filter of the same id as the column, for `queryRows`: `(order, statuses: Status[]) => statuses.includes(order.status)`.                                                                              |
| `narrow`     | `"aside" \| "detail" \| "meta" \| "title"` | `"detail"` | Where it stands in a row of the list that the table becomes under 640 px: `title` leads the row and names it, `aside` ends that line, `meta` runs under it, and `detail` is its name over its value. One column is the title. |

</Props>

### The functions

They are exported beside the component, and a server can call them:

| Function                                            | What it gives                                                                                                                                                          |
| --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `queryRows(rows, columns, query)`                   | The rows of the page and how many match, of rows that your app holds. Each typed word is looked for in the `searchable` columns, whatever its diacritics and its case. |
| `changeQuery(query, change)`                        | The query with another search, other filters or another order, from its first page.                                                                                    |
| `selectedRows(rows, { columns, rowId, selection })` | The rows that a selection stands for.                                                                                                                                  |
| `NOTHING_SELECTED`                                  | The selection to start from.                                                                                                                                           |

`dataTableRecipe`, exported beside them, takes `narrow`, `size`, `virtual`
and `classNames`, and returns the class names of each part.

## Keyboard interactions

| Key                                 | Action                                                                            |
| ----------------------------------- | --------------------------------------------------------------------------------- |
| <kbd>Tab</kbd>                      | Moves focus to the next control: the search, a header, a checkbox, a menu, a page |
| <kbd>Enter</kbd>                    | In the search, asks at once. On a control, presses it                             |
| <kbd>Space</kbd>                    | Selects or clears a row                                                           |
| <kbd>Shift</kbd> + <kbd>Space</kbd> | Selects every row from the last one pressed                                       |
| <kbd>Esc</kbd>                      | Closes a menu, or gives back the width of a column that is being dragged          |
| <kbd>←</kbd> <kbd>→</kbd>           | Scroll the table sideways, when it has focus                                      |

## Accessibility

Accessibility (a11y) of the data table:

- **A native table**, named by `label`. The title of each row is its
  header. `aria-rowcount` and `aria-rowindex` say where the page stands in
  all the rows, and `aria-sort` which column sorts them.
- **The roles stay in a list.** CSS that makes a list of a table takes its
  roles away in some browsers, so each is written out.
- **What changed is said once it is here**: the order and the rows, "Total:
  Highest first. 1–25 of 1,204", that no row matches, or that they failed.
- **No drag is needed** (WCAG 2.5.7): the menu of a header does all that
  its edge does.
- **Focus is kept.** It goes back to the button of a menu that closes. When
  a menu hides its column, it goes to the button that shows it again, and
  when it deletes its row, to the row that took its place.
- **Each name tells its row**: "Select Mai Trần", "Actions for Mai Trần",
  from `rowName`.
- **Target size.** On touch screens each control is at least 44 px.
- **Reduced motion.** The line over the rows stands still.

Automated tests cover the roles and names, the keys, the focus after each
menu, the drag of an edge with a mouse, both narrow forms and axe on every
state. No screen reader was tried.

### Limitations

- Columns cannot be reordered by dragging. There are no groups of rows, no
  rows that open, no editing in a cell, and no sorting by two columns.
- Every column of a table has one header. There is no header over two.
- Past about 10,000 rows, `queryRows` takes long enough to be felt on a
  slow phone. Let a server answer.
- A single row cannot be made unselectable: with a selection, every row
  has its checkbox.
- There is no right-to-left support.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Props](../architecture.md#props-or-parts): the app passes columns, rows
and words. The recipe is `@lynstack/gom-core/data-table`, and the component
`@lynstack/gom-react/data-table`. [VirtualDataTable](virtual-data-table.md)
wears the same recipe and is made of the same parts.

What the table works out is in the core, as plain functions: the query, the
selection, the widths and pins, the drag of an edge, and `queryRows`. No
table library is used: a server sorts, searches and pages, and what is left
is the query and a selection that can say "all but these".

- **Widths are custom properties** of the `<table>`, `--column-0` and on,
  which its headers read. A drag writes them there, so no row is
  rendered, and the app hears once, at the end.
- **A row renders its cells again only when its data or the columns
  change**, so a press on one checkbox renders one row's checkbox.
- **All the menus are one menu**, rendered when it opens. A row pays for a
  button.

### Size

| What                  | `sm`   | `md`   | Coarse pointer |
| --------------------- | ------ | ------ | -------------- |
| A row on one line     | 37 px  | 45 px  | 44 px at least |
| The header            | 38 px  | 38 px  | Unchanged      |
| The search field      | 36 px  | 36 px  | 44 px          |
| A column, from and to | 80 px  | 80 px  | Unchanged      |
|                       | 800 px | 800 px |                |
| The checkbox's column | 48 px  | 48 px  | Unchanged      |
| The menu's column     | 56 px  | 56 px  | Unchanged      |

One frame holds the toolbar, the rows and what stands under them. Its
corner is 16 px, and what it holds starts 16 px from its edge. The text
is 14 px, 12 px in the header and for the details of a list.

### Colors

|                          | Background             | Text                 |
| ------------------------ | ---------------------- | -------------------- |
| Row                      | `card`                 | `card-foreground`    |
| Hovered row              | `muted/50` on `card`   | `card-foreground`    |
| Selected row             | `primary/10` on `card` | `card-foreground`    |
| Header                   | `muted/50` on `card`   | `muted-foreground`   |
| The header that sorts    | `muted/50` on `card`   | `foreground`         |
| The search field         | `muted`                | `foreground`         |
| The bar of the selection | `popover`              | `popover-foreground` |
| The line while busy      | `primary`              |                      |

A pinned cell lays the tint of its row on `card`, so nothing shows
through it. The search field has no border: its icon and its placeholder,
`muted-foreground`, tell it apart, and forced colors draws its edge.

The header is quiet until it is used. Only the column that sorts has an
arrow, and the lines between the columns, which the user drags, show while
the pointer is over the header. On a coarse pointer both are always there.

### States

Of the [states](../foundations/states.md), those that apply: hovered,
focused, selected, loading, and invalid, which is an error in place of the
rows or over them.

### Motion

The line over the rows appears after 200 ms and moves for as long as the
answer is awaited. With reduced motion it is a still line.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `data-table/a-shop`, `data-table/from-a-server`,
  `data-table/selecting`, `data-table/filters`, `data-table/arranging`,
  `data-table/cursors-of-a-server`, `data-table/in-a-narrow-place`, and
  `data-table/a-few-rows`, what not to do;
- `data-table/orders`, `data-table/small`, `data-table/selected`,
  `data-table/arranged` and `data-table/scrolls`, with all that the user can
  do;
- `data-table/server`, which counts what it is asked;
- `data-table/loading`, `data-table/busy`, `data-table/failed`,
  `data-table/stale`, `data-table/empty` and `data-table/past-the-last`, each
  answer of a server;
- `data-table/cursors`, on the first page of a server that does not count.

</Spec>

</Views>
