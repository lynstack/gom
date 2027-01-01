/**
 * The role of each element of a table, written out, as attributes to
 * spread: where a narrow table is laid out as a list, Safari before 17
 * drops those that the elements have of their own.
 */
const ROLES = {
  cell: { role: "cell" },
  columnHeader: { role: "columnheader", scope: "col" },
  row: { role: "row" },
  rowGroup: { role: "rowgroup" },
  rowHeader: { role: "rowheader", scope: "row" },
  table: { role: "table" },
} as const;

export { ROLES };
