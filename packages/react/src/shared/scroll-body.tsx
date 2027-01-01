"use client";

import type { ReactNode, Ref } from "react";
import { scrollsUnreached, tabStopsOf } from "@lynstack/gom-core/scroll";
import { useEffect, useImperativeHandle, useRef } from "react";

import type { DataAttributes } from "./data-attributes.ts";

/**
 * What `element` wears while it takes the focus by Tab: its place in the
 * order, and, where `namedBy` is the `id` of its name, what a screen
 * reader then says of it. A part with no role would take no name.
 */
function wornWhileReached(
  namedBy: string | undefined,
): readonly (readonly [string, string])[] {
  return namedBy === undefined
    ? [["tabindex", "0"]]
    : [
        ["role", "region"],
        ["aria-labelledby", namedBy],
        ["tabindex", "0"],
      ];
}

/**
 * Whether `element` scrolls and holds nothing that Tab stops at. What a
 * style hides is no stop, as the header of a table that is drawn as a
 * list.
 */
function isOutOfReach(element: Element): boolean {
  return scrollsUnreached({
    clientHeight: element.clientHeight,
    clientWidth: element.clientWidth,
    querySelectorAll: () => tabStopsOf(element),
    scrollHeight: element.scrollHeight,
    scrollWidth: element.scrollWidth,
  });
}

/**
 * Lets `element` take the focus by Tab while it scrolls and holds no
 * control, so that the keys scroll it. Only the page knows whether it
 * scrolls, so the attributes are set on the element, not drawn, and only
 * when they must change: what watches the element is told of each write.
 */
function reach(element: Element, namedBy: string | undefined): void {
  const reached = element.hasAttribute("tabindex");
  if (isOutOfReach(element) === reached) {
    return;
  }
  for (const [name, value] of wornWhileReached(namedBy)) {
    if (reached) {
      element.removeAttribute(name);
    } else {
      element.setAttribute(name, value);
    }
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

/** A change of the page, as an observer tells it: what changed, and whether an attribute of it did. */
interface Change {
  readonly target: unknown;
  readonly type: string;
}

/** Whether `change` is of an attribute of `element` itself, and of nothing it holds. */
function isOwnAttribute(change: Change, element: Element): boolean {
  return change.type === "attributes" && change.target === element;
}

/**
 * Keeps `element` within reach of the keys from now on: as it is, when
 * its own size changes, when the size of a thing it holds does, as an
 * image that has loaded, and when what it holds is another, whoever drew
 * it. It gives what stops it.
 */
function keepReached(
  element: Element,
  namedBy: string | undefined,
): () => void {
  const sizes = new ResizeObserver(() => {
    reach(element, namedBy);
  });
  const measure = (): void => {
    sizes.disconnect();
    sizes.observe(element);
    for (const held of element.children) {
      sizes.observe(held);
    }
  };
  const content = new MutationObserver((changes: readonly Change[]) => {
    // Its own attributes are what `reach` writes. Measured again for them,
    // in the round of the observer that made it write, its sizes would be
    // told too late, which the browser reports as an error of the page.
    if (changes.some((change: Change) => !isOwnAttribute(change, element))) {
      measure();
      reach(element, namedBy);
    }
  });
  reach(element, namedBy);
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
  /** The `id` of what names it, for a part of the page that is worth a name while it takes the focus: it is then a region. */
  readonly namedBy?: string | undefined;
  /** The name of the part, as the page carries it. `body` when left out. */
  readonly part?: string | undefined;
}

/** A part that scrolls, which the keys can always scroll. */
function ScrollBody(props: ScrollBodyProps): ReactNode {
  const { namedBy } = props;
  const body = useRef<HTMLDivElement>(null);

  useImperativeHandle<HTMLDivElement | null, HTMLDivElement | null>(
    props.bodyRef,
    () => body.current,
    [],
  );

  // What it holds is drawn by others too, which this render does not see.
  useEffect(
    () =>
      body.current === null ? undefined : keepReached(body.current, namedBy),
    [namedBy],
  );

  return (
    <div
      {...props.app}
      className={props.className}
      data-part={props.part ?? "body"}
      id={props.id}
      ref={body}
    >
      {props.children}
    </div>
  );
}

export { ScrollBody };
