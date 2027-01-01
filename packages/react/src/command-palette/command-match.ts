/**
 * Which items of a command palette what the user types finds, and in
 * which order, with no page. The first one is what Enter runs, so the
 * order is finer than that of a combobox: a command that is run by
 * mistake costs more than an option that is selected by mistake.
 */
import type {
  CommandPaletteEntry,
  CommandPaletteItem,
} from "./command-palette-item.ts";
import { answerOf, wordsOf } from "@lynstack/gom-core/text-match";
import type { Answer } from "@lynstack/gom-core/text-match";
import type { ReactNode } from "react";

/** Items that stand together: a group under its heading, or one item alone, which has none. */
interface Block {
  readonly heading: ReactNode;
  readonly options: readonly CommandPaletteItem[];
}

/** An item that was found, and how far it is from the best answer there is, 0. */
interface Found {
  readonly distance: number;
  readonly item: CommandPaletteItem;
}

/** A block of what was found, as far from the best answer as its best item. */
interface FoundBlock extends Block {
  readonly distance: number;
}

/** What makes an item a worse answer, the heaviest first, so that none outweighs the one before it. */
const BY_KEYWORD = 4;
const INSIDE_A_WORD = 2;
const OTHER_MARKS = 1;

/** Each distance there is, from the best answer to the worst: every sum of the three above. */
const DISTANCES = Array.from(
  { length: BY_KEYWORD + INSIDE_A_WORD + OTHER_MARKS + 1 },
  (_none: unknown, distance: number) => distance,
);

/** `entries` in blocks, in their order. */
function blocksOf(entries: readonly CommandPaletteEntry[]): readonly Block[] {
  return entries.map((entry: CommandPaletteEntry) =>
    "items" in entry
      ? { heading: entry.label, options: entry.items }
      : { heading: undefined, options: [entry] },
  );
}

/** Whether `text` has each word of `query` with the very marks it is typed with. */
function hasMarks(text: string, query: string): boolean {
  const written = text.normalize("NFC").toLowerCase();
  return query
    .normalize("NFC")
    .toLowerCase()
    .split(/\s+/u)
    .every((word: string) => written.includes(word));
}

/** How far `text` is from the best answer to `query`, or nothing where it does not hold each word of it. */
function distanceIn(text: string, query: string): number | undefined {
  const answer: Answer = answerOf(text, wordsOf(query));
  if (answer === "absent") {
    return undefined;
  }
  return (
    (answer === "start" ? 0 : INSIDE_A_WORD) +
    (hasMarks(text, query) ? 0 : OTHER_MARKS)
  );
}

/** `item` as `query` finds it: by its label, or else by its label and its keywords together, or not at all. */
function foundBy(item: CommandPaletteItem, query: string): readonly Found[] {
  const inLabel = distanceIn(item.label, query);
  if (inLabel !== undefined) {
    return [{ distance: inLabel, item }];
  }
  const { keywords = [], label } = item;
  const inAll = distanceIn([label, ...keywords].join("\n"), query);
  return inAll === undefined ? [] : [{ distance: BY_KEYWORD + inAll, item }];
}

/** `things` with the nearest to the best answer first, each in its order among those as near. */
function nearestFirst<Thing extends { readonly distance: number }>(
  things: readonly Thing[],
): readonly Thing[] {
  return DISTANCES.flatMap((distance: number) =>
    things.filter((thing: Thing) => thing.distance === distance),
  );
}

/** `block` with what `query` finds of it alone, or nothing where it finds none. */
function foundIn(block: Block, query: string): readonly FoundBlock[] {
  const found = nearestFirst(
    block.options.flatMap((item: CommandPaletteItem) => foundBy(item, query)),
  );
  const [best] = found;
  return best === undefined
    ? []
    : [
        {
          distance: best.distance,
          heading: block.heading,
          options: found.map((one: Found) => one.item),
        },
      ];
}

/**
 * The blocks that `query` finds among `entries`: in each the items it
 * finds, the best answer first, and the block with the best answer of all
 * first, so that the first item of the list is the one the user most
 * likely asks for. With nothing typed, all of them, as the app gave them.
 */
function blocksFound(
  entries: readonly CommandPaletteEntry[],
  query: string,
): readonly Block[] {
  const blocks = blocksOf(entries);
  return wordsOf(query).length === 0
    ? blocks
    : nearestFirst(blocks.flatMap((block: Block) => foundIn(block, query)));
}

export { blocksFound, blocksOf };
export type { Block };
