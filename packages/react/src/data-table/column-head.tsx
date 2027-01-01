"use client";

import type { Properties, ShownColumn } from "./shown-columns.ts";
import { ColumnTrigger } from "./column-trigger.tsx";
import { ROLES } from "./roles.ts";
import type { ReactNode } from "react";
import { ResizeHandle } from "./resize-handle.tsx";
import { SortButton } from "./sort-button.tsx";
import type { TableModel } from "./table-model.ts";
import { directionOf } from "./sorting.ts";
import { widthProperty } from "@lynstack/gom-core/data-table";

/** What a ColumnHead takes: the table, and the column it heads. */
interface ColumnHeadProps<Row, Filters extends object> {
  readonly model: TableModel<Row, Filters>;
  readonly shown: ShownColumn<Row>;
}

/** The name of a column: a button, where the rows can be sorted by it. */
function nameOf<Row, Filters extends object>(
  props: ColumnHeadProps<Row, Filters>,
): ReactNode {
  const { model, shown } = props;
  return shown.column.sort === undefined ? (
    <span className={model.classNames.headText} data-part="head-text">
      {shown.column.header}
    </span>
  ) : (
    <SortButton column={shown.column} model={model} />
  );
}

/** The header of a column: its name, and what arranges it where the user can. */
function ColumnHead<Row, Filters extends object>(
  props: ColumnHeadProps<Row, Filters>,
): ReactNode {
  const { model, shown } = props;
  const { place } = shown;
  const arranged = model.props.onLayoutChange !== undefined;
  const style: Properties = {
    ...place.style,
    "--width": `var(${widthProperty(shown.placed.index)})`,
  };
  return (
    <th
      {...ROLES.columnHeader}
      {...place}
      aria-sort={directionOf(model.props.query, shown.column.id)}
      className={model.classNames.head}
      data-part="head"
      style={style}
    >
      <div className={model.classNames.headContent} data-part="head-content">
        {nameOf(props)}
        {arranged ? <ColumnTrigger model={model} shown={shown} /> : undefined}
      </div>
      {arranged ? <ResizeHandle model={model} shown={shown} /> : undefined}
    </th>
  );
}

export { ColumnHead };
