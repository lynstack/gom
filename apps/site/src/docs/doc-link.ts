import type { Theme } from "@/theme/themes.ts";
import path from "node:path";

/**
 * Where a link of the page `slug` goes on the site: a link to another
 * page of `docs` goes to that page, in the same theme, and a link to a
 * heading or to another site stays as written. Nothing for a link to a
 * file that the site does not draw, such as a source.
 */
function hrefOf(link: string, slug: string, theme: Theme): string | undefined {
  if (/^(?:#|[a-z]+:)/u.test(link)) {
    return link;
  }
  const [file = "", anchor] = link.split("#");
  const target = path.posix.join(path.posix.dirname(slug), file);
  if (!target.endsWith(".md") || target.startsWith("..")) {
    return undefined;
  }
  const page = `/${theme}/docs/${target.slice(0, -".md".length)}`;
  return anchor === undefined ? page : `${page}#${anchor}`;
}

export { hrefOf };
