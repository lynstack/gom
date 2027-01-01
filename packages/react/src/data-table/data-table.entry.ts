/**
 * What an app imports as `@lynstack/gom-react/data-table`: DataTable,
 * which runs in the browser, and what a server can call too: its recipe,
 * and the functions that make a query and answer it. This module has no
 * `"use client"`, which would put those out of a server's reach.
 */
export { DataTable } from "./data-table.tsx";
export type {
  DataTableArrangeProps,
  DataTableBaseProps,
  DataTableColumn,
  DataTablePagesProps,
  DataTableProps,
  DataTableSelectProps,
  DataTableSharedProps,
} from "./data-table-props.ts";
export type {
  DataTableRange,
  DataTableSharedWords,
  DataTableWords,
} from "./data-table-words.ts";
export {
  NOTHING_SELECTED,
  changeQuery,
  dataTableRecipe,
  queryRows,
  selectedRows,
} from "@lynstack/gom-core/data-table";
export type {
  DataTableAnswer,
  DataTableColumnSort,
  DataTableDirection,
  DataTableLayout,
  DataTableMatch,
  DataTableNarrow,
  DataTableNarrowPlace,
  DataTablePins,
  DataTableQuery,
  DataTableQueryChange,
  DataTableSelected,
  DataTableSelection,
  DataTableSide,
  DataTableSize,
  DataTableSort,
  DataTableValue,
} from "@lynstack/gom-core/data-table";
