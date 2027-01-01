import {
  HIDDEN_LABEL,
  LINE_BOX,
  SIZES,
  WORDS,
} from "#src/parts/field-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { LOOKS } from "#src/parts/button-parts.ts";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a password field, under the name Ark UI gives it where it
 * has one. `root` is the column; `text` holds the `label` and
 * `helperText`, the description; `control` holds the `input` and, at its
 * end, `visibilityTrigger`, the button that shows and hides the password,
 * with its icon, `indicator`; `errorText`, the error message, is under it.
 */
type PasswordFieldPart =
  | "root"
  | "text"
  | "label"
  | "helperText"
  | "control"
  | "input"
  | "visibilityTrigger"
  | "indicator"
  | "errorText";

/** The options of the password field recipe. */
interface PasswordFieldRecipeProps {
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
  readonly classNames?: SlotClasses<PasswordFieldPart> | undefined;
}

/** A recipe that takes what a password field's takes, and gives each of its parts its classes. */
type PasswordFieldRecipe = SlotRecipe<
  PasswordFieldPart,
  PasswordFieldRecipeProps
>;

/**
 * The class names of each part of a password field: a text field whose
 * input leaves room at its end for a button, which stands in it. They
 * style the input and the button from their own state, as those of a
 * text field do.
 */
const passwordFieldRecipe: PasswordFieldRecipe = sva({
  base: {
    control: "relative",
    errorText: WORDS.errorText,
    helperText: WORDS.helperText,
    indicator: "size-4",
    // Edge draws a button of its own that shows a password.
    input: `${LINE_BOX} ${SIZES.md} w-full ps-3 pe-11 [&::-ms-reveal]:hidden`,
    root: WORDS.root,
    // 32 px square, 4 px inside the input, and the whole end of the
    // input on a coarse pointer: 44 px. Its ring is inside it, clear of
    // the input's edge, and the column dims it with the rest.
    visibilityTrigger: `${LOOKS.ghost} absolute inset-y-1 end-1 inline-flex w-8 cursor-pointer items-center justify-center rounded-md border [transition:color_150ms,background-color_150ms,scale_120ms_ease-out] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none motion-safe:active:scale-97 pointer-coarse:inset-y-0 pointer-coarse:end-0 pointer-coarse:w-11`,
  },
  defaultVariants: { labelHidden: false },
  slots: [
    "root",
    "text",
    "label",
    "helperText",
    "control",
    "input",
    "visibilityTrigger",
    "indicator",
    "errorText",
  ],
  variants: {
    labelHidden: {
      false: { label: WORDS.label, text: WORDS.text },
      true: HIDDEN_LABEL,
    },
  },
});

export { passwordFieldRecipe };
export type { PasswordFieldPart, PasswordFieldRecipeProps };
