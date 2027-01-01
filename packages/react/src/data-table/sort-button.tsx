"use client";

import { directionOf, nextDirection } from "./sorting.ts";
import type { DataTableColumn } from "./data-table-props.ts";
import type { ReactNode } from "react";
import { SortIcon } from "./sort-icon.tsx";
import type { TableModel } from "./table-model.ts";
import { changeQuery } from "@lynstack/gom-core/data-table";

/** The name of a column, as a button that sorts the rows by it. */
function SortButton<Row, Filters extends object>(props: {
  readonly column: DataTableColumn<Row>;
  readonly model: TableModel<Row, Filters>;
}): ReactNode {
  const { column, model } = props;
  const { classNames } = model;
  const { onQueryChange, query } = model.props;
  const direction = directionOf(query, column.id);
  return (
    <button
      className={classNames.sortTrigger}
      data-active={direction === undefined ? undefined : true}
      data-part="sort-trigger"
      onClick={() => {
        const sort = {
          column: column.id,
          direction: nextDirection(query, column),
        };
        onQueryChange(changeQuery(query, { sort }));
      }}
      type="button"
    >
      <span className={classNames.headText} data-part="head-text">
        {column.header}
      </span>
      <SortIcon className={classNames.sortIcon} direction={direction} />
    </button>
  );
}

export { SortButton };
