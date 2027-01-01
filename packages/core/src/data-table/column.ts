/** What a cell holds, as it is sorted and searched: words, or a number. A date is its time in ms. */
type DataTableValue = string | number | null | undefined;

/** One way to sort a column: from the least or the first letter, or from the most or the last. */
type DataTableDirection = "ascending" | "descending";

/** A side of the table that a column is pinned to, in the direction of the text. */
type DataTableSide = "end" | "start";

/** How a column sorts, in the words of the app. */
interface DataTableColumnSort {
  /** What the ascending order is called: "A to Z", "Oldest first". */
  readonly ascending: string;
  /** What the descending order is called: "Z to A", "Newest first". */
  readonly descending: string;
  /**
   * The order that the first press gives.
   *
   * @default "ascending"
   */
  readonly first?: DataTableDirection | undefined;
}

/** One column of a data table: what it shows of a row, and what a person can do with it. */
interface DataTableColumn<Row, Cell = unknown> {
  /** The id of the column: what a query names it by, and a layout. No other column has it. */
  readonly id: string;
  /** The name of the column, shown in its header. */
  readonly header: string;
  /** What the cell of a row holds, as it is sorted and searched. It is shown as it is where there is no `cell`. */
  readonly value: (row: Row) => DataTableValue;
  /** What the cell of a row shows, when it is more than its value: a badge, a date as people write it. */
  readonly cell?: ((row: Row) => Cell) | undefined;
  /**
   * A column of numbers: at the end of its line, each digit as wide as
   * the next.
   *
   * @default false
   */
  readonly numeric?: boolean | undefined;
  /**
   * Its width in px, from 80 to 800, until the user chooses another. The
   * columns share what is left of the table in these proportions.
   *
   * @default 150
   */
  readonly width?: number | undefined;
  /**
   * The side it is pinned to, until the user chooses: it stays in sight
   * while the others scroll. With no column pinned, the title is.
   */
  readonly pin?: DataTableSide | undefined;
  /** Lets the user sort by it, and says what each order is called. Left out, the column does not sort. */
  readonly sort?: DataTableColumnSort | undefined;
  /**
   * Whether `queryRows` looks for the typed words in it. A server decides
   * for itself.
   *
   * @default false
   */
  readonly searchable?: boolean | undefined;
  /**
   * Whether a row passes the filter of the same id as the column, for
   * `queryRows`: `(order, statuses: Status[]) => statuses.includes(order.status)`.
   */
  readonly filter?: ((row: Row, value: never) => boolean) | undefined;
  /**
   * Where it stands in a row of the list that the table becomes under
   * 640 px: `title` leads the row and names it, `aside` ends that line,
   * `meta` runs under it, and `detail` is its name over its value. One
   * column is the title.
   *
   * @default "detail"
   */
  readonly narrow?: DataTableNarrowPlace | undefined;
}

/** A place in a row of the list that a data table becomes in a narrow container. */
type DataTableNarrowPlace = "aside" | "detail" | "meta" | "title";

export type {
  DataTableColumn,
  DataTableColumnSort,
  DataTableDirection,
  DataTableNarrowPlace,
  DataTableSide,
  DataTableValue,
};
