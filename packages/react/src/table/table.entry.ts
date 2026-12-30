/**
 * What an app imports as `@lynstack/gom-react/table`: Table, which runs
 * in the browser, its parts, which a server can draw, and the recipe of
 * them all. This module has no `"use client"`, which would put the
 * recipe out of a server's reach.
 */
export { Table } from "./table.tsx";
export type { TableProps } from "./table.tsx";
export { TableBody } from "./table-body.tsx";
export type { TableBodyProps } from "./table-body.tsx";
export { TableCell } from "./table-cell.tsx";
export type { TableCellProps } from "./table-cell.tsx";
export { TableFooter } from "./table-footer.tsx";
export type { TableFooterProps } from "./table-footer.tsx";
export { TableHead } from "./table-head.tsx";
export type { TableHeadProps } from "./table-head.tsx";
export { TableHeader } from "./table-header.tsx";
export type { TableHeaderProps } from "./table-header.tsx";
export { TableRow } from "./table-row.tsx";
export type { TableRowProps } from "./table-row.tsx";
export { tableRecipe } from "@lynstack/gom-core/table";
export type { TableSize, TableVariant } from "@lynstack/gom-core/table";
