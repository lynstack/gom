"use client";

import { announce } from "@lynstack/gom-core/announce";
import { useEffect } from "react";

/** How long the user has stopped typing before the results are said, in ms: a screen reader says each letter as it is typed. */
const TYPED_FOR_MS = 1000;

/** Ark UI says its own words, in English: the results are said by `useResultsSaid`, in the app's. */
const UNSAID = {
  highlightedItem: (item: { readonly label: string }): string => item.label,
  loading: "",
  noResults: "",
  resultsCount: (): string => "",
};

/** Says `words`, what the search for `query` gave, to a screen reader, once the user has stopped typing. */
function useResultsSaid(query: string, words: string): void {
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

export { UNSAID, useResultsSaid };
