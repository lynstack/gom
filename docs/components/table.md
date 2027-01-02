# Table

A table shows data in rows and columns, to be read and compared:
invoices, costs, devices. It is the browser's own `<table>`, styled.

<Import of="table">

```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@lynstack/gom-react/table";
```

</Import>

<Views>

<Guide>

<Example name="table/invoices">

```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@lynstack/gom-react/table";
import { Badge } from "@lynstack/gom-react/badge";
import type { ReactNode } from "react";

/** An invoice, as your app has it. */
interface Invoice {
  readonly amount: string;
  readonly client: string;
  readonly id: string;
  readonly paid: boolean;
}

const INVOICES: readonly Invoice[] = [
  { amount: "$1,250.00", client: "Northwind", id: "INV-104", paid: true },
  { amount: "$84.50", client: "Blue Heron Books", id: "INV-103", paid: false },
  { amount: "$12,400.00", client: "Atelier Lune", id: "INV-102", paid: true },
];

/** The names of the columns. */
function columns(): ReactNode {
  return (
    <TableRow>
      <TableHead>Number</TableHead>
      <TableHead className="min-w-40">Client</TableHead>
      <TableHead>Status</TableHead>
      <TableHead numeric>Amount</TableHead>
    </TableRow>
  );
}

/** The row of one invoice, which its number names. */
function rowOf(invoice: Invoice): ReactNode {
  const status = invoice.paid ? (
    <Badge variant="success">Paid</Badge>
  ) : (
    <Badge>Sent</Badge>
  );
  return (
    <TableRow key={invoice.id}>
      <TableHead className="whitespace-nowrap" scope="row">
        {invoice.id}
      </TableHead>
      <TableCell>{invoice.client}</TableCell>
      <TableCell>{status}</TableCell>
      <TableCell numeric>{invoice.amount}</TableCell>
    </TableRow>
  );
}

/** Invoices in a card: the amounts line up at the end, so that they compare at a glance. */
function TableInvoices(): ReactNode {
  return (
    <Table className="w-full" label="Invoices" variant="card">
      <TableHeader>{columns()}</TableHeader>
      <TableBody>
        {INVOICES.map((invoice: Invoice): ReactNode => rowOf(invoice))}
      </TableBody>
    </Table>
  );
}

export { TableInvoices };
```

</Example>

## Anatomy

A table has nine parts, and you write a component for most of them.
`TableRow`, a `<tr>`, has no style of its own.

<Anatomy of="table" example="table/totals">

| Part      | From            | Element   | Description                                                                |
| --------- | --------------- | --------- | -------------------------------------------------------------------------- |
| `root`    | `<Table>`       | `div`     | The box around the table, which scrolls. In a card, the card.              |
| `table`   |                 | `table`   | The table.                                                                 |
| `caption` |                 | `caption` | The line above the rows that holds the label.                              |
| `label`   | `label`         | `span`    | The name of the table. It stays in sight while the table scrolls sideways. |
| `header`  | `<TableHeader>` | `thead`   | The names of the columns.                                                  |
| `body`    | `<TableBody>`   | `tbody`   | The rows.                                                                  |
| `footer`  | `<TableFooter>` | `tfoot`   | The totals.                                                                |
| `head`    | `<TableHead>`   | `th`      | The name of a column, or of a row.                                         |
| `cell`    | `<TableCell>`   | `td`      | What a row says in one column.                                             |

```tsx
<Table label="…">
  <TableHeader>
    <TableRow>
      <TableHead>…</TableHead>
      <TableHead numeric>…</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableHead scope="row">…</TableHead>
      <TableCell numeric>…</TableCell>
    </TableRow>
  </TableBody>
  <TableFooter>…</TableFooter>
</Table>
```

</Anatomy>

## Usage

```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@lynstack/gom-react/table";

<Table label="Invoices">
  <TableHeader>
    <TableRow>
      <TableHead>Client</TableHead>
      <TableHead numeric>Amount</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableHead scope="row">Northwind</TableHead>
      <TableCell numeric>$1,250.00</TableCell>
    </TableRow>
  </TableBody>
</Table>;
```

- `label` names the table, and is required. Set `labelHidden` when a
  heading right above says the same.
- Name each row: make the cell that says what the row is about a
  `TableHead` with `scope="row"`. A screen reader reads it with each cell
  of the row.
