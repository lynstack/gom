import type { Context } from "react";

import type { GivenIds } from "#src/shared/given-ids.ts";
import { createGivenIds } from "#src/shared/given-ids.ts";

/** The ids given to the parts of the Tabs that a part is in: `list`, and `tab` or `panel` with its value. */
const IdsOfTabs: Context<GivenIds> = createGivenIds();

/**
 * The ids of the parts of a Tabs as Ark UI asks for them: the app's where
 * it gave one, and one made from `own`, the set's, elsewhere. The id of
 * the list is read when it is asked for, since the list names it after
 * its Tabs is drawn.
 */
function idsFor(
  ids: GivenIds,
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
      ids.idOf(`panel:${value}`) ?? `${own}-panel-${value}`,
    get list(): string | undefined {
      return ids.idOf("list");
    },
    root,
    trigger: (value: string) =>
      ids.idOf(`tab:${value}`) ?? `${own}-tab-${value}`,
  };
}

export { IdsOfTabs, idsFor };
