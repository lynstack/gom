"use client";

import { COLUMNS, FIRST, ORDERS } from "./orders.ts";
import { DataTable, queryRows } from "@lynstack/gom-react/data-table";
import type {
  DataTableAnswer,
  DataTableQuery,
} from "@lynstack/gom-react/data-table";
import { useEffect, useState } from "react";
import type { Order } from "./orders.ts";
import type { ReactNode } from "react";
import { WORDS } from "./words.ts";

/** How long the server of this example takes, in ms. */
const TAKES_MS = 700;

/** Stands in for your server: `fetch("/api/orders", …)`. */
function askServer(
  query: DataTableQuery,
  answer: (orders: DataTableAnswer<Order>) => void,
): () => void {
  const wait = setTimeout(() => {
    answer(queryRows(ORDERS, COLUMNS, query));
  }, TAKES_MS);
  return () => {
    clearTimeout(wait);
  };
}

/** Each change is one query. The rows of the last answer stay until the next is here. */
function DataTableFromAServer(): ReactNode {
  const [query, setQuery] = useState(FIRST);
  const [orders, setOrders] = useState<DataTableAnswer<Order>>();
  const [answered, setAnswered] = useState<DataTableQuery>();

  useEffect(
    () =>
      askServer(query, (answer) => {
        setOrders(answer);
        setAnswered(query);
      }),
    [query],
  );

  return (
    <DataTable
      busy={answered !== query}
      columns={COLUMNS}
      empty="No order matches."
      label="Orders on a server"
      onQueryChange={setQuery}
      query={query}
      rowCount={orders?.rowCount}
      rowId={(order) => order.id}
      rowName={(order) => `${order.customer}, ${order.item}`}
      rows={orders?.rows}
      words={WORDS}
    />
  );
}

export { DataTableFromAServer };
