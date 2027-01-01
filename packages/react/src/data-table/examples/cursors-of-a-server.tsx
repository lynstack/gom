"use client";

import { COLUMNS, FIRST, ORDERS } from "./orders.ts";
import { DataTable, queryRows } from "@lynstack/gom-react/data-table";
import type { ReactNode } from "react";
import { WORDS } from "./words.ts";
import { useState } from "react";

/** A server that pages by cursor says where the next page starts, and need not count its rows. */
function DataTableCursorsOfAServer(): ReactNode {
  const [query, setQuery] = useState(FIRST);
  const { rows } = queryRows(ORDERS, COLUMNS, {
    ...query,
    page: 1,
    pageSize: ORDERS.length,
  });
  const from = Number(query.cursor ?? 0);
  const to = from + query.pageSize;
  return (
    <DataTable
      columns={COLUMNS}
      empty="No order yet."
      label="Orders by cursor"
      onQueryChange={setQuery}
      pages={{
        next: to < rows.length ? `${to}` : undefined,
        previous: `${Math.max(from - query.pageSize, 0)}`,
      }}
      query={query}
      rowId={(order) => order.id}
      rowName={(order) => `${order.customer}, ${order.item}`}
      rows={rows.slice(from, to)}
      words={WORDS}
    />
  );
}

export { DataTableCursorsOfAServer };
