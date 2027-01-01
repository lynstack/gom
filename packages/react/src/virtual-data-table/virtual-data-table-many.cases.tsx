"use client";

import { COLUMNS, orderAt } from "#src/data-table/data-table-orders.cases.tsx";
import { FIRST, idOf } from "#src/data-table/data-table-held.cases.tsx";
import {
  NOTHING_SELECTED,
  queryRows,
  selectedRows,
} from "@lynstack/gom-react/data-table";
import type {
  Order,
  OrderFilters,
} from "#src/data-table/data-table-orders.cases.tsx";
import {
  deleteButton,
  deleteItem,
} from "#src/data-table/data-table-delete.cases.tsx";
import { useMemo, useState } from "react";
import type { DataTableSelection } from "@lynstack/gom-react/data-table";
import { FLOWING_WORDS } from "./virtual-data-table-words.cases.tsx";
import type { ReactNode } from "react";
import { VirtualDataTable } from "@lynstack/gom-react/virtual-data-table";

/** What a case sets of a table of many orders. */
interface ManyOrdersProps {
  /** How many orders the app holds. */
  readonly count: number;
  readonly label: string;
  readonly narrow?: "list" | "scroll";
  readonly size?: "md" | "sm";
}

/** The first `count` orders of a shop that has as many as it takes. */
function ordersOf(count: number): readonly Order[] {
  return Array.from({ length: count }, (_none: unknown, at: number) =>
    orderAt(at),
  );
}

function nothingMore(): void {
  // Every order is here.
}

/** The orders of a table, and what deletes those of some ids. */
function useManyOrders(count: number): {
  readonly orders: readonly Order[];
  readonly remove: (gone: readonly Order[]) => void;
} {
  const [orders, setOrders] = useState(() => ordersOf(count));
  return {
    orders,
    remove: (gone: readonly Order[]): void => {
      const ids = new Set(gone.map((order: Order) => order.id));
      setOrders(orders.filter((order: Order) => !ids.has(order.id)));
    },
  };
}

/** A table of orders that the app holds itself, all at once. */
function ManyOrders(props: ManyOrdersProps): ReactNode {
  const { count, label, narrow, size } = props;
  const { orders, remove } = useManyOrders(count);
  const [query, setQuery] = useState({ ...FIRST, pageSize: count });
  const [layout, setLayout] = useState({});
  const [selected, setSelected] =
    useState<DataTableSelection<OrderFilters>>(NOTHING_SELECTED);
  const { rowCount, rows } = useMemo(
    () => queryRows(orders, COLUMNS, query),
    [orders, query],
  );
  return (
    <VirtualDataTable
      bulkActions={(selection: DataTableSelection<OrderFilters>): ReactNode =>
        deleteButton(() => {
          remove(
            selectedRows(orders, { columns: COLUMNS, rowId: idOf, selection }),
          );
          setSelected(NOTHING_SELECTED);
        })
      }
      columns={COLUMNS}
      empty="Không có đơn nào khớp."
      label={label}
      layout={layout}
      more="end"
      narrow={narrow}
      onLayoutChange={setLayout}
      onMore={nothingMore}
      onQueryChange={setQuery}
      onSelectedChange={setSelected}
      query={query}
      rowActions={(order: Order): ReactNode =>
        deleteItem(() => {
          remove([order]);
        })
      }
      rowCount={rowCount}
      rowId={idOf}
      rowName={(order: Order) => order.who}
      rows={rows}
      selected={selected}
      size={size}
      words={FLOWING_WORDS}
    />
  );
}

export { ManyOrders };
