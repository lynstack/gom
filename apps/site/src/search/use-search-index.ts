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

/** What the search has while it asks for its index again: a failure is forgotten, and an index stays. */
function withoutFailure(had: Loaded): Loaded {
  return had === "failed" ? undefined : had;
}

/** What the search has once `found` came: the index that it had stays, so that the list is not drawn again under a person's hands. */
function heldOr(found: Loaded): (had: Loaded) => Loaded {
  return (had: Loaded): Loaded => (isIndex(had) ? had : found);
}

/**
 * The index of the search, which the site serves at `href`: fetched when
 * the search opens, so that a page does not carry it, and so that one
 * that did not arrive is asked for again the next time.
 */
function useSearchIndex(href: string, open: boolean): Loaded {
  const [loaded, setLoaded] = useState<Loaded>();

  useEffect(() => {
    let wanted = open;
    if (open) {
      startTransition(async () => {
        setLoaded(withoutFailure);
        const found = await indexAt(href);
        if (wanted) {
          setLoaded(heldOr(found));
        }
      });
    }
    return (): void => {
      wanted = false;
    };
  }, [href, open]);

  return loaded;
}

export { useSearchIndex };
export type { Loaded };
