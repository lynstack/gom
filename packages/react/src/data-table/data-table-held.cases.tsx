"use client";

import { COLUMNS, ORDERS } from "./data-table-orders.cases.tsx";
import {
  DataTable,
  NOTHING_SELECTED,
  queryRows,
  selectedRows,
} from "@lynstack/gom-react/data-table";
import type {
  DataTableBaseProps,
  DataTableColumn,
  DataTableLayout,
  DataTableQuery,
  DataTableSelection,
} from "@lynstack/gom-react/data-table";
import type { Order, OrderFilters } from "./data-table-orders.cases.tsx";
import { deleteButton, deleteItem } from "./data-table-delete.cases.tsx";
import type { ReactNode } from "react";
import { StatusFilter } from "./data-table-filter.cases.tsx";
import { WORDS } from "./data-table-words.cases.tsx";
import { useState } from "react";

/** What a case sets of a table that holds its own orders. */
interface HeldOrdersProps extends Pick<
  DataTableBaseProps<Order, OrderFilters>,
  "label" | "narrow" | "size"
> {
  readonly columns?: readonly DataTableColumn<Order>[];
  /** How the columns are arranged at first. */
  readonly layout?: DataTableLayout;
  readonly pageSize?: number;
  /** The ids of the orders that are selected at first. */
  readonly selected?: readonly string[];
}

/** How many orders a page has at first, and may have. */
const PAGE_SIZE = 10;
const PAGE_SIZES = [PAGE_SIZE, PAGE_SIZE + PAGE_SIZE, ORDERS.length];

/** The query of a table as it opens: the newest orders first. */
const FIRST: DataTableQuery<OrderFilters> = {
  filters: {},
  page: 1,
  pageSize: PAGE_SIZE,
  search: "",
  sort: { column: "date", direction: "descending" },
};

/** The orders of a table, and what deletes some of them: one app's own state. */
function useOrders(props: HeldOrdersProps): {
  readonly orders: readonly Order[];
  readonly remove: (gone: readonly Order[]) => void;
  readonly selected: DataTableSelection<OrderFilters>;
  readonly setSelected: (selected: DataTableSelection<OrderFilters>) => void;
} {
  const [orders, setOrders] = useState(ORDERS);
  const [selected, setSelected] = useState<DataTableSelection<OrderFilters>>({
    ids: props.selected ?? [],
    kind: "rows",
  });
  return {
    orders,
    remove: (gone: readonly Order[]): void => {
      setOrders(orders.filter((order: Order) => !gone.includes(order)));
      setSelected(NOTHING_SELECTED);
    },
    selected,
    setSelected,
  };
}

/** The id of an order, which a selection holds. */
function idOf(order: Order): string {
  return order.id;
}

/** A table of orders that the app holds itself, with all that the user can do with one. */
function HeldOrders(props: HeldOrdersProps): ReactNode {
  const { columns = COLUMNS, layout: first = {}, pageSize } = props;
  const { orders, remove, selected, setSelected } = useOrders(props);
  const [query, setQuery] = useState({
    ...FIRST,
    pageSize: pageSize ?? PAGE_SIZE,
  });
  const [layout, setLayout] = useState(first);
  const { rowCount, rows } = queryRows(orders, columns, query);
  return (
    <DataTable
      bulkActions={(selection: DataTableSelection<OrderFilters>): ReactNode =>
        deleteButton(() => {
          remove(selectedRows(orders, { columns, rowId: idOf, selection }));
        })
      }
      columns={columns}
      empty="Không có đơn nào khớp."
      label={props.label}
      layout={layout}
      narrow={props.narrow}
      onLayoutChange={setLayout}
      onQueryChange={setQuery}
      onSelectedChange={setSelected}
      pageSizes={PAGE_SIZES}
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
      selectAll="matching"
      selected={selected}
      size={props.size}
      toolbar={<StatusFilter onQueryChange={setQuery} query={query} />}
      words={WORDS}
    />
  );
}

export { FIRST, HeldOrders, idOf };
