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

export { componentLinks, entriesTable, iconsIn, iconsTable };
export type { Listed, ListedIcon, PackageEntry };
