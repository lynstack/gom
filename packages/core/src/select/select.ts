import { BOX, COLUMN, HIDDEN_LABEL, WORDS } from "#src/parts/field-parts.ts";
import {
  ITEM,
  ITEM_END,
  ITEM_FOCUSED,
  ITEM_GROUP_LABEL,
  PANEL,
} from "#src/parts/float-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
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

/** The options of the select recipe. */
interface SelectRecipeProps {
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
 * variant for it. The trigger is styled as focused when it has keyboard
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
    // As wide as the trigger at least, and wider for a longer option, to
    // 320 px. Never taller than 288 px: eight options and most of a
    // ninth, which shows that the list scrolls.
    content: `${PANEL} max-h-[min(18rem,var(--available-height))] max-w-[min(20rem,var(--available-width))] min-w-(--reference-width) overflow-y-auto overscroll-contain p-1 font-medium data-[state=closed]:animate-select-out data-[state=open]:animate-select-in`,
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
    // The box of a text field: 40 px tall by its line and its padding,
    // and 44 px on a coarse pointer.
    trigger: `${BOX} px-3 flex w-full cursor-pointer items-center gap-2 text-start disabled:cursor-default aria-disabled:cursor-default`,
    // One line, as tall as its line also while it holds nothing: a value
    // too long for the trigger ends in an ellipsis.
    valueText:
      "min-h-lh min-w-0 flex-auto truncate in-data-placeholder-shown:text-muted-foreground",
  },
  defaultVariants: { labelHidden: false },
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
  },
});

export { selectRecipe };
export type { SelectPart, SelectRecipeProps };
