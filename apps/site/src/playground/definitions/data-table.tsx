"use client";

import { Orders } from "@/playground/tables/orders.tsx";
import type { OrdersShown } from "@/playground/tables/orders.tsx";
import { Playground } from "@/playground/playground.tsx";
import type { PlaygroundProps } from "@/playground/control.ts";
import type { PreviewProps } from "@/playground/playground.tsx";
import type { ReactNode } from "react";

const OPENS: OrdersShown = {
  busy: false,
  error: "",
  label: "Orders",
  narrow: "list",
  size: "md",
};

function preview(props: PreviewProps<OrdersShown>): ReactNode {
  return <Orders shown={props.shown} />;
}

/** The playground of DataTable. */
function DataTablePlayground(props: PlaygroundProps): ReactNode {
  return (
    <Playground
      controls={props.controls}
      fixed={[
        "words={WORDS}",
        "columns={COLUMNS}",
        "rowId={(order) => order.id}",
        "rowName={(order) => order.item}",
        "query={query}",
        "onQueryChange={setQuery}",
        "rows={rows}",
        "rowCount={rowCount}",
        'empty="No order matches."',
      ]}
      opens={OPENS}
      preview={preview}
      tag="DataTable"
    />
  );
}

export { DataTablePlayground };
