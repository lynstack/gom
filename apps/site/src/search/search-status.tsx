import type { Found } from "@/search/use-found.ts";
import type { ReactNode } from "react";
import { Spinner } from "@lynstack/gom-react/spinner";

/** What stands where the list would, when there is none: that it is on its way, that it did not arrive, or that nothing was found. */
function saidOf(found: Found): ReactNode {
  if (found.state === "loading") {
    return <Spinner />;
  }
  return found.state === "failed"
    ? "The search did not load. Check your connection, then open it again."
    : `No page or heading holds “${found.query.trim()}”.`;
}

/** What stands where the list of results would, in its middle, when the search has none to show. */
function SearchStatus(props: { readonly found: Found }): ReactNode {
  return (
    <div className="flex h-full items-center justify-center px-6 text-center text-sm text-muted-foreground">
      {saidOf(props.found)}
    </div>
  );
}

export { SearchStatus };
