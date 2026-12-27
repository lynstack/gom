"use client";

import { AnatomyMarks } from "@/anatomy/anatomy-marks.tsx";
import type { ReactNode } from "react";
import { useAnatomyPlaces } from "@/anatomy/use-anatomy-places.ts";

/** What the stage takes: the component, the names of its parts, and which one is lit. */
interface AnatomyStageProps {
  readonly children: ReactNode;
  readonly parts: readonly string[];
  /** The number of the part that is lit, from 1, or 0 for none. */
  readonly lit: number;
  readonly onShow: (part: number) => void;
}

/**
 * The stage of an anatomy: the component itself, on a ground of dots,
 * with room around it for a number beside each part.
 */
function AnatomyStage(props: AnatomyStageProps): ReactNode {
  const { marks, stage } = useAnatomyPlaces(props.parts);
  return (
    <div
      className="relative flex items-center justify-center bg-card bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] bg-size-[16px_16px] px-12.5 pt-18 pb-17 md:px-18 md:pt-20 md:pb-19"
      data-anatomy="stage"
      ref={stage}
    >
      <span className="absolute end-4 bottom-3 font-mono text-xs text-muted-foreground">
        {props.parts.length} parts
      </span>
      <div className="flex w-full justify-center" data-specimen="">
        {props.children}
      </div>
      {marks !== undefined && (
        <AnatomyMarks lit={props.lit} marks={marks} onShow={props.onShow} />
      )}
    </div>
  );
}

export { AnatomyStage };
