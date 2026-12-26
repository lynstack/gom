import type { ReactNode } from "react";

/** One segment of a SegmentedControl: its value, its label, and its icon. */
interface SegmentOption<Value extends string = string> {
  /**
   * What the control's `value` is while this segment is selected, and
   * what a form submits for it. Unique within the control.
   */
  readonly value: Value;
  /** The segment's label, which is the accessible name of its radio button. */
  readonly label: ReactNode;
  /**
   * An icon before the label, 16 px. It is not part of the accessible
   * name: the label names the segment. Give it `aria-hidden="true"`.
   */
  readonly icon?: ReactNode | undefined;
  /**
   * The segment cannot be selected. It cannot be clicked, and the arrow
   * keys skip it.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
}

export type { SegmentOption };
