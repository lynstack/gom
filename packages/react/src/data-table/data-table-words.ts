import type { DataTableSide } from "@lynstack/gom-core/data-table";

/** The rows that a page shows, from 1, and how many there are in all: nothing where the server does not say. */
interface DataTableRange {
  readonly from: number;
  readonly to: number;
  readonly rowCount: number | undefined;
}

/** The words that a data table and a virtual one both say. */
interface DataTableSharedWords {
  /** The accessible name of the search field: "Search orders". */
  readonly search: string;
  /** What the empty search field shows: what may be typed in it. */
  readonly searchPlaceholder?: string | undefined;
  /** The button that sorts a narrow table, while no column sorts the rows: "Sort". */
  readonly sort: string;
  /** The button that picks the columns, and the name of their list: "Columns". */
  readonly columns: string;
  /** The button that gives the columns back as the app wrote them: "Reset columns". */
  readonly resetColumns: string;
  /** The accessible name of the button that opens the menu of a column: `(column) => column + " options"`. */
  readonly columnMenu: (column: string) => string;
  /** The heading of the sides that a column can be pinned to: "Pin column". */
  readonly pin: string;
  /** Pins a column to the start: "To the left", in a text that runs from the left. */
  readonly pinStart: string;
  /** Pins a column to the end: "To the right". */
  readonly pinEnd: string;
  /** Lets a column scroll with the others: "Not pinned". */
  readonly pinNone: string;
  /** Makes a column 40 px wider: "Wider". */
  readonly wider: string;
  /** Makes a column 40 px narrower: "Narrower". */
  readonly narrower: string;
  /** Makes a column as wide as the words of its rows: "Fit to content". */
  readonly fit: string;
  /** Hides a column: "Hide column". */
  readonly hide: string;
  /** Said to a screen reader once a column is pinned to a side, or to none. */
  readonly columnPinned: (
    column: string,
    side: DataTableSide | undefined,
  ) => string;
  /** Said to a screen reader once a column has another width, in px. */
  readonly columnWidth: (column: string, width: number) => string;
  /** The header of the column that holds the menu of each row, read by a screen reader: "Actions". */
  readonly actions: string;
  /** The accessible name of the button that opens the menu of a row, by the name of the row. */
  readonly rowActions: (row: string) => string;
  /** The accessible name of the checkbox of a row, by the name of the row. */
  readonly selectRow: (row: string) => string;
  /** The checkbox that selects every row that is shown: "Select this page". */
  readonly selectPage: string;
  /** Selects every row that matches, on every page: "Select all 1,204". The count is `undefined` where the server does not say it. */
  readonly selectAll: (rowCount: number | undefined) => string;
  /** How many rows are selected, and how many of them are not shown: "5 selected, 4 on other pages". */
  readonly selected: (count: number, elsewhere: number) => string;
  /** That every row that matches is selected, or all but some: "1,202 of 1,204 selected". Both are `undefined` where the server gives no count. */
  readonly selectedAll: (
    count: number | undefined,
    rowCount: number | undefined,
  ) => string;
  /** The accessible name of the bar that holds the actions of the selected rows: "Selected rows". */
  readonly selection: string;
  /** The button that clears the selection: "Clear selection". */
  readonly clear: string;
  /** The title of what stands in place of the rows when they cannot be loaded: "Orders could not be loaded". */
  readonly failed: string;
  /** The button that asks again: "Try again". */
  readonly retry: string;
  /** Said to a screen reader when no row matches: "No orders". */
  readonly noRows: string;
}

/** Every word that a data table says. An app writes them once, and passes the same object to each of its tables. */
interface DataTableWords extends DataTableSharedWords {
  /** The rows that the page shows: "21–30 of 1,204". */
  readonly range: (range: DataTableRange) => string;
  /** The accessible name of the pages, by the `label` of the table: `(table) => "Pages of " + table`. */
  readonly pages: (table: string) => string;
  /** A page by its number: "Page 3". */
  readonly page: (page: number) => string;
  /** The accessible name of the arrow to the page before. */
  readonly previous: string;
  /** The accessible name of the arrow to the page after. */
  readonly next: string;
  /** The heading of the page sizes: "Rows per page". */
  readonly pageSizes: string;
  /** How many rows a page has: "25 per page". */
  readonly pageSize: (rows: number) => string;
  /** The title of a page past the last, whose rows are gone: "This page has no rows left". */
  readonly pageGone: string;
  /** The button that leads from there to the last page: "Go to the last page". */
  readonly lastPage: string;
}

export type { DataTableRange, DataTableSharedWords, DataTableWords };
