import {
  COLUMN,
  CORNERS,
  HIDDEN_LABEL,
  LINE,
  LINE_PADDING,
  SURFACE,
  WORDS,
} from "#src/parts/field-parts.ts";
import {
  ITEM,
  ITEM_END,
  ITEM_FOCUSED,
  ITEM_GROUP_LABEL,
  ITEM_MATCH,
  OPTIONS,
} from "#src/parts/float-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import type { FieldSize } from "#src/parts/field-parts.ts";
import { LAYER } from "#src/parts/layer.ts";
import { LOOKS } from "#src/parts/button-parts.ts";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a combobox, by the name Ark UI gives it where it has one.
 * `root` is the column; `text` holds the `label` and `helperText`, the
 * description; `control` is the box, with `inputArea`, what stands before
 * its buttons, and `actions`, the buttons at its end. `inputArea` holds
 * the `input`, after the chips of a combobox of several values:
 * `chipGroup`, the list of them, `chip`, `chipText`, its label, and
 * `chipDeleteTrigger`, the button that removes it, with its cross,
 * `chipDeleteIcon`. `actions` holds `clearTrigger`, with its cross,
 * `clearIcon`, and `trigger`, which opens the list, with its arrow,
 * `indicator`. `errorText`, the error message, is under the box.
 * `positioner` places `content`, the panel of the options; `itemGroup` is
 * a group of options under `itemGroupLabel`, its heading; `item` is an
 * option, or the row that creates one, whose plus is `itemIcon`, with
 * `itemContent`, the column of `itemText`, its label, and
 * `itemDescription`; `itemMatch` is what was typed, marked in the label,
 * and `itemIndicator` the check mark at the end of a selected option.
 * `empty` is the line that stands in the panel when it has no option.
 */
type ComboboxPart =
  | "root"
  | "text"
  | "label"
  | "helperText"
  | "control"
  | "inputArea"
  | "chipGroup"
  | "chip"
  | "chipText"
  | "chipDeleteTrigger"
  | "chipDeleteIcon"
  | "input"
  | "actions"
  | "clearTrigger"
  | "clearIcon"
  | "trigger"
  | "indicator"
  | "positioner"
  | "content"
  | "itemGroup"
  | "itemGroupLabel"
  | "item"
  | "itemIcon"
  | "itemContent"
  | "itemText"
  | "itemMatch"
  | "itemDescription"
  | "itemIndicator"
  | "empty"
  | "errorText";

/** The height of the box of a combobox, with one line of chips or with none: 36 or 40 px. On touch screens (`pointer: coarse`) both are 44 px tall. */
type ComboboxSize = FieldSize;

/** The options of the combobox recipe. */
interface ComboboxRecipeProps {
  /**
   * The height of the box: 36 or 40 px. `compact`, 36 px, is for a
   * toolbar or a row of filters, beside a button of the same size.
   *
   * @default "md"
   */
  readonly size?: ComboboxSize | undefined;
  /**
   * Hides the label visually: it stays available to screen readers, and
   * takes no room.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * Holds several values: the input stands after the chips, and goes to
   * the next line with them.
   *
   * @default false
   */
  readonly multiple?: boolean | undefined;
  /**
   * Classes added to a part, for what the recipe does not set: on
   * `root`, margin, width, grid placement.
   */
  readonly classNames?: SlotClasses<ComboboxPart> | undefined;
}

/**
 * A button inside the box: a ghost button 28 px wide, 4 px from the edge
 * of the box all round, and 44 px each way on a coarse pointer, the whole end of the box.
 * Its ring is inside it, clear of the edge of the box. It ignores a press
 * while the combobox is disabled or in the loading state, whose column
 * dims it with the rest.
 */
const ACTION: string = [
  LOOKS.ghost,
  "inline-flex w-7 shrink-0 cursor-pointer items-center justify-center border [transition:color_150ms,background-color_150ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none aria-disabled:pointer-events-none pointer-coarse:size-11",
].join(" ");

/** The height and the corner of such a button at each size of the box. */
const ACTIONS: Readonly<Record<FieldSize, string>> = {
  compact: "h-7 rounded-sm",
  md: "h-8 rounded-md",
};

/** The line of a row that is no option, as tall as one. */
const ROW =
  "flex min-h-8 items-center gap-2 px-2 py-1.5 pointer-coarse:min-h-11";

/**
 * The class names of each part of a combobox: the column of a text
 * field, with a box that holds the input and its buttons, and a list
 * anchored to it that is styled as a select's. They are written for Ark
 * UI's Combobox, and style each part from its state. The box is styled as
 * focused when its input has the focus, and as invalid when its input
 * has `aria-invalid="true"`; the combobox is dimmed when its root has
 * `aria-disabled="true"`. The panel is animated and measured as the list
 * of a select, and an option is styled as active by `data-highlighted`
 * and as disabled by `data-disabled`.
 */
