"use client";

import { COLUMNS, FIRST, ORDERS } from "./orders.ts";
import { DataTable, queryRows } from "@lynstack/gom-react/data-table";
import type { DataTableLayout } from "@lynstack/gom-react/data-table";
import type { ReactNode } from "react";
import { WORDS } from "./words.ts";
import { useState } from "react";

/** The total stays in sight at the end. `{}` leaves the columns as they are written. */
const SAVED: DataTableLayout = {
  pinned: { end: ["total"], start: ["customer"] },
};

/** Drag the edge of a header, or open its menu. Save the layout where it should last. */
function DataTableArranging(): ReactNode {
  const [layout, setLayout] = useState(SAVED);
  const [query, setQuery] = useState(FIRST);
  const { rowCount, rows } = queryRows(ORDERS, COLUMNS, query);
  return (
    <DataTable
      columns={COLUMNS}
      empty="No order matches."
      label="Orders, with columns to arrange"
      layout={layout}
      narrow="scroll"
      onLayoutChange={setLayout}
      onQueryChange={setQuery}
      query={query}
      rowCount={rowCount}
      rowId={(order) => order.id}
      rowName={(order) => `${order.customer}, ${order.item}`}
      rows={rows}
      words={WORDS}
    />
  );
}

export { DataTableArranging };
