"use client";

import type {
  CommandPaletteItem,
  CommandPaletteItemGroup,
} from "@lynstack/gom-react/command-palette";
import { CommandPalette } from "@lynstack/gom-react/command-palette";
import type { Loaded } from "@/search/use-search-index.ts";
import type { ReactNode } from "react";
import type { SearchResult } from "@/search/search-entry.ts";
import { resultsFor } from "@/search/search-entry.ts";
import { searchFoot } from "@/search/search-foot.tsx";
import { useGo } from "@/search/use-go.ts";
import { useSearchIndex } from "@/search/use-search-index.ts";
import { useState } from "react";

/** What the SearchPalette takes: where its index is, and whether it is open. */
interface SearchPaletteProps {
  /** Where the site serves the index of the search. */
  readonly index: string;
  readonly onOpenChange: (open: boolean) => void;
  readonly open: boolean;
}

/** What is said where the list would be, when there is nothing in it. */
function emptyOf(index: Loaded, query: string): string {
  return index === "failed"
    ? "The search did not load. Check your connection, then open it again."
    : `No page or heading holds “${query.trim()}”.`;
}

/** How many results there are, as a person reads it. */
function countOf(count: number): string {
  return count === 1 ? "1 result" : `${count} results`;
}

/** `results`, each with what it is filed under as the heading of a group: the pages of one group stand together. */
function groupsOf(
  results: readonly SearchResult[],
  itemOf: (result: SearchResult) => CommandPaletteItem,
): readonly CommandPaletteItemGroup[] {
  const names = new Set(results.map((result: SearchResult) => result.under));
  return [...names].map((name: string) => ({
    items: results
      .filter((result: SearchResult) => result.under === name)
      .map((result: SearchResult) => itemOf(result)),
    label: name,
  }));
}

/** The items that lead to `results`: in the groups of the navigation while nothing is typed, else the best answer first. */
function useItems(
  results: readonly SearchResult[],
  typed: boolean,
): readonly (CommandPaletteItem | CommandPaletteItemGroup)[] {
  const { go, hrefOf } = useGo();
  const itemOf = (result: SearchResult): CommandPaletteItem => ({
    href: hrefOf(result),
    label: result.words,
    onSelect: (): void => {
      go(result);
    },
    value: result.address,
  });
  return typed
    ? results.map((result: SearchResult) => ({
        ...itemOf(result),
        description: result.under,
      }))
    : groupsOf(results, itemOf);
}

/**
 * The search itself: the library's own command palette, over the pages
 * and the headings that hold what a person types. It fetches its index
 * when it is first opened, and ranks the results itself.
 */
function SearchPalette(props: SearchPaletteProps): ReactNode {
  const { onOpenChange, open } = props;
  const [query, setQuery] = useState("");
  const index = useSearchIndex(props.index, open);
  const results =
    index === undefined || index === "failed" ? [] : resultsFor(index, query);
  return (
    <CommandPalette
      closeLabel="Close"
      emptyText={emptyOf(index, query)}
      filter="none"
      footer={searchFoot(index === undefined ? "" : countOf(results.length))}
      items={useItems(results, query.trim() !== "")}
      label="Search the docs"
      loadingText={index === undefined ? "Loading the search…" : undefined}
      onOpenChange={onOpenChange}
      onQueryChange={setQuery}
      open={open}
      placeholder="Search pages and headings"
      resultsText={countOf}
    />
  );
}

export { SearchPalette };
export type { SearchPaletteProps };
