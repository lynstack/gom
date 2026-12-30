"use client";

import type { Focusable } from "@lynstack/gom-core/focus";
import type { RefObject } from "react";
import { takeLostFocus } from "@lynstack/gom-core/focus";
import { useEffect } from "react";

/** What the page tells of the focus: `target` is what took it, or what lost it. */
interface Told {
  readonly target: unknown;
}

/**
 * Gives `next` the focus when what had it in `place` leaves the page, as
 * the button that removes a file does with its row.
 *
 * @returns What stops it.
 */
function keepFocus(place: Element, next: Focusable): () => void {
  let held: Element | undefined;

  function took(event: Told): void {
    held = event.target instanceof Element ? event.target : undefined;
  }
  function left(): void {
    // Chromium tells that a button lost the focus just before it leaves the
    // page, so whether it left is known only once the script that ran is done.
    const last = held;
    queueMicrotask(() => {
      if (held === last && last?.isConnected === true) {
        held = undefined;
      }
    });
  }
  const watcher = new MutationObserver(() => {
    if (held?.isConnected === false) {
      held = undefined;
      takeLostFocus(next);
    }
  });

  place.addEventListener("focusin", took);
  place.addEventListener("focusout", left);
  watcher.observe(place, { childList: true, subtree: true });
  return (): void => {
    watcher.disconnect();
    place.removeEventListener("focusin", took);
    place.removeEventListener("focusout", left);
  };
}

/** Keeps the focus in `place` while it is in the page: `next` takes it from a button that leaves. */
function useKeptFocus(
  place: RefObject<Element | null>,
  next: RefObject<HTMLElement | null>,
): void {
  useEffect(
    () =>
      place.current === null || next.current === null
        ? undefined
        : keepFocus(place.current, next.current),
    [next, place],
  );
}

export { useKeptFocus };