const comboboxRecipe: SlotRecipe<ComboboxPart, ComboboxRecipeProps> = sva({
  base: {
    // The buttons are 3 px inside the edge, and on a coarse pointer they
    // reach over it, so that 44 px of button make a box of 44 px.
    actions: "flex shrink-0 p-0.75 pointer-coarse:-m-px pointer-coarse:p-0",
    // 28 px tall, and 36 px on a coarse pointer, where its button takes
    // a press 5 px above and under it. Its label is cut at its line,
    // whose 24 px hold the upper mark of Ễ.
    chip: "inline-flex h-7 max-w-full min-w-0 items-center gap-1.5 rounded-full border border-transparent bg-secondary ps-2.5 text-xs/6 font-medium text-secondary-foreground pointer-coarse:h-9 pointer-coarse:text-sm/6",
    chipDeleteIcon: "size-3.5",
    chipDeleteTrigger:
      "relative inline-flex size-6.5 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground [transition:color_150ms,background-color_150ms] hover:bg-accent hover:text-accent-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none aria-disabled:pointer-events-none pointer-coarse:h-8.5 pointer-coarse:w-11 pointer-coarse:after:absolute pointer-coarse:after:inset-x-0 pointer-coarse:after:-inset-y-1.25",
    // The chips stand in the row of the input, and wrap with it.
    chipGroup: "contents",
    chipText: "truncate",
    clearIcon: "size-4",
    clearTrigger: ACTION,
    content: OPTIONS,
    control: `${SURFACE} flex items-start has-[input:focus-visible]:outline-2 has-[input:focus-visible]:-outline-offset-1 has-[input:focus-visible]:outline-ring has-aria-invalid:border-destructive`,
    empty: `${ROW} font-normal text-muted-foreground`,
    errorText: WORDS.errorText,
    helperText: WORDS.helperText,
    indicator: "size-4 shrink-0",
    input: `${LINE} bg-transparent outline-none placeholder:text-muted-foreground`,
    inputArea: "flex min-w-0 flex-auto items-center",
    item: `${ITEM} ${ITEM_FOCUSED}`,
    // A label too long for the list wraps, and breaks a word with no
    // space in it, so that the check stays at the end of its option.
    itemContent: "flex min-w-0 flex-auto flex-col wrap-anywhere",
    itemDescription: "text-xs/4.5 font-normal text-muted-foreground",
    itemGroupLabel: ITEM_GROUP_LABEL,
    itemIcon: "size-4 shrink-0",
    itemIndicator: ITEM_END,
    itemMatch: ITEM_MATCH,
    positioner: LAYER,
    root: `${COLUMN} min-w-0 aria-disabled:opacity-50`,
    trigger: ACTION,
  },
  compoundVariants: [
    {
      classNames: { input: LINE_PADDING.compact },
      variants: { multiple: false, size: "compact" },
    },
    {
      classNames: { input: LINE_PADDING.md },
      variants: { multiple: false, size: "md" },
    },
    // The words of the input start where those of a text field do, 12 px
    // from the edge, whatever the room around the chips.
    {
      classNames: { input: "px-2.25", inputArea: "p-0.75" },
      variants: { multiple: true, size: "compact" },
    },
    {
      classNames: {
        input: "px-1.75",
        inputArea: "p-1.25 pointer-coarse:p-0.75",
      },
      variants: { multiple: true, size: "md" },
    },
  ],
  defaultVariants: { labelHidden: false, multiple: false, size: "md" },
  slots: [
    "root",
    "text",
    "label",
    "helperText",
    "control",
    "inputArea",
    "chipGroup",
    "chip",
    "chipText",
    "chipDeleteTrigger",
    "chipDeleteIcon",
    "input",
    "actions",
    "clearTrigger",
    "clearIcon",
    "trigger",
    "indicator",
    "positioner",
    "content",
    "itemGroup",
    "itemGroupLabel",
    "item",
    "itemIcon",
    "itemContent",
    "itemText",
    "itemMatch",
    "itemDescription",
    "itemIndicator",
    "empty",
    "errorText",
  ],
  variants: {
    labelHidden: {
      false: { label: WORDS.label, text: WORDS.text },
      true: HIDDEN_LABEL,
    },
    multiple: {
      false: {
        input: "min-w-0 flex-auto",
        inputArea: "gap-2 ps-3",
      },
      // As tall with one line of chips. Beside them the input keeps the
      // room of its caret, and that of a word once something is typed.
      true: {
        input: "min-w-10 flex-1 data-typed:min-w-24 py-0.5 pointer-coarse:py-1",
        inputArea: "flex-wrap gap-1 pointer-coarse:gap-2",
      },
    },
    size: {
      compact: {
        clearTrigger: ACTIONS.compact,
        control: CORNERS.compact,
        trigger: ACTIONS.compact,
      },
      md: {
        clearTrigger: ACTIONS.md,
        control: CORNERS.md,
        trigger: ACTIONS.md,
      },
    },
  },
});

export { comboboxRecipe };
export type { ComboboxPart, ComboboxRecipeProps, ComboboxSize };
