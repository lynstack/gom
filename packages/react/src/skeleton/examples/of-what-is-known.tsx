import type { ReactNode } from "react";
import { Skeleton } from "@lynstack/gom-react/skeleton";

/** What not to do: the heading of a page and the label of its field rendered as skeletons. The page knows both before anything loads. */
function SkeletonOfWhatIsKnown(): ReactNode {
  return (
    <section aria-busy="true" className="flex w-full max-w-md flex-col gap-3">
      <p className="sr-only">Loading the profile…</p>
      <p className="text-xl font-semibold">
        <Skeleton className="w-1/3" />
      </p>
      <p className="text-sm">
        <Skeleton className="w-1/4" />
      </p>
      <Skeleton shape="box" size="md" />
    </section>
  );
}

export { SkeletonOfWhatIsKnown };
