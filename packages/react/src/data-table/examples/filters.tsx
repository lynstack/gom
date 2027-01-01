"use client";

import { COLUMNS, FIRST, ORDERS } from "./orders.ts";
import {
  DataTable,
  changeQuery,
  queryRows,
} from "@lynstack/gom-react/data-table";
import type { DataTableQuery } from "@lynstack/gom-react/data-table";
import type { ReactNode } from "react";
import { SegmentedControl } from "@lynstack/gom-react/segmented-control";
import { WORDS } from "./words.ts";
import { useState } from "react";

/** What the user can filter the orders by. One that is `undefined` filters nothing. */
interface Filters {
  readonly status?: string | undefined;
}

/** Your own controls stand beside the search, and change the query with `changeQuery`. */
function DataTableFilters(): ReactNode {
  const [query, setQuery] = useState<DataTableQuery<Filters>>(FIRST);
  const { rowCount, rows } = queryRows(ORDERS, COLUMNS, query);
  return (
    <DataTable
      columns={COLUMNS}
      empty="No order matches."
      label="Orders by status"
      onQueryChange={setQuery}
      query={query}
      rowCount={rowCount}
      rowId={(order) => order.id}
      rowName={(order) => `${order.customer}, ${order.item}`}
      rows={rows}
      toolbar={
        <SegmentedControl
          label="Status"
          labelHidden
          onValueChange={(value) => {
            const status = value === "all" ? undefined : value;
            setQuery(changeQuery(query, { filters: { status } }));
          }}
          options={[
            { label: "All", value: "all" },
            { label: "Paid", value: "Paid" },
            { label: "Waiting", value: "Waiting" },
          ]}
          size="compact"
          value={query.filters.status ?? "all"}
          variant="muted"
        />
      }
      words={WORDS}
    />
  );
}

export { DataTableFilters };
