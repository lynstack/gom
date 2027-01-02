"use client";

import { COLUMNS, FIRST, ORDERS } from "@cases/data-table/examples/orders.ts";
import { DataTable, queryRows } from "@lynstack/gom-react/data-table";
import type {
  DataTableNarrow,
  DataTableSize,
} from "@lynstack/gom-react/data-table";
import type { ReactNode } from "react";
import { WORDS } from "@cases/data-table/examples/words.ts";
import { useState } from "react";
import { wordsOf } from "@/playground/words-of.ts";

/** The props of a data table that its playground sets. The table itself sets its query. */
type OrdersShown = Readonly<{
  busy: boolean;
  error: string;
  label: string;
  narrow: DataTableNarrow;
  size: DataTableSize;
}>;

/** Orders that the page holds, which `queryRows` answers the query from. */
function Orders(props: { readonly shown: OrdersShown }): ReactNode {
  const { busy, error, label, narrow, size } = props.shown;
  const [query, setQuery] = useState(FIRST);
  const { rowCount, rows } = queryRows(ORDERS, COLUMNS, query);
  return (
    <DataTable
      busy={busy}
      columns={COLUMNS}
      empty="No order matches."
      error={wordsOf(error)}
      label={label}
      narrow={narrow}
      onQueryChange={setQuery}
      query={query}
      rowCount={rowCount}
      rowId={(order) => order.id}
      rowName={(order) => `${order.customer}, ${order.item}`}
      rows={rows}
      size={size}
      words={WORDS}
    />
  );
}

export { Orders };
export type { OrdersShown };
