import { DIMMED, HIDDEN_LABEL, WORDS } from "#src/parts/field-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { CHOICE } from "#src/parts/choice-parts.ts";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a checkbox group, named as the parts of a radio group are.
 * `root` is the group; `text` holds its `label` and its `helperText`
 * (the description); `list` holds a checkbox for each option;
 * `errorText` is below it. Each checkbox takes the class names of the
 * checkbox recipe.
 */
type CheckboxGroupPart =
  "root" | "text" | "label" | "helperText" | "list" | "errorText";

/** The options of the checkbox group recipe. */
interface CheckboxGroupRecipeProps {
  /**
   * Hides the label visually: only screen readers reach it, and it
   * takes no space.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, margin, width, grid placement.
   */
  readonly classNames?: SlotClasses<CheckboxGroupPart> | undefined;
}

/** A recipe of the parts of a group of checkboxes. */
type CheckboxGroupRecipe = SlotRecipe<
  CheckboxGroupPart,
  CheckboxGroupRecipeProps
>;

/**
 * Half as opaque inside a group that is disabled as a whole, and inside
 * one that is busy, which has `aria-disabled="true"` on its root.
 */
const OFF = `${DIMMED} in-aria-disabled:opacity-50`;

/**
 * The class names of the parts of a checkbox group: a `<fieldset>` that
 * holds the label, description and error of a field around a column of
 * checkboxes. The recipe takes no variant for a state: the group is
 * styled as disabled by the root's own `disabled`, and as loading by
 * `aria-disabled="true"` on it. It is shown as invalid by its error and
 * by each of its checkboxes, whose input has `aria-invalid`: the group
 * role has no such state.
 */
const checkboxGroupRecipe: CheckboxGroupRecipe = sva({
  base: {
    errorText: `${WORDS.errorText} ${OFF}`,
    helperText: `${WORDS.helperText} ${OFF}`,
    // A column with nothing between its checkboxes: each is a line.
    list: "grid",
    root: CHOICE.fieldset,
  },
  defaultVariants: { labelHidden: false },
  slots: ["root", "text", "label", "helperText", "list", "errorText"],
  variants: {
    labelHidden: {
      false: { label: `${WORDS.label} ${OFF}`, text: WORDS.text },
      true: HIDDEN_LABEL,
    },
  },
});

export { checkboxGroupRecipe };
export type { CheckboxGroupPart, CheckboxGroupRecipeProps };
