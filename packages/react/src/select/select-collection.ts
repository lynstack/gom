import type { ListCollection } from "@ark-ui/react/select";
import type { SelectOption } from "./select-option.ts";
import { createListCollection } from "@ark-ui/react/select";
import { withoutMarks } from "@lynstack/gom-core/text-match";

/** An option as Ark UI holds it: its value, what a typed letter is held against, and whether it can be chosen. */
interface Held {
  readonly value: string;
  readonly label: string;
  readonly disabled: boolean;
}

/**
 * The options as Ark UI's Select takes them, in the order they are
 * shown: it moves through them by the keys, passes over one that is
 * disabled, and finds one by a typed letter. It looks for the option whose
 * label starts with what was typed, as it is written, so each label is
 * handed over with no marks: only `đ` would else find "Đà Nẵng".
 */
function collectionOf(options: readonly SelectOption[]): ListCollection<Held> {
  return createListCollection<Held>({
    items: options.map((option: SelectOption) => ({
      disabled: option.disabled === true,
      label: withoutMarks(option.label),
      value: option.value,
    })),
  });
}

export { collectionOf };
export type { Held };
