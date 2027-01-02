"use client";

import type { Modifiers } from "#src/shared/asks-the-browser.ts";
import type { NumberFieldProps } from "./number-field-props.ts";
import type { NumberText } from "./use-number-text.ts";
import type { ReactNode } from "react";
import { asksTheBrowser } from "#src/shared/asks-the-browser.ts";

/** How many steps each key takes. Home and End stay the browser's: they move the caret. */
const STEPS: Readonly<Record<string, number>> = {
  ArrowDown: -1,
  ArrowUp: 1,
  PageDown: -10,
  PageUp: 10,
};

/** What a NumberInput takes: the props of its field, its text, and what describes it. */
interface NumberInputProps {
  readonly className: string;
  readonly describedBy: string | undefined;
  readonly field: NumberFieldProps;
  readonly id: string;
  readonly invalid: boolean;
  readonly text: NumberText;
}

/**
 * The keyboard that a phone shows. Its number pads have no minus on an
 * iPhone, so a field that takes a negative number has the full one.
 */
function keyboardOf(
  field: NumberFieldProps,
): "decimal" | "numeric" | undefined {
  const { maxDecimals = 0, min = -Infinity } = field;
  if (min < 0) {
    return undefined;
  }
  return maxDecimals > 0 ? "decimal" : "numeric";
}

/** What is read of the press of a key in the input. */
interface KeyPress extends Modifiers {
  readonly key: string;
  readonly nativeEvent: { readonly isComposing: boolean };
  readonly preventDefault: () => void;
}

/** What a key does: a step, or on Enter what leaving the field does, before its form is submitted. */
function keysOf(text: NumberText): (event: KeyPress) => void {
  return (event: KeyPress): void => {
    if (event.nativeEvent.isComposing || asksTheBrowser(event)) {
      return;
    }
    const by = STEPS[event.key];
    if (by !== undefined) {
      event.preventDefault();
      text.step(by);
    } else if (event.key === "Enter") {
      text.settle();
    }
  };
}

/**
 * The input of a number field. It is an input of text: a browser's own
 * input for numbers hides what it cannot read, and the role of a spin
 * button keeps some screen readers of a phone from editing it.
 */
function NumberInput(props: NumberInputProps): ReactNode {
  const { field, text } = props;
  return (
    <input
      aria-describedby={props.describedBy}
      aria-invalid={props.invalid || undefined}
      autoComplete="off"
      className={props.className}
      data-part="input"
      disabled={field.disabled}
      id={props.id}
      inputMode={keyboardOf(field)}
      onBlur={() => {
        text.settle();
      }}
      onChange={(event: {
        readonly currentTarget: { readonly value: string };
      }) => {
        text.type(event.currentTarget.value);
      }}
      onKeyDown={keysOf(text)}
      placeholder={field.placeholder}
      ref={field.ref}
      required={field.required}
      type="text"
      value={text.text}
    />
  );
}

export { NumberInput };
