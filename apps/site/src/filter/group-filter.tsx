"use client";

import type { ReactElement, ReactNode } from "react";
import { Button } from "@lynstack/gom-react/button";
import { TextField } from "@lynstack/gom-react/text-field";
import { announce } from "@lynstack/gom-react/announce";
import { plain } from "@/search/search-entry.ts";
import { useState } from "react";

/** One thing that a page lists, as the filter knows it. */
interface Filtered {
  /** What tells it from every other of the page. */
  readonly key: string;
  /** What the page draws of it. */
  readonly shown: ReactNode;
  /** What it is found by: its name, and what it is. */
  readonly words: string;
}

/** The things that a page lists under one heading. */
interface FilteredGroup {
  readonly items: readonly Filtered[];
  readonly name: string;
}

/** What the filter says of what it lists. */
interface FilterWords {
  /** What to try when nothing matches. */
  readonly hint: string;
  /** More than one of what it lists: `components`. */
  readonly many: string;
  /** One of what it lists: `component`. */
  readonly one: string;
  readonly placeholder: string;
}

/** How a page draws its groups: the depth of a heading, and the classes of each part. */
interface FilterLook {
  readonly heading: "h2" | "h3";
  readonly headingClass: string;
  readonly listClass: string;
  readonly sectionClass: string;
}

/** What the filter of a page takes. */
interface GroupFilterProps {
  readonly groups: readonly FilteredGroup[];
  readonly look: FilterLook;
  readonly words: FilterWords;
}

/** Whether `one` answers `typed`: its words hold each word typed, as the search compares words. */
function answers(one: Filtered, typed: string): boolean {
  const words = plain(one.words);
  return plain(typed)
    .split(/\s+/u)
    .every((word: string) => words.includes(word));
}

/** How many the filter shows, in words. */
function countOf(found: number, words: FilterWords): string {
  return `${found} ${found === 1 ? words.one : words.many}`;
}

/** What `group` holds that answers `typed`, under its heading, or nothing in the page when none does. */
function sectionOf(
  group: FilteredGroup,
  typed: string,
  look: FilterLook,
): ReactElement {
  const found = group.items.filter((one: Filtered) => answers(one, typed));
  const heading = `group-${group.name.toLowerCase().replaceAll(" ", "-")}`;
  const Heading = look.heading;
  return (
    <section
      aria-labelledby={heading}
      className={look.sectionClass}
      hidden={found.length === 0}
      key={group.name}
    >
      <Heading
        className={`flex items-baseline gap-2.5 font-semibold ${look.headingClass}`}
        id={heading}
      >
        {group.name}
        <span className="text-sm font-normal text-muted-foreground">
          {found.length}
        </span>
      </Heading>
      <ul className={`grid ${look.listClass}`}>
        {group.items.map((one: Filtered) => (
          <li className="min-w-0" hidden={!found.includes(one)} key={one.key}>
            {one.shown}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** What stands in the place of the groups when nothing answers `typed`, with the way back to them all. */
function nothingFor(
  typed: string,
  words: FilterWords,
  clear: () => void,
): ReactNode {
  return (
    <div className="mt-10 rounded-2xl border border-dashed border-input px-6 py-14 text-center">
      <p className="font-semibold">
        No {words.one} matches “{typed.trim()}”
      </p>
      <p className="mt-1.5 text-sm/6 text-muted-foreground">{words.hint}</p>
      <Button className="mt-5" onClick={clear} variant="outline">
        Clear the filter
      </Button>
    </div>
  );
}

/**
 * What a page lists, each under the heading of its group, under a field
 * that filters it while someone types: what holds each word typed, in
 * any order, stays. A group with no match leaves the page with its
 * heading, and the number left is said to a screen reader. With no
 * script everything shows.
 */
function GroupFilter(props: GroupFilterProps): ReactNode {
  const { groups, look, words } = props;
  const [typed, setTyped] = useState("");

  function foundFor(asked: string): number {
    return groups
      .flatMap((group: FilteredGroup) => group.items)
      .filter((one: Filtered) => answers(one, asked)).length;
  }

  function filter(next: string): void {
    setTyped(next);
    announce(countOf(foundFor(next), words));
  }

  const found = foundFor(typed);
  return (
    <>
      <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
        <TextField
          className="w-full sm:w-80"
          label={`Filter ${words.many}`}
          labelHidden
          onValueChange={filter}
          placeholder={words.placeholder}
          type="search"
          value={typed}
        />
        <p className="text-sm text-muted-foreground" data-count>
          {countOf(found, words)}
        </p>
      </div>
      {groups.map((group: FilteredGroup) => sectionOf(group, typed, look))}
      {found === 0
        ? nothingFor(typed, words, () => {
            filter("");
          })
        : undefined}
    </>
  );
}

export { GroupFilter };
export type { Filtered, FilteredGroup, FilterLook, FilterWords };
