"use client";

import type { ReactNode, Ref } from "react";
import { CheckboxLine } from "./checkbox-line.tsx";
import type { DataAttributes } from "#src/shared/data-attributes.ts";
import { dataAttributesOf } from "#src/shared/data-attributes.ts";
import { useControlId } from "#src/shared/field-ids.ts";

/** The props of a Checkbox: its text, whether it is checked, and the callback for a change. */
interface CheckboxProps extends DataAttributes {
  /**
   * The label, shown beside the box. It is the checkbox's accessible
   * name.
   */
  readonly label: ReactNode;
  /**
   * Hides the label visually. It is still the accessible name of the
   * checkbox. Use it only where visible text already names the checkbox,
   * such as the row it stands in. With no description and no error, the
   * checkbox is then a square of 32 px around the box, and of 44 px on a
   * touch screen, all of which is clickable.
   *
   * @default false
   */
  readonly labelHidden?: boolean | undefined;
  /**
   * Help text, shown below the label. Screen readers read it after the
   * name.
   */
  readonly description?: ReactNode | undefined;
  /**
   * The error message, shown below the label and the description, and
   * read after the description. Any rendered value marks the checkbox
   * invalid (`aria-invalid`); `undefined`, `null`, `false` and `""` do
   * not. It is not announced when it appears.
   */
  readonly error?: ReactNode | undefined;
  /**
   * Whether it is checked, or `"indeterminate"` for a checkbox that
   * stands for a group in which some options are checked and not all:
   * it shows a dash. The checkbox is controlled: it shows this value.
   */
  readonly checked: boolean | "indeterminate";
  /**
   * Called with the new state when the user toggles the checkbox, so
   * that your app updates `checked`. A click on an indeterminate
   * checkbox gives `true`. Not called while `busy` or `disabled`.
   */
  readonly onCheckedChange: (checked: boolean) => void;
  /**
   * The name the checkbox is submitted under in a form, with the value
   * `on`, while it is checked. Without a name, a form submits nothing
   * for it.
   */
  readonly name?: string | undefined;
  /**
   * The native `required` attribute: the browser blocks form submission
   * while the checkbox is not checked, and shows its own validation
   * message. Screen readers announce it as required; nothing visible
   * marks it. To show your own message, pass an `error`.
   *
   * @default false
   */
  readonly required?: boolean | undefined;
  /**
   * The loading state: the change is being saved. The checkbox ignores
   * clicks and Space and is exposed as `aria-disabled`. Unlike
   * `disabled`, it keeps focus.
   *
   * @default false
   */
  readonly busy?: boolean | undefined;
  /**
   * The native `disabled` attribute, for an option that is not available
   * yet. The checkbox cannot be clicked or focused. For a change that is
   * being saved, use `busy`.
   *
   * @default false
   */
  readonly disabled?: boolean | undefined;
  /** Classes for layout only, on the root: margin, width, grid placement. */
  readonly className?: string | undefined;
  /**
   * The `id` of the `<input>`. The ids of the label, the description and
   * the error are derived from it. Generated with `useId` when omitted.
   */
  readonly id?: string | undefined;
  /** The `<input>`, which is the element that receives focus. Use it to move focus to a checkbox with an error. */
  readonly ref?: Ref<HTMLInputElement> | undefined;
}

/**
 * One option that is checked or not. It is a row as wide as its
 * container: the box first, then the label, with the description and
 * the error below it. A click anywhere on the row toggles it. The label
 * alone is its accessible name, though the row holds the other text
 * too. With `labelHidden` it is only as wide as what it shows.
 */
function Checkbox(props: CheckboxProps): ReactNode {
  const id = useControlId(props.id);
  return (
    <CheckboxLine
      busy={props.busy ?? false}
      checked={props.checked}
      className={props.className}
      data={dataAttributesOf(props)}
      description={props.description}
      disabled={props.disabled}
      error={props.error}
      id={id}
      label={props.label}
      labelHidden={props.labelHidden}
      name={props.name}
      onCheckedChange={props.onCheckedChange}
      ref={props.ref}
      required={props.required ?? false}
    />
  );
}

export { Checkbox };
export type { CheckboxProps };
