"use client";

import { useEffect, useRef } from "react";
import type { ComboboxState } from "./combobox-state.ts";
import { firstOf } from "./combobox-rows.ts";
import { useComboboxContext } from "@ark-ui/react/combobox";

/**
 * Makes the first option that a text finds the active one, each time the
 * text changes. Ark UI does so only when the options change with it, and
 * a letter that every option has leaves them as they were. Options that
 * come later, from a search of the app, are left to Ark UI: the user may
 * have moved to another one by then.
 */
function useFirstActive(state: ComboboxState): void {
  const { setHighlightValue } = useComboboxContext();
  const { query, rows } = state;
  const follow = useRef<() => void>(undefined);
  useEffect(() => {
    follow.current = (): void => {
      const first = firstOf(rows);
      if (first !== undefined) {
        setHighlightValue(first);
      }
    };
  });
  useEffect(() => {
    if (query !== "") {
      follow.current?.();
    }
  }, [query]);
}

export { useFirstActive };
