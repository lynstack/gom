"use client";

import { ROLES } from "./roles.ts";
import type { ReactNode } from "react";
import type { ShownColumn } from "./shown-columns.ts";
import { Skeleton } from "#src/skeleton/skeleton.tsx";
import type { TableModel } from "./table-model.ts";
import { cellsOf } from "./cells.tsx";

/** How many placeholders are drawn, at most: as many as a screen shows. */
const MOST = 10;

/** The width of each placeholder, one after the other, so that they read as words. */
const WIDTHS = ["62%", "48%", "70%", "54%", "66%", "44%"];

/** The placeholder of a cell, in the place of `at`. */
function boneOf(className: string, at: number): ReactNode {
  return (
    <span
      className={className}
      data-part="bone"
      style={{ width: WIDTHS[at % WIDTHS.length] }}
    >
      <Skeleton />
    </span>
  );
}

/** A cell beside the columns, which waits with nothing in it. */
function besideOf(place: object | undefined, className: string): ReactNode {
  return place === undefined ? undefined : (
    <td {...ROLES.cell} {...place} className={className} data-part="cell" />
  );
}

/** What stands in place of the rows until the first answer: as many as a page has, as tall as real ones. */
function WaitingRows<Row, Filters extends object>(props: {
  readonly model: TableModel<Row, Filters>;
}): ReactNode {
  const { classNames, props: table, shown } = props.model;
  const count = Math.min(table.query.pageSize, MOST);
  return Array.from({ length: count }, (_none: unknown, row: number) => (
    <tr {...ROLES.row} className={classNames.row} data-part="row" key={row}>
      {besideOf(shown.select, classNames.cell)}
      {cellsOf(shown, classNames, {
        contentFor: (one: ShownColumn<Row>): ReactNode =>
          boneOf(classNames.bone, row + one.placed.index),
        named: false,
      })}
      {besideOf(shown.actions, classNames.cell)}
    </tr>
  ));
}

export { WaitingRows };
