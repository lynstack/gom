/**
 * Checks that the modules of the site that name every component and every
 * icon are what the disk says: the cases of each folder of the binding
 * that holds a `<name>.cases.tsx`, the page of each component, under the
 * heading of its group, in the order of the site's navigation, and each
 * icon. A page of `docs/components` that no group names fails, as does a
 * name with no page, and so does an icon that no group of its page names.
 *
 * Options:
 * - `--update`: writes the modules, instead of comparing them.
 */
import { parseArgs } from "node:util";
import path from "node:path";
import { writeFileSync } from "node:fs";

import {
  BINDING,
  COMPONENT_PAGES,
  ICONS,
  casesFileOf,
} from "../shared/layout.ts";
import {
  COMPONENT_GROUPS,
  COMPONENT_ORDER,
} from "../../apps/site/src/docs/groups/components-order.ts";
import {
  casesModule,
  iconsModule,
  orderProblems,
  pagesModule,
} from "./registry.ts";
import { exists, filesOf, foldersOf, readIfThere } from "../shared/files.ts";
import { ICON_GROUPS } from "../../apps/site/src/icons/icon-groups.ts";
import { formattedAs } from "../shared/format.ts";
import { root } from "../shared/workspace.ts";

const { values: options } = parseArgs({
  options: { update: { type: "boolean" } },
});

/** The module of the site that holds what draws the cases of each component. */
const CASES_MODULE = "apps/site/src/cases/cases.generated.ts";

/** The module of the site that holds the page of each component. */
const PAGES_MODULE = "apps/site/src/docs/groups/components.generated.ts";

/** The module of the site that holds each icon. */
const ICONS_MODULE = "apps/site/src/icons/icons.generated.ts";

/** Where the groups of the components, and their order, are written by hand. */
const ORDER = "apps/site/src/docs/groups/components-order.ts";

/** Where the groups of the icons, and their order, are written by hand. */
const ICON_ORDER = "apps/site/src/icons/icon-groups.ts";

/** The components that have cases: each folder of the binding that holds its `<name>.cases.tsx`. */
const withCases = foldersOf(BINDING).filter((name: string) =>
  exists(casesFileOf(name)),
);

/** The components that have a page: each file of `docs/components` that is one. */
const withPage = filesOf(COMPONENT_PAGES, ".md")
  .filter((file: string) => !file.includes("/"))
  .map((file: string) => file.slice(0, -".md".length));

/** The icons of the binding, each by the name of its module. */
const icons = filesOf(ICONS, ".tsx").map((file: string) =>
  file.slice(0, -".tsx".length),
);

const unordered = orderProblems(COMPONENT_ORDER, withPage, "page");
if (unordered.length > 0) {
  throw new Error(
    `The order of the components (${ORDER}) is not the pages of ${COMPONENT_PAGES}:\n${unordered.join("\n")}`,
  );
}

const ungrouped = orderProblems(
  ICON_GROUPS.flatMap(
    (group: (typeof ICON_GROUPS)[number]): readonly string[] => group.icons,
  ),
  icons,
  "icon",
);
if (ungrouped.length > 0) {
  throw new Error(
    `The groups of the icons (${ICON_ORDER}) are not the icons of ${ICONS}:\n${ungrouped.join("\n")}`,
  );
}

/**
 * The module at `file` when it does not hold `text` as Prettier lays it
 * out, and nothing when it does. With `--update` it is written there,
 * and so holds it.
 */
async function staleAt(
  file: string,
  text: string,
): Promise<string | undefined> {
  const formatted = await formattedAs(file, text);
  if (options.update === true) {
    writeFileSync(path.join(root, file), formatted);
    return undefined;
  }
  return readIfThere(file) === formatted ? undefined : file;
}

const checked = await Promise.all([
  staleAt(CASES_MODULE, casesModule(withCases)),
  staleAt(PAGES_MODULE, pagesModule(COMPONENT_GROUPS)),
  staleAt(ICONS_MODULE, iconsModule(icons)),
]);
const stale = checked.filter((file: string | undefined) => file !== undefined);

if (stale.length > 0) {
  throw new Error(
    `What the site names of the components and the icons is not what the disk holds, in ${stale.join(" and ")}. Run pnpm registry --update.`,
  );
}
