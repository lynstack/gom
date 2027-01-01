/**
 * What opens and closes in place, and makes room for itself in the page:
 * what an item of an accordion holds, the pages under a row of a sidebar.
 *
 * It animates by `data-state`, which Ark UI writes on it while it opens
 * and closes, to the height that Ark UI measures. What is cut then is cut
 * only then, so that a focus ring inside is whole at rest. Closed, it has
 * `data-state` and `hidden`, and an animation there would run again each
 * time `hidden` changes.
 */
const GROWS =
  "data-[state]:overflow-clip data-[state=open]:animate-accordion-in not-[[hidden]]:data-[state=closed]:animate-accordion-out";

export { GROWS };
