import type { SelectEntry, SelectOption } from "./select-option.ts";
import { useEffect, useMemo } from "react";
import type { Held } from "./select-collection.ts";
import type { ListCollection } from "@ark-ui/react/select";
import { collectionOf } from "./select-collection.ts";
import { optionsIn } from "#src/shared/option-groups.ts";
import { warnInDevelopment } from "#src/shared/dev-warning.ts";

/** What Ark UI says of a change: the values that hold, as text. */
interface Change {
  readonly value: readonly string[];
}

/** What a Select hands Ark UI of its options and of its value, and takes back. */
interface SelectState<Value extends string> {
  /** The options as Ark UI takes them. */
  readonly collection: ListCollection<Held>;
  /** The selected option, or nothing while there is none. */
  readonly held: SelectOption<Value> | undefined;
  /** Tells the app the value of the option that the user selected, in the app's own type. */
  readonly tell: (change: Change) => void;
}

/** The option of `options` whose value is `value`, or nothing when none has it. */
function optionOf<Value extends string>(
  options: readonly SelectOption<Value>[],
  value: string | undefined,
): SelectOption<Value> | undefined {
  return options.find((option: SelectOption<Value>) => option.value === value);
}

/**
 * Warns in development while `value` is one that no option has: the
 * select then shows its placeholder, as with nothing selected.
 */
function useValueKnown(value: string | undefined, known: boolean): void {
  useEffect(() => {
    if (value !== undefined && !known) {
      warnInDevelopment(
        `Gốm: a Select has the value "${value}", which none of its options has, so it shows its placeholder. Pass the value of one of its options, or undefined while nothing is selected.`,
      );
    }
  }, [known, value]);
}

/**
 * The options and the value of a Select as Ark UI takes them. Ark UI
 * holds values as text, several of them, and says a change with all
 * that hold: a Select has one value, in the type of its options, and
 * tells the app that value alone. A change to no value, which a form
 * that is reset can ask for, is not told: `onValueChange` takes a value.
 */
function useSelectState<Value extends string>(
  entries: readonly SelectEntry<Value>[],
  value: Value | undefined,
  onValueChange: (value: Value) => void,
): SelectState<Value> {
  const options = useMemo(
    () => optionsIn<SelectOption<Value>>(entries),
    [entries],
  );
  const collection = useMemo(() => collectionOf(options), [options]);
  const held = optionOf(options, value);
  useValueKnown(value, held !== undefined);
  return {
    collection,
    held,
    tell: (change: Change): void => {
      const chosen = optionOf(options, change.value[0]);
      if (chosen !== undefined) {
        onValueChange(chosen.value);
      }
    },
  };
}

export { useSelectState };