- Set `numeric` on a column of numbers, on its `TableHead` and on each
  `TableCell`.
- A column is as wide as its content. Set a width with `className` on its
  `TableHead`: `w-40`, or `min-w-40` where the table may scroll.
- A table wider than its container scrolls sideways in itself. The page
  never does.
- Every part inside the table takes the native attributes of its element:
  `colSpan`, `aria-sort`, `onClick`. `Table` itself takes its own props
  alone.

### When to use

- For things that have the same few facts each, which the user compares
  or looks up: prices, dates, sizes.

### When not to use

- For things that are opened one at a time, use a list or
  [Cards](card.md).
- For layout, use CSS grid.
- For a list too long for one page, add a [Pagination](pagination.md).
- For rows that the user searches, sorts, filters, selects or pages
  through, use a [DataTable](data-table.md): this table only shows.

### Do and don't

<Rules>

<Do example="table/totals">

**Do** set `numeric` on amounts: their digits line up, so the largest is
seen at a glance.

</Do>

<Dont example="table/numbers-at-the-start">

**Don't** leave numbers at the start of the column, where $96.00 looks as
large as $1,850.00.

</Dont>

</Rules>

## Examples

### A header that stays in sight

In a card, give the table a greatest height with `className`. Its rows
then scroll under the names of the columns. `size="sm"` makes the rows
lower.

<Example name="table/sticky-header">

```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@lynstack/gom-react/table";
import type { ReactNode } from "react";

/** Each city, and how far its time is from UTC. */
const CITIES = [
  ["Amsterdam", "+1"],
  ["Bangkok", "+7"],
  ["Cairo", "+2"],
  ["Da Nang", "+7"],
  ["Edinburgh", "0"],
  ["Fukuoka", "+9"],
  ["Geneva", "+1"],
  ["Helsinki", "+2"],
  ["Istanbul", "+3"],
  ["Jakarta", "+7"],
] as const;

/** The row of one city. */
function rowOf(city: string, offset: string): ReactNode {
  return (
    <TableRow key={city}>
      <TableHead scope="row">{city}</TableHead>
      <TableCell numeric>{offset}</TableCell>
    </TableRow>
  );
}

/** The names of the columns. */
function columns(): ReactNode {
  return (
    <TableRow>
      <TableHead>City</TableHead>
      <TableHead numeric>Hours from UTC</TableHead>
    </TableRow>
  );
}

/** A card with a greatest height: its rows scroll, and the names of the columns stay in sight. */
function TableStickyHeader(): ReactNode {
  return (
    <Table
      className="max-h-60 w-full"
      label="Time zones"
      labelHidden
      size="sm"
      variant="card"
    >
      <TableHeader>{columns()}</TableHeader>
      <TableBody>
        {CITIES.map(([city, offset]): ReactNode => rowOf(city, offset))}
      </TableBody>
    </Table>
  );
}

export { TableStickyHeader };
```

</Example>

### With pages

The table shows the rows it is given. A [Pagination](pagination.md) under
it asks your app for others.

<Example name="table/with-pages">

```tsx
"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@lynstack/gom-react/table";
import { Pagination } from "@lynstack/gom-react/pagination";
import type { ReactNode } from "react";
import { useState } from "react";

const SONGS = 142;
const ON_A_PAGE = 4;

/** The row of one song. */
function rowOf(song: number): ReactNode {
  return (
    <TableRow key={song}>
      <TableHead scope="row">Song {song}</TableHead>
      <TableCell numeric>{song + ON_A_PAGE}:00</TableCell>
    </TableRow>
  );
}

/** The rows of one page: your app asks its server for them. */
function rowsOf(page: number): readonly ReactNode[] {
  const before = (page - 1) * ON_A_PAGE;
  const length = Math.min(ON_A_PAGE, SONGS - before);
  return Array.from({ length }, (_none: unknown, index: number): ReactNode =>
    rowOf(before + index + 1),
  );
}

/** The names of the columns. */
function columns(): ReactNode {
  return (
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead numeric>Length</TableHead>
    </TableRow>
  );
}

/** A long list in pages: the Pagination asks for a page, and your app renders its rows. */
function TableWithPages(): ReactNode {
  const [page, setPage] = useState(1);
  return (
    <div className="grid w-full gap-3">
      <Table label="Songs" variant="card">
        <TableHeader>{columns()}</TableHeader>
        <TableBody>{rowsOf(page)}</TableBody>
      </Table>
      <Pagination
        className="justify-end"
        label="Pages of songs"
        nextLabel="Next page"
        onPageChange={setPage}
        page={page}
        pageCount={Math.ceil(SONGS / ON_A_PAGE)}
        pageLabel={(one: number) => `Page ${one}`}
        previousLabel="Previous page"
      />
    </div>
  );
}

export { TableWithPages };
```

