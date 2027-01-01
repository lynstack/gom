"use client";

import { ColumnMenu } from "./column-menu.tsx";
import type { MenuTarget } from "./use-table-menu.ts";
import type { ReactNode } from "react";
import type { ShownColumn } from "./shown-columns.ts";
import { TableMenu } from "./table-menu.tsx";
import type { TableModel } from "./table-model.ts";
import { everyShown } from "./shown-columns.ts";

/** The items for `target`, which is a column or a row, and may have left the table since. */
function itemsOf<Row, Filters extends object>(
  model: TableModel<Row, Filters>,
  { key, kind }: MenuTarget,
): ReactNode {
  const { props } = model;
  if (kind === "row") {
    const row = props.rows?.find((one: Row) => props.rowId(one) === key);
    return row === undefined ? undefined : props.rowActions?.(row);
  }
  const shown = everyShown(model.shown).find(
    ({ column }: ShownColumn<Row>) => column.id === key,
  );
  return shown === undefined ? undefined : (
    <ColumnMenu model={model} shown={shown} />
  );
}

/**
 * What takes the focus once the button of `target` has left the page: for
 * a column that was hidden, the button that shows it again, and for a row
 * that was deleted, the button of the one that took its place, or else
 * the search.
 */
function focusAfter<Row, Filters extends object>(
  { elements }: TableModel<Row, Filters>,
  target: MenuTarget | undefined,
): HTMLElement | null {
  const root = elements.root.current;
  if (target?.kind !== "row" || root === null) {
    return elements.columnsButton.current;
  }
  const rows = root.querySelectorAll<HTMLElement>("[data-part=row-trigger]");
  return (
    rows[Math.min(target.index, rows.length - 1)] ?? root.querySelector("input")
  );
}

/** The menu of the rows and of the columns. */
function TableMenus<Row, Filters extends object>(props: {
  readonly model: TableModel<Row, Filters>;
}): ReactNode {
  const { model } = props;
  return (
    <TableMenu
      fallback={(target: MenuTarget | undefined) => focusAfter(model, target)}
      menu={model.menu}
    >
      {(target: MenuTarget): ReactNode => itemsOf(model, target)}
    </TableMenu>
  );
}

export { TableMenus };
