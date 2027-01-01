"use client";

import { MoreRow } from "./more-row.tsx";
import type { ReactNode } from "react";
import { TableRow } from "#src/data-table/table-row.tsx";
import type { VirtualRowsProps } from "./use-rows-in-sight.ts";
import { useRowsInSight } from "./use-rows-in-sight.ts";

/** The header is the first row of a table, and a row is told from 1. */
const BEFORE_ROWS = 2;

/** The room of the rows that are out of sight, `height` px tall, where there are some. */
function roomOf<Row, Filters extends object>(
  { model }: VirtualRowsProps<Row, Filters>,
  height: number,
): ReactNode {
  return height > 0 ? (
    <tr
      aria-hidden="true"
      className={model.classNames.spacer}
      data-part="spacer"
      style={{ height }}
    />
  ) : undefined;
}

/** The rows in sight, between the room of those before and of those after them. */
function VirtualRows<Row, Filters extends object>(
  props: VirtualRowsProps<Row, Filters>,
): ReactNode {
  const { model, table } = props;
  const { rows = [] } = table;
  const { after, before, indexes, measure } = useRowsInSight(props);
  return (
    <>
      {roomOf(props, before)}
      {indexes.map((index: number): ReactNode => {
        const row = rows[index];
        return row === undefined ? (
          <MoreRow
            index={index}
            key="more"
            measure={measure}
            model={model}
            table={table}
          />
        ) : (
          <TableRow
            index={index}
            key={model.ids[index]}
            measure={measure}
            model={model}
            position={index + BEFORE_ROWS}
            row={row}
          />
        );
      })}
      {roomOf(props, after)}
    </>
  );
}

export { VirtualRows };
