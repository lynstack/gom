import type { ReactNode } from "react";
import { Skeleton } from "@lynstack/gom-react/skeleton";

/** The placeholders of the two lines of a row: its name, and its description. */
function words(): ReactNode {
  return (
    <div className="min-w-0 flex-1 text-sm">
      <Skeleton className="w-1/2" />
      <Skeleton className="w-3/4" />
    </div>
  );
}

/** One row that is loading: a round image, two lines, a button. */
function row(name: string): ReactNode {
  return (
    <li className="flex items-center gap-3" key={name}>
      <Skeleton className="size-10 shrink-0" shape="pill" />
      {words()}
      <Skeleton className="w-20 shrink-0" shape="box" size="sm" />
    </li>
  );
}

/** Three rows of a list that is loading, in the layout of the rows that replace them. */
function SkeletonOfAList(): ReactNode {
  return (
    <ul aria-busy="true" className="flex w-full max-w-md flex-col gap-4">
      <li className="sr-only">Loading the devices…</li>
      {["first", "second", "third"].map((name: string): ReactNode => row(name))}
    </ul>
  );
}

export { SkeletonOfAList };
