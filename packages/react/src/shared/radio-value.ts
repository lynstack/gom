import type { SyntheticEvent } from "react";

/** A choice of a group of radio buttons, as far as its value goes. */
interface Valued<Value extends string> {
  readonly value: Value;
}

/**
 * The value of the choice whose radio button holds `written`, as the
 * type the app gave it, or nothing when no choice has it. A radio button
 * holds its value as text: this finds the choice it came from.
 */
function valueWritten<Value extends string>(
  options: readonly Valued<Value>[],
  written: string,
): Value | undefined {
  return options.find((option: Valued<Value>) => option.value === written)
    ?.value;
}

/**
 * What the radio buttons of `options` do with a change: they tell
 * `onValueChange` the value of the choice a person made, by a press or
 * by the arrows, as the type the app gave it.
 */
function choiceTeller<Value extends string>(
  options: readonly Valued<Value>[],
  onValueChange: (value: Value) => void,
): (event: SyntheticEvent<HTMLInputElement>) => void {
  return (event: SyntheticEvent<HTMLInputElement>): void => {
    const chosen = valueWritten(options, event.currentTarget.value);
    if (chosen !== undefined) {
      onValueChange(chosen);
    }
  };
}

export { choiceTeller };
