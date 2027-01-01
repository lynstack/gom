"use client";

import type { CellPlace, Properties, ShownColumn } from "./shown-columns.ts";
import { ColumnHead } from "./column-head.tsx";
import { MEASURES } from "@lynstack/gom-core/data-table";
import { ROLES } from "./roles.ts";
import type { ReactNode } from "react";
import { RowCheck } from "./row-check.tsx";
import type { TableModel } from "./table-model.ts";

/** The width of the empty column, which the table holds. */
const FILLED: Properties = { "--width": "var(--filler)" };

/** The style of a header beside the columns, `width` px wide. */
function widthOf(place: CellPlace, width: number): Properties {
  return { ...place.style, "--width": `${width}px` };
}

/** The header of the checkboxes: one that selects every row that is shown. */
function selectHeadOf<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
): ReactNode {
  const { classNames, selecting, shown } = model;
  return shown.select === undefined ? undefined : (
    <th
      {...ROLES.columnHeader}
      {...shown.select}
      className={classNames.head}
      data-part="head"
      style={widthOf(shown.select, MEASURES.select)}
    >
      <RowCheck
        checked={selecting.page}
        classNames={classNames}
        disabled={model.ids.length === 0}
        label={model.props.words.selectPage}
        onCheckedChange={() => {
          selecting.togglePage();
        }}
      />
    </th>
  );
}

/** The header of the menus of the rows, which only a screen reader reads. */
function actionsHeadOf<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
): ReactNode {
  const { classNames, shown } = model;
  return shown.actions === undefined ? undefined : (
    <th
      {...ROLES.columnHeader}
      {...shown.actions}
      className={classNames.head}
      data-part="head"
      style={widthOf(shown.actions, MEASURES.actions)}
    >
      <span className="sr-only">{model.props.words.actions}</span>
    </th>
  );
}

/** The header of each of `columns`. */
function headsOf<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
  columns: readonly ShownColumn<Row>[],
): ReactNode {
  return columns.map((one: ShownColumn<Row>) => (
    <ColumnHead key={one.column.id} model={model} shown={one} />
  ));
}

/** The header of a data table. */
function TableHeader<Row, Filters extends object>(props: {
  readonly model: TableModel<Row, Filters>;
}): ReactNode {
  const { model } = props;
  const { classNames, shown } = model;
  return (
    <thead {...ROLES.rowGroup} className={classNames.header} data-part="header">
      <tr {...ROLES.row} aria-rowindex={1}>
        {selectHeadOf(model)}
        {headsOf(model, shown.before)}
        {shown.filled ? (
          <td
            aria-hidden="true"
            className={classNames.head}
            data-part="filler"
            data-place="filler"
            style={FILLED}
          />
        ) : undefined}
        {headsOf(model, shown.after)}
        {actionsHeadOf(model)}
      </tr>
    </thead>
  );
}

export { TableHeader };
