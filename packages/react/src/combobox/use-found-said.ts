"use client";

import type { ComboboxCore, ComboboxState } from "./combobox-state.ts";
import { useResultsSaid } from "#src/shared/results-said.ts";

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
function useFoundSaid(core: ComboboxCore, state: ComboboxState): void {
  useResultsSaid(state.query, state.open ? wordsOf(core, state) : "");
}

export { useFoundSaid };
