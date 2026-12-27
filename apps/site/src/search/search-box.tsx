"use client";

import { COMBOBOX, optionId } from "@/search/combobox.ts";
import type { ReactNode, SyntheticEvent } from "react";
import { useEffect, useId } from "react";
import type { Found } from "@/search/use-found.ts";
import type { Go } from "@/search/use-go.ts";
import { SearchFoot } from "@/search/search-foot.tsx";
import { SearchResults } from "@/search/search-results.tsx";
import { SearchStatus } from "@/search/search-status.tsx";
import { TextField } from "@lynstack/gom-react/text-field";
import { useFound } from "@/search/use-found.ts";
import { useGo } from "@/search/use-go.ts";

/** What marks the field of the search, for what opens the search to give it the focus. */
const FIELD = "data-search-field";

/** What the box of the search takes: where its index is, and what closes it. */
interface SearchBoxProps {
  /** Where the site serves the index of the search. */
  readonly index: string;
  /** Called once a person has gone to a result. */
  readonly onGo: () => void;
}

/**
 * What a key does in the field: the arrows move through the list, and
 * Enter goes to the result they are on. A key that composes a letter, as
 * Vietnamese is typed, is the letter's.
 */
function answer(event: SyntheticEvent, found: Found, go: Go): void {
  const pressed = event.nativeEvent;
  const chosen = found.results[found.active];
  if (
    !(pressed instanceof KeyboardEvent) ||
    pressed.isComposing ||
    chosen === undefined
  ) {
    return;
  }
  if (pressed.key === "ArrowDown" || pressed.key === "ArrowUp") {
    event.preventDefault();
    found.move(pressed.key === "ArrowDown" ? 1 : found.results.length - 1);
  } else if (pressed.key === "Enter") {
    event.preventDefault();
    go.go(chosen);
  }
}

/** Keeps the result that the arrows are on, at `active` in the list `list`, in sight. */
function useInSight(list: string, active: number): void {
  useEffect(() => {
    document
      .querySelector(`[id="${optionId(list, active)}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [active, list]);
}

/** What the field of the search takes: what was found, how to go to it, and the id of the list it controls. */
interface Held {
  readonly found: Found;
  readonly go: Go;
  readonly list: string;
}

/**
 * The field of the search, as the field of a combobox: it names the
 * list that it controls, whether there is one, and the result that the
 * arrows are on.
 */
function fieldOf(held: Held): ReactNode {
  const { found, go, list } = held;
  const listed = found.results.length > 0;
  return (
    <TextField
      aria-activedescendant={listed ? optionId(list, found.active) : undefined}
      aria-autocomplete="list"
      aria-controls={list}
      aria-expanded={listed}
      autoCapitalize="off"
      autoComplete="off"
      autoCorrect="off"
      data-search-field=""
      enterKeyHint="go"
      label="Search the docs"
      labelHidden
      onKeyDown={(event: SyntheticEvent) => {
        answer(event, found, go);
      }}
      onValueChange={(typed: string) => {
        found.type(typed);
      }}
      placeholder="Search pages and headings"
      role={COMBOBOX}
      spellCheck={false}
      value={found.query}
    />
  );
}

/** The list of what was found, or what stands in its place when there is none. */
function listOf(held: Held): ReactNode {
  const { found, go, list } = held;
  return found.results.length > 0 ? (
    <SearchResults
      active={found.active}
      go={go}
      id={list}
      onPoint={(at: number) => {
        found.point(at);
      }}
      results={found.results}
    />
  ) : (
    <SearchStatus found={found} />
  );
}

/**
 * The search itself, as a dialog holds it: a field that takes what a
 * person types, over the pages and the headings that hold it. It is a
 * combobox: the focus stays in the field, the arrows move through the
 * list, around its ends, and Enter goes to the result they are on,
 * which is the first until they move.
 */
function SearchBox(props: SearchBoxProps): ReactNode {
  const found = useFound(props.index);
  const go = useGo(props.onGo);
  const list = useId();
  useInSight(list, found.active);
  return (
    <>
      {fieldOf({ found, go, list })}
      <div className="mt-3 h-72">{listOf({ found, go, list })}</div>
      <SearchFoot found={found} />
    </>
  );
}

export { FIELD, SearchBox };
export type { SearchBoxProps };
