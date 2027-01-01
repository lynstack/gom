"use client";

import { COLUMNS, ORDERS } from "#src/data-table/data-table-orders.cases.tsx";
import { FIRST, idOf } from "#src/data-table/data-table-held.cases.tsx";
import type {
  Order,
  OrderFilters,
} from "#src/data-table/data-table-orders.cases.tsx";
import { useEffect, useState } from "react";
import { FLOWING_WORDS } from "./virtual-data-table-words.cases.tsx";
import type { ReactNode } from "react";
import { VirtualDataTable } from "@lynstack/gom-react/virtual-data-table";
import { queryRows } from "@lynstack/gom-react/data-table";

/** How long the server of the case takes, in ms, and how many orders it gives at once. */
const ANSWERS_AFTER = 300;
const AT_ONCE = 30;
/** The place, among the answers, of the one that fails the first time. */
const FAILS_AT = 90;

/** What the app has of the answers to one query. */
interface Loaded {
  /** How many orders are here. */
  readonly count: number;
  readonly failed: boolean;
  /** Whether the app has asked for more. */
  readonly waits: boolean;
}

/** Nothing is here yet, and the first orders are asked for. */
const NONE: Loaded = { count: 0, failed: false, waits: true };

/** What the app has once the server has answered: the answer after 90 orders fails once. */
function answered({ count, failed }: Loaded): Loaded {
  const fails = count === FAILS_AT && !failed;
  return {
    count: fails ? count : count + AT_ONCE,
    failed: fails,
    waits: false,
  };
}

/** Whether there are more orders than the `total`, for a table that has asked. */
function moreOf(
  { count, failed, waits }: Loaded,
  total: number,
): "end" | "failed" | "loading" | "ready" {
  if (waits) {
    return "loading";
  }
  if (failed) {
    return "failed";
  }
  return count >= total ? "end" : "ready";
}

/** A table of orders that asks a slow server for 30 more as the user nears the last. */
function FlowingOrders(): ReactNode {
  const [query, setQuery] = useState(FIRST);
  const [loaded, setLoaded] = useState(NONE);
  const pageSize = ORDERS.length;
  const { rowCount, rows } = queryRows(ORDERS, COLUMNS, { ...query, pageSize });
  useEffect(() => {
    const wait = setTimeout(() => {
      if (loaded.waits) {
        setLoaded(answered(loaded));
      }
    }, ANSWERS_AFTER);
    return (): void => {
      clearTimeout(wait);
    };
  }, [loaded]);
  return (
    <VirtualDataTable<Order, OrderFilters>
      columns={COLUMNS}
      empty="Không có đơn nào khớp."
      label="Đơn hàng"
      more={moreOf(loaded, rowCount)}
      onMore={() => {
        setLoaded({ ...loaded, waits: true });
      }}
      onQueryChange={(next: typeof query) => {
        setQuery(next);
        setLoaded({ ...NONE });
      }}
      query={query}
      rowCount={rowCount}
      rowId={idOf}
      rowName={(order: Order) => order.who}
      rows={loaded.count === 0 ? undefined : rows.slice(0, loaded.count)}
      words={FLOWING_WORDS}
    />
  );
}

export { FlowingOrders };
