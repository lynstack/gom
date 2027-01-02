import type { ReactElement, ReactNode } from "react";
import type { DrawnPart } from "@/anatomy/anatomy-lights.ts";

/** The part that is lit: its name, what an app writes for it, and what it is. */
function saidOf(part: DrawnPart): ReactElement {
  return (
    <>
      <span className="flex shrink-0 items-baseline gap-x-2 font-mono text-xs/5">
        <span className="text-[0.8125rem] font-semibold">{part.name}</span>
        <span className="text-primary">{part.from}</span>
      </span>
      <span className="line-clamp-2 min-w-0 text-[0.8125rem]/5 text-muted-foreground md:line-clamp-1">
        {part.runs.map((run) => run.text).join("")}
      </span>
    </>
  );
}

/**
 * What the stage of an anatomy shows, in words right under it: the part
 * that is lit, so that a number is understood with the list out of
 * sight, as on a phone. It keeps its height, so that nothing under it
 * moves. A screen reader has the same words in the list.
 */
function AnatomyCaption(props: {
  readonly count: number;
  readonly part: DrawnPart | undefined;
}): ReactNode {
  const { count, part } = props;
  return (
    <div
      aria-hidden="true"
      className="flex h-21 flex-col justify-center border-t border-border bg-background px-4 md:h-11 md:flex-row md:items-center md:justify-start md:gap-3"
      data-anatomy="caption"
    >
      {part === undefined ? (
        <span className="text-[0.8125rem]/5 text-muted-foreground">
          {count} parts. <span className="pointer-coarse:hidden">Point at</span>
          <span className="hidden pointer-coarse:inline">Tap</span> a number to
          see its part.
        </span>
      ) : (
        saidOf(part)
      )}
    </div>
  );
}

export { AnatomyCaption };
