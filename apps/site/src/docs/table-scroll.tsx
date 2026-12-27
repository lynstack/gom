"use client";

import type { ReactNode } from "react";
import { useReach } from "@/chrome/use-reach.ts";

/**
 * A table of a page. One of three columns or more keeps a width that its
 * words can be read at, and scrolls sideways within itself where the
 * screen is narrower, so that the page never does: the keys can then
 * scroll it.
 */
function TableScroll(props: { readonly children: ReactNode }): ReactNode {
  const holder = useReach<HTMLDivElement>();
  return (
    <div
      className="mt-6 overflow-x-auto rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      ref={holder}
    >
      <table className="w-full border-collapse text-sm/6 has-[th:nth-child(3)]:min-w-136">
        {props.children}
      </table>
    </div>
  );
}

export { TableScroll };
