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

/** The table of `entries` of the package `name` in Markdown, a row for each, in their order. */
function entriesTable(name: string, entries: readonly PackageEntry[]): string {
  const rows = entries.map(
    (entry: PackageEntry) =>
      `| \`${name}${entry.subpath.slice(1)}\` | ${holdsOf(entry)} |`,
  );
  return ["| Entry | Holds |", "| --- | --- |", ...rows].join("\n");
}

export { componentLinks, entriesTable };
export type { Listed, PackageEntry };
