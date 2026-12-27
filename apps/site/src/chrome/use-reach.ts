"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";

/**
 * Lets `element` take the focus by Tab while what it holds is wider than
 * it is, so that the keys scroll it. Only the page knows whether it
 * scrolls, so the attribute is set on the element, not drawn.
 */
function reach(element: Element | null): void {
  element?.removeAttribute("tabindex");
  if (element !== null && element.scrollWidth > element.clientWidth) {
    element.setAttribute("tabindex", "0");
  }
}

/**
 * The ref of an element that scrolls sideways when what it holds is
 * wider than it is, a block of code or a table: the keys can then
 * always scroll it, as it takes the focus while it scrolls, and only
 * then.
 */
function useReach<Held extends Element>(): RefObject<Held | null> {
  const held = useRef<Held>(null);

  // Its width changes with the screen's, and with what holds it opening.
  useEffect(() => {
    const element = held.current;
    const observer = new ResizeObserver(() => {
      reach(element);
    });
    if (element !== null) {
      observer.observe(element);
    }
    return (): void => {
      observer.disconnect();
    };
  }, []);

  return held;
}

export { useReach };
