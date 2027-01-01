"use client";

import { ColumnsButton } from "./columns-button.tsx";
import { NarrowSort } from "./narrow-sort.tsx";
import type { ReactNode } from "react";
import { SearchBox } from "./search-box.tsx";
import type { TableModel } from "./table-model.ts";

/** What stands over the rows: the search, the app's own controls, and what sorts and picks the columns. */
function TableToolbar<Row, Filters extends object>(props: {
  readonly model: TableModel<Row, Filters>;
}): ReactNode {
  const { model } = props;
  const { onLayoutChange, toolbar } = model.props;
  return (
    <div className={model.classNames.toolbar} data-part="toolbar">
      <SearchBox model={model} />
      {toolbar}
      <NarrowSort model={model} />
      {onLayoutChange === undefined ? undefined : (
        <ColumnsButton model={model} />
      )}
    </div>
  );
}

export { TableToolbar };
