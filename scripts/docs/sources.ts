/**
 * What the Markdown files are written from, read from the repository:
 * the examples and the entries of the binding, the props that the
 * sources declare, the pages of the components, and the `exports` of
 * each package.
 */
import {
  BINDING,
  COMPONENT_PAGES,
  CORE,
  ICONS,
  entryFilesOf,
  exampleFileOf,
  exampleModuleFileOf,
  iconFileOf,
  pageFileOf,
} from "../shared/layout.ts";
import { catalogOf, guidesList, rules } from "./skill.ts";
import { componentLinks, entriesTable, iconsTable } from "./lists.ts";
import { declaredIn, propsTableOf } from "./every-prop.ts";
import { exists, filesOf, read, readIfThere } from "../shared/files.ts";
import { importLine, valuesOf } from "./components.ts";
import { COMPONENT_ORDER } from "../../apps/site/src/docs/groups/components-order.ts";
import type { Heading } from "./markdown.ts";
import type { ListedIcon } from "./lists.ts";
import type { Sources } from "./generated.ts";
import { entriesOfPackage } from "./entries.ts";
import { headingsIn } from "./markdown.ts";

/** The source of each module of the binding and of the core, where a prop's type may be declared. */
const declared = declaredIn(
  [CORE, BINDING].flatMap((folder: string) =>
    [...filesOf(folder, ".ts"), ...filesOf(folder, ".tsx")].map(
      (file: string) => read(`${folder}/${file}`),
    ),
  ),
);

/** The module that hands on the component `name`: its entry, or its own file when it has none. */
function entryOf(name: string): string | undefined {
  return entryFilesOf(name).find((file: string) => exists(file));
}

/** The title of the page of the component `name`: its first heading, or its name when it has none. */
function titleOf(name: string): string {
  const [first] = headingsIn(readIfThere(pageFileOf(name)) ?? "");
  return (first satisfies Heading | undefined)?.text ?? name;
}

/** The package that holds the icons. */
const ICONS_PACKAGE = "@lynstack/gom-react";

/** Each icon of the binding, in the order of the alphabet: what it shows is the comment of its component. */
function iconsOf(): readonly ListedIcon[] {
  return filesOf(ICONS, ".tsx")
    .map((file: string) => file.slice(0, -".tsx".length))
    .toSorted()
    .map((name: string) => {
      const source = read(iconFileOf(name));
      const [component = ""] = valuesOf(source);
      const { shows = "" } =
        /\/\*\* (?<shows>.+) \*\/\nfunction /u.exec(source)?.groups ?? {};
      return { component, name, shows };
    });
}

/** What the Markdown file `file`, a path from the root, is written from. */
function sourcesFor(file: string): Sources {
  return {
    catalog: catalogOf,
    components: (): string =>
      componentLinks(
        COMPONENT_ORDER.map((name: string) => ({ name, title: titleOf(name) })),
        file,
        COMPONENT_PAGES,
      ),
    entries: (name: string): string | undefined => {
      const entries = entriesOfPackage(name);
      return entries === undefined ? undefined : entriesTable(name, entries);
    },
    example: (name: string): string | undefined => {
      const [component = "", example = ""] = name.split("/");
      return readIfThere(exampleFileOf(component, example));
    },
    guides: guidesList,
    icons: (name: string): string | undefined =>
      name === ICONS_PACKAGE ? iconsTable(iconsOf()) : undefined,
    imported: (name: string): string | undefined => {
      const entry = entryOf(name);
      return entry === undefined ? undefined : importLine(read(entry), name);
    },
    module: (name: string): string | undefined => {
      const [component = "", module = ""] = name.split("/");
      return readIfThere(exampleModuleFileOf(component, module));
    },
    props: (name: string): string | undefined => propsTableOf(name, declared),
    rules,
  };
}

export { sourcesFor };
