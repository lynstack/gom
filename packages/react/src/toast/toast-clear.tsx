"use client";

import type { MouseEvent, ReactNode, SyntheticEvent } from "react";
import { clearStateAfter, dismissShown, watch } from "./toast-store.ts";
import { useSyncExternalStore } from "react";
import { useToastContext } from "@ark-ui/react/toast";

/** What a ToastClear takes: the toast it may stand after, its words, and its classes. */
interface ToastClearProps {
  readonly className: string;
  readonly id: string;
  readonly label: string;
}

/**
 * Where the focus was before it came into the toasts. Ark UI sends it
 * back there when the focus leaves the toasts and the pointer is not on
 * them, and with the pointer on them waits for it to leave: by then the
 * toasts are gone, and Ark UI has forgotten where.
 */
const before: { element: HTMLElement | undefined } = { element: undefined };

/**
 * Keeps where the focus was as it comes into the place the toasts stand
 * in from outside it: what the place takes as its `onFocus`.
 */
function keepWhereFocusWas(
  event: SyntheticEvent<HTMLElement, FocusEvent>,
): void {
  const from = event.nativeEvent.relatedTarget;
  if (from instanceof Node && event.currentTarget.contains(from)) {
    return;
  }
  before.element = from instanceof HTMLElement ? from : undefined;
}

/**
 * Takes the focus off what has it in the place where `button` stands:
 * the button, or the place itself, which takes the focus of a press
 * where a button takes none, as in Safari on a Mac.
 */
function letFocusGo(button: Element): void {
  const held = document.activeElement;
  const place = button.parentElement;
  if (held instanceof HTMLElement && place?.contains(held) === true) {
    held.blur();
  }
}

/**
 * Closes every toast that shows. The focus leaves the toasts first, as
 * the button leaves the page with its toast: back to where it was before
 * it came into the toasts when the keyboard pressed the button, as when
 * the last toast that has the focus closes, and to nowhere otherwise.
 * Ark UI goes on with the time of the toasts that are left only once it
 * has seen the focus leave.
 */
function handleClear(event: MouseEvent<HTMLButtonElement>): void {
  const button = event.currentTarget;
  const { element } = before;
  if (button.matches(":focus-visible") && element?.isConnected === true) {
    element.focus({ preventScroll: true });
  } else {
    letFocusGo(button);
  }
  dismissShown();
}

/** What a server draws of the button: nothing, as of every toast. */
function nothing(): undefined {
  // A server shows no toast.
}

/**
 * The button that closes every toast that shows, drawn after the oldest
 * toast when the page has more than one: beyond that toast, by the style
 * Ark UI writes on it, and in sight, by its classes, while the pile is
 * spread and two or more toasts show. It is in the place the toasts stand in and in no
 * toast, so the pointer on it and the focus in it keep the pile spread.
 */
function ToastClear(props: ToastClearProps): ReactNode {
  const { id } = props;
  const toast = useToastContext();
  const state = useSyncExternalStore(watch, () => clearStateAfter(id), nothing);
  return (
    state !== undefined && (
      <button
        className={props.className}
        data-part="clear-trigger"
        data-state={state}
        onClick={handleClear}
        // Ark UI's style lets a toast take the pointer: the button does while it shows, by its classes.
        style={{ ...toast.getRootProps().style, pointerEvents: undefined }}
        type="button"
      >
        {props.label}
      </button>
    )
  );
}

export { ToastClear, keepWhereFocusWas };
