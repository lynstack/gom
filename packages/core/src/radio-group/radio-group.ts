import { DIMMED, HIDDEN_LABEL, WORDS } from "#src/parts/field-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import { CHOICE } from "#src/parts/choice-parts.ts";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a radio group, under the name Ark UI gives it. `root` is
 * the group; `text` holds its `label` and its `helperText` (the
 * description); `list` holds each `item`, an option; `errorText` is
 * below it. An item holds its `itemHiddenInput`, the native radio
 * button, its `itemControl`, the circle, which holds the `indicator`,
 * the dot, and its `itemContent`: the `itemText`, its label, and the
 * `itemDescription`.
 */
type RadioGroupPart =
  | "root"
  | "text"
  | "label"
  | "helperText"
  | "list"
  | "item"
  | "itemHiddenInput"
  | "itemControl"
  | "indicator"
  | "itemContent"
  | "itemText"
  | "itemDescription"
  | "errorText";

/** How an option looks: a circle with its text, or a bordered box that is clickable as a whole. */
type RadioGroupVariant = "list" | "card";

/** How the options are laid out: in a column, or in a row that wraps. */
type RadioGroupOrientation = "vertical" | "horizontal";

/** The options of the radio group recipe. */
interface RadioGroupRecipeProps {
  /**
   * How an option looks.
   *
   * @default "list"
   */
  readonly variant?: RadioGroupVariant | undefined;
  /**
   * How the options are laid out.
   *
   * @default "vertical"
   */
  readonly orientation?: RadioGroupOrientation | undefined;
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
  readonly classNames?: SlotClasses<RadioGroupPart> | undefined;
}

/**
 * The class names of each part of a radio group: a `<fieldset>` that
 * holds the label, description and error of a field and a `<label>` for
 * each option, around a native `<input type="radio">`. The classes read
 * the state of each input, so the recipe takes no variant for it: an
 * option is styled as selected when its input is checked, as focused
 * when its input has keyboard focus, and as disabled when it is
 * `disabled`. The group is styled as invalid by `aria-invalid="true"`
 * on the root, and as disabled by the root's own `disabled`.
 */
const radioGroupRecipe: SlotRecipe<RadioGroupPart, RadioGroupRecipeProps> = sva(
  {
    base: {
      errorText: `${WORDS.errorText} ${DIMMED}`,
      helperText: `${WORDS.helperText} ${DIMMED}`,
      // All edge, so that forced colors, which drops a fill, still draws
      // it, and in the page only while its choice holds.
      indicator:
        "hidden size-0 rounded-full border-3 border-primary-foreground group-has-checked:block",
      item: `${CHOICE.line} ${CHOICE.gap}`,
      itemContent: CHOICE.content,
      // The edge of an empty circle is in destructive in an invalid
      // group, which says that it is invalid on its root.
      itemControl: `${CHOICE.box} rounded-full ${CHOICE.empty} ${CHOICE.held} in-aria-invalid:group-not-has-checked:border-destructive`,
      itemDescription: WORDS.helperText,
      itemHiddenInput: CHOICE.input,
      itemText: WORDS.label,
      root: CHOICE.fieldset,
    },
    defaultVariants: {
      labelHidden: false,
      orientation: "vertical",
      variant: "list",
    },
    slots: [
      "root",
      "text",
      "label",
      "helperText",
      "list",
      "item",
      "itemHiddenInput",
      "itemControl",
      "indicator",
      "itemContent",
      "itemText",
      "itemDescription",
      "errorText",
    ],
    variants: {
      labelHidden: {
        false: { label: `${WORDS.label} ${DIMMED}`, text: WORDS.text },
        true: HIDDEN_LABEL,
      },
      orientation: {
        // A row too long for its place goes on in the next line.
        horizontal: { list: "flex flex-wrap" },
        vertical: { list: "grid" },
      },
      variant: {
        // A box of 48 px with one line, which takes the ring. In a row
        // each is as wide as the others, 144 px at least.
        card: {
          item: "min-w-0 flex-1 basis-36 rounded-xl border border-input bg-card px-3 py-3.25 [transition:background-color_150ms,border-color_150ms] not-has-checked:hover:bg-accent has-checked:border-primary has-checked:bg-primary/10 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring",
          list: "gap-2",
        },
        // A line of 32 px, and 44 px on a coarse pointer. The ring is
        // around its circle, which takes the fill of what is hovered.
        list: {
          item: CHOICE.padded,
          itemControl: `${CHOICE.hovered} ${CHOICE.ring}`,
          list: "gap-x-5",
        },
      },
    },
  },
);

export { radioGroupRecipe };
export type {
  RadioGroupOrientation,
  RadioGroupPart,
  RadioGroupRecipeProps,
  RadioGroupVariant,
};
