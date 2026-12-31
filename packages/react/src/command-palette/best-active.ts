"use client";

import { useEffect, useRef } from "react";
import type { PaletteState } from "./palette-state.ts";
import { enabledIn } from "./palette-view.ts";
import { useComboboxContext } from "@ark-ui/react/combobox";

/** What changes which item is the best one: the text, and whether the items for it are still to come. */
type Asked = Pick<PaletteState, "loading" | "text">;

/**
 * Makes the first item the active one when the palette opens and each
 * time the text changes, so that Enter runs it. Ark UI does so only when
 * the items change with the text. While the app fetches items none is
 * active: those that show may answer an older text. Items that come later
 * are left to Ark UI, since the user may have moved to one by then.
 */
function useBestActive(state: PaletteState): void {
  const { clearHighlightValue, setHighlightValue } = useComboboxContext();
  const { loading, text } = state;
  const follow = useRef<(asked: Asked) => void>(undefined);
  useEffect(() => {
    follow.current = (asked: Asked): void => {
      const [best] = enabledIn(state);
      if (best === undefined || asked.loading) {
        clearHighlightValue();
      } else {
        setHighlightValue(best.value);
      }
    };
  });
  useEffect(() => {
    follow.current?.({ loading, text });
  }, [loading, text]);
}

export { useBestActive };
