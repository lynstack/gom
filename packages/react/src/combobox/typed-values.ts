import type { ComboboxEntry, ComboboxOption } from "./combobox-option.ts";
import { optionsIn } from "#src/shared/option-groups.ts";

/**
 * `values`, which Ark UI holds as text, in the app's own type: each is one
 * that the app holds, `held`, or that of one of its options.
 */
function typedValues<Value extends string>(
  values: readonly string[],
  held: readonly Value[],
  entries: readonly ComboboxEntry<Value>[],
): Value[] {
  const known = [
    ...held,
    ...optionsIn<ComboboxOption<Value>>(entries).map(
      (option: ComboboxOption<Value>) => option.value,
    ),
  ];
  return values.flatMap((value: string) => {
    const own = known.find((one: Value) => one === value);
    return own === undefined ? [] : [own];
  });
}

export { typedValues };
