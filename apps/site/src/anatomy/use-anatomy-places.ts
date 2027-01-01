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

/**
 * What may move a part of the component on the stage: a press or a key
 * on it, and the end of what slides or appears late. The page answers
 * after the event, so the parts are measured a frame later.
 */
const MOVES = ["animationend", "click", "keyup", "input", "transitionend"];

/** The box of `element` on the stage whose own box is `stage`, or nothing when the eye does not see it. */
function boxOn(
  element: Element | null | undefined,
  stage: DOMRect,
): Box | undefined {
  const box = element?.getBoundingClientRect();
  return box === undefined || (box.width < SEEN && box.height < SEEN)
    ? undefined
    : {
        bottom: box.bottom - stage.top,
        left: box.left - stage.left,
        right: box.right - stage.left,
        top: box.top - stage.top,
      };
}

/** The first element under `specimen` that carries `part` by name and is seen. */
function partOn(specimen: Element, part: string): Element | undefined {
  return [
    ...specimen.querySelectorAll(`[data-part="${nameOnPage(part)}"]`),
  ].find(
    (element: Element) =>
      boxOn(element, new DOMRect()) !== undefined &&
      getComputedStyle(element).opacity !== "0",
  );
}

/** The marks of the component drawn on `stage`, whose parts are `parts`, or nothing before it is drawn. */
function marksOn(stage: Element, parts: readonly string[]): Marks | undefined {
  const specimen = stage.querySelector("[data-specimen]");
  const within = stage.getBoundingClientRect();
  const root = specimen?.querySelector('[data-part="root"]');
  const rooted = parts[0] === "root" && root !== null && root !== undefined;
  const whole = boxOn(rooted ? root : specimen?.firstElementChild, within);
  if (specimen === null || whole === undefined) {
    return undefined;
  }
  const boxes = parts.map((part: string) =>
    boxOn(partOn(specimen, part), within),
  );
  return {
    edge: rooted ? grown(whole, AROUND) : undefined,
    places: placesOf(whole, boxes, rooted),
  };
}

/**
 * Calls `measure` a frame after a person uses what `specimen` draws, and
 * gives back what stops it.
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
 * measured again whenever the stage changes its size, a person uses the
 * component, or a font arrives.
 */
function useAnatomyPlaces(parts: readonly string[]): Measured {
  const stage = useRef<HTMLDivElement>(null);
  const [marks, setMarks] = useState<Marks>();

  useEffect(() => {
    const element = stage.current;
    const specimen = element?.querySelector("[data-specimen]") ?? undefined;
    function measure(): void {
      const next = element === null ? undefined : marksOn(element, parts);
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
