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
  iconFileOf,
  pageFileOf,
  sourceFilesOf,
} from "../shared/layout.ts";
import type { ListedIcon, PackageEntry } from "./lists.ts";
import { componentLinks, entriesTable, iconsTable } from "./lists.ts";
import { exists, filesOf, read, readIfThere } from "../shared/files.ts";
import {
  extendedBy,
  interfaceBody,
  patternProp,
  propsIn,
  tableOf,
  unionsIn,
} from "./props.ts";
import { importLine, valuesOf } from "./components.ts";
import { COMPONENT_ORDER } from "../../apps/site/src/docs/groups/components-order.ts";
import type { Heading } from "./markdown.ts";
import type { Prop } from "./props.ts";
import type { Sources } from "./generated.ts";
import { headingsIn } from "./markdown.ts";
import { isRecord } from "../shared/json.ts";
import { packageFolders } from "../shared/workspace.ts";

/** The source of each module of the binding and of the core, where a prop's type may be declared. */
const modules = [CORE, BINDING].flatMap((folder: string) =>
  [...filesOf(folder, ".ts"), ...filesOf(folder, ".tsx")].map((file: string) =>
    read(`${folder}/${file}`),
  ),
);
const unions = unionsIn(modules.join("\n"));

/**
 * The prop of each type among `types` that holds attributes under one
 * prefix, as `DataAttributes` holds every `data-*`: what a component's
 * props take by extending it.
 */
function patternPropsOf(types: readonly string[]): readonly Prop[] {
  return types.flatMap((type: string) =>
    modules
      .map((source: string) => patternProp(source, type, unions))
      .filter((prop: Prop | undefined) => prop !== undefined)
      .slice(0, 1),
  );
}

/** The module that hands on the component `name`: its entry, or its own file when it has none. */
function entryOf(name: string): string | undefined {
  return entryFilesOf(name).find((file: string) => exists(file));
}

/** The title of the page of the component `name`: its first heading, or its name when it has none. */
function titleOf(name: string): string {
  const [first] = headingsIn(readIfThere(pageFileOf(name)) ?? "");
  return (first satisfies Heading | undefined)?.text ?? name;
}

/** The manifest of the package in the folder `folder` of `packages`. */
function manifestOf(folder: string): Readonly<Record<string, unknown>> {
  const manifest: unknown = JSON.parse(read(`packages/${folder}/package.json`));
  return isRecord(manifest) ? manifest : {};
}

/** The names that the module `built` of the package in `folder` exports as values, as its source writes them. */
function valuesBuiltAs(folder: string, built: string): readonly string[] {
  const source = sourceFilesOf(built)
    .map((file: string) => `packages/${folder}/${file}`)
    .find((file: string) => exists(file));
  return source === undefined ? [] : valuesOf(read(source));
}

/**
 * The entries of the package in `folder`, as its `exports` names them,
 * in their order: every subpath but its own manifest, which no app
 * imports.
 */
function entriesOf(folder: string): readonly PackageEntry[] {
  const { exports } = manifestOf(folder);
  return Object.entries(isRecord(exports) ? exports : {})
    .filter(
      ([subpath]: readonly [string, unknown]) => !subpath.endsWith(".json"),
    )
    .map(([subpath, target]: readonly [string, unknown]) => {
      const built = isRecord(target) ? target["default"] : undefined;
      return {
        subpath,
        values: typeof built === "string" ? valuesBuiltAs(folder, built) : [],
      };
    });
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
    components: (): string =>
      componentLinks(
        COMPONENT_ORDER.map((name: string) => ({ name, title: titleOf(name) })),
        file,
        COMPONENT_PAGES,
      ),
    entries: (name: string): string | undefined => {
      const folder = packageFolders().find(
        (one: string) => manifestOf(one)["name"] === name,
      );
      return folder === undefined
        ? undefined
        : entriesTable(name, entriesOf(folder));
    },
    example: (name: string): string | undefined => {
      const [component = "", example = ""] = name.split("/");
      return readIfThere(exampleFileOf(component, example));
    },
    icons: (name: string): string | undefined =>
      name === ICONS_PACKAGE ? iconsTable(iconsOf()) : undefined,
    imported: (name: string): string | undefined => {
      const entry = entryOf(name);
      return entry === undefined ? undefined : importLine(read(entry), name);
    },
    props: (name: string): string | undefined => {
      const declaring = modules.find(
        (source: string) => interfaceBody(source, name) !== undefined,
      );
      return declaring === undefined
        ? undefined
        : tableOf([
            ...propsIn(interfaceBody(declaring, name) ?? "", unions),
            ...patternPropsOf(extendedBy(declaring, name)),
          ]);
    },
  };
}

export { sourcesFor };
