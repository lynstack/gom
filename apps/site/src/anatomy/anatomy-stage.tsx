"use client";

import type { ReactNode, RefObject } from "react";
import { AnatomyMarks } from "@/anatomy/anatomy-marks.tsx";
import type { Marks } from "@/anatomy/use-anatomy-places.ts";

/** What the stage takes: the component, where its parts are, which one is lit and which is held, and what to tell of each. */
interface AnatomyStageProps {
  readonly children: ReactNode;
  /** The number of the part that a press holds lit, or 0 for none. */
  readonly held: number;
  /** The number of the part that is lit, from 1, or 0 for none. */
  readonly lit: number;
  readonly marks: Marks | undefined;
  readonly onHold: (part: number) => void;
  readonly onShow: (part: number) => void;
  /** What measures the stage. */
  readonly stage: RefObject<HTMLDivElement | null>;
}

/**
 * The stage of an anatomy: the component standing still, on a ground of
 * dots, with room around it for a number beside each part. It is a
 * picture: nothing in the component answers, and the list of its parts
 * says in words what a number points at.
 */
function AnatomyStage(props: AnatomyStageProps): ReactNode {
  const { marks } = props;
  return (
    <div
      className="relative flex items-center justify-center bg-card bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] bg-size-[16px_16px] px-12.5 pt-18 pb-17 md:px-18 md:pt-20 md:pb-19"
      data-anatomy="stage"
      ref={props.stage}
    >
      {/* A text field is as wide as the browser makes it unless its parents may be narrower. */}
      <div
        className="flex w-full justify-center *:min-w-0 *:*:min-w-0"
        data-specimen=""
        inert
      >
        {props.children}
      </div>
      {marks !== undefined && (
        <AnatomyMarks
          held={props.held}
          lit={props.lit}
          marks={marks}
          onHold={props.onHold}
          onShow={props.onShow}
        />
      )}
    </div>
  );
}

export { AnatomyStage };
