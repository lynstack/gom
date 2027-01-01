"use client";

import { COLUMNS, FIRST, ORDERS } from "./orders.ts";
import { DataTable, queryRows } from "@lynstack/gom-react/data-table";
import type { ReactNode } from "react";
import { WORDS } from "./words.ts";
import { useState } from "react";

/** So few that the user sees them all at a glance. */
const FEW = 3;
const THREE = ORDERS.slice(0, FEW);

/** What not to do: a search, and pages, over three rows. */
function DataTableAFewRows(): ReactNode {
  const [query, setQuery] = useState(FIRST);
  const { rowCount, rows } = queryRows(THREE, COLUMNS, query);
  return (
    <DataTable
      columns={COLUMNS}
      empty="No order matches."
      label="Three orders"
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

export { DataTableAFewRows };
