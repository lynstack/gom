"use client";

import { COLUMNS, ORDERS } from "./data-table-orders.cases.tsx";
import { FIRST, idOf } from "./data-table-held.cases.tsx";
import type { Order, OrderFilters } from "./data-table-orders.cases.tsx";
import { DataTable } from "@lynstack/gom-react/data-table";
import type { DataTableBaseProps } from "@lynstack/gom-react/data-table";
import type { ReactNode } from "react";
import { WORDS } from "./data-table-words.cases.tsx";

/** What a server answered, of the props that say so. */
type Answered = Partial<
  Pick<
    DataTableBaseProps<Order, OrderFilters>,
    "busy" | "error" | "pages" | "query" | "rowCount" | "rows"
  >
> & { readonly label: string };

/** How many orders are drawn: enough to see a page. */
const FEW = 4;

/** The first orders, which a case draws as the rows of its page. */
const ROWS: readonly Order[] = ORDERS.slice(0, FEW);

function ignore(): void {
  // What a server answered stands still in a case.
}

/** A table that stands still at one answer of a server. */
function AnsweredOrders(props: Answered): ReactNode {
  return (
    <DataTable
      busy={props.busy}
      columns={COLUMNS}
      empty="Chưa có đơn nào."
      error={props.error}
      label={props.label}
      onQueryChange={ignore}
      onRetry={ignore}
      pages={props.pages}
      query={props.query ?? { ...FIRST, pageSize: FEW }}
      rowCount={props.rowCount}
      rowId={idOf}
      rowName={(order: Order) => order.who}
      rows={props.rows}
      words={WORDS}
    />
  );
}

export { AnsweredOrders, FEW, ROWS };
