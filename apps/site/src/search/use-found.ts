"use client";

import type { SearchResult } from "@/search/search-entry.ts";
import { resultsFor } from "@/search/search-entry.ts";
import { useSearchIndex } from "@/search/use-search-index.ts";
import { useState } from "react";

/** What the search holds while it is open: what was typed, what was found, and which result the arrows are on. */
interface Found {
  /** The place of the result that the arrows are on, from 0. */
  readonly active: number;
  /** Moves the arrows `by` results on, around the end of the list: one less than the list holds is one back. */
  readonly move: (by: number) => void;
  /** Puts the arrows on the result at `at`. */
  readonly point: (at: number) => void;
  readonly query: string;
  readonly results: readonly SearchResult[];
  /** Whether the index is on its way, did not arrive, or is here. */
  readonly state: "failed" | "loading" | "ready";
  /** Takes what a person typed: the arrows are then on the first result. */
  readonly type: (typed: string) => void;
}

/**
 * What the search finds, in the index that the site serves at `href`,
 * for what a person types, and where the arrows are in it.
 */
function useFound(href: string): Found {
  const index = useSearchIndex(href);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const ready = index !== undefined && index !== "failed";
  const results = ready ? resultsFor(index, query) : [];
  return {
    active,
    move: (by: number): void => {
      setActive((at: number) => (at + by) % results.length);
    },
    point: setActive,
    query,
    results,
    state: ready ? "ready" : (index ?? "loading"),
    type: (typed: string): void => {
      setQuery(typed);
      setActive(0);
    },
  };
}

export { useFound };
export type { Found };