</Example>

### Loading

Put a [Skeleton](skeleton.md) in each cell, as many rows as you expect,
and mark the region `aria-busy`.

<Example name="table/loading">

```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@lynstack/gom-react/table";
import type { ReactNode } from "react";
import { Skeleton } from "@lynstack/gom-react/skeleton";

/** How wide the name of each client is, so that the rows look like rows. */
const WIDTHS = ["w-24", "w-20", "w-28"] as const;

/** A row that is loading: a placeholder in each cell, as tall as the text that replaces it. */
function rowOf(width: string): ReactNode {
  const amount = <Skeleton className="ms-auto w-16" />;
  return (
    <TableRow key={width}>
      <TableCell>
        <Skeleton className={width} />
      </TableCell>
      <TableCell numeric>{amount}</TableCell>
    </TableRow>
  );
}

/** The names of the columns. */
function columns(): ReactNode {
  return (
    <TableRow>
      <TableHead>Client</TableHead>
      <TableHead numeric>Amount</TableHead>
    </TableRow>
  );
}

/** A table that is loading: the names of its columns are known, and its rows are not. */
function TableLoading(): ReactNode {
  return (
    <div aria-busy="true" className="w-full">
      <p className="sr-only">Loading the payments…</p>
      <Table label="Payments" variant="card">
        <TableHeader>{columns()}</TableHeader>
        <TableBody>
          {WIDTHS.map((width: string): ReactNode => rowOf(width))}
        </TableBody>
      </Table>
    </div>
  );
}

export { TableLoading };
```

</Example>

### No rows

Keep the names of the columns, and say what is missing in one cell with
`colSpan`.

<Example name="table/empty">

```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@lynstack/gom-react/table";
import type { ReactNode } from "react";

/** The names of the columns. */
function columns(): ReactNode {
  return (
    <TableRow>
      <TableHead>Client</TableHead>
      <TableHead>Reason</TableHead>
      <TableHead numeric>Amount</TableHead>
    </TableRow>
  );
}

/** What stands in place of the rows: one cell, as wide as the three columns. */
function none(): ReactNode {
  return (
    <TableRow>
      <TableCell className="text-center" colSpan={3}>
        <p className="py-8 text-muted-foreground">No refunds yet.</p>
      </TableCell>
    </TableRow>
  );
}

/** A table with no rows yet: it says so under the names of its columns. */
function TableEmpty(): ReactNode {
  return (
    <Table className="w-full" label="Refunds" variant="card">
      <TableHeader>{columns()}</TableHeader>
      <TableBody>{none()}</TableBody>
    </Table>
  );
}

export { TableEmpty };
```

</Example>

## Props

### Props of Table

<Props of="TableProps">

