"use client";

import type { Order, OrderFilters } from "./data-table-orders.cases.tsx";
import { Button } from "@lynstack/gom-react/button";
import { CheckboxGroup } from "@lynstack/gom-react/checkbox";
import { ChevronDownIcon } from "@lynstack/gom-react/icons/chevron-down";
import type { DataTableQuery } from "@lynstack/gom-react/data-table";
import { Popover } from "@lynstack/gom-react/popover";
import type { ReactNode } from "react";
import { STATUSES } from "./data-table-orders.cases.tsx";
import { changeQuery } from "@lynstack/gom-react/data-table";

/** The states of an order, to pick from. */
const OPTIONS = (["paid", "wait", "sent", "back"] as const).map(
  (value: Order["status"]) => ({ label: STATUSES[value].label, value }),
);

/** The app's own control beside the search: the states that the orders are filtered by. */
function StatusFilter(props: {
  readonly onQueryChange: (query: DataTableQuery<OrderFilters>) => void;
  readonly query: DataTableQuery<OrderFilters>;
}): ReactNode {
  const { onQueryChange, query } = props;
  const { status = [] } = query.filters;
  return (
    <Popover
      label="Trạng thái"
      size="sm"
      trigger={
        <Button size="compact" variant="secondary">
          {status.length === 0 ? "Trạng thái" : `Trạng thái: ${status.length}`}
          <ChevronDownIcon />
        </Button>
      }
    >
      <CheckboxGroup
        label="Trạng thái"
        onValueChange={(next: readonly string[]) => {
          const filters = next.length === 0 ? {} : { status: next };
          onQueryChange(changeQuery(query, { filters }));
        }}
        options={OPTIONS}
        value={OPTIONS.map(
          ({ value }: { readonly value: Order["status"] }) => value,
        ).filter((value: Order["status"]) => status.includes(value))}
      />
    </Popover>
  );
}

export { StatusFilter };
