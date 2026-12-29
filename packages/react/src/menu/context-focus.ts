import { useLayoutEffect, useRef } from "react";
import type { RefObject } from "react";

/** What a menu without a button must know to take the focus and give it back. */
interface ContextFocus {
  /** The point that the menu is open at, as a word of its own, or `undefined` while it is closed. */
  readonly at: string | undefined;
  /** The `id` of the list. */
  readonly menu: string;
}

/** What has the focus, unless it is a menu, which is leaving when another opens. */
function focusedOutside(): HTMLElement | undefined {
  const { activeElement } = document;
  return activeElement instanceof HTMLElement &&
    !activeElement.closest('[data-scope="menu"][data-part="content"]')
    ? activeElement
    : undefined;
}

/**
 * Says in `dialog`, if there is one, that `menu`, at the end of the page, belongs to it: the
 * focus trap of a modal dialog lets the focus only into a menu that an
 * element inside the dialog controls, which for a Menu is its button.
 * Nobody sees or hears this one. Returns what takes it away.
 */
function ownedBy(dialog: Element | null | undefined, menu: string): () => void {
  const owner = document.createElement("span");
  owner.hidden = true;
  owner.setAttribute("aria-controls", menu);
  owner.setAttribute("aria-expanded", "true");
  dialog?.append(owner);
  return () => {
    owner.remove();
  };
}

/**
 * Lets the menu into the modal dialog that has the focus, if one has, and
 * returns what had the focus when the menu opened at its last point.
 */
function useContextFocus({
  at,
  menu,
}: ContextFocus): RefObject<HTMLElement | null> {
  const before = useRef<HTMLElement>(null);
  const wasOpen = useRef(false);

  // Before Ark UI moves the focus into the list, a frame later.
  useLayoutEffect(() => {
    const focused = focusedOutside();
    const moved = wasOpen.current;
    wasOpen.current = at !== undefined;
    // A press on what takes no focus, which moves an open menu, leaves it nowhere.
    if (focused && at !== undefined && !(moved && focused === document.body)) {
      before.current = focused;
    }
  }, [at]);

  useLayoutEffect(
    () =>
      ownedBy(
        at === undefined
          ? undefined
          : before.current?.closest('[aria-modal="true"]'),
        menu,
      ),
    [at, menu],
  );

  return before;
}

export { useContextFocus };
