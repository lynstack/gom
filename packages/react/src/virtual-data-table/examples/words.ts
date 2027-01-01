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
