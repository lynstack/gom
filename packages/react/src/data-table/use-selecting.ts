"use client";

import type {
  DataTableMatch,
  DataTableSelection,
} from "@lynstack/gom-core/data-table";
import {
  NOTHING_SELECTED,
  countSelected,
  idsBetween,
  selectMatching,
  selectRows,
  selectedIn,
  selectionUnder,
} from "@lynstack/gom-core/data-table";
import { useCallback, useEffect, useMemo, useRef } from "react";
import type { TableInput } from "./data-table-props.ts";
import { announce } from "@lynstack/gom-core/announce";

/** What is selected, and what the user can do about it. */
interface Selecting<Filters extends object> {
  /** Clears the selection. */
  readonly clear: () => void;
  /** How many rows are selected. `undefined` for all that match, where the server does not count them. */
  readonly count: number | undefined;
  /** How many of them are not shown. */
  readonly elsewhere: number;
  readonly isSelected: (id: string) => boolean;
  /** Whether every row that matches can be selected now, and is not. */
  readonly offersAll: boolean;
  /** Whether the rows that are shown are all selected, or some of them. */
  readonly page: boolean | "indeterminate";
  readonly selection: DataTableSelection<Filters>;
  /** Selects every row that matches. */
  readonly selectAll: () => void;
  /** Selects a row, or clears it: with Shift, every row from the one before. It stays the same function. */
  readonly select: (id: string, selected: boolean, withShift: boolean) => void;
  /** Selects every row that is shown, or clears them. */
  readonly togglePage: () => void;
}

/** How many of `ids` are selected. */
function selectedAmong(
  ids: readonly string[],
  isSelected: (id: string) => boolean,
): number {
  return ids.filter((id: string) => isSelected(id)).length;
}

/** What the checkbox of the page shows for `on` rows of `all`. */
function pageState(on: number, all: number): boolean | "indeterminate" {
  if (on === 0) {
    return false;
  }
  return on === all ? true : "indeterminate";
}

/** Tells the app of a selection: of nothing, once no row is left in it. */
function useTell<Row, Filters extends object>(
  props: TableInput<Row, Filters>,
): (next: DataTableSelection<Filters>) => void {
  const { onSelectedChange, rowCount } = props;
  return (next: DataTableSelection<Filters>): void => {
    onSelectedChange?.(
      countSelected(next, rowCount) === 0 ? NOTHING_SELECTED : next,
    );
  };
}

/**
 * A press on the checkbox of a row, as one function for every draw, so
 * that the rows need not be drawn again for it.
 */
function useSelect<Filters extends object>(now: {
  readonly ids: readonly string[];
  readonly selection: DataTableSelection<Filters>;
  readonly tell: (next: DataTableSelection<Filters>) => void;
}): Selecting<Filters>["select"] {
  const last = useRef(now);
  const from = useRef<string>(undefined);
  useEffect(() => {
    last.current = now;
  });
  return useCallback((id: string, selected: boolean, withShift: boolean) => {
    const { ids, selection, tell } = last.current;
    const start = withShift ? from.current : undefined;
    from.current = id;
    tell(selectRows(selection, idsBetween(ids, start, id), selected));
  }, []);
}

/** Whether every row that matches can be selected now: once the answer that counts them is here. */
function offersAllOf<Row, Filters extends object>(
  props: TableInput<Row, Filters>,
  selection: DataTableSelection<Filters>,
): boolean {
  const { rowCount, rows, selectAll } = props;
  return (
    selectAll === "matching" &&
    selection.kind === "rows" &&
    props.busy !== true &&
    rows !== undefined &&
    (rowCount === undefined || rowCount > rows.length)
  );
}

/** The rows that are selected under the query, `ids` being those that are shown. */
function useSelecting<Row, Filters extends object>(
  props: TableInput<Row, Filters>,
  ids: readonly string[],
): Selecting<Filters> {
  const { query, rowCount, selected = NOTHING_SELECTED, words } = props;
  const match: DataTableMatch<Filters> = query;
  const selection = selectionUnder(selected, match);
  const isSelected = useMemo(() => selectedIn(selection), [selection]);
  const tell = useTell(props);
  const count = countSelected(selection, rowCount);
  const on = selectedAmong(ids, isSelected);
  const page = pageState(on, ids.length);
  return {
    clear: (): void => {
      tell(NOTHING_SELECTED);
    },
    count,
    elsewhere: (count ?? on) - on,
    isSelected,
    offersAll: offersAllOf(props, selection),
    page,
    select: useSelect({ ids, selection, tell }),
    selectAll: (): void => {
      tell(selectMatching(match));
      announce(words.selectedAll(rowCount, rowCount));
    },
    selection,
    togglePage: (): void => {
      tell(selectRows(selection, ids, page !== true));
    },
  };
}

export { useSelecting };
export type { Selecting };
