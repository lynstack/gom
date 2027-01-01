"use client";

import { Banner } from "#src/banner/banner.tsx";
import type { ReactNode } from "react";
import { SelectionBar } from "./selection-bar.tsx";
import { TableGrid } from "./table-grid.tsx";
import { TableMenus } from "./table-menus.tsx";
import type { TableModel } from "./table-model.ts";
import { TableToolbar } from "./table-toolbar.tsx";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { retryOf } from "./notice-row.tsx";
import { useImperativeHandle } from "react";

/** What a TableShell takes: the table, its rows, and what stands under them. */
interface TableShellProps<Row, Filters extends object> {
  /** What tells of all the rows, and leads to the others. Drawn while there are some. */
  readonly footer: ReactNode;
  readonly model: TableModel<Row, Filters>;
  readonly rows: ReactNode;
}

/** What went wrong with the next answer, over the rows of the last one. */
function bannerOf<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
): ReactNode {
  const { error, rows } = model.props;
  const wrong = Boolean(error);
  return wrong && rows !== undefined ? (
    <div className={model.classNames.banner} data-part="banner">
      <Banner actions={retryOf(model)} announce="polite" variant="destructive">
        {error}
      </Banner>
    </div>
  ) : undefined;
}

/** All of a table, wherever its rows come from and however they are paged. */
function TableShell<Row, Filters extends object>(
  props: TableShellProps<Row, Filters>,
): ReactNode {
  const { model, rows } = props;
  const { answer, classNames, elements, props: table } = model;
  useImperativeHandle<HTMLDivElement | null, HTMLDivElement | null>(
    table.ref,
    () => elements.root.current,
    [elements.root],
  );
  return (
    <div
      {...dataAttributesOf(table)}
      className={classNames.root}
      data-actions={table.rowActions === undefined ? undefined : true}
      data-arranged={table.onLayoutChange === undefined ? undefined : true}
      data-part="root"
      data-selectable={table.selected === undefined ? undefined : true}
      id={table.id}
      ref={elements.root}
    >
      <TableToolbar model={model} />
      {bannerOf(model)}
      <TableGrid model={model} rows={rows} />
      {answer === "rows" ? (
        <div className={classNames.footer} data-part="footer">
          {props.footer}
        </div>
      ) : undefined}
      <SelectionBar model={model} />
      <TableMenus model={model} />
    </div>
  );
}

export { TableShell };
