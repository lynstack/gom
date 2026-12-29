"use client";

import type { ComponentProps, ReactNode, Ref } from "react";
import { describedBy, joinedIds, useControlId } from "#src/shared/field-ids.ts";
import { FieldFrame } from "#src/shared/field-frame.tsx";
import { tellChange } from "#src/shared/tell-change.ts";
import { textareaRecipe } from "@lynstack/gom-core/textarea";

/** The default number of rows of a text area. */
const ROWS = 3;

/** Every native `<textarea>` attribute, plus the label, the description, the error and the value of a Textarea. */
interface TextareaProps extends Omit<
  ComponentProps<"textarea">,
  | "aria-invalid"
  | "aria-label"
  | "aria-labelledby"
  | "children"
  | "className"
  | "defaultValue"
  | "value"
> {
  /**
   * The label: the accessible name of the text area, and the visible
   * text above it. A click on it moves focus to the text area.
   */
  readonly label: ReactNode;
  /**
   * Hides the label visually. It is still the accessible name of the
   * text area. Use it only where visible text already names the text
   * area: a heading above it, the button beside it. Pass that same text
   * as `label`.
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
   * The error message, shown under the text area and read after the
   * description. Any truthy value sets `aria-invalid="true"`;
   * `undefined`, `null`, `false` and `""` do not. It is not announced
   * when it appears: move focus to the text area for it to be read.
   */
  readonly error?: ReactNode | undefined;
  /**
   * The ids of other elements that describe the text area, separated by
   * spaces, for words that stand elsewhere on the page. A screen reader
   * reads them after the description and the error. For words about this
   * field alone, use `description`.
   */
  readonly "aria-describedby"?: string | undefined;
  /**
   * The value of a controlled text area: the text area shows this, and
   * you update it in `onValueChange`. Without it the text area is
   * uncontrolled: it keeps its own value, which a form reads under its
   * `name`. Do not switch between the two while the text area is
   * mounted.
   */
  readonly value?: string | undefined;
  /**
   * The initial value of an uncontrolled text area, which a form reset
   * restores. Without it the text area starts empty. Do not pass it
   * together with `value`.
   */
  readonly defaultValue?: string | undefined;
  /**
   * Called with the new value after each change, after `onChange`. For a
   * controlled text area, set `value` here.
   */
  readonly onValueChange?: ((value: string) => void) | undefined;
  /**
   * The native change event of the text area, called before
   * `onValueChange`. It is what a form library expects, such as
   * `register` of react-hook-form.
   */
  readonly onChange?: ComponentProps<"textarea">["onChange"];
  /**
   * The number of lines it shows before its text scrolls. The text area
   * is never less than 2 lines tall: for one line, use TextField.
   *
   * @default 3
   */
  readonly rows?: number | undefined;
  /**
   * The native `disabled` attribute. The text area cannot be focused or
   * typed in, and a form submits nothing for it.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** Classes for layout only, on the root element: margin, width, grid placement. */
  readonly className?: string | undefined;
  /**
   * The id of the text area. The label points at it, and the ids of the
   * description and of the error derive from it, with the suffixes
   * `-description` and `-error`. Without it, React generates one
   * (`useId`).
   */
  readonly id?: string | undefined;
  /** A ref to the `<textarea>`, to move focus to it or to read it. */
  readonly ref?: Ref<HTMLTextAreaElement> | undefined;
  /** Not accepted: the `<label>` names the text area, and `labelHidden` hides it visually. */
  readonly "aria-label"?: never;
  /** Not accepted: the `<label>` names the text area, and `labelHidden` hides it visually. */
  readonly "aria-labelledby"?: never;
}

/**
 * A multi-line text input with its label and description above it and
 * its error message under it, as a TextField has. It is as wide as its
 * container, and as tall as its rows. Every native `<textarea>`
 * attribute goes to the text area, `data-*` attributes included.
 */
function Textarea(props: TextareaProps): ReactNode {
  const {
    "aria-describedby": others,
    className,
    description,
    error,
    id: given,
    label,
    labelHidden = false,
    onChange,
    onValueChange,
    rows = ROWS,
    ...rest
  } = props;
  const id = useControlId(given);
  const invalid = Boolean(error);
  const classNames = textareaRecipe({
    classNames: { root: className },
    labelHidden,
  });

  return (
    <FieldFrame
      classNames={classNames}
      description={description}
      error={error}
      id={id}
      label={label}
    >
      <textarea
        {...rest}
        aria-describedby={joinedIds(
          describedBy(id, description, error),
          others,
        )}
        aria-invalid={invalid ? true : undefined}
        className={classNames.textarea}
        data-part="textarea"
        id={id}
        onChange={tellChange(onChange, onValueChange)}
        rows={rows}
      />
    </FieldFrame>
  );
}

export { Textarea };
export type { TextareaProps };
