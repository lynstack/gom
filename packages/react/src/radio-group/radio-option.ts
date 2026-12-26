import type { ReactNode } from "react";

/** One option of a RadioGroup: its value and its text. */
interface RadioOption<Value extends string = string> {
  /**
   * What the group's `value` is while this option is selected, and what
   * a form submits for it. Unique within the group.
   */
  readonly value: Value;
  /** The option's label, which is the accessible name of its radio button. */
  readonly label: ReactNode;
  /**
   * Help text, shown below the option's label. Screen readers read it
   * after the name.
   */
  readonly description?: ReactNode | undefined;
  /**
   * The option cannot be selected. It cannot be clicked, and the arrow
   * keys skip it.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
}

export type { RadioOption };
