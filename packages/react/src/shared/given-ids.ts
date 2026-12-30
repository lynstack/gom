import { createContext, useLayoutEffect, useMemo, useReducer } from "react";
import type { Context } from "react";

/**
 * The ids that an app gave the parts of one component, by a name of the
 * part, as `tab:general`. Ark UI names every part itself and finds each
 * by its name, so an app's id is given to Ark UI, which asks for it as
 * it draws a part and each time it looks one up.
 */
interface GivenIds {
  /** Gives the part `part` its `id`, or takes back the one it had. */
  readonly give: (part: string, id: string | undefined) => void;
  /** The id given to `part`, or nothing. */
  readonly idOf: (part: string) => string | undefined;
  /** Draws the component again, for the parts that were drawn before an id was given. */
  readonly settle: () => void;
}

/** A place for the ids of one component, which `settle` draws again. */
function placeForIds(settle: () => void): GivenIds {
  const given = new Map<string, string>();
  return {
    give: (part: string, id: string | undefined): void => {
      if (id === undefined) {
        given.delete(part);
      } else {
        given.set(part, id);
      }
    },
    idOf: (part: string) => given.get(part),
    settle,
  };
}

function settled(): void {
  // Outside its component a part has nothing to draw again.
}

/** Where the parts of one kind of component find the ids given to them. */
function createGivenIds(): Context<GivenIds> {
  return createContext<GivenIds>(placeForIds(settled));
}

/** Counts one more draw that a part asked for. */
function oneMore(draws: number): number {
  return draws + 1;
}

/** The ids given to the parts of the component that calls it: none until a part gives its own. */
function useGivenIds(): GivenIds {
  const [, settle] = useReducer(oneMore, 0);
  return useMemo(() => placeForIds(settle), [settle]);
}

/** Draws a component again by `settle`, and gives what draws it once more. */
function drawnAgain(settle: () => void): () => void {
  settle();
  return settle;
}

/**
 * Gives the part `part` the app's `id` among `ids`, those of the
 * component it is in, or takes back the one it gave. A part names its id
 * as it is drawn, so that what is drawn after it has it at once, on a
 * server too. What was drawn before it, the tab of a panel, is drawn
 * again once the part is in the page with its id, and once it has it no
 * longer.
 */
function useGivenId(ids: GivenIds, part: string, id: string | undefined): void {
  const { settle } = ids;
  ids.give(part, id);

  useLayoutEffect(
    () => (id === undefined ? undefined : drawnAgain(settle)),
    [id, settle],
  );
}

export { createGivenIds, useGivenId, useGivenIds };
export type { GivenIds };
