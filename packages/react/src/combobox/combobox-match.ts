/**
 * How what the user types finds an option, with no page. Each word typed
 * must be in the option's label or in one of its keywords, in any order.
 * Neither marks nor capitals count, so `da nang` finds "Đà Nẵng", and a
 * mark that is typed ahead of its word empties no list.
 */
import type { ComboboxEntry, ComboboxOption } from "./combobox-option.ts";
import { isGroup } from "#src/shared/option-groups.ts";
import { withoutMarks } from "#src/shared/without-marks.ts";

/** A part of a label: its text, where that starts, and whether it is what the user typed. */
interface LabelPart {
  readonly at: number;
  readonly matched: boolean;
  readonly text: string;
}

/** What stands inside a word: a letter or a digit. */
const INSIDE = /[\p{Letter}\p{Number}]/u;

/** The place before the first letter, which nothing matches. */
const NOWHERE = -1;

/** What parts one word typed from the next. */
const SPACES = /\s+/u;

/** `text` as it is searched: with no marks and no capitals. */
function searched(text: string): string {
  return withoutMarks(text).toLowerCase();
}

/** The words of `query`, as they are searched for. */
function wordsOf(query: string): readonly string[] {
  return searched(query)
    .split(SPACES)
    .filter((word: string) => word !== "");
}

/** Where a word stands in a text, and whether it starts one of its words. */
interface Place {
  readonly at: number;
  readonly starts: boolean;
}

/**
 * Where `word` stands in `text`: at the start of a word where it can,
 * else inside one. Below zero when it is not there.
 */
function placeOf(word: string, text: string): Place {
  const first = text.indexOf(word);
  let at = first;
  while (at > 0 && INSIDE.test(text.charAt(at - 1))) {
    at = text.indexOf(word, at + 1);
  }
  return at < 0 ? { at: first, starts: false } : { at, starts: true };
}

/** How well an option answers what was typed: each word starts one of its own, or one is only inside a word, or is not there. */
type Rank = "absent" | "inside" | "start";

/** How well `option` answers `words`. */
function rankOf(option: ComboboxOption, words: readonly string[]): Rank {
  const text = searched([option.label, ...(option.keywords ?? [])].join("\n"));
  const places = words.map((word: string) => placeOf(word, text));
  if (places.some((place: Place) => place.at < 0)) {
    return "absent";
  }
  return places.every((place: Place) => place.starts) ? "start" : "inside";
}

/** The options that `words` find: those with each at the start of a word first, then the others, each in their order. */
function optionsFound(
  options: readonly ComboboxOption[],
  words: readonly string[],
): readonly ComboboxOption[] {
  const ranks = options.map((option: ComboboxOption) => rankOf(option, words));
  return (["start", "inside"] as const).flatMap((rank: Rank) =>
    options.filter(
      (_option: ComboboxOption, index: number) => ranks[index] === rank,
    ),
  );
}

/** The entries that `query` finds: in each group the options it finds, and no group that is left with none. */
function entriesFound(
  entries: readonly ComboboxEntry[],
  query: string,
): readonly ComboboxEntry[] {
  const words = wordsOf(query);
  if (words.length === 0) {
    return entries;
  }
  const ungrouped = entries.flatMap((entry: ComboboxEntry) =>
    isGroup(entry) ? [] : [entry],
  );
  if (ungrouped.length === entries.length) {
    return optionsFound(ungrouped, words);
  }
  return entries.flatMap((entry: ComboboxEntry): readonly ComboboxEntry[] => {
    if (!isGroup(entry)) {
      return optionsFound([entry], words);
    }
    const options = optionsFound(entry.options, words);
    return options.length === 0 ? [] : [{ ...entry, options }];
  });
}

/** A letter of a label, as it is written and as it is searched, and where it starts in the label that is searched. */
interface Letter {
  readonly at: number;
  readonly found: string;
  readonly written: string;
}

/** The letters of `label`: one with its marks is one, however its app wrote it. */
function lettersOf(label: string): readonly Letter[] {
  let at = 0;
  return Array.from(label.normalize("NFC"), (written: string) => {
    const found = searched(written);
    const letter = { at, found, written };
    at += found.length;
    return letter;
  });
}

/** The places that `words` match in `text`, a label as it is searched. */
function placesOf(text: string, words: readonly string[]): ReadonlySet<number> {
  return new Set(
    words.flatMap((word: string) => {
      const { at } = placeOf(word, text);
      return at < 0
        ? []
        : Array.from(word, (_letter: string, index: number) => at + index);
    }),
  );
}

/** `label` in parts, each what `query` matches or what it does not, in their order. */
function partsOf(label: string, query: string): readonly LabelPart[] {
  const letters = lettersOf(label);
  const text = letters.map((letter: Letter) => letter.found).join("");
  const places = placesOf(text, wordsOf(query));
  const starts = letters.filter(
    (letter: Letter, index: number) =>
      places.has(letter.at) !== places.has(letters[index - 1]?.at ?? NOWHERE) ||
      index === 0,
  );
  return starts.map((start: Letter, index: number) => {
    const from = letters.indexOf(start);
    const next = starts[index + 1];
    const to = next === undefined ? letters.length : letters.indexOf(next);
    return {
      at: start.at,
      matched: places.has(start.at),
      text: letters
        .slice(from, to)
        .map((letter: Letter) => letter.written)
        .join(""),
    };
  });
}

/** Whether `option` has `text` for its label, whatever the capitals: its marks count. */
function isNamed(option: ComboboxOption, text: string): boolean {
  return (
    option.label.normalize("NFC").toLowerCase() ===
    text.normalize("NFC").toLowerCase()
  );
}

export { entriesFound, isNamed, partsOf };
export type { LabelPart };
