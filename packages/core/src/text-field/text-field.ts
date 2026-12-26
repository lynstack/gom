import { BOX, HIDDEN_LABEL, WORDS } from "#src/parts/field-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a text field, under the name Ark UI gives it where it has
 * one. `root` is the column; `text` holds the `label` and `helperText`,
 * the description; `input` is the native input; `errorText`, the error
 * message, is under it.
 */
type TextFieldPart =
  "root" | "text" | "label" | "helperText" | "input" | "errorText";

/** The options of the text field recipe. */
interface TextFieldRecipeProps {
  /**
   * Hides the label visually: it stays available to screen readers, and
   * takes no room.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, margin, width, grid placement.
   */
  readonly classNames?: SlotClasses<TextFieldPart> | undefined;
}

/**
 * The class names of each part of a text field: a column that holds the
 * label and the description, a native `<input>`, and the error message.
 * They style the input from its own state, so the recipe has no variant
 * for it: the input is styled as focused when it has focus, as invalid
 * when it has `aria-invalid="true"`, and as disabled when it has the
 * `disabled` attribute.
 */
const textFieldRecipe: SlotRecipe<TextFieldPart, TextFieldRecipeProps> = sva({
  base: {
    errorText: WORDS.errorText,
    helperText: WORDS.helperText,
    // 40 px tall by its line and its padding, and 44 px on a coarse
    // pointer. A value too long for it ends in an ellipsis. Chromium
    // and WebKit cut the placeholder at a box of its own, as tall as its
    // letters and no taller: it is cut at its sides alone, so that the
    // upper mark of Ễ is whole. WebKit gives that box no padding.
    input: `${BOX} text-ellipsis placeholder:overflow-x-clip placeholder:overflow-y-visible`,
    root: WORDS.root,
  },
  defaultVariants: { labelHidden: false },
  slots: ["root", "text", "label", "helperText", "input", "errorText"],
  variants: {
    labelHidden: {
      false: { label: WORDS.label, text: WORDS.text },
      true: HIDDEN_LABEL,
    },
  },
});

export { textFieldRecipe };
export type { TextFieldPart, TextFieldRecipeProps };
