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
