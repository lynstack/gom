import type { ReactNode } from "react";

/** One option of a CheckboxGroup: its value and its text. */
interface CheckboxOption<Value extends string = string> {
  /**
   * What the group's `value` contains while this option is checked, and
   * what a form submits for it. Unique within the group.
   */
  readonly value: Value;
  /** The option's label, which is the accessible name of its checkbox. */
  readonly label: ReactNode;
  /**
   * Help text, shown below the option's label. Screen readers read it
   * after the name.
   */
  readonly description?: ReactNode | undefined;
  /**
   * The option cannot be checked or cleared. Its checkbox cannot be
   * clicked or focused.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
}

export type { CheckboxOption };
