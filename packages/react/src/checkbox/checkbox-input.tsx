"use client";

import type { ReactNode, Ref } from "react";
import { useEffect, useImperativeHandle, useRef } from "react";

/** What a CheckboxInput takes: what the native checkbox of a Checkbox holds and says. */
interface CheckboxInputProps {
  readonly className: string;
  /** Its id, which the `<label>` around it names. */
  readonly id: string;
  /** The app's own ref, which is handed the input. */
  readonly ref: Ref<HTMLInputElement> | undefined;
  /** The id of the label, which names it alone. */
  readonly labelledBy: string;
  /** The ids of the description and of the error, or nothing when it has neither. */
  readonly describedBy: string | undefined;
  readonly invalid: boolean;
  readonly checked: boolean | "indeterminate";
  /** Called with what a person chose. Not called while `busy` or `disabled`. */
  readonly onCheckedChange: (checked: boolean) => void;
  readonly name: string | undefined;
  /** What a form sends for it while it is checked. Left out, the browser's own word. */
  readonly value: string | undefined;
  readonly required: boolean;
  /** It reads as disabled, keeps the focus, and tells nothing of a press. */
  readonly busy: boolean;
  readonly disabled: boolean | undefined;
}

/**
 * The native checkbox of a Checkbox, which the eye does not see. A
 * script alone says that a native checkbox is mixed, and no attribute
 * does, so this sets `indeterminate` on the input once it is in the
 * page, and again after a press, which clears it.
 */
function CheckboxInput(props: CheckboxInputProps): ReactNode {
  const { busy, checked, onCheckedChange } = props;
  const mixed = checked === "indeterminate";
  const input = useRef<HTMLInputElement>(null);
  // The input has one ref, this one: the app's is handed what it holds.
  useImperativeHandle<HTMLInputElement | null, HTMLInputElement | null>(
    props.ref,
    () => input.current,
    [],
  );

  function sayWhetherMixed(): void {
    if (input.current !== null) {
      input.current.indeterminate = mixed;
    }
  }

  useEffect(sayWhetherMixed, [mixed]);

  function tell(): void {
    // The app may leave the box mixed, and a busy one stays as it is.
    sayWhetherMixed();
    if (!busy) {
      onCheckedChange(checked !== true);
    }
  }

  return (
    <input
      aria-describedby={props.describedBy}
      aria-disabled={busy ? true : undefined}
      aria-invalid={props.invalid ? true : undefined}
      aria-labelledby={props.labelledBy}
      checked={checked === true}
      className={props.className}
      data-part="hidden-input"
      disabled={props.disabled}
      id={props.id}
      name={props.name}
      onChange={tell}
      ref={input}
      required={props.required}
      type="checkbox"
      value={props.value}
    />
  );
}

export { CheckboxInput };
