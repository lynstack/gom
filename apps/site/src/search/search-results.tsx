"use client";

import { LISTBOX, OPTION, optionId } from "@/search/combobox.ts";
import type { MouseEvent, ReactElement, ReactNode } from "react";
import type { Go } from "@/search/use-go.ts";
import type { SearchResult } from "@/search/search-entry.ts";

/** What the list of results takes: the results, which one the arrows are on, and what a press does. */
interface SearchResultsProps {
  /** The place of the result that the arrows are on, from 0. */
  readonly active: number;
  /** How a press leads to a result. */
  readonly go: Go;
  /** The id of the list, which the field names as what it controls. */
  readonly id: string;
  /** Called with a result's place when the pointer moves over it. */
  readonly onPoint: (at: number) => void;
  readonly results: readonly SearchResult[];
}

/** Whether `event` is a press that opens a link where it is, and not in a tab or a window of its own. */
function opensHere(event: MouseEvent): boolean {
  return !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
}

/**
 * The results of the search, as the list of a combobox: the field keeps
 * the focus and names the result that the arrows are on, which is
 * marked. A result is a link, so that a press with a key held opens it
 * in a tab of its own.
 */
function SearchResults(props: SearchResultsProps): ReactNode {
  const { active, go, id, onPoint } = props;

  function optionOf(result: SearchResult, at: number): ReactElement {
    return (
      <a
        aria-selected={at === active}
        className="group flex scroll-my-1 items-baseline justify-between gap-3 rounded-lg px-3 py-2 text-sm aria-selected:bg-accent aria-selected:text-accent-foreground pointer-coarse:py-3"
        href={go.hrefOf(result)}
        id={optionId(id, at)}
        key={result.address}
        onClick={(event: MouseEvent) => {
          if (opensHere(event)) {
            event.preventDefault();
            go.go(result);
          }
        }}
        onPointerMove={() => {
          onPoint(at);
        }}
        role={OPTION}
        tabIndex={-1}
      >
        <span className="truncate font-medium">{result.words}</span>
        <span className="shrink-0 text-xs text-muted-foreground group-aria-selected:text-accent-foreground">
          {result.under}
        </span>
      </a>
    );
  }

  return (
    <div
      aria-label="Results"
      className="-mx-2 h-full overflow-y-auto overscroll-contain"
      id={id}
      role={LISTBOX}
    >
      {props.results.map((result: SearchResult, at: number) =>
        optionOf(result, at),
      )}
    </div>
  );
}

export { SearchResults };
export type { SearchResultsProps };
