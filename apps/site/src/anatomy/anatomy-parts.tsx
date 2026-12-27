"use client";

import type { DrawnPart, Run } from "@/anatomy/anatomy-lights.ts";
import type { ReactElement, ReactNode } from "react";

/** What the list takes: the parts, which one is lit and which is held, and what to tell of each. */
interface AnatomyPartsProps {
  readonly parts: readonly DrawnPart[];
  /** The number of the part that is lit, from 1, or 0 for none. */
  readonly lit: number;
  /** The number of the part that a press holds lit, or 0 for none. */
  readonly held: number;
  readonly onHold: (part: number) => void;
  readonly onShow: (part: number) => void;
}

/** What a part is, in words, with what it names of the code drawn as code. */
function saysOf(runs: readonly Run[]): readonly ReactNode[] {
  return runs.map((run: Run) =>
    run.code ? (
      <code className="font-mono text-[0.9375em]" key={run.text}>
        {run.text}
      </code>
    ) : (
      run.text
    ),
  );
}

/** The words of a part: its name, what an app writes for it, its element, and what it is. */
function wordsOf(part: DrawnPart): ReactElement {
  return (
    <span className="grid min-w-0 flex-1 gap-0.5">
      <span className="flex flex-wrap items-baseline gap-x-2 font-mono text-xs/6">
        <span className="text-[0.8125rem] font-semibold">{part.name}</span>
        <span className="text-primary">{part.from}</span>
        <span className="text-muted-foreground md:ms-auto">{part.element}</span>
      </span>
      <span className="text-[0.8125rem]/5 text-muted-foreground">
        {saysOf(part.runs)}
      </span>
    </span>
  );
}

/**
 * The parts of a component, each with its number: one that is pointed
 * at, or that the keyboard moves to, is lit on the stage, and a press
 * holds it lit.
 */
function AnatomyParts(props: AnatomyPartsProps): ReactNode {
  const { held, lit, onHold, onShow, parts } = props;
  function rowOf(part: DrawnPart, at: number): ReactElement {
    return (
      <li className="border-border not-first:border-t" key={part.name}>
        <button
          aria-pressed={held === at}
          className="flex w-full cursor-pointer items-start gap-3 px-4 py-3 text-start [transition:background-color_150ms,box-shadow_150ms] hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-lit:bg-muted data-lit:shadow-[inset_2px_0_0_var(--color-primary)]"
          data-lit={lit === at ? "" : undefined}
          onBlur={() => {
            onShow(0);
          }}
          onClick={() => {
            onHold(held === at ? 0 : at);
          }}
          onFocus={() => {
            onShow(at);
          }}
          onPointerEnter={() => {
            onShow(at);
          }}
          onPointerLeave={() => {
            onShow(0);
          }}
          type="button"
        >
          <span
            aria-hidden="true"
            className="flex size-6 shrink-0 items-center justify-center rounded-full border border-input bg-card font-mono text-[0.6875rem]/none font-semibold [transition:background-color_150ms,color_150ms,border-color_150ms] in-data-lit:border-primary in-data-lit:bg-primary in-data-lit:text-primary-foreground"
          >
            {at}
          </span>
          {wordsOf(part)}
        </button>
      </li>
    );
  }
  return (
    <ol aria-label="Parts" className="min-w-0 bg-background">
      {parts.map((part: DrawnPart, at: number) => rowOf(part, at + 1))}
    </ol>
  );
}

export { AnatomyParts };
