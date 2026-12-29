import type { Found } from "@/search/use-found.ts";
import { Kbd } from "@lynstack/gom-react/kbd";
import type { ReactNode } from "react";

/** How many results the list holds, as a person reads it: nothing while the index is on its way. */
function countOf(found: Found): string {
  if (found.state !== "ready") {
    return "";
  }
  const { length } = found.results;
  return length === 1 ? "1 result" : `${length} results`;
}

/** The keys of the list, named for the eye: a screen reader meets them as those of a combobox. */
function keys(): ReactNode {
  return (
    <p
      aria-hidden="true"
      className="flex items-center gap-1.5 pointer-coarse:hidden"
    >
      <Kbd>↑</Kbd>
      <Kbd>↓</Kbd>
      to move
      <Kbd className="ms-2">Enter</Kbd>
      to open
    </p>
  );
}

/**
 * The foot of the search: how many results there are, which a screen
 * reader is told as it changes, and the keys of the list.
 */
function SearchFoot(props: { readonly found: Found }): ReactNode {
  return (
    <div className="mt-3 flex min-h-6 items-center justify-between gap-4 border-t border-border pt-3 text-xs text-muted-foreground">
      <output>{countOf(props.found)}</output>
      {keys()}
    </div>
  );
}

export { SearchFoot };