| Prop          | Type                          | Default   | Description                                                                                                                                                                                               |
| ------------- | ----------------------------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`       | `ReactNode`                   | Required  | The name of the table, shown above it: "Invoices". It is its `<caption>`, which a screen reader reads when the user reaches the table.                                                                    |
| `labelHidden` | `boolean`                     | `false`   | Hides the label, for a table right under a heading that says the same. A screen reader still reads it.                                                                                                    |
| `children`    | `ReactNode`                   | Required  | The rows: a `TableHeader`, a `TableBody` and, for totals, a `TableFooter`.                                                                                                                                |
| `variant`     | `"plain" \| "card"`           | `"plain"` | What surrounds the rows: `plain`, lines between them, for a table in a page, or `card`, a card around them all, whose header stays in sight while the rows scroll.                                        |
| `size`        | `"sm" \| "md"`                | `"md"`    | The height of a row on one line: 45 px for `md`, 37 px for `sm`.                                                                                                                                          |
| `className`   | `string`                      | —         | Classes for layout only, on the box around the table: margin, width, and the most height it takes, `max-h-96`, past which its rows scroll.                                                                |
| `id`          | `string`                      | —         | The `id` of the box around the table. When omitted, it has none.                                                                                                                                          |
| `ref`         | `Ref<HTMLDivElement>`         | —         | A ref to the box around the table, a `<div>`, which is what scrolls.                                                                                                                                      |
| `data-*`      | `boolean \| number \| string` | —         | Any `data-*` attribute, such as `data-testid`. It is set on the component's root element (for an overlay, the element that holds its content), and never replaces an attribute the component sets itself. |

</Props>

### Props of TableHeader

<Props of="TableHeaderProps">

| Prop        | Type        | Default  | Description                                         |
| ----------- | ----------- | -------- | --------------------------------------------------- |
| `children`  | `ReactNode` | Required | One `TableRow`, with a `TableHead` for each column. |
| `className` | `string`    | —        | Classes for what the table does not set.            |

</Props>

### Props of TableBody

<Props of="TableBodyProps">

| Prop        | Type        | Default  | Description                              |
| ----------- | ----------- | -------- | ---------------------------------------- |
| `children`  | `ReactNode` | Required | A `TableRow` for each item.              |
| `className` | `string`    | —        | Classes for what the table does not set. |

</Props>

### Props of TableFooter

<Props of="TableFooterProps">

| Prop        | Type        | Default  | Description                              |
| ----------- | ----------- | -------- | ---------------------------------------- |
| `children`  | `ReactNode` | Required | A `TableRow` for each total.             |
| `className` | `string`    | —        | Classes for what the table does not set. |

</Props>

### Props of TableRow

<Props of="TableRowProps">

| Prop        | Type        | Default  | Description                                                                |
| ----------- | ----------- | -------- | -------------------------------------------------------------------------- |
| `children`  | `ReactNode` | Required | A `TableHead` that names the row, and a `TableCell` for each other column. |
| `className` | `string`    | —        | Classes for what the table does not set.                                   |

</Props>

### Props of TableHead

<Props of="TableHeadProps">

| Prop        | Type                                         | Default  | Description                                                                                                                                              |
| ----------- | -------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `ReactNode`                                  | Required | The name of the column or of the row. For a column whose name needs no room, such as one of buttons, put it in a `<span>` with `sr-only`.                |
| `scope`     | `"col" \| "colgroup" \| "row" \| "rowgroup"` | `"col"`  | What it names: the column under it, or, with `row`, the row beside it, as a screen reader says with each cell. Give each row one: what the row is about. |
| `numeric`   | `boolean`                                    | `false`  | For a column of numbers: its name stands over them, at the end of the line.                                                                              |
| `className` | `string`                                     | —        | Classes for what the table does not set: the width of the column, `w-40`, `min-w-40`.                                                                    |

</Props>

### Props of TableCell

<Props of="TableCellProps">

| Prop        | Type        | Default | Description                                                                                                                         |
| ----------- | ----------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| `children`  | `ReactNode` | —       | What the row says in this column. Nothing, for a cell that is empty.                                                                |
| `numeric`   | `boolean`   | `false` | For a column of numbers: at the end of the line, each digit as wide as the next, never on two lines. Set it on the `TableHead` too. |
| `className` | `string`    | —       | Classes for what the table does not set: `min-w-40`, `whitespace-nowrap`, a color.                                                  |

</Props>

`tableRecipe`, exported beside the components, takes `variant`,
`labelHidden`, `ofRow`, `numeric` and `classNames`, and returns the class
names of each part. The heads and the cells read the variant and the size
from `data-variant` and `data-size` on the root.

## Keyboard interactions

A table takes focus only while it scrolls and holds no control: a control
in it takes the focus, and the browser scrolls to it.

| Key                                                    | Action                                    |
| ------------------------------------------------------ | ----------------------------------------- |
| <kbd>Tab</kbd>                                         | Moves focus to the table, when it scrolls |
| <kbd>←</kbd>, <kbd>→</kbd>, <kbd>↑</kbd>, <kbd>↓</kbd> | Scrolls it                                |

## Accessibility

Accessibility (a11y) of the table follows the
[WAI tutorial on tables](https://www.w3.org/WAI/tutorials/tables/):

- **Role and name.** It is a `<table>` with a `<caption>`. Each column has
  a `<th scope="col">`, and each row should have a `<th scope="row">`.
- **Scrolling by keyboard.** While the table scrolls and takes focus, it
  is a `region` with the name of the table, so a screen reader says what
  has focus.
- **Sorting.** When your app sorts the rows, put `aria-sort` on the
  `TableHead`, and a button in it.
- **Not color alone.** Say a status in words, as a [Badge](badge.md) does.

Automated tests cover the roles and names, the header that stays in
sight, the scrolling by keyboard, the focus ring and axe on every state.
No screen reader was tried.

### Limitations

- It does not sort, select, filter, or resize or pin columns: a
  [DataTable](data-table.md) does.
- In a plain table the header does not stay in sight: nothing hides the
  rows that would pass under it.
- A table inside a cell of another takes its look from the outer one.
- Whether it takes focus is decided in the browser, once JavaScript runs.
- In Firefox a table that scrolls takes focus by <kbd>Tab</kbd> also when
  it holds a control, and then has no name: Firefox makes every scrollable
  element a Tab stop.

</Guide>

<Spec>

## Spec

This section is for contributors who change the component: what it is
made of, and each value it renders with.

### Form

[Parts](../architecture.md#props-or-parts): a table holds the app's own
content. The recipe is `@lynstack/gom-core/table`, and the components
`@lynstack/gom-react/table`.

It is built on the browser's `<table>`: Ark UI has none. `Table` alone
has `"use client"`, for its focus. The other parts are plain, so a server
renders every row, and they are told nothing by React: the root is a named
group, `group/table`, whose `data-variant` and `data-size` the classes of
the cells read.

Lines are borders of the cells with `border-separate`. With
`border-collapse`, the line of a sticky header stays behind.

### Parts

| Part   | Description                                                                  |
| ------ | ---------------------------------------------------------------------------- |
| Lines  | Above each row but the first of a table with no header. None between columns |
| Label  | Above the rows. In a card, a line parts it from them                         |
| Header | One line, never wrapped. In a card it sticks to the top of the root          |
| Cells  | Wrap, but for numbers                                                        |

### Size

| What                           | `sm`  | `md`  |
| ------------------------------ | ----- | ----- |
| Row on one line, with its line | 37 px | 45 px |
| Above and below in a row       | 8 px  | 12 px |
| Header                         | 34 px | 38 px |

| What             | `plain`        | `card`                |
| ---------------- | -------------- | --------------------- |
| Between columns  | 24 px          | 24 px                 |
| At the sides     | None           | 16 px                 |
| Corner           | None           | 16 px                 |
| Around the label | 12 px under it | 14 px above and below |

The text is 14 px on a 20 px line, and the header 12 px on 18 px, at
weight 500. The name of a row is at weight 500, and the label and the
footer at 600.

### Colors

|         | `plain`            | `card`                            |
| ------- | ------------------ | --------------------------------- |
| Surface | None               | `card`, with a border in `border` |
| Header  | `muted-foreground` | `muted-foreground` on `muted/50`  |
| Lines   | `border`           | `border`                          |

### States

Of the [states](../foundations/states.md), focused alone applies, to a
table that scrolls. A row does not change on hover: it cannot be pressed.

### Text

The label and the cells are the app's. The component ships no built-in
text.

### Cases

Each [case](../development.md#what-checks-a-components-styles) is
rendered in every theme and both color schemes. The examples of this
page have their text in English, and every other case in
[Vietnamese](../foundations/language.md#vietnamese):

- the examples of this page: `table/invoices`, `table/totals`,
  `table/sticky-header`, `table/with-pages`, `table/loading`,
  `table/empty`, and `table/numbers-at-the-start`, what not to do;
- `table/plain`, `table/plain-small`, `table/card` and
  `table/label-hidden`, the same costs in each look, with a footer;
- `table/tall`, in a card 160 px tall, whose rows scroll;
- `table/wide` and `table/wide-with-buttons`, narrower than their
  columns, with no control and with one in each row;
- `table/no-header`, whose first row has no line above it;
- `table/stacked-accents`, with Ấ, Ễ, ỗ and ự in the label, the header and
  the cells.

</Spec>

</Views>
