"use client";

import { BesideInput, affixIds } from "#src/shared/beside-input.tsx";
import type { ComponentProps, ReactElement, ReactNode, Ref } from "react";
import { describedBy, joinedIds, useControlId } from "#src/shared/field-ids.ts";
import { FieldFrame } from "#src/shared/field-frame.tsx";
import type { TextFieldSize } from "@lynstack/gom-core/text-field";
import { tellChange } from "#src/shared/tell-change.ts";
import { textFieldRecipe } from "@lynstack/gom-core/text-field";

/**
 * The kind of value a text field takes. It picks the on-screen keyboard
 * of a phone, what the browser autofills, and for a date or a time the
 * browser's native picker. `number` is for a count or an amount, with
 * the browser's spin buttons: for a code or a card number, use `text`
 * with `inputMode="numeric"`. A password has a component of its own, a
 * PasswordField.
 */
type TextFieldType =
  "text" | "email" | "search" | "tel" | "url" | "number" | "date" | "time";

/** Every native `<input>` attribute, plus the label, the description, the error and the value of a TextField. */
interface TextFieldProps extends Omit<
  ComponentProps<"input">,
  | "aria-invalid"
  | "aria-label"
  | "aria-labelledby"
  | "children"
  | "className"
  | "defaultValue"
  | "prefix"
  | "size"
  | "type"
  | "value"
> {
  /**
   * The label: the accessible name of the input, and the visible text
   * above it. A click on it moves focus to the input.
   */
  readonly label: ReactNode;
  /**
   * Hides the label visually. It is still the accessible name of the
   * input. Use it only where visible text already names the field: a
   * heading above it, the header of its column, the button beside it.
   * Pass that same text as `label`.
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
   * The error message, shown under the input and read after the
   * description. Any truthy value sets `aria-invalid="true"`;
   * `undefined`, `null`, `false` and `""` do not. It is not announced
   * when it appears: move focus to the input for it to be read.
   */
  readonly error?: ReactNode | undefined;
  /**
   * An icon at the start of the input, 16 px whatever its own size. It is
   * decorative: the label says what the field is for.
   */
  readonly icon?: Readonly<ReactElement> | undefined;
  /**
   * Text that stands before what is typed and is not part of the value,
   * such as `"https://"` or `"@"`. A screen reader reads it after the
   * label, through `aria-describedby`. It is not the native `prefix`
   * attribute.
   */
  readonly prefix?: string | undefined;
  /**
   * Text that stands at the end of the input and is not part of the
   * value, such as `"kg"` or `".example.com"`. A screen reader reads it
   * after the label, through `aria-describedby`.
   */
  readonly suffix?: string | undefined;
  /**
   * Buttons at the end of the input, for what acts on its value: one, or
   * two at most. Use a ghost IconButton or CopyButton, of size `sm`, or
   * of `xs` in a `compact` field. Tab reaches them after the input.
   */
  readonly actions?: ReactNode | undefined;
  /**
   * The ids of other elements that describe the input, separated by
   * spaces, for words that stand elsewhere on the page. A screen reader
   * reads them after the description and the error. For words about this
   * field alone, use `description`.
   */
  readonly "aria-describedby"?: string | undefined;
  /**
   * The value of a controlled text field: the input shows this, and you
   * update it in `onValueChange`. Without it the text field is
   * uncontrolled: the input keeps its own value, which a form reads
   * under the field's `name`. Do not switch between the two while the
   * field is mounted.
   */
  readonly value?: string | undefined;
  /**
   * The initial value of an uncontrolled text field, which a form reset
   * restores. Without it the field starts empty. Do not pass it together
   * with `value`.
   */
  readonly defaultValue?: string | undefined;
  /**
   * Called with the new value after each change, after `onChange`. For a
   * controlled text field, set `value` here.
   */
  readonly onValueChange?: ((value: string) => void) | undefined;
  /**
   * The native change event of the input, called before `onValueChange`.
   * It is what a form library expects, such as `register` of
   * react-hook-form.
   */
  readonly onChange?: ComponentProps<"input">["onChange"];
  /**
   * The kind of value the input takes.
   *
   * @default "text"
   */
  readonly type?: TextFieldType | undefined;
  /**
   * The height of the input: 36 or 40 px. `compact`, 36 px, is for a
   * toolbar or a row of filters, beside a Button of the same size.
   * On touch screens (`pointer: coarse`) both are 44 px tall.
   *
   * @default "md"
   */
  readonly size?: TextFieldSize | undefined;
  /**
   * The native `disabled` attribute. The input cannot be focused or
   * typed in, and a form submits nothing for it.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** Classes for layout only, on the root element: margin, width, grid placement. */
  readonly className?: string | undefined;
  /**
   * The id of the input. The label points at it, and the ids of the
   * description and of the error derive from it, with the suffixes
   * `-description` and `-error`, and those of `prefix` and
   * `suffix`, with theirs. Without it, React generates one
   * (`useId`).
   */
  readonly id?: string | undefined;
  /** A ref to the `<input>`, to move focus to it or to read it. */
  readonly ref?: Ref<HTMLInputElement> | undefined;
  /** Not accepted: the `<label>` names the input, and `labelHidden` hides it visually. */
  readonly "aria-label"?: never;
  /** Not accepted: the `<label>` names the input, and `labelHidden` hides it visually. */
  readonly "aria-labelledby"?: never;
}

/** The props that put something in the box of the input. */
const BESIDE = ["actions", "icon", "prefix", "suffix"];

/**
 * Whether the field is given something to stand beside its input, which
 * then has a box around it. It is asked of the props that are written,
 * whatever they hold: a button that shows once there is text would else
 * put the input in another place of the page, which takes its focus.
 */
function isAffixed(props: object): boolean {
  return BESIDE.some((name: string) => name in props);
}

/**
 * A single-line text input with its label and description above it and
 * its error message under it. It is as wide as its container, and as
 * tall as a Button of the same size. An icon, text or buttons may stand
 * in it, beside what is typed. Every native `<input>` attribute goes to
 * the input, `data-*` attributes included.
 */
function TextField(props: TextFieldProps): ReactNode {
  const { actions, icon, prefix, suffix, ...field } = props;
  const { className, id: given, labelHidden, size, ...others } = field;
  const { description, error, label, ...input } = others;
  const { onChange, onValueChange, type = "text", ...rest } = input;
  const id = useControlId(given);
  const affixed = isAffixed(props);
  const beside = { actions, icon, prefix, suffix };
  const classNames = textFieldRecipe({
    affixed,
    classNames: { root: className },
    labelHidden,
    size,
  });
  const typed = (
    <input
      {...rest}
      aria-describedby={joinedIds(
        affixIds(id, beside),
        describedBy(id, description, error),
        rest["aria-describedby"],
      )}
      aria-invalid={Boolean(error) || undefined}
      className={classNames.input}
      data-part="input"
      id={id}
      onChange={tellChange(onChange, onValueChange)}
      type={type}
    />
  );

  return (
    <FieldFrame
      classNames={classNames}
      description={description}
      disabled={rest.disabled}
      error={error}
      id={id}
      label={label}
    >
      {affixed ? (
        <BesideInput beside={beside} classNames={classNames} id={id}>
          {typed}
        </BesideInput>
      ) : (
        typed
      )}
    </FieldFrame>
  );
}

export { TextField };
export type { TextFieldProps, TextFieldType };
