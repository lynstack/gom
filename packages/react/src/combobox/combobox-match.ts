/**
 * How what the user types finds an option, with no page. Each word typed
 * must be in the option's label or in one of its keywords, in any order.
 */
import type { ComboboxEntry, ComboboxOption } from "./combobox-option.ts";
import { answerOf, wordsOf } from "@lynstack/gom-core/text-match";
import type { Answer } from "@lynstack/gom-core/text-match";
import { isGroup } from "#src/shared/option-groups.ts";

/** How well `option` answers `words`. */
function rankOf(option: ComboboxOption, words: readonly string[]): Answer {
  return answerOf([option.label, ...(option.keywords ?? [])].join("\n"), words);
}

/** The options that `words` find: those with each at the start of a word first, then the others, each in their order. */
function optionsFound(
  options: readonly ComboboxOption[],
  words: readonly string[],
): readonly ComboboxOption[] {
  const ranks = options.map((option: ComboboxOption) => rankOf(option, words));
  return (["start", "inside"] as const).flatMap((rank: Answer) =>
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

/** Whether `option` has `text` for its label, whatever the capitals: its marks count. */
function isNamed(option: ComboboxOption, text: string): boolean {
  return (
    option.label.normalize("NFC").toLowerCase() ===
    text.normalize("NFC").toLowerCase()
  );
}

export { entriesFound, isNamed };
