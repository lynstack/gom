import type { ListCollection } from "@ark-ui/react/select";
import type { SelectOption } from "./select-option.ts";
import { createListCollection } from "@ark-ui/react/select";

/** An option as Ark UI holds it: its value, what a typed letter is held against, and whether it can be chosen. */
interface Held {
  readonly value: string;
  readonly label: string;
  readonly disabled: boolean;
}

/** The marks that Unicode writes apart from their letter, once a word is taken apart (NFD). */
const MARKS = /\p{Mark}/gu;

/**
 * `label` with the marks of its letters taken off, "Đà Nẵng" as "Da
 * Nang": what a typed letter is held against. Ark UI looks for the
 * option whose label starts with what was typed, as it is written, so
 * that only `đ` would find "Đà Nẵng": a person at a keyboard types `d`.
 * Đ is no letter with a mark, and is written whole.
 */
function typedAgainst(label: string): string {
  return label
    .normalize("NFD")
    .replaceAll(MARKS, "")
    .replaceAll("Đ", "D")
    .replaceAll("đ", "d");
}

/**
 * The options as Ark UI's Select takes them, in the order they are
 * shown: it moves through them by the keys, passes over one that is
 * disabled, and finds one by a typed letter.
 */
function collectionOf(options: readonly SelectOption[]): ListCollection<Held> {
  return createListCollection<Held>({
    items: options.map((option: SelectOption) => ({
      disabled: option.disabled === true,
      label: typedAgainst(option.label),
      value: option.value,
    })),
  });
}

export { collectionOf, typedAgainst };
export type { Held };
