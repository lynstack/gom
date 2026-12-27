"use client";

import type { ReactElement, ReactNode } from "react";
import { Button } from "@lynstack/gom-react/button";
import { TextField } from "@lynstack/gom-react/text-field";
import { announce } from "@lynstack/gom-react/announce";
import { plain } from "@/search/search-entry.ts";
import { useState } from "react";

/** One component as the filter knows it: what it is found by, and its card. */
interface Filtered {
  readonly card: ReactNode;
  /** What the component is, in a sentence. */
  readonly says: string;
  /** The component's page under `docs`, without `.md`. */
  readonly slug: string;
  readonly title: string;
}

/** The components under one heading of the navigation. */
interface FilteredGroup {
  readonly components: readonly Filtered[];
  readonly name: string;
}

/** Whether `one` answers `asked`, what was typed as the search compares words: in its name, or in what it is. */
function answers(one: Filtered, asked: string): boolean {
  return plain(`${one.title} ${one.says}`).includes(asked);
}

/** How many components the filter shows, in words. */
function countOf(found: number): string {
  return found === 1 ? "1 component" : `${found} components`;
}

/** The components of `group` that answer `asked`, under its heading, or nothing in the page when none does. */
function sectionOf(group: FilteredGroup, asked: string): ReactElement {
  const found = group.components.filter((one: Filtered) => answers(one, asked));
  const heading = `group-${group.name.toLowerCase().replaceAll(" ", "-")}`;
  return (
    <section
      aria-labelledby={heading}
      className="mt-12 first:mt-10"
      hidden={found.length === 0}
      key={group.name}
    >
      <h2
        className="flex items-baseline gap-2.5 text-xl/8 font-semibold tracking-tight"
        id={heading}
      >
        {group.name}
        <span className="text-sm font-normal text-muted-foreground">
          {found.length}
        </span>
      </h2>
      <ul className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {group.components.map((one: Filtered) => (
          <li className="min-w-0" hidden={!found.includes(one)} key={one.slug}>
            {one.card}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** What stands in the place of the cards when nothing answers `typed`, with the way back to them all. */
function nothingFor(typed: string, clear: () => void): ReactNode {
  return (
    <div className="mt-10 rounded-2xl border border-dashed border-input px-6 py-14 text-center">
      <p className="font-semibold">No component matches “{typed.trim()}”</p>
      <p className="mt-1.5 text-sm/6 text-muted-foreground">
        Try a shorter word, or search the whole site from the header.
      </p>
      <Button className="mt-5" onClick={clear} variant="outline">
        Clear the filter
      </Button>
    </div>
  );
}

/**
 * Every component as a card under the heading of its group, under a
 * field that filters them while someone types: by a component's name
 * and by what it is. A group with no match leaves the page with its
 * heading, and the number left is said to a screen reader. With no
 * script every card shows.
 */
function ComponentsFilter(props: {
  readonly groups: readonly FilteredGroup[];
}): ReactNode {
  const [typed, setTyped] = useState("");
  const asked = plain(typed).trim();
  const every = props.groups.flatMap(
    (group: FilteredGroup) => group.components,
  );
  const found = every.filter((one: Filtered) => answers(one, asked)).length;

  function filter(next: string): void {
    const left = every.filter((one: Filtered) =>
      answers(one, plain(next).trim()),
    );
    setTyped(next);
    announce(countOf(left.length));
  }

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
        <TextField
          className="w-full sm:w-80"
          label="Filter components"
          labelHidden
          onValueChange={filter}
          placeholder="Filter by name or by what it does"
          type="search"
          value={typed}
        />
        <p className="text-sm text-muted-foreground" data-count>
          {countOf(found)}
        </p>
      </div>
      {props.groups.map((group: FilteredGroup) => sectionOf(group, asked))}
      {found === 0
        ? nothingFor(typed, () => {
            filter("");
          })
        : undefined}
    </>
  );
}

export { ComponentsFilter };
export type { Filtered, FilteredGroup };
