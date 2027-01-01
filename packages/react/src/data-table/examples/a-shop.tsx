"use client";

import { COLUMNS, FIRST, ORDERS } from "./orders.ts";
import { DataTable, queryRows } from "@lynstack/gom-react/data-table";
import { MenuItem } from "@lynstack/gom-react/menu";
import type { ReactNode } from "react";
import { WORDS } from "./words.ts";
import { useState } from "react";

/** How many orders the user can have on a page. */
const FEW = 5;
const SOME = 10;
const MANY = 25;

/** The menu of an order. */
function menuOf(remove: () => void): ReactNode {
  return (
    <MenuItem onSelect={remove} variant="destructive">
      Delete the order
    </MenuItem>
  );
}

/** Orders that the app holds: `queryRows` answers the query, as a server would. */
function DataTableAShop(): ReactNode {
  const [orders, setOrders] = useState(ORDERS);
  const [query, setQuery] = useState(FIRST);
  const { rowCount, rows } = queryRows(orders, COLUMNS, query);
  return (
    <DataTable
      columns={COLUMNS}
      empty="No order matches."
      label="Orders"
      onQueryChange={setQuery}
      pageSizes={[FEW, SOME, MANY]}
      query={query}
      rowActions={(order): ReactNode =>
        menuOf(() => {
          setOrders(orders.filter((other) => other !== order));
        })
      }
      rowCount={rowCount}
      rowId={(order) => order.id}
      rowName={(order) => `${order.customer}, ${order.item}`}
      rows={rows}
      words={WORDS}
    />
  );
}

export { DataTableAShop };
