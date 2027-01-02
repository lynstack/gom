import {
  BESIDE,
  CORNERS,
  HIDDEN_LABEL,
  HOLDING_ROOT,
  LINE_BOX,
  LINE_PADDING,
  SIZES,
  WORDS,
} from "#src/parts/field-parts.ts";
import type { SlotClasses, SlotRecipe } from "@lynstack/class-recipe";
import type { FieldSize } from "#src/parts/field-parts.ts";
import { sva } from "@lynstack/class-recipe";

/**
 * A part of a text field, under the name Ark UI gives it where it has
 * one. `root` is the column; `text` holds the `label` and `helperText`,
 * the description; `input` is the native input; `errorText`, the error
 * message, is under it. In a field that is `affixed`, `control` is the
 * box, which holds the `icon`, the `prefix`, the `input`, the `suffix`
 * and the `actions`, its buttons, in this order.
 */
type TextFieldPart =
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
  | "errorText";

/** The height of the input of a text field: 36 or 40 px. On touch screens (`pointer: coarse`) both are 44 px tall. */
type TextFieldSize = FieldSize;

/** The options of the text field recipe. */
interface TextFieldRecipeProps {
  /**
   * The height of the input: 36 or 40 px. `compact`, 36 px, is for a
   * toolbar or a row of filters, beside a button of the same size.
   *
   * @default "md"
   */
  readonly size?: TextFieldSize | undefined;
  /**
   * Hides the label visually: it stays available to screen readers, and
   * takes no room.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * Whether the input stands in a box, `control`, with what is beside
   * it: an icon, a prefix, a suffix or buttons. The box then has the edge
   * and the background, which the input has when it stands alone.
   *
   * @default false
   */
  readonly affixed?: boolean | undefined;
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
 * for that: the input is styled as focused when it has focus, as invalid
 * when it has `aria-invalid="true"`, and as disabled when it has the
 * `disabled` attribute. A `prefix` with `data-joined` touches what is
 * typed.
 */
const textFieldRecipe: SlotRecipe<TextFieldPart, TextFieldRecipeProps> = sva({
  base: {
    actions: BESIDE.actions,
    control: BESIDE.control,
    errorText: WORDS.errorText,
    helperText: WORDS.helperText,
    icon: BESIDE.icon,
    prefix: BESIDE.prefix,
    suffix: BESIDE.suffix,
  },
  compoundVariants: [
    {
      classNames: { input: SIZES.compact },
      variants: { affixed: false, size: "compact" },
    },
    {
      classNames: { input: SIZES.md },
      variants: { affixed: false, size: "md" },
    },
    {
      classNames: { control: CORNERS.compact, input: LINE_PADDING.compact },
      variants: { affixed: true, size: "compact" },
    },
    {
      classNames: { control: CORNERS.md, input: LINE_PADDING.md },
      variants: { affixed: true, size: "md" },
    },
  ],
  defaultVariants: { affixed: false, labelHidden: false, size: "md" },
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
    "errorText",
  ],
  variants: {
    affixed: {
      false: { input: `${LINE_BOX} px-3`, root: WORDS.root },
      true: { input: BESIDE.input, root: HOLDING_ROOT },
    },
    labelHidden: {
      false: { label: WORDS.label, text: WORDS.text },
      true: HIDDEN_LABEL,
    },
    size: { compact: {}, md: {} },
  },
});

export { textFieldRecipe };
export type { TextFieldPart, TextFieldRecipeProps, TextFieldSize };
