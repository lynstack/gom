"use client";

import type { ReactNode } from "react";
import { Spinner } from "#src/spinner/spinner.tsx";
import type { TableModel } from "./table-model.ts";

/** How many rows there are, in the words of the app, with a spinner while the next are on their way. */
function TableRange<Row, Filters extends object>(props: {
  readonly model: TableModel<Row, Filters>;
}): ReactNode {
  const { classNames, props: table, rowsSaid } = props.model;
  return (
    <span className={classNames.range} data-part="range">
      {rowsSaid}
      {table.busy === true ? (
        <span className={classNames.rangeBusy} data-part="range-busy">
          <Spinner size="sm" />
        </span>
      ) : undefined}
    </span>
  );
}

export { TableRange };
