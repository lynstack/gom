import type { ReactNode } from "react";
import { Skeleton } from "@lynstack/gom-react/skeleton";

/** A toolbar whose buttons are not known yet: each box is as tall as the button that replaces it, with a mouse and on touch screens. */
function SkeletonOfAToolbar(): ReactNode {
  return (
    <div aria-busy="true" className="flex items-center gap-2">
      <span className="sr-only">Loading the toolbar…</span>
      <Skeleton className="w-24" shape="box" size="sm" />
      <Skeleton className="w-8" shape="box" size="sm" />
      <Skeleton className="w-8" shape="box" size="sm" />
    </div>
  );
}

export { SkeletonOfAToolbar };
