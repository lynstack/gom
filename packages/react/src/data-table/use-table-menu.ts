"use client";

import { useCallback, useState } from "react";

/** The button that opened the menu of a table, and what its items are about. */
interface MenuTarget {
  /** The `id` of the button. */
  readonly button: string;
  /** Its place among those that are shown. */
  readonly index: number;
  /** The id of the column or of the row. */
  readonly key: string;
  readonly kind: "column" | "row";
}

/** The one menu of a table, which the buttons of its rows and of its columns open. */
interface TableMenuState {
  readonly close: () => void;
  readonly open: boolean;
  /** What opened it last. It stays once the menu is closed, for the focus to return there. */
  readonly target: MenuTarget | undefined;
  /** Opens it for a button, or closes it when that button had opened it. It stays the same function. */
  readonly toggle: (target: MenuTarget) => void;
}

/**
 * One menu for all the rows and the columns: a menu in each row would
 * nearly double the time that a hundred of them take to be drawn.
 */
function useTableMenu(): TableMenuState {
  const [state, setState] = useState<Pick<TableMenuState, "open" | "target">>({
    open: false,
    target: undefined,
  });
  const toggle = useCallback((target: MenuTarget) => {
    setState((last: Pick<TableMenuState, "open" | "target">) => ({
      open: !(last.open && last.target?.button === target.button),
      target,
    }));
  }, []);
  const close = useCallback(() => {
    setState((last: Pick<TableMenuState, "open" | "target">) => ({
      ...last,
      open: false,
    }));
  }, []);
  return { ...state, close, toggle };
}

export { useTableMenu };
export type { MenuTarget, TableMenuState };
