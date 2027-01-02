import {
  BESIDE,
  CORNERS,
  HIDDEN_LABEL,
  HOLDING_ROOT,
  LINE_PADDING,
  WORDS,
} from "#src/parts/field-parts.ts";
import { LOOKS, SQUARES } from "#src/parts/button-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import type { FieldSize } from "#src/parts/field-parts.ts";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a number field, under the name Ark UI gives it where it has
 * one. `root` is the column; `text` holds the `label` and `helperText`,
 * the description; `control` is the box, which holds the `icon`, the
 * `prefix`, the native `input`, the `suffix` and the `actions`: the
 * `decrementTrigger` and the `incrementTrigger`, its two buttons.
 * `errorText`, the error message, is under it.
 */
type NumberFieldPart =
  | "root"
  | "text"
  | "label"
  | "helperText"
  | "control"
  | "icon"
  | "prefix"
  | "input"
  | "suffix"
  | "actions"
  | "decrementTrigger"
  | "incrementTrigger"
  | "errorText";

/** The height of a number field: 36 or 40 px. On touch screens (`pointer: coarse`) both are 44 px tall. */
type NumberFieldSize = FieldSize;

/** The options of the number field recipe. */
interface NumberFieldRecipeProps {
  /**
   * The height of the field: 36 or 40 px. `compact`, 36 px, is for a
   * toolbar or a row of filters, beside a button of the same size.
   *
   * @default "md"
   */
  readonly size?: NumberFieldSize | undefined;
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
  readonly classNames?: SlotClasses<NumberFieldPart> | undefined;
}

/** A recipe that takes what a number field's takes, and gives each of its parts its classes. */
type NumberFieldRecipe = SlotRecipe<NumberFieldPart, NumberFieldRecipeProps>;

/**
 * A button in the box: a ghost icon button, whose ring is inside it,
 * clear of the edge of the box. It is half as opaque with `data-ended`,
 * where the number has no step left, and a field that is disabled dims it
 * with the rest. A finger that holds it neither selects nor zooms.
 */
const TRIGGER: string = [
  LOOKS.ghost,
  "inline-flex cursor-pointer touch-manipulation items-center justify-center border select-none [transition:color_150ms,background-color_150ms] *:size-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none data-ended:opacity-50",
].join(" ");

/**
 * The class names of each part of a number field: a text field that
 * always has a box, with two buttons at its end where the app names them.
 * Its digits are all of one width. They style the field from its own
 * state, as those of a text field do. A `prefix` with `data-joined`
 * touches what is typed.
 */
const numberFieldRecipe: NumberFieldRecipe = sva({
  base: {
    actions: BESIDE.actions,
    control: BESIDE.control,
    decrementTrigger: TRIGGER,
    errorText: WORDS.errorText,
    helperText: WORDS.helperText,
    icon: BESIDE.icon,
    incrementTrigger: TRIGGER,
    input: `${BESIDE.input} tabular-nums`,
    prefix: BESIDE.prefix,
    root: HOLDING_ROOT,
    suffix: BESIDE.suffix,
  },
  defaultVariants: { labelHidden: false, size: "md" },
  slots: [
    "root",
    "text",
    "label",
    "helperText",
    "control",
    "icon",
    "prefix",
    "input",
    "suffix",
    "actions",
    "decrementTrigger",
    "incrementTrigger",
    "errorText",
  ],
  variants: {
    labelHidden: {
      false: { label: WORDS.label, text: WORDS.text },
      true: HIDDEN_LABEL,
    },
    size: {
      compact: {
        control: CORNERS.compact,
        decrementTrigger: SQUARES.xs,
        incrementTrigger: SQUARES.xs,
        input: LINE_PADDING.compact,
      },
      md: {
        control: CORNERS.md,
        decrementTrigger: SQUARES.sm,
        incrementTrigger: SQUARES.sm,
        input: LINE_PADDING.md,
      },
    },
  },
});

export { isAtEnd, stepNumber } from "./step-number.ts";
export { numberFieldRecipe };
export { plainNumber, readNumber, writeNumber } from "./read-number.ts";
export { repeatPress } from "./repeat-press.ts";
export type { NumberFieldPart, NumberFieldRecipeProps, NumberFieldSize };
export type { NumberProblem, NumberRead, NumberRules } from "./read-number.ts";
export type { RepeatingPress } from "./repeat-press.ts";
export type { StepRules } from "./step-number.ts";
