"use client";

import type { Box, Place } from "@/anatomy/anatomy-places.ts";
import type { ReactElement, ReactNode } from "react";
import type { Marks } from "@/anatomy/use-anatomy-places.ts";

/** How far a number's own edge is from its middle, in px: its leader starts there. */
const RIM = 12;

/** How much larger than a part its light is drawn, in px, and the least it measures each way. */
const LIGHT_AROUND = 2;
const LIGHT_LEAST = 8;

/** What the marks take: where each part is, which one is lit and which is held, and what to tell when a number is pointed at or pressed. */
interface AnatomyMarksProps {
  readonly marks: Marks;
  /** The number of the part that a press holds lit, or 0 for none. */
  readonly held: number;
  /** The number of the part that is lit, from 1, or 0 for none. */
  readonly lit: number;
  readonly onHold: (part: number) => void;
  readonly onShow: (part: number) => void;
}

/** A part that has a place, with its number, from 1. */
interface Numbered {
  readonly at: number;
  readonly place: Place;
}

/** A box as the style of an element that covers it. */
function styleOf(box: Box): Readonly<Record<string, number>> {
  return {
    height: box.bottom - box.top,
    left: box.left,
    top: box.top,
    width: box.right - box.left,
  };
}

/** The box of the light over a part: a little larger than the part, and never too thin to be seen. */
function lightOver(box: Box): Box {
  const short =
    Math.max(0, LIGHT_LEAST - (box.bottom - box.top)) / LIGHT_AROUND;
  const narrow =
    Math.max(0, LIGHT_LEAST - (box.right - box.left)) / LIGHT_AROUND;
  return {
    bottom: box.bottom + LIGHT_AROUND + short,
    left: box.left - LIGHT_AROUND - narrow,
    right: box.right + LIGHT_AROUND + narrow,
    top: box.top - LIGHT_AROUND - short,
  };
}

/** The leader of a part: a line from the rim of its number to a dot on the part. */
function leaderOf(place: Place, at: number, lit: boolean): ReactElement {
  const [toX, toY] = place.at;
  const [fromX, fromY] = place.pin;
  const far = Math.hypot(toX - fromX, toY - fromY) || 1;
  return (
    <g data-lit={lit ? "" : undefined} key={at}>
      <line
        className="stroke-input [transition:stroke_150ms] in-data-lit:stroke-primary"
        x1={fromX + ((toX - fromX) / far) * RIM}
        x2={toX}
        y1={fromY + ((toY - fromY) / far) * RIM}
        y2={toY}
      />
      <circle
        className="fill-input [transition:fill_150ms] in-data-lit:fill-primary"
        cx={toX}
        cy={toY}
        r="2.5"
      />
    </g>
  );
}

/**
 * The number of a part, which lights the part while it is pointed at, and
 * holds it lit once pressed, as a finger does. The list has a button for
 * each part, which the keyboard and a screen reader use in its place.
 */
function pinOf(one: Numbered, props: AnatomyMarksProps): ReactElement {
  const { held, lit, onHold, onShow } = props;
  return (
    <span
      aria-hidden="true"
      className="absolute flex size-6 -translate-1/2 cursor-pointer items-center justify-center rounded-full border border-input bg-card font-mono text-[0.6875rem]/none font-semibold [transition:background-color_150ms,color_150ms,border-color_150ms] data-lit:border-primary data-lit:bg-primary data-lit:text-primary-foreground"
      data-anatomy="pin"
      data-lit={one.at === lit ? "" : undefined}
      key={one.at}
      onClick={() => {
        onHold(held === one.at ? 0 : one.at);
      }}
      onPointerEnter={() => {
        onShow(one.at);
      }}
      onPointerLeave={() => {
        onShow(0);
      }}
      style={{ left: one.place.pin[0], top: one.place.pin[1] }}
    >
      {one.at}
    </span>
  );
}

/**
 * What the stage of an anatomy draws around its component: the edge of
 * the whole, a number for each part with a leader to it, and a light over
 * the part that is lit. A number that is pointed at lights its part.
 */
function AnatomyMarks(props: AnatomyMarksProps): ReactNode {
  const { lit, marks } = props;
  const places = marks.places.flatMap((place: Place | undefined, at: number) =>
    place === undefined ? [] : [{ at: at + 1, place }],
  );
  const shown = marks.places[lit - 1];
  const whole = lit === 1 ? marks.edge : undefined;
  return (
    <>
      {marks.edge !== undefined && lit !== 1 && (
        <span
          className="pointer-events-none absolute rounded-xl border border-dashed border-input"
          style={styleOf(marks.edge)}
        />
      )}
      {shown !== undefined && (
        <span
          className="pointer-events-none absolute rounded-lg bg-primary/12 outline-[1.5px] outline-primary"
          data-anatomy="light"
          style={styleOf(whole ?? lightOver(shown.box))}
        />
      )}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full overflow-visible"
      >
        {places.map((one: Numbered) =>
          leaderOf(one.place, one.at, one.at === lit),
        )}
      </svg>
      {places.map((one: Numbered) => pinOf(one, props))}
    </>
  );
}

export { AnatomyMarks };
