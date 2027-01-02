"use client";

import { COLUMNS, FIRST, ORDERS } from "@cases/data-table/examples/orders.ts";
import { DataTable, queryRows } from "@lynstack/gom-react/data-table";
import type {
  DataTableLayout,
  DataTableSelection,
} from "@lynstack/gom-react/data-table";
import { Button } from "@lynstack/gom-react/button";
import type { ReactNode } from "react";
import { WORDS } from "@cases/data-table/examples/words.ts";

/** The columns as a user left them: one hidden, and one of a width of its own. */
const LAYOUT: DataTableLayout = { hidden: ["date"], widths: { item: 120 } };

/** Two rows that are selected. */
const SELECTED: DataTableSelection = { ids: ["1058", "1057"], kind: "rows" };

/** How many rows a page holds: enough to see one. */
const ROWS = 3;
const PAGE_SIZES = [ROWS] as const;
const QUERY = { ...FIRST, pageSize: ROWS };

/** What the tables on the stage do with a press, which they do not get: nothing. */
function ignore(): void {
  // The stage is inert.
}

/** A table whose columns were arranged and whose rows are selected, while the next answer has failed. */
function usedTable(): ReactNode {
  const { rowCount, rows } = queryRows(ORDERS, COLUMNS, QUERY);
  return (
    <DataTable
      bulkActions={() => <Button size="sm">Export</Button>}
      columns={COLUMNS}
      empty="No order matches."
      error="These are the orders of a minute ago."
      label="Orders, used"
      layout={LAYOUT}
      narrow="scroll"
      onLayoutChange={ignore}
      onQueryChange={ignore}
      onSelectedChange={ignore}
      pageSizes={PAGE_SIZES}
      query={QUERY}
      rowCount={rowCount}
      rowId={(order) => order.id}
      rowName={(order) => order.customer}
      rows={rows}
      selected={SELECTED}
      words={WORDS}
    />
  );
}

/** A table whose first answer has failed: a notice stands in place of its rows. */
function failedTable(): ReactNode {
  return (
    <DataTable
      columns={COLUMNS}
      empty="No order matches."
      error="Check your connection."
      label="Orders, not loaded"
      narrow="scroll"
      onQueryChange={ignore}
      onRetry={ignore}
      query={QUERY}
      rowCount={undefined}
      rowId={(order) => order.id}
      rowName={(order) => order.customer}
      rows={undefined}
      words={WORDS}
    />
  );
}

/**
 * A DataTable in two states, one over the other, which show between them
 * most of the parts that it has: no state shows them all.
 */
function CompleteTable(): ReactNode {
  return (
    <div className="grid w-full min-w-0 gap-10">
      {usedTable()}
      {failedTable()}
    </div>
  );
}

export { CompleteTable };
