"use client";

import type {
  VirtualDataTableBaseProps,
  VirtualDataTableProps,
} from "./virtual-data-table-props.ts";
import type { ReactNode } from "react";
import { TableRange } from "#src/data-table/table-range.tsx";
import { TableShell } from "#src/data-table/table-shell.tsx";
import { VirtualRows } from "./virtual-rows.tsx";
import { useTableModel } from "#src/data-table/use-table-model.ts";

/**
 * A DataTable with no pages: its rows flow on as the user scrolls it, and
 * your app adds the next ones to `rows` when `onMore` asks. Only the rows
 * in sight are in the page, so that ten thousand scroll as ten do. It is
 * 560 px tall, or as tall as the `className` you give it.
 */
function VirtualDataTable<Row, Filters extends object = object>(
  props: VirtualDataTableProps<Row, Filters>,
): ReactNode {
  const table: VirtualDataTableBaseProps<Row, Filters> = props;
  const model = useTableModel(table, {
    rowsSaid: table.words.total(table.rowCount),
    virtual: true,
  });
  return (
    <TableShell
      footer={<TableRange model={model} />}
      model={model}
      rows={<VirtualRows model={model} table={table} />}
    />
  );
}

export { VirtualDataTable };
