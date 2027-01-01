"use client";

import { COLUMNS, FIRST, ORDERS } from "./orders.ts";
import { DataTable, queryRows } from "@lynstack/gom-react/data-table";
import type { ReactNode } from "react";
import { WORDS } from "./words.ts";
import { useState } from "react";

/** What a table can become where it is under 640 px. */
const CHOICES = [
  { label: "Orders, as a list", narrow: "list" },
  { label: "Orders, which scroll", narrow: "scroll" },
] as const;

/** How many orders each shows. */
const PAGE_SIZE = 3;

/** In a narrow place: a list of the rows, or the same table, which scrolls beside its first column. */
function DataTableInANarrowPlace(): ReactNode {
  const [query, setQuery] = useState({ ...FIRST, pageSize: PAGE_SIZE });
  const { rowCount, rows } = queryRows(ORDERS, COLUMNS, query);
  return (
    <div className="grid w-full max-w-90 gap-8">
      {CHOICES.map(({ label, narrow }) => (
        <DataTable
          columns={COLUMNS}
          empty="No order matches."
          key={narrow}
          label={label}
          narrow={narrow}
          onQueryChange={setQuery}
          query={query}
          rowCount={rowCount}
          rowId={(order) => order.id}
          rowName={(order) => `${order.customer}, ${order.item}`}
          rows={rows}
          words={WORDS}
        />
      ))}
    </div>
  );
}

export { DataTableInANarrowPlace };
