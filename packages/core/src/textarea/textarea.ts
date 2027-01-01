import { BOX, HIDDEN_LABEL, SIZES, WORDS } from "#src/parts/field-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a text area, under the name Ark UI gives it where it has
 * one. `root` is the column; `text` holds the `label` and `helperText`,
 * the description; `textarea` is the native text area; `errorText`, the
 * error message, is under it.
 */
type TextareaPart =
  "root" | "text" | "label" | "helperText" | "textarea" | "errorText";

/** The options of the text area recipe. */
interface TextareaRecipeProps {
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
  readonly classNames?: SlotClasses<TextareaPart> | undefined;
}

/**
 * The class names of each part of a text area: the label, the
 * description and the error message of a text field around a native
 * `<textarea>`. They style the text area from its own state, as those of
 * a text field do. Its height comes from its `rows`, which the recipe
 * does not set.
 */
const textareaRecipe: SlotRecipe<TextareaPart, TextareaRecipeProps> = sva({
  base: {
    errorText: WORDS.errorText,
    helperText: WORDS.helperText,
    root: WORDS.root,
    // As tall as its rows, and never under two, which are 64 px, and
    // 72 px on a coarse pointer: a person drags its corner to make it
    // taller, never wider.
    textarea: `${BOX} px-3 ${SIZES.md} min-h-16 resize-y pointer-coarse:min-h-18`,
  },
  defaultVariants: { labelHidden: false },
  slots: ["root", "text", "label", "helperText", "textarea", "errorText"],
  variants: {
    labelHidden: {
      false: { label: WORDS.label, text: WORDS.text },
      true: HIDDEN_LABEL,
    },
  },
});

export { textareaRecipe };
export type { TextareaPart, TextareaRecipeProps };
