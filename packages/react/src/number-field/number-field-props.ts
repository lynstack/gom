import type {
  NumberFieldSize,
  NumberProblem,
} from "@lynstack/gom-core/number-field";
import type { ReactElement, ReactNode, Ref } from "react";
import type { DataAttributes } from "#src/shared/data-attributes.ts";

/** Every prop of a NumberField, before the rule that ties its two buttons together. */
interface NumberFieldBaseProps extends DataAttributes {
  /**
   * The label: the accessible name of the input, and the visible text
   * above it. A click on it moves focus to the input.
   */
  readonly label: ReactNode;
  /**
   * Hides the label visually. It is still the accessible name of the
   * input. Use it only where visible text already names the field, and
   * pass that same text as `label`.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * Help text, shown under the label. A screen reader reads it after the
   * label, through `aria-describedby`.
   */
  readonly description?: ReactNode | undefined;
  /**
   * The error message of your app, shown under the input in the place of
   * that of `invalidText`. Any truthy value sets `aria-invalid="true"`;
   * `undefined`, `null`, `false` and `""` do not.
   */
  readonly error?: ReactNode | undefined;
  /**
   * The number, or `undefined` while the field is empty or holds no valid
   * number. The field is controlled: set it in `onValueChange`.
   */
  readonly value: number | undefined;
  /**
   * Called with the new number when what is typed or stepped to changes
   * it, and with `undefined` when the field is emptied or what it holds
   * is not valid. A number is valid when it has no more decimals than
   * `maxDecimals` and is from `min` to `max`. It is never rounded.
   */
  readonly onValueChange: (value: number | undefined) => void;
  /**
   * The language that the number is written and read in, as a BCP 47 tag:
   * `"vi-VN"` writes 1.500.000 and 1,5. It gives the marks of thousands,
   * which the field writes when the user leaves it, and the decimal mark.
   */
  readonly locale: string;
  /**
   * The message for what was typed when it is not valid, by the reason:
   * `"not-a-number"`, `"decimals"` for more decimals than `maxDecimals`,
   * `"min"` for less than `min` and `"max"` for more than `max`. It shows
   * once the user leaves the field or presses Enter, is announced, and
   * goes as soon as what is typed is valid. The text stays as it was
   * typed, for the user to correct.
   */
  readonly invalidText: (problem: NumberProblem) => string;
  /** The smallest valid number. Without it, there is none. With a `min` of 0 or more, a phone shows its number pad. */
  readonly min?: number | undefined;
  /** The largest valid number. Without it, there is none. */
  readonly max?: number | undefined;
  /**
   * How much ↑, ↓ and the two buttons change the number by, counted from
   * `min`. Page Up and Page Down change it by ten steps. A number that is
   * typed may stand between two steps.
   *
   * @default 1
   */
  readonly step?: number | undefined;
  /**
   * How many decimals a number may have. It must be enough for `step`.
   *
   * @default 0
   */
  readonly maxDecimals?: number | undefined;
  /** An icon at the start of the input, 16 px whatever its own size. It is decorative. */
  readonly icon?: Readonly<ReactElement> | undefined;
  /** Text that stands before the number, such as `"$"`. A screen reader reads it after the label. It may be typed too, and is not part of the value. */
  readonly prefix?: string | undefined;
  /** Text that stands at the end of the input, such as `"kg"`. A screen reader reads it after the label. It may be typed too, and is not part of the value. */
  readonly suffix?: string | undefined;
  /** An example of what to type, shown while the field is empty. It is no label. */
  readonly placeholder?: string | undefined;
  /**
   * The name a form submits the number under, as `1500000` or `1.5`,
   * whatever the language. It submits an empty text while `value` is
   * `undefined`. Without a name, a form submits nothing for the field.
   */
  readonly name?: string | undefined;
  /**
   * The native `required` attribute: a form is not submitted while the
   * field is empty.
   *
   * @default false
   */
  readonly required?: boolean | undefined;
  /**
   * The native `disabled` attribute. The input cannot be focused or
   * typed in, and a form submits nothing for it.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /**
   * The accessible name of the button that makes the number smaller,
   * "Decrease". With both names, two buttons show at the end of the
   * input. They repeat while they are held.
   */
  readonly decrementLabel?: string | undefined;
  /** The accessible name of the button that makes the number larger, "Increase". Needs `decrementLabel`, which needs it. */
  readonly incrementLabel?: string | undefined;
  /**
   * The height of the field: 36 or 40 px. `compact`, 36 px, is for a
   * toolbar or a row of filters, beside a Button of the same size.
   * On touch screens (`pointer: coarse`) both are 44 px tall.
   *
   * @default "md"
   */
  readonly size?: NumberFieldSize | undefined;
  /**
   * The ids of other elements that describe the input, separated by
   * spaces, for words that stand elsewhere on the page. A screen reader
   * reads them last.
   */
  readonly "aria-describedby"?: string | undefined;
  /** Classes for layout only, on the root element: margin, width, grid placement. */
  readonly className?: string | undefined;
  /**
   * The id of the input. The ids of the prefix, the suffix, the
   * description and the error derive from it, with the suffixes
   * `-prefix`, `-suffix`, `-description` and `-error`. Without it, React
   * generates one (`useId`).
   */
  readonly id?: string | undefined;
  /** A ref to the `<input>`, to move focus to it. */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

/** The rule of the two buttons: a NumberField shows both, each with its name, or neither. */
type NumberFieldButtonProps =
  | { readonly decrementLabel: string; readonly incrementLabel: string }
  | {
      readonly decrementLabel?: undefined;
      readonly incrementLabel?: undefined;
    };

/** The props of a NumberField. Its two buttons are named together, or not at all. */
type NumberFieldProps = NumberFieldBaseProps & NumberFieldButtonProps;

export type { NumberFieldProps };
