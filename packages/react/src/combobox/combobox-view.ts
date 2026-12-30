import type { ComboboxCore, ComboboxState } from "./combobox-state.ts";
import type { ComboboxPart } from "@lynstack/gom-core/combobox";
import type { RefObject } from "react";
import type { WholeText } from "./whole-text.ts";

/** What each part of a combobox is drawn from. */
interface ComboboxView {
  readonly classNames: Readonly<Record<ComboboxPart, string>>;
  readonly core: ComboboxCore;
  /** The id of the input, which those of the words and of the list are made from. */
  readonly id: string;
  readonly input: RefObject<HTMLInputElement | null>;
  readonly state: ComboboxState;
  readonly whole: WholeText;
}

/** The id of the list of the combobox `id`. */
function listId(id: string): string {
  return `${id}-list`;
}

export { listId };
export type { ComboboxView };
