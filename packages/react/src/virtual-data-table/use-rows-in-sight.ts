"use client";

import { useEffect, useRef } from "react";
import { MEASURES } from "@lynstack/gom-core/data-table";
import type { TableModel } from "#src/data-table/table-model.ts";
import type { VirtualDataTableBaseProps } from "./virtual-data-table-props.ts";
import type { Virtualizer } from "@tanstack/react-virtual";
import { sameQuery } from "#src/data-table/same-query.ts";
import { useVirtualizer } from "@tanstack/react-virtual";

/** What a list of rows is made from: the table, and what it says of the rows after its last. */
interface VirtualRowsProps<Row, Filters extends object> {
  readonly model: TableModel<Row, Filters>;
  readonly table: VirtualDataTableBaseProps<Row, Filters>;
}

/** The rows to draw, and the room that those out of sight take. */
interface RowsInSight {
  /** The height of the rows after those that are drawn, in px. */
  readonly after: number;
  /** The height of the rows before them. */
  readonly before: number;
  /** The places of the rows to draw. One past the last row is the row that says there are more. */
  readonly indexes: readonly number[];
  /** Learns the height of a row that is drawn. */
  readonly measure: (row: Element | null) => void;
}

/** How many rows are drawn beyond those in sight, at each end. */
const BEYOND = 8;

/** How many rows before the last the next ones are asked for. */
const AHEAD = 10;

/** The place of the last one of a list, told from its end. */
const LAST = -1;

/** The rows have not been asked for. */
const NEVER = -1;

/** The box before it is measured, in px: a server draws the rows that fit in it. */
const BOX = { height: 560, width: 0 } as const;

/** How tall a row is before it is measured, in px: in a list, and in a table of each size. */
const HEIGHTS = { list: 112, md: 45, sm: 37 } as const;

/** How tall a row of `table` is likely to be, in a box as wide as `box`. */
function likelyHeight<Row, Filters extends object>(
  table: VirtualDataTableBaseProps<Row, Filters>,
  box: Element | null,
): number {
  const narrow = box !== null && box.clientWidth < MEASURES.narrow;
  return narrow && table.narrow !== "scroll"
    ? HEIGHTS.list
    : HEIGHTS[table.size ?? "md"];
}

/** Scrolls back to the first row when the user asks for other rows. */
function useBackToTop<Row, Filters extends object>({
  model,
  table,
}: VirtualRowsProps<Row, Filters>): void {
  const { query } = table;
  const { viewport } = model.elements;
  const last = useRef(query);
  useEffect(() => {
    const another = !sameQuery(last.current, query);
    last.current = query;
    if (another) {
      viewport.current?.scrollTo({ top: 0 });
    }
  }, [query, viewport]);
}

/** Asks for more rows once the last one drawn is `near` the end, and once for each answer of `count` rows. */
function useMore(near: boolean, count: number, onMore: () => void): void {
  const asked = useRef(NEVER);
  useEffect(() => {
    if (near && asked.current !== count) {
      onMore();
    }
    asked.current = near ? count : NEVER;
  }, [near, count, onMore]);
}

/** What draws the rows that are in sight, and a few beyond, of `count`. */
function useRowVirtualizer<Row, Filters extends object>(
  { model, table }: VirtualRowsProps<Row, Filters>,
  count: number,
): Virtualizer<HTMLDivElement, Element> {
  const { ids } = model;
  const { viewport } = model.elements;
  // oxlint-disable-next-line react/incompatible-library -- The compiler leaves this hook as it is written, which is what the library needs: its functions read what it holds at each call.
  return useVirtualizer<HTMLDivElement, Element>({
    count,
    estimateSize: () => likelyHeight(table, viewport.current),
    getItemKey: (index: number) => ids[index] ?? index,
    getScrollElement: () => viewport.current,
    initialRect: BOX,
    overscan: BEYOND,
    // Rows measured while they are told of would change the page again, of
    // which WebKit throws an error.
    useAnimationFrameWithResizeObserver: true,
  });
}

/** The rows that are in sight, and a few beyond, of as many as the app holds. */
function useRowsInSight<Row, Filters extends object>(
  props: VirtualRowsProps<Row, Filters>,
): RowsInSight {
  const { more, onMore } = props.table;
  const count = props.model.ids.length;
  const virtualizer = useRowVirtualizer(
    props,
    more === "end" ? count : count + 1,
  );
  const items = virtualizer.getVirtualItems();
  const last = items.at(LAST);
  useBackToTop(props);
  // A table that is hidden draws no row, and is near no end.
  const near = last !== undefined && last.index >= count - AHEAD;
  useMore(near && more === "ready", count, onMore);
  return {
    after: virtualizer.getTotalSize() - (last?.end ?? 0),
    before: items[0]?.start ?? 0,
    indexes: items.map(({ index }: { readonly index: number }) => index),
    measure: virtualizer.measureElement,
  };
}

export { useRowsInSight };
export type { VirtualRowsProps };
