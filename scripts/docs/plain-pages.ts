/**
 * The pages of the docs as plain Markdown, for a reader that the site
 * does not draw them for, such as a coding agent. A page of a component
 * is two files there, as it is two views on the site: its guide, for who
 * uses the component, and its spec, for who changes it. The tags that
 * only the site draws are gone, a table is not padded to its widest
 * cell, and each link leads to where its heading is now.
 */
import { headingsIn, proseLines } from "./markdown.ts";
import type { Heading } from "./markdown.ts";
import path from "node:path";

/** A view of a page. A page that is no component's is its guide alone. */
type View = "guide" | "spec";

/** The docs that plain pages are written from, and where they are read. */
interface PlainDocs {
  /** Where the public reads every page of both views, with a slash at its end: `https://lynstack.github.io/gom/docs/`. */
  readonly home: string;
  /** Whether the view of the page `slug` stands beside the others: a link to it is then relative, and to any other whole. */
  readonly stands: (slug: string, view: View) => boolean;
  /** The Markdown of the page `slug`, `components/button`, as its file holds it, or nothing when there is none. */
  readonly sourceOf: (slug: string) => string | undefined;
}

/** What a page holds of its spec, its tags included. */
const SPEC = /^<Spec>\n(?<spec>[\s\S]*?)^<\/Spec>\n/mu;

/** A line that is one tag of the site, such as `<Guide>`, `</Props>` or `<ColorTokens />`. */
const TAG = /^<\/?[A-Z][^>]*>$/u;

/** The line of a table under its header, such as `| --- | :-: |`. */
const RULE = /^\s*\|[\s:|-]+\|$/u;

/** The file of a view of the page `slug`, by its path from the folder of the docs. */
function plainFileOf(slug: string, view: View): string {
  return view === "spec" ? `${slug}.spec.md` : `${slug}.md`;
}

/** A line of a table without the spaces that only line its columns up, and any other line as it is. */
function unpadded(line: string): string {
  if (!line.trimStart().startsWith("|")) {
    return line;
  }
  return (
    RULE.test(line) ? line.replaceAll(/-{4,}/gu, "---") : line
  ).replaceAll(/ {2,}(?=\|)/gu, " ");
}

/** `markdown` with `change` applied to each of its lines but those of a block of code, and a line gone where it gives nothing. */
function withProse(
  markdown: string,
  change: (line: string) => string | undefined,
): string {
  const prose = new Set(proseLines(markdown).map(([line]) => line));
  return markdown
    .split("\n")
    .flatMap((line: string, index: number) => {
      const changed = prose.has(index + 1) ? change(line) : line;
      return changed === undefined ? [] : [changed];
    })
    .join("\n");
}

/** `markdown` with one empty line where it has several, but in a block of code. */
function evenlySpaced(markdown: string): string {
  const empty = new Set(
    proseLines(markdown).flatMap(([line, text]) => (text === "" ? [line] : [])),
  );
  return markdown
    .split("\n")
    .filter((_line: string, index: number) => {
      const line = index + 1;
      return !(empty.has(line) && empty.has(line - 1));
    })
    .join("\n");
}

/** `markdown` with no tag of the site, no padded table, and one empty line where the tags left several. */
function untagged(markdown: string): string {
  const plain = withProse(markdown, (line: string) =>
    TAG.test(line) ? undefined : unpadded(line),
  );
  return `${evenlySpaced(plain).trim()}\n`;
}

/** The view `view` of the page `source`, its links as they were, or nothing when the page has no such view. */
function viewIn(source: string, view: View): string | undefined {
  if (view === "guide") {
    return untagged(source.replace(SPEC, ""));
  }
  const spec = SPEC.exec(source)?.groups?.["spec"];
  const [title = ""] = source.split("\n");
  return spec === undefined ? undefined : untagged(`${title}\n\n${spec}`);
}

/** Where a heading stands in the plain pages: the view, and its anchor there, with its `#`, or nothing for the top. */
interface Place {
  readonly anchor: string;
  readonly view: View;
}

/**
 * Where the heading `anchor` of the page `source` stands once its views
 * are apart: the spec comes last in a page, and a heading that repeats
 * one of the guide is the first of its name there.
 */
function placeOf(source: string, anchor: string): Place {
  const at = headingsIn(source).findIndex(
    (one: Heading) => one.anchor === anchor,
  );
  const guide = headingsIn(viewIn(source, "guide") ?? "");
  if (at < guide.length) {
    return { anchor: anchor === "" ? "" : `#${anchor}`, view: "guide" };
  }
  // The spec starts with the title of the page, which the page has once.
  const spec = headingsIn(viewIn(source, "spec") ?? "");
  const moved = spec[at - guide.length + 1]?.anchor ?? anchor;
  return { anchor: `#${moved}`, view: "spec" };
}

/** The view of a page that a link stands in. */
interface Standing {
  readonly slug: string;
  readonly view: View;
}

/** The page that the link `target` of the page `slug` names, and the heading there, without its `#`. */
function namedBy(
  slug: string,
  target: string,
): { readonly anchor: string; readonly to: string } {
  const [file = "", anchor = ""] = target.split("#");
  const page = path.posix.join(
    path.posix.dirname(slug),
    file.replace(/\.md$/u, ""),
  );
  return { anchor, to: file === "" ? slug : page };
}

/** Where the link `target` leads from the view `from` of a page. What is no page of the docs is left as it is. */
function ledFrom(docs: PlainDocs, from: Standing, target: string): string {
  const { anchor, to } = namedBy(from.slug, target);
  const source = docs.sourceOf(to);
  if (source === undefined) {
    return target;
  }
  const place = placeOf(source, anchor);
  const file = plainFileOf(to, place.view);
  if (to === from.slug && place.view === from.view && place.anchor !== "") {
    return place.anchor;
  }
  const beside = path.posix.relative(path.posix.dirname(from.slug), file);
  return `${docs.stands(to, place.view) ? beside : `${docs.home}${file}`}${place.anchor}`;
}

/** A span of code, which holds no link, or where a link leads. */
const CODE_OR_TARGET =
  /`[^`\n]*`|\]\((?<target>(?![a-z][a-z0-9+.-]*:)[^)\s]+)\)/giu;

/**
 * The view `view` of the page `slug` as plain Markdown, or nothing when
 * there is no such page or it has no such view. The guide of a component
 * ends with where its spec is.
 */
function plainPage(
  docs: PlainDocs,
  slug: string,
  view: View = "guide",
): string | undefined {
  const source = docs.sourceOf(slug);
  const shown = source === undefined ? undefined : viewIn(source, view);
  if (source === undefined || shown === undefined) {
    return undefined;
  }
  const more =
    view === "guide" && SPEC.test(source)
      ? "\nFor who changes the component, its structure and its measurements: [its spec](#spec).\n"
      : "";
  return withProse(`${shown}${more}`, (line: string) =>
    line.replaceAll(CODE_OR_TARGET, (found: string, target?: string) =>
      target === undefined
        ? found
        : `](${ledFrom(docs, { slug, view }, target)})`,
    ),
  );
}

export { plainFileOf, plainPage };
export type { PlainDocs, View };
