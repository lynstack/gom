"use client";

import type {
  DataTableLayout,
  DataTableSide,
  PlacedColumn,
} from "@lynstack/gom-core/data-table";
import type { ShownColumn, ShownColumns } from "./shown-columns.ts";
import {
  fittedWidth,
  widthWithin,
  widthsOnPage,
  withPin,
} from "@lynstack/gom-core/data-table";
import type { RefObject } from "react";
import type { TableInput } from "./data-table-props.ts";
import { announce } from "@lynstack/gom-core/announce";
import { everyShown } from "./shown-columns.ts";

/** What the user can do with a column, from its menu and from its edge. */
interface Arranging<Row> {
  /** Makes it as wide as the words of its rows. */
  readonly fit: (shown: ShownColumn<Row>) => void;
  readonly hide: (shown: ShownColumn<Row>) => void;
  readonly pin: (
    shown: ShownColumn<Row>,
    side: DataTableSide | undefined,
  ) => void;
  /** Gives it a width, in px. */
  readonly resize: (shown: ShownColumn<Row>, width: number) => void;
  /** Makes it wider by `by` px, or narrower. */
  readonly widen: (shown: ShownColumn<Row>, by: number) => void;
}

/** The width of each column of `shown` as it stands in `table`, by its id. */
function widthsIn<Row>(
  table: Element,
  shown: ShownColumns<Row>,
): Readonly<Record<string, number>> {
  const columns = everyShown(shown);
  const widths = widthsOnPage(
    table,
    columns.map(({ placed }: ShownColumn<Row>): PlacedColumn => placed),
  );
  return Object.fromEntries(
    columns.map(({ column, placed }: ShownColumn<Row>) => [
      column.id,
      widths.get(placed.index) ?? 0,
    ]),
  );
}

/**
 * Gives a column a width. The first one that is chosen fixes the others
 * where they stand, so that only the edge that was moved does.
 */
function useResize<Row, Filters extends object>(
  props: TableInput<Row, Filters>,
  shown: ShownColumns<Row>,
  table: RefObject<HTMLTableElement | null>,
): Pick<Arranging<Row>, "fit" | "resize" | "widen"> {
  const { layout, onLayoutChange, words } = props;

  /** Gives `one` the width that `choose` makes of the table and of the widths in it. */
  function choose(
    one: ShownColumn<Row>,
    widthIn: (on: Element, now: number) => number,
  ): void {
    if (table.current === null) {
      return;
    }
    const now = widthsIn(table.current, shown);
    const { header, id } = one.column;
    const width = widthWithin(widthIn(table.current, now[id] ?? 0));
    onLayoutChange?.({
      ...layout,
      widths: { ...layout?.widths, ...now, [id]: width },
    });
    announce(words.columnWidth(header, width));
  }

  return {
    fit: (one: ShownColumn<Row>): void => {
      choose(one, (on: Element) => fittedWidth(on, one.placed.index));
    },
    resize: (one: ShownColumn<Row>, width: number): void => {
      choose(one, () => width);
    },
    widen: (one: ShownColumn<Row>, by: number): void => {
      choose(one, (_on: Element, now: number) => now + by);
    },
  };
}

/** What the user can do with the columns, each of which tells the app of one new layout. */
function useArranging<Row, Filters extends object>(
  props: TableInput<Row, Filters>,
  shown: ShownColumns<Row>,
  table: RefObject<HTMLTableElement | null>,
): Arranging<Row> {
  const { columns, layout = {}, onLayoutChange, words } = props;

  function tell(next: DataTableLayout): void {
    onLayoutChange?.(next);
  }

  return {
    ...useResize(props, shown, table),
    hide: ({ column }: ShownColumn<Row>): void => {
      tell({ ...layout, hidden: [...(layout.hidden ?? []), column.id] });
    },
    pin: (
      { column }: ShownColumn<Row>,
      side: DataTableSide | undefined,
    ): void => {
      tell(withPin(columns, layout, { id: column.id, side }));
      announce(words.columnPinned(column.header, side));
    },
  };
}

export { useArranging };
export type { Arranging };
