import type {
  DataTableDirection,
  DataTableQuery,
} from "@lynstack/gom-core/data-table";
import type { DataTableColumn } from "./data-table-props.ts";

/** The order that the column of this id gives the rows now, or nothing. */
function directionOf(
  query: DataTableQuery,
  id: string,
): DataTableDirection | undefined {
  return query.sort?.column === id ? query.sort.direction : undefined;
}

/** The order that a press on the header of `column` gives: the other one, or else its first. */
function nextDirection<Row>(
  query: DataTableQuery,
  column: DataTableColumn<Row>,
): DataTableDirection {
  const now = directionOf(query, column.id);
  if (now === undefined) {
    return column.sort?.first ?? "ascending";
  }
  return now === "ascending" ? "descending" : "ascending";
}

/** `value` of a choice as an order of the rows. */
function directionFrom(value: string): DataTableDirection {
  return value === "descending" ? "descending" : "ascending";
}

export { directionFrom, directionOf, nextDirection };
