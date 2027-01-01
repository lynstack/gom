/**
 * The pages of the docs of this repository as plain Markdown, in the two
 * places that hold them: the site, which has every page, and the package
 * that an app installs, which has what an app reads.
 */
import type { PlainDocs, View } from "./plain-pages.ts";
import { filesOf, read, readIfThere } from "../shared/files.ts";
import { plainFileOf, plainPage } from "./plain-pages.ts";
import { isRecord } from "../shared/json.ts";

/** The folder of the pages, from the root. */
const FOLDER = "docs";

/** The address of the site, with a slash at its end, as the package of the components states it. */
function siteAddress(): string {
  const manifest: unknown = JSON.parse(read("packages/react/package.json"));
  const address = isRecord(manifest) ? manifest["homepage"] : undefined;
  if (typeof address !== "string") {
    throw new TypeError("packages/react/package.json states no homepage.");
  }
  return address;
}

/** The plain pages of `docs`, by their path from the folder that holds them: each page that stands there. */
function pagesOf(docs: PlainDocs): ReadonlyMap<string, string> {
  const views: readonly View[] = ["guide", "spec"];
  return new Map(
    filesOf(FOLDER, ".md").flatMap((file: string) => {
      const slug = file.replace(/\.md$/u, "");
      return views.flatMap((view: View) => {
        const page = docs.stands(slug, view)
          ? plainPage(docs, slug, view)
          : undefined;
        return page === undefined
          ? []
          : [[plainFileOf(slug, view), page] as const];
      });
    }),
  );
}

/** The docs whose plain pages stand where `stands` says. */
function docsWhere(stands: PlainDocs["stands"]): PlainDocs {
  return {
    home: `${siteAddress()}docs/`,
    sourceOf: (slug: string) => readIfThere(`${FOLDER}/${slug}.md`),
    stands,
  };
}

/**
 * What the package holds: each page that an app reads, which is one in a
 * folder of `docs`, without the spec of a component. The pages beside
 * those folders are for who changes the library, and stay on the site.
 */
function packagePages(): ReadonlyMap<string, string> {
  return pagesOf(
    docsWhere(
      (slug: string, view: View) => view === "guide" && slug.includes("/"),
    ),
  );
}

export { packagePages };
