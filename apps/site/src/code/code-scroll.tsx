"use client";

import type { ReactNode } from "react";
import { useReach } from "@/chrome/use-reach.ts";

/**
 * The lines of a block of code, each on one line of its own: a line
 * longer than the block scrolls sideways, and the keys can always scroll
 * it.
 */
function CodeScroll(props: { readonly children: ReactNode }): ReactNode {
  const block = useReach<HTMLPreElement>();
  return (
    <pre
      className="overflow-x-auto rounded-xl border border-border bg-card py-3.5 ps-4 pe-12 font-mono text-[0.8125rem]/6 whitespace-pre text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
      ref={block}
    >
      <code>{props.children}</code>
    </pre>
  );
}

export { CodeScroll };
