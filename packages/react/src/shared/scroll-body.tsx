"use client";

import type { ReactNode, Ref } from "react";
import { useEffect, useImperativeHandle, useRef } from "react";
import { scrollsUnreached } from "@lynstack/gom-core/scroll";

import type { DataAttributes } from "./data-attributes.ts";

/**
 * Lets `element` take the focus by Tab while it scrolls and holds no
 * control, so that the keys scroll it. Only the page knows whether it
 * scrolls, so the attribute is set on the element, not drawn, and only
 * when it must change: what watches the element is told of each write.
 */
function reach(element: Element): void {
  const reached = element.hasAttribute("tabindex");
  if (scrollsUnreached(element) && !reached) {
    element.setAttribute("tabindex", "0");
  } else if (!scrollsUnreached(element) && reached) {
    element.removeAttribute("tabindex");
  }
}

/** What changes whether a part scrolls unreached: what it holds, their words, and what makes one of them take the focus by Tab or not. */
const CONTENT: MutationObserverInit = {
  attributeFilter: [
    "contenteditable",
    "controls",
    "disabled",
    "hidden",
    "href",
    "inert",
    "tabindex",
    "type",
  ],
  characterData: true,
  childList: true,
  subtree: true,
};

/**
 * Keeps `element` within reach of the keys from now on: as it is, when
 * its own size changes, when the size of a thing it holds does, as an
 * image that has loaded, and when what it holds is another, whoever drew
 * it. It gives what stops it.
 */
function keepReached(element: Element): () => void {
  const sizes = new ResizeObserver(() => {
    reach(element);
  });
  const measure = (): void => {
    sizes.disconnect();
    sizes.observe(element);
    for (const held of element.children) {
      sizes.observe(held);
    }
  };
  const content = new MutationObserver(() => {
    measure();
    reach(element);
  });
  reach(element);
  measure();
  content.observe(element, CONTENT);
  return (): void => {
    sizes.disconnect();
    content.disconnect();
  };
}

/** What a ScrollBody takes: its classes and what it holds, and what the app gave its part. */
interface ScrollBodyProps {
  /** The app's data attributes, which stand under the part's own. */
  readonly app?: DataAttributes | undefined;
  /** The app's ref to the element. */
  readonly bodyRef?: Ref<HTMLDivElement> | undefined;
  readonly children: ReactNode;
  readonly className: string;
  readonly id?: string | undefined;
}

/** The part of what floats that scrolls, which the keys can always scroll. */
function ScrollBody(props: ScrollBodyProps): ReactNode {
  const body = useRef<HTMLDivElement>(null);

  useImperativeHandle<HTMLDivElement | null, HTMLDivElement | null>(
    props.bodyRef,
    () => body.current,
    [],
  );

  // What it holds is drawn by others too, which this render does not see.
  useEffect(
    () => (body.current === null ? undefined : keepReached(body.current)),
    [],
  );

  return (
    <div
      {...props.app}
      className={props.className}
      data-part="body"
      id={props.id}
      ref={body}
    >
      {props.children}
    </div>
  );
}

export { ScrollBody };
