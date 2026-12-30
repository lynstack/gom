import type { RefObject } from "react";
import { takeLostFocus } from "@lynstack/gom-core/focus";

/** What is read of the press of a key on the button of a chip. */
interface KeyPress {
  readonly ctrlKey: boolean;
  readonly currentTarget: Element;
  readonly key: string;
  readonly metaKey: boolean;
  readonly preventDefault: () => void;
}

/** The buttons of the chips, `button` one of them, in their order. */
function buttonsBeside(button: Element): readonly HTMLElement[] {
  return [...(button.closest("ul")?.querySelectorAll("button") ?? [])];
}

/** The place of `button` among `buttons`. */
function placeIn(buttons: readonly Element[], button: Element): number {
  return buttons.indexOf(button);
}

/** Where a key moves the focus from the button of a chip: along the chips, and past the last one into the input. */
function placeAfter(
  key: string,
  button: Element,
  input: RefObject<HTMLElement | null>,
): HTMLElement | null | undefined {
  const buttons = buttonsBeside(button);
  const at = placeIn(buttons, button);
  switch (key) {
    case "ArrowLeft": {
      return buttons[Math.max(at - 1, 0)];
    }
    case "ArrowRight": {
      return buttons[at + 1] ?? input.current;
    }
    case "Home": {
      return buttons[0];
    }
    case "End": {
      return input.current;
    }
    default: {
      return undefined;
    }
  }
}

/** Whether a key writes a letter. */
function writes(event: KeyPress): boolean {
  const { ctrlKey, key, metaKey } = event;
  return key.length === 1 && key !== " " && !ctrlKey && !metaKey;
}

/**
 * What a key does on the button of a chip: the arrows move along the
 * chips, Backspace and Delete remove it, as Enter does, and a letter goes
 * on in the input.
 */
function chipKeysOf(
  input: RefObject<HTMLElement | null>,
  remove: (button: Element) => void,
): (event: KeyPress) => void {
  return (event: KeyPress): void => {
    const button = event.currentTarget;
    const place = placeAfter(event.key, button, input);
    if (place) {
      event.preventDefault();
      place.focus();
    } else if (event.key === "Backspace" || event.key === "Delete") {
      event.preventDefault();
      remove(button);
    } else if (writes(event)) {
      // The browser writes the letter where the focus then is.
      input.current?.focus();
    }
  };
}

/**
 * Gives the focus to the chip after `button`, whose chip is removed, else
 * to the one before it, else to the input: when it had the focus, which
 * would else be nowhere. It waits until the chip has left the page.
 */
function focusAfterRemoval(
  button: Element,
  input: RefObject<HTMLElement | null>,
): void {
  const buttons = buttonsBeside(button);
  const at = placeIn(buttons, button);
  const next = buttons[at + 1] ?? buttons[at - 1] ?? input.current;
  setTimeout(() => {
    if (next !== null) {
      takeLostFocus(next);
    }
  }, 0);
}

export { chipKeysOf, focusAfterRemoval };
