import {
  BOX,
  COLUMN,
  HIDDEN_LABEL,
  SIZES,
  WORDS,
} from "#src/parts/field-parts.ts";
import {
  ITEM,
  ITEM_END,
  ITEM_FOCUSED,
  ITEM_GROUP_LABEL,
  OPTIONS,
} from "#src/parts/float-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import type { FieldSize } from "#src/parts/field-parts.ts";
import { LAYER } from "#src/parts/layer.ts";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a select, by the name Ark UI gives it where it has one.
 * `root` is the column; `text` holds the `label` and `helperText`, the
 * description; `trigger` is the button that opens the list, with
 * `valueText`, the label of the selected option or the placeholder, and
 * `indicator`, the arrow at its end; `errorText`, the error message, is
 * under it. `positioner` places `content`, the list; `itemGroup` is a
 * group of options under `itemGroupLabel`, its heading; `item` is an
 * option, with `itemText`, its label, and `itemIndicator`, the check
 * mark at the end of the selected one.
 */
type SelectPart =
  | "root"
  | "text"
  | "label"
  | "helperText"
  | "trigger"
  | "valueText"
  | "indicator"
  | "positioner"
  | "content"
  | "itemGroup"
  | "itemGroupLabel"
  | "item"
  | "itemText"
  | "itemIndicator"
  | "errorText";

/** The height of the trigger of a select: 36 or 40 px. On touch screens (`pointer: coarse`) both are 44 px tall. */
type SelectSize = FieldSize;

/** The options of the select recipe. */
interface SelectRecipeProps {
  /**
   * The height of the trigger: 36 or 40 px. `compact`, 36 px, is for a
   * toolbar or a row of filters, beside a button of the same size.
   *
   * @default "md"
   */
  readonly size?: SelectSize | undefined;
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
  readonly classNames?: SlotClasses<SelectPart> | undefined;
}

/**
 * The class names of each part of a select: the column of a text field,
 * with a button in the box of one where the input is, and a list
 * anchored to it that is styled as a menu's. They are written for Ark
 * UI's Select, and style each part from its state, so the recipe has no
 * variant for that. The trigger is styled as focused when it has keyboard
 * focus, as invalid when it has `aria-invalid="true"`, and as showing
 * its placeholder by `data-placeholder-shown`; the select is dimmed when
 * the trigger is `disabled` or has `aria-disabled="true"`. The list
 * animates in and out by its `data-state`, `open` or `closed`, and
 * scales from `--transform-origin`; it is at least as wide as
 * `--reference-width`, the trigger's width, and never wider or taller
 * than `--available-width` and `--available-height` on its positioner.
 * An option is styled as active by `data-highlighted` and as disabled by
 * `data-disabled`.
 */
const selectRecipe: SlotRecipe<SelectPart, SelectRecipeProps> = sva({
  base: {
    content: OPTIONS,
    errorText: WORDS.errorText,
    helperText: WORDS.helperText,
    indicator: "size-4 shrink-0 text-muted-foreground",
    item: `${ITEM} ${ITEM_FOCUSED}`,
    itemGroupLabel: ITEM_GROUP_LABEL,
    itemIndicator: ITEM_END,
    // A label too long for the list wraps, and breaks a word with no
    // space in it, so that the check stays at the end of its option.
    itemText: "min-w-0 flex-auto wrap-anywhere",
    positioner: LAYER,
    // Dimmed while its trigger is disabled, or busy. The hidden
    // `<select>` holds an `<option>` that is disabled for each option
    // that is, so the column is not dimmed by anything disabled in it,
    // as that of a text field is.
    // Its value is one line that is cut, which would else make it as wide
    // as that line in a grid or in a row: it takes the width it is given.
    root: `${COLUMN} min-w-0 has-[button:disabled]:opacity-50 has-aria-disabled:opacity-50`,
    // The box of a text field, as tall as its line and its padding.
    trigger: `${BOX} px-3 flex w-full cursor-pointer items-center gap-2 text-start disabled:cursor-default aria-disabled:cursor-default`,
    // One line, as tall as its line also while it holds nothing: a value
    // too long for the trigger ends in an ellipsis.
    valueText:
      "min-h-lh min-w-0 flex-auto truncate in-data-placeholder-shown:text-muted-foreground",
  },
  defaultVariants: { labelHidden: false, size: "md" },
  slots: [
    "root",
    "text",
    "label",
    "helperText",
    "trigger",
    "valueText",
    "indicator",
    "positioner",
    "content",
    "itemGroup",
    "itemGroupLabel",
    "item",
    "itemText",
    "itemIndicator",
    "errorText",
  ],
  variants: {
    labelHidden: {
      false: { label: WORDS.label, text: WORDS.text },
      true: HIDDEN_LABEL,
    },
    size: {
      compact: { trigger: SIZES.compact },
      md: { trigger: SIZES.md },
    },
  },
});

export { selectRecipe };
export type { SelectPart, SelectRecipeProps, SelectSize };
