"use client";

import { COLUMNS, FIRST, ORDERS } from "./orders.ts";
import {
  DataTable,
  NOTHING_SELECTED,
  queryRows,
  selectedRows,
} from "@lynstack/gom-react/data-table";
import { Button } from "@lynstack/gom-react/button";
import type { DataTableSelection } from "@lynstack/gom-react/data-table";
import type { Order } from "./orders.ts";
import type { ReactNode } from "react";
import { WORDS } from "./words.ts";
import { useState } from "react";

function idOf(order: Order): string {
  return order.id;
}

/** What the bar of the selected orders holds. */
function deleteButton(remove: () => void): ReactNode {
  return (
    <Button onClick={remove} size="sm" variant="destructive">
      Delete
    </Button>
  );
}

/** Select the page, then every order that matches, and delete them. */
function DataTableSelecting(): ReactNode {
  const [orders, setOrders] = useState(ORDERS);
  const [query, setQuery] = useState(FIRST);
  const [selected, setSelected] =
    useState<DataTableSelection>(NOTHING_SELECTED);
  const { rowCount, rows } = queryRows(orders, COLUMNS, query);

  function remove(selection: DataTableSelection): void {
    const gone = new Set(
      selectedRows(orders, { columns: COLUMNS, rowId: idOf, selection }),
    );
    setOrders(orders.filter((order) => !gone.has(order)));
    setSelected(NOTHING_SELECTED);
  }

  return (
    <DataTable
      bulkActions={(selection): ReactNode =>
        deleteButton(() => {
          remove(selection);
        })
      }
      columns={COLUMNS}
      empty="No order matches."
      label="Orders to select"
      onQueryChange={setQuery}
      onSelectedChange={setSelected}
      query={query}
      rowCount={rowCount}
      rowId={idOf}
      rowName={(order) => `${order.customer}, ${order.item}`}
      rows={rows}
      selectAll="matching"
      selected={selected}
      words={WORDS}
    />
  );
}

export { DataTableSelecting };
