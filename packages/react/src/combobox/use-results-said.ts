"use client";

import type { ComboboxCore, ComboboxState } from "./combobox-state.ts";
import { announce } from "@lynstack/gom-core/announce";
import { useEffect } from "react";

/** How long the user has stopped typing before the results are said, in ms: a screen reader says each letter as it is typed. */
const TYPED_FOR_MS = 1000;

/** What there is to say of the search: that it goes on, how many options it found, or that it found none. */
function wordsOf(core: ComboboxCore, state: ComboboxState): string {
  const { emptyText, loadingText, resultsText } = core.field;
  const { count, created } = state.rows;
  if (loadingText !== undefined && loadingText !== "") {
    return loadingText;
  }
  if (count > 0) {
    return resultsText(count);
  }
  // The row that creates an option is read as the active one.
  return created === undefined ? emptyText : "";
}

/** Says to a screen reader what a search gave, once the user has stopped typing. */
function useResultsSaid(core: ComboboxCore, state: ComboboxState): void {
  const { open, query } = state;
  const words = open ? wordsOf(core, state) : "";
  useEffect(() => {
    const wait = setTimeout(() => {
      if (query !== "") {
        announce(words);
      }
    }, TYPED_FOR_MS);
    return (): void => {
      clearTimeout(wait);
    };
  }, [query, words]);
}

export { useResultsSaid };
