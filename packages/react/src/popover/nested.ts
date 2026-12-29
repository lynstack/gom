/**
 * What a popover does when its button stands in another popover, and Ark
 * UI, which knows each alone, does not: where Tab goes at its edges, and
 * where the focus goes when both close at once.
 */
import { tabStopsOf } from "@lynstack/gom-core/scroll";
import { useEffect } from "react";

/** The box of a popover, as Ark UI names it on the page. */
const BOX = '[data-scope="popover"][data-part="content"]';

/** The box of the popover that `element` stands in, or null when it stands in the page. */
function boxAround(element: Element): Element | null {
  return element.closest(BOX);
}

/** The button of the popover whose box is `box`. */
function buttonOf(box: Element): HTMLElement | null {
  return document.querySelector<HTMLElement>(`[aria-controls="${box.id}"]`);
}

/**
 * What takes the focus once the popover whose button has `id` has closed:
 * its button. When the popover that the button stands in closes too, the
 * button leaves the page with it, so the focus stays where the person put
 * it, or goes to the button of that popover.
 */
function focusAfter(id: string): HTMLElement | null {
  const button = document.querySelector<HTMLElement>(`[id="${id}"]`);
  const around = button?.closest<HTMLElement>(BOX);
  if (around?.dataset["state"] !== "closed") {
    return button;
  }
  const { activeElement } = document;
  return activeElement instanceof HTMLElement &&
    !activeElement.closest(`${BOX}[data-state="closed"]`)
    ? activeElement
    : buttonOf(around);
}

/**
 * What Tab reaches after `button`, the button of a popover, past that
 * popover: what follows it in the box it stands in, or, where nothing
 * does, what follows the button of that box, out to the page.
 */
function following(button: Element): Element | undefined {
  const around = boxAround(button);
  const stops = tabStopsOf(around ?? document.body).filter(
    (stop: Element) => boxAround(stop) === around,
  );
  const next = stops.includes(button)
    ? stops[stops.indexOf(button) + 1]
    : undefined;
  if (next !== undefined || around === null) {
    return next;
  }
  const outer = buttonOf(around);
  return outer === null ? undefined : following(outer);
}

/**
 * Where Tab, or Shift and Tab with `back`, goes from what has the focus,
 * when it crosses an edge of the popover of `button`, whose box is `box`:
 * into the box from the button, and out of it from its first and its last
 * control. Nothing for a move that the browser makes itself.
 */
function crossing(
  button: Element,
  box: Element,
  back: boolean,
): Element | undefined {
  const { activeElement } = document;
  const stops = tabStopsOf(box);
  if (activeElement === button) {
    return back ? undefined : stops[0];
  }
  const edge = stops[back ? 0 : stops.length - 1] ?? activeElement;
  if (edge !== activeElement || !box.contains(activeElement)) {
    return undefined;
  }
  return back ? button : following(button);
}

/** The popover whose button has `id`, as its two elements, while it is open and stands in another popover. */
function nestedOf(
  id: string,
): { readonly box: Element; readonly button: Element } | undefined {
  const button = document.querySelector(`[id="${id}"]`);
  if (button === null || boxAround(button) === null) {
    return undefined;
  }
  const controls = button.getAttribute("aria-controls") ?? "";
  const box = document.querySelector(`[id="${controls}"]`);
  return box === null ? undefined : { box, button };
}

/**
 * Moves the focus by Tab across the edges of the popover whose button has
 * `id`, when that button stands in another popover. Ark UI does it for
 * each popover alone, and the outer one, which hears the key first, takes
 * the inner box, at the end of the page, for what follows its own button.
 * So the key is taken before either hears it. A popover that stands in
 * none is left to Ark UI.
 */
function useNestedTab(id: string): void {
  useEffect(() => {
    const cross = (event: KeyboardEvent): void => {
      const nested = event.key === "Tab" ? nestedOf(id) : undefined;
      const to = nested && crossing(nested.button, nested.box, event.shiftKey);
      if (to instanceof HTMLElement) {
        event.preventDefault();
        event.stopPropagation();
        to.focus({ preventScroll: true });
      }
    };
    // The window hears a key before the page, where Ark UI listens.
    globalThis.addEventListener("keydown", cross, true);
    return (): void => {
      globalThis.removeEventListener("keydown", cross, true);
    };
  }, [id]);
}

export { focusAfter, useNestedTab };
