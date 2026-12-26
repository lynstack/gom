import type { ReactNode } from "react";
import { Skeleton } from "@lynstack/gom-react/skeleton";

import { caseOf, exampleOf } from "#src/shared/cases.ts";
import type { Cases } from "#src/shared/cases.ts";
import { SkeletonOfAList } from "./examples/of-a-list.tsx";
import { SkeletonOfANote } from "./examples/of-a-note.tsx";
import { SkeletonOfAToolbar } from "./examples/of-a-toolbar.tsx";
import { SkeletonOfWhatIsKnown } from "./examples/of-what-is-known.tsx";

/** A line of each size of text, beside a line of that text: the two are as tall. */
function linesOfEachSize(): ReactNode {
  return (
    <div className="grid w-full max-w-md grid-cols-2 items-start gap-x-4 gap-y-2">
      <p className="text-xs">
        <Skeleton />
      </p>
      <p className="text-xs">Ấn bản thử nghiệm</p>
      <p className="text-sm">
        <Skeleton />
      </p>
      <p className="text-sm">Ấn bản thử nghiệm</p>
      <p className="text-base">
        <Skeleton />
      </p>
      <p className="text-base">Ấn bản thử nghiệm</p>
      <p className="text-xl">
        <Skeleton />
      </p>
      <p className="text-xl">Ấn bản thử nghiệm</p>
    </div>
  );
}

/** One row of a list that is loading: a round picture, two lines, a button. */
function row(): ReactNode {
  return (
    <li className="flex items-center gap-3">
      <Skeleton className="size-10 shrink-0" shape="pill" />
      <span className="block min-w-0 flex-1 text-sm">
        <Skeleton className="w-1/2" />
        <Skeleton className="w-3/4" />
      </span>
      <Skeleton className="w-20 shrink-0" shape="box" size="sm" />
    </li>
  );
}

/** A list that is loading, with the words that say so to a screen reader. */
function list(): ReactNode {
  return (
    <ul aria-busy="true" className="grid gap-4">
      <li className="sr-only">Đang tải danh sách thiết bị…</li>
      {row()}
      {row()}
    </ul>
  );
}

/** A list that is loading on a card, the other ground a skeleton is drawn on. */
function onACard(): ReactNode {
  return (
    <div className="w-full max-w-md rounded-2xl border border-border bg-card p-5 text-card-foreground">
      {list()}
    </div>
  );
}

const cases: Cases = [
  exampleOf("of-a-note", <SkeletonOfANote />),
  exampleOf("of-a-toolbar", <SkeletonOfAToolbar />),
  exampleOf("of-a-list", <SkeletonOfAList />),
  caseOf(
    "line",
    <p className="w-full max-w-md text-sm">
      <Skeleton />
    </p>,
  ),
  caseOf("box", <Skeleton className="h-24 w-40" shape="box" />),
  caseOf(
    "pill",
    <div className="flex items-center gap-3">
      <Skeleton className="h-6 w-18" shape="pill" />
      <Skeleton className="size-10" shape="pill" />
    </div>,
  ),
  caseOf("box-sm", <Skeleton className="w-28" shape="box" size="sm" />),
  caseOf("box-md", <Skeleton className="w-28" shape="box" size="md" />),
  caseOf("box-lg", <Skeleton className="w-28" shape="box" size="lg" />),
  caseOf("lines-of-each-size", linesOfEachSize()),
  caseOf("on-a-card", onACard()),
  exampleOf("of-what-is-known", <SkeletonOfWhatIsKnown />),
];

export { cases };
