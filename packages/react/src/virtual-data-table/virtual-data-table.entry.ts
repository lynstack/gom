/**
 * What an app imports as `@lynstack/gom-react/virtual-data-table`:
 * VirtualDataTable, which runs in the browser. What it shares with a
 * DataTable, its recipe and the functions that make a query, is at
 * `@lynstack/gom-react/data-table`, which loads no more of it than is
 * used. This module has no `"use client"`, as no entry has.
 */
export { VirtualDataTable } from "./virtual-data-table.tsx";
export type {
  VirtualDataTableBaseProps,
  VirtualDataTableProps,
  VirtualDataTableWords,
} from "./virtual-data-table-props.ts";
