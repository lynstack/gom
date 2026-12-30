"use client";

import type { Dispatch, ReactNode } from "react";
import { ComboboxRoot } from "./combobox-root.tsx";
import type { ComboboxSharedProps } from "./combobox-props.ts";
import { typedValues } from "./typed-values.ts";

/** The props of a MultiCombobox: its text, its options, and the selected values. */
interface MultiComboboxProps<
  Value extends string = string,
> extends ComboboxSharedProps<Value> {
  /**
   * The `value` of each selected option, in the order they were
   * selected, and an empty array when none is. The combobox is
   * controlled: it shows these values.
   */
  readonly value: readonly Value[];
  /**
   * Called with the new array when the user selects an option or removes
   * one, so that your app updates `value`. The array is a new, mutable
   * one, so a `useState<Value[]>` setter fits as it is. It is not called
   * while the combobox is `disabled` or `busy`.
   */
  readonly onValueChange: Dispatch<Value[]>;
  /**
   * The accessible name of the button that removes a selected option,
   * from the option's label: `(label) => "Remove " + label`.
   */
  readonly removeLabel: (label: string) => string;
}

/**
 * Several choices out of a list too long to look through: a Combobox
 * that keeps each selected option as a chip in its box, and its list open
 * for the next one. For a few options, use a CheckboxGroup.
 */
function MultiCombobox<Value extends string>(
  props: MultiComboboxProps<Value>,
): ReactNode {
  const { onValueChange, options, value } = props;

  return (
    <ComboboxRoot
      core={{
        field: props,
        onValues: (next: readonly string[]): void => {
          onValueChange(typedValues(next, value, options));
        },
        removeLabel: props.removeLabel,
        values: value,
      }}
    />
  );
}

export { MultiCombobox };
export type { MultiComboboxProps };
