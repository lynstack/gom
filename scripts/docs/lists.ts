/**
 * The lists that a README holds of what the repository has: its
 * components, and the entries of a package. Each is written from what is
 * on disk, so that adding a component leaves no list to edit by hand.
 */
import path from "node:path";

/** One component: the name of its page, `icon-button`, and its title there, `IconButton`. */
interface Listed {
  readonly name: string;
  readonly title: string;
}

/**
 * `components` as links, each to its page, one to a line, as the Markdown
 * file `from` reaches the folder `pages`: both are paths from the root.
 */
function componentLinks(
  components: readonly Listed[],
  from: string,
  pages: string,
): string {
  const folder = path.posix.relative(path.posix.dirname(from), pages);
  return components
    .map((one: Listed) => `[${one.title}](${folder}/${one.name}.md)`)
    .join(" ·\n");
}

/** One entry of a package: its subpath, `./button`, and the names it exports as values, none for a stylesheet. */
interface PackageEntry {
  readonly subpath: string;
  readonly values: readonly string[];
}

/** What the entry `entry` holds, as a cell of the table says it. */
function holdsOf(entry: PackageEntry): string {
  const theme = /^\.\/themes\/(?<name>[^/]+)\.css$/u.exec(entry.subpath);
  if (theme !== null) {
    return `The theme \`${theme.groups?.["name"] ?? ""}\`: an app imports one`;
  }
  return entry.subpath.endsWith(".css")
    ? "The stylesheet"
    : entry.values.map((name: string) => `\`${name}\``).join(", ");
}

/** One entry of a package as the catalog of its skill names it: `button`, the names it exports as values, and what its page says first, or nothing when it has no page. */
interface CatalogEntry {
  readonly lead: string | undefined;
  readonly name: string;
  readonly values: readonly string[];
}

/**
 * The catalog of `entries` in Markdown, an item for each, in their order.
 * It is a list and no table, whose cells would be padded to the longest
 * of them: an agent reads each character.
 */
function catalogList(entries: readonly CatalogEntry[]): string {
  return entries
    .map(({ lead, name, values }: CatalogEntry) => {
      const held = values.map((value: string) => `\`${value}\``).join(", ");
      return `- \`${name}\` (${held}): ${lead ?? "No component and no page: its types say what it does."}`;
    })
    .join("\n");
}

/** One page of the docs: its path from the folder of the docs, and what it says first. */
interface ListedPage {
  readonly file: string;
  readonly lead: string;
}

/** `pages` in Markdown, an item for each, in their order. */
function pagesList(pages: readonly ListedPage[]): string {
  return pages
    .map((page: ListedPage) => `- \`${page.file}\`: ${page.lead}`)
    .join("\n");
}

/** What the subpath of every icon starts with: `./icons/copy`. */
const ICONS_PATH = "./icons/";

/**
 * The table of `entries` of the package `name` in Markdown, a row for
 * each, in their order. The icons have one row for them all, where the
 * first of them stands: the page of the icons lists each.
 */
function entriesTable(name: string, entries: readonly PackageEntry[]): string {
  const icons = entries.filter((entry: PackageEntry) =>
    entry.subpath.startsWith(ICONS_PATH),
  );
  const rows = entries
    .filter(
      (entry: PackageEntry) => !icons.includes(entry) || entry === icons[0],
    )
    .map((entry: PackageEntry) =>
      entry.subpath.startsWith(ICONS_PATH)
        ? `| \`${name}/icons/<name>\` | One icon each, ${icons.length} in all, such as ${holdsOf(entry)} |`
        : `| \`${name}${entry.subpath.slice(1)}\` | ${holdsOf(entry)} |`,
    );
  return ["| Entry | Holds |", "| --- | --- |", ...rows].join("\n");
}

/** One icon: the name of its module, `chevron-down`, that of its component, and what it shows. */
interface ListedIcon {
  readonly name: string;
  readonly component: string;
  readonly shows: string;
}

/** The table of `icons` in Markdown, a row for each, in their order. */
function iconsTable(icons: readonly ListedIcon[]): string {
  const rows = icons.map(
    (icon: ListedIcon) =>
      `| \`${icon.component}\` | \`icons/${icon.name}\` | ${icon.shows} |`,
  );
  return ["| Icon | Path | Shows |", "| --- | --- | --- |", ...rows].join("\n");
}

/** A row of the table of the icons, as `iconsTable` writes it and Prettier lays it out. */
const ICON_ROW =
  /^\| `(?<component>\w+)` *\| `icons\/(?<name>[a-z0-9-]+)` *\| (?<shows>.*?) *\|$/gmu;

/** The icons that the Markdown `page` lists in the table that `iconsTable` writes, in their order. */
function iconsIn(page: string): readonly ListedIcon[] {
  return [...page.matchAll(ICON_ROW)].map(
    (row: {
      readonly groups?: Readonly<Record<string, string>> | undefined;
    }) => {
      const { component = "", name = "", shows = "" } = row.groups ?? {};
      return { component, name, shows };
    },
  );
}

export {
  catalogList,
  componentLinks,
  entriesTable,
  iconsIn,
  iconsTable,
  pagesList,
};
export type { CatalogEntry, Listed, ListedIcon, ListedPage, PackageEntry };
