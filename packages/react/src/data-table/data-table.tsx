"use client";

import type { DataTableBaseProps, DataTableProps } from "./data-table-props.ts";
import { PageFooter, pageCountOf } from "./page-footer.tsx";
import { Button } from "#src/button/button.tsx";
import { NoticeRow } from "./notice-row.tsx";
import type { ReactNode } from "react";
import type { TableModel } from "./table-model.ts";
import { TableRow } from "./table-row.tsx";
import { TableShell } from "./table-shell.tsx";
import { firstRowOf } from "@lynstack/gom-core/data-table";
import { useTableModel } from "./use-table-model.ts";

/** What the rows of the page come to, in words: which they are, or that the page is past the last. */
function pageSaid<Row, Filters extends object>(
  table: DataTableBaseProps<Row, Filters>,
): string {
  const { query, rowCount, rows = [], words } = table;
  const before = firstRowOf(query);
  return rows.length === 0
    ? words.pageGone
    : words.range({ from: before + 1, rowCount, to: before + rows.length });
}

/** What stands on a page past the last, as when its rows were deleted: a way back to the last. */
function goneRowOf<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
  table: DataTableBaseProps<Row, Filters>,
): ReactNode {
  const page = table.pages === undefined ? pageCountOf(table) : 1;
  return (
    <NoticeRow model={model} title={table.words.pageGone}>
      <Button
        onClick={() => {
          model.turnTo({
            ...table.query,
            cursor: undefined,
            page: Math.max(1, page),
          });
        }}
        size="sm"
        variant="outline"
      >
        {table.words.lastPage}
      </Button>
    </NoticeRow>
  );
}

/** The rows of the page, each told from the header, which is the first. */
function pageRowsOf<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
): ReactNode {
  const { query, rows = [] } = model.props;
  const header = 1;
  return rows.map((row: Row, index: number) => (
    <TableRow
      index={index}
      key={model.ids[index]}
      model={model}
      position={firstRowOf(query) + header + index + 1}
      row={row}
    />
  ));
}

/**
 * A table of rows that a server answers with, or that the app holds: it
 * shows one page, and says in one query what to ask for when the user
 * searches, sorts, filters or turns the page. It selects rows over every
 * page, hides, widens and pins its columns, and becomes a list where it is
 * narrow.
 */
function DataTable<Row, Filters extends object = object>(
  props: DataTableProps<Row, Filters>,
): ReactNode {
  const table: DataTableBaseProps<Row, Filters> = props;
  const model = useTableModel(table, {
    rowsSaid: pageSaid(table),
    virtual: false,
  });
  return (
    <TableShell
      footer={<PageFooter model={model} table={table} />}
      model={model}
      rows={
        model.answer === "gone" ? goneRowOf(model, table) : pageRowsOf(model)
      }
    />
  );
}

export { DataTable };
