import { HIDDEN_LABEL, WORDS } from "#src/parts/field-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { CHOICE } from "#src/parts/choice-parts.ts";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a checkbox, under the name Ark UI gives it where it has one.
 * `root` is the row, a `<label>`; `hiddenInput` is the native checkbox,
 * which is visually hidden; `control`, the box, holds the `indicator`,
 * the mark; `text` holds the `label`, `helperText` (the description)
 * and `errorText`.
 */
type CheckboxPart =
  | "root"
  | "hiddenInput"
  | "control"
  | "indicator"
  | "text"
  | "label"
  | "helperText"
  | "errorText";

/** The options of the checkbox recipe. */
interface CheckboxRecipeProps {
  /**
   * The checkbox is indeterminate: its box is filled and its mark, a
   * dash, is shown, whatever the state of its input. The browser has no
   * attribute for it, so the classes cannot read it from the input.
   *
   * @default false
   */
  readonly indeterminate?: boolean | undefined;
  /**
   * Hides the label visually: only screen readers reach it. The row is
   * then as wide as what it shows: with no description and no error, a
   * square of 32 px around the box, and of 44 px on a coarse pointer.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, margin, width, grid placement.
   */
  readonly classNames?: SlotClasses<CheckboxPart> | undefined;
}

/**
 * The class names of each part of a checkbox: a `<label>` that holds a
 * native `<input type="checkbox">`, the box rendered for it, and its
 * text. The classes read the input's own state, so the recipe takes no
 * variant for it: the box is styled as checked when the input is
 * checked, as focused when the input has keyboard focus, as invalid
 * when the input has `aria-invalid="true"`, as each input of an invalid
 * group has, and as disabled when the input is `disabled` or has
 * `aria-disabled="true"`. Only the indeterminate state is a variant,
 * `indeterminate`, beside `labelHidden`.
 */
const checkboxRecipe: SlotRecipe<CheckboxPart, CheckboxRecipeProps> = sva({
  base: {
    // A corner of 4 px, and the ring around the box.
    control: `${CHOICE.box} rounded-xs ${CHOICE.ring}`,
    errorText: WORDS.errorText,
    helperText: WORDS.helperText,
    hiddenInput: CHOICE.input,
    // The mark is 16 px at the middle of the box, over its edge too: the
    // box centers what it holds, and does not shrink it.
    indicator: "size-4 shrink-0 text-primary-foreground",
    // A line of 32 px, and 44 px on a coarse pointer, at 14 px. A busy
    // one is dimmed as a disabled one is, and its input keeps the focus.
    root: `${CHOICE.line} has-aria-disabled:pointer-events-none has-aria-disabled:opacity-50 ${CHOICE.padded} text-sm`,
    text: CHOICE.content,
  },
  defaultVariants: { indeterminate: false, labelHidden: false },
  slots: [
    "root",
    "hiddenInput",
    "control",
    "indicator",
    "text",
    "label",
    "helperText",
    "errorText",
  ],
  variants: {
    indeterminate: {
      // The mark is in the page only while the box is checked, so that
      // forced colors, which drops a fill, still tells it from an empty
      // one. An empty box is edged in destructive while it is invalid.
      false: {
        control: `${CHOICE.empty} ${CHOICE.held} ${CHOICE.hovered} group-hover:group-has-checked:bg-primary/90 group-has-aria-invalid:group-not-has-checked:border-destructive`,
        indicator: "hidden group-has-checked:block",
      },
      // Filled as a checked one is. The edge stays, transparent, for
      // forced colors.
      true: {
        control: "border-transparent bg-primary group-hover:bg-primary/90",
        indicator: "block",
      },
    },
    labelHidden: {
      false: { label: WORDS.label, root: CHOICE.gap },
      // The words that are left take the gap with them, so that a box
      // with none stands in the middle of a square, and does not move
      // when an error appears beside it.
      true: {
        errorText: "ms-2.5",
        helperText: "ms-2.5",
        label: HIDDEN_LABEL.label,
        root: "min-h-8 w-fit px-2 pointer-coarse:min-h-11 pointer-coarse:px-3.5",
      },
    },
  },
});

export { checkboxRecipe };
export { checkboxGroupRecipe } from "./checkbox-group.ts";
export type { CheckboxPart, CheckboxRecipeProps };
export type {
  CheckboxGroupPart,
  CheckboxGroupRecipeProps,
} from "./checkbox-group.ts";
