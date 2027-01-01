import { useSyncExternalStore } from "react";

/** A screen under 768 px, `md` in Tailwind, as the recipe of a sidebar has it: a column is hidden there. */
const NARROW = "(max-width: 47.99rem)";

function watch(onChange: () => void): () => void {
  const query = matchMedia(NARROW);
  query.addEventListener("change", onChange);
  return (): void => {
    query.removeEventListener("change", onChange);
  };
}

/**
 * Whether the screen is too narrow for a column beside the page. A server
 * does not know, and says no: the stylesheet hides the column until the
 * page takes over.
 */
function useNarrow(): boolean {
  return useSyncExternalStore(
    watch,
    () => matchMedia(NARROW).matches,
    () => false,
  );
}

export { useNarrow };
