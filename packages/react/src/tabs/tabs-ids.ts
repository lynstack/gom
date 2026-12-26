import { createContext, use, useLayoutEffect } from "react";
import type { Context } from "react";

/**
 * The ids that an app gave the parts of one Tabs, by part: `list`, and
 * `tab` or `panel` with its value. Ark UI names every part itself and
 * finds each by its name, so an app's id is given to Ark UI, which asks
 * for it as it draws a part and each time it looks one up.
 */
interface GivenIds {
  readonly given: Map<string, string>;
  /** Draws the set again, for the parts that were drawn before an id was given. */
  readonly settle: () => void;
}

function settled(): void {
  // Outside a Tabs there is no set to draw again.
}

/** The ids given to the parts of the Tabs that a part is in. */
const IdsOfTabs: Context<GivenIds> = createContext<GivenIds>({
  given: new Map<string, string>(),
  settle: settled,
});

/** Draws a set again by `settle`, and gives what draws it once more. */
function drawnAgain(settle: () => void): () => void {
  settle();
  return settle;
}

/**
 * Gives Ark UI the app's `id` for the part `part` of the Tabs it is in,
 * or takes back the one it gave. A part names its id as it is drawn, so
 * that what is drawn after it has it at once, on a server too. What was
 * drawn before it, the tab of a panel, is drawn again once the part is
 * in the page with its id, and once it has it no longer.
 */
function useGivenId(part: string, id: string | undefined): void {
  const { given, settle } = use(IdsOfTabs);
  if (id === undefined) {
    given.delete(part);
  } else {
    given.set(part, id);
  }

  useLayoutEffect(
    () => (id === undefined ? undefined : drawnAgain(settle)),
    [id, settle],
  );
}

/**
 * The ids of the parts of a Tabs as Ark UI asks for them: the app's where
 * it gave one, and one made from `own`, the set's, elsewhere. The id of
 * the list is read when it is asked for, since the list names it after
 * its Tabs is drawn.
 */
function idsFor(
  given: ReadonlyMap<string, string>,
  own: string,
  root: string | undefined,
): {
  readonly content: (value: string) => string;
  readonly list: string | undefined;
  readonly root: string | undefined;
  readonly trigger: (value: string) => string;
} {
  return {
    content: (value: string) =>
      given.get(`panel:${value}`) ?? `${own}-panel-${value}`,
    get list(): string | undefined {
      return given.get("list");
    },
    root,
    trigger: (value: string) =>
      given.get(`tab:${value}`) ?? `${own}-tab-${value}`,
  };
}

export { IdsOfTabs, idsFor, useGivenId };
export type { GivenIds };
