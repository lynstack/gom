import type { ReactNode } from "react";

/** One option of a Select: its value, its label, and its icon. */
interface SelectOption<Value extends string = string> {
  /**
   * What the select's `value` is while this option is selected, and what
   * a form submits for it. Unique within the select.
   */
  readonly value: Value;
  /**
   * The option's label, which is its accessible name. It is text: a
   * letter that the user types moves to the option whose label starts
   * with it.
   */
  readonly label: string;
  /**
   * An icon before the label: your own `<svg>`, 16 px (`size-4`). It
   * shows in the list, and in the trigger while the option is selected.
   * It is decorative: hide it from screen readers (`aria-hidden`).
   */
  readonly icon?: ReactNode | undefined;
  /**
   * The option cannot be selected. It cannot be clicked, and the arrow
   * keys skip it.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
}

/** Options of a Select under a heading. */
interface SelectOptionGroup<Value extends string = string> {
  /** The heading, shown above the options. It is the group's accessible name. */
  readonly label: ReactNode;
  /** The options of the group, in the order they are shown. */
  readonly options: readonly SelectOption<Value>[];
}

/** What `options` of a Select holds: an option, or a group of options under a heading. */
type SelectEntry<Value extends string = string> =
  SelectOption<Value> | SelectOptionGroup<Value>;

/** Whether `entry` is a group of options, and not an option. */
function isGroup<Value extends string>(
  entry: SelectEntry<Value>,
): entry is SelectOptionGroup<Value> {
  return "options" in entry;
}

/** Every option of `entries`, those of each group among them, in the order they are shown. */
function optionsIn<Value extends string>(
  entries: readonly SelectEntry<Value>[],
): readonly SelectOption<Value>[] {
  return entries.flatMap((entry: SelectEntry<Value>) =>
    isGroup(entry) ? entry.options : [entry],
  );
}

export { isGroup, optionsIn };
export type { SelectEntry, SelectOption, SelectOptionGroup };
