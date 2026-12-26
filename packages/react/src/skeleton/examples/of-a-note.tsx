import type { ReactNode } from "react";
import { Skeleton } from "@lynstack/gom-react/skeleton";

/** A heading and three lines that are loading: each skeleton is as tall as the line it replaces. The heading is a paragraph until its text arrives, because a heading with no text is an empty heading to a screen reader. */
function SkeletonOfANote(): ReactNode {
  return (
    <article aria-busy="true" className="flex w-full max-w-md flex-col gap-2">
      <p className="sr-only">Loading the note…</p>
      <p className="text-xl font-semibold">
        <Skeleton className="w-1/2" />
      </p>
      <p className="text-sm">
        <Skeleton />
        <Skeleton />
        <Skeleton className="w-2/3" />
      </p>
    </article>
  );
}

export { SkeletonOfANote };
