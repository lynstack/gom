"use client";

import {
  AROUND,
  grown,
  nameOnPage,
  placesOf,
} from "@/anatomy/anatomy-places.ts";
import type { Box, Place } from "@/anatomy/anatomy-places.ts";
import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";

/** What the stage of an anatomy draws around its component: a place for each part, and the edge of the whole, when the component has one. */
interface Marks {
  readonly edge: Box | undefined;
  readonly places: readonly (Place | undefined)[];
}

/** The least a part measures one way or the other to have a place, in px: one hidden from the eye, which measures less both ways, has none. */
const SEEN = 2;

/** What may move a part of the component on the stage, which takes no press: the end of what slides or appears late. */
const MOVES = ["animationend", "transitionend"];

/** The parents of `element` under `specimen` that cut what is wider or taller than they are. */
function cutting(element: Element, specimen: Element): readonly Element[] {
  const parents: Element[] = [];
  let parent = element.parentElement;
  while (parent !== null && parent !== specimen) {
    parents.push(parent);
    parent = parent.parentElement;
  }
  return parents.filter(
    (one: Element) => getComputedStyle(one).overflowX !== "visible",
  );
}

/** What of `element` its parents under `specimen` leave in sight, on the page: a table cuts the columns that it scrolls to. */
function inSight(element: Element, specimen: Element): Box {
  const boxes = [element, ...cutting(element, specimen)].map((one: Element) =>
    one.getBoundingClientRect(),
  );
  return {
    bottom: Math.min(...boxes.map((box: DOMRect) => box.bottom)),
    left: Math.max(...boxes.map((box: DOMRect) => box.left)),
    right: Math.min(...boxes.map((box: DOMRect) => box.right)),
    top: Math.max(...boxes.map((box: DOMRect) => box.top)),
  };
}

/** The box of `element` on the stage whose own box is `stage`, or nothing when the eye does not see it. */
function boxOn(
  element: Element | null | undefined,
  specimen: Element,
  stage: DOMRect,
): Box | undefined {
  if (element === null || element === undefined) {
    return undefined;
  }
  const { bottom, left, right, top } = inSight(element, specimen);
  const [wide, tall] = [right - left, bottom - top];
  return wide < 0 || tall < 0 || (wide < SEEN && tall < SEEN)
    ? undefined
    : {
        bottom: bottom - stage.top,
        left: left - stage.left,
        right: right - stage.left,
        top: top - stage.top,
      };
}

/** The first element under `specimen` that carries `part` by name and is seen. */
function partOn(specimen: Element, part: string): Element | undefined {
  return [
    ...specimen.querySelectorAll(`[data-part="${nameOnPage(part)}"]`),
  ].find(
    (element: Element) =>
      boxOn(element, specimen, new DOMRect()) !== undefined &&
      getComputedStyle(element).opacity !== "0",
  );
}

/** Whether `one` stands beside `other`, and touches it nowhere. */
function beside(one: Box, other: Box): boolean {
  return (
    one.left > other.right ||
    one.right < other.left ||
    one.top > other.bottom ||
    one.bottom < other.top
  );
}

/** The box that holds `box` and each of `others` that stands beside it, as the popover of a sidebar does. */
function around(box: Box, others: readonly (Box | undefined)[]): Box {
  const all = [
    box,
    ...others.filter((one) => one !== undefined && beside(one, box)),
  ].filter((one) => one !== undefined);
  return {
    bottom: Math.max(...all.map((one: Box) => one.bottom)),
    left: Math.min(...all.map((one: Box) => one.left)),
    right: Math.max(...all.map((one: Box) => one.right)),
    top: Math.min(...all.map((one: Box) => one.top)),
  };
}

/** What of `box` is within `edge`, or all of a part that stands beside it: the rail of a slider has an end that is out of sight. */
function kept(box: Box | undefined, edge: Box): Box | undefined {
  return box === undefined || beside(box, edge)
    ? box
    : {
        bottom: Math.min(box.bottom, edge.bottom),
        left: Math.max(box.left, edge.left),
        right: Math.min(box.right, edge.right),
        top: Math.max(box.top, edge.top),
      };
}

/** The marks of a component whose root is at `root`, and whose parts are at `boxes`. */
function markedRoot(root: Box, boxes: readonly (Box | undefined)[]): Marks {
  const edge = grown(root, AROUND);
  const inside = boxes.map((box: Box | undefined) => kept(box, edge));
  return { edge, places: placesOf(around(root, inside), inside, true) };
}

/** The marks of the component that `specimen` holds, whose parts are `parts`, on the stage whose own box is `within`, or nothing before it is drawn. */
function marksOn(
  specimen: Element,
  within: DOMRect,
  parts: readonly string[],
): Marks | undefined {
  const root = specimen.querySelector('[data-part="root"]');
  const rooted = parts[0] === "root" && root !== null;
  const main = rooted ? root : specimen.firstElementChild;
  const whole = boxOn(main, specimen, within);
  if (whole === undefined) {
    return undefined;
  }
  const boxes = parts.map((part: string) =>
    boxOn(partOn(specimen, part), specimen, within),
  );
  return rooted
    ? markedRoot(whole, boxes)
    : { edge: undefined, places: placesOf(whole, boxes, false) };
}

/**
 * Calls `measure` a frame after something that `specimen` draws has
 * moved, and gives back what stops it.
 */
function heard(specimen: Element | undefined, measure: () => void): () => void {
  function soon(): void {
    globalThis.requestAnimationFrame(measure);
  }
  for (const move of MOVES) {
    specimen?.addEventListener(move, soon);
  }
  return (): void => {
    for (const move of MOVES) {
      specimen?.removeEventListener(move, soon);
    }
  };
}

/** A stage to draw a component on, and the marks of what is drawn on it. */
interface Measured {
  readonly marks: Marks | undefined;
  /** What the stage's own element is given as its `ref`. */
  readonly stage: RefObject<HTMLDivElement | null>;
}

/**
 * A stage for a component whose parts are `parts`, and its marks,
 * measured again whenever the stage changes its size, a part of the
 * component has moved, or a font arrives.
 */
function useAnatomyPlaces(parts: readonly string[]): Measured {
  const stage = useRef<HTMLDivElement>(null);
  const [marks, setMarks] = useState<Marks>();

  useEffect(() => {
    const element = stage.current;
    const specimen = element?.querySelector("[data-specimen]") ?? undefined;
    function measure(): void {
      const next =
        element === null || specimen === undefined
          ? undefined
          : marksOn(specimen, element.getBoundingClientRect(), parts);
      setMarks((before: Marks | undefined) =>
        JSON.stringify(before) === JSON.stringify(next) ? before : next,
      );
    }
    const sized = new ResizeObserver(measure);
    if (element !== null) {
      sized.observe(element);
    }
    const unheard = heard(specimen, measure);
    document.fonts.addEventListener("loadingdone", measure);
    return (): void => {
      sized.disconnect();
      unheard();
      document.fonts.removeEventListener("loadingdone", measure);
    };
  }, [parts]);

  return { marks, stage };
}

export { useAnatomyPlaces };
export type { Marks };
