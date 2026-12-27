"use client";

import { startTransition, useEffect, useState } from "react";
import type { SearchEntry } from "@/search/search-entry.ts";

/** What the search has of its index: the pages, nothing while they are on their way, or that they did not arrive. */
type Loaded = readonly SearchEntry[] | "failed" | undefined;

/** Whether `value` is the index, as the site writes it: a list. */
function isIndex(value: unknown): value is readonly SearchEntry[] {
  return Array.isArray(value);
}

/** The index at `href`, or that it did not arrive. */
async function indexAt(href: string): Promise<Loaded> {
  try {
    const answer = await fetch(href);
    const found: unknown = answer.ok ? await answer.json() : undefined;
    return isIndex(found) ? found : "failed";
  } catch {
    return "failed";
  }
}

/**
 * The index of the search, which the site serves at `href`: fetched
 * when the search is first drawn, so that a page does not carry it, and
 * kept by the browser from then on.
 */
function useSearchIndex(href: string): Loaded {
  const [loaded, setLoaded] = useState<Loaded>();

  useEffect(() => {
    let wanted = true;
    startTransition(async () => {
      const found = await indexAt(href);
      if (wanted) {
        setLoaded(found);
      }
    });
    return (): void => {
      wanted = false;
    };
  }, [href]);

  return loaded;
}

export { useSearchIndex };
export type { Loaded };
