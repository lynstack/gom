"use client";

import { ROLES } from "./roles.ts";
import type { ReactNode } from "react";
import { ScrollBody } from "#src/shared/scroll-body.tsx";
import { TableHeader } from "./table-header.tsx";
import type { TableModel } from "./table-model.ts";
import { bodyOf } from "./table-body.tsx";
import { tableStyle } from "./shown-columns.ts";

/** What a TableGrid takes: the table, and its rows, drawn once there are some. */
interface TableGridProps<Row, Filters extends object> {
  readonly model: TableModel<Row, Filters>;
  readonly rows: ReactNode;
}

/** What tells a screen reader that nobody knows how many rows there are. */
const UNKNOWN = -1;

/** How many rows the whole table has, its header included. */
function rowCountOf<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
): number | undefined {
  const { rowCount } = model.props;
  if (model.answer !== "rows") {
    return undefined;
  }
  return rowCount === undefined ? UNKNOWN : rowCount + 1;
}

/** The table itself, which holds the widths of its columns. */
function tableOf<Row, Filters extends object>(
  props: TableGridProps<Row, Filters>,
): ReactNode {
  const { model, rows } = props;
  const { busy, columns, label, layout } = model.props;
  const waits = busy === true || model.answer === "loading";
  return (
    <table
      {...ROLES.table}
      aria-busy={waits ? true : undefined}
      aria-label={label}
      aria-rowcount={rowCountOf(model)}
      className={model.classNames.table}
      data-part="table"
      id={model.id}
      ref={model.elements.table}
      style={tableStyle(columns, layout, model.shown)}
    >
      <TableHeader model={model} />
      <tbody
        {...ROLES.rowGroup}
        className={model.classNames.body}
        data-part="body"
      >
        {bodyOf(model, rows)}
      </tbody>
    </table>
  );
}

/** The table in the box that scrolls it, under the line that moves while the next answer is on its way. */
function TableGrid<Row, Filters extends object>(
  props: TableGridProps<Row, Filters>,
): ReactNode {
  const { model } = props;
  const { classNames, props: table } = model;
  const renews = table.busy === true && table.rows !== undefined;
  return (
    <div className={classNames.frame} data-part="frame">
      {renews ? (
        <span
          aria-hidden="true"
          className={classNames.busyLine}
          data-part="busy-line"
        />
      ) : undefined}
      <ScrollBody
        bodyRef={model.elements.viewport}
        className={classNames.viewport}
        namedBy={model.id}
        part="viewport"
      >
        {tableOf(props)}
      </ScrollBody>
    </div>
  );
}

export { TableGrid };
