import type { DataTableQuery } from "@lynstack/gom-core/data-table";
import { sameMatch } from "@lynstack/gom-core/data-table";

/** Whether two queries ask for the same rows. */
function sameQuery(one: DataTableQuery, other: DataTableQuery): boolean {
  return (
    one.page === other.page &&
    one.pageSize === other.pageSize &&
    one.cursor === other.cursor &&
    one.sort?.column === other.sort?.column &&
    one.sort?.direction === other.sort?.direction &&
    sameMatch(one, other)
  );
}

export { sameQuery };
