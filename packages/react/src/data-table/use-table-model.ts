"use client";

import type { Classes, TableElements, TableModel } from "./table-model.ts";
import { useId, useMemo, useRef } from "react";
import type { DataTableQuery } from "@lynstack/gom-core/data-table";
import type { TableInput } from "./data-table-props.ts";
import { answerOf } from "./answer.ts";
import { dataTableRecipe } from "@lynstack/gom-core/data-table";
import { useArranging } from "./use-arranging.ts";
import { useSaid } from "./use-said.ts";
import { useSelecting } from "./use-selecting.ts";
import { useShownColumns } from "./use-shown-columns.ts";
import { useTableMenu } from "./use-table-menu.ts";

/** What tells one kind of table from the other. */
interface TableKind {
  /** What the rows come to, in words. */
  readonly rowsSaid: string;
  readonly virtual: boolean;
}

/** The classes of a table. */
function useClasses<Row, Filters extends object>(
  props: TableInput<Row, Filters>,
  virtual: boolean,
): Classes {
  const { className, narrow, size } = props;
  return useMemo(
    () =>
      dataTableRecipe({
        classNames: { root: className },
        narrow,
        size,
        virtual,
      }),
    [className, narrow, size, virtual],
  );
}

/** The elements of a table, once they are in the page. */
function useElements(): TableElements {
  const columnsButton = useRef<HTMLButtonElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const table = useRef<HTMLTableElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  return { columnsButton, root, table, viewport };
}

/** The ids of `rows`. */
function idsOf<Row, Filters extends object>(
  props: TableInput<Row, Filters>,
): readonly string[] {
  const { rowId, rows = [] } = props;
  return rows.map((row: Row) => rowId(row));
}

/** Brings the top of `root` into sight, where the page has scrolled past it. */
function showTop(root: Element | null): void {
  if (root !== null && root.getBoundingClientRect().top < 0) {
    root.scrollIntoView({ block: "start" });
  }
}

/** What the parts of a table share, of the props of either kind. */
function useTableModel<Row, Filters extends object>(
  props: TableInput<Row, Filters>,
  kind: TableKind,
): TableModel<Row, Filters> {
  const answer = answerOf(props);
  const elements = useElements();
  const ids = idsOf(props);
  const shown = useShownColumns(props, elements.viewport);
  useSaid(props, answer, kind.rowsSaid);
  return {
    answer,
    arranging: useArranging(props, shown, elements.table),
    classNames: useClasses(props, kind.virtual),
    elements,
    id: useId(),
    ids,
    menu: useTableMenu(),
    props,
    selecting: useSelecting(props, ids),
    shown,
    turnTo: (query: DataTableQuery<Filters>): void => {
      props.onQueryChange(query);
      showTop(elements.root.current);
    },
    ...kind,
  };
}

export { useTableModel };
