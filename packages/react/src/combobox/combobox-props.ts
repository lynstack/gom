import type {
  ComboboxCreate,
  ComboboxOption,
  ComboboxOptionGroup,
} from "./combobox-option.ts";
import type { ReactNode, Ref } from "react";
import type { ComboboxSize } from "@lynstack/gom-core/combobox";
import type { DataAttributes } from "#src/shared/data-attributes.ts";

/** What a Combobox and a MultiCombobox both take: every prop but the value. */
interface ComboboxSharedProps<
  Value extends string = string,
> extends DataAttributes {
  /**
   * The label: the accessible name of the combobox, and the visible text
   * above it. A click on it moves focus to the input, and does not open
   * the list.
   */
  readonly label: ReactNode;
  /**
   * Hides the label visually. It is still the accessible name of the
   * combobox. Use it only where visible text already names it: a heading
   * above it, the header of its column. Pass that same text as `label`.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * Help text, shown under the label. A screen reader reads it after the
   * name, through `aria-describedby`.
   */
  readonly description?: ReactNode | undefined;
  /**
   * The error message, shown under the box and read after the
   * description. Any truthy value marks the combobox invalid
   * (`aria-invalid="true"`); `undefined`, `null`, `false` and `""` do
   * not. It is not announced when it appears: move focus to the input for
   * it to be read.
   */
  readonly error?: ReactNode | undefined;
  /**
   * The options, in the order they are shown: each an option, or a group
   * of options under a heading. The option of the current value belongs
   * among them when the combobox is first rendered; after that, it keeps
   * its label when a search leaves it out.
   */
  readonly options: readonly (
    ComboboxOption<Value> | ComboboxOptionGroup<Value>
  )[];
  /**
   * The text the input shows while nothing is selected: what to search,
   * never the label.
   */
  readonly placeholder?: string | undefined;
  /**
   * The text in the list when no option matches: "No city found". With
   * `filter="none"` and nothing typed yet, say what to type. Screen
   * readers announce it.
   */
  readonly emptyText: string;
  /**
   * What screen readers announce once the user stops typing, from the
   * number of options that match: `(count) => count + " results"`.
   */
  readonly resultsText: (count: number) => string;
  /**
   * Which options show for what the user typed. `contains` shows those
   * that have every word of it in their label or their keywords, whatever
   * the diacritics and the capitals. `none` shows all of `options`: your
   * app finds them, on a server for example, from `onQueryChange`.
   *
   * @default "contains"
   */
  readonly filter?: "contains" | "none" | undefined;
  /**
   * Called with the text as the user types it, and with `""` once it is
   * dropped: when an option is selected and when the list closes.
   */
  readonly onQueryChange?: ((text: string) => void) | undefined;
  /**
   * The text shown while your app fetches options: "Searching…". While it
   * is set, a spinner replaces the arrow, and the text stands in the list
   * when it has no option. Screen readers announce it.
   */
  readonly loadingText?: string | undefined;
  /**
   * Lets the user create an option from what they typed: a row at the end
   * of the list, while no option has that exact label.
   */
  readonly create?: ComboboxCreate | undefined;
  /**
   * The accessible name of the clear button, such as "Clear city". With
   * it the user can go back to nothing selected; without it there is no
   * such button.
   */
  readonly clearLabel?: string | undefined;
  /**
   * The name the value is submitted under in a form. Without one, a
   * natively submitted form submits nothing for the combobox.
   */
  readonly name?: string | undefined;
  /**
   * The combobox needs a selection: screen readers announce it as
   * required, and the browser blocks form submission while nothing is
   * selected. Nothing visible marks it: write it in the label. To show
   * your own message, pass an `error`.
   *
   * @default false
   */
  readonly required?: boolean | undefined;
  /**
   * The height of the box: 36 or 40 px. `compact`, 36 px, is for a
   * toolbar or a row of filters, beside a Button of the same size.
   * The list is the same at both.
   * On touch screens (`pointer: coarse`) both are 44 px tall.
   *
   * @default "md"
   */
  readonly size?: ComboboxSize | undefined;
  /**
   * The loading state of the whole combobox: the selection is being
   * saved. The input is read-only, exposed as `aria-disabled`, and a
   * spinner replaces the arrow. It keeps focus, and a form still submits
   * the value. For a search in progress, use `loadingText`.
   *
   * @default false
   */
  readonly busy?: boolean | undefined;
  /**
   * Disables the combobox. It cannot be clicked or focused, and a form
   * submits nothing for it. For work in progress, use `busy`.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** Classes for layout only, on the root element: margin, width, grid placement. */
  readonly className?: string | undefined;
  /**
   * The `id` of the input. The ids of the label, of the description and
   * of the error derive from it, with the suffixes `-label`,
   * `-description` and `-error`. Generated with `useId` when omitted.
   */
  readonly id?: string | undefined;
  /**
   * A ref to the input. Use it to move focus to a combobox with an error.
   */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

export type { ComboboxSharedProps };
