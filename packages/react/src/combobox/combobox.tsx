"use client";

import { ComboboxRoot } from "./combobox-root.tsx";
import type { ComboboxSharedProps } from "./combobox-props.ts";
import type { ReactNode } from "react";
import { typedValues } from "./typed-values.ts";

/** Every prop of a Combobox, before the rule that ties `clearLabel` to `onValueChange`. */
interface ComboboxBaseProps<
  Value extends string = string,
> extends ComboboxSharedProps<Value> {
  /**
   * The `value` of the selected option, or `undefined` while nothing is
   * selected. The combobox is controlled: it shows this value.
   */
  readonly value: Value | undefined;
  /**
   * Called with the `value` of the option the user selects, so that your
   * app updates `value`. With a `clearLabel` it is also called with
   * `undefined`, when the user clears the selection, and its type says
   * so. It is not called while the combobox is `disabled` or `busy`.
   */
  readonly onValueChange: (value: Value) => void;
}

/** A combobox that can be cleared tells the app of nothing selected, so its `onValueChange` must take it. */
type ComboboxClearProps<Value extends string> =
  | {
      readonly clearLabel: string;
      readonly onValueChange: (value: Value | undefined) => void;
    }
  | { readonly clearLabel?: undefined };

/** The props of a Combobox: its text, its options, and the selected value. */
type ComboboxProps<Value extends string = string> = ComboboxBaseProps<Value> &
  ComboboxClearProps<Value>;

/**
 * One choice out of a list too long to look through: the user types a
 * part of its label, and the list under the input shows the options that
 * match. The value is always that of an option: a text that selects none
 * is dropped when the user leaves. For several choices, use a
 * MultiCombobox.
 */
function Combobox<Value extends string>(
  props: ComboboxProps<Value>,
): ReactNode {
  const { options, value } = props;
  const values = value === undefined ? [] : [value];

  function tell(next: readonly string[]): void {
    const [first] = typedValues(next, values, options);
    if (first !== undefined) {
      props.onValueChange(first);
    } else if (props.clearLabel !== undefined) {
      props.onValueChange(first);
    }
  }

  return (
    <ComboboxRoot
      core={{ field: props, onValues: tell, removeLabel: undefined, values }}
    />
  );
}

export { Combobox };
export type { ComboboxProps };
