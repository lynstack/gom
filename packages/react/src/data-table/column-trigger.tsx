"use client";

import { DownIcon } from "#src/shared/down-icon.tsx";
import type { ReactNode } from "react";
import type { ShownColumn } from "./shown-columns.ts";
import type { TableModel } from "./table-model.ts";

/** The button that opens the menu of a column. */
function ColumnTrigger<Row, Filters extends object>(props: {
  readonly model: TableModel<Row, Filters>;
  readonly shown: ShownColumn<Row>;
}): ReactNode {
  const { model, shown } = props;
  const { header, id } = shown.column;
  const button = `${model.id}-column-${shown.placed.index}`;
  const { open, target, toggle } = model.menu;
  return (
    <button
      aria-expanded={open && target?.button === button}
      aria-haspopup="menu"
      aria-label={model.props.words.columnMenu(header)}
      className={model.classNames.columnTrigger}
      data-part="column-trigger"
      id={button}
      onClick={() => {
        toggle({ button, index: shown.placed.index, key: id, kind: "column" });
      }}
      type="button"
    >
      <DownIcon className="size-4" />
    </button>
  );
}

export { ColumnTrigger };
