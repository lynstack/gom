import type { ReactNode } from "react";

/** One option of a Combobox: its value, its label, and what else finds it or shows with it. */
interface ComboboxOption<Value extends string = string> {
  /**
   * What the combobox's `value` is, or holds, while this option is
   * selected, and what a form submits for it. Unique within the
   * combobox.
   */
  readonly value: Value;
  /**
   * The option's label. It is text: what the user types is searched in
   * it, and the input shows it while the option is selected.
   */
  readonly label: string;
  /**
   * A second line under the label, in the list alone: an email address,
   * a country. Screen readers read it after the label. It is not
   * searched: repeat it in `keywords` for that.
   */
  readonly description?: string | undefined;
  /**
   * Other words that find the option, which are not shown: an old name,
   * an abbreviation, the email address of a person.
   */
  readonly keywords?: readonly string[] | undefined;
  /**
   * An icon before the label: your own `<svg>`, 16 px (`size-4`), or a
   * small Avatar. It shows in the list, and with the selected option. It
   * is decorative: hide it from screen readers (`aria-hidden`).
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

/** Options of a Combobox under a heading. */
interface ComboboxOptionGroup<Value extends string = string> {
  /** The heading, shown above the options. It is the group's accessible name. */
  readonly label: ReactNode;
  /** The options of the group, in the order they are shown. */
  readonly options: readonly ComboboxOption<Value>[];
}

/** What `options` of a Combobox holds: an option, or a group of options under a heading. */
type ComboboxEntry<Value extends string = string> =
  ComboboxOption<Value> | ComboboxOptionGroup<Value>;

/** The row that creates an option from what the user typed. */
interface ComboboxCreate {
  /** The text of the row, from what the user typed: `(text) => "Create " + text`. */
  readonly label: (text: string) => string;
  /**
   * Called with what the user typed, with no space around it, when they
   * select the row. Add the option to `options`, and select it by
   * setting `value`.
   */
  readonly onCreate: (text: string) => void;
}

export type {
  ComboboxCreate,
  ComboboxEntry,
  ComboboxOption,
  ComboboxOptionGroup,
};
